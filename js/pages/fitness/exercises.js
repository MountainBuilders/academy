// exercises.js = the exercise library in Health and Fitness.
// The exercises are in js/content/fitness-data.js, more about them in js/content/fitness/exercise-details.js, the figures in js/components/exercise-drawing.js.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB, F = MB.fitness, fit = MB.fit;
  const { part, bullets, care } = fit;
  const levels = { 1: "Easy", 2: "Medium", 3: "Hard" };
  const gearWords = { pack: "Backpack", band: "Exercise band", dumbbell: "Dumbbells", bar: "Pull-up bar", bike: "Bicycle", gym: "Gym" };
  const areas = { knees: "knees", back: "lower back", shoulders: "shoulders", wrists: "wrists", jumping: "jumping" };
  const gearOf = (one) => (one.gear.length ? one.gear.map((id) => gearWords[id]).join(" or ") : "None");
  const picture = (one) => (one.drawing ? MB.exerciseDrawing(one.drawing, one.name) : null);
  const view = { group: "", text: "", mine: true };

  const list = (state) => {
    const a = state.answers, all = F.library(), results = el("div", { class: "fit-library" }), count = el("p", { class: "hint", role: "status" });
    const draw = () => {
      const words = view.text.toLowerCase().trim();
      const found = all.filter((one) => (!view.group || one.group === view.group) && (!view.mine || F.allowed(a, one)) && (!words || `${one.name} ${one.muscles} ${F.groupNames[one.group]}`.toLowerCase().includes(words)));
      count.textContent = `${MB.plural(found.length, "exercise")}${view.mine ? " for your equipment and your body" : ""}`;
      MB.fill(results, found.length ? found.map((one) => el("a", { class: "fit-move", href: `#/fitness/exercises/${one.id}` }, el("span", { class: "fit-move-picture" }, picture(one) || icon("dumbbell", 34)), el("strong", null, one.name), el("span", null, `${F.groupNames[one.group]} · ${levels[one.level]}`))) : el("p", null, "Nothing found. Try another word or group."));
    };
    const group = MB.input({ type: "select", value: view.group, options: [["", "All"], ...Object.entries(F.groupNames)], onchange: () => { view.group = group.value; draw(); } });
    const search = MB.input({ type: "search", value: view.text, placeholder: "For example: core, push-up, balance", oninput: () => { view.text = search.value; draw(); } });
    const mine = el("input", { type: "checkbox", checked: view.mine, onchange: () => { view.mine = mine.checked; draw(); } });
    draw();
    return [care("Before you train", MB.fitnessData.safety), el("section", { class: "panel stack" }, el("h2", null, "Exercise library"), el("div", { class: "fit-sizes" }, MB.field({ label: "Search", input: search }), MB.field({ label: "Group", input: group })), el("label", { class: "fit-check" }, mine, "Only exercises I can do with my equipment"), count, results),
      part("Good form first", bullets(["Go slowly enough that you could stop at any moment.", "Breathe. Breathe out on the hard part, and don't hold your breath.", "Stop when something hurts, or when you can't keep the shape in the picture.", "Lifting close to your limit isn't part of this planner. For that you need a coach beside you."]))];
  };

  const page = (state, one) => {
    const a = state.answers, easy = MB.fitnessData.exercises.includes(MB.fitnessData.exercises.find((other) => other.id === one.id)) ? F.easier(one, a) : [], ok = F.allowed(a, one);
    const same = F.library().filter((other) => other.group === one.group && other.id !== one.id && F.allowed(a, other)).slice(0, 5);
    const links = (all) => el("ul", { class: "fit-list" }, all.map((other) => el("li", null, el("a", { href: `#/fitness/exercises/${other.id}` }, other.name), ` (${levels[other.level].toLowerCase()})`)));
    const load = one.loads.filter((area) => a.spare.includes(area));
    return [el("p", null, el("a", { href: "#/fitness/exercises" }, "Back to the exercises")),
      load.length > 0 && care("Not for you right now", `This loads your ${load.map((area) => areas[area]).join(" and ")}, and you want to go easy on that. Choose another one below.`),
      !ok && !load.length && el("div", { class: "fit-note" }, icon("info", 20), el("p", null, `You need: ${gearOf(one)}.`)),
      el("div", { class: "columns" }, el("section", { class: "panel stack" }, el("h2", null, one.name), picture(one) && el("div", { class: "fit-picture" }, picture(one)),
        el("h3", null, "How to do it"), el("p", null, one.how), one.mistake && [el("h3", null, "The usual mistake"), el("p", null, `${one.mistake}.`)],
        el("h3", null, "Stay safe"), el("p", null, one.care || "Stay in a range that feels comfortable, and stop if it hurts."), !picture(one) && el("p", { class: "hint" }, "There's no drawing for this one yet. Ask somebody who knows it to show you.")),
      el("div", { class: "stack-wide" },
        part("At a glance", el("dl", { class: "fit-real" }, [["Trains", one.muscles], ["Difficulty", levels[one.level]], ["Equipment", gearOf(one)], ["Loads", one.loads.length ? one.loads.map((area) => areas[area]).join(", ") : "Nothing in particular"]].map(([title, text]) => el("div", null, el("dt", null, title), el("dd", null, text))))),
        easy.length > 0 && part("Too hard? Easier ones", links(easy)), same.length > 0 && part("Others of this kind", links(same))))];
  };
  fit.exercises = (state, id) => { const one = id && F.library().find((other) => other.id === id); return one ? page(state, one) : list(state); };
})();
