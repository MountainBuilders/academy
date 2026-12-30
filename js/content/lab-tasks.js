// lab-tasks.js = the practice tasks of the Circuit Lab (#/lab).
//
// HOW TO ADD ONE: copy a task, give it a new id, and change
//   group     where it stands in the list
//   start     the circuit that's already on the board (how circuits are written: js/services/circuit-solver.js)
//   goals     what gets checked: [what must be true, (c, lab) => true or false, what to say if it isn't]
//             c = the circuit. lab.of("led") = all LEDs, lab.shines(led) = is it safely lit?
//             lab.when({ S1: "closed" }, { D1: "open" }) = the same circuit in another situation, or with a broken part
//             lab.after(seconds, { S1: "open" }) = time passes after a switch was moved
//   solution  a circuit that works. #/check tries it, and also makes sure that the start does NOT pass.
window.MB = window.MB || {};

(() => {
  // ==================== WHAT GOALS CAN ASK ====================
  const helpers = (text) => {
    const c = MB.circuit.build(text);
    const lab = {
      of: (...kinds) => c.circuit.parts.filter((part) => kinds.includes(part.kind)).map((part) => part.name),
      when: (settings, faults) => MB.circuit.build(text, settings, faults),
      shines: (name, one = c) => one.amps(name) >= 0.003 && one.amps(name) <= 0.03,
      dark: (name, one = c) => one.amps(name) < 0.0005,
      // Everything has settled, then a switch moves and time passes
      after(seconds, settings) {
        const later = MB.circuit.build(text);
        later.circuit.parts.forEach((part) => { if (part.name in settings) part.closed = settings[part.name] === "closed"; });
        for (let i = 0; i < 200; i++) MB.circuit.solve(later.circuit, seconds / 200);
        return later;
      },
      // All ways to set the switches and buttons: [{ S1: "open", S2: "open" }, ...]
      ways() {
        const names = lab.of("switch", "button");
        return Array.from({ length: 2 ** names.length }, (_, n) => Object.fromEntries(names.map((name, i) => [name, n >> i & 1 ? "closed" : "open"])));
      }
    };
    return [c, lab];
  };
  const calm = ["Nothing gets too hot", (c) => c.dangers().length === 0, (c) => c.dangers()[0]?.[1] || ""];
  const oneLed = (c, lab) => lab.of("led").some((name) => lab.shines(name));
  const ledSwitch = (wanted) => (c, lab) => {
    const [led] = lab.of("led"), ways = lab.of("switch", "button").length === 2 ? lab.ways() : [];
    return Boolean(led) && ways.length === 4 && ways.every((way) => (wanted(Object.values(way).filter((one) => one === "closed").length) ? lab.shines(led, lab.when(way)) : lab.dark(led, lab.when(way))));
  };

  // Every circuit here is only text. Nothing is ever built for real.
  MB.labTasks = [
    // ---------- START HERE ----------
    {
      id: "first-light", group: "Start here", title: "Close the loop",
      task: "The battery and the lamp aren't connected yet. Draw **two wires**, so the current can leave the battery, go through the lamp and come back.",
      hint: "Choose *Wire*. One wire joins the two upper ends, the other one joins the two lower ends.",
      start: "battery 3,2 3,8 B1 9V\nlamp 11,2 11,8 L1 100",
      goals: [["The lamp shines", (c, lab) => lab.of("lamp").some((name) => c.watts(name) > 0.05), "The lamp is still dark. The loop has to be closed on both sides."], calm],
      solution: "battery 3,2 3,8 B1 9V\nlamp 11,2 11,8 L1 100\nwire 3,2 11,2\nwire 3,8 11,8"
    },
    {
      id: "switch-it", group: "Start here", title: "On and off",
      task: "Close the gap at the top with a **switch**, so you can turn the lamp on and off.",
      hint: "Choose *Switch*, then click the two loose ends at the top. Click the switch to flip it.",
      start: "battery 3,2 3,8 B1 9V\nlamp 12,2 12,8 L1 100\nwire 3,8 12,8\nwire 3,2 6,2\nwire 9,2 12,2",
      goals: [
        ["There's a switch", (c, lab) => lab.of("switch", "button").length > 0, "Put a switch on the board first."],
        ["Closed, the lamp shines", (c, lab) => { const [s] = lab.of("switch", "button"); return Boolean(s) && lab.when({ [s]: "closed" }).watts("L1") > 0.05; }, "With the switch closed, the lamp should shine."],
        ["Open, the lamp is dark", (c, lab) => { const [s] = lab.of("switch", "button"); return Boolean(s) && lab.when({ [s]: "open" }).watts("L1") < 0.001; }, "With the switch open, the lamp should be dark. Is there a second way around the switch?"]
      ],
      solution: "battery 3,2 3,8 B1 9V\nlamp 12,2 12,8 L1 100\nwire 3,8 12,8\nwire 3,2 6,2\nwire 9,2 12,2\nswitch 6,2 9,2 S1 open"
    },
    {
      id: "too-bright", group: "Start here", title: "Save the LED",
      task: "This LED gets far too much current. Click the **resistor** and choose a value that gives the LED between **5 and 20 mA**.",
      hint: "The LED takes about 2 V of the 9 V, so 7 V are left for the resistor. `7 V / 0.015 A` is about 470 Ω.",
      start: "battery 3,2 3,8 B1 9V\nresistor 3,2 11,2 R1 47\nled 11,2 11,8 D1 red\nwire 3,8 11,8",
      goals: [["The LED gets 5 to 20 mA", (c, lab) => lab.of("led").some((name) => c.amps(name) >= 0.005 && c.amps(name) <= 0.0205), (c) => `Now it's ${MB.circuit.amount(Math.max(...c.circuit.parts.filter((part) => part.kind === "led").map((part) => part.now.amps), 0), "A")}.`], calm],
      solution: "battery 3,2 3,8 B1 9V\nresistor 3,2 11,2 R1 470\nled 11,2 11,8 D1 red\nwire 3,8 11,8"
    },
    {
      id: "own-led", group: "Start here", title: "Your first own circuit",
      task: "The board is empty. Build a circuit with a **battery**, a **resistor** and an **LED** that shines safely.",
      hint: "One loop: plus of the battery, resistor, LED, minus of the battery. The first click on an LED is its plus side.",
      start: "",
      goals: [["An LED shines safely (3 to 30 mA)", oneLed, "No LED shines yet. Is the loop closed, and is the LED the right way round?"], calm],
      solution: "battery 3,2 3,8 B1 9V\nresistor 3,2 11,2 R1 470\nled 11,2 11,8 D1 green\nwire 3,8 11,8"
    },
    // ---------- FIND THE FAULT ----------
    {
      id: "backwards", group: "Find the fault", title: "Why is it dark?",
      task: "Everything is connected, but the LED stays dark. Find the fault and repair it.",
      hint: "An LED lets current through in one direction only. *Turn around* helps.",
      start: "battery 3,2 3,8 B1 5V\nresistor 3,2 11,2 R1 220\nled 11,8 11,2 D1 green\nwire 3,8 11,8",
      goals: [["The LED shines", oneLed, "It's still dark. Follow the current from plus to minus: which part doesn't let it through?"], calm],
      solution: "battery 3,2 3,8 B1 5V\nresistor 3,2 11,2 R1 220\nled 11,2 11,8 D1 green\nwire 3,8 11,8"
    },
    {
      id: "short", group: "Find the fault", title: "The wire that shouldn't be there",
      task: "The battery gets dangerously hot and the LED is dark. One wire is wrong. Find it and **delete** it.",
      hint: "Look for a way from plus to minus that goes through no part at all.",
      start: "battery 3,1 3,9 B1 9V\nwire 3,1 7,1\nresistor 7,1 13,1 R1 470\nled 13,1 13,9 D1 red\nwire 3,9 13,9\nwire 7,1 7,9",
      goals: [calm, ["The LED shines", oneLed, "The LED is still dark."]],
      solution: "battery 3,1 3,9 B1 9V\nwire 3,1 7,1\nresistor 7,1 13,1 R1 470\nled 13,1 13,9 D1 red\nwire 3,9 13,9"
    },
    {
      id: "gap", group: "Find the fault", title: "The hidden gap",
      task: "Both LEDs should shine, but one is dark. Use the **red and black probe** to find out where the voltage stops, and close the gap.",
      hint: "Leave the black probe at the minus side of the battery. Walk with the red one along the top wire. Where does it stop showing 9 V?",
      start: "battery 2,1 2,9 B1 9V\nwire 2,1 7,1\nresistor 7,1 7,5 R1 470\nled 7,5 7,9 D1 red\nwire 7,1 10,1\nwire 11,1 14,1\nresistor 14,1 14,5 R2 470\nled 14,5 14,9 D2 green\nwire 2,9 14,9",
      goals: [["Both LEDs shine", (c, lab) => lab.of("led").length >= 2 && lab.of("led").every((name) => lab.shines(name)), "One LED is still dark."], calm],
      solution: "battery 2,1 2,9 B1 9V\nwire 2,1 7,1\nresistor 7,1 7,5 R1 470\nled 7,5 7,9 D1 red\nwire 7,1 10,1\nwire 11,1 14,1\nwire 10,1 11,1\nresistor 14,1 14,5 R2 470\nled 14,5 14,9 D2 green\nwire 2,9 14,9"
    },
    // ---------- BUILD ----------
    {
      id: "side-by-side", group: "Build", title: "Two lights that don't need each other",
      task: "Add a second LED, so that **both** shine. If one of them breaks, the other one has to go on shining.",
      hint: "Side by side (in parallel): the second LED gets its own resistor and its own way from plus to minus.",
      start: "battery 2,1 2,9 B1 9V\nwire 2,1 7,1\nresistor 7,1 7,5 R1 470\nled 7,5 7,9 D1 red\nwire 2,9 7,9",
      goals: [
        ["Two LEDs shine", (c, lab) => lab.of("led").filter((name) => lab.shines(name)).length >= 2, "Two LEDs have to shine at the same time."],
        ["If one breaks, the others stay on", (c, lab) => { const leds = lab.of("led"); return leds.length >= 2 && leds.every((broken) => { const rest = lab.when({}, { [broken]: "open" }); return leds.filter((name) => name !== broken).every((name) => lab.shines(name, rest)); }); }, "When one LED breaks, another one goes dark or gets too much. Give each LED its own way."],
        calm
      ],
      solution: "battery 2,1 2,9 B1 9V\nwire 2,1 7,1\nresistor 7,1 7,5 R1 470\nled 7,5 7,9 D1 red\nwire 2,9 7,9\nwire 7,1 12,1\nresistor 12,1 12,5 R2 470\nled 12,5 12,9 D2 blue\nwire 7,9 12,9"
    },
    {
      id: "share", group: "Build", title: "Three volts out of nine",
      task: "Use **resistors** to divide the 9 V, so that the voltmeter V1 shows about **3 V** (2.7 to 3.3).",
      hint: "Two resistors in a row share the volts. The lower one has to be half as big as the upper one, for example 22 kΩ and 10 kΩ.",
      start: "battery 2,1 2,9 B1 9V\nwire 2,1 8,1\nwire 2,9 8,9\nvoltmeter 12,5 12,9 V1\nwire 8,5 12,5\nwire 8,9 12,9",
      goals: [["The voltmeter shows about 3 V", (c, lab) => lab.of("voltmeter").some((name) => c.volts(name) >= 2.7 && c.volts(name) <= 3.3), (c) => `Now it shows ${MB.circuit.amount(c.circuit.parts.find((part) => part.kind === "voltmeter")?.now.volts || 0, "V")}.`], ["There's still a 9 V battery", (c, lab) => lab.of("battery").every((name) => c.find(name).value === 9), "The battery has to stay at 9 V. That would be too easy."], calm],
      solution: "battery 2,1 2,9 B1 9V\nwire 2,1 8,1\nwire 2,9 8,9\nvoltmeter 12,5 12,9 V1\nwire 8,5 12,5\nwire 8,9 12,9\nresistor 8,1 8,5 R1 22k\nresistor 8,5 8,9 R2 10k"
    },
    {
      id: "dimmer", group: "Build", title: "A dimmer",
      task: "Add a **knob**, so you can turn the LED from bright (8 mA or more) to nearly dark (2 mA or less). It must never get more than 20 mA.",
      hint: "Put the knob in line with R1. Connect only the middle leg and one end leg. R1 stays, because it protects the LED when the knob is at zero.",
      start: "battery 2,1 2,9 B1 9V\nresistor 2,1 6,1 R1 470\nled 13,4 13,9 D1 yellow\nwire 2,9 13,9",
      goals: [
        ["There's a knob", (c, lab) => lab.of("pot").length > 0, "Put a knob on the board."],
        ["It goes from bright to nearly dark", (c, lab) => { const [knob] = lab.of("pot"), [led] = lab.of("led"); if (!knob || !led) return false; const amps = [1, 100].map((at) => lab.when({ [knob]: at }).amps(led)); return Math.max(...amps) >= 0.008 && Math.min(...amps) <= 0.002; }, "Turning the knob from one end to the other doesn't change enough."],
        ["Never more than 20 mA", (c, lab) => { const [knob] = lab.of("pot"), [led] = lab.of("led"); return Boolean(knob && led) && [1, 25, 50, 75, 100].every((at) => lab.when({ [knob]: at }).amps(led) <= 0.0205); }, "At one end of the knob, the LED gets too much."]
      ],
      solution: "battery 2,1 2,9 B1 9V\nresistor 2,1 6,1 R1 470\nled 13,4 13,9 D1 yellow\nwire 2,9 13,9\npot 6,1 6,3 7,2 RV1 10k\nwire 7,2 13,2 13,4"
    },
    {
      id: "both-hands", group: "Build", title: "Both buttons at once",
      task: "Some machines only start when both hands are on a button. Build a circuit with **two buttons**: the LED shines only while **both** are pressed.",
      hint: "In a row, the current needs both of them.",
      start: "battery 2,2 2,8 B1 9V\nresistor 12,2 12,5 R1 470\nled 12,5 12,8 D1 green\nwire 2,8 12,8",
      goals: [["There are two buttons (or switches)", (c, lab) => lab.of("switch", "button").length === 2, "It needs exactly two."], ["The LED shines only with both", ledSwitch((pressed) => pressed === 2), "Try all four ways: none, only the first, only the second, both."]],
      solution: "battery 2,2 2,8 B1 9V\nresistor 12,2 12,5 R1 470\nled 12,5 12,8 D1 green\nwire 2,8 12,8\nbutton 2,2 7,2 S1 open\nbutton 7,2 12,2 S2 open"
    },
    {
      id: "either-door", group: "Build", title: "Two doors, one bell",
      task: "A house has two doors, and each one has a button. Build a circuit where the LED shines when **one or both** buttons are pressed.",
      hint: "Side by side, the current can choose its way.",
      start: "battery 2,2 2,8 B1 9V\nresistor 12,2 12,5 R1 470\nled 12,5 12,8 D1 blue\nwire 2,8 12,8",
      goals: [["There are two buttons (or switches)", (c, lab) => lab.of("switch", "button").length === 2, "It needs exactly two."], ["The LED shines with either one", ledSwitch((pressed) => pressed > 0), "Try all four ways: none, only the first, only the second, both."]],
      solution: "battery 2,2 2,8 B1 9V\nresistor 12,2 12,5 R1 470\nled 12,5 12,8 D1 blue\nwire 2,8 12,8\nbutton 2,2 12,2 S1 open\nwire 2,2 2,0\nbutton 2,0 12,0 S2 open\nwire 12,0 12,2"
    },
    // ---------- DESIGN ----------
    {
      id: "guard", group: "Design", title: "Survive a battery the wrong way round",
      task: "Somebody will put in the battery backward. Then this LED gets 9 V the wrong way and breaks. Add **one part** that protects it.",
      hint: "A diode next to the LED, pointing the other way, takes over the current when the battery is reversed.",
      start: "battery 2,2 2,8 B1 9V\nresistor 2,2 9,2 R1 470\nled 9,2 9,8 D1 red\nwire 2,8 9,8",
      goals: [["Normally, the LED shines", oneLed, "With the battery the right way round, the LED has to shine."], ["With the battery backward, nothing breaks", (c, lab) => lab.of("battery").length > 0 && lab.when(Object.fromEntries(lab.of("battery").map((name) => [name, -c.find(name).value]))).dangers().length === 0, (c) => "With the battery backward, the LED still gets too many volts the wrong way."], calm],
      solution: "battery 2,2 2,8 B1 9V\nresistor 2,2 9,2 R1 470\nled 9,2 9,8 D1 red\nwire 2,8 9,8\nwire 9,2 12,2\ndiode 12,8 12,2 D2\nwire 9,8 12,8"
    },
    {
      id: "night-light", group: "Design", title: "A night light",
      task: "The LED should shine **in the dark** and be off in **bright light**. The light sensor and the transistor are already there. Find out where R1 has to go, and choose its value.",
      hint: "R1 goes from plus to the place where the light sensor and the transistor meet. In the dark, the sensor blocks, and the current of R1 has to go into the transistor. Try 100 kΩ.",
      start: "battery 1,1 1,9 B1 9V\nwire 1,1 12,1\nldr 5,5 5,9 LDR1 200000 light=0\nwire 5,5 11,5\nnpn 11,5 12,4 12,6 Q1\nresistor 12,1 12,2.5 R2 470\nled 12,2.5 12,4 D1 white\nwire 12,6 12,9\nwire 1,9 12,9",
      goals: [
        ["In the dark, the LED shines", (c, lab) => { const [eye] = lab.of("ldr"), [led] = lab.of("led"); return Boolean(eye && led) && lab.shines(led, lab.when({ [eye]: 200000 })); }, "In the dark, the LED should shine. Does the transistor get a current at its first leg?"],
        ["In bright light, it's off", (c, lab) => { const [eye] = lab.of("ldr"), [led] = lab.of("led"); return Boolean(eye && led) && lab.dark(led, lab.when({ [eye]: 500 })); }, "In bright light, the LED should be off. A bigger R1 helps."],
        ["Nothing gets too hot, day or night", (c, lab) => { const [eye] = lab.of("ldr"); return Boolean(eye) && [500, 200000].every((ohms) => lab.when({ [eye]: ohms }).dangers().length === 0); }, "One part gets too much."]
      ],
      solution: "battery 1,1 1,9 B1 9V\nwire 1,1 12,1\nldr 5,5 5,9 LDR1 200000 light=0\nwire 5,5 11,5\nnpn 11,5 12,4 12,6 Q1\nresistor 12,1 12,2.5 R2 470\nled 12,2.5 12,4 D1 white\nwire 12,6 12,9\nwire 1,9 12,9\nresistor 5,1 5,5 R1 100k"
    },
    {
      id: "small-finger", group: "Design", title: "A weak button, a strong motor",
      task: "This little button can only carry **5 mA**, but the motor needs about 90 mA. Use a **transistor**, so the button only gives the order. The motor also needs a **diode** that catches its spike when it's switched off.",
      hint: "Button and a resistor of 4.7 kΩ to the first leg of an NPN transistor. The motor sits between plus and the upper leg. The diode sits next to the motor and points toward plus.",
      start: "battery 1,1 1,9 B1 9V\nwire 1,1 13,1\nbutton 3,1 3,5 S1 open\nmotor 13,1 13,5 M1 100\nwire 1,9 13,9",
      goals: [
        ["Pressed, the motor turns", (c, lab) => { const [s] = lab.of("button", "switch"); return Boolean(s) && lab.when({ [s]: "closed" }).amps("M1") > 0.06; }, "With the button pressed, the motor should get 60 mA or more."],
        ["Not pressed, it stands still", (c, lab) => { const [s] = lab.of("button", "switch"); return Boolean(s) && Math.abs(lab.when({ [s]: "open" }).amps("M1")) < 0.001; }, "With the button open, the motor should stop."],
        ["The button carries less than 5 mA", (c, lab) => { const [s] = lab.of("button", "switch"); return Boolean(s) && lab.of("npn", "pnp", "nmos").length > 0 && Math.abs(lab.when({ [s]: "closed" }).amps(s)) < 0.005; }, "Too much current goes through the button, or there's no transistor yet."],
        ["A diode catches the spike", (c) => { const motor = c.find("M1").nodes; return c.circuit.parts.some((part) => part.kind === "diode" && part.nodes[0] === motor[1] && part.nodes[1] === motor[0]); }, "Put a diode right next to the motor. It has to point toward plus, so it blocks in normal work."]
      ],
      solution: "battery 1,1 1,9 B1 9V\nwire 1,1 13,1\nbutton 3,1 3,5 S1 open\nmotor 13,1 13,5 M1 100\nwire 1,9 13,9\nresistor 3,5 8,5 R1 4.7k\nwire 8,5 8,6 12,6\nnpn 12,6 13,5 13,7 Q1\nwire 13,7 13,9\nwire 13,1 15,1\nwire 13,5 15,5\ndiode 15,5 15,1 D1"
    },
    {
      id: "slow-goodbye", group: "Design", title: "A light that says goodbye slowly",
      task: "When you open the switch, the LED should **fade out** instead of going dark at once: one second later it still glows, and after 20 seconds it's dark.",
      hint: "A big capacitor (1000 µF) stores energy. Put it behind the switch, from the upper wire to minus, before the resistor. Mind its plus side.",
      start: "battery 2,1 2,9 B1 9V\nswitch 2,1 6,1 S1 closed\nwire 6,1 12,1\nresistor 12,1 12,5 R1 1k\nled 12,5 12,9 D1 red\nwire 2,9 12,9",
      goals: [
        ["Closed, the LED shines", (c, lab) => { const [s] = lab.of("switch"), [led] = lab.of("led"); return Boolean(s && led) && lab.shines(led, lab.when({ [s]: "closed" })); }, "Close the switch: the LED should shine."],
        ["One second after opening, it still glows", (c, lab) => { const [s] = lab.of("switch"), [led] = lab.of("led"); return Boolean(s && led) && c.find(s).closed && lab.after(1, { [s]: "open" }).amps(led) > 0.001; }, "It goes dark too fast. (Leave the switch closed when you press Check, so the capacitor is full.)"],
        ["After 20 seconds, it's dark", (c, lab) => { const [s] = lab.of("switch"), [led] = lab.of("led"); return Boolean(s && led) && lab.after(20, { [s]: "open" }).amps(led) < 0.0003; }, "It glows too long. Take a smaller capacitor or a smaller resistor."],
        calm
      ],
      solution: "battery 2,1 2,9 B1 9V\nswitch 2,1 6,1 S1 closed\nwire 6,1 12,1\nresistor 12,1 12,5 R1 1k\nled 12,5 12,9 D1 red\nwire 2,9 12,9\necap 8,1 8,9 C1 1000u"
    }
  ];

  // Checks a circuit against the goals of a task. Gives back what MB.testList shows.
  MB.checkLabTask = (task, text) => {
    const [c, lab] = helpers(text);
    return task.goals.map(([name, isTrue, message]) => {
      let passed = false;
      try { passed = isTrue(c, lab) === true; } catch { passed = false; } // a part the goal asks for was deleted
      let words = "Not yet.";
      try { words = (typeof message === "function" ? message(c) : message) || words; } catch { /* keep "Not yet." */ }
      return { name, passed, message: words };
    });
  };
})();
