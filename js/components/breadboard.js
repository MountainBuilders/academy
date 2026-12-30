// breadboard.js = draws a breadboard from text, for the ```breadboard blocks in the electronics course.
//   title An LED on a breadboard
//   columns 20                 how long the board is (30 if you leave it out)
//   battery +1 -1 9V           goes to the red (+) and blue (-) line at the top. b+1 and b-1 are the lines at the bottom.
//   wire +3 j3 red             a hole is a row letter and a column number. The colors are names such as red, black, green.
//   resistor h3 h7 330        an upright one can have its words on the other side: resistor i5 f5 330 left
//   led f7 f8 red              the first hole is the long leg (plus)
// Also: capacitor, ecap (first = plus), ldr, thermistor, diode (first = plus), button e5 f7, chip e5 f8 "555",
// transistor c5 c6 c7 "2N2222", pot, buzzer, note j9 "words"
// Click a hole, and all holes that are connected to it light up.
window.MB = window.MB || {};

(() => {
  const { el, draw } = MB;
  const HOLE = 15; // pixels from hole to hole
  // Where each row is, counted in holes from the top
  const rows = { "+": 0, "-": 1, j: 3, i: 4, h: 5, g: 6, f: 7, e: 9, d: 10, c: 11, b: 12, a: 13, "b+": 15, "b-": 16 };
  const wireColors = { red: "#c8372d", black: "#22262b", blue: "#257de0", green: "#2e9e5b", yellow: "#e0b020", orange: "#f47230", white: "#c9ced3", purple: "#7a56c2" };
  const bands = ["#111111", "#7a4a21", "#c8372d", "#f47230", "#f0cc2e", "#2e9e5b", "#257de0", "#7a56c2", "#8a9096", "#ffffff"]; // black = 0, brown = 1 ... white = 9

  // 330 ohms -> orange, orange, brown: the first two numbers, then how many zeros
  const bandsFor = (ohms) => {
    const zeros = Math.floor(Math.log10(ohms) + 1e-9) - 1;
    const first = Math.round(ohms / 10 ** zeros);
    return [bands[Math.floor(first / 10)], bands[first % 10], zeros >= 0 ? bands[zeros] : "#d8b25a"];
  };
  MB.resistorBands = bandsFor;

  MB.breadboardFigure = (text) => {
    const parts = text.split("\n").map((line) => line.trim().match(/"[^"]*"|\S+/g)).filter((words) => words && !words[0].startsWith("#"));
    const find = (kind) => parts.find((words) => words[0] === kind);
    const columns = Number(find("columns")?.[1] || 30);
    const title = find("title")?.slice(1).join(" ") || "";
    const left = find("battery") ? 92 : 30;
    const [wide, high] = [left + columns * HOLE + 24, 17 * HOLE + 34];
    const place = (hole) => {
      const [, row, column] = hole.match(/^(b?[+-]|[a-j])(\d+)$/) || [];
      if (!row) throw new Error(`Breadboard: ${hole} isn't a hole.`);
      return [left + (Number(column) - 0.5) * HOLE, 16 + (rows[row] + 0.5) * HOLE];
    };
    const picture = draw("svg", { viewBox: `0 0 ${wide} ${high}`, width: wide * 1.25, height: high * 1.25, class: "breadboard", role: "img" });

    // ---------- the board and its holes ----------
    picture.append(draw("rect", { x: left - 16, y: 8, width: columns * HOLE + 32, height: high - 18, rx: 5, class: "board-body" }),
      draw("rect", { x: left - 16, y: 16 + 8 * HOLE + 3, width: columns * HOLE + 32, height: HOLE - 6, fill: "#e4e4e0" }));
    for (const row of ["+", "-", "b+", "b-"]) {
      const y = 16 + rows[row] * HOLE + (row.endsWith("+") ? -1 : HOLE + 1);
      picture.append(draw("path", { d: `M${left} ${y} H${left + columns * HOLE}`, class: row.endsWith("+") ? "rail-plus" : "rail-minus" }));
    }
    const holes = [];
    for (const [row, y] of Object.entries(rows)) {
      const rail = row.length > 1 || !/[a-j]/.test(row);
      const words = draw("text", { x: left - 9, y: 16 + y * HOLE + 11, "text-anchor": "middle" }, row.at(-1).replace("-", "−"));
      picture.append(words);
      for (let column = 1; column <= columns; column++) {
        const group = rail ? row : `${column}${"abcde".includes(row) ? "low" : "high"}`;
        const [x, middle] = place(`${row}${column}`);
        const hole = draw("rect", { x: x - 2.6, y: middle - 2.6, width: 5.2, height: 5.2, rx: 1, class: "hole" });
        holes.push({ group, hole });
        picture.append(hole, draw("rect", { x: x - HOLE / 2, y: middle - HOLE / 2, width: HOLE, height: HOLE, class: "hole-touch", "data-group": group }));
      }
    }
    for (let column = 1; column <= columns; column++) if (column === 1 || column % 5 === 0) picture.append(draw("text", { x: place(`a${column}`)[0], y: 16 + 14 * HOLE + 11, "text-anchor": "middle" }, String(column)));

    // ---------- the parts ----------
    const top = draw("g", { "pointer-events": "none" });
    const labels = draw("g", { "pointer-events": "none" }); // the words come last, so no wire covers them
    const name = (x, y, words) => words && labels.append(draw("text", { x, y, "text-anchor": "middle", class: "part-name" }, words.replace(/"/g, "")));
    const said = [];
    // A part with two legs, drawn lying down between its holes
    const between = (from, to, half, inside) => {
      const [[x1, y1], [x2, y2]] = [place(from), place(to)];
      const long = Math.hypot(x2 - x1, y2 - y1);
      top.append(draw("g", { transform: `translate(${(x1 + x2) / 2},${(y1 + y2) / 2}) rotate(${Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI})` },
        draw("path", { class: "leg", d: `M${-long / 2},0 H${long / 2}` }), inside));
      return [(x1 + x2) / 2, (y1 + y2) / 2, Math.abs(y2 - y1) > Math.abs(x2 - x1)];
    };
    const kinds = {
      wire: ([from, to, color = "green"]) => {
        const [[x1, y1], [x2, y2]] = [place(from), place(to)];
        // A slight curve, so wires that lie next to each other can be told apart
        const bend = Math.abs(x2 - x1) > Math.abs(y2 - y1) ? [0, -14] : [10, 0];
        const d = `M${x1},${y1} Q${(x1 + x2) / 2 + bend[0]},${(y1 + y2) / 2 + bend[1]} ${x2},${y2}`;
        top.append(draw("path", { class: "jumper-edge", d }), draw("path", { class: "jumper", d, stroke: wireColors[color] || color }));
        said.push(`${color} wire from ${from} to ${to}`);
      },
      resistor: ([from, to, value, side]) => {
        const [x, y, upright] = between(from, to, 15, [draw("rect", { x: -15, y: -5.5, width: 30, height: 11, rx: 5, fill: "#e6cfa3", stroke: "#8f7a4e" }),
          bandsFor(MB.circuit.read(value)).map((color, i) => draw("rect", { x: -9 + i * 6, y: -5.5, width: 3.2, height: 11, fill: color })), draw("rect", { x: 10, y: -5.5, width: 2.4, height: 11, fill: "#d8a93a" })]);
        name(upright ? x + (side === "left" ? -28 : 27) : x, upright ? y + (side === "left" ? -9 : 4) : y - 10, MB.circuit.amount(MB.circuit.read(value), "Ω"));
        said.push(`resistor ${value} from ${from} to ${to}`);
      },
      led: ([plus, minus, color = "red"]) => {
        const [[x1, y1], [x2, y2]] = [place(plus), place(minus)];
        const [x, y] = [(x1 + x2) / 2, Math.min(y1, y2) - 13];
        top.append(draw("path", { class: "leg", d: `M${x1},${y1} L${x + (x1 < x2 ? -4 : 4)},${y} M${x2},${y2} L${x + (x1 < x2 ? 4 : -4)},${y}` }), draw("circle", { cx: x, cy: y - 2, r: 10, class: `part-led led-${color}` }),
          draw("path", { d: `M${x + (x1 < x2 ? 9 : -9)},${y - 8} v12`, stroke: "#0b2a40", "stroke-width": 2.5 }), draw("text", { x: x1 + (x1 < x2 ? -8 : 8), y: y1 - 4, "text-anchor": "middle", class: "part-name" }, "+"));
        said.push(`${color} LED with its long leg in ${plus} and its short leg in ${minus}`);
      },
      ecap: ([plus, minus, value]) => {
        const [x, y] = between(plus, minus, 10, [draw("circle", { r: 11, fill: "#2b3b4b", stroke: "#0b2a40" }), draw("path", { d: "M5,-9.500 A11,11 0 0 1 5,9.5 Z", fill: "#c9d2da" })]);
        name(x, y - 15, `${MB.circuit.amount(MB.circuit.read(value), "F")}`); said.push(`capacitor ${value} with plus in ${plus} and minus in ${minus}`);
      },
      capacitor: ([from, to, value]) => {
        const [x, y] = between(from, to, 8, draw("rect", { x: -9, y: -5, width: 18, height: 10, rx: 5, fill: "#e0953a", stroke: "#8a5a1c" }));
        name(x, y - 10, MB.circuit.amount(MB.circuit.read(value), "F")); said.push(`capacitor ${value} from ${from} to ${to}`);
      },
      ldr: ([from, to]) => { const [x, y] = between(from, to, 9, [draw("circle", { r: 9.5, fill: "#f0d9a8", stroke: "#8f7a4e" }), draw("path", { d: "M-5,-5 H5 V-1.500 H-5 V2 H5 V5 H-5", fill: "none", stroke: "#a0522d", "stroke-width": 1.4 })]); name(x, y - 14, "LDR"); said.push(`light sensor from ${from} to ${to}`); },
      thermistor: ([from, to]) => { const [x, y] = between(from, to, 6, draw("circle", { r: 6.5, fill: "#24323f" })); name(x, y - 11, "NTC"); said.push(`temperature sensor from ${from} to ${to}`); },
      diode: ([plus, minus, words]) => { const [x, y] = between(plus, minus, 11, [draw("rect", { x: -11, y: -4.5, width: 22, height: 9, rx: 1.5, fill: "#24323f" }), draw("rect", { x: 5, y: -4.5, width: 3, height: 9, fill: "#d9dfe4" })]); name(x, y - 10, words); said.push(`diode from ${plus} to ${minus}, with the stripe at ${minus}`); },
      button: ([from, to, words]) => {
        const [[x1, y1], [x2, y2]] = [place(from), place(to)];
        top.append(draw("rect", { x: x1 - 6, y: Math.min(y1, y2) + 1, width: x2 - x1 + 12, height: Math.abs(y2 - y1) - 2, rx: 2, fill: "#cfd6dc", stroke: "#0b2a40" }), draw("circle", { cx: (x1 + x2) / 2, cy: (y1 + y2) / 2, r: 8, fill: "#24323f" }));
        name((x1 + x2) / 2, Math.min(y1, y2) - 5, words); said.push(`push button across the gap between column ${from.slice(1)} and column ${to.slice(1)}`);
      },
      chip: ([from, to, words]) => {
        const [[x1, y1], [x2, y2]] = [place(from), place(to)];
        for (let x = x1; x <= x2 + 1; x += HOLE) top.append(draw("path", { class: "leg", d: `M${x},${Math.min(y1, y2)} V${Math.max(y1, y2)}` }));
        top.append(draw("rect", { x: x1 - 6, y: Math.min(y1, y2) + 4, width: x2 - x1 + 12, height: Math.abs(y2 - y1) - 8, rx: 1.5, fill: "#24323f" }), draw("circle", { cx: x1 - 5, cy: (y1 + y2) / 2, r: 3, fill: "#f7f7f5" }),
          draw("text", { x: (x1 + x2) / 2 + 2, y: (y1 + y2) / 2 + 4, "text-anchor": "middle", style: "fill:#fff" }, (words || "").replace(/"/g, "")));
        said.push(`chip ${words || ""} across the gap from column ${from.slice(1)} to column ${to.slice(1)}`);
      },
      transistor: ([one, two, three, words]) => {
        const [[x1, y1], [x2], [x3, y3]] = [place(one), place(two), place(three)];
        const y = Math.min(y1, y3) - 12;
        top.append(draw("path", { class: "leg", d: `M${x1},${y1} L${x2 - 5},${y} M${x2},${y1} V${y} M${x3},${y3} L${x2 + 5},${y}` }), draw("path", { d: `M${x2 - 13},${y + 3} h26 v-6 a13,11 0 0 0 -26,0 Z`, fill: "#24323f" }));
        name(x2, y - 17, words); said.push(`transistor ${words || ""} in ${one}, ${two} and ${three}`);
      },
      pot: ([one, two, three, words]) => {
        const [[x1, y1], [x2], [x3]] = [place(one), place(two), place(three)];
        top.append(draw("path", { class: "leg", d: `M${x1},${y1} v-14 M${x2},${y1} v-14 M${x3},${y1} v-14` }), draw("circle", { cx: x2, cy: y1 - 22, r: 16, fill: "#3d86e8", stroke: "#0b2a40" }), draw("path", { d: `M${x2},${y1 - 22} l8,-9`, stroke: "#fff", "stroke-width": 3 }));
        name(x2, y1 - 42, words); said.push(`knob in ${one}, ${two} and ${three}`);
      },
      buzzer: ([plus, minus]) => { const [x, y] = between(plus, minus, 12, [draw("circle", { r: 15, fill: "#24323f" }), draw("circle", { r: 3, fill: "#f7f7f5" })]); name(x, y - 19, "Buzzer"); said.push(`buzzer with plus in ${plus} and minus in ${minus}`); },
      battery: ([plus, minus, words = ""]) => {
        const [[x1, y1], [x2, y2]] = [place(plus), place(minus)];
        top.append(draw("rect", { x: 6, y: 34, width: 44, height: 76, rx: 3, fill: "#24323f" }), draw("rect", { x: 6, y: 34, width: 44, height: 20, rx: 3, fill: "#d8b25a" }), draw("text", { x: 28, y: 86, "text-anchor": "middle", style: "fill:#fff;font-size:14px;font-weight:700" }, words),
          draw("path", { class: "jumper", d: `M18,34 Q18,12 ${x1},${y1}`, stroke: wireColors.red }), draw("path", { class: "jumper", d: `M40,34 Q46,26 ${x2},${y2}`, stroke: wireColors.black }));
        said.push(`battery ${words} with plus in ${plus} and minus in ${minus}`);
      },
      note: ([hole, words]) => { const [x, y] = place(hole); name(x, y + 4, words); }
    };
    parts.forEach(([kind, ...rest]) => kinds[kind]?.(rest));
    picture.append(top, labels);
    picture.setAttribute("aria-label", `${title || "Breadboard"}. ${said.join(", ")}`);
    picture.style.minWidth = `${Math.min(560, wide)}px`;

    // Click a hole: everything that is connected inside the board lights up
    const note = el("p", { class: "hint", role: "status" }, "Tap a hole, or choose one below, to see which holes are connected to it inside the board.");
    const light = (group) => {
      const lit = holes.filter((one) => one.group === group);
      holes.forEach((one) => one.hole.classList.toggle("hole-lit", one.group === group));
      note.textContent = /\d/.test(group) ? `Column ${parseInt(group, 10)}: these ${lit.length} holes are connected. The other side of the gap is not.` : `This whole ${group.endsWith("+") ? "plus" : "minus"} line is connected.`;
      choice.value = group;
    };
    // The same without a mouse: a list with every column and line
    const words = { "+": "Plus line at the top", "-": "Minus line at the top", "b+": "Plus line at the bottom", "b-": "Minus line at the bottom" };
    const groups = [...new Set(holes.map((one) => one.group))].sort((one, two) => (parseInt(one, 10) || 0) - (parseInt(two, 10) || 0));
    const choice = MB.input({ type: "select", value: "", onchange: () => { if (choice.value) light(choice.value); },
      options: [["", "Choose..."], ...groups.map((group) => [group, words[group] || `Column ${parseInt(group, 10)}, holes ${group.endsWith("low") ? "a to e" : "f to j"}`])] });
    picture.addEventListener("click", (event) => { const group = event.target.dataset?.group; if (group) light(group); });
    return el("figure", { class: "diagram" }, el("div", { class: "diagram-scroll", tabindex: 0 }, picture), note, MB.field({ label: "Show connected holes", input: choice }), title && el("figcaption", null, title));
  };
})();
