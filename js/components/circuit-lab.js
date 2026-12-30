// circuit-lab.js = the board of the Circuit Lab (#/lab): people place parts, draw wires and switch the power on.
// Nothing here is real. js/services/circuit-solver.js calculates what a real circuit would do,
// and js/components/circuit-drawing.js draws it.
//
//   const lab = MB.circuitLab({
//     text:     "battery 2,2 2,8 B1 9V ...",    the circuit it starts with, as text
//     onchange: (text) => save(text)            runs after every change
//   })
//   lab.node          put this on the page
//   lab.text()        the circuit as it is now
//   lab.load(text)    another circuit
//
// HOW IT WORKS INSIDE: "items" is the list of all parts. Every change makes new text from it,
// the solver reads that text, and the board is drawn again.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;
  const STEP = 34;                    // pixels between two dots, the same number as in circuit-drawing.js
  const [WIDE, HIGH] = [18, 11];      // the size of the board in dots
  const EDGE = 40;                    // white space around the dots, so names at the edge still fit
  const MOST = 60;                    // more parts than this would make slow phones too slow

  // ==================== THE SHELF ====================
  // letter = how new parts are called (R1, R2 ...). values = what people can choose.
  // points = where the ends are, seen from the dot that was clicked. Parts without "points" need two clicks: one for each end.
  const ohms = ["47", "100", "150", "220", "330", "470", "680", "1k", "2.2k", "4.7k", "10k", "22k", "47k", "100k", "220k", "470k", "1M"];
  const leds = ["red", "yellow", "green", "blue", "white"];
  const transistor = [[0, 0], [1, -1], [1, 1]]; // the control leg, then the two others
  const shelf = [
    { kind: "wire", name: "Wire", group: "Basics" },
    { kind: "battery", name: "Battery", letter: "B", group: "Basics", value: "9V", unit: "V", values: ["1.5V", "3V", "4.5V", "5V", "9V", "12V"], ends: ["plus", "minus"] },
    { kind: "resistor", name: "Resistor", letter: "R", group: "Basics", value: "470", unit: "Ω", values: ohms },
    { kind: "led", name: "LED", letter: "D", group: "Basics", colors: leds, ends: ["plus side", "minus side"] },
    { kind: "lamp", name: "Lamp", letter: "L", group: "Basics", value: "100", unit: "Ω", values: ["30", "100", "220"] },
    { kind: "switch", name: "Switch", letter: "S", group: "Basics" },
    { kind: "button", name: "Push button", letter: "S", group: "Basics" },
    { kind: "pot", name: "Knob", letter: "RV", group: "Sensors and knobs", value: "10k", unit: "Ω", values: ["1k", "10k", "100k"], points: [[0, 0], [0, 2], [1, 1]] },
    { kind: "ldr", name: "Light sensor", letter: "LDR", group: "Sensors and knobs", slider: "light" },
    { kind: "thermistor", name: "Heat sensor", letter: "TH", group: "Sensors and knobs", slider: "heat" },
    { kind: "capacitor", name: "Capacitor", letter: "C", group: "More parts", value: "100n", unit: "F", values: ["10n", "100n", "1u", "10u"] },
    { kind: "ecap", name: "Big capacitor", letter: "C", group: "More parts", value: "100u", unit: "F", values: ["10u", "47u", "100u", "220u", "470u", "1000u"], ends: ["plus", "minus"] },
    { kind: "diode", name: "Diode", letter: "D", group: "More parts", ends: ["plus side", "minus side"] },
    { kind: "zener", name: "Zener diode", letter: "Z", group: "More parts", value: "5.1V", unit: "V", values: ["3.3V", "5.1V", "6.2V"], ends: ["plus side", "minus side"] },
    { kind: "npn", name: "NPN transistor", letter: "Q", group: "More parts", points: transistor },
    { kind: "pnp", name: "PNP transistor", letter: "Q", group: "More parts", points: [[0, 0], [1, 1], [1, -1]] },
    { kind: "nmos", name: "MOSFET", letter: "Q", group: "More parts", points: transistor, flags: ["power"] },
    { kind: "motor", name: "Motor", letter: "M", group: "Outputs and meters", value: "100", unit: "Ω", values: ["30", "50", "100"] },
    { kind: "buzzer", name: "Buzzer", letter: "BZ", group: "Outputs and meters", value: "300", unit: "Ω", values: ["300"] },
    { kind: "fuse", name: "Fuse", letter: "F", group: "Outputs and meters", value: "100m", unit: "A", values: ["50m", "100m", "500m", "1"] },
    { kind: "ammeter", name: "Current meter", letter: "A", group: "Outputs and meters" },
    { kind: "voltmeter", name: "Voltmeter", letter: "V", group: "Outputs and meters" }
  ];
  const typeOf = (item) => shelf.find((one) => one.kind === item.kind);

  // ==================== TEXT AND BACK ====================
  const lineOf = ({ kind, points, name, text, flags, options }) => [kind, ...points.map((point) => point.join(",")), name, text, ...flags,
    ...Object.entries(options).map(([key, value]) => `${key}=${value}`)].filter((word) => word !== "" && word !== undefined).join(" ");
  const textOf = (items) => items.map(lineOf).join("\n");
  const inside = ([x, y]) => x >= 0 && y >= 0 && x < WIDE && y < HIGH;
  // Saved text can be old or damaged. Only parts that are on the shelf and fit on the board come back.
  const read = (text) => {
    try {
      return MB.circuit.parse(String(text || "")).parts
        .filter((part) => typeOf(part) && part.points.length >= 2 && part.points.every(inside)).slice(0, MOST)
        .map(({ kind, points, name, text: value, flags, options }) => ({ kind, points: points.map((point) => [...point]), name, text: value, flags: [...flags], options: { ...options } }));
    } catch { return []; }
  };
  MB.labText = (text) => textOf(read(text)); // also used to check saved circuits

  // ==================== THE BOARD ====================
  MB.circuitLab = ({ text = "", onchange } = {}) => {
    let items = read(text);
    let tool = "hand", first = null, chosen = null, powered = true;
    let cursor = [2, 2], usesKeys = false;
    const probes = { red: null, black: null };
    const past = []; // for Undo
    let c = null;    // the calculated circuit

    const board = el("div", { class: "bench-board lab-board", tabindex: 0, role: "application", "aria-label": "Circuit board. Move with the arrow keys, press Enter to place a part or to choose one, Delete to remove it, and Escape to stop." });
    const status = el("p", { class: "lab-status", role: "status" });
    const warnings = el("ul", { class: "bench-warnings", role: "status" });
    const detail = el("section", { class: "lab-part", "aria-label": "The chosen part" });
    const partList = el("ul", { class: "lab-list" });
    const display = el("output", { class: "meter-display" });
    const say = (words) => { if (status.textContent !== words) status.textContent = words; };

    // ---------- CALCULATING ----------
    const calculate = () => {
      const charges = Object.fromEntries((c?.circuit.parts || []).map((part) => [part.name, part.charge]));
      const batteries = items.filter((item) => item.kind === "battery").map((item) => item.name);
      const probeLines = Object.entries(probes).filter(([, place]) => place).map(([color, place]) => `point ${color === "red" ? "P" : "N"} ${place.join(",")}`);
      // Without power, a battery counts as taken out
      const off = powered ? [{}, {}] : [Object.fromEntries(batteries.map((name) => [name, 0])), Object.fromEntries(batteries.map((name) => [name, "missing"]))];
      c = MB.circuit.build([textOf(items), ...probeLines].join("\n"), ...off);
      c.circuit.parts.forEach((part) => { if (part.kind === "ecap" || part.kind === "capacitor") part.charge = charges[part.name] || 0; }); // capacitors remember their charge
      if (hasTime()) MB.circuit.solve(c.circuit, 1e-4);
    };
    const hasTime = () => items.some((item) => item.kind === "ecap" || item.kind === "capacitor");
    const nowOf = (item) => c.circuit.parts.find((part) => part.name === item.name && part.kind === item.kind)?.now;

    // ---------- DRAWING ----------
    const nameOf = (item) => [typeOf(item).name, item.name].filter(Boolean).join(" ");
    const amount = MB.circuit.amount;
    const small = (number, unit) => (Math.abs(number) < 1e-6 ? `0 ${unit}` : amount(number, unit));
    // What a part does now, in words
    const doing = (item) => {
      const now = nowOf(item);
      if (!now) return "";
      const extra = item.kind === "led" ? (now.amps > 0.03 ? "far too much current" : now.amps > 0.0005 ? "shines" : "dark")
        : item.kind === "motor" ? (now.amps > 0.02 ? "turns" : "stands still")
        : item.kind === "buzzer" ? (now.amps > 0.005 ? "sounds" : "silent")
        : item.kind === "lamp" ? (now.watts > 0.03 ? "shines" : "dark") : "";
      return [`${small(Math.abs(now.volts), "V")}, ${small(Math.abs(now.amps), "A")}`, extra].filter(Boolean).join(", ");
    };

    const drawBoard = () => {
      const picture = MB.drawCircuit(c.circuit, { live: true, probes: { red: "P", black: "N" } });
      const [wide, high] = [(WIDE - 1) * STEP + EDGE * 2, (HIGH - 1) * STEP + EDGE * 2];
      picture.setAttribute("viewBox", `${-EDGE} ${-EDGE} ${wide} ${high}`);
      picture.setAttribute("width", wide);
      picture.setAttribute("height", high);
      picture.setAttribute("aria-hidden", "true"); // the list below the board says the same in words
      const dots = MB.draw("g", { class: "lab-dots" });
      for (let x = 0; x < WIDE; x++) for (let y = 0; y < HIGH; y++) dots.append(MB.draw("circle", { cx: x * STEP, cy: y * STEP, r: 1.8 }));
      picture.prepend(dots);
      const mark = ([x, y], kind, r = 8) => picture.append(MB.draw("circle", { cx: x * STEP, cy: y * STEP, r, class: `lab-mark lab-mark-${kind}` }));
      if (chosen) chosen.points.forEach((point) => mark(point, "chosen", 7));
      if (first) mark(first, "first");
      if (usesKeys && document.activeElement === board) mark(cursor, "cursor", 11);
      MB.fill(board, picture);
      const found = powered ? c.dangers() : [];
      const words = found.map(([, message]) => message).join("\n");
      if (warnings.dataset.words !== words) { // only when it changed, so screen readers don't repeat it
        warnings.dataset.words = words;
        MB.fill(warnings, found.map(([, message]) => el("li", null, icon("triangle-alert", 18), el("span", null, message))));
      }
      drawMeter();
      const line = detail.querySelector(".lab-now");
      if (line && chosen) line.textContent = doing(chosen);
    };

    const drawMeter = () => {
      const { red, black } = probes;
      if (!red || !black) { display.textContent = "----"; return; }
      if (powered) { display.textContent = amount(c.volts("P", "N"), "V", true); return; }
      const measured = MB.circuit.ohmsBetween(c.circuit, "P", "N");
      display.textContent = measured > 5e6 ? "OL (not connected)" : amount(Math.max(measured, 0.1), "Ω", true);
    };

    const drawList = () => MB.fill(partList, items.length ? items.map((item) => el("li", null, el("button", {
      type: "button", class: "lab-item", "aria-pressed": String(item === chosen), onclick: () => { chosen = item; setTool("hand"); drawAll(); }
    }, el("strong", null, nameOf(item)), el("span", null, item.kind === "wire" ? `from ${placeWords(item.points[0])} to ${placeWords(item.points.at(-1))}` : [valueWords(item), doing(item)].filter(Boolean).join(", "))))) : el("li", { class: "hint" }, "The board is empty."));

    // ---------- THE CHOSEN PART ----------
    const valueWords = (item) => {
      const type = typeOf(item);
      return type.colors ? item.flags.find((flag) => type.colors.includes(flag)) || "red" : type.unit ? amount(MB.circuit.read(item.text), type.unit) : item.kind === "switch" ? (item.flags.includes("closed") ? "closed" : "open") : item.kind === "button" ? (item.flags.includes("pressed") ? "pressed" : "not pressed") : "";
    };
    const flip = (item) => {
      const on = item.kind === "switch" ? "closed" : "pressed";
      const isOn = item.flags.includes(on);
      item.flags = item.flags.filter((flag) => !["open", "closed", "pressed"].includes(flag));
      item.flags.push(isOn ? "open" : on);
    };
    const drawDetail = () => {
      if (!chosen) return MB.fill(detail, el("p", { class: "hint" }, "Choose a part on the board to change its value, turn it around or delete it."));
      const item = chosen, type = typeOf(item);
      const set = (edit) => { remember(); edit(); update({ keep: true }); };
      let field = null;
      if (type.colors) field = MB.field({ label: "Color", input: MB.input({ type: "select", options: type.colors.map((color) => [color, color]), value: valueWords(item), onchange: (event) => { const color = event.currentTarget.value; set(() => { item.flags = [...item.flags.filter((flag) => !type.colors.includes(flag)), color]; }); } }) });
      else if (type.values?.length > 1) {
        const values = type.values.includes(item.text) ? type.values : [item.text, ...type.values];
        field = MB.field({ label: "Value", input: MB.input({ type: "select", options: values.map((value) => [value, amount(MB.circuit.read(value), type.unit)]), value: item.text, onchange: (event) => { const { value } = event.currentTarget; set(() => { item.text = value; }); } }) });
      }
      let slider = null;
      if (item.kind === "pot") slider = MB.sliderField(MB.turn.knob(item.name, "Turn the knob"), Number(item.options.at || 50), (value) => { item.options.at = Math.max(1, value); update({ keep: true }); });
      if (type.slider) {
        const ready = MB.turn[type.slider](item.name);
        slider = MB.sliderField(ready, Number(item.options[type.slider] ?? ready.value), (value) => { item.options[type.slider] = value; item.text = String(Math.round(ready.make(value))); update({ keep: true }); });
      }
      const canFlip = item.kind === "switch" || item.kind === "button";
      const flipLabel = () => (item.kind === "switch" ? (item.flags.includes("closed") ? "Open the switch" : "Close the switch") : item.flags.includes("pressed") ? "Let go of the button" : "Press the button");
      const flipper = canFlip && MB.button({ label: flipLabel(), small: true, onclick: () => { set(() => flip(item)); flipper.querySelector("span").textContent = flipLabel(); } });
      MB.fill(detail, el("h3", null, nameOf(item)), item.kind !== "wire" && el("p", { class: "lab-now" }, doing(item)), field, slider,
        el("div", { class: "row" }, flipper, item.kind !== "wire" && MB.button({ label: "Turn around", icon: "rotate-ccw", kind: "plain", small: true, onclick: () => turn(item) }),
          MB.button({ label: "Delete", icon: "trash-2", kind: "plain", small: true, onclick: () => remove(item) })));
    };

    const drawAll = () => { drawBoard(); drawList(); drawDetail(); undo.disabled = !past.length; };
    // keep = the box with the chosen part stays as it is, so a slider isn't replaced while somebody moves it
    const update = ({ keep = false } = {}) => {
      calculate();
      drawBoard(); drawList();
      if (!keep) drawDetail();
      undo.disabled = !past.length;
      onchange?.(textOf(items));
    };
    const remember = () => { past.push(textOf(items)); if (past.length > 50) past.shift(); };

    // ---------- CHANGING THE BOARD ----------
    const placeWords = ([x, y]) => `column ${x + 1}, row ${y + 1}`;
    const freeName = (letter) => { let n = 1; while (items.some((item) => item.name === `${letter}${n}`)) n++; return `${letter}${n}`; };
    const samePlace = (a, b) => a[0] === b[0] && a[1] === b[1];
    const add = (type, points) => {
      if (items.length >= MOST) return say(`The board is full: ${MOST} parts are the most.`);
      if (!points.every(inside)) return say("That doesn't fit here. Choose a dot further away from the edge.");
      if (type.kind !== "wire" && items.some((item) => item.kind !== "wire" && item.points.length === points.length && points.every((point) => item.points.some((other) => samePlace(point, other))))) return say("There's already a part in this place.");
      remember();
      const item = { kind: type.kind, points, name: type.letter ? freeName(type.letter) : "", text: type.value || "", flags: [...(type.flags || [])], options: {} };
      if (type.colors) item.flags.push(type.colors[0]);
      if (type.kind === "switch" || type.kind === "button") item.flags.push("open");
      if (type.slider) { const ready = MB.turn[type.slider](item.name); item.text = String(Math.round(ready.make(ready.value))); item.options[type.slider] = ready.value; }
      items.push(item);
      if (type.kind !== "wire") { chosen = item; setTool("hand", true); }
      update();
      return say(type.kind === "wire" ? "Wire placed. Draw the next one, or choose another tool." : `${nameOf(item)} placed. Its values are below the board.`);
    };
    const remove = (item) => {
      remember();
      items = items.filter((one) => one !== item);
      if (chosen === item) chosen = null;
      update();
      say(`${nameOf(item)} deleted. Undo brings it back.`);
    };
    // A part with two ends swaps them. A part with three legs turns by a quarter around its first leg.
    const turn = (item) => {
      const [[x, y], ...others] = item.points;
      const points = others.length === 1 ? [others[0], [x, y]] : [[x, y], ...others.map(([a, b]) => [x - (b - y), y + (a - x)])];
      if (!points.every(inside)) return say("There's no space to turn it here.");
      remember();
      item.points = points;
      update();
      return say(`${nameOf(item)} turned around.`);
    };

    // Which part is at this place? Real parts come before wires, because wires are easy to hit by accident.
    const itemAt = ([x, y], reach = 0.55) => {
      const far = (item) => Math.min(...item.points.slice(1).map((end, i) => {
        const start = item.points[item.points.length === 3 && item.kind !== "wire" ? 0 : i];
        const [dx, dy] = [end[0] - start[0], end[1] - start[1]];
        const along = Math.min(1, Math.max(0, ((x - start[0]) * dx + (y - start[1]) * dy) / (dx * dx + dy * dy || 1)));
        return Math.hypot(x - start[0] - along * dx, y - start[1] - along * dy);
      }));
      return items.map((item) => ({ item, distance: far(item) + (item.kind === "wire" ? 0.2 : 0) })).filter(({ distance }) => distance < reach).sort((a, b) => a.distance - b.distance)[0]?.item || null;
    };

    // One click (or Enter) at a place. exact = where the finger is, spot = the nearest dot
    const act = (exact, spot) => {
      if (tool === "hand" || tool === "delete") {
        const item = itemAt(exact);
        if (!item) { chosen = null; drawAll(); return say("Nothing is here."); }
        if (tool === "delete") return remove(item);
        chosen = item;
        if (item.kind === "switch" || item.kind === "button") { remember(); flip(item); update(); return say(`${nameOf(item)} is ${valueWords(item)}.`); }
        drawAll();
        return say(`${nameOf(item)} chosen.`);
      }
      if (tool === "red" || tool === "black") {
        probes[tool] = spot;
        calculate();
        const done = probes.red && probes.black;
        if (tool === "red" && !probes.black) setTool("black");
        drawAll();
        return say(done ? `The meter shows ${display.textContent}.` : "Now choose where the black probe touches.");
      }
      const type = shelf.find((one) => one.kind === tool);
      if (type.points) return add(type, type.points.map(([x, y]) => [spot[0] + x, spot[1] + y]));
      if (!first) { first = spot; drawBoard(); return say(`Start at ${placeWords(spot)}. Now choose the other end${type.ends ? ` (${type.ends[1]})` : ""}.`); }
      if (samePlace(first, spot)) { first = null; drawBoard(); return say(startWords()); }
      const start = first;
      first = null;
      // A wire that isn't straight gets a corner
      const corner = type.kind === "wire" && start[0] !== spot[0] && start[1] !== spot[1];
      return add(type, corner ? [start, [spot[0], start[1]], spot] : [start, spot]);
    };

    // ---------- MOUSE, FINGER AND KEYS ----------
    const placeOf = (event) => {
      const box = board.querySelector("svg").getBoundingClientRect();
      const scale = ((WIDE - 1) * STEP + EDGE * 2) / box.width;
      return [((event.clientX - box.left) * scale - EDGE) / STEP, ((event.clientY - box.top) * scale - EDGE) / STEP];
    };
    const nearest = ([x, y]) => [Math.min(WIDE - 1, Math.max(0, Math.round(x))), Math.min(HIGH - 1, Math.max(0, Math.round(y)))];
    let pressedAt = null;
    board.addEventListener("pointerdown", (event) => {
      if (event.button > 0 || !event.target.closest("svg")) return;
      pressedAt = { exact: placeOf(event), first };
      usesKeys = false;
    });
    board.addEventListener("pointerup", (event) => {
      if (!pressedAt) return;
      const [from, to] = [nearest(pressedAt.exact), nearest(placeOf(event))];
      const { exact } = pressedAt;
      pressedAt = null;
      cursor = to;
      const type = shelf.find((one) => one.kind === tool);
      // Pulling from one dot to another places a part in one go. Two single clicks work too.
      if (type && !type.points && !first && !samePlace(from, to)) { act(exact, from); act(placeOf(event), to); }
      else act(placeOf(event), to);
    });
    board.addEventListener("pointercancel", () => { pressedAt = null; }); // the finger pushed the board sideways
    board.addEventListener("keydown", (event) => {
      const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
      if (step) {
        cursor = nearest([cursor[0] + step[0], cursor[1] + step[1]]);
        const here = itemAt(cursor, 0.3);
        say(`${placeWords(cursor)}${here ? `: ${nameOf(here)}` : ""}`);
      } else if (event.key === "Enter" || event.key === " ") act(cursor, cursor);
      else if ((event.key === "Delete" || event.key === "Backspace") && (chosen || itemAt(cursor))) remove(chosen || itemAt(cursor));
      else if (event.key === "Escape" && (first || tool !== "hand")) { first = null; setTool("hand"); }
      else if (event.key.toLowerCase() === "z" && (event.ctrlKey || event.metaKey)) undo.click();
      else return;
      event.preventDefault();
      usesKeys = true;
      drawBoard();
    });
    board.addEventListener("focus", () => { if (board.matches(":focus-visible")) { usesKeys = true; drawBoard(); } });
    board.addEventListener("blur", () => { if (usesKeys) drawBoard(); });

    // ---------- THE TOOLS ----------
    const startWords = () => {
      if (tool === "hand") return "Click a part to choose it. Click a switch to flip it.";
      if (tool === "delete") return "Click what you want to delete.";
      if (tool === "red" || tool === "black") return `Choose a dot for the ${tool} probe.`;
      const type = shelf.find((one) => one.kind === tool);
      return type.points ? `${type.name}: choose a dot for its first leg.` : `${type.name}: choose a dot for one end${type.ends ? ` (${type.ends[0]})` : ""}, then a dot for the other end.`;
    };
    const toolButtons = [];
    const toolButton = (id, label, picture) => {
      const button = el("button", { type: "button", class: "lab-tool", "aria-pressed": String(id === tool), onclick: () => setTool(id) }, picture, el("span", null, label));
      toolButtons.push([id, button]);
      return button;
    };
    const setTool = (id, quiet) => {
      tool = id; first = null;
      toolButtons.forEach(([one, button]) => button.setAttribute("aria-pressed", String(one === id)));
      board.dataset.tool = id === "hand" ? "hand" : "place";
      if (!quiet) { say(startWords()); if (c) drawBoard(); }
    };
    // The small picture of a part on its button
    const symbolOf = (type) => {
      const points = type.points ? type.points.map(([x, y]) => [x, y + 1]) : [[0, 0], [2, 0]];
      const picture = MB.drawCircuit(MB.circuit.parse(lineOf({ kind: type.kind, points, name: "", text: type.unit ? type.value : "", flags: type.colors ? ["red"] : [...(type.flags || [])], options: { show: "\u00a0" } })));
      picture.setAttribute("aria-hidden", "true");
      return picture;
    };
    const groups = [...new Set(shelf.map((type) => type.group))];
    const shelfNode = groups.map((group) => {
      const buttons = el("div", { class: "lab-tools" }, shelf.filter((type) => type.group === group).map((type) => toolButton(type.kind, type.name, symbolOf(type))));
      return group === "Basics" ? el("div", { role: "group", "aria-label": group }, buttons) : el("details", null, el("summary", null, group), buttons);
    });

    const undo = MB.button({ label: "Undo", icon: "history", kind: "plain", small: true, onclick: () => { if (!past.length) return; items = read(past.pop()); chosen = null; first = null; update(); say("The last change is undone."); } });
    const clear = MB.button({ label: "Clear the board", icon: "trash-2", kind: "plain", small: true, onclick: () => { if (!items.length) return; remember(); items = []; chosen = null; probes.red = probes.black = null; update(); say("The board is empty. Undo brings everything back."); } });
    const power = MB.button({ label: "Power: on", icon: "zap", small: true, "aria-pressed": "true", onclick: () => {
      powered = !powered;
      power.querySelector("span").textContent = `Power: ${powered ? "on" : "off"}`;
      power.setAttribute("aria-pressed", String(powered));
      calculate(); drawAll();
      say(powered ? "The power is on. The meter shows volts." : "The power is off. The meter shows ohms.");
    } });

    // ---------- TIME ----------
    // Capacitors need time to fill. While one is on the board, a small step is calculated many times a second.
    let last = 0, drawn = 0, seen = false;
    const tick = (now) => {
      if (board.isConnected) seen = true;
      else if (seen) return; // the page was left
      const passed = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      if (hasTime() && passed > 0) {
        for (let i = 0; i < 4; i++) MB.circuit.solve(c.circuit, passed / 4);
        if (now - drawn > 70 && !pressedAt) { drawn = now; drawBoard(); }
      }
      requestAnimationFrame(tick);
    };

    calculate();
    setTool("hand", true);
    say(items.length ? startWords() : "Choose a part, then click two dots on the board.");
    drawAll();
    requestAnimationFrame(tick);

    return {
      text: () => textOf(items),
      load(next) { remember(); items = read(next); chosen = null; first = null; probes.red = probes.black = null; setTool("hand"); update(); },
      node: el("div", { class: "bench lab" },
        el("div", { class: "lab-shelf" },
          el("div", { class: "lab-tools lab-tools-hand", role: "group", "aria-label": "Tools" }, toolButton("hand", "Choose", icon("target", 22)), toolButton("delete", "Delete", icon("trash-2", 22))),
          shelfNode),
        el("div", { class: "row row-spread" }, status, el("div", { class: "row" }, power, undo, clear)),
        board, warnings,
        el("div", { class: "lab-below" }, detail,
          el("section", { class: "meter", "aria-label": "Multimeter" }, el("h3", null, "Multimeter"), display,
            el("div", { class: "row" }, toolButton("red", "Red probe", icon("circle", 14)), toolButton("black", "Black probe", icon("circle", 14))),
            el("p", { class: "hint" }, "Power on: volts between the probes. Power off: ohms."))),
        el("details", { class: "lab-everything" }, el("summary", null, "Everything on the board, in words"), partList))
    };
  };
})();
