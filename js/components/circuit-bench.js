// circuit-bench.js = an electronics workbench on the screen: switches to click, sliders to move,
// LEDs that light up, a multimeter, and warnings when a part would burn.
// The numbers are really calculated, by js/services/circuit-solver.js.
//
//   MB.circuitBench({
//     circuit:  "battery 0,0 0,4 B1 9V ...",       the circuit as text
//     controls: [{ part: "R1", options: ["330", "1k"] }, MB.turn.light("LDR1")],
//     start:    { R1: "330", S1: "open" },         how it looks at the beginning
//     reads:    [["Through the LED", (c) => c.amps("D1"), "A"]],
//     meter:    true,                              a multimeter for the letters in the circuit
//     power:    "S1",                              the main switch. It must be open when you measure ohms.
//     faults:   { R2: "open" },                    broken parts to find: "open", "short", "missing" or another value
//     live:     true, scope: { point: "A", seconds: 8, max: 9 }     lets time pass, for circuits with capacitors
//   })
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;

  // Ready-made sliders. value = where the slider starts, make = turns the slider into what the part gets.
  MB.turn = {
    knob: (part, label = `Knob ${part}`) => ({ part, label, min: 0, max: 100, value: 50, show: (v) => `${v} %` }),
    volts: (part, label, min, max, step = 0.1) => ({ part, label, min, max, step, value: max, show: (v) => `${v} V` }),
    // A light sensor (LDR): about 200 kΩ in the dark, 10 kΩ in a room, 500 Ω in bright light
    light: (part, label = "Light") => ({ part, label, min: 0, max: 100, value: 60, show: (v) => (v < 20 ? "dark" : v < 45 ? "evening" : v < 75 ? "room light" : "bright"), make: (v) => 200000 * (500 / 200000) ** (v / 100) }),
    // A temperature sensor (NTC, 10 kΩ at 25 °C): the warmer, the fewer ohms
    heat: (part, label = "Temperature") => ({ part, label, min: 0, max: 60, value: 25, show: (v) => `${v} °C`, make: (v) => 10000 * Math.exp(3950 * (1 / (v + 273.15) - 1 / 298.15)) })
  };

  // Turns what the student chose into settings for the solver
  const settingsFor = ({ controls = [] }, chosen) => Object.fromEntries(Object.entries(chosen).map(([name, value]) => {
    const slider = controls.find((one) => one.part === name && one.make);
    return [name, slider ? slider.make(Number(value)) : value];
  }));
  const buildFor = (bench, chosen) => MB.circuit.build(bench.circuit, settingsFor(bench, chosen), bench.faults);
  const startOf = (bench) => ({ ...Object.fromEntries((bench.controls || []).map((one) => [one.part || one.pick, one.options ? (Array.isArray(one.options[0]) ? one.options[0][0] : one.options[0]) : one.value])), ...bench.start });

  // Tries all goals of an exercise. A goal is [what must be true, (c) => true or false, what to say if it isn't].
  MB.checkCircuit = ({ bench, goals }, chosen) => {
    const c = buildFor(bench, { ...startOf(bench), ...chosen });
    return goals.map(([name, isTrue, message]) => {
      const answer = isTrue(c);
      return { name, passed: answer === true, message: typeof answer === "string" ? answer : typeof message === "function" ? message(c) : message || "Not yet." };
    });
  };

  MB.circuitBench = (bench, { saved, onchange } = {}) => {
    const chosen = { ...startOf(bench), ...saved };
    const { controls = [], reads, meter, power, live, scope, quiet } = bench;
    const board = el("div", { class: "bench-board" });
    const warnings = el("ul", { class: "bench-warnings", role: "status" });
    const numbers = el("div");
    const probes = { red: "", black: "" };
    let mode = "volts";
    let c = buildFor(bench, chosen);

    // ---------- THE DRAWING AND THE NUMBERS ----------
    const drawBoard = () => {
      const picture = MB.drawCircuit(c.circuit, { live: true, probes: meter ? probes : {} });
      // On phones a wide board can be pushed sideways instead of becoming too small to read
      picture.style.minWidth = `max(min(100%, 300px), ${Math.round(picture.getAttribute("width") * 0.62)}px)`;
      MB.fill(board, picture);
      const found = quiet ? [] : c.dangers();
      const words = found.map(([, message]) => message).join("\n");
      if (warnings.dataset.words !== words) { // only when it changed, so screen readers don't repeat it
        warnings.dataset.words = words;
        MB.fill(warnings, found.map(([, message]) => el("li", null, icon("triangle-alert", 18), el("span", null, message))));
      }
      if (reads) MB.fill(numbers, MB.readings(reads.map(([name, value, unit]) => { const number = value(c); return [name, typeof number === "string" ? number : unit === "A" && number !== 0 && Math.abs(number) < 1e-6 ? "almost 0 A" : MB.circuit.amount(number, unit)]; })));
      drawMeter();
    };
    const change = (name, value) => {
      chosen[name] = value;
      const before = c;
      c = buildFor(bench, chosen);
      if (live) c.circuit.parts.forEach((part, i) => { part.charge = before.circuit.parts[i].charge; }); // capacitors remember their charge
      drawBoard();
      onchange?.({ ...chosen });
    };

    // ---------- SWITCHES ----------
    // Every switch and push button gets a real button, and can also be clicked in the drawing
    const switches = c.circuit.parts.filter((part) => (part.kind === "switch" || part.kind === "button") && part.name);
    const isClosed = (part) => (part.name in chosen ? chosen[part.name] === "closed" : part.closed);
    const switchButtons = switches.map((part) => {
      const words = () => (part.kind === "button" ? `${part.name}: ${isClosed(part) ? "pressed" : "not pressed"}` : `${part.name}: ${isClosed(part) ? "closed (on)" : "open (off)"}`);
      const flip = () => { change(part.name, isClosed(part) ? "open" : "closed"); update(); };
      const button = MB.button({ label: words(), kind: "plain", small: true, onclick: flip });
      const update = () => { button.querySelector("span").textContent = words(); button.setAttribute("aria-pressed", String(isClosed(part))); };
      update();
      return { name: part.name, flip, button };
    });
    // pointerdown instead of click: while time passes, the drawing is replaced many times a second
    board.addEventListener("pointerdown", (event) => {
      const touched = event.target.closest("[data-part]")?.dataset.part;
      switches.length && switchButtons.find((one) => one.name === touched)?.flip();
      const point = event.target.closest("[data-point]")?.dataset.point;
      if (meter && point) place(probes.red && !probes.black ? "black" : "red", point);
    });

    // ---------- THE MULTIMETER ----------
    const letters = Object.keys(c.circuit.lettered);
    const display = el("output", { class: "meter-display" });
    const meterNote = el("p", { class: "hint", role: "status" });
    const drawMeter = () => {
      if (!meter) return;
      const { red, black } = probes;
      let [text, note] = ["----", "Choose where the red and the black probe touch. You can also click the letters in the drawing: red first, then black."];
      if (red && black && mode === "volts") {
        text = MB.circuit.amount(c.volts(red, black), "V", true);
        note = c.volts(red, black) < -0.01 ? "A minus sign means that the red probe touches the lower voltage. That's allowed." : `Volts between ${red} and ${black}.`;
      } else if (red && black) {
        const isOn = power ? isClosed(switches.find((part) => part.name === power)) : c.circuit.parts.some((part) => part.kind === "battery" || part.kind === "rail");
        if (isOn) [text, note] = ["Err", power ? `The power is on. Open ${power} before you measure ohms, or the reading is wrong and the meter can be damaged.` : "This circuit has power. Ohms can only be measured without power."];
        else {
          const ohms = MB.circuit.ohmsBetween(c.circuit, red, black);
          [text, note] = ohms > 5e6 ? ["OL", "OL means \"over limit\": no connection between these places."] : [MB.circuit.amount(Math.max(ohms, 0.1), "Ω", true), ohms < 2 ? "Beep! Almost no resistance, so these places are connected." : `Ohms between ${red} and ${black}.`];
        }
      }
      display.textContent = text;
      if (meterNote.textContent !== note) meterNote.textContent = note;
    };
    const probeRow = (color) => {
      const buttons = letters.map((name) => el("button", { type: "button", class: "probe-button", onclick: () => place(color, name) }, name));
      return { color, buttons, node: el("div", { class: `probe-row probe-row-${color}`, role: "group", "aria-label": `${color} probe` }, el("span", null, icon("circle", 14), color === "red" ? "Red probe (+)" : "Black probe (COM)"), buttons) };
    };
    const rows = [probeRow("red"), probeRow("black")];
    const place = (color, name) => {
      if (color === "red" && probes.red && probes.black) probes.black = "";
      probes[color] = name;
      rows.forEach((row) => row.buttons.forEach((button) => button.setAttribute("aria-pressed", String(button.textContent === probes[row.color]))));
      drawBoard();
    };
    const modes = [["volts", "Volts (V)"], ["ohms", "Ohms (Ω)"]].map(([id, words]) => el("button", { type: "button", class: "meter-mode", "aria-pressed": String(id === mode), onclick: (event) => { mode = id; modes.forEach((one) => one.setAttribute("aria-pressed", String(one === event.currentTarget))); drawMeter(); } }, words));

    // ---------- KNOBS AND CHOICES ----------
    const fields = controls.map((one) => {
      const name = one.part || one.pick;
      if (!one.options) return MB.sliderField(one, chosen[name], (value) => change(name, value));
      const unit = { resistor: "Ω", capacitor: "F", ecap: "F" }[c.circuit.parts.find((part) => part.name === one.part)?.kind];
      const options = one.options.map((option) => (Array.isArray(option) ? option : [option, unit ? MB.circuit.amount(MB.circuit.read(option), unit) : option]));
      return MB.field({ label: one.label || name, input: MB.input({ type: "select", options, value: String(chosen[name]), onchange: (event) => change(name, event.currentTarget.value) }) });
    });

    // ---------- TIME ----------
    // Only for circuits with capacitors: calculates a small step many times a second, until the page is left
    const screen = el("div");
    if (live) {
      c.circuit.parts.forEach((part) => { part.charge = 0; });
      let last = 0, time = 0, drawn = 0, history = [];
      const tick = (now) => {
        if (last && !screen.isConnected) return;
        const passed = Math.min(0.05, (now - (last || now)) / 1000);
        last = now;
        for (let i = 0; i < 5; i++) MB.circuit.solve(c.circuit, Math.max(passed / 5, 1e-4));
        time += passed;
        if (scope) history.push([time, c.volts(scope.point)]);
        if (now - drawn > 60) {
          drawn = now;
          drawBoard();
          if (scope) {
            const from = Math.max(0, time - scope.seconds);
            history = history.filter(([at]) => at >= from - 0.1);
            MB.fill(screen, MB.lineChart({ x: { label: "Time", unit: "s", min: from, max: from + scope.seconds }, y: { label: `Voltage at ${scope.point}`, unit: "V", max: scope.max }, lines: [{ name: `Voltage at ${scope.point}`, points: history }], marks: scope.marks, high: 210, table: false, live: true }));
          }
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }

    drawBoard();
    return {
      settings: () => ({ ...chosen }),
      node: el("div", { class: "bench" }, board, warnings,
        (switchButtons.length > 0 || fields.length > 0) && el("div", { class: "bench-controls" }, switchButtons.length > 0 && el("div", { class: "row" }, switchButtons.map((one) => one.button)), fields),
        reads && numbers,
        meter && el("section", { class: "meter", "aria-label": "Multimeter" }, el("div", { class: "meter-top" }, el("h3", null, "Multimeter"), el("div", { class: "meter-modes" }, modes)), display, rows.map((row) => row.node), meterNote),
        live && scope && screen)
    };
  };
})();
