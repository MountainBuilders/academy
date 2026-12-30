// high-school.js = the four High School courses: Math, Science, English and Social Studies.
// Every class (Algebra 1, Biology, ...) is one level with its own file in js/courses/high-school/, its own test and its own certificate.
// The final projects are in js/content/course-extras.js.
//
// IMPORTANT: these courses help people learn the material. They give no school credit and no diploma, so never advertise them that way.
//
// HOW A CLASS FILE WORKS
//   MB.schoolClass("high-school-math", { id: "algebra-1", title, text, skills, project: "id of the lesson with the level project", resources }, [ lesson, lesson, ... ]);
// A lesson is written in a short form, and this file turns it into a normal lesson:
//   {
//     id, title, goal, words: "words, people, search, for", minutes,
//     explain: ["paragraph", ...], why: "why it matters", example: ["a worked example", ...], notes: ["what to notice"],
//     practice: [["task", "answer"], ...],
//     numbers: { task, fields: [["label", "unit", 12, "help if it's wrong", 0.1]], hints, solution }        the last number says how far off is still right
//     write: { task, min: 80, check: ["point", ...], hints, sample }                                        a lesson has numbers or write
//     quiz: [["Question?", "right answer || why", "wrong answer || why", "wrong answer || why"], ...],      the right one always comes first here. The page mixes them.
//     exam: [["Question?", "right", ["wrong", "wrong", "wrong"], "why"], (r, num) => num("3 + 4 = ?", 7, [12, 1], "why"), ...],     more questions for the test
//     build: ["Title of the project", "What to make", ["step", ...]]
//   }
// In exam, a function makes a question with new numbers every time. r is a dice: r.int(2, 9), r.pick([1, 2, 3]). See js/services/practice-tests.js.
(() => {
  const listOf = (value) => (Array.isArray(value) ? value : [value]);

  // ["Question?", "right || why", "wrong || why"] becomes a normal question. The place of the right answer moves with the number of the question.
  const quizQuestion = ([ask, ...answers], shift) => {
    const options = answers.map((one, i) => { const [text, why] = one.split(" || "); return { text, why, ...(i === 0 ? { right: true } : {}) }; });
    const place = shift % options.length;
    return { ask, options: [...options.slice(options.length - place), ...options.slice(0, options.length - place)] };
  };

  const lessonFrom = (one, number, resources) => ({
    id: one.id, title: one.title, goal: one.goal, minutes: one.minutes || 35, words: one.words.split(", "),
    explain: one.explain, why: one.why, safety: one.safety, resources,
    demo: { text: one.example, notes: one.notes },
    practice: { steps: one.practice.map(([task, answer]) => ({ task, answer })) },
    exercise: one.numbers
      ? { kind: "numbers", task: one.numbers.task, hints: listOf(one.numbers.hints), solution: one.numbers.solution, fields: one.numbers.fields.map(([label, unit, answer, help, margin]) => ({ label, unit, answer, help, ...(margin ? { margin } : {}) })) }
      : { kind: "written", task: one.write.task, minWords: one.write.min, checklist: one.write.check, hints: listOf(one.write.hints), sample: listOf(one.write.sample) },
    quiz: one.quiz.map((question, i) => quizQuestion(question, number + i)),
    project: { title: one.build[0], brief: listOf(one.build[1]), steps: one.build[2] }
  });

  // Questions for the tests: the ones from step 5 and the extra ones in exam
  const addToTests = (one) => {
    MB.testSubjects[one.id] = [one.title, [one.id]];
    const add = (make) => MB.tradeQuestions.add(one.id, 1, one.id, make);
    one.quiz.forEach(([ask, ...answers]) => {
      const options = answers.map((text, i) => ({ text: text.split(" || ")[0], ...(i === 0 ? { right: true } : {}) }));
      add(() => ({ ask, options, why: answers[0].split(" || ")[1] }));
    });
    one.exam.forEach((question) => add(typeof question === "function"
      ? (r) => question(r, (ask, answer, wrongs, why, more) => MB.tradeQuestions.number(r, ask, answer, wrongs, why, more))
      : () => { const [ask, right, wrongs, why] = question; return MB.tradeQuestions.choice(ask, right, wrongs, why); }));
  };

  MB.schoolClass = (courseId, { id, title, text, skills, project, resources }, lessons) => {
    const number = MB.addLevel(courseId, { title, text, skills, project, lessons: lessons.map((one, i) => lessonFrom(one, i, resources)) });
    lessons.forEach(addToTests);
    lessons.forEach((one) => { MB.drillSubjects[one.id] = lessons.map((other) => other.id); }); // "More exercises" borrows from the same class
    // Four questions about every lesson, and a bit more than one minute for each
    const tests = MB.courseTests[courseId] ||= [], known = tests.findIndex((one) => one.id === id); // the outline may know this test already
    tests.splice(known < 0 ? tests.length : known, known < 0 ? 0 : 1, { id, level: number, title: `${title}: class test`, minutes: Math.ceil(lessons.length * 6 / 5) * 5, pass: 70, calculator: true, sections: lessons.map((one) => ({ subject: one.id, count: 4, levels: [1] })),
      text: "Four questions about every lesson, mixed anew every time. You can take it whenever you like, also before you start, to see what you already know." });
  };

  const course = (id, title, summary, objectives) => MB.addCourse({ id, category: "high-school", title, summary, objectives, level: "Grades 9 to 12", levels: true, classes: true, modules: [] });
  // classes: true = the site says "classes" and not "levels", and nobody has to take them in order
  const honest = "Free help for school and for learning on your own. It gives no school credit.";

  course("high-school-math", "High School Math", `Algebra 1, Geometry, Algebra 2, Precalculus, Statistics and Calculus. Start with the class you need: every class has its own test and certificate. ${honest}`, [
    "Solve equations, inequalities and systems", "Prove and calculate things about triangles, circles and solids", "Work with quadratic, exponential and logarithmic functions",
    "Use sine, cosine, vectors and identities", "Read data and tell chance from a real effect", "Understand limits, derivatives and integrals"]);
  course("high-school-science", "High School Science", `Biology, Chemistry, Physics, and Earth and Environmental Science, with calculations, safe experiments at home and a test for every class. ${honest}`, [
    "Explain how cells, genes and ecosystems work", "Read the periodic table and balance reactions", "Calculate motion, forces, energy and circuits",
    "Explain the Earth, its climate and the stars", "Plan a fair experiment and judge its result"]);
  course("high-school-english", "High School English", `Grammar, essays, literature, research and rhetoric for grades 9 to 12. You write in every lesson and check your text against a list. ${honest}`, [
    "Write correct and clear sentences", "Plan and write essays that prove a point", "Read stories, poems and plays closely",
    "Find, judge and cite sources", "Recognize how a text tries to convince you"]);
  course("high-school-social-studies", "High School Social Studies", `World History, US History, Government, Economics and Geography. You learn what happened, why it happened, and how the country works today. ${honest}`, [
    "Put the big events of world and US history in order and explain their causes", "Explain the Constitution, the branches and your rights", "Use supply, demand and key numbers of the economy",
    "Read maps and population data", "Compare sources and build an argument from evidence"]);
})();
