// circuit-drawing.js = draws circuit diagrams from text, such as the ```circuit blocks in the electronics course.
// How the text works is explained at the top of js/services/circuit-solver.js.
// The same drawing is used by the interactive bench (js/components/circuit-bench.js), where LEDs really light up.
window.MB = window.MB || {};

(() => {
  const { el } = MB;
  const STEP = 34; // pixels between two places of the grid

  // Like MB.el, but for drawings. Browsers want a special name for those.
  const draw = (tag, settings, ...children) => {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [name, value] of Object.entries(settings || {})) if (value !== null && value !== undefined && value !== false) node.setAttribute(name, value);
    return MB.add(node, ...children);
  };
  MB.draw = draw;
  const line = (d, more) => draw("path", { d, class: "part-line", ...more });
  const letter = (words, x, y, more) => draw("text", { x, y, ...more }, words);

  // ---------- THE SYMBOLS ----------
  // Each one is drawn lying down, with its middle at 0,0. The first end is on the left.
  // half = how far the symbol reaches to each side, so the wires know where to stop
  const zigzag = "M-17,0 L-14,-7 L-8.5,7 L-2.8,-7 L2.8,7 L8.5,-7 L14,7 L17,0";
  const rays = (away) => [[2, -11], [9, -8]].map(([x, y]) => line(away ? `M${x},${y} l7,-8 m-5.5,1.5 l5.5,-1.5 l-1,5.5` : `M${x - 14},${y - 9} l7,8 m0.8,-5.6 l-0.8,5.6 l-5.4,-1.2`, { class: "part-line part-thin" }));
  const round = (words, size = 14) => [draw("circle", { r: size, class: "part-body" }), { upright: words }];
  const symbols = {
    resistor: () => ({ half: 17, inside: [line(zigzag)] }),
    ldr: () => ({ half: 17, tall: 28, inside: [draw("circle", { r: 21, class: "part-body" }), line(zigzag), draw("g", { transform: "translate(-9,-9)" }, rays(false))] }),
    thermistor: () => ({ half: 17, tall: 15, inside: [line(zigzag), line("M-18,14 h7 L12,-14", { class: "part-line part-thin" })] }),
    capacitor: () => ({ half: 4, tall: 13, inside: [line("M-4,-13 V13 M4,-13 V13")] }),
    ecap: () => ({ half: 4, tall: 15, inside: [line("M-4,-13 V13 M7,-13 Q0,0 7,13"), line("M-14,-9 h7 M-10.5,-12.5 v7", { class: "part-line part-thin" })] }),
    battery: () => ({ half: 8, tall: 15, inside: [line("M-8,-14 V14 M-3,-7 V7 M3,-14 V14 M8,-7 V7"), line("M-19,-10 h7 M-15.5,-13.5 v7", { class: "part-line part-thin" })] }),
    inductor: () => ({ half: 18, tall: 9, inside: [line("M-18,0 a4.5,5.5 0 0 1 9,0 a4.5,5.5 0 0 1 9,0 a4.5,5.5 0 0 1 9,0 a4.5,5.5 0 0 1 9,0")] }),
    diode: (part) => ({ half: 9, tall: 10, inside: [draw("path", { d: "M-8,-9 V9 L8,0 Z", class: "part-solid" }), line(part.flags.includes("schottky") ? "M12,-6 V-9 H8 V9 H4 V6" : "M8,-9 V9")] }),
    zener: () => ({ half: 9, tall: 10, inside: [draw("path", { d: "M-8,-9 V9 L8,0 Z", class: "part-solid" }), line("M12,-12 L8,-8 V8 L4,12")] }),
    led: (part) => ({ half: 9, tall: 20, inside: [draw("path", { d: "M-8,-9 V9 L8,0 Z", class: `part-led led-${MB.circuit.ledColor(part)}` }), line("M8,-9 V9"), rays(true)] }),
    switch: (part) => ({ half: 14, tall: 12, inside: [line(part.closed ? "M-12,0 L12,-2" : "M-12,0 L10,-13", { class: "part-line part-arm" }), draw("circle", { cx: -12, r: 2.6, class: "part-dot" }), draw("circle", { cx: 12, r: 2.6, class: "part-dot" })] }),
    button: (part) => ({ half: 14, tall: 16, inside: [line(part.closed ? "M-14,-3 H14 M0,-3 V-10 M-5,-10 H5" : "M-14,-9 H14 M0,-9 V-16 M-5,-16 H5", { class: "part-line part-arm" }), draw("circle", { cx: -12, r: 2.6, class: "part-dot" }), draw("circle", { cx: 12, r: 2.6, class: "part-dot" })] }),
    lamp: () => ({ half: 13, tall: 14, inside: [draw("circle", { r: 13, class: "part-body" }), line("M-9,-9 L9,9 M-9,9 L9,-9")] }),
    fuse: () => ({ half: 15, tall: 6, inside: [draw("rect", { x: -15, y: -5.5, width: 30, height: 11, rx: 1, class: "part-body" }), line("M-15,0 H15", { class: "part-line part-thin" })] }),
    motor: () => ({ half: 14, tall: 14, inside: round("M") }),
    buzzer: () => ({ half: 14, tall: 14, inside: round("BZ") }),
    ammeter: () => ({ half: 14, tall: 14, inside: round("A") }),
    voltmeter: () => ({ half: 14, tall: 14, inside: round("V") }),
    signal: () => ({ half: 14, tall: 14, inside: [draw("circle", { r: 14, class: "part-body" }), line("M-8,0 q4,-11 8,0 t8,0", { class: "part-line part-thin" })] })
  };
  const units = { resistor: "Ω", ldr: "Ω", thermistor: "Ω", pot: "Ω", capacitor: "F", ecap: "F", battery: "V", inductor: "H", zener: "V", fuse: "A" };
  // For people who can't see the drawing
  const spoken = { resistor: "resistor", ldr: "light sensor", thermistor: "temperature sensor", capacitor: "capacitor", ecap: "capacitor with a plus side", battery: "battery", inductor: "coil", diode: "diode", zener: "Zener diode", led: "LED", switch: "switch", button: "push button", lamp: "lamp", fuse: "fuse", motor: "motor", buzzer: "buzzer", ammeter: "current meter", voltmeter: "voltmeter", pot: "knob (potentiometer)", npn: "NPN transistor", pnp: "PNP transistor", nmos: "N-channel MOSFET", pmos: "P-channel MOSFET", opamp: "amplifier", signal: "signal source" };

  const valueOf = (part) => {
    if (part.options.show) return part.options.show;
    if (part.kind === "led" || !units[part.kind] || !part.text) return "";
    return MB.circuit.amount(part.value, units[part.kind]);
  };
  const colors = { copper: "#c98a4b", board: "#2f6b4f", solder: "#aeb6bd", metal: "#7d8a94", mask: "#4d8f70", gold: "#d8b25a", sky: "#dcebf5", paper: "#f4f6f8", red: "#f3d6d2", white: "#ffffff" };

  // ---------- THE DRAWING ----------
  // live   = show what the parts do now: glowing LEDs, and a red ring around parts that get too much
  // probes = { red: "A", black: "B" }, the letters the multimeter touches
  const drawCircuit = (circuit, { live = false, probes = {} } = {}) => {
    const under = draw("g"), lines = draw("g"), labels = draw("g");
    // The edges of the drawing, so the picture is exactly as big as needed
    const edge = { left: Infinity, right: -Infinity, top: Infinity, bottom: -Infinity };
    const cover = (x, y, wide = 0, high = 0) => {
      edge.left = Math.min(edge.left, x - wide); edge.right = Math.max(edge.right, x + wide);
      edge.top = Math.min(edge.top, y - high); edge.bottom = Math.max(edge.bottom, y + high);
    };
    const at = ([x, y]) => [x * STEP, y * STEP];
    const path = (points) => `M${points.map((point) => at(point).join(",")).join(" L")}`;
    // Words next to a part. side: "middle" = centered above or below, "start" = to the right, "end" = to the left
    const write = (x, y, words, side = "middle", kind = "part-name") => {
      if (!words) return;
      const wide = words.length * (kind === "part-small" ? 6.3 : 7.4);
      labels.append(letter(words, x, y, { "text-anchor": side, class: kind }));
      cover(side === "middle" ? x : side === "start" ? x + wide / 2 : x - wide / 2, y - 4, wide / 2, 9);
    };
    const danger = new Set(live ? MB.circuit.dangers(circuit).map(([name]) => name) : []);
    const ring = (part, x, y, size) => { if (danger.has(part.name || part.kind)) under.append(draw("circle", { cx: x, cy: y, r: size, class: "part-danger" })); };
    const glow = (x, y, strength, color, size = 30) => { if (strength > 0.01) under.append(draw("circle", { cx: x, cy: y, r: size, class: `part-glow glow-${color}`, opacity: Math.min(1, strength).toFixed(3) })); };

    for (const part of circuit.parts) {
      const { kind, points, flags, name, options, words } = part;
      const now = live && part.now;
      if (kind === "wire") {
        lines.append(line(path(points)));
        points.forEach((point) => cover(...at(point), 3, 3));
      } else if (symbols[kind]) {
        // A part with two ends: a wire to the symbol, the symbol, a wire to the other end
        const [[x1, y1], [x2, y2]] = points.map(at);
        const [x, y] = [(x1 + x2) / 2, (y1 + y2) / 2];
        const long = Math.hypot(x2 - x1, y2 - y1);
        const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
        const { half, tall = 9, inside } = symbols[kind](part);
        const upright = inside.find((one) => one.upright)?.upright;
        const box = draw("g", { transform: `translate(${x},${y}) rotate(${angle})`, class: `part part-${kind}`, "data-part": name || null },
          line(`M${-long / 2},0 H${-half} M${half},0 H${long / 2}`), inside.filter((one) => !one.upright));
        if (upright) box.append(letter(upright, 0, 5, { transform: `rotate(${-angle})`, "text-anchor": "middle", class: "part-letter" }));
        if (live && (kind === "switch" || kind === "button")) box.append(draw("rect", { x: -26, y: -24, width: 52, height: 40, class: "part-touch" }));
        lines.append(box);
        cover(x1, y1, 3, 3); cover(x2, y2, 3, 3); cover(x, y, tall, tall);
        if (kind === "led" && now && !part.fault) glow(x, y, now.amps > 0.03 ? 0 : (now.amps / 0.02) ** 0.6, MB.circuit.ledColor(part));
        if (kind === "lamp" && now) glow(x, y, (now.watts / Number(options.full || 0.3)) ** 0.7, "yellow", 34);
        if (kind === "motor" && now && Math.abs(now.amps) > 0.02) under.append(draw("circle", { cx: x, cy: y, r: 19, class: "part-turning" }));
        ring(part, x, y, 27);
        const value = valueOf(part);
        const lying = Math.abs(y2 - y1) < Math.abs(x2 - x1);
        if (lying) write(x, flags.includes("below") ? y + tall + 17 : y - tall - 8, [name, value].filter(Boolean).join("\u00a0\u00a0"));
        else {
          const side = flags.includes("left") ? -1 : 1;
          const start = side < 0 ? "end" : "start";
          const two = name && value;
          write(x + side * (tall + 7), y + (two ? -3 : 5), name, start);
          write(x + side * (tall + 7), y + (two ? 13 : 5), value, start, "part-value");
        }
      } else if (kind === "pot") {
        const [[x1, y1], [x2, y2], [x3, y3]] = points.map(at);
        const [x, y] = [(x1 + x2) / 2, (y1 + y2) / 2];
        const long = Math.hypot(x2 - x1, y2 - y1);
        const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
        const away = Math.hypot(x3 - x, y3 - y);
        const [dx, dy] = [(x3 - x) / away, (y3 - y) / away];
        lines.append(draw("g", { transform: `translate(${x},${y}) rotate(${angle})`, class: "part" }, line(`M${-long / 2},0 H-17 M17,0 H${long / 2}`), line(zigzag)),
          line(`M${x3},${y3} L${x + dx * 10},${y + dy * 10}`),
          draw("path", { class: "part-solid", transform: `translate(${x + dx * 8},${y + dy * 8}) rotate(${Math.atan2(-dy, -dx) * 180 / Math.PI})`, d: "M0,0 L-9,-4.5 V4.5 Z" }));
        points.forEach((point) => cover(...at(point), 3, 3));
        const right = dx <= 0;
        write(x + (right ? 14 : -14), y - 3, name, right ? "start" : "end");
        write(x + (right ? 14 : -14), y + 13, valueOf(part), right ? "start" : "end", "part-value");
      } else if (["npn", "pnp", "nmos", "pmos"].includes(kind)) {
        // base (gate) at the side, collector (drain) and emitter (source) above and below
        const [[bx, by], [cx, cy], [ex, ey]] = points.map(at);
        const side = Math.sign(cx - bx) || 1;
        const up = Math.sign(cy - by) || -1; // where the collector is
        const bar = cx - side * 17;
        const middle = cx - side * 7;
        const group = draw("g", { class: "part" }, draw("circle", { cx: middle, cy: by, r: 21, class: "part-body" }));
        const tip = (x, y, tx, ty) => draw("path", { class: "part-solid", d: "M0,0 L-9,-4 V4 Z", transform: `translate(${tx},${ty}) rotate(${Math.atan2(ty - y, tx - x) * 180 / Math.PI})` });
        if (kind === "npn" || kind === "pnp") {
          group.append(line(`M${bx},${by} H${bar} M${bar},${by - 11} V${by + 11}`), line(`M${bar},${by + up * 4} L${cx},${by + up * 14} V${cy} M${bar},${by - up * 4} L${cx},${by - up * 14} V${ey}`),
            kind === "npn" ? tip(bar, by - up * 4, cx - side * 2, by - up * 13) : tip(cx, by - up * 14, bar + side * 3, by - up * 5));
        } else {
          const gate = cx - side * 20;
          const way = cx - side * 14;
          group.append(line(`M${bx},${by} H${gate} M${gate},${by - 10} V${by + 10}`),
            line(`M${way},${by - 13} V${by - 6} M${way},${by - 3.5} V${by + 3.5} M${way},${by + 6} V${by + 13}`),
            line(`M${way},${by + up * 9.5} H${cx} V${cy} M${way},${by - up * 9.5} H${cx} V${ey} M${way},${by} H${cx} V${by - up * 9.5}`),
            kind === "nmos" ? tip(cx, by, way + side, by) : tip(way, by, cx - side, by));
        }
        lines.append(group);
        ring(part, middle, by, 27);
        points.forEach((point) => cover(...at(point), 3, 3));
        cover(middle, by, 22, 22);
        write(cx + side * 16, by - 3, name, side > 0 ? "start" : "end");
        write(cx + side * 16, by + 12, options.show || { npn: "NPN", pnp: "PNP", nmos: "MOSFET", pmos: "MOSFET" }[kind], side > 0 ? "start" : "end", "part-value");
      } else if (kind === "opamp") {
        const [[px, py], [mx, my], [ox, oy]] = points.map(at); // plus input, minus input, output
        const [left, right] = [px + 16, ox - 16];
        const high = Math.abs(my - py) / 2 + 20;
        lines.append(draw("path", { class: "part-body", d: `M${left},${oy - high} V${oy + high} L${right},${oy} Z` }), line(`M${px},${py} H${left} M${mx},${my} H${left} M${right},${oy} H${ox}`));
        write(left + 11, py + 5, "+", "middle", "part-letter"); write(left + 11, my + 5, "−", "middle", "part-letter");
        write((left + right) / 2 - 4, oy - high - 2, name);
        points.forEach((point) => cover(...at(point), 3, 3)); cover(left, oy, 2, high);
      } else if (kind === "chip") {
        const [[x, y], [wide, high]] = points;
        const [left, top] = at([x, y]);
        lines.append(draw("rect", { x: left, y: top, width: wide * STEP, height: high * STEP, rx: 3, class: "part-chip" }));
        cover(left + wide * STEP / 2, top + high * STEP / 2, wide * STEP / 2 + 2, high * STEP / 2 + 2);
        for (const { label, side, place: [px, py] } of part.legs) {
          const [ax, ay] = at([px, py]);
          const [dx, dy] = { left: [1, 0], right: [-1, 0], top: [0, 1], bottom: [0, -1] }[side];
          lines.append(line(`M${ax},${ay} l${dx * STEP},${dy * STEP}`));
          cover(ax, ay, 3, 3);
          write(ax + dx * (STEP + 6), ay + (dy ? dy * (STEP + 12) + 4 : 4), label, { left: "start", right: "end" }[side] || "middle", "part-small");
        }
        const middle = options.words === "top" ? top + 18 : top + high * STEP / 2 + 5;
        write(left + wide * STEP / 2, middle, words || name, "middle", "part-name");
        if (words && name) write(left + wide * STEP / 2, middle + 16, name, "middle", "part-value");
      } else if (kind === "ground") {
        const [x, y] = at(points[0]);
        lines.append(line(`M${x},${y} v9 M${x - 11},${y + 9} h22 M${x - 7},${y + 14} h14 M${x - 3},${y + 19} h6`));
        cover(x, y + 10, 12, 11);
      } else if (kind === "rail") {
        const [x, y] = at(points[0]);
        lines.append(line(`M${x},${y} v-9 M${x - 9},${y - 9} h18`));
        cover(x, y - 5, 10, 6);
        write(x, y - 16, words || MB.circuit.amount(part.value, "V"));
      } else if (kind === "point") {
        const [x, y] = at(points[0]);
        const touch = Object.keys(probes).find((color) => probes[color] === name);
        const [ox, oy] = [flags.includes("left") ? -13 : flags.includes("right") ? 13 : 0, flags.includes("left") || flags.includes("right") ? 0 : flags.includes("below") ? 14 : -14];
        labels.append(draw("circle", { cx: x, cy: y, r: 3.6, class: "part-dot" }), draw("g", { class: `probe-point ${touch ? `probe-${touch}` : ""}`, "data-point": name },
          draw("circle", { cx: x + ox, cy: y + oy, r: 9.5 }), letter(name, x + ox, y + oy + 4.5, { "text-anchor": "middle" })));
        cover(x + ox, y + oy, 11, 11);
      } else if (kind === "text") {
        const [x, y] = at(points[0]);
        words.split("|").forEach((row, i) => write(x, y + 5 + i * 17, row, flags.includes("left") ? "start" : flags.includes("right") ? "end" : "middle", flags.includes("small") ? "part-small" : flags.includes("bold") ? "part-name" : "part-value"));
      } else if (kind === "box") {
        const [[x, y], [wide, high]] = [at(points[0]), at(points[1])];
        under.append(draw("rect", { x, y, width: wide, height: high, rx: 4, class: flags.includes("dashed") ? "part-area" : "part-box", style: options.color ? `fill:${colors[options.color] || options.color}` : null }));
        cover(x + wide / 2, y + high / 2, wide / 2 + 2, high / 2 + 2);
        const rows = words.split("|");
        const top = flags.includes("dashed") ? y + 17 : y + high / 2 + 5 - (rows.length - 1) * 8.5;
        rows.forEach((row, i) => write(x + wide / 2, top + i * 17, row, "middle", i || flags.includes("dashed") ? "part-value" : "part-name"));
      } else if (kind === "shape") {
        under.append(draw("path", { d: `${path(points)} Z`, class: "part-shape", style: `fill:${colors[options.color] || colors.metal}` }));
        points.forEach((point) => cover(...at(point), 1, 1));
      } else if (kind === "arrow") {
        const places = points.map(at);
        const tip = (from, to) => draw("path", { class: "part-solid part-arrow", d: "M0,0 L-11,-5 V5 Z", transform: `translate(${to[0]},${to[1]}) rotate(${Math.atan2(to[1] - from[1], to[0] - from[0]) * 180 / Math.PI})` });
        lines.append(line(path(points), { class: `part-line part-arrow${flags.includes("dashed") ? " part-dashed" : ""}` }), tip(...places.slice(-2)), flags.includes("both") ? tip(places[1], places[0]) : "");
        places.forEach((place) => cover(...place, 5, 5));
        const [a, b] = places.slice(Math.floor((places.length - 2) / 2));
        const upright = Math.abs(b[1] - a[1]) > Math.abs(b[0] - a[0]);
        words.split("|").forEach((row, i, all) => write((a[0] + b[0]) / 2 + (upright ? 9 : 0), (a[1] + b[1]) / 2 + (upright ? 5 : flags.includes("below") ? 18 : -8) + (i - (flags.includes("below") || upright ? 0 : all.length - 1)) * 16, row, upright ? "start" : "middle", "part-value"));
      }
    }

    // A dot wherever three or more wires really meet
    const meets = new Map();
    const count = (point, times) => { const key = point.join(); meets.set(key, { point, times: (meets.get(key)?.times || 0) + times }); };
    const wires = circuit.parts.filter((part) => part.kind === "wire");
    circuit.parts.forEach((part) => {
      if (part.kind === "wire") part.points.forEach((point, i) => count(point, i === 0 || i === part.points.length - 1 ? 1 : 2));
      else if (part.kind === "chip") part.legs.forEach((leg) => count(leg.place, 1));
      else if (part.nodes?.length && part.kind !== "point") part.points.forEach((point) => count(point, 1));
    });
    const inside = ([x, y], [x1, y1], [x2, y2]) => ((x === x1 && x === x2 && y > Math.min(y1, y2) && y < Math.max(y1, y2)) || (y === y1 && y === y2 && x > Math.min(x1, x2) && x < Math.max(x1, x2)));
    for (const { point, times } of meets.values()) {
      const through = wires.reduce((sum, { points }) => sum + points.slice(1).filter((end, i) => inside(point, points[i], end)).length * 2, 0);
      if (times + through > 2) lines.append(draw("circle", { cx: point[0] * STEP, cy: point[1] * STEP, r: 3.6, class: "part-dot" }));
    }

    if (edge.left === Infinity) cover(0, 0); // an empty board: without this, the size would be "Infinity"
    const [wide, high] = [edge.right - edge.left + 12,edge.bottom - edge.top + 12].map(Math.ceil);
    const parts = circuit.parts.filter((part) => spoken[part.kind]).map((part) => [spoken[part.kind], part.name, valueOf(part)].filter(Boolean).join(" "));
    const words = circuit.parts.filter((part) => ["box", "chip"].includes(part.kind)).map((part) => part.words || part.name).filter(Boolean);
    return draw("svg", {
      viewBox: `${Math.floor(edge.left - 6)} ${Math.floor(edge.top - 6)} ${wide} ${high}`, width: wide, height: high, class: "circuit", role: "img",
      "aria-label": `${circuit.title || "Diagram"}. ${[...parts, ...words].join(", ").replace(/\|/g, " ")}`
    }, under, lines, labels);
  };
  MB.drawCircuit = drawCircuit;

  // The finished picture with its title below, for the ```circuit blocks in a lesson
  MB.circuitFigure = (text) => {
    const circuit = MB.circuit.parse(text);
    const picture = drawCircuit(circuit);
    // On phones a wide picture can be pushed sideways instead of becoming too small to read
    picture.style.minWidth = `${Math.round(picture.getAttribute("width") * 0.72)}px`;
    return el("figure", { class: "diagram" }, el("div", { class: "diagram-scroll", tabindex: picture.getAttribute("width") > 420 ? 0 : null }, picture), circuit.title && el("figcaption", null, circuit.title));
  };
})();
