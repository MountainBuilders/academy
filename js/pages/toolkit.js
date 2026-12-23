// toolkit.js = the AI Prompt Toolkit: the prompt cards, and the page where one prompt is customized.
// The words are in js/content/prompt-library.js. Saving happens in js/services/toolkit.js.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;

  // Remembered while the site is open, so the Back button leads to the same view
  const view = { tab: "library", search: "", group: "", state: "" };

  // Changes to a library prompt that aren't saved yet: id -> { prompt, values }
  const drafts = new Map();

  // ---------- PIECES BOTH PAGES USE ----------
  // Shows a prompt with its blanks marked: grey = still empty, underlined = filled in
  const promptText = (text, values) => MB.toolkit.pieces(text, values).map((piece) =>
    (piece.name ? el("mark", { class: piece.empty ? "blank" : "blank blank-filled" }, piece.text) : piece.text));

  const copyPrompt = async (text, values) => {
    const missing = [...new Set(MB.toolkit.pieces(text, values).filter((piece) => piece.empty).map((piece) => piece.name))];
    if (!(await MB.copyText(MB.toolkit.fill(text, values)))) return MB.toast("Copying didn't work. Select the text and copy it yourself.", "bad");
    return MB.toast(missing.length ? `Copied. Still to fill in: ${missing.join(", ").toLowerCase()}` : "Prompt copied");
  };

  const favoriteButton = (prompt, redraw) => {
    const button = MB.button({
      label: `Favorite: ${prompt.title}`, title: prompt.favorite ? "Remove from favorites" : "Add to favorites", icon: "star", kind: "quiet", iconOnly: true, class: "favorite",
      "aria-pressed": String(prompt.favorite),
      onclick: () => { MB.toolkit.change(prompt.id, { favorite: !prompt.favorite }); redraw(); }
    });
    return button;
  };

  // Asks for a name and a group. The group is free text with suggestions, so students can make their own.
  const askNameAndGroup = async ({ title, yes, name = "", group = "" }) => {
    const suggestions = el("datalist", { id: "prompt-group-names" }, MB.toolkit.groups().map((one) => el("option", { value: one })));
    document.body.append(suggestions);
    const answer = await MB.askForm({
      title, yes,
      fields: [
        { name: "title", label: "Name", value: name, required: true, max: 60 },
        { name: "group", label: "Category", value: group, required: true, max: 40, list: "prompt-group-names", hint: "Choose one from the list or type your own, such as \"Our channel\"." }
      ]
    });
    suggestions.remove();
    return answer;
  };

  const newPrompt = async () => {
    const answer = await askNameAndGroup({ title: "New prompt", yes: "Create prompt" });
    if (!answer) return;
    // A frame to start from: the four parts from the lesson "Write prompts that work"
    MB.go(`#/toolkit/${MB.toolkit.create({ ...answer, prompt: "Task: [WHAT THE AI SHOULD DO]\nContext: [WHO IT IS FOR AND WHY]\nFormat: [WHAT THE ANSWER SHOULD LOOK LIKE]\nLimits: [HOW LONG, AND WHAT TO AVOID]" })}`);
  };

  // Opens a prompt the student hasn't tested yet, so there is always something new to find
  const surprise = () => {
    const fresh = MB.toolkit.library().filter((prompt) => !prompt.testedAt);
    if (!fresh.length) return MB.toast("You've tested every prompt in the library. Now build your own!");
    return MB.go(`#/toolkit/${fresh[Math.floor(Math.random() * fresh.length)].id}`);
  };

  // ==================== THE TOOLBOX ====================
  MB.pages.toolkit = () => {
    const place = el("div", { class: "stack-wide" });
    const found = el("p", { class: "hint", role: "status" });

    const card = (prompt) => el("article", { class: "panel prompt-card" },
      el("div", { class: "project-card-top" },
        el("span", null, icon(MB.toolkit.iconFor(prompt.group), 18), prompt.group),
        favoriteButton(prompt, () => draw(prompt.id))),
      el("h3", null, el("a", { href: `#/toolkit/${prompt.id}` }, prompt.title)),
      el("div", { class: "row" },
        prompt.own && el("span", { class: "badge" }, "Yours"),
        prompt.level && el("span", { class: "badge" }, prompt.level),
        prompt.testedAt && el("span", { class: "badge badge-done" }, icon("check", 13), "Tested")),
      prompt.does && el("p", null, prompt.does),
      prompt.when && el("p", { class: "prompt-when" }, el("strong", null, "Use it when: "), prompt.when),
      el("p", { class: "prompt-text" }, promptText(prompt.prompt, prompt.values)),
      prompt.notes ? el("p", { class: "prompt-when" }, el("strong", null, "Your note: "), prompt.notes)
        : prompt.source && el("p", { class: "prompt-when" }, el("strong", null, "Tip: "), MB.inline(prompt.source.tips[0])),
      el("div", { class: "row prompt-card-foot" },
        MB.button({ label: "Customize", icon: "pencil", small: true, href: `#/toolkit/${prompt.id}` }),
        MB.button({ label: "Copy", icon: "copy", kind: "plain", small: true, onclick: () => copyPrompt(prompt.prompt, prompt.values) })));

    const showAll = () => { Object.assign(view, { search: "", group: "", state: "" }); searchBox.value = ""; groupPicker.value = ""; statePicker.value = ""; draw(); };

    const drawCards = () => {
      const all = view.tab === "mine" ? MB.toolkit.collection() : MB.toolkit.library();
      const shown = MB.toolkit.search(all, view.search).filter((prompt) =>
        (!view.group || prompt.group === view.group) &&
        (!view.state || (view.state === "favorite" ? prompt.favorite : (view.state === "tested") === Boolean(prompt.testedAt))));
      found.textContent = all.length ? `${MB.plural(shown.length, "prompt")} shown` : "";
      if (!all.length) {
        return MB.fill(place, MB.emptyState({
          icon: "layers", title: "Your collection is empty", text: "Open a prompt in the library, change it and save it here. Prompts you mark with a star appear here too.",
          action: el("div", { class: "row" }, MB.button({ label: "Open the library", onclick: () => { view.tab = "library"; draw(); } }), MB.button({ label: "Write your own", icon: "plus", kind: "plain", onclick: newPrompt }))
        }));
      }
      if (!shown.length) return MB.fill(place, MB.emptyState({ icon: "search", title: "No prompts match", text: "Try one word, such as \"code\", \"school\" or \"ideas\".", action: MB.button({ label: "Show all prompts", kind: "plain", onclick: showAll }) }));
      return MB.fill(place, MB.toolkit.groups().map((group) => {
        const inGroup = shown.filter((prompt) => prompt.group === group);
        return inGroup.length > 0 && el("section", { class: "prompt-group" }, el("h2", null, icon(MB.toolkit.iconFor(group), 22), group), el("div", { class: "prompt-grid" }, inGroup.map(card)));
      }));
    };

    const drawTips = () => {
      found.textContent = "";
      MB.fill(place,
        el("section", { class: "panel panel-grey" },
          el("h2", null, "Three techniques to practice"),
          el("ul", { class: "goals" },
            [["twelve-tips", "Choose the right tip", "when an answer is too general, too long or simply not what you meant"],
              ["improve-any-prompt", "Improve any prompt", "eight steps from a short request to a detailed instruction"],
              ["find-what-you-missed", "Let AI find what you missed", "the expert assistant and the critical reviewer"]]
              .map(([id, title, text]) => el("li", null, icon("book-open", 17), el("span", null, el("a", { href: `#/lesson/ai-basics/${id}` }, title), `: ${text}`))))),
        el("div", { class: "prompt-grid" }, MB.promptTips.map((tip) => el("article", { class: "panel prompt-card" },
          el("h3", null, tip.title), el("p", null, tip.why),
          el("dl", { class: "tip-compare" }, el("dt", null, "Before"), el("dd", null, tip.before), el("dt", null, "After"), el("dd", null, tip.after)),
          el("p", { class: "prompt-text" }, promptText(tip.line)),
          el("div", { class: "row prompt-card-foot" }, MB.button({ label: "Copy this line", icon: "copy", kind: "plain", small: true, onclick: () => copyPrompt(tip.line) }))))));
    };

    // ---------- the bar with tabs, search and filters ----------
    const tabs = [["library", "Prompt library"], ["mine", "My prompts"], ["tips", "Tips"]];
    const tabButtons = tabs.map(([id, label]) => el("button", { type: "button", onclick: () => { view.tab = id; draw(); MB.arrive(place); } }, label));
    const searchBox = MB.input({ type: "search", value: view.search, max: 80, placeholder: "Search, for example: homework", "aria-label": "Search prompts", oninput: () => { view.search = searchBox.value; draw(); } });
    if (!MB.toolkit.groups().includes(view.group)) view.group = ""; // the student's own group may be gone
    const groupPicker = MB.input({ type: "select", value: view.group, options: [["", "All categories"], ...MB.toolkit.groups().map((one) => [one, one])], "aria-label": "Show one category", onchange: () => { view.group = groupPicker.value; draw(); } });
    const statePicker = MB.input({ type: "select", value: view.state, options: [["", "Tested or not"], ["untested", "Not tested yet"], ["tested", "Tested"], ["favorite", "Favorites"]], "aria-label": "Show by state", onchange: () => { view.state = statePicker.value; draw(); } });
    const filters = el("div", { class: "row filters prompt-filters" }, searchBox, groupPicker, statePicker);
    const count = el("p", { class: "hint" });

    // focusOn = the prompt whose star was pressed, so the keyboard stays on the same card
    const draw = (focusOn) => {
      tabButtons.forEach((button, i) => button.setAttribute("aria-pressed", String(view.tab === tabs[i][0])));
      filters.hidden = view.tab === "tips";
      const library = MB.toolkit.library();
      count.textContent = `You've tested ${library.filter((prompt) => prompt.testedAt).length} of ${library.length} library prompts.`;
      if (view.tab === "tips") drawTips(); else drawCards();
      if (focusOn) place.querySelector(`a[href="#/toolkit/${focusOn}"]`)?.closest("article").querySelector(".favorite").focus();
    };
    draw();

    return {
      title: "AI Prompt Toolkit",
      content: [
        MB.pageHeader({
          title: "AI Prompt Toolkit",
          text: "Pick a prompt, fill in the blanks and paste it into the AI you use. Save the ones that work for you.",
          actions: [MB.button({ label: "New prompt", icon: "plus", onclick: newPrompt }), MB.button({ label: "Show me an untested one", icon: "lightbulb", kind: "plain", onclick: surprise })],
          extra: [el("div", { class: "row row-spread" }, el("div", { class: "segments", role: "group", "aria-label": "Parts of the toolkit" }, tabButtons), count), filters, found]
        }),
        place
      ]
    };
  };

  // ==================== ONE PROMPT ====================
  const bigBlanks = /^(CODE|ERROR|TEXT|WORK|TASKS|PROCESS|EXAMPLE)$/; // these get a box with more lines

  // "OPTION A" becomes "Option A". The words I and AI keep their capitals too.
  const labelFor = (name) => name[0] + name.slice(1).toLowerCase().replace(/\b(i|ai)\b|\b[a-z]$/g, (word) => word.toUpperCase());

  MB.pages.prompt = ({ promptId }) => {
    const prompt = MB.toolkit.find(promptId);
    if (!prompt) return MB.pages.missing();
    const { source } = prompt;
    // Own prompts are saved while typing. Changes to a library prompt stay in "drafts" until they are saved as a copy.
    const work = prompt.own ? { prompt: prompt.prompt, values: { ...prompt.values } } : drafts.get(promptId) || { prompt: prompt.prompt, values: {} };

    const saveNote = el("p", { class: "save-note", role: "status" });
    const say = (worked) => { saveNote.textContent = worked ? "Saved" : "Not saved: browser storage is full or blocked"; };
    const keep = () => {
      if (prompt.own) say(MB.toolkit.change(promptId, { prompt: work.prompt, values: work.values }));
      else drafts.set(promptId, work);
    };
    const finished = () => MB.toolkit.fill(work.prompt, work.values);

    // ---------- 1. the blanks ----------
    const blanks = el("div", { class: "stack" });
    const drawBlanks = () => {
      const names = MB.toolkit.blanks(work.prompt);
      MB.fill(blanks, names.length ? names.map((name) => {
        const example = source?.blanks[name];
        const box = MB.input({
          type: "textarea", rows: bigBlanks.test(name) ? 5 : 1, max: 20000, value: work.values[name] || "", placeholder: example ? (/^Paste/.test(example) ? example : `For example: ${example}`) : "",
          oninput: () => { work.values[name] = box.value; keep(); drawResult(); }
        });
        return MB.field({ label: labelFor(name), input: box });
      }) : el("p", { class: "hint" }, "This prompt has no blanks. To make one, write a word in [CAPITALS] with brackets around it."));
    };

    // ---------- 2. the wording ----------
    const wording = MB.input({ type: "textarea", rows: 8, max: 20000, value: work.prompt, oninput: () => changeWording(wording.value) });
    const changeWording = (text) => {
      const before = MB.toolkit.blanks(work.prompt).join();
      work.prompt = text;
      keep();
      if (MB.toolkit.blanks(text).join() !== before) drawBlanks(); // only when a blank came or went
      drawResult();
    };
    const setWording = (text) => { wording.value = text; changeWording(text); };
    const tipButtons = el("div", { class: "tip-buttons" }, MB.promptTips.map((tip) => MB.button({
      label: tip.title, icon: "plus", kind: "plain", small: true, title: tip.line,
      onclick: () => {
        if (work.prompt.includes(tip.line)) return MB.toast("That line is already in your prompt");
        setWording(`${work.prompt.trimEnd()}\n${tip.line}`);
        return MB.toast(`Added: ${tip.title}`);
      }
    })));

    // ---------- 3. the result ----------
    const result = el("p", { class: "prompt-text prompt-result", tabindex: 0, role: "region", "aria-label": "Your finished prompt" });
    const missing = el("p", { class: "hint" });
    const drawResult = () => {
      MB.fill(result, promptText(work.prompt, work.values));
      const empty = MB.toolkit.pieces(work.prompt, work.values).filter((piece) => piece.empty).length;
      missing.textContent = empty ? `${MB.plural(empty, "blank")} still empty.` : "Ready to use.";
    };

    const saveCopy = async () => {
      const answer = await askNameAndGroup({ title: "Save to My prompts", yes: "Save prompt", name: prompt.own ? `${prompt.title} 2`.slice(0, 60) : prompt.title, group: prompt.group });
      if (!answer) return;
      const id = MB.toolkit.create({ ...answer, from: source?.id || "", prompt: work.prompt, values: { ...work.values }, notes: prompt.own ? notes.value : "" });
      if (!prompt.own) drafts.delete(promptId);
      MB.toast("Saved to My prompts");
      MB.go(`#/toolkit/${id}`);
    };

    // The chat of this site is only useful here when a real AI is connected
    const chatPlace = el("span");
    const drawChat = () => MB.fill(chatPlace, MB.ai.status === "connected" && MB.button({
      label: "Send to AI Chat", icon: "message-square", kind: "plain",
      onclick: () => (MB.toolkit.pieces(work.prompt, work.values).some((piece) => piece.empty) ? MB.toast("Fill in the blanks first", "bad") : MB.chat.startWith(finished()))
    }));

    // ---------- the side: keeping track ----------
    const favoritePlace = el("span");
    const drawFavorite = () => MB.fill(favoritePlace, favoriteButton(MB.toolkit.find(promptId), () => { drawFavorite(); favoritePlace.querySelector("button").focus(); }));
    const tested = MB.input({ type: "checkbox", onchange: () => { say(MB.toolkit.change(promptId, { testedAt: tested.checked ? Date.now() : null })); drawTested(); } });
    tested.checked = Boolean(prompt.testedAt);
    const testedWhen = el("span");
    const drawTested = () => { const { testedAt } = MB.toolkit.find(promptId); testedWhen.textContent = testedAt ? `I tested this prompt (${MB.timeAgo(testedAt)})` : "I tested this prompt"; };
    const notes = MB.input({ type: "textarea", rows: 4, max: 3000, value: prompt.notes, oninput: () => say(MB.toolkit.change(promptId, { notes: notes.value })) });

    const rename = async () => {
      const answer = await askNameAndGroup({ title: "Edit name and category", yes: "Save changes", name: prompt.title, group: prompt.group });
      if (!answer) return;
      MB.toolkit.change(promptId, answer);
      MB.refresh();
    };
    const remove = async () => {
      if (!(await MB.askConfirm({ title: `Delete "${prompt.title}"?`, text: "The prompt and your notes about it will be gone for good.", yes: "Delete prompt", danger: true }))) return;
      MB.toolkit.remove(promptId);
      view.tab = "mine";
      MB.go("#/toolkit");
    };

    drawBlanks(); drawResult(); drawFavorite(); drawTested(); drawChat();
    if (MB.ai.status === "checking") MB.ai.check().then(drawChat);

    return {
      title: prompt.title,
      content: [
        MB.pageHeader({
          title: prompt.title, text: prompt.does, crumbs: [["AI Prompt Toolkit", "#/toolkit"], [prompt.title]],
          extra: [
            el("ul", { class: "facts" },
              el("li", null, icon(MB.toolkit.iconFor(prompt.group), 17), prompt.group),
              prompt.level && el("li", null, icon("gauge", 17), prompt.level),
              prompt.own && el("li", null, icon("save", 17), "Saves while you type"),
              prompt.own && source && el("li", null, icon("layers", 17), el("a", { href: `#/toolkit/${source.id}` }, `Based on ${source.title}`))),
            prompt.when && el("p", null, el("strong", null, "Use it when: "), prompt.when)
          ]
        }),
        el("div", { class: "columns" },
          el("div", { class: "stack-wide" },
            el("section", { class: "panel" }, el("h2", null, "Fill in the blanks"), blanks),
            el("section", { class: "panel" }, el("h2", null, "Your finished prompt"), result,
              el("div", { class: "row prompt-actions" },
                MB.button({ label: "Copy prompt", icon: "copy", onclick: () => copyPrompt(work.prompt, work.values) }),
                MB.button({ label: prompt.own ? "Save a copy" : "Save to My prompts", icon: "save", kind: "plain", onclick: saveCopy }), chatPlace, missing),
              el("p", { class: "hint" }, "Paste it into the AI tool you use. Leave out names, addresses and other private details.")),
            el("section", { class: "panel" },
              el("h2", null, "Change the wording"),
              MB.field({ label: "Prompt", hint: "Words in [CAPITALS] with brackets around them become blanks.", input: wording }),
              el("h3", { class: "tip-buttons-title" }, "Add a line from the tips"), tipButtons,
              source && el("div", { class: "row prompt-actions" }, MB.button({ label: "Back to the original wording", icon: "rotate-ccw", kind: "quiet", small: true, onclick: () => setWording(source.prompt) })))),
          el("div", { class: "stack-wide" },
            el("section", { class: "panel panel-grey" },
              el("div", { class: "panel-head" }, el("h2", null, "Keep track"), saveNote, favoritePlace),
              el("label", { class: "tested-box" }, tested, testedWhen),
              MB.field({ label: "My notes", hint: "Which AI did you use? What came out well, and what did you change?", input: notes }),
              prompt.own && el("div", { class: "row prompt-actions" },
                MB.button({ label: "Name and category", icon: "pencil", kind: "plain", small: true, onclick: rename }),
                MB.button({ label: "Delete", icon: "trash-2", kind: "plain", small: true, onclick: remove }))),
            source && el("section", { class: "panel" }, el("h2", null, "Why it works"),
              el("dl", { class: "why-list" }, source.why.map(([piece, reason]) => el("div", null, el("dt", null, `"${piece}"`), el("dd", null, reason))))),
            source && el("section", { class: "panel" }, el("h2", null, "Make it yours"),
              el("ul", { class: "goals" }, source.change.map((one) => el("li", null, icon("pencil", 17), el("span", null, MB.inline(one)))))),
            source && el("section", { class: "panel" }, el("h2", null, "Tips"),
              el("ul", { class: "goals" }, source.tips.map((one) => el("li", null, icon("lightbulb", 17), el("span", null, MB.inline(one)))))),
            !source && el("section", { class: "panel" }, el("h2", null, "How to build it"),
              el("p", null, "Fill the four parts, test the prompt, then improve what didn't work. The lesson ", el("a", { href: "#/lesson/ai-basics/improve-any-prompt" }, "Improve any prompt"), " shows how."))))
      ]
    };
  };
})();
