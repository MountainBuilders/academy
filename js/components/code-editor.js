// code-editor.js = the box students type code in.
// The hard part (colors, line numbers, undo, closing brackets) is done by CodeMirror 5,
// a free editor in vendor/codemirror. This file sets it up the way we want it.
window.MB = window.MB || {};

(() => {
  const { el } = MB;

  // Which coloring rules to use, by file ending or language name
  const modes = {
    py: "python", python: "python",
    js: "javascript", javascript: "javascript", json: { name: "javascript", json: true },
    html: "htmlmixed", htm: "htmlmixed", css: "css", svg: "xml", xml: "xml"
  };
  MB.modeFor = (name) => modes[String(name).split(".").pop().toLowerCase()] || "text/plain";

  const openEditors = new Set(); // so a theme change reaches every editor on the page

  const useSettings = (cm) => {
    const { editorTheme, editorSize } = MB.store.data.settings;
    cm.setOption("theme", `academy-${editorTheme}`);
    cm.getWrapperElement().style.fontSize = `${editorSize}px`;
    cm.refresh();
  };
  MB.updateEditors = () => openEditors.forEach(useSettings);

  // label    = what a screen reader calls the box
  // autoHeight = grow with the code (lessons) instead of filling the space (workspace)
  MB.codeEditor = ({ value, file, label, readOnly = false, autoHeight = false, onedit, onrun, onsave, onmove }) => {
    const holder = el("div", { class: `editor${autoHeight ? " editor-auto" : ""}` });
    const cm = CodeMirror(holder, {
      value: readOnly ? value.replace(/\n$/, "") : value, // examples don't need an empty last line
      mode: MB.modeFor(file),
      lineNumbers: true,
      readOnly,
      indentUnit: /\.py$/.test(file) ? 4 : 2, // Python code is normally indented with 4 spaces
      indentWithTabs: false,
      autoCloseBrackets: true,
      autoCloseTags: true,
      matchBrackets: true,
      styleActiveLine: !readOnly,
      viewportMargin: autoHeight ? Infinity : 10,
      screenReaderLabel: label,
      extraKeys: {
        Tab: (editor) => (editor.somethingSelected() ? editor.indentSelection("add") : editor.replaceSelection(" ".repeat(editor.getOption("indentUnit")), "end")),
        "Shift-Tab": "indentLess",
        "Ctrl-/": "toggleComment", "Cmd-/": "toggleComment",
        "Ctrl-Enter": () => onrun?.(), "Cmd-Enter": () => onrun?.(),
        "Ctrl-S": () => onsave?.(), "Cmd-S": () => onsave?.()
      }
    });

    // Tab adds spaces, so people who use only a keyboard need another way out:
    // press Esc, then Tab moves to the next button as usual
    let tabLeaves = false;
    cm.on("keydown", (_, event) => {
      if (event.key === "Escape") tabLeaves = true;
      else if (event.key === "Tab" && tabLeaves) event.codemirrorIgnore = true;
      else if (event.key !== "Shift") tabLeaves = false;
    });

    // Marks a line in red after an error, until the student types something
    let marked = null;
    const unmark = () => {
      if (marked) cm.removeLineClass(marked, "background", "error-line");
      marked = null;
    };

    let loading = false; // true while we put text in ourselves, so it doesn't count as typing
    cm.on("change", () => {
      unmark();
      if (!loading) onedit?.(cm.getValue());
    });
    cm.on("cursorActivity", () => onmove?.(cm.getCursor()));

    // The editor measures itself, so it must look again whenever its box changes size
    const watcher = new ResizeObserver(() => cm.refresh());
    watcher.observe(holder);
    openEditors.add(cm);
    useSettings(cm);

    return {
      node: holder,
      getValue: () => cm.getValue(),
      focus: () => cm.focus(),
      // Opens another file. Undo starts fresh, so Ctrl+Z can't bring back the previous file.
      open(code, fileName) {
        loading = true;
        cm.setOption("mode", MB.modeFor(fileName));
        cm.setOption("indentUnit", /\.py$/.test(fileName) ? 4 : 2);
        cm.setValue(code);
        cm.clearHistory();
        loading = false;
      },
      showLine(number, isError) {
        unmark();
        const line = Math.min(Math.max(number - 1, 0), cm.lineCount() - 1);
        if (isError) marked = cm.addLineClass(line, "background", "error-line");
        cm.scrollIntoView({ line, ch: 0 }, 80);
        return () => { cm.setCursor(line, 0); cm.focus(); };
      },
      close() {
        watcher.disconnect();
        openEditors.delete(cm);
      }
    };
  };
})();
