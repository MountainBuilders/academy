// trade-drawing.js = draws gears, pulleys, levers, triangles and elevator parts from text, for the trades courses.
// In a lesson, write it with MB.lessonTrade`...`. Every line is one thing. Places are pixels: how far right, how far down.
//
//   size 420 220                      how big the picture is
//   title Two gears                   the words below it
//   gear 120 110 50 "20" cw blue      middle x, middle y, radius, words inside, turning cw (clockwise) or ccw
//   pulley 120 60 26 "A" cw           a wheel for ropes and belts
//   rope 94,60 94,180                 a line through any number of places. Also: line, thick, dash
//   box 40 60 80 50 "Motor" soft      left x, top y, width, height, words
//   weight 60 150 70 44 "200 lb"      a dark box
//   circle 100 100 30 "A"    fill 20,20 90,20 20,90 soft      a closed shape
//   fulcrum 200 150                   the support of a lever. Its tip is at this place
//   arrow 40,40 120,40 "push"         dim 40,200 240,200 "12 ft" (a measurement)
//   arc 100 150 34 0 40 "40°"         part of a circle, from 0 to 40 degrees, counted upward from the right
//   hatch 20,20 200,20                ground or ceiling: the side with the small strokes is solid
//   spring 100,20 100,90              text 200 30 "Words" big left
// Colors: blue, orange, green, red, gray
window.MB = window.MB || {};

