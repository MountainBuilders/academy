// progress.js = the page "Progress" in Health and Fitness: the weekly check-in, the trackers and their charts.
// How a check-in changes the plan is decided in js/services/fitness.js.
// Every tracker can be switched off, and none of them asks for weight or looks.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB, F = MB.fitness, K = MB.food, fit = MB.fit;
  const { part, bullets, care, choose, today } = fit;

  const back = (days) => { const date = new Date(); date.setDate(date.getDate() - days); return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`; }; // "2026-12-28", some days ago
  const save = (state, words) => { F.save(state); MB.refresh(); if (words) MB.toast(words); };

  // ==================== TRACKERS ====================
  const trackers = [["training", "Training days"], ["tests", "Small fitness tests"], ["sleep", "Sleep"], ["water", "Drinks"], ["move", "Minutes of moving"], ["plants", "Different plant foods"], ["money", "Grocery spending"]];

  // One bar per week: how many days with training in the last 8 weeks
  const trainingChart = (state) => {
    const day = (new Date().getDay() + 6) % 7, planned = F.makePlan(state).sessions.length;
    const weeks = Array.from({ length: 8 }, (_, i) => { const first = day + (7 - i) * 7, days = Array.from({ length: 7 }, (_, k) => first - k).filter((n) => n >= 0).map(back); return { from: back(first), count: state.trained.filter((one) => days.includes(one)).length }; });
    if (!state.trained.length) return part("Training days", el("p", null, "Press \"I trained today\" on the page \"My week\". Your weeks will show up here."));
    const top = Math.max(5, ...weeks.map((week) => week.count)), short = (text) => new Date(`${text}T12:00`).toLocaleDateString("en-US", { month: "short", day: "numeric" });
    return part("Training days", el("p", null, `This week: ${weeks[7].count} of ${planned} planned. Rest days are part of the plan, so a full bar isn't the goal.`),
      el("ul", { class: "fit-weeks" }, weeks.map((week) => el("li", null, el("span", null, week.count || ""), el("i", { style: `height: ${Math.max(2, week.count / top * 110)}px`, "aria-hidden": "true" }), el("small", null, short(week.from)), el("span", { class: "only-for-screen-readers" }, `: ${MB.plural(week.count, "training day")} in the week from ${short(week.from)}`)))));
  };

  const daily = {
    sleep: { title: "Sleep", unit: "hours", max: 24, step: "0.5", most: 12, say: (state) => `${F.sleepNeed(state.answers.age).join(" to ")} hours are recommended at your age.` },
    water: { title: "Drinks", unit: "cups", max: 40, step: "1", most: 14, say: () => "All drinks count. There's no number you have to reach. Thirst is a good guide, and more isn't better." },
    move: { title: "Moving", unit: "minutes", max: 600, step: "5", most: 90, say: (state) => (state.answers.age < 18 ? "About 60 minutes a day are recommended, and playing counts." : "At least 150 minutes a week are recommended. Walking counts.") }
  };
  const dailyPart = (state, id) => {
    const rule = daily[id], points = Array.from({ length: 14 }, (_, i) => [i + 1, state.days[back(13 - i)]?.[id]]).filter(([, value]) => value !== undefined);
    const input = MB.input({ type: "number", inputmode: "decimal", min: 0, step: rule.step, value: state.days[today()]?.[id] ?? "", class: "fit-short" });
    const mean = points.reduce((sum, [, value]) => sum + value, 0) / Math.max(1, points.length);
    return part(rule.title, el("form", { class: "row row-bottom", onsubmit: (event) => { event.preventDefault(); const value = Number(input.value), now = { ...state.days[today()] }; if (input.value === "") delete now[id]; else if (value >= 0 && value <= rule.max) now[id] = value; else return MB.toast(`Write a number from 0 to ${rule.max}.`, "bad"); state.days[today()] = now; save(state, "Saved"); } }, MB.field({ label: `Today, in ${rule.unit}`, input }), MB.button({ label: "Save", kind: "plain", small: true, type: "submit" })),
      el("p", { class: "hint" }, rule.say(state)),
      points.length >= 3 ? [el("p", null, `On average ${Math.round(mean * 10) / 10} ${rule.unit}, from ${points.length} days.`), MB.lineChart({ small: true, title: `${rule.title} (${rule.unit})`, x: { label: "The last 14 days, today on the right", min: 0, max: 14 }, y: { label: rule.title, unit: rule.unit, max: Math.max(rule.most, ...points.map(([, value]) => value)) }, lines: [{ name: rule.title, points }], high: 210 })] : el("p", { class: "hint" }, "After 3 days you'll see a chart. Missing days are fine."));
  };

  // Different plant foods this week. A playful way to look at variety, without counting calories.
  const plantPart = (state) => {
    const week = Array.from({ length: 7 }, (_, i) => state.plants[back(i)] || []).flat(), kinds = [...new Set(week)], now = state.plants[today()] || [];
    const options = K.ids.filter((id) => !K.foods[id].contains.some((thing) => ["meat", "fish", "shellfish", "dairy", "egg"].includes(thing)) && !["olive", "canola", "honey", "soysauce"].includes(id) && !now.includes(id)).sort((x, y) => K.foods[x].name.localeCompare(K.foods[y].name));
    const pick = el("select", { value: "", onchange: () => { state.plants[today()] = [...now, pick.value]; save(state); } }, el("option", { value: "" }, "Add one you ate today…"), options.map((id) => el("option", { value: id }, K.foods[id].name)));
    return part("Different plant foods", el("p", null, kinds.length ? `${kinds.length} different ones in the last 7 days: ${kinds.map((id) => K.foods[id].name.toLowerCase()).join(", ")}.` : "Fruit, vegetables, beans, grains, nuts and seeds. The more different ones, the better."), MB.field({ label: "Today", input: pick }),
      now.length > 0 && el("ul", { class: "fit-side" }, now.map((id) => el("li", null, K.foods[id].name, MB.button({ label: "Remove", kind: "plain", small: true, onclick: () => { state.plants[today()] = now.filter((one) => one !== id); save(state); } })))));
  };

  const moneyPart = (state) => {
    const month = today().slice(0, 7), here = state.spent.filter((one) => one.day.startsWith(month)), sum = here.reduce((all, one) => all + one.money, 0), limit = state.answers.money * 4.333;
    const input = MB.input({ type: "number", inputmode: "decimal", min: 0, step: "0.01", class: "fit-short" });
    return part("Grocery spending", el("p", null, `This month: ${K.money(sum)}${limit ? ` of about ${K.money(limit)}. ${sum <= limit ? `${K.money(limit - sum)} left.` : `${K.money(sum - limit)} over.`}` : "."}`), limit > 0 && MB.progressBar({ done: Math.min(sum, limit), total: limit, label: "Spent this month" }),
      el("form", { class: "row row-bottom", onsubmit: (event) => { event.preventDefault(); const value = Number(input.value); if (!(value > 0 && value < 10000)) return MB.toast("Write the amount in dollars.", "bad"); state.spent.push({ day: today(), money: Math.round(value * 100) / 100 }); save(state, "Added"); } }, MB.field({ label: "I bought groceries for, in dollars", input }), MB.button({ label: "Add", icon: "plus", kind: "plain", small: true, type: "submit" })),
      here.length > 0 && el("ul", { class: "fit-side" }, here.slice(-5).reverse().map((one) => el("li", null, `${new Date(`${one.day}T12:00`).toLocaleDateString("en-US", { month: "short", day: "numeric" })}: ${K.money(one.money)}`, MB.button({ label: "Remove", kind: "plain", small: true, onclick: () => { state.spent.splice(state.spent.indexOf(one), 1); save(state); } })))));
  };

  const lifestyle = (state) => {
    const shown = ["sleep", "move", "water"].filter((id) => !state.off.includes(id)).map((id) => dailyPart(state, id));
    if (!state.off.includes("plants")) shown.push(plantPart(state));
    if (!state.off.includes("money")) shown.push(moneyPart(state));
    return shown.length > 0 && el("div", { class: "fit-two" }, shown);
  };

  const switches = (state) => part("What do you want to track?", el("p", null, "Switch off what you don't need or what doesn't do you good. What you wrote down stays saved until you delete it."),
    el("div", { class: "fit-choices" }, trackers.map(([id, title]) => { const box = el("input", { type: "checkbox", checked: !state.off.includes(id), onchange: () => { state.off = box.checked ? state.off.filter((one) => one !== id) : [...state.off, id]; save(state); } }); return el("label", { class: "fit-choice" }, box, el("span", null, title)); })),
    el("div", { class: "row" }, MB.button({ label: "Delete everything I tracked", icon: "trash-2", kind: "danger", small: true, onclick: async () => {
      if (!(await MB.askConfirm({ title: "Delete what you tracked?", text: "Sleep, drinks, moving, plant foods, spending, training days and check-ins will be deleted. Your answers and your plan stay.", yes: "Delete", danger: true }))) return;
      Object.assign(state, { days: {}, plants: {}, spent: [], trained: [], log: [], weeks: [] }); save(state, "Deleted");
    } })));

  // ==================== CHECK-IN AND SMALL TESTS ====================
  const tests = [
    { id: "push", label: "Push-ups in good form", hint: "Always the same kind: wall, table or floor.", unit: "times", max: 200 },
    { id: "plank", label: "Plank", hint: "Seconds, from knees or feet. Stop at 60.", unit: "seconds", max: 300 },
    { id: "walk", label: "Brisk movement without a break", hint: "Minutes.", unit: "minutes", max: 300 },
    { id: "balance", label: "Standing on one leg", hint: "Seconds, on your weaker side, near a wall. Stop at 60.", unit: "seconds", max: 300 },
    { id: "reach", label: "How far do your hands reach, bending forward with nearly straight legs?", options: [["", "Not tested"], ["1", "My knees"], ["2", "My shins"], ["3", "My ankles"], ["4", "My toes"], ["5", "The floor, flat"]], unit: "", max: 5 }
  ];
  const changeWords = { up: ["A little harder", "arrow-right"], same: ["Stays the same", "check"], down: ["Easier", "moon"], stop: ["Paused", "triangle-alert"] };

  const checkInForm = (state) => {
    const plan = F.makePlan(state), a = state.answers;
    const form = { done: Math.min(7, state.log.length), effort: "right", recovery: "okay", sleep: a.sleep, pain: "none", where: [], tests: {} };
    const where = el("div");
    const inputs = Object.fromEntries(tests.map((test) => [test.id, test.options ? MB.input({ type: "select", value: "", options: test.options }) : MB.input({ type: "number", inputmode: "numeric", min: 0 })]));
    const showWhere = () => MB.fill(where, form.pain === "danger" && care("Stop training", "If it's happening now, call 911 or your local emergency number.", true), form.pain === "area" && choose({ legend: "Where?", many: true, value: form.where, options: fit.words.spare.slice(0, 4), onchange: (picked) => { form.where = picked; } }));
    return part("Weekly check-in",
      choose({ legend: `How many sessions did you do? Your plan has ${plan.sessions.length}.`, value: form.done, options: [0, 1, 2, 3, 4, 5, 6, 7].map((n) => [n, String(n)]), onchange: (picked) => { form.done = picked; } }),
      choose({ legend: "How did they feel?", value: form.effort, options: [["easy", "Easy"], ["right", "Just right"], ["hard", "Too hard"]], onchange: (picked) => { form.effort = picked; } }),
      choose({ legend: "How do you feel most mornings?", value: form.recovery, options: fit.words.morning, onchange: (picked) => { form.recovery = picked; } }),
      choose({ legend: "How long did you usually sleep?", value: form.sleep, options: fit.words.sleep, onchange: (picked) => { form.sleep = picked; } }),
      choose({ legend: "Did something hurt?", value: form.pain, options: [["none", "No"], ["area", "Yes, a joint, a muscle or my back"], ["danger", "Chest pain, fainting or very short of breath"]], onchange: (picked) => { form.pain = picked; showWhere(); } }), where,
      !state.off.includes("tests") && el("details", { class: "fit-more" }, el("summary", null, "Small tests, if you like (every 2 to 4 weeks is enough)"), el("div", { class: "stack" }, el("p", { class: "hint" }, "Warm up first, and stop while you could still do one or two more. Skip a test that hurts."), el("div", { class: "fit-sizes" }, tests.map((test) => MB.field({ label: test.label, hint: test.hint, input: inputs[test.id] }))))),
      el("div", { class: "row" }, MB.button({ label: "Save and change my plan", icon: "check", onclick: () => {
        for (const test of tests) { const value = Number(inputs[test.id].value); if (inputs[test.id].value !== "" && value >= 0 && value <= test.max) form.tests[test.id] = value; }
        const next = F.checkIn(state, form);
        if (F.save(next)) { MB.go("#/fitness/progress"); document.getElementById("fit-result")?.focus(); }
      } })));
  };

  fit.progress = (state) => {
    const on = (id) => !state.off.includes(id);
    const weeks = state.weeks, last = weeks[weeks.length - 1];
    if (state.stopped) return [care("Your plan is paused", ["You told us about chest pain, fainting or bad breathlessness. Please see a doctor before you train again. If it happens again, call 911."], true),
      el("section", { class: "panel stack" }, el("p", null, "When a doctor has checked you and says you may train, you start again with an easier plan."), el("div", { class: "row" }, MB.button({ label: "A doctor says I may train", icon: "check", onclick: async () => {
        if (!(await MB.askConfirm({ title: "Did a doctor check you?", text: "Go on only if a doctor has looked at what happened and said that you may train.", yes: "Yes, a doctor did" }))) return;
        state.stopped = false; state.easy = true; F.save(state); MB.go("#/fitness");
      } })))];
    const charts = on("tests") && tests.map((test) => {
      const points = weeks.map((week, i) => [i + 1, week.tests[test.id]]).filter(([, value]) => value !== undefined);
      if (points.length < 2) return null;
      const top = Math.max(...points.map(([, value]) => value));
      const from = points[0][1], to = points[points.length - 1][1];
      return el("section", { class: "panel stack" }, el("h2", null, test.id === "reach" ? "Reach, from knees (1) to floor (5)" : `${test.label}${test.unit ? ` (${test.unit})` : ""}`), el("p", null, to > from ? `From ${from} to ${to}. That's progress.` : to === from ? `Still ${to}. Plateaus are normal.` : `From ${from} to ${to}. Bad days and tired weeks happen. Look at the whole line.`),
        MB.lineChart({ x: { label: "Check-in", min: 1, max: Math.max(7, weeks.length) }, y: { label: test.label, unit: test.unit, max: test.id === "reach" ? 5 : Math.max(5, Math.ceil(top * 1.2)) }, lines: [{ name: test.label, points }], high: 230 }));
    });
    const recent = weeks.slice(-4), kept = recent.length ? Math.round(100 * recent.reduce((sum, week) => sum + Math.min(1, week.done / week.planned), 0) / recent.length) : 0;
    return [
      last && el("section", { class: "panel stack", id: "fit-result", tabindex: "-1" }, el("h2", { class: "row" }, icon(changeWords[last.change][1], 24), `Your plan: ${changeWords[last.change][0].toLowerCase()}`), last.why.map((line) => el("p", null, line)), el("div", { class: "row" }, MB.button({ label: "See my week", after: "arrow-right", href: "#/fitness" }))),
      weeks.length > 0 && el("dl", { class: "panel stats" }, [["Check-ins", weeks.length, ""], ["Sessions done", weeks.reduce((sum, week) => sum + week.done, 0), ""], ["Kept to the plan", `${kept}%`, "last 4 check-ins"], ["Step of the plan", `${state.step + 1}`, "of 12"]].map(([name, value, more]) => el("div", { class: "stat" }, el("dt", null, name), el("dd", null, value), more && el("dd", { class: "stat-detail" }, more)))),
      on("training") && trainingChart(state),
      lifestyle(state), checkInForm(state), charts,
      weeks.length > 1 && part("Earlier check-ins", el("div", { class: "table-scroll" }, el("table", null, el("thead", null, el("tr", null, ["Date", "Sessions", "Felt", "Mornings", "Plan"].map((name) => el("th", null, name)))),
        el("tbody", null, [...weeks].reverse().slice(0, 12).map((week) => el("tr", null, el("td", null, new Date(week.at).toLocaleDateString("en-US", { month: "short", day: "numeric" })), el("td", null, `${week.done} of ${week.planned}`), el("td", null, { easy: "Easy", right: "Just right", hard: "Too hard" }[week.effort]), el("td", null, { fresh: "Fresh", okay: "Okay", tired: "Tired" }[week.recovery]), el("td", null, changeWords[week.change][0]))))))),
      part("How the plan changes", bullets(["It gets harder one small step at a time, and only when you kept to it, slept enough, feel rested and nothing hurts.", F.careful(state.answers) ? "For you, it waits for two good weeks before every step." : "One good week is enough for a step.", "Pain or tiredness always makes it easier first. Every fifth good week is an easier one."])),
      switches(state)
    ];
  };
})();
