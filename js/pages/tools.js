// tools.js = the "AI Tools" page with three parts: choose an AI for a task, compare three
// assistants, and search the directory. All words are in js/content/ai-tools.js.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;
  const parts = [["choose", "Which AI should I use?"], ["compare", "Compare"], ["directory", "Tools directory"]];

  // Remembered while the site is open
  const view = { task: "", search: "", group: "" };

  const official = (href, words) => el("a", { href, target: "_blank", rel: "noopener" }, words);
  const findTool = (name) => MB.aiAssistants.find((one) => one.name === name) || MB.aiTools.find((one) => one.name === name);
  // The name of a tool as a link to its official website
  MB.toolLink = (name) => { const tool = findTool(name); return tool ? official(tool.site, name) : name; };
  const names = (all) => all.flatMap((name, i) => [i ? ", " : "", MB.toolLink(name)]);
  const facts = (pairs) => el("dl", { class: "why-list" }, pairs.filter(([, value]) => value).map(([name, value]) => el("div", null, el("dt", null, name), el("dd", null, value))));
  const points = (all, picture) => el("ul", { class: "goals" }, all.map((one) => el("li", null, icon(picture, 17), one)));

  // A prompt with two buttons: copy it, or keep it in the Prompt Toolkit
  const promptBox = (title, prompt) => el("div", { class: "stack" },
    MB.codeBlock({ code: prompt, language: "prompt", title: "Starting prompt" }),
    MB.button({ label: "Save to My prompts", icon: "save", kind: "plain", small: true, onclick: () => { MB.toast("Saved. Now fill in the blanks."); MB.go(`#/toolkit/${MB.toolkit.create({ title, group: "My prompts", prompt })}`); } }));

  // ---------- 1. WHICH AI SHOULD I USE? ----------
  const choose = () => {
    const place = el("div", { class: "stack-wide" });
    const buttons = MB.aiTasks.map((task) => el("button", { type: "button", class: "option", onclick: () => { view.task = task.id; draw(); MB.arrive(place); } }, el("span", null, task.title)));
    const draw = () => {
      buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(MB.aiTasks[i].id === view.task)));
      const task = MB.aiTasks.find((one) => one.id === view.task);
      if (!task) return MB.fill(place, MB.emptyState({ icon: "target", title: "What do you want to do?", text: "Choose a task. You'll see where to start, what else would work, and a prompt to try." }));
      const tool = findTool(task.pick);
      return MB.fill(place, el("section", { class: "panel" },
        el("p", { class: "hint" }, `To ${task.title.toLowerCase()}, start with`), el("h2", { class: "tool-pick" }, MB.toolLink(task.pick)),
        facts([["Why", task.why], ["Also good", names(task.others)], ["What it can do", task.can], ["What it can't", task.cannot], ["Free or paid", task.cost], ["Age", tool?.age || "Look up the minimum age on the official website."]]),
        promptBox(task.title, task.prompt)));
    };
    draw();
    return [
      el("div", { class: "columns columns-tools" },
        el("section", { class: "panel" }, el("h2", null, "I want to ..."), el("div", { class: "options task-options" }, buttons)), place),
      el("section", { class: "panel panel-grey" }, el("p", null, el("strong", null, "No AI is the best at everything. "), "These are starting points, and most tasks work in several tools. Try the same prompt in two of them and keep the one that suits you."))
    ];
  };

  // ---------- 2. COMPARE ----------
  const compare = () => [
    el("div", { class: "tool-grid" }, MB.aiAssistants.map((one) => el("article", { class: "panel tool-card" },
      el("h2", null, one.name), el("p", { class: "hint" }, `by ${one.maker}`), el("p", null, one.about),
      el("h3", null, "Good at"), points(one.goodAt, "check"),
      el("h3", null, "Watch out"), points(one.watchOut, "triangle-alert"),
      facts([["Free or paid", one.free], ["Age", one.age]]),
      el("h3", null, "First steps"), el("ol", { class: "build-steps" }, one.firstSteps.map((step) => el("li", null, step))),
      promptBox(`First steps with ${one.name}`, one.prompt),
      el("p", { class: "tool-links" }, official(one.site, "Official website"), official(one.help, "Official help"))))),
    el("section", { class: "panel" }, el("h2", null, "Use several AI tools together"),
      el("div", { class: "pair" }, MB.aiTeamwork.map(([title, text]) => el("div", null, el("h3", null, title), el("p", null, text)))))
  ];

  // ---------- 3. THE DIRECTORY ----------
  const directory = () => {
    const place = el("div", { class: "stack-wide" });
    const found = el("p", { class: "hint", role: "status" });
    const all = ["", ...MB.aiToolGroups, "Browser extension"];
    const search = MB.input({ type: "search", value: view.search, max: 60, placeholder: "Search, for example: captions", "aria-label": "Search tools", oninput: () => { view.search = search.value; draw(); } });
    const picker = MB.input({ type: "select", value: view.group, options: all.map((one) => [one, one || "All categories"]), "aria-label": "Show one category", onchange: () => { view.group = picker.value; draw(); } });

    const card = (tool) => el("article", { class: "panel tool-card" },
      el("div", { class: "row row-spread" }, el("h3", null, official(tool.site, tool.name)), tool.extension && el("span", { class: "badge" }, "Browser extension")),
      el("p", null, tool.purpose),
      facts([["For", tool.audience], ["Used for", tool.uses.join(", ")], ["Good", tool.good], ["Limits", tool.limits], ["Price", tool.price]]),
      el("details", null, el("summary", null, "Install and privacy"), facts([["Install", tool.install], ["Privacy", tool.privacy]])),
      el("p", { class: "tool-links" }, official(tool.site, "Official website"), tool.docs && official(tool.docs, "Help")));

    const draw = () => {
      const wanted = view.search.toLowerCase().match(/\S+/g) || [];
      const shown = MB.aiTools.filter((tool) => {
        const text = [tool.name, tool.formerly, tool.group, tool.purpose, tool.audience, ...tool.uses, tool.good].join(" ").toLowerCase();
        return wanted.every((word) => text.includes(word)) && (!view.group || (view.group === "Browser extension" ? tool.extension : tool.group === view.group));
      });
      found.textContent = `${MB.plural(shown.length, "tool")} shown. Information checked on ${MB.aiToolsChecked}. Prices and features change, so look at the official website too.`;
      MB.fill(place, shown.length ? MB.aiToolGroups.map((group) => {
        const inGroup = shown.filter((tool) => tool.group === group);
        return inGroup.length > 0 && el("section", { class: "prompt-group" }, el("h2", null, group), el("div", { class: "tool-grid" }, inGroup.map(card)));
      }) : MB.emptyState({ icon: "search", title: "No tools match", text: "Try one word, such as \"video\" or \"code\".", action: MB.button({ label: "Show all tools", kind: "plain", onclick: () => { Object.assign(view, { search: "", group: "" }); search.value = ""; picker.value = ""; draw(); } }) }));
    };
    draw();
    return [
      el("section", { class: "panel panel-grey" }, el("h2", null, "Before you install anything"), points(MB.aiToolRules, "check")),
      el("div", { class: "panel stack" }, el("div", { class: "row filters tool-filters" }, search, picker), found),
      place
    ];
  };

  MB.pages.tools = ({ part = "choose" }) => {
    if (!parts.some(([id]) => id === part)) return MB.pages.missing();
    return {
      title: `AI Tools: ${parts.find(([id]) => id === part)[1]}`,
      content: [
        MB.pageHeader({
          title: "AI Tools", text: "Find the right AI for a task, compare three assistants, or look up a tool.",
          extra: el("nav", { class: "segments segments-links", "aria-label": "Parts of this page" }, parts.map(([id, label]) => el("a", { href: `#/tools/${id}`, "aria-current": id === part ? "page" : null }, label)))
        }),
        { choose, compare, directory }[part]()
      ]
    };
  };
})();
