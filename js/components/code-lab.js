// code-lab.js = a small coding area inside a lesson: files, editor, Run button and output.
// (The full-size version with folders is js/pages/coding.js.)
window.MB = window.MB || {};

(() => {
  const { el } = MB;

  // Every lab and output panel on the page, so they can all be closed when the page changes
  const open = new Set();
  MB.closeLabs = () => { open.forEach((lab) => lab.close()); open.clear(); };

  // files     = { "main.py": "code", ... }     saved = the student's own version, if there is one
  // tests     = if given, a "Check my answer" button appears
  // answers   = what to type into input() while checking
  // world     = what is connected to a pretend Arduino or Pico
  // autoRun   = run once right away       hideCode = show only the result, with the code folded away
  // openFile  = the file to show first
  // onedit    = called with all files after a change
  // onresult  = called after a check with { problem, tests, output }
  MB.codeLab = ({ kind, files: original, saved, tests, answers, world, readOnly = false, autoRun = false, hideCode = false, openFile, label, about, onedit, onresult }) => {
    const files = { ...original, ...(saved || {}) };
    const names = Object.keys(files);
    const entry = MB.mainFile[kind];
    let current = names.includes(entry) ? entry : names[0];
    // For web pages, start with the file students are meant to change (the last one)
    if (kind === "web" && names.length > 1 && !readOnly) current = names[names.length - 1];
    if (names.includes(openFile)) current = openFile;

    // Python programs with input() need answers typed beforehand
    const answerBox = MB.input({ type: "textarea", rows: 2, value: answers || "" });
    const answerField = MB.field({ label: "Answers for input()", hint: "Type one answer per line before you run.", input: answerBox });
    const updateAnswerField = () => { answerField.hidden = !(kind === "python" && /\binput\s*\(/.test(files[entry] || "")); };

    const panel = MB.outputPanel({
      kind, fit: hideCode,
      onplace(problem, jump) {
        if (problem.file && problem.file in files && problem.file !== current) show(problem.file);
        const go = editor.showLine(problem.line, true);
        if (jump) go();
      },
      onask: (problem) => MB.chat.askAbout({ ...about, code: files[problem.file] || files[entry], language: kind, error: problem.message, line: problem.line }),
      onstate(isRunning) {
        runButton.disabled = isRunning;
        if (checkButton) checkButton.disabled = isRunning;
        stopButton.hidden = !isRunning;
      },
      onresult: (result) => { if (checking) onresult?.(result); }
    });

    let checking = false;
    const run = (withTests) => {
      checking = withTests;
      panel.start({ files, entry, tests: withTests ? tests : "", answers: answerBox.value, world });
    };

    const runButton = MB.button({ label: "Run", icon: "play", kind: tests ? "plain" : "main", onclick: () => run(false) });
    const checkButton = tests && MB.button({ label: "Check my answer", icon: "list-checks", onclick: () => run(true) });
    const stopButton = MB.button({ label: "Stop", icon: "square", kind: "plain", hidden: true, onclick: () => panel.stop() });
    const resetButton = !readOnly && MB.button({
      label: "Start over", icon: "rotate-ccw", kind: "quiet", small: true,
      onclick: async () => {
        if (!(await MB.askConfirm({ title: "Start over?", text: "This puts back the code you started with. Your changes here will be lost.", yes: "Start over" }))) return;
        for (const name of names) files[name] = original[name];
        editor.open(files[current], current);
        onedit?.({ ...files });
        updateAnswerField();
      }
    });

    const editor = MB.codeEditor({
      value: files[current], file: current, autoHeight: true, readOnly,
      label: label || "Code",
      onrun: () => run(Boolean(tests)),
      onedit(code) {
        files[current] = code;
        updateAnswerField();
        onedit?.({ ...files });
      }
    });

    // Tabs, only when there is more than one file
    const tabs = names.length > 1 && el("div", { class: "file-tabs" }, names.map((name) =>
      el("button", { type: "button", class: "file-tab", "aria-pressed": String(name === current), onclick: () => show(name) }, name)));
    const show = (name) => {
      current = name;
      editor.open(files[name], name);
      tabs?.childNodes?.forEach((tab) => tab.setAttribute("aria-pressed", String(tab.textContent === name)));
    };

    updateAnswerField();
    const code = [tabs, editor.node,
      el("div", { class: "code-lab-bar" }, checkButton, runButton, stopButton, resetButton,
        !readOnly && el("p", { class: "hint keyboard-hint" }, "Esc, then Tab, leaves the code box.")),
      answerField];
    const lab = {
      node: el("div", { class: "code-lab" },
        hideCode ? [panel.node, el("details", { class: "code-lab-hidden" }, el("summary", null, "See the code behind this"), code)] : [code, panel.node]),
      run: () => run(false),
      close() { panel.close(); editor.close(); }
    };
    open.add(lab);
    if (autoRun) queueMicrotask(() => run(false)); // web examples show their page right away
    return lab;
  };
})();
