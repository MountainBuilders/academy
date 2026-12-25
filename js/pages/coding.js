// coding.js = the Coding Workspace: files on the left, code in the middle, output on the right.
// It works on a copy of the project's files and saves by itself shortly after you stop typing.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;

  const folderOf = (path) => (path.includes("/") ? path.slice(0, path.lastIndexOf("/")) : "");
  const nameOf = (path) => path.slice(path.lastIndexOf("/") + 1);
  const join = (folder, name) => (folder ? `${folder}/${name}` : name);

  // Set while the workspace is open: saves changes that are still waiting for their turn
  let saveWaiting = null;

  // Asks for a name and a language, then opens the new project
  const newProject = async () => {
    const values = await MB.askForm({
      title: "New coding project", yes: "Create project",
      fields: [
        { name: "name", label: "Project name", required: true, max: 60 },
        { name: "kind", label: "What will you write?", type: "select", value: "python", options: [["python", "Python"], ["javascript", "JavaScript"], ["web", "Web page (HTML, CSS and JavaScript)"], ["arduino", "Arduino (C++), on a pretend Uno"]] }
      ]
    });
    if (!values) return;
    const project = MB.projects.create({ ...values, category: { web: "web-development", arduino: "electronics" }[values.kind] || "programming" });
    MB.go(`#/code/${project.id}`);
  };
  MB.pages.code = ({ projectId }) => {
    const coding = MB.store.data.projects.filter(MB.projects.hasCode);
    const project = projectId ? coding.find((one) => one.id === projectId)
      : coding.find((one) => one.id === MB.store.data.lastProject) || coding[0];
    if (projectId && !project) return MB.pages.missing();
    if (!project) {
      return {
        title: "Coding Workspace",
        content: [
          MB.pageHeader({ title: "Coding Workspace", text: "Write and run Python, JavaScript and web pages without leaving the site." }),
          MB.emptyState({
            icon: "square-terminal", title: "Start your first coding project",
            text: "A project keeps your files together. It saves by itself in this browser, and you can download it at any time.",
            action: MB.button({ label: "New project", icon: "plus", onclick: newProject })
          })
        ]
      };
    }

    const { id, kind } = project;
    MB.store.change((data) => { data.lastProject = id; });

    // ---------- THE WORKING COPY ----------
    const files = { ...project.files };
    let folders = [...project.folders];
    let tabs = project.open.filter((path) => path in files);
    let active = project.active in files ? project.active : (MB.mainFile[kind] in files ? MB.mainFile[kind] : Object.keys(files)[0] || "");
    if (active && !tabs.includes(active)) tabs.push(active);
    let selected = active;            // what Rename and Delete work on: a file or a folder
    const closedFolders = new Set();

    // ---------- SAVING ----------
    const saveNote = el("p", { class: "save-note", role: "status" }, "All changes saved");
    let saveTimer = 0;
    const save = () => {
      clearTimeout(saveTimer);
      saveTimer = 0;
      const worked = MB.projects.change(id, (saved) => Object.assign(saved, { files: { ...files }, folders: [...folders], open: [...tabs], active }));
      saveNote.textContent = worked ? "All changes saved" : "Not saved: browser storage is full or blocked";
      return worked;
    };
    const saveSoon = () => {
      saveNote.textContent = "Saving...";
      clearTimeout(saveTimer);
      saveTimer = setTimeout(save, 700);
    };

    saveWaiting = () => { if (saveTimer) save(); };

    // ---------- THE OUTPUT ----------
    const answerBox = MB.input({ type: "textarea", rows: 2 });
    const answerField = MB.field({ label: "Answers for input()", hint: "Type one answer per line before you run.", input: answerBox });
    const drawAnswerField = () => { answerField.hidden = !(kind === "python" && Object.entries(files).some(([path, code]) => /\.py$/.test(path) && /\binput\s*\(/.test(code))); };

    const panel = MB.outputPanel({
      kind,
      onplace(problem, jump) {
        if (!(problem.file in files)) return;
        if (problem.file !== active) openFile(problem.file);
        const go = editor.showLine(problem.line, true);
        if (jump) go();
      },
      onask: (problem) => {
        save();
        MB.chat.askAbout({ projectId: id, code: files[problem.file] || files[MB.mainFile[kind]] || "", language: kind, error: problem.message, line: problem.line });
      },
      onstate(isRunning) {
        runButton.disabled = isRunning;
        testButton.disabled = isRunning;
        stopButton.disabled = !isRunning;
      }
    });
    const run = () => { save(); panel.start({ files, entry: MB.mainFile[kind], answers: answerBox.value, world: files[MB.worldFile[kind]] }); };
    const runTests = async () => {
      const testFile = MB.testFile[kind];
      if (!(testFile in files)) {
        const wanted = await MB.askConfirm({
          title: "Add checks to this project?",
          text: `Checks are small tests that tell you whether your program does what you want. This adds a file called ${testFile} with an example you can change.`,
          yes: `Add ${testFile}`
        });
        if (!wanted) return;
        files[testFile] = MB.testExample[kind];
        openFile(testFile);
      }
      save();
      panel.start({ files, entry: MB.mainFile[kind], tests: files[testFile], answers: answerBox.value, world: files[MB.worldFile[kind]] });
    };

    // ---------- THE EDITOR ----------
    const placeNote = el("p", { class: "place-note" });
    const editor = MB.codeEditor({
      value: files[active] || "", file: active, label: "Code editor", readOnly: false,
      onrun: run,
      onsave: () => { if (save()) MB.toast("Project saved"); },
      onedit(code) {
        if (!active) return;
        files[active] = code;
        drawAnswerField();
        saveSoon();
      },
      onmove: ({ line, ch }) => { placeNote.textContent = `Line ${line + 1}, column ${ch + 1}`; }
    });
    const tabBar = el("div", { class: "file-tabs" });
    const editorArea = el("div", { class: "workspace-editor" });

    const drawTabs = () => {
      MB.fill(tabBar, tabs.map((path) => el("div", { class: `file-tab${path === active ? " is-active" : ""}` },
        el("button", { type: "button", "aria-pressed": String(path === active), title: path, onclick: () => openFile(path) }, nameOf(path)),
        el("button", { type: "button", class: "tab-close", "aria-label": `Close ${path}`, onclick: () => closeTab(path) }, icon("x", 14)))));
      MB.fill(editorArea, active ? editor.node
        : el("p", { class: "nothing-open" }, "No file is open. Choose one from the list, or add a new file."));
    };
    const openFile = (path) => {
      active = path;
      selected = path;
      if (path && !tabs.includes(path)) tabs.push(path);
      editor.open(files[path] || "", path);
      for (let folder = folderOf(path); folder; folder = folderOf(folder)) closedFolders.delete(folder);
      drawTabs();
      drawFiles();
      saveSoon();
    };
    const closeTab = (path) => {
      const at = tabs.indexOf(path);
      tabs = tabs.filter((one) => one !== path);
      if (path === active) openFile(tabs[Math.min(at, tabs.length - 1)] || "");
      else { drawTabs(); saveSoon(); }
    };

    // ---------- THE FILE LIST ----------
    const tree = el("div", { class: "tree" });
    const allFolders = () => {
      const found = new Set(folders);
      for (const path of [...Object.keys(files), ...folders]) for (let folder = folderOf(path); folder; folder = folderOf(folder)) found.add(folder);
      return [...found];
    };
    const drawFiles = () => {
      const inFolder = (folder) => {
        const inner = allFolders().filter((path) => folderOf(path) === folder).sort();
        const own = Object.keys(files).filter((path) => folderOf(path) === folder).sort();
        return el("ul", null,
          inner.map((path) => {
            const open = !closedFolders.has(path);
            return el("li", null,
              el("button", {
                type: "button", class: `tree-item${path === selected ? " is-selected" : ""}`, "aria-expanded": String(open),
                onclick: () => { selected = path; if (open) closedFolders.add(path); else closedFolders.delete(path); drawFiles(); }
              }, icon(open ? "folder-open" : "folder", 17), el("span", null, nameOf(path))),
              open && inFolder(path));
          }),
          own.map((path) => el("li", null, el("button", {
            type: "button", class: `tree-item${path === selected ? " is-selected" : ""}`, "aria-current": path === active ? "true" : null, onclick: () => openFile(path)
          }, icon(/\.(py|js|html|css|json)$/.test(path) ? "file-code" : "file", 17), el("span", null, nameOf(path))))));
      };
      MB.fill(tree, Object.keys(files).length || folders.length ? inFolder("") : el("p", { class: "hint" }, "This project has no files."));
    };

    const checkName = (folder, except) => ({ name }) => {
      const path = join(folder, name);
      if (!/^[\w][\w .-]*$/.test(name)) return "Use letters, numbers, dots, dashes and spaces only.";
      if (path !== except && (path in files || allFolders().includes(path))) return "Something with that name is already here.";
      return "";
    };
    // New things go into the selected folder, or next to the selected file
    const here = () => (allFolders().includes(selected) ? selected : folderOf(selected || ""));
    const where = (folder) => (folder ? `It will be in the folder ${folder}.` : "It will be at the top of the project.");
    const endings = { python: "helpers.py", javascript: "helpers.js", web: "about.html", arduino: "world.js" };

    const addFile = async () => {
      const folder = here();
      const values = await MB.askForm({ title: "New file", yes: "Create file", check: checkName(folder), fields: [{ name: "name", label: "File name", required: true, max: 60, hint: `Include the ending, for example ${endings[kind]}. ${where(folder)}` }] });
      if (!values) return;
      const path = join(folder, values.name);
      files[path] = "";
      openFile(path);
      editor.focus();
    };
    const addFolder = async () => {
      const folder = here();
      const values = await MB.askForm({ title: "New folder", yes: "Create folder", check: checkName(folder), fields: [{ name: "name", label: "Folder name", required: true, max: 60, hint: where(folder) }] });
      if (!values) return;
      selected = join(folder, values.name);
      folders.push(selected);
      drawFiles();
      saveSoon();
    };
    const renameSelected = async () => {
      if (!selected) return MB.toast("Choose a file or folder first.", "bad");
      const old = selected;
      const folder = folderOf(old);
      const values = await MB.askForm({ title: `Rename ${nameOf(old)}`, yes: "Rename", check: checkName(folder, old), fields: [{ name: "name", label: "New name", value: nameOf(old), required: true, max: 60 }] });
      if (!values || values.name === nameOf(old)) return;
      const path = join(folder, values.name);
      // Renaming a folder also changes the address of everything inside it
      const moved = (one) => (one === old ? path : one.startsWith(`${old}/`) ? path + one.slice(old.length) : one);
      for (const one of Object.keys(files)) {
        if (moved(one) === one) continue;
        files[moved(one)] = files[one];
        delete files[one];
      }
      folders = folders.map(moved);
      tabs = tabs.map(moved);
      active = moved(active);
      selected = path;
      if (active) openFile(active); else { drawTabs(); drawFiles(); saveSoon(); }
      selected = path;
      drawFiles();
    };
    const deleteSelected = async () => {
      if (!selected) return MB.toast("Choose a file or folder first.", "bad");
      const target = selected;
      const inside = Object.keys(files).filter((path) => path.startsWith(`${target}/`));
      const sure = await MB.askConfirm({
        title: `Delete ${nameOf(target)}?`, danger: true, yes: "Delete",
        text: target in files ? "This file will be gone for good." : inside.length ? `This folder and the ${MB.plural(inside.length, "file")} inside it will be gone for good.` : "This empty folder will be removed."
      });
      if (!sure) return;
      const gone = (path) => path === target || path.startsWith(`${target}/`);
      Object.keys(files).filter(gone).forEach((path) => delete files[path]);
      folders = folders.filter((path) => !gone(path));
      tabs = tabs.filter((path) => !gone(path));
      if (gone(active)) openFile(tabs[tabs.length - 1] || "");
      else { selected = active; drawTabs(); drawFiles(); saveSoon(); }
      drawAnswerField();
    };

    // ---------- THE BUTTONS ----------
    const runButton = MB.button({ label: "Run", icon: "play", onclick: run, title: "Run (Ctrl+Enter)" });
    const stopButton = MB.button({ label: "Stop", icon: "square", kind: "plain", disabled: true, onclick: () => panel.stop() });
    const testButton = MB.button({ label: "Run checks", icon: "list-checks", kind: "plain", onclick: runTests });
    const themeButton = MB.button({
      label: "", icon: "moon", kind: "plain", small: true,
      onclick: () => {
        MB.store.change((data) => { data.settings.editorTheme = data.settings.editorTheme === "dark" ? "light" : "dark"; });
        MB.updateEditors();
        drawTheme();
      }
    });
    const drawTheme = () => {
      const dark = MB.store.data.settings.editorTheme === "dark";
      MB.fill(themeButton, icon(dark ? "sun" : "moon", 17), el("span", null, dark ? "Light editor" : "Dark editor"));
      workspace.classList.toggle("is-dark", dark);
    };
    const picker = el("select", { "aria-label": "Open project", value: id, onchange: (event) => { save(); MB.go(`#/code/${event.target.value}`); } },
      coding.map((one) => el("option", { value: one.id }, `${one.name} (${MB.kindNames[one.kind]})`)));
    const small = (label, picture, onclick) => MB.button({ label, icon: picture, kind: "quiet", iconOnly: true, onclick });

    const workspace = el("div", { class: "workspace" },
      el("section", { class: "panel workspace-files", "aria-label": "Files" },
        el("div", { class: "workspace-head" }, el("h2", null, "Files"),
          el("div", { class: "row row-tight" }, small("New file", "file-plus", addFile), small("New folder", "folder-plus", addFolder), small("Rename", "pencil", renameSelected), small("Delete", "trash-2", deleteSelected))),
        tree),
      el("section", { class: "panel workspace-code", "aria-label": "Code" },
        tabBar, editorArea,
        el("div", { class: "workspace-foot" }, placeNote, el("p", null, "Press Esc, then Tab, to leave the code box."))),
      el("section", { class: "panel workspace-output", "aria-label": "Output" },
        el("div", { class: "workspace-head" }, el("h2", null, "Output")), answerField, panel.node));

    drawTabs();
    drawFiles();
    drawAnswerField();
    drawTheme();

    return {
      title: project.name,
      content: [
        el("header", { class: "panel workspace-bar" },
          el("div", { class: "row" }, el("h1", null, "Coding Workspace"), picker, MB.button({ label: "New project", icon: "plus", kind: "plain", small: true, onclick: () => { save(); newProject(); } })),
          el("div", { class: "row" }, runButton, stopButton, testButton),
          el("div", { class: "row workspace-tools" },
            MB.button({ label: "Save", icon: "save", kind: "plain", small: true, title: "Save (Ctrl+S)", onclick: () => { if (save()) MB.toast("Project saved"); } }),
            MB.button({ label: "Download", icon: "download", kind: "plain", small: true, title: "Download all files as a .zip", onclick: () => { save(); MB.projects.download({ ...project, files }); } }),
            themeButton,
            MB.button({ label: "Project details", icon: "folder-kanban", kind: "plain", small: true, href: `#/projects/${id}` }),
            saveNote)),
        workspace
      ],
      leave() {
        saveWaiting();
        saveWaiting = null;
        panel.close();
        editor.close();
      }
    };
  };

  // Typing just before closing the browser is still saved
  window.addEventListener("pagehide", () => saveWaiting?.());
})();