(() => {
  const { el, draw } = MB;
  const colors = { blue: "#257de0", orange: "#d9601f", green: "#0d8a6a", red: "#b3261e", gray: "#8e8e96" };
  const flagWords = new Set([...Object.keys(colors), "cw", "ccw", "soft", "big", "small", "left", "right", "bold", "both"]);
  const INK = "#0b2a40";
  const words = (text, x, y, more = {}) => draw("text", { x, y, class: "trade-text", "text-anchor": "middle", ...more }, text);
  const pathOf = (points) => points.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join(" ");
  const round = (number) => Math.round(number * 100) / 100;

  // The head of an arrow at (x, y). It points in the direction (dx, dy).
  const head = (x, y, dx, dy, color, size = 9) => {
    const long = Math.hypot(dx, dy) || 1, [a, b] = [dx / long, dy / long];
    return draw("path", { d: `M${x},${y} L${round(x - a * size - b * size * 0.55)},${round(y - b * size + a * size * 0.55)} L${round(x - a * size + b * size * 0.55)},${round(y - b * size - a * size * 0.55)} Z`, fill: color });
  };
  // A bent arrow around a wheel
  const turning = (x, y, r, way, color) => {
    const [from, to] = way === "cw" ? [-150, -30] : [-30, -150];
    const at = (degrees) => [round(x + r * Math.cos(degrees * Math.PI / 180)), round(y + r * Math.sin(degrees * Math.PI / 180))];
    const [start, end] = [at(from), at(to)];
    const side = way === "cw" ? 1 : -1;
    const slope = to * Math.PI / 180;
    return [draw("path", { d: `M${start} A${r},${r} 0 0 ${way === "cw" ? 1 : 0} ${end}`, class: "trade-line", stroke: color, "stroke-width": 2.5 }),
      head(end[0], end[1], -Math.sin(slope) * side, Math.cos(slope) * side, color)];
  };
  const wheelWay = (flags) => flags.find((flag) => flag === "cw" || flag === "ccw");

  const shapes = {
    gear({ nums: [x, y, r], text, flags, color }) {
      const teeth = Math.max(8, Math.round(r / 3.4)); // looks right at every size. The real number stands in the words.
      const edge = Array.from({ length: teeth * 4 }, (_, i) => {
        const angle = (i / (teeth * 4)) * Math.PI * 2, far = i % 4 < 2 ? r + 5 : r - 4;
        return [round(x + far * Math.cos(angle)), round(y + far * Math.sin(angle))];
      });
      const way = wheelWay(flags);
      return [draw("path", { d: `${pathOf(edge)} Z`, class: "trade-body", stroke: color }), !text && draw("circle", { cx: x, cy: y, r: 4, fill: color }),
        text && words(text, x, y + 5), way && turning(x, y, r + 15, way, colors.orange)];
    },
    pulley({ nums: [x, y, r], text, flags, color }) {
      const way = wheelWay(flags);
      return [draw("circle", { cx: x, cy: y, r, class: "trade-body", stroke: color }), draw("circle", { cx: x, cy: y, r: Math.max(2, r - 5), class: "trade-line", stroke: color, "stroke-width": 1 }),
        text ? words(text, x, y + 5) : draw("circle", { cx: x, cy: y, r: 3.5, fill: color }), way && turning(x, y, r + 13, way, colors.orange)];
    },
    rope: ({ points, color }) => draw("path", { d: pathOf(points), class: "trade-line", stroke: color, "stroke-width": 2 }),
    line: ({ points, color }) => draw("path", { d: pathOf(points), class: "trade-line", stroke: color, "stroke-width": 2 }),
    thick: ({ points, color }) => draw("path", { d: pathOf(points), class: "trade-line", stroke: color, "stroke-width": 6 }),
    dash: ({ points, color }) => draw("path", { d: pathOf(points), class: "trade-line", stroke: color, "stroke-width": 1.6, "stroke-dasharray": "6 5" }),
    fill: ({ points, color, flags }) => draw("path", { d: `${pathOf(points)} Z`, class: flags.includes("soft") ? "trade-soft" : "trade-body", stroke: color }),
    box({ nums: [x, y, w, h], text, flags, color }) {
      const rows = (text || "").split("/");
      return [draw("rect", { x, y, width: w, height: h, class: flags.includes("soft") ? "trade-soft" : "trade-body", stroke: color }),
        text && rows.map((row, i) => words(row.trim(), x + w / 2, y + h / 2 + 5 + (i - (rows.length - 1) / 2) * 17))];
    },
    weight: ({ nums: [x, y, w, h], text }) => [draw("rect", { x, y, width: w, height: h, rx: 2, fill: INK }), text && words(text, x + w / 2, y + h / 2 + 5, { style: "fill:#fff" })],
    circle: ({ nums: [x, y, r], text, flags, color }) => [draw("circle", { cx: x, cy: y, r, class: flags.includes("soft") ? "trade-soft" : "trade-body", stroke: color }), text && words(text, x, y + 5)],
    fulcrum: ({ nums: [x, y], color }) => draw("path", { d: `M${x},${y} l18,32 h-36 Z`, class: "trade-soft", stroke: color }),
    arrow({ points, text, flags, color }) {
      const [a, b] = [points[points.length - 2], points[points.length - 1]];
      const [x, y] = [(points[0][0] + b[0]) / 2, (points[0][1] + b[1]) / 2];
      const upright = Math.abs(b[0] - points[0][0]) < Math.abs(b[1] - points[0][1]);
      return [draw("path", { d: pathOf(points), class: "trade-line", stroke: color, "stroke-width": 2.5 }), head(b[0], b[1], b[0] - a[0], b[1] - a[1], color),
        flags.includes("both") && head(points[0][0], points[0][1], points[0][0] - points[1][0], points[0][1] - points[1][1], color),
        text && (upright ? words(text, flags.includes("left") ? x - 9 : x + 9, y + 5, { "text-anchor": flags.includes("left") ? "end" : "start" }) : words(text, x, y - 9))];
    },
    dim({ points: [a, b], text, flags }) {
      const upright = Math.abs(b[0] - a[0]) < Math.abs(b[1] - a[1]);
      const [x, y] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const end = ([px, py]) => draw("path", { d: upright ? `M${px - 5},${py} h10` : `M${px},${py - 5} v10`, class: "trade-line", stroke: "#55555c", "stroke-width": 1.4 });
      return [draw("path", { d: pathOf([a, b]), class: "trade-line", stroke: "#55555c", "stroke-width": 1.4 }), end(a), end(b),
        upright ? words(text, flags.includes("left") ? x - 9 : x + 9, y + 5, { "text-anchor": flags.includes("left") ? "end" : "start" }) : words(text, x, y + 19)];
    },
    arc({ nums: [x, y, r, from, to], text, color }) {
      const at = (degrees, far) => [round(x + far * Math.cos(degrees * Math.PI / 180)), round(y - far * Math.sin(degrees * Math.PI / 180))];
      const [tx, ty] = at((from + to) / 2, r + 19);
      return [draw("path", { d: `M${at(from, r)} A${r},${r} 0 ${to - from > 180 ? 1 : 0} 0 ${at(to, r)}`, class: "trade-line", stroke: color, "stroke-width": 1.8 }), text && words(text, tx, ty + 5)];
    },
    hatch({ points: [a, b], flags }) {
      const long = Math.hypot(b[0] - a[0], b[1] - a[1]), many = Math.max(2, Math.round(long / 11));
      const [ux, uy] = [(b[0] - a[0]) / long, (b[1] - a[1]) / long], side = flags.includes("left") ? 1 : -1;
      const strokes = Array.from({ length: many }, (_, i) => { const s = (i + 0.5) * long / many, [x, y] = [a[0] + ux * s, a[1] + uy * s]; return `M${round(x)},${round(y)} l${round((uy * -side + ux * 0.6) * 8)},${round((ux * side + uy * 0.6) * 8)}`; }).join(" ");
      return [draw("path", { d: pathOf([a, b]), class: "trade-line", stroke: INK, "stroke-width": 2.5 }), draw("path", { d: strokes, class: "trade-line", stroke: "#55555c", "stroke-width": 1.2 })];
    },
    spring({ points: [a, b], color }) {
      const long = Math.hypot(b[0] - a[0], b[1] - a[1]), [ux, uy] = [(b[0] - a[0]) / long, (b[1] - a[1]) / long], turns = Math.max(4, Math.round(long / 9));
      const zig = Array.from({ length: turns }, (_, i) => { const s = long * (0.12 + 0.76 * (i + 0.5) / turns), out = i % 2 ? 8 : -8; return [round(a[0] + ux * s - uy * out), round(a[1] + uy * s + ux * out)]; });
      return draw("path", { d: pathOf([a, ...zig, b]), class: "trade-line", stroke: color, "stroke-width": 2 });
    },
    text: ({ nums: [x, y], text, flags, color }) => words(text, x, y, { class: `trade-text${flags.includes("big") ? " trade-big" : flags.includes("small") ? " trade-small" : ""}`, "text-anchor": flags.includes("left") ? "start" : flags.includes("right") ? "end" : "middle", style: color === INK ? null : `fill:${color}` })
  };

  const parse = (text) => {
    const plan = { wide: 420, high: 220, title: "", parts: [] };
    for (const row of text.split("\n")) {
      const pieces = row.trim().match(/"[^"]*"|\S+/g);
      if (!pieces || pieces[0].startsWith("#")) continue;
      const kind = pieces.shift();
      if (kind === "title") { plan.title = pieces.join(" "); continue; }
      if (kind === "size") { [plan.wide, plan.high] = pieces.map(Number); continue; }
      if (!shapes[kind]) throw new Error(`I can't draw "${kind}"`);
      const part = { kind, nums: [], points: [], text: "", flags: [], color: INK };
      for (const piece of pieces) {
        if (piece.startsWith('"')) part.text = piece.slice(1, -1);
        else if (/^-?[\d.]+,-?[\d.]+$/.test(piece)) part.points.push(piece.split(",").map(Number));
        else if (/^-?[\d.]+$/.test(piece)) part.nums.push(Number(piece));
        else if (flagWords.has(piece)) { part.flags.push(piece); if (colors[piece]) part.color = colors[piece]; }
        else throw new Error(`I don't know "${piece}" in "${row.trim()}"`);
      }
      plan.parts.push(part);
    }
    return plan;
  };

  MB.tradeFigure = (text) => {
    const { wide, high, title, parts } = parse(text);
    const picture = draw("svg", { viewBox: `0 0 ${wide} ${high}`, width: wide, height: high, role: "img", "aria-label": title || parts.map((part) => part.text).filter(Boolean).join(", ") || "A drawing" },
      parts.map((part) => shapes[part.kind](part)));
    if (picture.outerHTML.includes("NaN") || picture.outerHTML.includes("undefined")) throw new Error("A number is missing in the drawing");
    picture.style.minWidth = `${Math.round(wide * 0.72)}px`;
    return el("figure", { class: "diagram" }, el("div", { class: "diagram-scroll", tabindex: wide > 420 ? 0 : null }, picture), title && el("figcaption", null, title));
  };
})();
