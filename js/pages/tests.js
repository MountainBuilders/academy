// tests.js = the page of one test (start, questions, report) and "My performance": one page for all courses (in the menu), and one for each course with tests.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;
  const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
  const lessonLink = (courseId, lessonId) => { const found = MB.findLesson(courseId, lessonId); return found && el("a", { href: `#/lesson/${courseId}/${lessonId}` }, found.lesson.title); };

  // A row with a name, a bar and a number. It's red below 60%.
  const scoreRow = ({ title, right, total, score }) => el("li", { class: score < 60 ? "score-row is-weak" : "score-row" },
    el("div", null, el("strong", null, title), el("span", null, `${right} of ${total}, ${score}%`)), MB.progressBar({ done: right, total, label: title }));

  // ---------- ONE QUESTION ----------
  // show = "test" (no answers yet), "drill" (answer right after the click) or "review" (after the test)
  const questionBox = (question, i, { chosen, show, onpick }) => {
    const picked = () => question.options[chosen()];
    const feedback = el("p", { class: "feedback", role: show === "drill" ? "status" : null });
    const buttons = question.options.map((option, n) => el("button", { type: "button", class: "option", disabled: show === "review", onclick: () => { if (show === "drill" && picked()) return; onpick(n); draw(); } }, el("span", { class: "option-mark" }), el("span", null, MB.inline(option.text))));
    const draw = () => {
      const isOver = show === "review" || (show === "drill" && picked());
      buttons.forEach((button, n) => {
        const option = question.options[n], isPicked = n === chosen();
        button.setAttribute("aria-pressed", String(isPicked));
        button.className = `option${isOver && option.right ? " option-right" : isOver && isPicked ? " option-wrong" : isPicked ? " option-picked" : ""}`;
        MB.fill(button.firstChild, isOver && (option.right ? icon("check", 15) : isPicked && icon("x", 15)), !isOver && isPicked && icon("circle-dot", 15));
      });
      MB.fill(feedback, isOver && [el("strong", null, picked()?.right ? "Correct. " : picked() ? "Not quite. " : "Not answered. "), MB.inline(question.why)]);
    };
    draw();
    return el("section", { class: "question", role: "group", "aria-label": `Question ${i + 1}` }, el("h3", null, el("span", null, `${i + 1}.`), el("span", null, MB.inline(question.ask))), question.picture && MB.markdown(question.picture), el("div", { class: "options" }, buttons), feedback);
  };
  const passageBox = (passage) => el("section", { class: "passage panel-grey" }, el("h3", null, passage.title), MB.markdown(passage.text));

  // ---------- THE REPORT ----------
  const advice = (courseId, list) => {
    const weak = list.filter((one) => one.score < 80).slice(0, 3);
    return weak.length ? el("ul", { class: "goals" }, weak.map((one) => el("li", null, icon("target", 17), el("span", null, el("strong", null, `${one.title} (${one.score}%): `), one.lessons.map((id) => lessonLink(courseId, id)).filter(Boolean).flatMap((link, i) => (i ? [", ", link] : [link])),
      ". Then try ", el("a", { href: `#/test/${courseId}/drill-${one.lessons[0]}` }, "ten more exercises"), "."))))
      : el("p", null, "80% or more everywhere. Go on, and repeat a test from time to time, so it stays in your head.");
  };
  const report = (course, test, result, questions) => {
    const areas = MB.tests.areasOf(result.subjects), bySubject = Object.entries(result.subjects).map(([name, [right, total]]) => ({ title: MB.testSubjects[name][0], lessons: MB.testSubjects[name][1], right, total, score: Math.round(right / total * 100) })).sort((a, b) => a.score - b.score);
    const strong = bySubject.filter((one) => one.score >= 80).reverse(), next = test.level && course.modules[test.level], low = test.least && areas.filter((one) => one.score < test.least);
    return [
      el("section", { class: "panel stack" }, el("h2", { "data-focus": true }, test.drill ? `${result.right} of ${result.total} right` : result.passed ? `Passed with ${result.score}%` : result.score >= test.pass ? `${result.score}%, but not passed yet` : `${result.score}%. You need ${test.pass}%`),
        !test.drill && !result.passed && result.score >= test.pass && low?.length > 0 && el("p", null, `Your total is high enough, but every area needs at least ${test.least}%. Still too low: ${low.map((one) => `${one.title} (${one.score}%)`).join(", ")}.`),
        el("p", null, `${result.right} of ${MB.plural(result.total, "question")} right, in ${clock(result.seconds)} minutes${(result.minutes ?? test.minutes) ? ` of ${result.minutes ?? test.minutes}` : ""}.`, !test.drill && ` That's about ${Math.round(result.seconds / result.total)} seconds for each question.`),
        el("div", { class: "row" },
          result.passed && next && MB.button({ label: course.classes ? `Go to ${next.title}` : `Go to level ${test.level + 1}`, after: "arrow-right", href: `#/lesson/${course.id}/${next.lessons[0].id}` }),
          result.passed && test.level === course.modules.length && MB.button({ label: "See your result for the course", after: "arrow-right", href: `#/course/${course.id}` }),
          test.drill && MB.button({ label: "Back to the lesson", href: `#/lesson/${course.id}/${test.drill}/4` }),
          MB.button({ label: test.drill ? "Ten more" : "Try again with new questions", icon: "rotate-ccw", kind: "plain", onclick: () => { MB.tests.start(course.id, test.id); MB.refresh(); window.scrollTo(0, 0); } }),
          MB.button({ label: "My performance", icon: "gauge", kind: "plain", href: `#/performance/${course.id}` }))),
      !test.drill && el("section", { class: "panel stack" }, el("h2", null, "Your report"),
        el("ul", { class: "score-list" }, (areas.length > 3 ? areas : bySubject).map(scoreRow)),
        el("div", { class: "pair" }, el("div", null, el("h3", null, "Strengths"), strong.length ? el("ul", { class: "goals" }, strong.slice(0, 4).map((one) => el("li", null, icon("check", 17), `${one.title}, ${one.score}%`))) : el("p", null, "No subject reached 80% yet. That's normal in the beginning.")),
          el("div", null, el("h3", null, "Practice this next"), advice(course.id, bySubject)))),
      el("section", { class: "panel stack-wide" }, el("h2", null, "Every question with its explanation"),
        withPassages(questions, (question, i) => questionBox(question, i, { chosen: () => result.answers[i], show: "review" })))
    ];
  };
  // Puts a text in front of its five questions
  const withPassages = (questions, draw) => questions.map((question, i) => [question.passage && question.passage !== questions[i - 1]?.passage && passageBox(question.passage), draw(question, i)]);

  // ---------- THE PAGE OF A TEST ----------
  MB.pages.test = ({ courseId, testId }) => {
    const course = MB.findCourse(courseId), test = course && MB.tests.find(courseId, testId);
    if (!test) return MB.pages.missing();
    const now = MB.tests.running(), isRunning = now?.courseId === courseId && now.testId === testId;
    const header = (more) => MB.pageHeader({ title: test.title, text: test.text, crumbs: [["Courses", "#/courses"], [course.title, `#/course/${courseId}`], ["My performance", `#/performance/${courseId}`], [test.drill ? "Exercises" : "Test"]], ...more });
    const last = MB.tests.results(courseId, testId)[0], count = test.count || test.sections.reduce((sum, one) => sum + one.count, 0);

    if (!isRunning) {
      const begin = () => { MB.progress.start(course); MB.tests.start(courseId, testId, Number(pace.value)); MB.refresh(); window.scrollTo(0, 0); };
      const other = now && MB.tests.find(now.courseId, now.testId);
      const pace = MB.input({ type: "select", value: "1", options: [["1", `${test.minutes} minutes, like the real thing`], ["1.5", `${Math.round(test.minutes * 1.5)} minutes`], ["2", `${test.minutes * 2} minutes`], ["0", "No clock"]] });
      const startPanel = el("section", { class: "panel stack" }, el("h2", { "data-focus": true }, "Before you start"),
        el("ul", { class: "goals" }, el("li", null, icon("list-checks", 17), MB.plural(count, "question")), test.minutes > 0 && el("li", null, icon("clock", 17), `${test.minutes} minutes. The clock keeps running if you leave the page, and the test is handed in when the time is over.`),
          !test.drill && el("li", null, icon("target", 17), `${test.pass}% to pass${test.least ? `, and at least ${test.least}% in every area` : ""}`), !test.drill && el("li", null, icon("pencil", 17), test.calculator ? "Paper, a pencil and a calculator are fine. An answer you don't know: guess. A wrong answer costs nothing extra here." : "Paper and a pencil, no calculator. That's how you prepare for the real test. An answer you don't know: guess. A wrong answer costs nothing extra here.")),
        other && el("p", { class: "hint" }, `You still have another test open: ${other.title}. If you start this one, the other one is closed without a result.`),
        test.minutes > 0 && MB.field({ label: "How much time do you want?", hint: "Take more if you need it, for example because you use a screen reader. The result counts the same.", input: pace }),
        el("div", { class: "row" }, MB.button({ label: last ? "Start with new questions" : "Start", after: "arrow-right", onclick: begin }), other && MB.button({ label: "Back to the open test", kind: "plain", href: `#/test/${now.courseId}/${now.testId}` })));
      if (!last?.answers.length) return { title: test.title, content: [header(), startPanel, last && el("p", { class: "panel" }, `Your last result: ${last.score}%, ${MB.timeAgo(last.at)}.`)] };
      return { title: test.title, content: [header(), report(course, test, last, MB.tests.build(test, last.seed)), !test.drill && startPanel] };
    }

    // The test is running
    const questions = MB.tests.build(test, now.seed), show = test.drill ? "drill" : "test";
    const minutes = MB.tests.minutesFor(test, now); // 0 = no clock
    const left = () => minutes * 60 - (Date.now() - now.at) / 1000;
    let timer = null, isOver = false;
    const finish = () => { if (isOver) return; isOver = true; clearInterval(timer); MB.tests.hand(courseId, test, questions, MB.tests.running()); MB.refresh(); window.scrollTo(0, 0); document.querySelector("[data-focus]")?.focus?.(); };
    if (minutes && left() <= 0) { MB.tests.hand(courseId, test, questions, now); return MB.pages.test({ courseId, testId }); }
    const face = el("strong", { role: "timer" }), answered = el("span"), bar = el("div");
    const count2 = () => { const done = questions.filter((_, i) => Number.isInteger(MB.tests.running()?.answers[i])).length; answered.textContent = `${done} of ${questions.length} answered`; MB.fill(bar, MB.progressBar({ done, total: questions.length, label: "Questions answered" })); return done; };
    const tick = () => { const seconds = left(); face.textContent = clock(Math.max(0, seconds)); face.className = seconds < 120 ? "is-late" : ""; if (seconds <= 0) finish(); };
    count2();
    if (minutes) { tick(); timer = setInterval(tick, 1000); }
    const handIn = async () => {
      const open = questions.length - count2();
      if (open && !await MB.askConfirm({ title: "Hand in the test?", text: `${MB.plural(open, "question")} without an answer. An empty answer counts as wrong, and a guess might be right.`, yes: "Hand it in" })) return;
      finish();
    };
    return {
      title: test.title,
      content: [header(),
        el("div", { class: "panel test-bar" }, el("div", null, minutes > 0 && [icon("clock", 18), face], answered), bar),
        el("section", { class: "panel stack-wide" }, el("h2", { class: "only-for-screen-readers", "data-focus": true }, "Questions"),
          withPassages(questions, (question, i) => questionBox(question, i, { show, chosen: () => MB.tests.running()?.answers[i], onpick: (n) => { MB.tests.answer(i, n); count2(); } })),
          el("div", { class: "row" }, MB.button({ label: test.drill ? "Finish" : "Hand in the test", icon: "check", onclick: handIn }),
            MB.button({ label: "Cancel", kind: "quiet", onclick: async () => { if (await MB.askConfirm({ title: "Cancel without a result?", text: "Your answers so far are thrown away.", yes: "Cancel the test", danger: true })) { clearInterval(timer); MB.tests.cancel(); MB.refresh(); } } })))],
      leave: () => clearInterval(timer)
    };
  };

  // ---------- MY PERFORMANCE: ALL COURSES ----------
  // The page behind "My Performance" in the menu: totals, then the courses with tests, then the other courses you've started.
  MB.pages.performances = () => {
    // How the questions of the lessons went in one course: how many there were, and how many were right the first time
    const questionsOf = (course) => MB.lessonsOf(course).reduce((sum, lesson) => {
      const { quizDone, firsts } = MB.progress.record(course.id, lesson.id);
      return quizDone ? { right: sum.right + lesson.quiz.filter((question, i) => question.options[firsts?.[i]]?.right).length, total: sum.total + lesson.quiz.length } : sum;
    }, { right: 0, total: 0 });
    const all = MB.courses.map((course) => ({ course, stats: MB.progress.courseStats(course), questions: questionsOf(course), tests: MB.tests.of(course.id),
      passed: MB.tests.of(course.id).filter((test) => MB.tests.best(course.id, test.id)?.passed).length }));
    const sum = (what) => all.reduce((total, one) => total + what(one), 0);
    const right = sum((one) => one.questions.right), asked = sum((one) => one.questions.total);
    const share = ({ right, total }) => total ? `, ${Math.round(right / total * 100)}% of the questions right the first time` : "";
    const fact = (value, words) => el("li", null, el("strong", null, value), el("span", null, words));
    const row = ({ course, stats, questions, tests, passed }) => el("li", null, el("a", { href: tests.length ? `#/performance/${course.id}` : `#/course/${course.id}` },
      icon(MB.categories.find((one) => one.id === course.category)?.icon || "book-open", 22),
      el("span", null, el("strong", null, course.title), el("span", null, `${stats.done} of ${MB.plural(stats.total, "lesson")} finished${share(questions)}`)),
      el("span", { class: "test-best" }, tests.length ? `${passed} of ${MB.plural(tests.length, "test")} passed` : ""),
      icon("chevron-right", 20)));
    const part = (title, text, list) => list.length > 0 && el("section", { class: "panel stack" }, el("h2", null, title), el("p", { class: "hint" }, text), el("ul", { class: "test-list" }, list.map(row)));
    const started = all.filter((one) => !one.tests.length && (one.stats.done || one.questions.total));
    return {
      title: "My performance",
      content: [
        MB.pageHeader({ title: "My performance", text: "Your results from all courses. Open a course to take its tests and to see what to practice next." }),
        el("ul", { class: "panel fact-tiles" }, fact(String(sum((one) => one.stats.done)), "lessons finished"), fact(asked ? `${Math.round(right / asked * 100)}%` : "–", "of the lesson questions right the first time"),
          fact(String(sum((one) => one.passed)), "tests passed"), fact(MB.duration(Math.round(sum((one) => MB.tests.time(one.course)) / 60)), "spent learning")),
        part("Courses with tests", "Choose one. Its tests, your scores and your weak subjects are on the next page.", all.filter((one) => one.tests.length)),
        part("Other courses you've started", "These have no separate tests. The questions in step 5 of every lesson count.", started)
      ]
    };
  };

  // ---------- MY PERFORMANCE: ONE COURSE ----------
  const testList = (course, tests) => el("ul", { class: "test-list" }, tests.map((test) => {
    const best = MB.tests.best(course.id, test.id), tries = MB.tests.results(course.id, test.id).length;
    return el("li", null, el("a", { href: `#/test/${course.id}/${test.id}` }, MB.tick(Boolean(best?.passed), best?.passed ? "Passed" : "Not passed yet"),
      el("span", null, el("strong", null, test.title), el("span", null, `${MB.plural(test.sections.reduce((sum, one) => sum + one.count, 0), "question")}, ${test.minutes} minutes`)), el("span", { class: "test-best" }, best ? `Best: ${best.score}%${tries > 1 ? ` in ${tries} tries` : ""}` : "Not tried yet"), icon("chevron-right", 18)));
  }));
  MB.pages.performance = ({ courseId }) => {
    const course = MB.findCourse(courseId), tests = MB.tests.of(courseId);
    if (!course || !tests.length) return MB.pages.missing();
    const stats = MB.progress.courseStats(course), subjects = MB.tests.subjects(courseId), lessons = MB.lessonsOf(course);
    const quizzes = lessons.map((lesson) => ({ lesson, ...MB.progress.record(courseId, lesson.id) })).filter((one) => one.quizDone)
      .map(({ lesson, firsts }) => ({ lesson, right: lesson.quiz.filter((question, i) => question.options[firsts?.[i]]?.right).length, total: lesson.quiz.length }));
    const quizRight = quizzes.reduce((sum, one) => sum + one.right, 0), quizTotal = quizzes.reduce((sum, one) => sum + one.total, 0), shaky = quizzes.filter((one) => one.right / one.total < 0.7);
    const fact = (value, words) => el("li", null, el("strong", null, value), el("span", null, words));
    const nextTest = course.gate && tests.find((one) => one.level && !MB.tests.passed(course, one.level));
    return {
      title: `My performance: ${course.title}`,
      content: [
        MB.pageHeader({ title: "My performance", text: `Everything you did in "${course.title}", and what to practice next.`, crumbs: [["My performance", "#/performance"], [course.title]], actions: MB.button({ label: "Open the course", icon: "book-open", kind: "plain", href: `#/course/${courseId}` }) }),
        el("ul", { class: "panel fact-tiles" }, fact(`${Math.round(stats.done / stats.total * 100)}%`, `of the course: ${stats.done} of ${stats.total} lessons`), fact(quizTotal ? `${Math.round(quizRight / quizTotal * 100)}%` : "–", "of the lesson questions right the first time"),
          fact(tests.some((one) => one.level) ? `${course.modules.filter((_, i) => MB.tests.passed(course, i + 1)).length} of ${course.modules.length}` : String(MB.tests.results(courseId).length), course.classes ? "class tests passed" : "level tests passed"), fact(MB.duration(Math.round(MB.tests.time(course) / 60)), "spent learning")),
        el("div", { class: "columns" }, el("div", { class: "stack-wide" },
          el("section", { class: "panel stack" }, el("h2", null, course.classes ? "Class tests" : "Level tests"), el("p", { class: "hint" }, course.classes ? "One for every class. Take them in any order, as often as you like." : "Each one opens the next level. If you already know a subject, take its test right away and skip ahead."), testList(course, tests.filter((one) => one.level))),
          tests.some((one) => one.group === "aptitude") && el("section", { class: "panel stack" }, el("h2", null, "Aptitude practice"), el("p", { class: "hint" }, "Timed tests for the entrance test of the trade. Every start makes new questions."), testList(course, tests.filter((one) => one.group === "aptitude")))),
        el("div", { class: "stack-wide" },
          el("section", { class: "panel stack" }, el("h2", null, "What to do next"),
            subjects.length ? advice(courseId, subjects) : el("p", null, "Take a test or some exercises first. Then this place shows your weak subjects and the lessons that help."),
            shaky.length > 0 && [el("h3", null, "Lessons worth a second look"), el("ul", { class: "goals" }, shaky.slice(0, 5).map((one) => el("li", null, icon("rotate-ccw", 17), el("span", null, lessonLink(courseId, one.lesson.id), ` (${one.right} of ${one.total} right the first time)`))))],
            stats.next && MB.button({ label: `Next lesson: ${stats.next.title}`, after: "arrow-right", small: true, href: `#/lesson/${courseId}/${stats.next.id}` }),
            nextTest && MB.button({ label: nextTest.title, icon: "list-checks", kind: "plain", small: true, href: `#/test/${courseId}/${nextTest.id}` })),
          el("section", { class: "panel panel-grey stack" }, el("h2", null, "Your subjects"), subjects.length ? [el("ul", { class: "score-list" }, subjects.map(scoreRow)), el("p", { class: "hint" }, "Weakest first, from your newest tests and exercises.")] : el("p", null, "Nothing here yet."))))
      ]
    };
  };

  // Shown in place of a lesson whose level is still closed
  MB.lockedLevel = (course, lesson) => {
    const number = MB.tests.levelNumber(course, lesson), test = MB.tests.levelTest(course, number - 1), first = course.modules[number - 2];
    return { title: lesson.title, content: [
      MB.pageHeader({ title: `Level ${number} is still closed`, text: `"${lesson.title}" builds on level ${number - 1}: ${first.title}.`, crumbs: [["Courses", "#/courses"], [course.title, `#/course/${course.id}`], [lesson.title]] }),
      el("section", { class: "panel stack" }, el("h2", null, "Show what you know, and it opens"), el("p", null, `Pass the ${test.title.replace(/:.*/, "").toLowerCase()} with ${test.pass}%. You can take it right now, also without the lessons, if you already know the subject. Passing a higher test opens all levels before it too.`),
        el("div", { class: "row" }, MB.button({ label: "Take the test", icon: "list-checks", href: `#/test/${course.id}/${test.id}` }), MB.button({ label: "Back to the course", kind: "plain", href: `#/course/${course.id}` })))
    ] };
  };
})();
