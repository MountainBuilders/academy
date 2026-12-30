// charts.js = line charts, charts with sliders ("explorers"), and the pin recorder of the virtual boards.
//   MB.lineChart({ x: { label, unit, max }, y: { label, unit, max }, lines: [{ name, points: [[0, 0], [1, 5]] }], marks: [{ y: 3.3, name: "Limit" }] })   (a mark with  atStart: true  has its name on the left)
//   MB.explorer({ sliders, chart, reads, say })   see the electronics course for examples
//   MB.pinTimeline({ seconds, pins, space })      what the pins of a board did over time. space = how many pixels wide it can be
window.MB = window.MB || {};

(() => {
  const { el, draw } = MB;
  const colors = ["#257de0", "#f47230", "#00b894"]; // blue, orange, green: people with color blindness can tell them apart
  const quiet = "#93a1ac"; // gray, for a line that's only there to compare with:  color: "quiet"
  const paint = (one, i) => (one.color === "quiet" ? quiet : colors[one.color ?? i]);
  const width = () => (matchMedia("(max-width: 720px)").matches ? 400 : 640); // narrower on phones, so the words stay readable

  // Round steps for an axis: about 5 of them, such as 0, 2, 4, 6 or 0, 0.5, 1
  const ticksFor = (min, max, many = 5) => {
    const rough = (max - min) / many;
    const size = 10 ** Math.floor(Math.log10(rough));
    const step = [1, 2, 2.5, 5, 10].map((one) => one * size).find((one) => one >= rough * 0.999);
    const list = [];
    for (let value = Math.ceil(min / step - 1e-9) * step; value <= max + step * 1e-6; value += step) list.push(Math.abs(value) < step * 1e-6 ? 0 : value);
    return list;
  };
  const short = (value) => Number(value.toPrecision(3)).toLocaleString("en-US", { maximumFractionDigits: 6, useGrouping: Math.abs(value) >= 10000 });
  const withUnit = (value, unit) => (unit === "$" ? `${value < 0 ? "−" : ""}$${short(Math.abs(value))}` : `${short(value)}${unit ? ` ${unit}` : ""}`);

  // The value of a line at one place, between two of its points
  const valueAt = (points, x, steps) => {
    let i = points.findIndex((point) => point[0] > x);
    if (i < 0) i = points.length;
    const [before, after] = [points[Math.max(0, i - 1)], points[Math.min(i, points.length - 1)]];
    if (steps || before === after || after[0] === before[0]) return before[1];
    return before[1] + (after[1] - before[1]) * Math.max(0, x - before[0]) / (after[0] - before[0]);
  };

  // The line that follows the mouse or finger, with a small box that names the values
  // keys = true: the chart can be reached with Tab, and the arrow keys move the line. Used for charts without a table.
  const addCrosshair = (holder, picture, { wide, left, right, top, bottom, toX, say, keys, title }) => {
    const hair = draw("path", { class: "chart-hair", d: "", visibility: "hidden" });
    picture.append(hair);
    const box = el("div", { class: "chart-tip", hidden: true });
    holder.append(box);
    const show = (event) => {
      const place = picture.getBoundingClientRect();
      showAt(Math.min(right, Math.max(left, (event.clientX - place.left) * wide / place.width)));
    };
    const showAt = (at) => {
      const place = picture.getBoundingClientRect();
      hair.setAttribute("d", `M${at},${top} V${bottom}`);
      hair.setAttribute("visibility", "visible");
      MB.fill(box, say(toX(at)));
      box.hidden = false;
      const x = at * place.width / wide;
      box.style.left = `${Math.min(Math.max(0, x + 12), Math.max(0, holder.clientWidth - box.offsetWidth))}px`;
      if (x + 12 + box.offsetWidth > holder.clientWidth) box.style.left = `${Math.max(0, x - box.offsetWidth - 12)}px`;
    };
    const hide = () => { box.hidden = true; hair.setAttribute("visibility", "hidden"); };
    picture.addEventListener("pointermove", show);
    picture.addEventListener("pointerdown", show);
    picture.addEventListener("pointerleave", hide);
    if (!keys) return;
    let now = left;
    const spoken = el("p", { class: "only-for-screen-readers", role: "status" });
    holder.append(spoken);
    for (const [name, value] of [["tabindex", "0"], ["role", "group"], ["aria-label", `${title}. Press the left and right arrow keys to read the values.`]]) holder.setAttribute(name, value);
    holder.addEventListener("keydown", (event) => {
      const step = (right - left) / 20, to = { ArrowRight: now + step, ArrowLeft: now - step, Home: left, End: right }[event.key];
      if (to === undefined) return;
      event.preventDefault(); // so the page doesn't move
      now = Math.min(right, Math.max(left, to));
      showAt(now);
      spoken.textContent = [...box.children].map((line) => line.textContent).join(", ");
    });
    holder.addEventListener("blur", hide);
  };

  // ==================== LINE CHART ====================
  MB.lineChart = ({ x, y, lines, marks = [], high = 270, table = true, live, title, small }) => {
    const [xMin, xMax, yMin, yMax] = [x.min || 0, x.max, y.min || 0, y.max];
    const wide = small ? 400 : width(); // small = the chart stands in a narrow column
    const longest = Math.max(...ticksFor(yMin, yMax).map((value) => short(value).length)); // long numbers such as 400,000 need more room on the left
    const [left, right, top, bottom] = [Math.max(54, longest * 7 + 16), wide - 16, 16, high - 44];
    const toX = (value) => left + (value - xMin) / (xMax - xMin) * (right - left);
    const toY = (value) => bottom - (Math.min(yMax * 1.02, Math.max(yMin, value)) - yMin) / (yMax - yMin) * (bottom - top);
    const picture = draw("svg", { viewBox: `0 0 ${wide} ${high}`, class: "chart", role: "img", "aria-label": `${title || y.label} by ${x.label}. ${lines.map((one) => one.name).join(", ")}` },
      ticksFor(yMin, yMax).map((value) => [draw("path", { class: "chart-grid", d: `M${left},${toY(value)} H${right}` }), draw("text", { x: left - 8, y: toY(value) + 4, "text-anchor": "end" }, short(value))]),
      ticksFor(xMin, xMax, wide < 500 ? 4 : 6).map((value) => draw("text", { x: toX(value), y: bottom + 18, "text-anchor": "middle" }, short(value))),
      draw("path", { class: "chart-axis", d: `M${left},${bottom} H${right}` }),
      draw("text", { x: (left + right) / 2, y: high - 6, "text-anchor": "middle", class: "chart-label" }, `${x.label}${x.unit ? ` (${x.unit})` : ""}`));
    for (const mark of marks) {
      const upright = mark.x !== undefined;
      picture.append(draw("path", { class: "chart-mark", d: upright ? `M${toX(mark.x)},${top} V${bottom}` : `M${left},${toY(mark.y)} H${right}` }),
        draw("text", { x: upright ? toX(mark.x) + (mark.x > xMax * 0.75 ? -6 : 6) : mark.atStart ? left + 6 : right, y: upright ? top + 10 : toY(mark.y) - 6, "text-anchor": mark.atStart || (upright && mark.x <= xMax * 0.75) ? "start" : "end" }, mark.name));
    }
    lines.forEach((one, i) => {
      const color = paint(one, i);
      const points = one.points.filter(([value]) => value >= xMin && value <= xMax);
      const d = points.map(([a, b], n) => `${n ? (one.steps ? `H${toX(a).toFixed(1)} V${toY(b).toFixed(1)}` : `L${toX(a).toFixed(1)},${toY(b).toFixed(1)}`) : `M${toX(a).toFixed(1)},${toY(b).toFixed(1)}`}`).join(" ");
      if (!one.dots) picture.append(draw("path", { class: "chart-line", d, stroke: color }));
      else points.forEach(([a, b]) => picture.append(draw("circle", { class: "chart-dot", cx: toX(a), cy: toY(b), r: 4.5, fill: color })));
    });
    const holder = el("div", { class: "chart-holder" }, picture);
    addCrosshair(holder, picture, {
      keys: !table && !live, title: title || `${y.label} by ${x.label}`, // live = drawn again many times a second, so nobody could stay on it
      wide, left, right, top, bottom, toX: (at) => xMin + (at - left) / (right - left) * (xMax - xMin),
      say: (value) => [el("strong", null, `${withUnit(value, x.unit)}`), lines.map((one, i) => el("span", null, el("i", { style: `background:${paint(one, i)}` }), `${one.name}: ${withUnit(valueAt(one.points, value, one.steps), y.unit)}`))]
    });
    // The same numbers as a table, for people who can't see or don't like charts
    const places = Array.from({ length: 11 }, (_, i) => xMin + (xMax - xMin) * i / 10);
    return el("figure", { class: "chart-figure" },
      el("figcaption", null, el("strong", null, `${y.label}${y.unit ? ` (${y.unit})` : ""}`),
        lines.length > 1 && el("ul", { class: "chart-legend" }, lines.map((one, i) => el("li", null, el("i", { style: `background:${paint(one, i)}` }), one.name)))),
      holder,
      table && el("details", null, el("summary", null, "Show as a table"), el("div", { class: "table-scroll" }, el("table", null,
        el("thead", null, el("tr", null, el("th", { scope: "col" }, `${x.label}${x.unit ? ` (${x.unit})` : ""}`), lines.map((one) => el("th", { scope: "col" }, one.name)))),
        el("tbody", null, places.map((place) => el("tr", null, el("td", null, short(place)), lines.map((one) => el("td", null, short(valueAt(one.points, place, one.steps)))))))))));
  };

  // ==================== SLIDERS ====================
  // slider = { id, label, min, max, step, value, show: (value) => "10 kΩ" }
  MB.sliderField = (slider, value, onchange) => {
    const words = el("output", { class: "slider-value" });
    const say = () => { words.textContent = slider.show ? slider.show(Number(input.value)) : withUnit(Number(input.value), slider.unit); input.setAttribute("aria-valuetext", words.textContent); };
    const input = MB.input({ type: "range", min: slider.min, max: slider.max, step: slider.step || 1, value: String(value), oninput: () => { say(); onchange(Number(input.value)); } });
    say();
    const field = MB.field({ label: slider.label, input });
    field.querySelector("label").append(words);
    return field;
  };

  // Small tiles with a name and a number
  MB.readings = (list) => el("dl", { class: "readings" }, list.map(([name, value]) => el("div", null, el("dt", null, name), el("dd", null, value))));

  // ==================== EXPLORER ====================
  // A chart that changes while you move the sliders. Every setting is a function that gets the slider values.
  MB.explorer = ({ sliders, chart, reads, say }) => {
    const values = Object.fromEntries(sliders.map((one) => [one.id, one.value]));
    const [numbers, picture, note] = [el("div"), el("div"), el("p", { class: "explorer-note", role: "status" })];
    const update = () => {
      if (reads) MB.fill(numbers, MB.readings(reads(values)));
      if (chart) {
        const open = picture.querySelector("details")?.open;
        MB.fill(picture, MB.lineChart(chart(values)));
        if (open) picture.querySelector("details").open = true;
      }
      if (say) MB.fill(note, MB.inline(say(values)));
    };
    update();
    return el("div", { class: "bench explorer" },
      el("div", { class: "bench-controls" }, sliders.map((one) => MB.sliderField(one, one.value, (value) => { values[one.id] = value; update(); }))),
      reads && numbers, chart && picture, say && note);
  };

  // ==================== PIN RECORDER ====================
  // pins = [{ name: "GP15", kind: "digital" | "level" | "analog", max, changes: [[seconds, value], ...] }]
  MB.pinTimeline = ({ seconds, pins, space }) => {
    const row = 44;
    const wide = space ? Math.max(340, Math.min(width(), space)) : width(); // drawn for the space it gets, so the words stay readable
    const [left, right, top] = [112, wide - 14, 8];
    const bottom = top + pins.length * row;
    const toX = (time) => left + Math.min(1, time / seconds) * (right - left);
    const saying = (pin, value) => (pin.kind === "digital" ? (value ? "high" : "low") : pin.kind === "level" ? `${Math.round(value * 100)} %` : `${short(value)}${pin.unit ? ` ${pin.unit}` : ""}`);
    const picture = draw("svg", { viewBox: `0 0 ${wide} ${bottom + 38}`, class: "chart timeline", role: "img", "aria-label": `Recording of ${pins.map((pin) => pin.name).join(", ")} over ${short(seconds)} seconds` },
      ticksFor(0, seconds, wide < 500 ? 4 : 6).map((time) => [draw("path", { class: "chart-grid", d: `M${toX(time)},${top} V${bottom}` }), draw("text", { x: toX(time), y: bottom + 17, "text-anchor": "middle" }, short(time))]),
      draw("text", { x: (left + right) / 2, y: bottom + 33, "text-anchor": "middle", class: "chart-label" }, "Time (seconds)"));
    pins.forEach((pin, i) => {
      const [high, low] = [top + i * row + 9, top + (i + 1) * row - 9];
      const largest = pin.kind === "analog" ? pin.max || Math.max(1, ...pin.changes.map((change) => change[1])) : 1;
      const toY = (value) => low - Math.min(1, Math.max(0, value / largest)) * (low - high);
      let d = "";
      pin.changes.forEach(([time, value], n) => { d += n ? ` H${toX(time).toFixed(1)} V${toY(value).toFixed(1)}` : `M${left},${toY(value).toFixed(1)}`; });
      picture.append(draw("path", { class: "chart-grid", d: `M${left},${top + (i + 1) * row} H${right}` }),
        draw("path", { class: "chart-fill", d: `${d} H${right} V${low} H${left} Z`, fill: colors[pin.input ? 1 : 0] }), draw("path", { class: "chart-line", d: `${d} H${right}`, stroke: colors[pin.input ? 1 : 0] }),
        draw("text", { x: left - 10, y: (high + low) / 2 + (pin.about ? -2 : 4), "text-anchor": "end", class: "chart-name" }, pin.name),
        pin.about && draw("text", { x: left - 10, y: (high + low) / 2 + 13, "text-anchor": "end" }, pin.about));
    });
    const holder = el("div", { class: "chart-holder" }, picture);
    addCrosshair(holder, picture, {
      wide, left, right, top, bottom, toX: (at) => (at - left) / (right - left) * seconds,
      say: (time) => [el("strong", null, `${time.toFixed(seconds < 2 ? 3 : 2)} s`), pins.map((pin) => el("span", null, el("i", { style: `background:${colors[pin.input ? 1 : 0]}` }), `${pin.name}: ${saying(pin, valueAt(pin.changes, time, true))}`))]
    });
    const both = pins.some((pin) => pin.input) && pins.some((pin) => !pin.input);
    return el("figure", { class: "chart-figure" }, el("figcaption", null, el("strong", null, "What the pins did"),
      both && el("ul", { class: "chart-legend" }, el("li", null, el("i", { style: `background:${colors[0]}` }), "Outputs"), el("li", null, el("i", { style: `background:${colors[1]}` }), "Inputs"))), holder);
  };
})();
