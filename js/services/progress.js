// progress.js = the rules for what counts as progress.
// A lesson is finished only when its exercise is solved AND its questions are answered.
// Reading a page or clicking around never counts.
window.MB = window.MB || {};

(() => {
  // The six steps of every lesson, in order
  MB.steps = ["Explain", "Demonstrate", "Practice together", "Your turn", "Evaluate", "Build"];

  // What we know about one lesson. Gives back {} if it was never opened.
  const record = (courseId, lessonId) => MB.store.data.courses[courseId]?.lessons[lessonId] || {};

  // Changes what we know about one lesson
  const update = (courseId, lessonId, changes) => MB.store.change((data) => {
    const course = data.courses[courseId] ||= { startedAt: null, lessons: {} };
    course.lessons[lessonId] = { ...course.lessons[lessonId], ...changes };
  });

  const isDone = (courseId, lessonId) => Boolean(record(courseId, lessonId).doneAt);

  // Called after an exercise or a quiz: is the whole lesson finished now?
  const checkFinished = (courseId, lessonId) => {
    const { exerciseDone, quizDone, doneAt } = record(courseId, lessonId);
    if (doneAt || !exerciseDone || !quizDone) return;
    const { course, lesson } = MB.findLesson(courseId, lessonId);
    update(courseId, lessonId, { doneAt: Date.now() });
    MB.habits.countThisWeek();
    MB.store.log("lesson", `Finished the lesson "${lesson.title}"`, `#/lesson/${courseId}/${lessonId}`);
    MB.toast(`Lesson finished: ${lesson.title}`);
    const part = partOf(course, lesson);
    if (part.finished) {
      MB.store.log("badge", `Earned the badge "${part.title}"`, `#/badge/${courseId}/${part.number}`);
      MB.toast(`New badge: ${part.title}`);
    }
    if (courseStats(course).finished) {
      MB.store.log("course", `Finished the course "${course.title}"`, `#/course/${courseId}`);
      MB.toast(`Course finished: ${course.title}`);
    }
  };

  const start = (course) => {
    if (MB.store.data.courses[course.id]?.startedAt) return;
    MB.store.change((data) => {
      const saved = data.courses[course.id] ||= { lessons: {} };
      saved.startedAt = Date.now();
    });
    MB.store.log("start", `Started the course "${course.title}"`, `#/course/${course.id}`);
  };

  const courseStats = (course) => {
    const lessons = MB.lessonsOf(course);
    const done = lessons.filter((lesson) => isDone(course.id, lesson.id)).length;
    const next = lessons.find((lesson) => !isDone(course.id, lesson.id)) || null;
    return {
      started: Boolean(MB.store.data.courses[course.id]?.startedAt),
      startedAt: MB.store.data.courses[course.id]?.startedAt || 0,
      total: lessons.length,
      done,
      next,                                  // the first lesson that isn't finished
      finished: done === lessons.length
    };
  };

  // ---------- PARTS AND BADGES ----------
  // A long course is easier in pieces. Every part has two to four lessons and gives a badge when all of them are finished.
  // Normally each module is a part. A course can join small modules with "parts" (see js/courses/ai-basics.js).
  // In a big course with  levels: true  the parts are called levels, and each of them also gives a certificate.
  const partsOf = (course) => (course.parts || course.modules.map((module, i) => ({ title: module.title, modules: [i] }))).map((part, i, all) => {
    const modules = part.modules.map((place) => course.modules[place]);
    const lessons = modules.flatMap((module) => module.lessons);
    const done = lessons.filter((lesson) => isDone(course.id, lesson.id)).length;
    return { course, title: part.title, word: course.classes ? "Class" : course.levels ? "Level" : "Part", number: i + 1, of: all.length, modules, lessons, done, total: lessons.length, finished: done === lessons.length };
  });
  const partOf = (course, lesson) => partsOf(course).find((part) => part.lessons.includes(lesson));
  const badges = () => MB.courses.flatMap(partsOf);

  // Where "Continue" should lead: the course used last, at the lesson that was open.
  // If that lesson is finished, it is the next unfinished one. Gives back null for new students.
  const resume = () => {
    const choices = MB.courses.flatMap((course) => {
      const stats = courseStats(course);
      if (!stats.started || stats.finished) return [];
      const lessons = MB.lessonsOf(course).map((lesson) => ({ ...record(course.id, lesson.id), lesson }));
      const last = lessons.reduce((a, b) => ((b.seenAt || 0) > (a.seenAt || 0) ? b : a));
      const pick = last.seenAt && !last.doneAt ? last : lessons.find((one) => one.lesson === stats.next);
      return [{ course, lesson: pick.lesson, step: pick.step || 1, opened: Boolean(pick.seenAt), at: last.seenAt || stats.startedAt }];
    });
    return choices.sort((a, b) => b.at - a.at)[0] || null;
  };

  // The numbers for the dashboard and My Progress
  const totals = () => {
    const stats = MB.courses.map((course) => ({ course, ...courseStats(course) }));
    const { projects } = MB.store.data;
    return {
      courses: stats,
      coursesStarted: stats.filter((one) => one.started).length,
      coursesDone: stats.filter((one) => one.finished).length,
      lessons: stats.reduce((sum, one) => sum + one.total, 0),
      lessonsDone: stats.reduce((sum, one) => sum + one.done, 0),
      projects: projects.length,
      projectsDone: projects.filter((project) => project.completedAt).length,
      subjectsTried: new Set(stats.filter((one) => one.done > 0).map((one) => one.course.category)).size
    };
  };

  // Each milestone counts finished work. None are given for logging in or clicking.
  const milestones = () => {
    const now = totals();
    return [
      { title: "First lesson finished", how: "Solve the exercise and answer the questions in any lesson.", count: now.lessonsDone, goal: 1 },
      { title: "First project built", how: "Finish every step of a project, then mark it as complete.", count: now.projectsDone, goal: 1 },
      { title: "First course finished", how: "Finish every lesson in one course.", count: now.coursesDone, goal: 1 },
      { title: "Three subjects tried", how: "Finish a lesson in three different subjects.", count: now.subjectsTried, goal: 3 },
      { title: "Five projects built", how: "Complete five projects of any kind.", count: now.projectsDone, goal: 5 }
    ].map((one) => ({ ...one, count: Math.min(one.count, one.goal), reached: one.count >= one.goal }));
  };

  MB.progress = { record, update, isDone, checkFinished, start, courseStats, partsOf, partOf, badges, resume, totals, milestones };
})();
