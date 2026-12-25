// output-panel.js = shows what a program did: its text, its page, its errors and its test results.
// Lessons and the Coding Workspace both use it.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;

  // A list of checks, each with a tick or a cross: [{ name, passed, message }]
  MB.testList = (tests) => {
    const passed = tests.filter((test) => test.passed).length;
    return el("div", { class: `tests ${passed === tests.length && tests.length ? "tests-passed" : ""}` },
      el("h3", null, tests.length ? `${passed} of ${MB.plural(tests.length, "check")} passed` : "No checks were found"),
      el("ul", null, tests.map((test) => el("li", { class: test.passed ? "test-good" : "test-bad" },
        icon(test.passed ? "check" : "x", 17),
        el("div", null,
          el("span", { class: "only-for-screen-readers" }, test.passed ? "Passed: " : "Not yet: "),
          el("span", null, test.name),
          !test.passed && el("p", { class: "test-message" }, test.message))))));
  };

  // kind      = "python", "javascript", "web" or "arduino"
  // fit       = make a web preview exactly as high as its page, and leave out the line above it
  // onplace   = called when the student clicks "Go to line 3"
  // onask     = called when the student clicks "Ask about this error"
  // onstate   = called with true when a program starts and false when it ends
  // onresult  = called once per run with { problem, tests, output }
  MB.outputPanel = ({ kind, fit = false, idleText, onplace, onask, onstate, onresult }) => {
    const status = el("p", { class: "run-status", role: "status", hidden: fit }, idleText || "Press Run to see what your code does.");
    const stage = el("div", { class: "preview-stage", hidden: kind !== "web" });
    const screen = el("pre", { class: "screen", tabindex: 0, "aria-label": "Program output", hidden: true });
    const problemBox = el("div", { role: "alert" });
    const testBox = el("div", { role: "status" });
    const pinBox = el("div", { class: "pin-recording" }); // what the pins of a pretend Arduino or Pico did
    const node = el("div", { class: "output-panel" }, status, testBox, problemBox, stage, screen, pinBox);

    let job = null;       // the program that is running or showing its page
    let running = false;
    let result = null;
    let startedAt = 0;

    // Text is collected and drawn once per frame. Drawing every letter on its own would be slow.
    let waiting = [];
    let drawing = 0;
    const draw = () => {
      drawing = 0;
      screen.hidden = false;
      for (const { stream, text } of waiting) screen.append(stream === "out" ? text : el("span", { class: `screen-${stream}` }, text));
      waiting = [];
      screen.scrollTop = screen.scrollHeight;
    };
    const flush = () => { cancelAnimationFrame(drawing); if (waiting.length) draw(); };

    const setRunning = (value) => {
      running = value;
      node.classList.toggle("is-running", value);
      onstate?.(value);
    };

    const stop = () => {
      job?.stop();
      job = null;
      flush();
      if (running) {
        setRunning(false);
        status.textContent = "Stopped.";
      }
    };

    const showProblem = (problem) => {
      const help = MB.explainError(problem.message);
      const place = problem.line && `line ${problem.line}${problem.file ? ` of ${problem.file}` : ""}`;
      const [, name = "Error", detail = problem.message] = problem.message.match(/^(\w+):\s*([\s\S]*)$/) || [];
      const names = { TimeLimit: "Time ran out", TooMuchOutput: "Too much output", InputNeeded: "Waiting for an answer", PythonMissing: "Python isn't available", FileMissing: "File missing",
        CompileError: "The compiler stopped", OutsideTheList: "Outside the list", DivideByZero: "Divided by zero", NoSuchPin: "No such pin", NoInterrupt: "No interrupt here" };
      MB.fill(problemBox, el("div", { class: "problem" },
        el("h3", null, icon("circle-alert", 18), `${names[name] || name}${place ? ` on ${place}` : ""}`),
        el("p", { class: "problem-message" }, detail),
        help && el("p", null, el("strong", null, "What it means: "), MB.inline(help.means)),
        help && el("div", null, el("strong", null, "Try this:"), el("ul", null, help.tips.map((tip) => el("li", null, MB.inline(tip))))),
        problem.trace && el("details", null, el("summary", null, "Full error report"), el("pre", null, problem.trace)),
        el("div", { class: "row" },
          problem.line && onplace && MB.button({ label: `Go to line ${problem.line}`, kind: "plain", small: true, onclick: () => onplace(problem, true) }),
          onask && MB.button({ label: "Ask about this error", icon: "message-square", kind: "quiet", small: true, onclick: () => onask(problem) }))));
      if (problem.line) onplace?.(problem, false); // mark the line, but don't move the cursor
    };

    const showTests = (tests) => { MB.fill(testBox, MB.testList(tests)); };

    // world = what is connected to a pretend Arduino or Pico, see js/services/arduino.js and js/services/pico.js
    const start = ({ files, entry, tests, answers, world }) => {
      stop();
      MB.fill(screen); MB.fill(problemBox); MB.fill(testBox); MB.fill(pinBox);
      screen.hidden = true;
      result = { problem: null, tests: null, output: "" };
      let recording = null;
      startedAt = performance.now();
      setRunning(true);
      job = MB.runner.start({
        kind, files, entry, tests, answers, world, fit, holder: stage,
        on: {
          status(what) {
            status.textContent = what === "loading"
              ? "Getting Python ready. This takes a few seconds and needs the internet."
              : tests ? "Checking your code..." : "Running...";
            if (what === "running") startedAt = performance.now();
          },
          output(piece) {
            if (piece.stream === "board") { // not text, but a recording of the pins
              recording = JSON.parse(piece.text);
              return MB.fill(pinBox, recording.pins.length > 0 && MB.pinTimeline({ ...recording, space: status.clientWidth }));
            }
            result.output += piece.text;
            waiting.push(piece);
            drawing ||= requestAnimationFrame(draw);
          },
          failure(problem) {
            flush();
            // A page can report several errors. The first is usually the cause of the rest.
            if (result.problem) return;
            result.problem = problem;
            showProblem(problem);
          },
          tests(list) {
            result.tests = list;
            showTests(list);
          },
          done() {
            flush();
            setRunning(false);
            status.hidden = fit && !result.problem;
            const seconds = ((performance.now() - startedAt) / 1000).toFixed(1);
            status.textContent = result.problem ? "Stopped by an error."
              : kind === "web" ? "Your page is ready. Try it below."
              : recording && !tests ? `Finished. That was ${Number(recording.seconds.toFixed(1))} s on the pretend board.${result.output || recording.pins.length ? "" : " It didn't print anything and used no pins."}`
              : result.output || tests ? `Finished in ${seconds} s.`
              : `Finished in ${seconds} s. It didn't print anything. Use ${kind === "python" ? "print()" : "console.log()"} to show a value.`;
            onresult?.(result);
          }
        }
      });
    };

    return {
      node, start, stop,
      get running() { return running; },
      // Called when the page is left
      close() { onstate = null; onresult = null; stop(); }
    };
  };
})();
