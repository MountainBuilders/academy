// check.js = a page for people who write courses. It isn't in the menu: open index.html#/check
// It reads every lesson, runs all the code in it and lists what needs fixing.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;

  // ---------- READING A COURSE ----------
  const isText = (value) => (Array.isArray(value) ? value.length > 0 && value.every(isText) : /\S/.test(value || ""));
  const isId = (value) => /^[a-z0-9-]+$/.test(value || "");
  const isOnlyOne = (id, list) => list.filter((one) => one.id === id).length === 1;
  const hasMainFile = ({ kind, files }) => MB.mainFile[kind] in files;
  const lessonsIn = (course) => (course.modules || []).flatMap((module) => module.lessons || []);

  // Every rule is a line with: [step of the lesson, what must be true, what to say if it isn't].
  // If a part is missing completely, the rule can't be checked. That counts as "not true".
  const findBroken = (rules) => rules.filter(([, mustBeTrue]) => {
    try { return !mustBeTrue(); } catch { return true; }
  }).map(([step, , message]) => ({ step, message }));

  const courseRules = (course) => [
    [0, () => isId(course.id), "The id may only contain small letters, numbers and dashes."],
    [0, () => isOnlyOne(course.id, MB.courses), "Another course has the same id."],
    [0, () => MB.findCategory(course.category), `There is no subject called "${course.category}". The list is in js/core/catalog.js.`],
    [0, () => isText(course.title) && isText(course.summary) && isText(course.level) && isText(course.objectives), "It needs a title, a summary, a level and objectives."],
    [0, () => course.modules.every((module) => isText(module.title) && module.lessons.length > 0), "It needs modules, each with a title and lessons."],
    [0, () => !course.parts || course.parts.flatMap((part) => part.modules).join() === course.modules.map((_, i) => i).join(), "parts has to name every module once and in order, counted from 0."],
    [0, () => lessonsIn(course).length > 1, "It needs at least two lessons, because the first-week plan uses two."],
    [0, () => !course.levels || course.modules.every((module) => isText(module.text) && isText(module.skills) && module.lessons.some((lesson) => lesson.id === module.project)), "Every level needs a text, skills for its certificate, and project: the id of the lesson with the level project."]
  ];

  const exerciseRules = {
    written: ({ minWords, checklist, sample }) => [
      [4, () => minWords > 0 && isText(checklist), "A written exercise needs minWords and a checklist."],
      [4, () => [sample].flat().join(" ").match(/\S+/g).length >= minWords, "The sample answer has fewer words than minWords asks for."]
    ],
    numbers: ({ fields, solution }) => [
      [4, () => fields.length > 0 && fields.every((field) => isText(field.label) && isText(field.help) && Number.isFinite(field.answer)), "Each field needs a label, a help text and an answer that is a number."],
      [4, () => isText(solution), "It needs a solution that explains the sums."]
    ],
    ladder: ({ ladder, rungs, tests, solution }) => [
      [4, () => isText(rungs) && (ladder.match(/^\s*rung \? ->/gm) || []).length === rungs.length, "Every gap ( rung ? -> ) needs a label in rungs."],
      [4, () => MB.checkLadder({ ladder, tests }, rungs.map(() => "")).some((one) => !one.passed), "The empty ladder already passes every test."],
      [4, () => MB.checkLadder({ ladder, tests }, solution.rungs).every((one) => one.passed), `The solution fails: ${(() => { try { return MB.checkLadder({ ladder, tests }, solution.rungs).filter((one) => !one.passed).map((one) => `${one.name} (${one.message})`).join(", "); } catch (problem) { return problem.message; } })()}`],
      [4, () => isText(solution.text), "It needs a solution with a text that explains it."]
    ],
    circuit: ({ bench, goals, solution }) => [
      [4, () => goals.length > 0 && goals.every(([name, isTrue]) => isText(name) && typeof isTrue === "function"), "A circuit exercise needs goals, each with a name and a check."],
      [4, () => !MB.checkCircuit({ bench, goals }, {}).every((goal) => goal.passed), "The circuit that students start with already reaches every goal, so there is nothing to solve."],
      [4, () => MB.checkCircuit({ bench, goals }, solution.settings).every((goal) => goal.passed), `The solution doesn't reach: ${missedGoals({ bench, goals, solution })}`],
      [4, () => Object.entries(solution.settings).every(([name, value]) => canChoose(bench, name, value)), "The solution uses a value that can't be chosen on the workbench."],
      [4, () => isText(solution.text), "It needs a solution with a text that explains the sums."]
    ],
    code: (exercise) => [
      [4, () => hasMainFile(exercise), `The files need one called ${MB.mainFile[exercise.kind]}.`],
      [4, () => isText(exercise.tests), "It needs tests, because they decide whether the exercise is solved."],
      [4, () => Object.keys(exercise.solution).every((name) => name in exercise.files), "The solution changes a file that the exercise doesn't have."]
    ]
  };

  // Which goals does the solution of a circuit exercise miss?
  const missedGoals = ({ bench, goals, solution }) => {
    try { return MB.checkCircuit({ bench, goals }, solution.settings).filter((goal) => !goal.passed).map((goal) => `${goal.name} (${goal.message})`).join(", ") || "nothing"; } catch (problem) { return problem.message; }
  };
  // Can the student really choose this value for this part?
  const canChoose = ({ circuit, controls = [] }, name, value) => {
    const control = controls.find((one) => (one.part || one.pick) === name);
    if (!control) return ["open", "closed"].includes(value) && MB.circuit.parse(circuit).parts.some((part) => part.name === name && ["switch", "button"].includes(part.kind));
    return control.options ? control.options.some((option) => [option].flat()[0] === value) : Number(value) >= control.min && Number(value) <= control.max;
  };

  // Every drawing in a lesson is drawn once, to see whether it works. Gives back what went wrong.
  const drawingProblem = (parts) => {
    const texts = [...(JSON.stringify(parts) || "").matchAll(/```(circuit|breadboard|chart|trade|ladder)\\n(.*?)```/g)].map(([, name, text]) => [name, JSON.parse(`"${text}"`)]);
    for (const [name, text] of texts) {
      try {
        if (name === "chart") MB.lineChart(JSON.parse(text));
        else ({ circuit: MB.circuitFigure, breadboard: MB.breadboardFigure, trade: MB.tradeFigure, ladder: MB.ladderFigure })[name](text);
      } catch (problem) { return `${name}: ${problem.message} (${text.trim().split("\n")[0]})`; }
    }
    return "";
  };
  const drawingRules = (steps) => steps.map((part, i) => [i + 1, () => !drawingProblem(part), `A drawing doesn't work. ${drawingProblem(part)}`]);
  // A workbench or an explorer has to appear without an error
  const canDraw = (make) => { try { return Boolean(make()); } catch (problem) { console.warn(problem); return false; } };

  const lessonRules = (course, lesson) => {
    const { demo, practice, exercise, quiz, project } = lesson;
    const makeExerciseRules = exerciseRules[exercise?.kind in MB.mainFile ? "code" : exercise?.kind];
    return [
      [1, () => isId(lesson.id), "The id may only contain small letters, numbers and dashes."],
      [1, () => isOnlyOne(lesson.id, lessonsIn(course)), "Another lesson of this course has the same id."],
      [1, () => isText(lesson.title) && isText(lesson.goal) && lesson.minutes > 0, "It needs a title, a goal and minutes."],
      [1, () => isText(lesson.explain), "explain is empty."],
      [1, () => !course.levels || (isText(lesson.why) && !/^\s*```/.test(lesson.explain[0])), "A lesson in a big course needs why (\"Why it matters\"), and explain has to start with words."],
      [1, () => !course.levels || !/:\s*$/.test(lesson.explain[0]), "The first paragraph ends with a colon, but \"Why it matters\" comes right after it."],
      [2, () => demo.text || demo.before || demo.files, "The demo needs text, files, or before and after."],
      [2, () => !demo?.ladder || canDraw(() => MB.ladderLab({ ladder: demo.ladder }).node.querySelector("svg")), "The ladder of the demo doesn't work. Look at the console (F12)."],
      [2, () => !course.gate || [lesson.objectives, lesson.summary, lesson.terms?.flat(), lesson.stage].every(isText) && lesson.worked?.every((one) => isText(one.title) && isText(one.steps)), "A lesson in this course needs stage, objectives, terms, worked examples and a summary."],
      [2, () => !demo?.bench || canDraw(() => MB.circuitBench({ ...demo.bench, live: false })), "The workbench of the demo doesn't work. Look at the console (F12)."],
      [2, () => !demo?.explorer || canDraw(() => MB.explorer(demo.explorer)), "The chart with sliders doesn't work. Look at the console (F12)."],
      [3, () => !practice?.bench || canDraw(() => MB.circuitBench({ ...practice.bench, live: false })), "The workbench of the practice doesn't work. Look at the console (F12)."],
      [2, () => !demo?.before || [demo.before, demo.after].every((side) => isText(side.title) && isText(side.text)), "before and after both need a title and a text."],
      [2, () => !demo?.files || (hasMainFile(demo) && (!demo.open || demo.open in demo.files)), "The demo needs a kind and its main file, and open must be the name of one of its files."],
      [3, () => practice.steps.length > 0 && practice.steps.every((step) => isText(step.task)), "The practice needs steps, each with a task."],
      [3, () => !practice?.files || hasMainFile(practice), "The practice needs a kind and its main file."],
      [4, () => makeExerciseRules, "The kind of the exercise must be python, javascript, web, arduino, circuit, ladder, written or numbers."],
      [4, () => isText(exercise.task) && isText(exercise.hints), "The exercise needs a task and at least one hint."],
      ...(makeExerciseRules?.(exercise) || []),
      [5, () => quiz.length > 0, "The quiz has no questions."],
      ...(quiz || []).flatMap(({ ask, options }, i) => [
        [5, () => isText(ask) && options.length > 1 && options.every((option) => isText(option.text) && isText(option.why)), `Question ${i + 1} needs ask and at least two options, each with text and why.`],
        [5, () => options.filter((option) => option.right).length === 1, `Question ${i + 1} needs exactly one option with right: true.`]
      ]),
      [5, () => !(quiz?.length > 2) || new Set(quiz.map(({ options }) => options.findIndex((option) => option.right))).size > 1, "The right answer is always in the same place. Mix them up."],
      [6, () => isText(project.title) && Array.isArray(project.brief) && isText(project.brief) && isText(project.steps), "The project needs a title, a brief (a list of paragraphs) and steps."],
      [6, () => !project?.files || hasMainFile(project), "The project has files, so it needs a kind and its main file."],
      ...linkRules([[lesson.explain, lesson.why, lesson.safety], demo, practice, exercise, quiz, project]),
      ...drawingRules([lesson.explain, demo, practice, exercise, quiz, project])
    ];
  };

  // Links to other pages of this site, such as [Loops](#/lesson/python-foundations/loops)
  const leadsSomewhere = (address) => {
    const [page, first, second] = address.replace("#/", "").split("/");
    if (page === "lesson") return MB.findLesson(first, second);
    if (page === "course") return MB.findCourse(first);
    if (page === "courses" && first) return MB.findCategory(first);
    return page in MB.pages || page === "";
  };
  const linkRules = (steps) => steps.flatMap((part, i) =>
    [...(JSON.stringify(part) || "").matchAll(/\]\((#\/[^)\s]*)\)/g)].map(([, address]) => [i + 1, () => leadsSomewhere(address), `The link ${address} leads nowhere.`]));

  // ---------- CHALLENGES, VIDEOS AND SHOWCASE ----------
  // These are typed in by hand, so this finds the usual mistakes. Gives back a list of sentences.
  const contentProblems = () => {
    const problems = [];
    const [year, month, day] = MB.challengeStart.split("-").map(Number);
    if (new Date(year, month - 1, day).getDay() !== 1) problems.push(`challenges.js: ${MB.challengeStart} isn't a Monday.`);
    MB.challengeList.forEach((one) => {
      if (!isId(one.id) || !isOnlyOne(one.id, MB.challengeList)) problems.push(`challenges.js: the id "${one.id}" needs small letters and dashes, and may only be used once.`);
      if (!MB.findCategory(one.category)) problems.push(`challenges.js: there is no subject called "${one.category}" (${one.title}).`);
      if (![one.title, one.goal, one.steps, one.rule, one.more].every(isText) || !(one.minutes > 0)) problems.push(`challenges.js: "${one.title || one.id}" needs a title, minutes, a goal, steps, a rule and more.`);
    });
    Object.entries(MB.lessonVideos).forEach(([place, video]) => {
      if (!MB.findLesson(...place.split("/"))) problems.push(`lesson-videos.js: there is no lesson called "${place}".`);
      else if (!MB.lessonVideo(...place.split("/"))) problems.push(`lesson-videos.js: the link for "${place}" isn't a YouTube link or an mp4 or webm file: ${video?.link || "nothing"}`);
    });
    // CS50 videos: every code has 11 signs and is used once, and every lesson and course that is named exists
    const { videos, lessons, more, courses: cs50Courses } = MB.cs50;
    const codes = videos.map((one) => one.code);
    videos.forEach(({ code, title, seconds }, i) => {
      if (!/^[\w-]{11}$/.test(code) || !(seconds > 0)) problems.push(`cs50-videos.js: "${title}" needs a code with 11 signs and a length such as "7:30".`);
      if (codes.indexOf(code) !== i) problems.push(`cs50-videos.js: the code ${code} is there twice.`);
    });
    cs50Courses.forEach((one) => { if (!MB.findCategory(one.subject)) problems.push(`cs50-videos.js: there is no subject called "${one.subject}" (${one.title}).`); });
    Object.entries(lessons).forEach(([place, list]) => {
      if (!MB.findLesson(...place.split("/"))) problems.push(`cs50-videos.js: there is no lesson called "${place}".`);
      else if (!list.every(({ code }) => codes.includes(code))) problems.push(`cs50-videos.js: a video of "${place}" isn't in the list of courses below it.`);
    });
    Object.entries(more).forEach(([ours, theirs]) => {
      if (!MB.findCourse(ours) || !theirs.every((id) => cs50Courses.some((one) => one.id === id))) problems.push(`cs50-videos.js: "more" names a course that doesn't exist (${ours}).`);
    });
    // Videos by other people: every line is complete, and every lesson has a video from this list or from CS50
    Object.entries(MB.youtubeVideos).forEach(([place, list]) => {
      if (!MB.findLesson(...place.split("/"))) problems.push(`youtube-videos.js: there is no lesson called "${place}".`);
      list.forEach(([title, code, length, maker]) => {
        if (!isText(title) || !isText(maker) || !/^[\w-]{11}$/.test(code) || !/^\d+(:\d\d)+$/.test(length)) problems.push(`youtube-videos.js: a video of "${place}" needs a title, a code with 11 signs, a length such as "7:30", and who made it.`);
      });
    });
    Object.keys(MB.youtubeNotes).forEach((id) => { if (!MB.findCourse(id)) problems.push(`youtube-videos.js: there is a sentence for the course "${id}", but no such course.`); });
    MB.courses.filter((course) => course.category !== "high-school").flatMap((course) => lessonsIn(course).map((lesson) => `${course.id}/${lesson.id}`)).forEach((place) => { // the high school classes have no videos yet
      if (!MB.youtubeVideos[place]?.length && !lessons[place]) problems.push(`youtube-videos.js: the lesson "${place}" has no video yet.`);
    });
    MB.showcase.forEach((one) => {
      if (one.permission !== true) problems.push(`showcase.js: "${one.title}" is hidden, because it doesn't say  permission: true .`);
      if (![one.title, one.maker, one.text].every(isText)) problems.push(`showcase.js: "${one.title || "a project without a title"}" needs a title, a maker and a text.`);
    });
    // Tests: every level has one, every subject has a name, and every lesson that is recommended exists
    Object.entries(MB.courseTests).forEach(([id, tests]) => {
      const course = MB.findCourse(id);
      if (!course) return problems.push(`course-tests.js: there is no course called "${id}".`);
      if (course.gate) course.modules.forEach((_, i) => { if (!MB.tests.levelTest(course, i + 1)) problems.push(`course-tests.js: level ${i + 1} of "${id}" has no test.`); });
      tests.forEach((test) => test.sections.forEach(({ subject }) => { if (!MB.testSubjects[subject]) problems.push(`course-tests.js: there is no subject called "${subject}".`); }));
      Object.values(MB.testSubjects).flatMap(([, list]) => list).concat(MB.questionBank.map((one) => one.lesson)).forEach((lesson) => { if (!Object.keys(MB.courseTests).some((one) => MB.findLesson(one, lesson))) problems.push(`The tests name a lesson that doesn't exist: "${lesson}".`); });
    });
    const { on, sponsors, google } = MB.partners;
    sponsors.forEach((one) => { if (!isText(one.name) || !/^https?:\/\/\S+\.\S+/.test(one.link || "")) problems.push(`partners.js: "${one.name || "a sponsor without a name"}" needs a name and a link that starts with https://`); });
    if ((google.client || google.slot) && !(/^ca-pub-\d{10,20}$/.test(google.client) && /^\d{6,12}$/.test(google.slot))) problems.push('partners.js: the Google numbers look wrong. client starts with "ca-pub-" and slot has only digits.');
    if (on && !sponsors.length && !google.client) problems.push("partners.js: ads are on, but there is no sponsor and no Google number.");
    return problems;
  };

  // ---------- RUNNING THE CODE ----------
  // Each judge looks at what a program did and says what is wrong with it, if anything
  const mustWork = ({ problem, output }) => (problem ? `It stops with an error: ${problem.message}`
    : output.split("\n").find((line) => /^(I can't find a|Could not load)/.test(line)));
  const mustNotPass = ({ problem, tests }) => !problem && tests.length > 0 && tests.every((test) => test.passed) &&
    "The code that students start with already passes every check, so there is nothing to solve.";
  const mustPass = ({ problem, tests }) => {
    if (problem) return `The solution stops with an error: ${problem.message}`;
    if (!tests.length) return "No checks were found in tests.";
    return tests.filter((test) => !test.passed).map((test) => `The solution fails "${test.name}": ${test.message}`).join(" ");
  };

  // Everything in a lesson that can run
  // practice.repair = true: the code has mistakes on purpose, and the student repairs them
  const mustFail = ({ problem }) => (problem ? "" : "This practice is about repairing code, but the code runs without an error.");
  // The code of a project may ask for answers. Nobody types them here, so that alone isn't a mistake.
  const projectWorks = (result) => (/^InputNeeded/.test(result.problem?.message || "") ? "" : mustWork(result));
  const programsOf = ({ demo, practice, exercise, project }) => {
    const canRun = (part) => part?.files && part.kind in MB.mainFile;
    return [
      canRun(demo) && { ...demo, step: 2, name: "example", judge: mustWork },
      canRun(practice) && { ...practice, step: 3, name: "practice code", judge: practice.repair ? mustFail : mustWork },
      canRun(exercise) && { ...exercise, step: 4, name: "code to start with", judge: mustNotPass },
      canRun(exercise) && { ...exercise, step: 4, name: "solution", files: { ...exercise.files, ...exercise.solution }, judge: mustPass },
      canRun(project) && { ...project, step: 6, name: "code of the project", world: project.files[MB.worldFile[project.kind]], judge: projectWorks }
    ].filter(Boolean);
  };

  // ---------- THE PAGE ----------
  MB.pages.check = () => {
    const choice = MB.input({ type: "select", options: [["", "All courses"], ...MB.courses.map((course) => [course.id, course.title])] });
    const status = el("p", { role: "status" });
    const bar = el("div");
    const stage = el("div", { class: "preview-stage check-stage" });
    const results = el("div", { class: "stack" });
    let job = null; // the program that is running now

    const setRunning = (isRunning) => { startButton.disabled = isRunning; choice.disabled = isRunning; stopButton.hidden = !isRunning; };
    const stop = () => { job?.stop(); job = null; };

    // Runs one program and waits for it. After Stop the wait never ends, so nothing below it goes on.
    const run = async ({ kind, files, tests, answers, world }) => {
      const result = { output: "", problem: null, tests: [] };
      await new Promise((resolve) => {
        job = MB.runner.start({
          kind, files, tests, answers, world, entry: MB.mainFile[kind], holder: stage,
          on: {
            status() {},
            output(piece) { if (piece.stream !== "board") result.output += piece.text; }, // "board" is the recording of the pins
            failure(problem) { result.problem ||= problem; },
            tests(list) { result.tests = list; },
            done: resolve
          }
        });
      });
      stop();
      return result;
    };

    // One box for each course: green if all is well, otherwise with a list of what to fix
    const drawResults = (courses, found, isOver) => MB.fill(results, courses.map((course) => {
      const mine = found.filter((one) => one.course === course);
      if (!mine.length && !isOver) return null;
      return el("div", { class: mine.length ? "tests" : "tests tests-passed" },
        el("h3", null, `${course.title || course.id}: ${mine.length ? `${MB.plural(mine.length, "thing")} to fix` : "nothing to fix"}`),
        mine.length > 0 && el("ul", null, mine.map(({ lesson, step, message }) => el("li", { class: "test-bad" }, icon("x", 17), el("div", null,
          lesson ? el("a", { href: `#/lesson/${course.id}/${lesson.id}/${step}` }, `${lesson.title}: ${MB.steps[step - 1]}`) : el("strong", null, "The course itself"),
          el("p", { class: "test-message" }, message))))));
    }));

    const start = async () => {
      const courses = choice.value ? [MB.findCourse(choice.value)] : MB.courses;
      const lessons = courses.flatMap((course) => lessonsIn(course).map((lesson) => ({ course, lesson })));
      const found = [
        ...courses.flatMap((course) => findBroken(courseRules(course)).map((one) => ({ ...one, course }))),
        ...lessons.flatMap(({ course, lesson }) => findBroken(lessonRules(course, lesson)).map((one) => ({ ...one, course, lesson })))
      ];
      const programs = lessons.flatMap(({ course, lesson }) => programsOf(lesson).map((program) => ({ ...program, course, lesson })));
      let pythonIsMissing = false;

      setRunning(true);
      drawResults(courses, found, false);
      for (const [index, program] of programs.entries()) {
        const { course, lesson, step, name, kind, judge } = program;
        MB.fill(bar, MB.progressBar({ done: index, total: programs.length, label: "Programs checked" }));
        status.textContent = `Running program ${index + 1} of ${programs.length}. ${lesson.title}: ${name}`;
        if (kind === "python" && pythonIsMissing) continue;
        const result = await run(program);
        pythonIsMissing = /^PythonMissing/.test(result.problem?.message);
        const message = pythonIsMissing ? "Python could not be downloaded, so the Python code was not checked. It needs the internet." : judge(result);
        if (message) {
          found.push({ course, lesson, step, message });
          drawResults(courses, found, false);
        }
      }
      setRunning(false);
      MB.fill(bar, MB.progressBar({ done: 1, total: 1, label: "Programs checked" }));
      status.textContent = `Finished. ${MB.plural(lessons.length, "lesson")} read, ${MB.plural(programs.length, "program")} run, ${found.length ? `${MB.plural(found.length, "thing")} to fix.` : "nothing to fix."}`;
      drawResults(courses, found, true);
    };

    const startButton = MB.button({ label: "Start checking", icon: "list-checks", onclick: start });
    const stopButton = MB.button({ label: "Stop", icon: "square", kind: "plain", hidden: true, onclick: () => { stop(); setRunning(false); status.textContent = "Stopped."; } });

    // A file with a typing mistake doesn't load, so its course never arrives
    const lost = [...document.querySelectorAll('script[src^="js/courses/"]')].map((script) => script.getAttribute("src")).filter((file) => !MB.courseFiles.has(file));
    const mistakes = contentProblems();

    return {
      title: "Check the courses",
      content: [
        MB.pageHeader({ title: "Check the courses", text: "For people who write courses. This page reads every lesson, runs all the code in it and lists what needs fixing." }),
        lost.length > 0 && el("section", { class: "panel stack", role: "alert" }, el("h2", null, "Files that didn't load"),
          el("ul", { class: "stack" }, lost.map((file) => el("li", null, el("code", null, file)))),
          el("p", null, "There is probably a typing mistake inside, such as a missing comma or bracket. Press F12, open Console and reload the page. The red line names the file and the line number.")),
        el("section", { class: "panel stack" }, el("h2", null, "Challenges, videos and showcase"),
          mistakes.length ? el("ul", { class: "why-list" }, mistakes.map((words) => el("li", null, words)))
            : el("p", null, `${MB.plural(MB.challengeList.length, "challenge")}, ${MB.plural(Object.keys(MB.lessonVideos).length, "video")} of your own, ${MB.plural(MB.cs50.videos.length, "CS50 video")}, ${MB.plural(Object.values(MB.youtubeVideos).flat().length, "video")} by other people and ${MB.plural(MB.showcase.length, "showcase project")}. Nothing to fix.`)),
        el("section", { class: "panel stack" }, el("h2", null, "Courses"),
          el("div", { class: "check-form" }, MB.field({ label: "What to check", input: choice }), startButton, stopButton),
          el("p", { class: "hint" }, "Keep this page in view until it's finished, because browsers slow down pages you can't see. Python code needs the internet."),
          status, bar, stage, results)
      ],
      leave: stop
    };
  };
})();
