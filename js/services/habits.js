// habits.js = helps students come back and remember: Quick Review, the weekly streak and the first-week plan.
// The pages that show them are in js/pages/review.js and js/pages/plan.js.
window.MB = window.MB || {};

(() => {
  // ---------- DAYS AND WEEKS ----------
  // Midnight at the start of a day. "add" moves it some days on, and summer time can't confuse it.
  const dayStart = (time = Date.now(), add = 0) => {
    const date = new Date(time);
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + add).getTime();
  };
  const daysUntil = (time) => Math.round((dayStart(time) - dayStart()) / 86400000);

  // A week is named after its Monday, such as "2026-12-21"
  const weekOf = (time = Date.now(), weeksBack = 0) => {
    const date = new Date(time);
    const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate() - ((date.getDay() + 6) % 7) - 7 * weeksBack);
    return [monday.getFullYear(), monday.getMonth() + 1, monday.getDate()].map((part) => String(part).padStart(2, "0")).join("-");
  };

  // ==================== THE WEEKLY STREAK ====================
  // A week counts when a lesson, project, challenge or Quick Review was finished in it.
  // Missing one week is fine. Only two missed weeks in a row start the count again.
  const countThisWeek = () => {
    const week = weekOf();
    if (!MB.store.data.weeks.includes(week)) MB.store.change((data) => { data.weeks.push(week); });
  };

  const activeWeeks = () => {
    const { weeks, courses, projects } = MB.store.data;
    const lessonTimes = Object.values(courses).flatMap((course) => Object.values(course.lessons).map((lesson) => lesson.doneAt));
    const projectTimes = projects.map((project) => project.completedAt);
    return new Set([...weeks, ...[...lessonTimes, ...projectTimes].filter(Number.isFinite).map((time) => weekOf(time))]);
  };

  const streak = () => {
    const active = activeWeeks();
    const isActive = (weeksBack) => active.has(weekOf(Date.now(), weeksBack));
    let weeks = 0;
    let missed = 0;
    // Go back week by week. This week isn't over, so it can't be a missed one.
    for (let back = 0; missed < 2 && back < 1000; back++) {
      if (isActive(back)) { weeks += 1; missed = 0; }
      else if (back > 0) missed += 1;
    }
    return {
      weeks,
      thisWeek: isActive(0),
      skipped: weeks > 0 && !isActive(1) && isActive(2), // last week was the free skip
      last: [7, 6, 5, 4, 3, 2, 1, 0].map(isActive)       // the last eight weeks, the oldest first
    };
  };

  // ==================== QUICK REVIEW ====================
  // Remembering something just before you forget it makes it stick. So the questions of finished
  // lessons come back: first after 2 days, then after 7, 21, 60 and 120. A wrong answer comes back tomorrow.
  const FIRST = 2;
  const WAIT = [1, 7, 21, 60, 120]; // days, by level. The level goes up with every right answer.
  const COUNT = 5;                  // questions in one review

  // Every question of every finished lesson, with the day it is due
  const pool = () => MB.courses.flatMap((course) => MB.lessonsOf(course).flatMap((lesson) => {
    const { doneAt } = MB.progress.record(course.id, lesson.id);
    if (!doneAt) return [];
    return lesson.quiz.map((question, i) => {
      const id = `${course.id}/${lesson.id}/${i}`;
      const saved = MB.store.data.recall[id];
      return { id, course, lesson, question, level: saved?.level || 0, due: saved?.due || dayStart(doneAt, FIRST), at: saved?.at || 0 };
    });
  }));

  const shuffle = (list) => {
    const mixed = [...list];
    for (let i = mixed.length - 1; i > 0; i--) {
      const other = Math.floor(Math.random() * (i + 1));
      [mixed[i], mixed[other]] = [mixed[other], mixed[i]];
    }
    return mixed;
  };

  // How things stand: how many are ready, and when the next ones come
  const reviewState = () => {
    const all = pool();
    const ready = all.filter((one) => one.due <= Date.now());
    return { total: all.length, ready: ready.length, nextIn: all.length && !ready.length ? daysUntil(Math.min(...all.map((one) => one.due))) : 0 };
  };

  // Chooses the questions. Different lessons come first, because mixing subjects helps you remember.
  // If nothing is due, students can still practice early with the questions they saw longest ago.
  const pickQuestions = () => {
    const all = pool();
    const ready = shuffle(all.filter((one) => one.due <= Date.now()));
    const early = !ready.length;
    const choices = early ? shuffle(all).sort((a, b) => a.at - b.at) : ready;
    const seen = new Set();
    const firsts = choices.filter(({ lesson }) => !seen.has(lesson) && seen.add(lesson));
    return { early, questions: [...firsts, ...choices.filter((one) => !firsts.includes(one))].slice(0, COUNT) };
  };

  // Remembers the answer. Practicing early doesn't move a question further away.
  const answerQuestion = ({ id, level, due }, right, early) => MB.store.change((data) => {
    const next = right ? Math.min(WAIT.length - 1, level + 1) : 0;
    data.recall[id] = right && early ? { level, due, at: Date.now() } : { level: next, due: dayStart(Date.now(), WAIT[next]), at: Date.now() };
  });

  const finishReview = (right, total) => {
    MB.store.change((data) => { data.lastReview = Date.now(); });
    countThisWeek();
    MB.store.log("review", `Quick Review: ${right} of ${total} right`, "#/review");
  };

  // ==================== THE FIRST-WEEK PLAN ====================
  // Seven small goals. The site sees by itself which ones are done.
  const planGoals = () => {
    const { plan, lastReview } = MB.store.data;
    const course = plan && MB.findCourse(plan.courseId);
    if (!course) return null;
    const [first, second] = MB.lessonsOf(course);
    const link = (lesson, step) => `#/lesson/${course.id}/${lesson.id}/${step}`;
    const one = MB.progress.record(course.id, first.id);
    const project = MB.projects.forLesson(course.id, first.id);
    const projectLink = project ? `#/projects/${project.id}` : link(first, 6);
    const goals = [
      { title: `Try "${first.title}"`, text: "Go through steps 1 to 4 and solve the exercise.", href: link(first, Math.min(4, one.step || 1)), done: Boolean(one.exerciseDone) },
      { title: "Answer the three questions", text: "Step 5 finishes the lesson. Wrong answers are fine, you can try again.", href: link(first, 5), done: Boolean(one.doneAt) },
      { title: `Start your project "${first.project.title}"`, text: "Tick off the first step. It's yours, so make it about something you like.", href: projectLink, done: Boolean(project && (project.completedAt || MB.projects.stepsDone(project))) },
      { title: `Finish "${second.title}"`, text: "Your second lesson: exercise and questions.", href: link(second, Math.min(5, MB.progress.record(course.id, second.id).step || 1)), done: MB.progress.isDone(course.id, second.id) },
      { title: "Finish your project", text: "Do the last steps and write down what you learned.", href: projectLink, done: Boolean(project?.completedAt) },
      { title: "Do a Quick Review", text: "Five questions, about three minutes. See what stayed in your head.", href: "#/review", done: Boolean(lastReview && lastReview >= plan.at) }
    ];
    goals.push({ title: "Rest and look back", text: "Show someone what you made, and tell them how you did it.", href: project ? `#/projects/${project.id}` : "#/progress", done: goals.every((goal) => goal.done) });
    const done = goals.filter((goal) => goal.done).length;
    return { course, goals, done, finished: done === goals.length, next: goals.findIndex((goal) => !goal.done) };
  };

  const startPlan = (course) => {
    MB.progress.start(course);
    MB.store.change((data) => { data.plan = { courseId: course.id, at: Date.now() }; });
  };
  const endPlan = () => MB.store.change((data) => { data.plan = null; });

  // ==================== BACKUPS ====================
  // The work is only in this browser. After three finished things without a backup, the dashboard says so. Then once a month.
  // Students who are signed in have a copy online, so they don't need the reminder.
  const needsBackup = () => {
    if (MB.account.state === "in") return false;
    const { lastBackup } = MB.store.data;
    const { lessonsDone, projectsDone } = MB.progress.totals();
    return lessonsDone + projectsDone >= 3 && !(lastBackup && Date.now() - lastBackup < 30 * 86400000);
  };

  MB.habits = { weekOf, countThisWeek, streak, reviewState, pickQuestions, answerQuestion, finishReview, shuffle, planGoals, startPlan, endPlan, needsBackup };
})();
