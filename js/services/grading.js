// grading.js = course results and certificates: when a course is passed, and what is saved about it.
// The weights and the pass mark are in js/content/course-extras.js.
//
// IMPORTANT: this site has no server and no accounts. Results are saved in the student's own
// browser, so a person with technical knowledge could change them. That's fine for learning.
// Before certificates are used as proof for others, this file has to ask a server instead.
window.MB = window.MB || {};

(() => {
  const FINAL = "final"; // the lesson id we use for a course's final project
  const average = (numbers) => (numbers.length ? numbers.reduce((sum, one) => sum + one, 0) / numbers.length : 0);

  // ---------- THE FINAL PROJECT ----------
  const finalOf = (course) => MB.courseExtras[course.id]?.final || null;
  const finalProject = (course) => MB.projects.forLesson(course.id, FINAL);
  const review = (course) => MB.store.data.reviews[course.id] || null;

  // The review counts from 0 to 1, and only after the project was marked as complete
  const finalScore = (course) => {
    const saved = review(course);
    if (!saved || !finalProject(course)?.completedAt) return 0;
    const best = MB.reviewLevels.length - 1;
    return average(finalOf(course).criteria.map((_, i) => Math.min(best, Math.max(0, saved.points[i] || 0)) / best));
  };

  // ---------- THE FOUR PARTS ----------
  // An answer that was right the first time counts 1, a corrected one 0.7
  const quizScore = (course, lesson) => {
    const { quizDone, firsts } = MB.progress.record(course.id, lesson.id);
    if (!quizDone) return 0;
    return average(lesson.quiz.map((question, i) => (Number.isInteger(firsts?.[i]) && !question.options[firsts[i]]?.right ? 0.7 : 1)));
  };
  // Normally one finished project from any lesson is enough for a module. A level has one project that counts: its level project.
  const countingLessons = (module) => (module.project ? module.lessons.filter((lesson) => lesson.id === module.project) : module.lessons);
  const moduleBuilt = (course, module) => countingLessons(module).some((lesson) => MB.projects.forLesson(course.id, lesson.id)?.completedAt);
  // Where a missing project can be done: at the project if it was started, otherwise at the last step of the lesson
  const missingProject = (course, module) => {
    const lessons = countingLessons(module);
    const begun = lessons.map((one) => MB.projects.forLesson(course.id, one.id)).find(Boolean);
    return begun ? `#/projects/${begun.id}` : `#/lesson/${course.id}/${lessons[lessons.length - 1].id}/6`;
  };

  const result = (course) => {
    const lessons = MB.lessonsOf(course);
    const scores = {
      quiz: average(lessons.map((lesson) => quizScore(course, lesson))),
      exercise: average(lessons.map((lesson) => (MB.progress.record(course.id, lesson.id).exerciseDone ? 1 : 0))),
      project: average(course.modules.map((module) => (moduleBuilt(course, module) ? 1 : 0))),
      final: finalScore(course)
    };
    const parts = MB.grading.parts.map((part) => ({ ...part, score: scores[part.id], points: Math.round(scores[part.id] * part.weight * 10) / 10 }));
    // Rounded down, so 79.9 points don't count as 80. The tiny extra evens out how computers add decimals.
    const total = Math.floor(parts.reduce((sum, part) => sum + part.score * part.weight, 0) + 0.000001);

    // What is still missing, each with a link to the place where it can be done
    const open = [];
    const lesson = lessons.find((one) => !MB.progress.isDone(course.id, one.id));
    if (lesson) open.push([`Finish all lessons. Next: ${lesson.title}`, `#/lesson/${course.id}/${lesson.id}`]);
    const module = course.modules.find((one) => !moduleBuilt(course, one));
    if (module) open.push([`${course.levels ? "Complete every level project" : "Complete a project from every module"}. Next: ${module.title}`, missingProject(course, module)]);
    const test = course.gate && course.modules.map((_, i) => MB.tests.levelTest(course, i + 1)).find((one, i) => !MB.tests.passed(course, i + 1)); // courses with level tests
    if (test) open.push([`Pass every level test. Next: ${test.title}`, `#/test/${course.id}/${test.id}`]);
    if (!finalProject(course)?.completedAt) open.push(["Complete the final project", `#/final/${course.id}`]);
    else if (!review(course)) open.push(["Review your final project", `#/final/${course.id}`]);
    if (!open.length && total < MB.grading.pass) open.push([`Reach ${MB.grading.pass} points. Improve the final project and review it again`, `#/final/${course.id}`]);

    return { parts, total, open, passed: !open.length };
  };

  const saveReview = (course, { points, feedback, by }) => MB.store.change((data) => {
    data.reviews[course.id] = { points, feedback, by, at: Date.now() };
  });

  MB.grades = { FINAL, result, finalOf, finalProject, review, saveReview };

  // ==================== CERTIFICATES ====================
  // Letters and digits that can't be mixed up (no O and 0, no I and 1)
  const newNumber = () => {
    const signs = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const picks = [...crypto.getRandomValues(new Uint8Array(8))].map((byte) => signs[byte % signs.length]).join("");
    return `MB-${new Date().getFullYear()}-${picks.slice(0, 4)}-${picks.slice(4)}`;
  };

  // part = 0 is the certificate for the whole course. Big courses also give one for every level.
  const forLevel = (courseId, part) => MB.store.data.certificates.find((one) => one.courseId === courseId && (one.part || 0) === part);
  const forCourse = (courseId) => forLevel(courseId, 0);
  const titleOf = (certificate) => (certificate.level ? `${certificate.course}, ${certificate.level}` : certificate.course);

  // Makes and saves a certificate. Without a name it waits: gives back "name".
  const make = (course, more) => {
    const name = MB.store.data.fullName;
    if (!name) return "name";
    const certificate = { id: newNumber(), courseId: course.id, course: course.title, level: "", part: 0, name, at: Date.now(), ...more };
    MB.store.change((data) => { data.certificates.unshift(certificate); });
    MB.store.log("certificate", `Earned the certificate for "${titleOf(certificate)}"`, `#/certificate/${certificate.id}`);
    MB.toast(`Certificate earned: ${titleOf(certificate)}`);
    return certificate;
  };

  // What is still missing for one level: [words, link]
  const levelOpen = (course, part) => {
    const lesson = part.lessons.find((one) => !MB.progress.isDone(course.id, one.id));
    const module = part.modules.find((one) => !moduleBuilt(course, one));
    const test = MB.tests.levelTest(course, part.number);
    return [lesson && [`Finish all lessons of this level. Next: ${lesson.title}`, `#/lesson/${course.id}/${lesson.id}`], module && [course.category === "electronics" ? "Complete the level project with its report" : "Complete the level project", missingProject(course, module)], test && !MB.tests.passed(course, part.number) && ["Pass the level test", `#/test/${course.id}/${test.id}`]].filter(Boolean);
  };
  const cleanNumber = (typed) => typed.toUpperCase().replace(/[^A-Z0-9]/g, "");

  MB.certificates = {
    all: () => MB.store.data.certificates,
    forCourse, forLevel, titleOf, levelOpen,
    // Finds a certificate, also if somebody typed the number without dashes or in small letters
    find: (id) => MB.store.data.certificates.find((one) => cleanNumber(one.id) === cleanNumber(id)),

    // Makes the certificate if everything is done
    issue(course) {
      const { passed, total } = result(course);
      if (!passed) return null;
      return forCourse(course.id) || make(course, { score: total, skills: [...(MB.courseExtras[course.id]?.skills || [])] });
    },

    // The same for one level. part = one entry of MB.progress.partsOf(course)
    issueLevel(course, part) {
      if (!course.levels || levelOpen(course, part).length) return null;
      return forLevel(course.id, part.number) || make(course, {
        part: part.number, level: `Level ${part.number}: ${part.title}`,
        score: Math.round(average(part.lessons.map((lesson) => quizScore(course, lesson))) * 100), skills: part.modules.flatMap((module) => module.skills || [])
      });
    },

    // Asks for the full name once, then makes the certificate for the course, or for one level of it
    async claim(course, part) {
      const answer = await MB.askForm({
        title: "Your name on the certificate", yes: "Make my certificate",
        fields: [{ name: "name", label: "Full name", value: MB.store.data.fullName, required: true, max: 60, hint: "Check the spelling. The name can't be changed on a finished certificate. It stays in this browser." }]
      });
      if (!answer) return null;
      MB.store.change((data) => { data.fullName = answer.name; });
      return part ? this.issueLevel(course, part) : this.issue(course);
    }
  };
})();
