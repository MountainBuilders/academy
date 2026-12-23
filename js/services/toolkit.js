// toolkit.js = the memory of the AI Prompt Toolkit.
// The prompts everybody gets are in js/content/prompt-library.js and never change.
// What a student adds is saved in MB.store.data.toolkit:
//   marks    favorite, tested and notes for prompts from the library, by id
//   prompts  the student's own prompts
window.MB = window.MB || {};

(() => {
  // A blank is a word in [CAPITALS]. "[OPTION A]" is one, "[1, 2, 3]" in a piece of code is not.
  const blank = /\[([A-Z][A-Z0-9 ,'-]*)\]/g;
  const emptyMark = { favorite: false, testedAt: null, notes: "" };

  const inLibrary = (id) => MB.promptLibrary.find((prompt) => prompt.id === id);
  const saved = () => MB.store.data.toolkit;
  const groupTitle = (id) => MB.promptGroups.find((group) => group.id === id).title;

  // Both kinds of prompts get the same shape here, so the pages can treat them alike
  const fromLibrary = (prompt) => ({ ...prompt, ...emptyMark, ...saved().marks[prompt.id], own: false, group: groupTitle(prompt.group), source: prompt });
  const fromStudent = (prompt) => {
    const source = inLibrary(prompt.from);
    return { ...prompt, own: true, source, does: source?.does || "", when: source?.when || "", level: source?.level || "", words: source?.words || "" };
  };

  MB.toolkit = {
    library: () => MB.promptLibrary.map(fromLibrary),
    // The student's collection: own prompts first, then favorites from the library
    collection() { return [...saved().prompts.map(fromStudent), ...this.library().filter((prompt) => prompt.favorite)]; },
    find(id) {
      const own = saved().prompts.find((prompt) => prompt.id === id);
      return own ? fromStudent(own) : inLibrary(id) ? fromLibrary(inLibrary(id)) : null;
    },

    // The names of all groups, including the ones a student made up
    groups: () => [...new Set([...MB.promptGroups.map((group) => group.title), ...saved().prompts.map((prompt) => prompt.group)])],
    iconFor: (title) => MB.promptGroups.find((group) => group.title === title)?.icon || "folder",

    // change("personal-tutor", { favorite: true }) works for both kinds. Gives back true if it was saved.
    change: (id, changes) => MB.store.change(({ toolkit }) => {
      const own = toolkit.prompts.find((prompt) => prompt.id === id);
      if (own) Object.assign(own, changes);
      else if (inLibrary(id)) toolkit.marks[id] = { ...emptyMark, ...toolkit.marks[id], ...changes };
    }),
    create(settings) {
      const id = MB.newId();
      MB.store.change(({ toolkit }) => toolkit.prompts.unshift({ ...emptyMark, from: "", values: {}, prompt: "", ...settings, id, createdAt: Date.now() }));
      return id;
    },
    remove: (id) => MB.store.change(({ toolkit }) => { toolkit.prompts = toolkit.prompts.filter((prompt) => prompt.id !== id); }),

    // blanks("Compare [A] and [B]") = ["A", "B"]
    blanks: (text) => [...new Set([...text.matchAll(blank)].map((found) => found[1]))],
    // Cuts a prompt into pieces, so the page can mark the words that were filled in:
    //   { text, name }   name is only there for a blank, and empty means nobody filled it in yet
    pieces(text, values = {}) {
      const result = [];
      let from = 0;
      for (const found of text.matchAll(blank)) {
        const value = (values[found[1]] || "").trim();
        result.push({ text: text.slice(from, found.index) }, { text: value || found[0], name: found[1], empty: !value });
        from = found.index + found[0].length;
      }
      return [...result, { text: text.slice(from) }].filter((piece) => piece.text);
    },
    fill(text, values) { return this.pieces(text, values).map((piece) => piece.text).join(""); },

    // Finds prompts that contain every word somebody typed
    search(prompts, typed) {
      const wanted = typed.toLowerCase().match(/\S+/g) || [];
      return prompts.filter((prompt) => {
        const all = [prompt.title, prompt.group, prompt.does, prompt.when, prompt.level, prompt.words, prompt.prompt, prompt.notes].join(" ").toLowerCase();
        return wanted.every((word) => all.includes(word));
      });
    }
  };
})();
