// elevator-sim.js = a small elevator to play with. It shows how calls, doors and the safety chain work together.
//   MB.elevatorSim({ floors: 5, faults: true })     faults = switches that open the safety chain
// It's a model for learning. A real controller watches far more signals, and all of them twice.
window.MB = window.MB || {};

(() => {
  const { el, draw } = MB;
  const FLOOR = 74, TOP = 34;

  MB.elevatorSim = ({ floors = 5, faults = true } = {}) => {
    const all = Array.from({ length: floors }, (_, i) => i + 1);
    const calls = { car: new Set(), up: new Set(), down: new Set() };
    let at = 1, speed = 0, way = 0, door = 0, state = "idle", wait = 0, timer = null, log = [];
    const chain = { lock: false, speed: false, stop: false }; // true = this contact is open
    let blocked = false, latched = false;
    const isBroken = () => chain.lock || chain.speed || chain.stop || latched;

    const picture = el("div", { class: "elevator-shaft" }), panel = el("div", { class: "elevator-panel stack" });
    const status = el("p", { class: "elevator-state", role: "status" }), list = el("ol", { class: "elevator-log" });
    const node = el("div", { class: "bench" }, el("div", { class: "elevator" }, picture, panel));
    const say = (words) => { if (log[0] === words) return; log = [words, ...log].slice(0, 6); MB.fill(list, log.map((one) => el("li", null, one))); };

    // ---------- THE DECISIONS ----------
    const anyCall = (test) => all.some((n) => test(n) && (calls.car.has(n) || calls.up.has(n) || calls.down.has(n)));
    // Collective control: keep going in one direction while there are calls ahead, then turn around
    const chooseWay = () => {
      const above = anyCall((n) => n > at + 0.01), below = anyCall((n) => n < at - 0.01);
      if (way > 0 && above) return 1;
      if (way < 0 && below) return -1;
      return above ? 1 : below ? -1 : 0;
    };
    const stopsHere = (n) => {
      if (calls.car.has(n)) return true;
      if (calls[way > 0 ? "up" : "down"].has(n)) return true;
      const ahead = anyCall((other) => (way > 0 ? other > n : other < n));
      return !ahead && (calls.up.has(n) || calls.down.has(n));
    };
    const answer = (n) => {
      calls.car.delete(n);
      const next = chooseWay();
      if (next >= 0) calls.up.delete(n);
      if (next <= 0) calls.down.delete(n);
      if (next === 0) { calls.up.delete(n); calls.down.delete(n); }
    };

    // ---------- ONE SMALL STEP IN TIME ----------
    const step = (dt) => {
      if (isBroken()) {
        if (state !== "stopped") { say(speed ? "The safety chain opened. Motor off, brake on. The car stands still." : "The safety chain is open. The car isn't allowed to move."); state = "stopped"; speed = 0; }
        return;
      }
      if (state === "stopped") { state = "idle"; way = chooseWay(); }
      if (state === "idle") {
        const here = Math.round(at), level = Math.abs(at - here) < 0.01;
        if (level && (calls.car.has(here) || calls.up.has(here) || calls.down.has(here))) { at = here; state = "opening"; say(`Doors open at floor ${here}.`); return; }
        way = level ? chooseWay() : way || 1;
        if (way || !level) { state = "moving"; say(`Doors closed and locked. The car goes ${way > 0 ? "up" : "down"}.`); }
      } else if (state === "moving") {
        const goal = way > 0 ? all.find((n) => n > at - 0.01 && stopsHere(n)) : [...all].reverse().find((n) => n < at + 0.01 && stopsHere(n));
        const target = goal ?? (way > 0 ? Math.ceil(at) : Math.floor(at));
        const left = Math.abs(target - at);
        speed = Math.min(0.9, speed + dt * 0.9, Math.max(0.07, left * 1.4)); // speeds up gently, slows down before the floor
        const move = Math.min(left, speed * dt);
        at += Math.sign(target - at) * move;
        if (Math.abs(target - at) < 0.004) { at = target; speed = 0; state = "opening"; say(`Level with floor ${target}. Brake on, doors open.`); }
      } else if (state === "opening") {
        answer(Math.round(at));
        door = Math.min(1, door + dt * 0.9);
        if (door === 1) { state = "open"; wait = 2.2; }
      } else if (state === "open") {
        answer(Math.round(at));
        if (blocked) { wait = 1; say("Something is in the doorway. The doors stay open."); } else wait -= dt;
        if (wait <= 0) state = "closing";
      } else if (state === "closing") {
        if (blocked) { state = "opening"; say("The light curtain saw something. The doors open again."); return; }
        door = Math.max(0, door - dt * 0.7);
        if (door === 0) { state = "idle"; way = chooseWay(); if (!way) say("Doors closed. The car waits for a call."); }
      }
    };

    // ---------- THE PICTURE ----------
    const words = { idle: "Waiting, doors closed", moving: "Moving", opening: "Doors opening", open: "Doors open", closing: "Doors closing", stopped: "Stopped by the safety chain" };
    const paint = () => {
      const high = TOP + floors * FLOOR + 14, yOf = (floor) => TOP + (floors - floor) * FLOOR + 10;
      const y = yOf(at), other = yOf(floors + 1 - at);
      const gap = 21 * door;
      MB.fill(picture, draw("svg", { viewBox: `0 0 300 ${high}`, width: 300, height: high, role: "img", "aria-label": `Elevator at floor ${Math.round(at)}. ${words[state]}` },
        draw("rect", { x: 96, y: TOP - 6, width: 128, height: high - TOP, fill: "#f6f6f7", stroke: "#0b2a40", "stroke-width": 2 }),
        draw("circle", { cx: 160, cy: 17, r: 13, class: "trade-body", stroke: "#0b2a40" }), draw("path", { d: `M${147},17 V${y} M173,17 H203 V${other}`, class: "trade-line", stroke: "#0b2a40", "stroke-width": 1.6 }),
        draw("rect", { x: 190, y: other, width: 26, height: 50, fill: "#8e8e96" }), draw("text", { x: 203, y: other + 30, class: "trade-text trade-small", "text-anchor": "middle", style: "fill:#fff" }, "CW"),
        all.map((n) => [draw("path", { d: `M20,${yOf(n) + 56} H96`, class: "trade-line", stroke: "#0b2a40", "stroke-width": 2 }), draw("text", { x: 34, y: yOf(n) + 36, class: "trade-text", "text-anchor": "middle" }, n)]),
        draw("rect", { x: 106, y, width: 74, height: 56, class: "trade-body", stroke: state === "stopped" ? "#b3261e" : "#0b2a40" }),
        door > 0 && draw("rect", { x: 143 - gap, y: y + 6, width: gap * 2, height: 48, fill: "#f3e3b4" }),
        draw("path", { d: `M${143 - gap},${y + 6} v48 M${143 + gap},${y + 6} v48 M122,${y + 6} h42 v48 h-42 Z`, class: "trade-line", stroke: "#0b2a40", "stroke-width": 1.6 }),
        blocked && door > 0 && draw("rect", { x: 137, y: y + 36, width: 12, height: 18, fill: "#d9601f" })));
      status.textContent = `Floor ${state === "moving" ? at.toFixed(1) : Math.round(at)}. ${words[state]}.`;
      for (const [key, button] of buttons) button.setAttribute("aria-pressed", String(calls[key.split("-")[0]].has(Number(key.split("-")[1]))));
    };

    // ---------- BUTTONS ----------
    const buttons = new Map();
    const callButton = (kind, n, label, title) => {
      const button = MB.button({ label, kind: "plain", small: true, title, onclick: () => { calls[kind].add(n); say(title); go(); paint(); } });
      buttons.set(`${kind}-${n}`, button);
      return button;
    };
    const faultSwitch = (label, change) => { const box = MB.input({ type: "checkbox" }); box.addEventListener("change", () => { change(box.checked); go(); paint(); }); return el("label", { class: "elevator-fault" }, box, el("span", null, label)); };
    const reset = MB.button({ label: "Mechanic inspected it: reset", kind: "plain", small: true, hidden: true, onclick: () => { latched = false; reset.hidden = true; say("A qualified mechanic found the cause, repaired it and reset the governor."); go(); } });
    MB.fill(panel, status,
      el("h3", null, "Buttons inside the car"), el("div", { class: "row" }, all.map((n) => callButton("car", n, String(n), `Passenger wants floor ${n}.`))),
      el("h3", null, "Buttons in the hallways"), el("div", { class: "elevator-halls" }, [...all].reverse().map((n) => el("div", { class: "row" }, el("span", null, `Floor ${n}`),
        n < floors && callButton("up", n, "Up", `Somebody on floor ${n} wants to go up.`), n > 1 && callButton("down", n, "Down", `Somebody on floor ${n} wants to go down.`)))),
      el("h3", null, "What happens if..."), el("div", { class: "stack" }, faultSwitch("something stands in the doorway", (on) => { blocked = on; }),
        faults && [faultSwitch("a hoistway door isn't locked", (on) => { chain.lock = on; }), faultSwitch("the stop switch in the pit is pulled", (on) => { chain.stop = on; }),
          faultSwitch("the car goes too fast", (on) => { chain.speed = on; if (on) { latched = true; say("Overspeed: the governor trips. The safeties grip the rails."); } else reset.hidden = !latched; }), reset]),
      el("h3", null, "What the controller did, newest first"), list);

    const go = () => { timer ||= setInterval(() => { if (!node.isConnected) { clearInterval(timer); timer = null; return; } step(0.05); paint(); }, 50); };
    say("The car waits at floor 1.");
    paint();
    // for tests: moves time forward without waiting
    node.play = (seconds) => { for (let t = 0; t < seconds; t += 0.05) step(0.05); paint(); return { at, state, door }; };
    node.call = (kind, n) => calls[kind].add(n);
    node.chain = chain;
    return node;
  };
})();
