// practice-tests.js = puts tests together, saves their results, and finds out what a student should practice next.
// Which tests exist: js/content/course-tests.js. The questions: js/content/trade-questions/
//
// A test is made from a "seed", a number that decides every dice roll. The same seed always makes the same test.
// That's why a test survives a reload: only the seed, the start time and the answers have to be saved.
window.MB = window.MB || {};

(() => {
  const KEEP = 60; // how many results are saved. Old ones fall out, but the best result of every test stays.

  // ---------- A DICE THAT CAN REPEAT ITSELF ----------
  const dice = (seed) => {
    let state = seed >>> 0;
    const next = () => { // the "mulberry32" method
      state = (state + 0x6d2b79f5) >>> 0;
      let t = Math.imul(state ^ (state >>> 15), state | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const r = {
      int: (from, to) => from + Math.floor(next() * (to - from + 1)),
      chance: (part) => next() < part,
      pick: (list) => list[Math.floor(next() * list.length)],
      mix(list) { const copy = [...list]; for (let i = copy.length - 1; i > 0; i -= 1) { const j = Math.floor(next() * (i + 1)); [copy[i], copy[j]] = [copy[j], copy[i]]; } return copy; }
    };
    return r;
  };

  // ---------- MAKING QUESTIONS ----------
  // Mixes the answers. "last" (No answer) always stays at the end, like on the real test.
  const finish = (r, question, maker) => {
    const options = question.sorted ? [...question.options].sort((a, b) => a.text.localeCompare(b.text)) : r.mix(question.options);
    return { ...question, options: question.last ? [...options, question.last] : options, subject: maker.subject, lesson: maker.lesson, level: maker.level };
  };
  // Takes count questions. Every maker is used once before any is used twice, and the same question never comes twice.
  const draw = (r, makers, count) => {
    const found = [], asked = new Set();
    for (let round = 0; round < 12 && found.length < count; round += 1) {
      for (const maker of r.mix(makers)) {
        if (found.length === count) break;
        const question = maker.make(r), key = `${question.ask}|${question.picture || ""}|${question.options.find((one) => one.right)?.text}`;
        if (asked.has(key)) continue;
        asked.add(key);
        found.push(finish(r, question, maker));
      }
    }
    return found.sort((a, b) => a.level - b.level); // easy ones first
  };
  const drawReading = (r, count, levels) => {
    const fitting = r.mix(MB.readingTexts.filter((one) => levels.includes(one.level))).slice(0, Math.ceil(count / 5)).sort((a, b) => a.level - b.level);
    return fitting.flatMap((one) => one.questions.map((question) => ({ ...finish(r, question, { subject: "reading", lesson: "aptitude-reading-space", level: one.level }), passage: one })));
  };

  const testsOf = (courseId) => MB.courseTests[courseId] || [];
  // drill-<lesson> = ten questions about one lesson, without a clock
  const drillMakers = (lessonId) => {
    const own = MB.questionBank.filter((one) => one.lesson === lessonId), subjects = MB.drillSubjects[lessonId] || own.map((one) => one.subject); // too few of its own? Then others from the same subject join in
    return [...own, ...(own.length < 10 ? MB.questionBank.filter((one) => one.lesson !== lessonId && subjects.includes(one.subject)) : [])];
  };
  const find = (courseId, testId) => {
    const test = testsOf(courseId).find((one) => one.id === testId);
    if (test) return test;
    const found = testId.startsWith("drill-") && MB.courseTests[courseId] && MB.findLesson(courseId, testId.slice(6));
    return found && drillMakers(found.lesson.id).length ? { id: testId, drill: found.lesson.id, title: `More exercises: ${found.lesson.title}`, minutes: 0, pass: 0, count: 10, text: "Ten questions, without a clock. You see the answer right after each one." } : null;
  };
  const build = (test, seed) => {
    const r = dice(seed);
    if (test.drill) { const own = MB.questionBank.filter((one) => one.lesson === test.drill); const first = draw(r, own.length ? own : drillMakers(test.drill), 10); return first.length < 10 ? [...first, ...draw(r, drillMakers(test.drill).filter((one) => !own.includes(one)), 10 - first.length)] : first; }
    return test.sections.flatMap(({ subject, count, levels }) => (subject === "reading" ? drawReading(r, count, levels) : draw(r, MB.questionBank.filter((one) => one.subject === subject && levels.includes(one.level)), count)));
  };

  // ---------- THE TEST THAT IS RUNNING ----------
  const running = () => MB.store.data.testNow;
  const start = (courseId, testId, pace = 1) => MB.store.change((data) => { data.testNow = { courseId, testId, pace, seed: Math.floor(Math.random() * 2 ** 31), at: Date.now(), answers: [] }; });
  // pace = how much time somebody chose: 1 = normal, 1.5 or 2 = more time, 0 = no clock
  const minutesFor = (test, { pace = 1 }) => Math.round((test.minutes || 0) * pace);
  const answer = (index, choice) => MB.store.change((data) => { if (data.testNow) data.testNow.answers[index] = choice; });
  const cancel = () => MB.store.change((data) => { data.testNow = null; });

  // Counts the right answers, in total and for every subject, and saves the result
  const hand = (courseId, test, questions, now) => {
    const { answers, at, seed } = now, minutes = minutesFor(test, now);
    const subjects = {};
    questions.forEach((question, i) => {
      const one = subjects[question.subject] ||= [0, 0];
      one[1] += 1;
      if (question.options[answers[i]]?.right) one[0] += 1;
    });
    const right = Object.values(subjects).reduce((sum, [good]) => sum + good, 0), total = questions.length, score = Math.floor(right / total * 100);
    const seconds = Math.min(Math.round((Date.now() - at) / 1000), minutes ? minutes * 60 : test.minutes ? 86400 : 3600);
    const passed = !test.drill && score >= test.pass && (!test.least || areasOf(subjects).every((area) => area.score >= test.least));
    const result = { id: MB.newId(), courseId, testId: test.id, at: Date.now(), seconds, minutes, right, total, score, passed, subjects, seed, answers: Array.from({ length: total }, (_, i) => (Number.isInteger(answers[i]) ? answers[i] : -1)) };
    const isFirstPass = passed && !resultsOf(courseId, test.id).some((one) => one.passed);
    MB.store.change((data) => {
      data.testNow = null;
      data.tests.unshift(result);
      // Only the newest results keep their answers for looking back. That saves space.
      data.tests.forEach((one, i) => { if (i > 11) one.answers = []; });
      const best = new Set(), keep = [];
      for (const one of data.tests) if (!best.has(`${one.courseId}/${one.testId}/${one.passed}`) || keep.length < KEEP) { best.add(`${one.courseId}/${one.testId}/${one.passed}`); keep.push(one); }
      data.tests = keep;
    });
    if (isFirstPass) {
      MB.habits.countThisWeek();
      MB.store.log("badge", `Passed "${test.title}"`, `#/test/${courseId}/${test.id}`);
      if (test.level && MB.findCourse(courseId).gate) MB.toast(test.level < testsOf(courseId).filter((one) => one.level).length ? `Level ${test.level + 1} is open` : "You passed the final assessment");
    }
    return result;
  };
  const resultsOf = (courseId, testId) => MB.store.data.tests.filter((one) => one.courseId === courseId && (!testId || one.testId === testId));
  const best = (courseId, testId) => resultsOf(courseId, testId).reduce((top, one) => (!top || one.passed > top.passed || (one.passed === top.passed && one.score > top.score) ? one : top), null);

  // ---------- LEVELS THAT OPEN ----------
  const levelTest = (course, number) => testsOf(course.id).find((one) => one.level === number) || null;
  const passed = (course, number) => { const test = levelTest(course, number); return !test || resultsOf(course.id, test.id).some((one) => one.passed); };
  // Level 1 is always open. Whoever passes the test of level 5 has shown enough to open level 6 too.
  const isOpen = (course, number) => {
    if (!course.gate || number <= 1) return true;
    for (let one = number - 1; one <= course.modules.length; one += 1) if (passed(course, one)) return true;
    return false;
  };
  const levelNumber = (course, lesson) => course.modules.findIndex((module) => module.lessons.includes(lesson)) + 1;

  // ---------- WHAT TO PRACTICE NEXT ----------
  const areas = [["Mathematics", ["arithmetic", "algebra", "geometry", "trigonometry", "applied"]], ["Mechanical reasoning", ["reasoning", "mechanics", "motors", "tools"]], ["Physics", ["physics"]], ["Electrical fundamentals", ["electricity", "circuits"]],
    ["Electronics", ["electronics"]], ["Automation and control", ["automation"]], ["Technical reading", ["reading", "drawings"]], ["Elevator systems", ["elevators"]], ["Safety awareness", ["safety"]], ["Troubleshooting", ["diagnosis"]], ["Patterns and space", ["patterns", "spatial"]], ["The apprenticeship", ["career"]]];
  const scoreOf = ([right, total]) => Math.round(right / total * 100);
  const areasOf = (subjects) => areas.map(([title, names]) => {
    const sums = names.reduce(([right, total], name) => [right + (subjects[name]?.[0] || 0), total + (subjects[name]?.[1] || 0)], [0, 0]);
    return { title, right: sums[0], total: sums[1], score: sums[1] ? scoreOf(sums) : 0 };
  }).filter((one) => one.total);
  // Every subject with the newest 30 or so answers. Old results count less and less, because people learn.
  const subjects = (courseId) => {
    const sums = {};
    for (const one of resultsOf(courseId)) for (const [name, [right, total]] of Object.entries(one.subjects)) {
      const sum = sums[name] ||= [0, 0];
      if (sum[1] < 30) { sum[0] += right; sum[1] += total; }
    }
    return Object.entries(sums).filter(([name]) => MB.testSubjects[name]).map(([name, [right, total]]) => ({ name, title: MB.testSubjects[name][0], lessons: MB.testSubjects[name][1], right, total, score: scoreOf([right, total]) })).sort((a, b) => a.score - b.score);
  };

  // ---------- TIME SPENT LEARNING ----------
  // Counts only while the page is visible and somebody did something in the last three minutes.
  let touched = Date.now();
  ["pointerdown", "keydown", "scroll", "pointermove"].forEach((name) => window.addEventListener(name, () => { touched = Date.now(); }, { passive: true }));
  const watchTime = (courseId, lessonId) => {
    const timer = setInterval(() => {
      if (document.hidden || Date.now() - touched > 180000) return;
      MB.progress.update(courseId, lessonId, { seconds: (MB.progress.record(courseId, lessonId).seconds || 0) + 20 });
    }, 20000);
    return () => clearInterval(timer);
  };
  const time = (course) => MB.lessonsOf(course).reduce((sum, lesson) => sum + (MB.progress.record(course.id, lesson.id).seconds || 0), 0) + resultsOf(course.id).reduce((sum, one) => sum + one.seconds, 0);

  MB.tests = { minutesFor, dice, find, build, of: testsOf, running, start, answer, cancel, hand, results: resultsOf, best, levelTest, passed, isOpen, levelNumber, areasOf, subjects, watchTime, time, hasDrill: (courseId, lessonId) => Boolean(find(courseId, `drill-${lessonId}`)) };
})();
