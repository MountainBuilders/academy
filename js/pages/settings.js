// settings.js = the student's name, the look of the code editor, movement, the AI connection and backups.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;

  // The dashboard uses this too, when it reminds students to make a backup
  MB.downloadBackup = () => {
    const today = new Date().toLocaleDateString("sv"); // Swedish dates look like 2027-01-31, so files sort by age
    MB.store.change((data) => { data.lastBackup = Date.now(); });
    MB.download(`mountain-builders-backup-${today}.json`, new Blob([MB.store.backup()], { type: "application/json" }));
    MB.toast("Backup downloaded");
  };

  MB.pages.settings = () => {
    const { data } = MB.store;

    // ---------- NAME ----------
    const name = MB.input({ value: data.name, max: 40, oninput: () => MB.store.change((d) => { d.name = name.value.trim(); }) });

    // ---------- CODE EDITOR ----------
    const example = MB.codeEditor({ value: "# This is how your code will look\nfor number in range(3):\n    print(\"Step\", number + 1)\n", file: "example.py", label: "Example code", readOnly: true, autoHeight: true });
    const setEditor = (changes) => { MB.store.change((d) => { Object.assign(d.settings, changes); }); MB.updateEditors(); };
    const theme = MB.input({ type: "select", value: data.settings.editorTheme, options: [["light", "Light"], ["dark", "Dark"]], onchange: () => setEditor({ editorTheme: theme.value }) });
    const size = MB.input({ type: "select", value: String(data.settings.editorSize), options: [12, 13, 14, 15, 16, 18, 20, 24].map((n) => [String(n), `${n} pixels`]), onchange: () => setEditor({ editorSize: Number(size.value) }) });

    // ---------- MOVEMENT ----------
    // Phones and computers have a setting for less movement. The site follows it unless the student chooses here.
    const movement = MB.input({
      type: "select", value: data.settings.movement, options: [["", "Same as my device"], ["on", "Let it move"], ["off", "Keep it still"]],
      onchange: () => { MB.store.change((d) => { d.settings.movement = movement.value; }); MB.backgrounds.show(); drawMovement(); }
    });
    const movementNote = el("p", { class: "hint", role: "status" });
    const drawMovement = () => { movementNote.textContent = `Right now, the mountain ${MB.mountain.mayMove() ? "moves" : "stands still"} when you scroll.`; };
    drawMovement();

    // ---------- AI ----------
    const ai = el("div", { class: "stack", role: "status" });
    const drawAi = () => {
      const connected = MB.ai.status === "connected";
      MB.fill(ai,
        el("p", { class: "ai-state" }, icon(connected ? "circle-check" : MB.ai.status === "checking" ? "clock" : "info", 20),
          el("strong", null, connected ? "An AI is connected." : MB.ai.status === "checking" ? "Checking..." : "No AI is connected.")),
        MB.ai.status === "practice" && [
          el("p", null, MB.ai.reason),
          el("p", null, "For now, the chat uses a practice helper. It explains error messages, gives exercise hints and finds lessons, but it isn't an AI."),
          el("p", null, "To connect an AI, the person who runs this site starts it with ", el("code", null, "server/start-with-ai.bat"), ". The steps are in ", el("code", null, "README.md"), ". An AI service costs money for every question.")
        ],
        connected && el("p", null, "Your messages, and the lesson, code or project they're about, are sent to the AI service to get an answer."));
    };
    const checkAgain = async () => { MB.fill(ai, el("p", null, "Checking...")); await MB.ai.check(); drawAi(); };
    drawAi();
    if (MB.ai.status === "checking") MB.ai.check().then(drawAi);

    // ---------- BACKUPS ----------
    const problem = el("p", { class: "form-problem", role: "alert" });
    const picker = el("input", {
      type: "file", accept: ".json,application/json", hidden: true,
      onchange: async () => {
        const [file] = picker.files;
        picker.value = "";
        if (!file) return;
        problem.textContent = "";
        const sure = await MB.askConfirm({ title: "Restore this backup?", text: "Your progress, projects, prompts and conversations in this browser will be replaced by the ones in the file.", yes: "Restore backup", danger: true });
        if (!sure) return;
        try {
          MB.store.restore(await file.text());
          MB.backgrounds.show();
          MB.refresh();
          MB.toast("Backup restored");
        } catch (error) {
          problem.textContent = error.message;
        }
      }
    });
    const erase = async () => {
      const sure = await MB.askConfirm({ title: "Erase everything?", text: "Your progress, projects, prompts, conversations, fitness plan and background will be deleted from this browser" + (MB.account.state === "in" ? " and from your account" : "") + ". Without a backup, they can't be brought back.", yes: "Erase everything", danger: true });
      if (!sure) return;
      // A copy of the health answers in the account has to go too. If that fails, nothing is erased yet.
      if (MB.fitness.load()?.online && !(await MB.fit.forgetOnline())) return;
      MB.store.eraseEverything();
      MB.backgrounds.show();
      MB.go("#/");
      MB.toast("Everything was erased");
    };

    return {
      title: "Settings",
      content: [
        MB.pageHeader({ title: "Settings", text: MB.consent.isSaving ? "Changes are saved as you make them." : "Changes last until you close or reload the page." }),
        el("div", { class: "columns columns-even" },
          el("div", { class: "stack-wide" },
            el("section", { class: "panel" }, el("h2", null, "Your name"), MB.field({ label: "First name or nickname", hint: "Used to greet you on the dashboard. You can leave it empty.", input: name })),
            el("section", { class: "panel" }, el("h2", null, "Code editor"),
              el("div", { class: "pair" }, MB.field({ label: "Theme", input: theme }), MB.field({ label: "Text size", input: size })), example.node),
            el("section", { class: "panel stack" }, el("h2", null, "Mountain in the background"), MB.field({ label: "When you scroll", input: movement }), movementNote)),
          el("div", { class: "stack-wide" },
            MB.consentPanel(),
            el("section", { class: "panel" }, el("h2", null, "AI Chat"), ai, el("div", { class: "row" }, MB.button({ label: "Check again", icon: "rotate-ccw", kind: "plain", small: true, onclick: checkAgain }))),
            el("section", { class: "panel" }, el("h2", null, "Your work"),
              el("p", null, !MB.consent.isSaving ? "Right now, nothing new is saved in this browser. A backup file keeps your work, and you can restore it on your next visit." : MB.account.on
                ? ["Everything you do is saved in this browser. With an ", el("a", { href: "#/account" }, "account"), ", your progress and projects are also saved online, so you can go on with them on another device. A backup file is an extra copy that also has your chats. "]
                : "Everything you do is saved in this browser on this device. There are no accounts, so it won't appear on another device by itself, and clearing your browser data removes it. A backup file keeps it safe and lets you move it. ", el("a", { href: "#/privacy" }, "More about privacy")),
              el("div", { class: "row" },
                MB.button({ label: "Download backup", icon: "download", onclick: MB.downloadBackup }),
                MB.button({ label: "Restore a backup", icon: "upload", kind: "plain", onclick: () => picker.click() })),
              picker, problem,
              el("div", { class: "danger-zone" }, el("p", null, MB.account.state === "in" ? "Start again from zero, here and in your account." : "Start again from zero on this device."), MB.button({ label: "Erase everything", icon: "trash-2", kind: "danger", small: true, onclick: erase })),
              el("p", { class: "hint" }, "Emails, Discord or a child's data? ", el("a", { href: "#/delete-data" }, "Delete my data")))))
      ],
      leave: example.close
    };
  };
})();
