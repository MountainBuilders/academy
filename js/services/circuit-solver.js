// circuit-solver.js = reads a circuit that is written as text, and calculates its voltages and currents.
// js/components/circuit-drawing.js draws it, and js/components/circuit-bench.js lets students play with it.
//
// HOW A CIRCUIT IS WRITTEN: one part on each line, with what it is, where its ends are, its name and its value.
//   title A lamp with a switch
//   battery 0,0 0,4 B1 3V        0,0 is a place on a grid: how far to the right, then how far down
//   switch 0,0 4,0 S1 open       The FIRST end is the plus side. For diodes, current goes in there.
//   lamp 4,0 4,4 L1 30           Values can be short: 330, 4.7k, 100u, 9V
//   wire 4,4 0,4                 A wire can have corners: wire 0,0 4,0 4,4
//   point A 4,0                  A letter where the multimeter can touch
// Ends that meet, or that lie on a wire, are connected. Two wires that only cross are not.
window.MB = window.MB || {};

(() => {
  // ==================== NUMBERS WITH UNITS ====================
  const sizes = { p: 1e-12, n: 1e-9, u: 1e-6, "µ": 1e-6, m: 1e-3, k: 1e3, M: 1e6 };
  // "4.7k" -> 4700     "100u" -> 0.0001     "9V" -> 9
  const read = (text) => {
    const [, number, size] = String(text).match(/^(-?\d*\.?\d+)([pnuµmkM])?/) || [];
    return number === undefined ? NaN : Number(number) * (sizes[size] || 1);
  };
  // 0.0123, "A" -> "12.3 mA". exact keeps zeros at the end, like the display of a multimeter.
  const amount = (number, unit, exact = false) => {
    const size = Math.abs(number);
    const [factor, letter] = [[1e6, "M"], [1e3, "k"], [1, ""], [1e-3, "m"], [1e-6, "µ"], [1e-9, "n"], [1e-12, "p"]].find(([one]) => size >= one * 0.9995) || [1, ""];
    const digits = size / factor >= 99.95 ? 0 : size / factor >= 9.995 ? 1 : 2;
    const text = (number / factor).toFixed(digits);
    return `${exact ? text : Number(text)} ${letter}${unit}`;
  };

  // ==================== READING THE TEXT ====================
  const flagWords = new Set("open closed pressed red yellow green blue white above below left right both dashed small bold power schottky".split(" "));
  const drawingOnly = new Set(["wire", "text", "box", "arrow", "shape", "chip", "opamp", "point", "ground", "rail"]); // these have no calculation of their own

  // The legs of a chip:  left=3V3:1,GND:3  means: on the left side, 1 and 3 steps below the top
  const legsOf = ({ points: [[x, y], [wide, high]], options }) => ["left", "right", "top", "bottom"].flatMap((side) => (options[side] || "").split(",").filter(Boolean).map((leg) => {
    const [label, step] = [leg.slice(0, leg.lastIndexOf(":")), Number(leg.slice(leg.lastIndexOf(":") + 1))];
    const place = { left: [x - 1, y + step], right: [x + wide + 1, y + step], top: [x + step, y - 1], bottom: [x + step, y + high + 1] }[side];
    return { label, side, place };
  }));

  const parse = (text) => {
    const circuit = { title: "", parts: [] };
    for (const line of text.split("\n")) {
      const words = line.trim().match(/\w+="[^"]*"|"[^"]*"|\S+/g);
      if (!words || words[0].startsWith("#")) continue;
      const kind = words.shift();
      if (kind === "title") { circuit.title = words.join(" "); continue; }
      const part = { kind, points: [], name: "", text: "", words: "", flags: [], options: {} };
      for (const word of words) {
        if (/^-?[\d.]+,-?[\d.]+$/.test(word)) part.points.push(word.split(",").map(Number));
        else if (word.startsWith('"')) part.words = word.slice(1, -1);
        else if (/^\w+=/.test(word)) part.options[word.slice(0, word.indexOf("="))] = word.slice(word.indexOf("=") + 1).replace(/^"|"$/g, "");
        else if (/^[\d.]/.test(word)) part.text = word;
        else if (flagWords.has(word)) part.flags.push(word);
        else part.name = word;
      }
      part.value = read(part.text);
      if (kind === "switch" || kind === "button") part.closed = part.flags.includes("closed") || part.flags.includes("pressed");
      if (kind === "pot") part.turn = Number(part.options.at || 50); // how far the knob is turned, from 0 to 100
      if (kind === "chip") part.legs = legsOf(part);
      circuit.parts.push(part);
    }
    connect(circuit);
    return circuit;
  };

  // ---------- what is connected to what ----------
  const key = ([x, y]) => `${x},${y}`;
  const isOn = ([x, y], [x1, y1], [x2, y2]) => Math.abs((x2 - x1) * (y - y1) - (y2 - y1) * (x - x1)) < 1e-6 &&
    x >= Math.min(x1, x2) - 1e-6 && x <= Math.max(x1, x2) + 1e-6 && y >= Math.min(y1, y2) - 1e-6 && y <= Math.max(y1, y2) + 1e-6;
  const endsOf = (part) => (part.kind === "chip" ? part.legs.map((leg) => leg.place) : ["text", "box", "arrow", "shape"].includes(part.kind) ? [] : part.points);

  const connect = (circuit) => {
    const groups = new Map();
    const find = (point) => {
      let place = key(point);
      if (!groups.has(place)) groups.set(place, place);
      while (groups.get(place) !== place) place = groups.get(place);
      return place;
    };
    const join = (a, b) => groups.set(find(a), find(b));
    const ends = circuit.parts.flatMap(endsOf);
    ends.forEach(find);
    const wires = circuit.parts.filter((part) => part.kind === "wire");
    wires.forEach(({ points }) => points.slice(1).forEach((point, i) => {
      join(points[i], point);
      ends.forEach((end) => { if (isOn(end, points[i], point)) join(end, point); });
    }));
    // All ground signs are one place, and so are all rails with the same voltage
    const grounds = circuit.parts.filter((part) => part.kind === "ground");
    grounds.forEach((one) => join(one.points[0], grounds[0].points[0]));
    const rails = circuit.parts.filter((part) => part.kind === "rail");
    rails.forEach((one) => join(one.points[0], rails.find((other) => other.text === one.text && other.words === one.words).points[0]));

    const battery = circuit.parts.find((part) => part.kind === "battery");
    const zero = grounds.length ? find(grounds[0].points[0]) : battery ? find(battery.points[1]) : null;
    const numbers = new Map(zero ? [[zero, 0]] : [["nothing", 0]]);
    const numberOf = (point) => { const group = find(point); if (!numbers.has(group)) numbers.set(group, numbers.size); return numbers.get(group); };
    circuit.parts.forEach((part) => { part.nodes = endsOf(part).map(numberOf); });
    circuit.size = numbers.size;
    circuit.nodeAt = (point) => numberOf(point);
    circuit.lettered = Object.fromEntries(circuit.parts.filter((part) => part.kind === "point").map((part) => [part.name, part.nodes[0]]));
  };

  // ==================== CALCULATING ====================
  // The rule behind it: at every place where parts meet, as much current arrives as leaves (Kirchhoff).
  // That gives one equation for each place. Diodes and transistors bend the rule of Ohm, so the
  // computer guesses, looks how wrong it was, and guesses again until nothing changes anymore (Newton).
  const OPEN = 1e10;    // ohms of an open switch
  const CLOSED = 0.02;  // ohms of a closed one
  const ledVolts = { red: 1.9, yellow: 2, green: 2.1, blue: 3, white: 3 };
  const silicon = { slope: 0.0466, start: 3e-9 };     // 0.7 V at 10 mA
  const ledColor = (part) => part.flags.find((flag) => flag in ledVolts) || "red";
  const junctionOf = (part) => (part.kind === "led" ? { slope: 0.05, start: 0.01 / Math.exp(ledVolts[ledColor(part)] / 0.05) }
    : part.flags.includes("schottky") ? { slope: 0.027, start: 1.5e-7 } : silicon);

  // Everything that behaves like a plain resistor
  const ohmsOf = (part) => {
    if (part.fault === "open") return OPEN;
    if (part.fault === "short") return CLOSED;
    const { kind, value } = part;
    if (["resistor", "ldr", "thermistor", "lamp", "motor", "buzzer"].includes(kind)) return Math.max(value || 50, 0.001);
    if (kind === "switch" || kind === "button") return part.closed ? CLOSED : OPEN;
    if (kind === "inductor") return Number(part.options.ohms || 5);
    if (kind === "ammeter") return 0.1;
    if (kind === "voltmeter") return 1e7;
    if (kind === "fuse") return part.blown ? OPEN : 0.05;
    return null;
  };
  const innerOhms = (part) => Number(part.options.inside || (part.kind === "rail" ? 0.05 : 0.5));

  // step = seconds since the last calculation. Only capacitors care about it. 0 means "after a long time".
  const solve = (circuit, step = 0) => {
    const { size, parts } = circuit;
    let volts = circuit.volts?.length === size ? circuit.volts : new Array(size).fill(0);
    const working = parts.filter((part) => !drawingOnly.has(part.kind) || part.kind === "rail");
    working.forEach((part) => { part.guess ||= {}; });

    for (let round = 0; round < 600; round++) {
      const table = Array.from({ length: size }, () => new Array(size + 1).fill(0));
      let calm = true;
      const conduct = (a, b, g) => { table[a][a] += g; table[b][b] += g; table[a][b] -= g; table[b][a] -= g; };
      const flow = (a, b, amps) => { table[a][size] -= amps; table[b][size] += amps; }; // a fixed current from a to b

      // Big jumps would make the numbers explode, so a guess may only move a little at a time
      const careful = (part, name, wanted, { slope, start }) => {
        const before = part.guess[name] ?? 0;
        const knee = slope * Math.log(slope / (Math.SQRT2 * start));
        let next = wanted;
        if (wanted > knee && Math.abs(wanted - before) > 2 * slope) {
          next = before > 0 ? (1 + (wanted - before) / slope > 0 ? before + slope * Math.log(1 + (wanted - before) / slope) : knee) : slope * Math.log(Math.max(wanted / slope, 1e-9));
        }
        if (Math.abs(next - wanted) > 1e-6) calm = false;
        part.guess[name] = next;
        return next;
      };
      // One diode from a to b. offset = a voltage it must overcome first (for Zener diodes).
      const diode = (part, name, a, b, junction, offset = 0) => {
        const v = careful(part, name, volts[a] - volts[b] - offset, junction);
        const growth = Math.exp(Math.min(v / junction.slope, 250));
        const g = (junction.start / junction.slope) * growth + 1e-12;
        conduct(a, b, g);
        flow(a, b, junction.start * (growth - 1) - g * (v + offset));
      };

      for (const part of working) {
        const [a, b, c] = part.nodes;
        const ohms = ohmsOf(part);
        if (ohms !== null) conduct(a, b, 1 / ohms);
        else if (part.fault === "missing") continue;
        else if (part.kind === "battery") { conduct(a, b, 1 / innerOhms(part)); flow(b, a, part.value / innerOhms(part)); }
        else if (part.kind === "rail") { conduct(a, 0, 1 / innerOhms(part)); flow(0, a, (part.value || 0) / innerOhms(part)); }
        else if (part.kind === "pot") {
          conduct(a, c, 1 / Math.max(part.value * part.turn / 100, 1));
          conduct(c, b, 1 / Math.max(part.value * (1 - part.turn / 100), 1));
        } else if (part.kind === "capacitor" || part.kind === "ecap") {
          if (step > 0) { const g = part.value / step; conduct(a, b, g); flow(a, b, -g * (part.charge || 0)); }
        } else if (part.kind === "led" || part.kind === "diode") diode(part, "forward", a, b, junctionOf(part));
        else if (part.kind === "zener") {
          diode(part, "forward", a, b, silicon);
          diode(part, "back", b, a, { slope: 0.03, start: 0.005 }, part.value);
        } else if (part.kind === "npn" || part.kind === "pnp") {
          // base, collector, emitter. A small base current lets a much bigger collector current through.
          const sign = part.kind === "npn" ? 1 : -1;
          const junction = { slope: 0.02585, start: 1e-14 };
          const [gain, back] = [Number(part.options.gain || 150), 4];
          const vbe = careful(part, "be", sign * (volts[a] - volts[c]), junction);
          const vbc = careful(part, "bc", sign * (volts[a] - volts[b]), junction);
          const [up, down] = [vbe, vbc].map((v) => Math.exp(Math.min(v / junction.slope, 250)));
          const [forward, reverse] = [junction.start * (up - 1), junction.start * (down - 1)];
          const [gf, gr] = [(junction.start / junction.slope) * up + 1e-12, (junction.start / junction.slope) * down + 1e-12];
          const ic = forward - reverse * (1 + 1 / back);
          const ib = forward / gain + reverse / back;
          const wide = gr * (1 + 1 / back);
          const collector = { [a]: gf - wide, rest: -sign * (ic - gf * vbe + wide * vbc) };
          const base = { [a]: gf / gain + gr / back, rest: -sign * (ib - (gf / gain) * vbe - (gr / back) * vbc) };
          table[b][a] += collector[a]; table[b][c] -= gf; table[b][b] += wide; table[b][size] += collector.rest;
          table[a][a] += base[a]; table[a][c] -= gf / gain; table[a][b] -= gr / back; table[a][size] += base.rest;
          table[c][a] -= collector[a] + base[a]; table[c][c] += gf + gf / gain; table[c][b] -= wide - gr / back; table[c][size] -= collector.rest + base.rest;
        } else if (part.kind === "nmos" || part.kind === "pmos") {
          // gate, drain, source. The voltage at the gate opens the way, almost no current goes in there.
          const sign = part.kind === "nmos" ? 1 : -1;
          const k = part.flags.includes("power") ? 8 : 0.2;
          const threshold = Number(part.options.threshold || 1.8);
          const turned = sign * (volts[b] - volts[c]) < 0;
          const [drain, source] = turned ? [c, b] : [b, c];
          const last = part.guess.gate ?? 0;
          const wanted = sign * (volts[a] - volts[source]);
          const vgs = Math.abs(wanted - last) > 0.5 ? last + Math.sign(wanted - last) * 0.5 : wanted;
          if (vgs !== wanted) calm = false;
          part.guess.gate = vgs;
          const vds = sign * (volts[drain] - volts[source]);
          const over = vgs - threshold;
          const [amps, gm, gd] = over <= 0 ? [0, 0, 1e-10] : vds < over ? [k * (over * vds - vds * vds / 2), k * vds, k * (over - vds) + 1e-10] : [k / 2 * over * over, k * over, 1e-7];
          const rest = sign * (amps - gm * vgs - gd * vds);
          table[drain][a] += gm; table[drain][source] -= gm + gd; table[drain][drain] += gd; table[drain][size] -= rest;
          table[source][a] -= gm; table[source][source] += gm + gd; table[source][drain] -= gd; table[source][size] += rest;
          if (sign > 0) diode(part, "body", c, b, silicon); else diode(part, "body", b, c, silicon); // every MOSFET has a diode inside
        }
      }

      // Solve all equations together. Place 0 is ground: it has 0 volts by definition.
      for (let i = 1; i < size; i++) table[i][i] += 1e-11;
      const next = new Array(size).fill(0);
      const rows = table.slice(1).map((row) => row.slice(1));
      const n = size - 1;
      for (let i = 0; i < n; i++) {
        let best = i;
        for (let r = i + 1; r < n; r++) if (Math.abs(rows[r][i]) > Math.abs(rows[best][i])) best = r;
        [rows[i], rows[best]] = [rows[best], rows[i]];
        for (let r = i + 1; r < n; r++) {
          const factor = rows[r][i] / rows[i][i];
          if (factor) for (let col = i; col <= n; col++) rows[r][col] -= factor * rows[i][col];
        }
      }
      for (let i = n - 1; i >= 0; i--) {
        let sum = rows[i][n];
        for (let col = i + 1; col < n; col++) sum -= rows[i][col] * next[col + 1];
        next[i + 1] = sum / rows[i][i];
      }
      const change = Math.max(...next.map((v, i) => Math.abs(v - volts[i])));
      volts = next;
      if (calm && change < 1e-8) break;
    }
    circuit.volts = volts;

    // What every part does now: volts across it, amps through it, watts
    for (const part of working) {
      const [a, b, c] = part.nodes;
      const across = part.kind === "rail" ? volts[a] : volts[a] - volts[b];
      const ohms = ohmsOf(part);
      const through = (v, { slope, start }) => start * (Math.exp(Math.min(v / slope, 250)) - 1);
      let amps = 0, base = 0, voltage = across;
      if (ohms !== null) amps = across / ohms;
      else if (part.kind === "battery" || part.kind === "rail") amps = ((part.value || 0) - across) / innerOhms(part); // what it delivers
      else if (part.kind === "led" || part.kind === "diode") amps = part.fault ? 0 : through(across, junctionOf(part));
      else if (part.kind === "zener") amps = through(across, silicon) - through(-across - part.value, { slope: 0.03, start: 0.005 });
      else if (part.kind === "pot") amps = (volts[a] - volts[c]) / Math.max(part.value * part.turn / 100, 1);
      else if (part.kind === "capacitor" || part.kind === "ecap") { if (step > 0) amps = part.value * (across - (part.charge || 0)) / step; part.charge = across; }
      else if (part.kind === "npn" || part.kind === "pnp") {
        const sign = part.kind === "npn" ? 1 : -1;
        const junction = { slope: 0.02585, start: 1e-14 };
        const [forward, reverse] = [through(sign * (volts[a] - volts[c]), junction), through(sign * (volts[a] - volts[b]), junction)];
        amps = part.fault ? 0 : forward - reverse * 1.25;
        base = part.fault ? 0 : forward / Number(part.options.gain || 150) + reverse / 4;
        voltage = sign * (volts[b] - volts[c]);
      } else if (part.kind === "nmos" || part.kind === "pmos") {
        const sign = part.kind === "nmos" ? 1 : -1;
        const k = part.flags.includes("power") ? 8 : 0.2;
        const [over, vds] = [sign * (volts[a] - volts[c]) - Number(part.options.threshold || 1.8), sign * (volts[b] - volts[c])];
        amps = over <= 0 || vds < 0 ? 0 : vds < over ? k * (over * vds - vds * vds / 2) : k / 2 * over * over;
        voltage = vds;
      }
      part.now = { volts: voltage, amps: Math.abs(amps) < 1e-9 ? 0 : amps, base, watts: Math.abs(voltage * amps) };
    }
    return circuit;
  };

  // A fuse melts when too much current goes through. Then everything has to be calculated again.
  const solveWithFuses = (circuit, step = 0) => {
    solve(circuit, step);
    for (let tries = 0; tries < 4; tries++) {
      const blown = circuit.parts.find((part) => part.kind === "fuse" && !part.blown && Math.abs(part.now.amps) > part.value);
      if (!blown) break;
      blown.blown = true;
      solve(circuit, step);
    }
    return circuit;
  };

  // ==================== WHAT WOULD BREAK ====================
  // Gives back a list of [name of the part, what happens in words]
  const dangers = (circuit) => circuit.parts.filter((part) => part.now).flatMap((part) => {
    const { volts, amps, watts } = part.now;
    const mine = part.name || part.kind;
    const say = (words) => [[mine, words]];
    if (part.kind === "led" && amps > 0.03) return say(`${mine} gets ${amount(amps, "A")}. A normal LED can take about 20 mA, so this one burns out.`);
    if (part.kind === "led" && volts < -5.5) return say(`${mine} is the wrong way round and gets ${amount(-volts, "V")} backwards. Most LEDs can take only about 5 V that way.`);
    if (part.kind === "resistor" && watts > Number(part.options.watts || 0.25) * 1.02) return say(`${mine} turns ${amount(watts, "W")} into heat, but it's made for ${amount(Number(part.options.watts || 0.25), "W")}. It gets hot enough to smoke.`);
    if (part.kind === "battery" && amps > Number(part.options.max || 1)) return say(`${mine} has to deliver ${amount(amps, "A")}. That's a short circuit. Wires and battery get dangerously hot.`);
    if (part.kind === "rail" && amps > Number(part.options.max || 1)) return say(`The ${part.text} supply has to deliver ${amount(amps, "A")}. That's a short circuit.`);
    if (part.kind === "npn" && amps > 0.2) return say(`${mine} carries ${amount(amps, "A")}. A small transistor like this one can take 200 mA.`);
    if (["npn", "pnp"].includes(part.kind) && watts > 0.5) return say(`${mine} turns ${amount(watts, "W")} into heat. It isn't fully switched on, so it gets too hot.`);
    if (part.kind === "ecap" && volts < -1) return say(`${mine} is the wrong way round. A real one gets hot and can burst.`);
    if (part.kind === "ecap" && part.options.max && volts > Number(part.options.max)) return say(`${mine} gets ${amount(volts, "V")}, but it's made for ${part.options.max} V.`);
    if (part.kind === "fuse" && part.blown) return say(`The fuse ${mine} has melted and cut the current. Find the reason before you put in a new one.`);
    return [];
  });

  // ==================== THE DOOR ====================
  // A circuit you can ask questions. settings = { R1: "470", S1: "closed", LDR: 20000, RV1: 30 }
  //   c.amps("D1")   c.volts("R1")   c.volts("A", "B") between two letters   c.watts("R1")
  //   c.when({ LDR: 1000 }) = the same circuit in another situation
  const build = (text, settings = {}, faults = {}, picks = {}) => {
    const circuit = parse(text);
    const find = (name) => {
      const part = circuit.parts.find((one) => one.name === name);
      if (!part) throw new Error(`There is no part called ${name} in this circuit.`);
      return part;
    };
    for (const [name, value] of Object.entries(settings)) {
      const part = circuit.parts.find((one) => one.name === name && one.kind !== "point");
      if (!part) { picks = { ...picks, [name]: value }; continue; } // an answer the student chose, not a part
      if (part.kind === "switch" || part.kind === "button") part.closed = value === "closed" || value === true;
      else if (part.kind === "pot") part.turn = Number(value);
      else if (part.kind === "led") part.flags = [value];
      else if (part.kind === "diode") part.flags = [...part.flags.filter((flag) => flag !== "schottky"), value]; // "schottky" or "silicon"
      else { part.value = typeof value === "number" ? value : read(value); part.text = String(value); }
    }
    Object.entries(faults).forEach(([name, fault]) => { const part = find(name); if (typeof fault === "number") part.value = fault; else part.fault = fault; });
    solveWithFuses(circuit);
    const nodeOf = (letter) => { if (!(letter in circuit.lettered)) throw new Error(`There is no point ${letter}.`); return circuit.lettered[letter]; };
    return {
      circuit, find,
      amps: (name) => find(name).now.amps,
      base: (name) => find(name).now.base,
      watts: (name) => find(name).now.watts,
      volts: (one, two) => (one in circuit.lettered ? circuit.volts[nodeOf(one)] - (two ? circuit.volts[nodeOf(two)] : 0) : find(one).now.volts),
      pick: (name) => (name in settings ? settings[name] : picks[name]),
      dangers: () => dangers(circuit),
      when: (more) => build(text, { ...settings, ...more }, faults, picks)
    };
  };

  // What an ohmmeter shows between two letters. The batteries are taken out, and a tiny current is sent through.
  const ohmsBetween = (circuit, one, two) => {
    const [a, b] = [circuit.lettered[one], circuit.lettered[two]];
    if (a === b) return 0;
    const copy = { ...circuit, volts: null, parts: circuit.parts.filter((part) => !["battery", "rail"].includes(part.kind)).map((part) => ({ ...part, guess: {}, nodes: part.nodes.map((node) => (node === 0 ? circuit.size : node)) })) };
    // A source of 0.2 V: too little to wake up diodes and transistors, as in a real meter
    const [red, black] = [a || circuit.size, b || circuit.size];
    const source = { kind: "battery", value: 0.2, points: [], nodes: [red, black], options: { inside: 1000 }, flags: [], guess: {} };
    copy.parts.push(source);
    // The black probe becomes the place with 0 volts
    copy.size = circuit.size + 1;
    copy.parts.forEach((part) => { part.nodes = part.nodes.map((node) => (node === black ? 0 : node)); });
    solve(copy);
    const { volts, amps } = source.now;
    return amps < 1e-8 ? Infinity : volts / amps;
  };

  MB.circuit = { parse, build, solve: solveWithFuses, dangers, read, amount, ledColor, ohmsBetween };
})();
