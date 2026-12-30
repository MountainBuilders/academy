// engineering-report.js = the short report of an electronics project, and handing the project in.
// Engineers write down what a device has to do, what they measured and what went wrong.
// Without that, nobody can repeat their work or make it better.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;
  const wordsIn = (text) => (String(text || "").match(/\S+/g) || []).length;
  const isComplete = (test) => Boolean(test.what.trim() && test.expected.trim() && test.measured.trim());

  // Which project is this, seen from its course? For example the level project of level 2.
  const placeOf = (project) => {
    const { courseId, lessonId } = project.lesson || {};
    const course = MB.findCourse(courseId);
    if (!course?.levels) return {};
    const number = course.modules.findIndex((module) => module.project === lessonId) + 1;
    return { course, isFinal: lessonId === MB.grades.FINAL, number, level: course.modules[number - 1] };
  };

  MB.report = {
    placeOf,
    // Level projects and the capstone only count with a report. For all other projects it's a good habit.
    isNeeded: (project) => { const { isFinal, number } = placeOf(project); return Boolean(project.report && (isFinal || number)); },
    // What has to be in it: [done, words]
    needs(project) {
      const { report } = project, { isFinal } = placeOf(project);
      const words = isFinal ? 30 : 10; // the capstone is the proof for the whole course, so it asks for more
      return [
        [wordsIn(report.requirements) >= words, `Report: what the device has to do (${words} words or more)`],
        isFinal && [wordsIn(report.decisions) >= words, `Report: your three most important decisions (${words} words or more)`],
        [report.tests.filter(isComplete).length >= (isFinal ? 10 : 3), `Report: ${isFinal ? "ten" : "three"} tests, each with an expected and a measured result`],
        [wordsIn(report.faults) >= words, `Report: ${isFinal ? "the faults, and how you found them" : "a fault, and how you found it"} (${words} words or more)`],
        [wordsIn(report.next) >= 10, "Report: what you would improve next (10 words or more)"]
      ].filter(Boolean);
    },
    // The whole report as text, for an email
    text(project) {
      const { requirements, decisions, tests, faults, next } = project.report;
      const { course, isFinal, number, level } = placeOf(project);
      return [
        "Hi Mountain Builders,", "", `This is my project "${project.name}".`,
        course && `Course: ${course.title}${isFinal ? ", final project" : number ? `, level ${number}: ${level.title}` : ""}`,
        "", "WHAT IT HAS TO DO", requirements || "-",
        ...(isFinal ? ["", "MY MOST IMPORTANT DECISIONS", decisions || "-"] : []),
        "", "TESTS", ...(tests.some(isComplete) ? tests.filter(isComplete).map((test, i) => `${i + 1}. ${test.what}: expected ${test.expected}, measured ${test.measured}`) : ["-"]),
        "", "A FAULT, AND HOW I FOUND IT", faults || "-",
        "", "WHAT I WOULD IMPROVE NEXT", next || "-",
        "", "WHAT I LEARNED", project.learned || "-",
        project.link && `\nLink: ${project.link}`
      ].filter((line) => typeof line === "string").join("\n");
    }
  };

  // ---------- THE FORM ----------
  // change = saves a change to the project, onchange = runs after every change
  MB.reportPanel = ({ project, change, onchange }) => {
    const saved = el("p", { class: "save-note", role: "status" });
    const save = (edit) => { saved.textContent = change((p) => edit(p.report)) ? "Saved" : "Not saved: browser storage is full or blocked"; onchange?.(); };
    const needed = MB.report.isNeeded(project), { isFinal } = placeOf(project);

    const longField = (key, label, hint) => {
      const box = MB.input({ type: "textarea", rows: 3, max: 2000, value: project.report[key], oninput: () => save((report) => { report[key] = box.value; }) });
      return MB.field({ label, hint, input: box });
    };

    // One row for each test
    const rows = el("tbody");
    const examples = [["Current through the LED", "10 mA", "9.4 mA"], ["Battery nearly empty (3 V)", "still shines", "2 mA, too dark"], ["Battery the wrong way round", "nothing breaks", "LED gets 9 V backward"]];
    const drawRows = (tests) => MB.fill(rows, tests.map((test, i) => el("tr", null,
      [["what", "What you tested"], ["expected", "Expected"], ["measured", "Measured"]].map(([key, words], n) => {
        const box = MB.input({ value: test[key], max: 160, "aria-label": `${words}, test ${i + 1}`, placeholder: examples[i]?.[n] ? `Such as: ${examples[i][n]}` : words, oninput: () => save((report) => { report.tests[i][key] = box.value; }) });
        return el("td", null, box);
      }))));
    const addTest = () => {
      let tests;
      save((report) => { report.tests.push({ what: "", expected: "", measured: "" }); tests = report.tests; });
      drawRows(tests);
      rows.querySelector("tr:last-child input").focus();
    };
    drawRows(project.report.tests);

    return el("section", { class: "panel stack" },
      el("div", { class: "panel-head" }, el("h2", null, "Engineering report"), saved),
      el("p", null, isFinal ? "This report is the proof of your work. Somebody who has never seen your device should understand from it what it does, why you built it this way, and how you know that it works." : needed ? "This project counts for your certificate, so it needs a report. Short is fine. Write down what really happened, also if it isn't pretty."
        : "You don't have to fill this in for a small project. Try it anyway: it's the habit that separates engineers from people who guess."),
      longField("requirements", "What does it have to do?", "Give numbers where you can: how bright, how long, how exact, how much current."),
      isFinal && longField("decisions", "Which three decisions were the most important?", "For each one: what did you choose, what was the other option, and what did you give up?"),
      el("div", null, el("h3", null, "Tests"),
        el("p", { class: "hint" }, "Write the expected result before you measure. You measure in the Circuit Lab, or read the recording of the pretend board."),
        el("table", { class: "report-table" }, el("thead", null, el("tr", null, ["What you tested", "Expected", "Measured"].map((words) => el("th", { scope: "col" }, words)))), rows),
        MB.button({ label: "Add a test", icon: "plus", kind: "plain", small: true, onclick: addTest })),
      longField("faults", "What went wrong, and how did you find the cause?", "Something always goes wrong. Name the symptom, what you checked and what it was."),
      longField("next", "What would you improve next?", "Name one weakness of this version and how you would fix it."));
  };

  // ---------- HANDING IT IN ----------
  // There is no server, so handing in means sending an email. The report is already written into it.
  MB.handInPanel = ({ project, change }) => {
    const box = el("section", { class: "panel stack" });
    const latest = () => MB.projects.find(project.id) || project; // the report may have changed since the page was opened
    const draw = () => {
      const { handedInAt } = latest();
      MB.fill(box, el("h2", null, "Hand in this project"),
        el("p", null, "Send your report to Mountain Builders. The email is already written. Add a screenshot of your circuit or your program yourself, because a website can't attach files for you."),
        MB.mailButtons({ subject: `Project: ${project.name}`, small: true, text: () => MB.report.text(latest()) }),
        handedInAt ? el("p", { class: "row" }, icon("circle-check", 18), `Handed in ${MB.timeAgo(handedInAt)}`)
          : MB.button({ label: "I sent it", icon: "check", kind: "plain", small: true, onclick: () => { change((p) => { p.handedInAt = Date.now(); }); MB.store.log("built", `Handed in the project "${project.name}"`, `#/projects/${project.id}`); draw(); } }),
        el("p", { class: "hint" }, "Handing in is your choice and doesn't change your points. No teacher grades every project, so an answer can't be promised. If you're under 18, ask a parent or guardian first, and leave names and addresses out of your pictures."));
    };
    draw();
    return box;
  };
})();
