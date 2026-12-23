// background.js = the Background Editor.
// Everything here changes a draft that only the preview shows. "Apply" makes it real.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;

  MB.pages.background = () => {
    const { tidy, normal, paint, preparePhoto, show } = MB.backgrounds;
    const saved = { ...tidy(MB.store.data.background), photo: MB.store.photo };
    let draft = { ...saved };
    const same = (a, b) => Object.keys(a).every((key) => a[key] === b[key]);

    // ---------- THE PREVIEW ----------
    // A small copy of a page: the draft background with two empty panels on top
    const layer = el("div", { class: "preview-layer" });
    const preview = el("div", { class: "background-preview", role: "img", "aria-label": "Preview of your background behind a page" },
      layer,
      el("div", { class: "mock-menu" }, Array.from({ length: 6 }, () => el("i"))),
      el("div", { class: "mock-page" },
        el("div", { class: "mock-panel" }, el("b"), el("i"), el("i")),
        el("div", { class: "mock-row" }, el("div", { class: "mock-panel" }, el("b"), el("i")), el("div", { class: "mock-panel" }, el("b"), el("i")))));

    const note = el("p", { class: "hint", role: "status" });
    const problem = el("p", { class: "form-problem", role: "alert" });
    const change = (changes) => { draft = { ...draft, ...changes }; draw(); };

    // ---------- 1. COLOR ----------
    const ownColor = MB.input({ type: "color", value: draft.color, oninput: () => change({ color: ownColor.value }) });
    const swatches = MB.backgroundColors.map(([color, name]) => el("button", {
      type: "button", class: "swatch", style: `--swatch:${color}`, title: name, "data-color": color, onclick: () => change({ color })
    }, icon("check", 18), el("span", { class: "only-for-screen-readers" }, name)));

    // ---------- 2. PATTERN OR PHOTO ----------
    const patterns = el("div", { class: "patterns" });
    const picker = el("input", {
      type: "file", accept: "image/*", hidden: true,
      onchange: async () => {
        const [file] = picker.files;
        picker.value = ""; // so the same file can be chosen again
        if (!file) return;
        problem.textContent = "";
        try {
          change({ photo: await preparePhoto(file), source: "photo" });
        } catch (error) {
          problem.textContent = error.message;
        }
      }
    });
    const drawPatterns = () => {
      const choice = (id, name, look) => {
        const small = el("span", { class: "pattern-look" });
        paint(small, { ...draft, ...look, source: id }, draft.photo, 0.5);
        return el("button", { type: "button", class: "pattern", "aria-pressed": String(draft.source === id), onclick: () => change({ source: id }) }, small, el("span", null, name));
      };
      MB.fill(patterns,
        MB.patterns.map(({ id, name }) => choice(id, name, { size: 100, strength: Math.max(draft.strength, 35) })),
        draft.photo && choice("photo", "Your photo", { fit: "cover", fade: 0 }));
    };

    // ---------- 3. DETAILS ----------
    const details = el("div", { class: "stack" });
    const slider = (label, key, low, high) => {
      const value = el("output", null, `${draft[key]}%`);
      const input = MB.input({
        type: "range", min: low, max: high, step: 5, value: draft[key],
        // Only the preview is redrawn while sliding, so the slider keeps its grip
        oninput: () => { draft = { ...draft, [key]: Number(input.value) }; value.textContent = `${input.value}%`; drawPreview(); }
      });
      return el("div", { class: "slider" }, MB.field({ label, input }), value);
    };
    const drawDetails = () => {
      const pattern = MB.patterns.find((one) => one.id === draft.source);
      const choose = (label, key, options) => MB.field({ label, input: MB.input({ type: "select", value: draft[key], options, onchange: (event) => change({ [key]: event.target.value }) }) });
      MB.fill(details,
        draft.source === "mountain" && el("p", { class: "hint" }, "The mountain takes its colors from the color above, and it rises while you scroll down. You can stop the movement in ", el("a", { href: "#/settings" }, "Settings"), "."),
        draft.source === "plain" && el("p", { class: "hint" }, "Choose a pattern or a photo to change how it looks."),
        pattern?.draw && [slider("Strength", "strength", 5, 100), (pattern.tile || pattern.low) && slider("Size", "size", 50, 200)],
        draft.source === "photo" && [
          choose("How the photo fits", "fit", [["cover", "Fill the screen"], ["contain", "Show the whole photo"], ["tile", "Repeat as tiles"]]),
          choose("Which part to show", "place", [["top", "Top"], ["center", "Middle"], ["bottom", "Bottom"]]),
          draft.fit === "tile" && slider("Tile size", "size", 50, 200),
          slider("Fade into the background color", "fade", 0, 90)
        ]);
    };

    // ---------- BUTTONS ----------
    const apply = () => {
      problem.textContent = "";
      const { photo, ...settings } = draft;
      if (!MB.store.setPhoto(photo)) {
        problem.textContent = "This browser has no room for the photo. Try a smaller one, or remove old projects.";
        return;
      }
      MB.store.change((data) => { data.background = same(settings, normal) ? null : settings; });
      Object.assign(saved, draft);
      show();
      draw();
      MB.toast("Background applied");
    };
    const applyButton = MB.button({ label: "Apply background", icon: "check", onclick: apply });
    const cancelButton = MB.button({ label: "Undo changes", icon: "rotate-ccw", kind: "plain", onclick: () => { draft = { ...saved }; problem.textContent = ""; draw(); } });
    const resetButton = MB.button({
      label: "Reset to normal", kind: "quiet",
      onclick: async () => {
        if (!(await MB.askConfirm({ title: "Reset your background?", text: "This puts back the normal background and removes your photo from this browser.", yes: "Reset" }))) return;
        draft = { ...normal, photo: "" };
        apply();
      }
    });
    const removePhoto = MB.button({ label: "Remove photo", icon: "trash-2", kind: "quiet", small: true, onclick: () => change({ photo: "", source: draft.source === "photo" ? "plain" : draft.source }) });

    // ---------- DRAWING ----------
    const drawPreview = () => {
      paint(layer, draft, draft.photo, 0.45);
      const changed = !same(draft, saved);
      applyButton.disabled = !changed;
      cancelButton.disabled = !changed;
      note.textContent = changed ? "Only the preview has changed. Apply it to use it everywhere." : "This is the background you're using now.";
      resetButton.hidden = same({ ...saved }, { ...normal, photo: "" });
    };
    const draw = () => {
      drawPreview(); drawPatterns(); drawDetails();
      ownColor.value = draft.color;
      removePhoto.hidden = !draft.photo;
      swatches.forEach((swatch) => swatch.setAttribute("aria-pressed", String(swatch.dataset.color === draft.color)));
    };
    draw();

    return {
      title: "Background Editor",
      content: [
        MB.pageHeader({ title: "Background Editor", text: "Change what you see behind the panels. Your lessons and code always stay on a solid surface, so they're easy to read." }),
        el("div", { class: "columns" },
          el("div", { class: "stack-wide" },
            el("section", { class: "panel" }, el("h2", null, "Color"),
              el("div", { class: "swatches" }, swatches, el("div", { class: "own-color" }, MB.field({ label: "Your own color", input: ownColor })))),
            el("section", { class: "panel" }, el("h2", null, "Pattern or photo"), patterns, picker,
              el("div", { class: "row" }, MB.button({ label: "Upload a photo", icon: "upload", kind: "plain", small: true, onclick: () => picker.click() }), removePhoto),
              el("p", { class: "hint" }, "Your photo stays in this browser. It isn't sent anywhere."), problem),
            el("section", { class: "panel" }, el("h2", null, "Appearance"), details)),
          el("section", { class: "panel panel-grey background-side" }, el("h2", null, "Preview"), preview, note, el("div", { class: "row" }, applyButton, cancelButton, resetButton)))
      ]
    };
  };
})();
