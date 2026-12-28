// ladder-logic.js = the language of industrial controllers (PLCs), as a picture that works.
// A program is text. Every line is an input or a rung (a step of the ladder):
//
//   title Start and stop
//   in Start push "Start button"            push = only while you hold it, toggle = stays where you put it
//   in Stop push on "Stop button"           on = the input is 1 while nobody touches it (wired normally closed)
//   rung (Start | Motor) & Stop -> Motor    & = and (one after the other), | = or (side by side), ! = not
//   rung Motor -> TON T1 3                  a timer: T1 becomes 1 after 3 seconds. TOF = stays 1 for 3 seconds longer
//   rung Part -> CTU C1 5 reset Reset       a counter: C1 becomes 1 after 5 times
//   rung Call -> SET Memory                 SET switches on and stays on, RST switches off
//   rung ? -> Lamp                          a gap for the student to fill in (only in exercises)
//
// The program is read from top to bottom again and again, like in a real controller. This is only a teaching model.
window.MB = window.MB || {};

(() => {
  const { el, draw, icon } = MB;

  // ==================== READING ====================
  // "(Start | Motor) & !Stop" -> { kind: "and", items: [...] }
  const readCondition = (text) => {
    const signs = text.match(/[()&|!]|[A-Za-z]\w*|\S/g) || [];
    let i = 0;
    const either = () => { const items = [both()]; while (signs[i] === "|") { i++; items.push(both()); } return items.length > 1 ? { kind: "or", items } : items[0]; };
    const both = () => { const items = [one()]; while (signs[i] === "&") { i++; items.push(one()); } return items.length > 1 ? { kind: "and", items } : items[0]; };
    const one = () => {
      const sign = signs[i++];
      if (sign === "(") { const inside = either(); if (signs[i++] !== ")") throw new Error("A bracket ) is missing."); return inside; }
      if (sign === "!") { const name = signs[i++]; if (!/^[A-Za-z]/.test(name || "")) throw new Error("After ! comes a name, such as !Stop."); return { kind: "contact", name, not: true }; }
      if (!/^[A-Za-z]/.test(sign || "")) throw new Error(sign ? `I didn't expect "${sign}" here. Use names, &, |, ! and brackets.` : "Something is missing at the end.");
      return { kind: "contact", name: sign, not: false };
    };
    const result = either();
    if (i < signs.length) throw new Error(`I didn't expect "${signs[i]}" here. Put & or | between two names.`);
    return result;
  };
  const namesIn = (part) => (part.items ? part.items.flatMap(namesIn) : [part.name]);

  const readProgram = (text, answers = []) => {
    const program = { title: "", inputs: [], rungs: [] };
    let gaps = 0;
    for (const row of text.split("\n").map((line) => line.trim()).filter((line) => line && !line.startsWith("#"))) {
      if (row.startsWith("title ")) { program.title = row.slice(6); continue; }
      const input = row.match(/^in (\w+) (push|toggle)( on)?(?: "([^"]*)")?$/);
      if (input) { program.inputs.push({ name: input[1], kind: input[2], rest: Boolean(input[3]), words: input[4] || input[1] }); continue; }
      const rung = row.match(/^rung (.+?) -> (?:(TON|TOF|CTU|SET|RST) )?(\w+)(?: ([\d.]+))?(?: reset (\w+))?$/);
      if (!rung) throw new Error(`I can't read "${row}"`);
      const isGap = rung[1] === "?";
      const condition = isGap ? answers[gaps++] || "" : rung[1];
      program.rungs.push({ gap: isGap, condition: condition.trim() ? readCondition(condition) : null, kind: rung[2] || "OUT", name: rung[3], preset: Number(rung[4]) || 0, reset: rung[5] || "" });
    }
    const known = new Set([...program.inputs.map((one) => one.name), ...program.rungs.map((one) => one.name)]);
    for (const { condition, reset } of program.rungs) {
      const wrong = [...(condition ? namesIn(condition) : []), reset].find((name) => name && !known.has(name));
      if (wrong) throw new Error(`There is nothing called "${wrong}". Names here: ${[...known].join(", ")}. Big and small letters count.`);
    }
    return program;
  };

  // ==================== RUNNING ====================
  const run = (program) => {
    const bits = {}, clocks = {}, counts = {}, before = {};
    program.inputs.forEach((one) => { bits[one.name] = one.rest; });
    program.rungs.forEach((one) => { bits[one.name] ??= false; });
    const isTrue = (part) => (part.kind === "and" ? part.items.every(isTrue) : part.kind === "or" ? part.items.some(isTrue) : Boolean(bits[part.name]) !== part.not);
    // One trip from the top rung to the bottom rung. seconds = the time since the last trip.
    const scan = (seconds) => program.rungs.forEach((rung, i) => {
      const { kind, name, preset, reset } = rung;
      const on = Boolean(rung.condition && isTrue(rung.condition));
      if (kind === "OUT") bits[name] = on;
      if (kind === "SET" && on) bits[name] = true;
      if (kind === "RST" && on) { bits[name] = false; if (name in counts) counts[name] = 0; }
      if (kind === "TON") { clocks[name] = on ? Math.min(preset, (clocks[name] || 0) + seconds) : 0; bits[name] = on && clocks[name] >= preset - 1e-6; }
      if (kind === "TOF") { clocks[name] = on ? 0 : Math.min(preset, (clocks[name] ?? preset) + seconds); bits[name] = on || clocks[name] < preset - 1e-6; }
      if (kind === "CTU") {
        if (on && !before[i]) counts[name] = (counts[name] || 0) + 1;
        if (reset && bits[reset]) counts[name] = 0;
        bits[name] = (counts[name] || 0) >= preset;
      }
      before[i] = on;
    });
    const wait = (seconds) => { for (let t = 0; t < seconds - 1e-9; t += 0.1) scan(0.1); };
    scan(0);
    return { bits, clocks, counts, isTrue, scan, wait, set(name, value) { bits[name] = value; } };
  };

  // Tries the tests of an exercise. A test is [name, steps, tip], a step is { set: { Start: 1 }, wait: 2, expect: { Motor: 1 } }
  MB.checkLadder = ({ ladder, tests }, answers) => {
    let program;
    try { program = readProgram(ladder, answers); } catch (problem) { return [{ name: "The ladder can be read", passed: false, message: problem.message }]; }
    if (program.rungs.some((rung) => !rung.condition)) return [{ name: "Every rung has a condition", passed: false, message: "Fill in every empty rung first." }];
    return tests.map(([name, steps, tip]) => {
      const machine = run(program);
      for (const { set = {}, wait = 0.2, expect = {} } of steps) {
        Object.entries(set).forEach(([input, value]) => machine.set(input, Boolean(value)));
        machine.wait(wait);
        const wrong = Object.entries(expect).find(([bit, value]) => Boolean(machine.bits[bit]) !== Boolean(value));
        if (wrong) return { name, passed: false, message: tip || `${wrong[0]} should be ${wrong[1] ? "on" : "off"} here.` };
      }
      return { name, passed: true, message: "" };
    });
  };

  // ==================== DRAWING ====================
  const WIDE = 92, HIGH = 58, OUT = 128;
  const sizeOf = (part) => {
    if (part.kind === "contact") return [WIDE, HIGH];
    const sizes = part.items.map(sizeOf);
    return part.kind === "and" ? [sizes.reduce((sum, [w]) => sum + w, 0), Math.max(...sizes.map(([, h]) => h))]
      : [Math.max(...sizes.map(([w]) => w)) + 24, sizes.reduce((sum, [, h]) => sum + h, 0)];
  };
  const wire = (d) => draw("path", { d, class: "ladder-wire" });
  // Draws one piece of a rung. Its wire enters on the left at (x, y) and leaves on the right, wide pixels further.
  const drawPart = (part, x, y, wide, lit) => {
    const [own] = sizeOf(part);
    if (part.kind === "contact") {
      const mid = x + wide / 2, on = lit?.(part);
      return [wire(`M${x},${y} H${mid - 9} M${mid + 9},${y} H${x + wide}`), draw("g", { class: on ? "ladder-contact is-on" : "ladder-contact" },
        draw("rect", { x: mid - 9, y: y - 14, width: 18, height: 28 }), draw("path", { d: `M${mid - 9},${y - 14} v28 M${mid + 9},${y - 14} v28${part.not ? ` M${mid - 13},${y + 13} L${mid + 13},${y - 13}` : ""}` })),
        draw("text", { x: mid, y: y - 20, class: "trade-text trade-small", "text-anchor": "middle" }, part.name)];
    }
    if (part.kind === "and") {
      let at = x;
      const nodes = part.items.map((item) => { const [w] = sizeOf(item); const node = drawPart(item, at, y, w, lit); at += w; return node; });
      return [nodes, wide > own && wire(`M${x + own},${y} H${x + wide}`)];
    }
    let down = y;
    const rows = part.items.map((item) => { const node = drawPart(item, x + 12, down, wide - 24, lit); const at = down; down += sizeOf(item)[1]; return { node, at }; });
    const last = rows[rows.length - 1].at;
    return [wire(`M${x},${y} h12 V${last} M${x + wide},${y} h-12 V${last}`), rows.map((row) => row.node)];
  };

  const drawLadder = (program, machine) => {
    const widest = Math.max(WIDE * 2, ...program.rungs.map((rung) => (rung.condition ? sizeOf(rung.condition)[0] : WIDE * 2)));
    const wide = widest + OUT + 60;
    let y = 46;
    const rows = program.rungs.map((rung, i) => {
      const lit = machine && ((contact) => Boolean(machine.bits[contact.name]) !== contact.not);
      const [w, h] = rung.condition ? sizeOf(rung.condition) : [WIDE * 2, HIGH];
      const at = y, end = 30 + widest, on = machine?.bits[rung.name];
      y += h + 14;
      const isBox = ["TON", "TOF", "CTU"].includes(rung.kind);
      const now = !machine ? "" : rung.kind === "CTU" ? `${machine.counts[rung.name] || 0} / ` : isBox ? `${(machine.clocks[rung.name] || 0).toFixed(1)} / ` : "";
      return [draw("text", { x: 14, y: at + 5, class: "trade-text trade-small", "text-anchor": "middle" }, i + 1),
        rung.condition ? drawPart(rung.condition, 30, at, w, lit) : [wire(`M30,${at} h20`), draw("rect", { x: 50, y: at - 16, width: WIDE * 2 - 40, height: 32, class: "ladder-gap" }), draw("text", { x: 30 + WIDE, y: at + 5, class: "trade-text", "text-anchor": "middle" }, "?"), wire(`M${30 + WIDE * 2 - 20},${at} h20`)],
        w < widest && wire(`M${30 + w},${at} H${end}`), wire(`M${end},${at} h18 M${end + OUT - 18},${at} h18`),
        draw("g", { class: on ? "ladder-coil is-on" : "ladder-coil" }, isBox
          ? [draw("rect", { x: end + 18, y: at - 19, width: OUT - 36, height: 38 }), draw("text", { x: end + OUT / 2, y: at - 4, class: "trade-text trade-small", "text-anchor": "middle" }, `${rung.kind} ${rung.name}`), draw("text", { x: end + OUT / 2, y: at + 13, class: "trade-text trade-small", "text-anchor": "middle" }, `${now}${rung.preset}${rung.kind === "CTU" ? "" : " s"}`)]
          : [draw("circle", { cx: end + OUT / 2, cy: at, r: 14 }), wire(`M${end + 18},${at} H${end + OUT / 2 - 14} M${end + OUT / 2 + 14},${at} H${end + OUT - 18}`), rung.kind !== "OUT" && draw("text", { x: end + OUT / 2, y: at + 5, class: "trade-text", "text-anchor": "middle" }, rung.kind === "SET" ? "S" : "R"), draw("text", { x: end + OUT / 2, y: at - 20, class: "trade-text trade-small", "text-anchor": "middle" }, rung.name)])];
    });
    const high = y - 14;
    const picture = draw("svg", { viewBox: `0 0 ${wide} ${high}`, width: wide, height: high, role: "img", "aria-label": `Ladder diagram with ${MB.plural(program.rungs.length, "rung")}` },
      draw("path", { d: `M30,14 V${high - 8} M${30 + widest + OUT},14 V${high - 8}`, class: "ladder-rail" }), rows);
    picture.style.minWidth = `${Math.round(wide * 0.8)}px`;
    return picture;
  };

  // A ladder that is only a picture:  ladder`...` in a text
  MB.ladderFigure = (text) => {
    const program = readProgram(text);
    return el("figure", { class: "diagram" }, el("div", { class: "diagram-scroll", tabindex: 0 }, drawLadder(program)), program.title && el("figcaption", null, program.title));
  };

  // ==================== THE CONTROLLER ON THE SCREEN ====================
  // answers = the conditions for the gaps. Gives back { node, setAnswers }
  MB.ladderLab = ({ ladder }, answers = []) => {
    const board = el("div", { class: "bench-board" }), inputs = el("div", { class: "row ladder-inputs" }), lamps = el("ul", { class: "ladder-lamps" }), note = el("p", { class: "hint", role: "status" });
    const node = el("div", { class: "bench ladder-lab" }, board, inputs, lamps, note);
    let program, machine, timer = null, drawn = "";
    const show = () => {
      const looks = JSON.stringify([machine.bits, machine.counts, Object.values(machine.clocks).map((one) => one.toFixed(1))]);
      if (looks === drawn) return;
      drawn = looks;
      MB.fill(board, drawLadder(program, machine));
      MB.fill(lamps, [...new Set(program.rungs.map((rung) => rung.name))].map((name) => el("li", { class: machine.bits[name] ? "is-on" : "" }, el("span", { class: "ladder-lamp" }), `${name}: ${machine.bits[name] ? "on" : "off"}`)));
    };
    const tick = () => {
      if (!node.isConnected) { clearInterval(timer); timer = null; return; }
      machine.scan(0.1);
      show();
    };
    const go = () => { timer ||= setInterval(tick, 100); };
    const load = (list) => {
      try { program = readProgram(ladder, list); note.textContent = "The controller is running. Use the inputs and watch the rungs."; } catch (problem) { note.textContent = problem.message; return; }
      machine = run(program);
      drawn = "";
      show();
      MB.fill(inputs, program.inputs.map((input) => {
        const button = MB.button({ label: input.words, icon: input.kind === "push" ? "circle-dot" : "zap", kind: "plain", small: true });
        const set = (value) => { machine.set(input.name, value); button.setAttribute("aria-pressed", String(value !== input.rest)); go(); };
        button.setAttribute("aria-pressed", "false");
        if (input.kind === "toggle") button.addEventListener("click", () => set(!machine.bits[input.name]));
        else {
          const press = () => set(!input.rest), release = () => set(input.rest);
          button.addEventListener("pointerdown", press);
          ["pointerup", "pointerleave", "pointercancel", "blur", "keyup"].forEach((name) => button.addEventListener(name, release));
          button.addEventListener("keydown", (event) => { if ([" ", "Enter"].includes(event.key)) { event.preventDefault(); press(); } });
        }
        return button;
      }));
      go();
    };
    load(answers);
    setTimeout(() => machine && go(), 50); // the page is on the screen by now
    return { node, setAnswers: load };
  };

  // The exercise: text boxes for the gaps, a ladder that follows what you type, and buttons for phones
  MB.ladderExercise = (exercise, { saved = [], onchange }) => {
    const gaps = exercise.rungs;
    const values = gaps.map((_, i) => saved[i] || "");
    const lab = MB.ladderLab(exercise, values);
    let last = 0;
    const boxes = gaps.map((label, i) => {
      const input = MB.input({ value: values[i], autocapitalize: "off", autocomplete: "off", spellcheck: "false", class: "ladder-box" });
      input.addEventListener("focus", () => { last = i; });
      input.addEventListener("input", () => { values[i] = input.value; onchange([...values]); lab.setAnswers(values); });
      return input;
    });
    const program = readProgram(exercise.ladder, []);
    const names = [...new Set([...program.inputs, ...program.rungs].map((one) => one.name))];
    const put = (sign) => { const box = boxes[last]; box.value = `${box.value} ${sign}`.trim().replace(/! /g, "!").replace(/\( /g, "(").replace(/ \)/g, ")"); box.dispatchEvent(new Event("input")); };
    return { answers: () => [...values],
      node: el("div", { class: "stack" }, lab.node, el("div", { class: "stack" }, boxes.map((input, i) => MB.field({ label: gaps[i], input }))),
        el("div", { class: "row ladder-keys", role: "group", "aria-label": "Put into the box" }, [...names, "&", "|", "!", "(", ")"].map((sign) => MB.button({ label: sign, kind: "plain", small: true, onclick: () => put(sign) })))) };
  };
  MB.ladder = { readProgram, run };
})();
