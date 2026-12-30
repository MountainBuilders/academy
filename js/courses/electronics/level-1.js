// level-1.js = Electronics, level 1: Foundations of Electronics.
// circuit`...` draws a diagram, code`...` holds the text of a circuit for the workbench. See js/services/circuit-solver.js.
(() => {
  const { code, turn, lessonCircuit: circuit, lessonBreadboard: breadboard, lessonChart: chart } = MB;

  MB.addLevel("electronics", {
    title: "Foundations of Electronics",
    text: "What electricity is, how voltage, current and resistance belong together, and how to read the drawings engineers use. You start from zero.",
    skills: ["Explaining voltage, current, resistance and power", "Calculating with Ohm's law", "Reading circuit diagrams", "Knowing the dangers of electricity"],
    project: "engineering-loop",
    lessons: [
      // ------------------------------------------------------------ LESSON 1.1
      {
        id: "circuit",
        title: "Electricity needs a loop",
        goal: "Explain what moves in a wire, and why a lamp only shines in a closed circuit.",
        minutes: 35,
        words: ["electricity", "electron", "circuit", "conductor", "insulator", "switch", "battery", "short circuit", "lamp", "current"],
        explain: [
          "Every material is full of tiny charged particles called **electrons**. In a copper wire, some of them sit loose and can wander. Connect a battery and they start drifting in one direction. That movement is called **current**.",
          "Current needs a complete loop. It leaves the battery at plus, goes through the lamp and comes back at minus. Such a loop is called a **circuit**. Open it at any place, and the current stops everywhere at the same moment.",
          circuit`
            title A battery, a switch and a lamp make a circuit
            battery 0,0 0,4 B1 9V left
            switch 0,0 5,0 S1 closed
            lamp 5,0 5,4 L1
            wire 5,4 0,4
            arrow 4,5 1,5 "back to minus" below
          `,
          "A **switch** is nothing more than a gap you can open and close.",
          "**Conductors** are materials with loose electrons: copper, aluminum, gold, salt water. **Insulators** hold on to their electrons: plastic, rubber, glass, dry wood, air. A cable uses both. The copper carries the current, the plastic keeps it inside.",
          "**Semiconductors** such as silicon are in between. We can make them conduct or block, and that's how LEDs, transistors and chips work. You'll meet them in level 2.",
          "One thing confuses everybody at first: electrons are negative, so they really drift from minus to plus. When people chose the direction of current, they didn't know that yet. We still draw current from **plus to minus**, all over the world, and all formulas work that way.",
          "What if plus and minus are connected directly, with no lamp in between? That's a **short circuit**. Almost nothing slows the current down, so it gets very big, and the wire and the battery get hot within seconds."
        ],
        why: "Everything you'll design, from a night light to a robot, is a path for current with something useful in the middle. If you can see that path in your head, you can find most faults.",
        safety: "This course happens completely on your screen. Please don't build its circuits with real parts, and never experiment with a wall socket or a device that's plugged in. In a real short circuit, a battery and its wires get hot enough to burn skin or start a fire.",
        demo: {
          text: "This circuit works like a real one. Close S1 and watch both meters. Then open S2 instead of S1.",
          bench: {
            circuit: code`
              battery 0,0 0,4 B1 9V left
              switch 0,0 3,0 S1 open
              ammeter 3,0 6,0 A1
              lamp 6,0 6,4 L1 90 full=0.9
              ammeter 6,4 3,4 A2 below
              switch 3,4 0,4 S2 closed below
            `,
            reads: [["Current before the lamp (A1)", (c) => c.amps("A1"), "A"], ["Current after the lamp (A2)", (c) => c.amps("A2"), "A"]]
          },
          notes: [
            "Both meters show the same number. The lamp doesn't use up the current. It takes energy out of it, and all the electrons flow back to the battery.",
            "It doesn't matter which switch is open. One gap stops the whole loop.",
            "The lamp comes on at once, although electrons drift slowly. The wire is already full of them, like a garden hose full of water: push at one end and it comes out at the other."
          ]
        },
        practice: {
          text: "A flashlight is a complete circuit. Think it through before you open an answer.",
          steps: [
            { task: "Which parts does a flashlight need, and what does each one do?", answer: "The batteries push the current. The switch opens and closes the loop. The LED or bulb turns energy into light. Metal strips inside the case are the wires." },
            { task: "It stays dark. Name three places where the loop could be broken.", answer: "An empty battery, dirt or rust on a contact, a switch that doesn't close, a broken lamp, a battery that isn't pushed in all the way. One gap is enough, so an engineer checks them one after another." },
            { task: "A metal strip inside is broken. What could replace it for a test: a paper clip, a rubber band, aluminum foil or a toothpick?", answer: "The paper clip or the foil, because metal conducts. Rubber and dry wood are insulators." },
            { task: "Somebody puts foil straight across the battery, from plus to minus. What happens to the lamp, and what happens to the battery?", answer: "The foil is a short circuit. Nearly all the current takes the easy way through the foil, so the lamp goes dark, and the battery and the foil get hot. Never try this with a real battery." }
          ]
        },
        exercise: {
          kind: "circuit",
          task: "Set the four switches so that **lamp L1 shines** and **lamp L2 stays dark**. Follow the lines with your finger first and decide. Then click.",
          bench: {
            circuit: code`
              battery 0,0 0,5 B1 9V left
              switch 0,0 3,0 S1 open
              wire 3,0 10,0
              switch 4,0 4,2.5 S2 open
              lamp 4,2.5 4,5 L1 90 full=0.9
              switch 7,0 7,2.5 S3 closed
              lamp 7,2.5 7,5 L2 90 full=0.9
              switch 10,0 10,5 S4 closed
              wire 0,5 10,5
            `,
            reads: [["Current from the battery", (c) => c.amps("B1"), "A"]]
          },
          goals: [
            ["L1 shines", (c) => c.amps("L1") > 0.05, "No useful current goes through L1. Follow the path from plus to minus and look for a gap, or for an easier way around it."],
            ["L2 stays dark", (c) => Math.abs(c.amps("L2")) < 0.001, "L2 still has a closed path from plus to minus."],
            ["There is no short circuit", (c) => c.when({ S1: "closed" }).amps("B1") < 1, "One switch connects plus and minus with nothing in between. That would overheat a real battery."]
          ],
          hints: [
            "Start at the plus side of the battery. Which switch does all the current have to go through first?",
            "Every lamp has a switch in its own branch. Which one belongs to L1?",
            "Look at the branch on the right. What is in the way of the current there?"
          ],
          solution: {
            settings: { S1: "closed", S2: "closed", S3: "open", S4: "open" },
            text: "S1 is the main switch, so it has to be **closed**. S2 is in the branch of L1: **closed**. S3 is in the branch of L2: **open**. S4 connects plus and minus without any lamp, which is a short circuit: **open**."
          }
        },
        quiz: [
          { ask: "A lamp is shining. You cut the wire that leads from the lamp **back** to the battery. What happens?", options: [
            { text: "It keeps shining, because the current has already passed the lamp", why: "The current isn't used up on the way. It needs the complete loop all the time." },
            { text: "It goes out at once", right: true, why: "One gap anywhere stops the current in the whole loop." },
            { text: "It gets a little darker", why: "A gap doesn't slow the current down. It stops it." }
          ] },
          { ask: "Why is the copper in a cable wrapped in plastic?", options: [
            { text: "Plastic is an insulator, so the current stays in the copper", right: true, why: "It also keeps two wires that touch from making a short circuit." },
            { text: "Plastic makes the current faster", why: "Plastic doesn't conduct at all, so it can't help the current along." },
            { text: "Only to keep the copper clean", why: "That's a nice extra, but it isn't the main reason. Touching bare wires could make a short circuit." }
          ] },
          { ask: "What is a short circuit?", options: [
            { text: "A circuit with very short wires", why: "The length doesn't matter. Short wires are perfectly fine." },
            { text: "A circuit with an empty battery", why: "Then hardly any current flows. A short circuit is the opposite." },
            { text: "A path from plus to minus with almost nothing in the way", right: true, why: "Nothing limits the current, so it gets big enough to heat wires and batteries." }
          ] }
        ],
        project: {
          title: "A tester for materials",
          brief: ["Build a tester in the [Circuit Lab](#/lab/electronics/circuit): an LED that shines when something between two open ends conducts.", "In the lab, a resistor plays the material. Copper is a plain **wire**. A pencil lead has about **100 Ω**, salt water about **1 kΩ**, damp skin about **100 kΩ** and dry skin about **1 MΩ**. Wood, plastic and glass are the empty gap.", "R1 protects the LED. You'll calculate it yourself soon. For now, never leave it out."],
          lab: code`
            battery 2,2 2,8 B1 3V
            resistor 2,2 7,2 R1 100
            led 13,2 13,8 D1 red
            wire 2,8 13,8
          `,
          steps: [
            "Open the board. Follow the loop with your eyes, from plus to minus. Where is it open?",
            "Write down a guess for each material: does the LED shine, glow a little or stay dark?",
            "Close the gap with a wire. That's copper. Click the LED and note its current.",
            "Delete the wire (*Undo* works too) and put a resistor into the gap: 100 Ω, 1 kΩ, 100 kΩ and 1 MΩ, one after the other. Note the current each time.",
            "Compare with your guesses. Explain every wrong one in one sentence.",
            "Where would you draw the line between *conducts* and *doesn't conduct*? Give a number and a reason."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 1.2
      {
        id: "volts-amps-ohms",
        title: "Volts, amps and ohms",
        goal: "Use Ohm's law to predict what a circuit will do before you build it.",
        minutes: 45,
        words: ["voltage", "current", "resistance", "ohm", "ohms law", "volt", "ampere", "milliampere", "formula", "calculate"],
        explain: [
          "Three numbers describe every circuit. **Voltage** is the push, measured in volts (V). **Current** is how much flows, measured in amperes (A). **Resistance** is how hard it is to get through, measured in ohms (Ω).",
          "Think of a water tank on a tower with a pipe at the bottom:",
          "| Water | Electricity | Letter and unit |\n|---|---|---|\n| How high the tank is, so how hard the water pushes | Voltage | V, in volts (V) |\n| How much water comes out each second | Current | I, in amperes (A) |\n| How narrow the pipe is | Resistance | R, in ohms (Ω) |",
          "The picture helps, but it has a limit: water runs out of a cut pipe, and current doesn't run out of a cut wire.",
          "**Ohm's law** connects the three: `V = I × R`. Turned around, it answers two more questions: `I = V / R` and `R = V / I`. In words: more push gives more current, and more resistance gives less.",
          circuit`
            title The ammeter sits in the loop, the voltmeter touches two points from outside
            battery 0,0 0,4 B1 9V left
            ammeter 0,0 4,0 A1
            resistor 4,0 4,4 R1 1k
            wire 0,4 4,4
            wire 4,0 7,0
            wire 4,4 7,4
            voltmeter 7,0 7,4 V1
          `,
          "In this drawing, `I = 9 V / 1000 Ω = 0.009 A`. Nobody likes so many zeros, so we say **9 milliamperes** (9 mA). `1 A = 1000 mA` and `1 kΩ = 1000 Ω`.",
          "Put volts, amperes and ohms into the formula, never a mix. There's one handy shortcut: volts divided by **kilo**-ohms gives **milli**amperes. `9 V / 1 kΩ = 9 mA`.",
          "| Typical current | |\n|---|---|\n| An LED | about 10 mA |\n| An Arduino Uno by itself | about 50 mA |\n| A small motor | 100 to 500 mA |\n| A phone while charging | 1 to 3 A |"
        ],
        why: "With these three numbers you can work out what will happen before you connect anything. That's the difference between engineering and hoping.",
        safety: "Voltage pushes, but the current does the harm. Dry skin has a high resistance, so 9 V can't push a dangerous current through a hand. The 120 or 230 V of a wall socket can, and it can kill. That's one reason why everything in this course is simulated.",
        demo: {
          text: "Move the sliders. The line shows how much current the resistor lets through at every voltage. The dot is your circuit.",
          explorer: {
            sliders: [
              { id: "v", label: "Voltage", min: 1, max: 12, step: 0.5, value: 9, unit: "V" },
              { id: "r", label: "Resistance", min: 200, max: 2000, step: 100, value: 1000, unit: "Ω" }
            ],
            chart: ({ v, r }) => ({
              x: { label: "Voltage", unit: "V", max: 12 }, y: { label: "Current", unit: "mA", max: 60 },
              lines: [{ name: `A resistor of ${r} Ω`, points: [[0, 0], [12, 12000 / r]] }, { name: "Your circuit", points: [[v, v * 1000 / r]], dots: true }]
            }),
            reads: ({ v, r }) => [["Voltage", `${v} V`], ["Resistance", `${r} Ω`], ["Current", MB.circuit.amount(v / r, "A")]],
            say: ({ v, r }) => `\`I = V / R = ${v} / ${r} = ${(v / r).toFixed(4)} A\`, which is **${(v * 1000 / r).toFixed(1)} mA**.`
          },
          notes: [
            "Double the voltage and the current doubles. Double the resistance and the current is cut in half.",
            "The line is always straight. A part that behaves like this obeys Ohm's law. An LED doesn't, as you'll see in level 2.",
            "The smaller the resistance, the steeper the line. With almost no resistance it would stand upright: a little push and an enormous current. That's a short circuit."
          ]
        },
        practice: {
          text: "Take a calculator. Write down the formula first, then put in the numbers.",
          steps: [
            { task: "A 9 V battery is connected to a resistor of 450 Ω. How much current flows?", answer: "`I = V / R = 9 / 450 = 0.02 A`. That's **20 mA**." },
            { task: "You want 5 mA from a 5 V supply. Which resistor do you need?", answer: "First 5 mA = 0.005 A. Then `R = V / I = 5 / 0.005 = 1000 Ω`, so **1 kΩ**. If you got 1, you forgot to turn milliamperes into amperes." },
            { task: "0.5 A flows through a lamp of 24 Ω. Which voltage does it work with?", answer: "`V = I × R = 0.5 × 24 = 12 V`." },
            { task: "Now 9 V and a wire of 0.1 Ω. Calculate the current, then ask yourself if you believe it.", answer: "`9 / 0.1 = 90 A`. A small battery can't deliver that. Its own inner resistance limits it to a few amperes, and it gets hot. When a result looks wild, take it as a warning." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: ["Four small circuits, four missing numbers. Watch the units: some answers are in mA, some in Ω, some in V.", "Before you type, ask yourself if the size makes sense."],
          fields: [
            { label: "A 5 V supply and a resistor of 250 Ω. How much current flows?", answer: 20, unit: "mA", help: "Use I = V / R. The result is in amperes, so turn it into milliamperes at the end." },
            { label: "12 V push 40 mA through a part. What is its resistance?", answer: 300, unit: "Ω", help: "Turn 40 mA into amperes first, then divide the voltage by it." },
            { label: "15 mA flow through a resistor of 200 Ω. Which voltage is across it?", answer: 3, unit: "V", help: "Use V = I × R with the current in amperes." },
            { label: "A 3 V battery and a resistor of 1.5 kΩ. How much current flows?", answer: 2, unit: "mA", help: "Volts divided by kilo-ohms gives milliamperes directly." }
          ],
          hints: [
            "Write down what you know, with units, and circle what's missing. That tells you which form of the formula you need.",
            "40 mA is 0.04 A. 15 mA is 0.015 A. 1.5 kΩ is 1500 Ω.",
            "If a result is exactly 1000 times too big or too small, a milli or a kilo got lost."
          ],
          solution: "1. `5 / 250 = 0.02 A = 20 mA`\n2. `12 / 0.04 = 300 Ω`\n3. `0.015 × 200 = 3 V`\n4. `3 / 1500 = 0.002 A = 2 mA`, or with the shortcut `3 V / 1.5 kΩ = 2 mA`"
        },
        quiz: [
          { ask: "You replace a 1 kΩ resistor with one of 2 kΩ. The battery stays the same. What happens to the current?", options: [
            { text: "It doubles", why: "More resistance makes it harder to get through, so less current flows." },
            { text: "It stays the same, because the battery decides", why: "The battery decides the voltage. How much current flows depends on the resistance too." },
            { text: "It's cut in half", right: true, why: "I = V / R. Twice the resistance gives half the current." }
          ] },
          { ask: "Your calculator says `9 / 330 = 0.027`. What does that mean?", options: [
            { text: "27 mA", right: true, why: "The formula gives amperes. 0.027 A is 27 thousandths of an ampere." },
            { text: "0.027 mA", why: "The formula gives amperes if you put in volts and ohms." },
            { text: "27 A", why: "That would melt thin wires. 0.027 is far less than 1." }
          ] },
          { ask: "Which sentence about voltage is right?", options: [
            { text: "It's the number of electrons that flow past each second", why: "That's current." },
            { text: "It's the push between two points", right: true, why: "That's why you always measure voltage between two points and never at one point alone." },
            { text: "It's the energy that a battery can store", why: "A tiny 9 V battery and a car battery have a similar voltage, but very different energy." }
          ] }
        ],
        project: {
          title: "Predict, then check",
          brief: ["Engineers don't trust a formula because somebody says so. They predict a number, measure and compare.", "Do the same with five resistors in the [Circuit Lab](#/lab/electronics/volts-amps-ohms). The current meter A1 is already in the loop."],
          lab: code`
            battery 2,2 2,8 B1 9V
            ammeter 2,2 7,2 A1
            resistor 12,2 12,8 R1 10k
            wire 7,2 12,2
            wire 2,8 12,8
          `,
          steps: [
            "Make a table with three columns in your report: resistor, predicted current, measured current.",
            "Fill in your predictions for 470 Ω, 1 kΩ, 2.2 kΩ, 4.7 kΩ and 10 kΩ before you measure anything.",
            "Click R1, choose each value, then click A1 and read the current. Fill in the last column.",
            "Change the battery to 5 V. Predict and measure two of them again.",
            "Now try 100 Ω with 9 V. The lab warns you. Calculate the watts and explain the warning.",
            "Write one sentence: how close were you, and what explains a difference?"
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 1.3
      {
        id: "power-ac-dc",
        title: "Power, heat, AC and DC",
        goal: "Work out how hot a part gets, how long a battery lasts, and what comes out of a socket.",
        minutes: 45,
        words: ["power", "watt", "heat", "ac", "dc", "alternating current", "direct current", "mah", "battery life", "power supply", "charger"],
        explain: [
          "**Power** is how much energy is used each second. It's measured in watts (W), and the formula is short: `P = V × I`.",
          "A resistor turns all its power into heat. The usual small ones can take **a quarter of a watt** (0.25 W). Above that they get too hot to touch, then they turn brown, then they smell, and then they're gone.",
          "Together with Ohm's law you get two more forms: `P = V² / R` and `P = I² × R`. Use the one that fits the numbers you have.",
          "An example: 5 V across 100 Ω. The current is `5 / 100 = 0.05 A` and the power `5 × 0.05 = 0.25 W`. That's exactly the limit, so it's a bad design. Engineers like to stay below **half** of a limit.",
          "Batteries tell you how long they last in **milliampere-hours** (mAh). 2000 mAh can give 20 mA for about `2000 / 20 = 100 hours`. In real life it's less, because the voltage sinks while the battery empties.",
          "Now to the two kinds of electricity. **DC** (direct current) always flows the same way. Batteries, USB and solar panels give DC, and electronics runs on it. **AC** (alternating current) changes its direction all the time: 60 times a second in North America, 50 times in Europe and most of the world. AC comes out of wall sockets, because its voltage is easy to change and that makes it practical over long distances.",
          chart({ x: { label: "Time", unit: "ms", max: 50 }, y: { label: "Voltage", unit: "V", min: -6, max: 6 }, title: "DC and AC with 60 Hz", lines: [{ name: "DC, 5 V", of: () => 5 }, { name: "AC, 60 times a second", of: (t) => 5 * Math.sin(2 * Math.PI * 60 * t / 1000) }] }),
          "The black box of a charger is a **power supply**. It turns dangerous AC from the wall into a low, steady DC voltage. Nobody should ever open one. What's inside can kill, even after the plug was pulled."
        ],
        why: "Parts don't burn because of volts or amperes alone. They burn because of watts. Check the power, and your designs stay cool.",
        safety: "Wall power can kill. Parts inside a power supply can stay charged even after the plug was pulled, so nobody but a trained person should ever open one. If a real device gets very hot, smells or smokes, switch it off if you can do that safely, stay away from it and tell an adult.",
        demo: {
          text: "One resistor on an adjustable supply. Find out which combinations are safe and which would smoke.",
          bench: {
            circuit: code`
              battery 0,0 0,4 B1 9V left
              ammeter 0,0 4,0 A1
              resistor 4,0 4,4 R1 330
              wire 0,4 4,4
            `,
            controls: [turn.volts("B1", "Supply", 1, 12, 0.5), { part: "R1", label: "Resistor R1 (¼ W)", options: ["47", "100", "220", "330", "1k", "4.7k"] }],
            start: { B1: 9, R1: "330" },
            reads: [["Current", (c) => c.amps("R1"), "A"], ["Power in R1", (c) => c.watts("R1"), "W"], ["Part of its limit", (c) => `${Math.round(c.watts("R1") / 0.25 * 100)} %`]]
          },
          notes: [
            "At 9 V, a resistor of 330 Ω is right at its limit. It works, but it gets very hot.",
            "Double the voltage and the power is four times as big, because the current doubles too.",
            "Bigger resistors get less hot at the same voltage. That surprises many people."
          ]
        },
        practice: {
          text: "You have a box of ¼ W resistors. Decide what you can do with them.",
          steps: [
            { task: "220 Ω at 5 V: how many watts? Is that okay?", answer: "`P = V² / R = 25 / 220 = 0.11 W`. That's less than half of 0.25 W, so it's fine." },
            { task: "The same resistor at 9 V?", answer: "`81 / 220 = 0.37 W`. Too much. It would get hot and fail, maybe not at once, but soon." },
            { task: "You still need 9 V. Name two ways to solve it.", answer: "Use more ohms, if the circuit still works with less current: 1 kΩ makes only 0.08 W. Or use a bigger type, for example a ½ W or 1 W resistor." },
            { task: "A night light takes 60 mA from USB. How long can a power bank with 3000 mAh keep it on?", answer: "On paper `3000 / 60 = 50 hours`. Expect about 30 to 35. The cells inside a power bank work at 3.7 V, and turning that into 5 V costs energy. Engineers write down both numbers: the calculated one and the one they expect." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: "Four questions an engineer answers before switching anything on.",
          fields: [
            { label: "A resistor of 400 Ω is connected to 10 V. How much power does it turn into heat?", answer: 0.25, unit: "W", help: "Use P = V² / R. That's 10 × 10, divided by the ohms." },
            { label: "What is the highest current for a resistor of 100 Ω that can take 0.25 W?", answer: 50, unit: "mA", help: "Turn P = I² × R around: I² = P / R. Then take the square root and change it to mA." },
            { label: "A light strip works with 12 V and 0.5 A. How much power does it need?", answer: 6, unit: "W", help: "Use P = V × I." },
            { label: "A sensor takes 25 mA. How many hours do batteries with 2000 mAh last, on paper?", answer: 80, unit: "hours", help: "Divide the milliampere-hours by the milliamperes." }
          ],
          hints: [
            "Write down which two numbers you know. Then pick the form of the power formula that uses exactly these two.",
            "For the second one: 0.25 / 100 = 0.0025. Which number multiplied by itself gives 0.0025?",
            "Hours are what's left when you divide mAh by mA."
          ],
          solution: "1. `10² / 400 = 100 / 400 = 0.25 W`. Right at the limit, so take a bigger type.\n2. `I² = 0.25 / 100 = 0.0025`, so `I = 0.05 A = 50 mA`\n3. `12 × 0.5 = 6 W`\n4. `2000 / 25 = 80 hours`"
        },
        quiz: [
          { ask: "You connect a small ¼ W resistor of 90 Ω to a 9 V battery. What happens?", options: [
            { text: "It has to get rid of 0.9 W and burns", right: true, why: "81 / 90 = 0.9 W, more than three times what it can take." },
            { text: "Nothing, because 9 V is harmless", why: "Harmless for your hand, not for a small part. What counts is the power." },
            { text: "The battery is too weak to push current through 90 Ω", why: "9 / 90 = 0.1 A. A 9 V battery can do that for a while." }
          ] },
          { ask: "Which of these gives DC?", options: [
            { text: "A wall socket", why: "That's AC. It changes direction 50 or 60 times a second." },
            { text: "A USB port", right: true, why: "USB gives a steady 5 V in one direction. Your circuits like that." },
            { text: "A power line on tall poles", why: "Most of them carry AC with a very high voltage." }
          ] },
          { ask: "Two devices use 5 V. A takes 100 mA, B takes 200 mA. What do you know about B?", options: [
            { text: "It has a higher resistance", why: "At the same voltage, more current means a lower resistance." },
            { text: "It works with twice the voltage", why: "Both use 5 V." },
            { text: "It needs twice the power and empties the battery twice as fast", right: true, why: "P = V × I. Same voltage, double current, double power." }
          ] }
        ],
        project: {
          title: "Power detective",
          brief: ["Every charger and every device has a label with its electrical values. Learn to read them here, on five made-up labels.", "| Label | Input | Output |\n|---|---|---|\n| A: phone charger | 100-240 V ~ 0.35 A | 5 V ⎓ 2 A |\n| B: laptop charger | 100-240 V ~ 1.5 A | 20 V ⎓ 3.25 A |\n| C: toy | - | 4.5 V ⎓ 0.3 A (from batteries) |\n| D: game console charger | 100-240 V ~ 1 A | 15 V ⎓ 2.6 A |\n| E: router adapter | 100-240 V ~ 0.5 A | 12 V ⎓ 1 A |", "Then check one of your answers in the [Circuit Lab](#/lab/electronics/power-ac-dc), where a 5 V source stands for charger A."],
          lab: code`
            battery 2,1 2,9 B1 5V
            ammeter 2,1 5,1 A1
            wire 5,1 15,1
            resistor 7,1 7,5 R1 330
            led 7,5 7,9 D1 green
            wire 2,9 15,9
          `,
          steps: [
            "Say for each input and output whether it's AC (~) or DC (⎓).",
            "Calculate the output power of each one with P = V × I.",
            "Sort them from the smallest to the biggest power.",
            "How many LEDs with 10 mA each could charger A supply? Calculate it.",
            "Open the board. Add two more branches like the first one, each with its own resistor and LED. Does A1 show what you expect?",
            "Your router needs 12 V and 1 A. Which of the five labels fits, and why not the others?",
            "Explain in two sentences why a charger with *more* amperes than needed is fine, but one with more *volts* isn't."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 1.4
      {
        id: "read-schematics",
        title: "Reading circuit diagrams",
        goal: "Turn the symbols on paper into a circuit in your head.",
        minutes: 45,
        words: ["schematic", "diagram", "symbol", "ground", "gnd", "drawing", "wire", "vcc", "read"],
        explain: [
          "A **circuit diagram**, also called a schematic, shows which parts are connected with which. It's a map of connections and not a photo. Where a part is on the paper says nothing about where it is on your table.",
          "These are the symbols you need most:",
          circuit`
            title Symbols from levels 1 and 2
            battery 0,0 3,0 B1 9V
            text 1.5,1.35 "battery" small
            switch 5,0 8,0 S1 open
            text 6.5,1.35 "switch" small
            button 10,0 13,0 S2 open
            text 11.5,1.35 "push button" small
            resistor 0,3.5 3,3.5 R1 330
            text 1.5,4.85 "resistor" small
            led 5,3.5 8,3.5 D1 red
            text 6.5,4.85 "LED" small
            diode 10,3.5 13,3.5 D2
            text 11.5,4.85 "diode" small
            capacitor 0,7 3,7 C1 100n
            text 1.5,8.35 "capacitor" small
            ecap 5,7 8,7 C2 100u
            text 6.5,8.35 "capacitor with plus and minus" small
            lamp 10,7 13,7 L1
            text 11.5,8.35 "lamp" small
            motor 0,10.5 3,10.5 M1
            text 1.5,11.85 "motor" small
            buzzer 5,10.5 8,10.5 BZ1
            text 6.5,11.85 "buzzer" small
            ground 11.5,10.3
            text 11.5,11.85 "ground" small
          `,
          "A few rules make every diagram readable:",
          "1. A line is a wire. Its length and its shape don't matter.\n2. A **dot** where lines meet means they're connected. Lines that cross **without** a dot don't touch.\n3. Every part has a letter and a number, such as R1, R2, C1 or D1. The value stands next to it.\n4. Plus is usually at the top, minus at the bottom, and signals run from left to right.",
          "**Ground** (GND) is the point we call zero volts. It's usually the minus side of the battery. All ground signs in a diagram are connected with each other, even if no line is drawn. The same is true for supply signs such as 5V: same name, same wire. That saves a lot of lines.",
          circuit`
            title Two drawings of the same circuit
            battery 0,0 0,5 B1 5V left
            resistor 0,0 4,0 R1 330
            led 4,0 4,5 D1 green
            wire 0,5 4,5
            text 7,2.5 "is the same as" bold
            rail 10.5,0 V1 5V
            resistor 10.5,0 10.5,2.5 R2 330 show="330 Ω"
            led 10.5,2.5 10.5,5 D2 green
            ground 10.5,5
          `,
          "Read a new diagram in this order: Where does the power come in? Where is ground? Which path does the current take from one to the other? What's the job of the parts on the way?"
        ],
        why: "Datasheets, tutorials and engineers all over the world use these symbols. With about fifteen of them you can read projects in any language.",
        demo: {
          text: ["The same circuit twice: first as a diagram, then built on a breadboard. Click a hole in the breadboard to see which holes are connected inside.",
            circuit`
              title The diagram
              battery 0,0 0,4 B1 9V left
              resistor 0,0 4,0 R1 470
              led 4,0 4,4 D1 red
              wire 0,4 4,4
            `,
            breadboard`
              title The same circuit on a breadboard
              columns 16
              battery +1 -1 9V
              wire +3 j3 red
              resistor h3 h8 470
              led f8 f9 red
              wire j9 -9 black
            `],
          notes: [
            "The diagram has four corners, the breadboard has none. Only the connections count, and they're the same.",
            "Follow the current in both pictures: plus, R1, D1, minus. If you can do that, you can check any circuit somebody else built.",
            "The five holes of a short column are connected inside the breadboard. More about that in level 3."
          ]
        },
        practice: {
          text: ["A small alarm. Read it like a map.", circuit`
            title A push button, a light and a buzzer
            battery 0,0 0,5 B1 9V left
            button 0,0 4,0 S1 open
            resistor 4,0 4,2.5 R1 470
            led 4,2.5 4,5 D1 red
            wire 4,0 8,0
            buzzer 8,0 8,5 BZ1
            wire 0,5 8,5
          `],
          steps: [
            { task: "Write the shopping list: which parts, which values?", answer: "One 9 V battery, one push button, one resistor of 470 Ω, one red LED, one buzzer." },
            { task: "Somebody presses S1. Where does the current split, and where does it come together again?", answer: "It splits at the dot behind S1. One part goes through R1 and D1, the other through BZ1. They meet again on the line at the bottom that leads back to minus." },
            { task: "The LED breaks and doesn't conduct anymore. Does the buzzer still work?", answer: "Yes. It has its own path from plus to minus. The gap is only in the other branch." },
            { task: "How would you draw it without the long line at the bottom?", answer: "Put a ground sign at the minus of the battery, one under D1 and one under BZ1. They count as connected." }
          ]
        },
        exercise: {
          kind: "circuit",
          task: "This diagram has a trap. Set the switches so that the **buzzer sounds** and the **green LED (D1) shines**, but the **red LED (D2) stays dark**. Look closely where lines only cross.",
          bench: {
            circuit: code`
              battery 0,0 0,9 B1 9V left
              wire 0,0 7,0
              switch 3,0 3,2.5 S1 open
              wire 3,2.5 3,4.5
              resistor 3,4.5 3,6.5 R1 470
              led 3,6.5 3,9 D1 green
              switch 7,0 7,2.5 S2 closed
              wire 7,2.5 7,4.5
              resistor 7,4.5 7,6.5 R2 470
              led 7,6.5 7,9 D2 red
              switch 3,3.5 6,3.5 S3 open
              wire 6,3.5 11,3.5
              buzzer 11,3.5 11,9 BZ1 400
              wire 0,9 11,9
            `
          },
          goals: [
            ["The buzzer sounds", (c) => c.amps("BZ1") > 0.005, "No current reaches the buzzer. Follow its line back to the left. Which switches are on the way?"],
            ["The green LED shines", (c) => c.amps("D1") > 0.003, "D1 gets no current. Which switch is above it?"],
            ["The red LED stays dark", (c) => c.amps("D2") < 0.0001, "D2 still has a path to plus."]
          ],
          hints: [
            "The line to the buzzer crosses the line of the red LED. Is there a dot?",
            "Start at the buzzer and go backwards until you reach plus. Write down every switch you pass.",
            "Two switches have to be closed and one has to be open."
          ],
          solution: {
            settings: { S1: "closed", S2: "open", S3: "closed" },
            text: "The buzzer gets its current from S1 and then S3, not from S2. The line crosses the branch of D2 without a dot, so they aren't connected. **S1 closed, S3 closed, S2 open.**"
          }
        },
        quiz: [
          { ask: "Two lines cross in a diagram and there is no dot. What does it mean?", options: [
            { text: "They're connected", why: "A connection is marked with a dot." },
            { text: "They pass each other without touching", right: true, why: "On paper lines have to cross somewhere. Only a dot makes a connection." },
            { text: "The person who drew it made a mistake", why: "Crossing lines are normal and allowed." }
          ] },
          { ask: "In the diagram, R1 is left of the LED. On the lab board you put it on the right. Is that wrong?", options: [
            { text: "Yes, the diagram shows where the parts go", why: "It shows connections, not places." },
            { text: "Only if the LED is red", why: "The color has nothing to do with it." },
            { text: "No, as long as the same legs are connected", right: true, why: "The diagram is a map of connections. Place the parts wherever it's practical." }
          ] },
          { ask: "A diagram has five ground signs. What do you do when you move it onto the lab board?", options: [
            { text: "Connect all five places with each other and with minus", right: true, why: "The same sign means the same wire. Forgetting one of them is a classic mistake." },
            { text: "Connect each one to its own battery", why: "They're all one point: the minus of the same supply." },
            { text: "Nothing, ground is only a decoration", why: "Without ground there's no way back to the battery and no current." }
          ] }
        ],
        project: {
          title: "Draw what could be inside",
          brief: ["Choose one of these: a **flashlight** (a switch and a light), a **doorbell** (a button and a buzzer), or a **bicycle light** (a switch and two LEDs). Draw the diagram that could be inside, on the empty board of the [Circuit Lab](#/lab/electronics/read-schematics).", "Nobody has to open anything. Think about what must be there so it can do what it does."],
          lab: "",
          steps: [
            "List what the device does and when, for example: light on while the button is held.",
            "Write down the blocks: power, switch or sensor, output.",
            "Draw the diagram on the board. Use straight wires, plus at the top and minus at the bottom.",
            "Choose a value for each part. The lab gives every part a letter and a number by itself.",
            "Follow the current from plus to minus. Is every loop closed? Then switch it on and see whether you were right.",
            "Open *Everything on the board, in words* below the board. Could somebody build a copy in the lab from this list alone?",
            "Tidy it up: no crossing wires, no detours. Take a screenshot if you want to keep it."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 1.5
      {
        id: "parts-and-bench",
        title: "Your parts, your lab, your rules",
        goal: "Know what each family of parts does, and work with a method that prevents faults.",
        minutes: 45,
        words: ["component", "parts", "safety", "lab", "circuit lab", "rules", "static", "battery", "tools", "simulator"],
        explain: [
          "There are millions of electronic parts, but most circuits use the same few families. Every family has **one job**. If you know the job, you can guess what a strange circuit does.",
          "| Family | Its job | Letter |\n|---|---|---|\n| Resistor | limits the current | R |\n| Capacitor | stores a little energy for a short time | C |\n| Diode, LED | lets current through in one direction, the LED also shines | D |\n| Transistor | a switch without a lever, moved by electricity | Q |\n| Inductor, relay | uses the magnetic field of a coil | L, K |\n| Sensor | turns light, heat or movement into an electrical value | varies |\n| Chip (integrated circuit) | many tiny parts in one package | U |\n| Microcontroller | a small computer that reads and switches pins | U |",
          "**You don't need to buy or build anything.** This course happens completely on your screen, in two places:",
          "- **The [Circuit Lab](#/lab)** is your workbench. You place parts, draw wires, switch the power on and measure. The site calculates every volt and every milliampere. Mistakes cost nothing: a burned LED is only a message.\n- **The [Coding Workspace](#/code)** comes in from level 3 on. Your programs run on a pretend Arduino Uno and a pretend Raspberry Pi Pico, and you see a recording of every pin.",
          "Engineers work with fixed rules. Use them in the lab too, because they prevent most faults:",
          "1. **Keep it tidy.** Straight wires, plus at the top, minus at the bottom. Then you can see a mistake.\n2. **Power comes last.** Click *Power* off, build, check, and only then switch it on.\n3. **Look before you switch on.** Plus and minus right? Do any wires touch that shouldn't? Are the values the ones you calculated?\n4. **Read the warnings.** In a real workshop, the warning is smell, smoke or heat. Here it's a sentence under the board.\n5. **Know the limits** of every part: volts, amperes, watts. They're in its datasheet.\n6. **One block at a time.** Build a piece, test it, then add the next one.",
          "Real chips have one more enemy: **static electricity**. The spark from a door handle in winter has thousands of volts. It's too short to hurt a person, but it can kill a chip. That's why people in electronics factories wear a wristband that's connected to the ground."
        ],
        why: "Most beginners don't fail because electronics is hard. They fail because of a loose wire, a wrong part or a burnt one. Good habits remove these faults before they happen.",
        safety: ["**Batteries store real energy.** One that leaks, swells or gets hot is dangerous. It belongs at a collection point, and not into the trash.", "Bare lithium cells, such as those from phones or laptops, can catch fire if they're shorted, crushed or charged the wrong way. Leave them alone.", "The lab rules above are how professionals work. You use them here on the screen, to train your head. They aren't an invitation to build something at home."],
        demo: {
          before: { title: "How faults are made", text: ["The battery is connected all the time, because it's quicker.", "All wires are red. Three of them hang in the air.", "The circuit has 14 parts, and it was built in one go.", "It doesn't work, so five things are changed at once.", "Nobody wrote anything down."] },
          after: { title: "How faults are found", text: ["The battery is connected only for a test.", "Red is plus, black is minus, other colors are signals.", "One block was built and tested, then the next one.", "It doesn't work, so one thing is checked, then the next.", "A notebook says which values were expected and which were measured."] },
          notes: [
            "The right side looks slower. It's much faster, because the time goes into building and not into guessing.",
            "Wire colors change nothing for the current. They only help the person who has to find the fault, and that's you.",
            "If you change five things and it works, you still don't know what the fault was."
          ]
        },
        practice: {
          text: "Imagine a workshop. Somebody calls you: *My circuit doesn't work, and something smells.* You look at the table.",
          steps: [
            { task: "What do you do first, before you ask anything?", answer: "Disconnect the power. The smell means that a part is far too hot. Questions can wait, heat can't." },
            { task: "The LED is connected directly to a 9 V battery. What is missing, and what happened?", answer: "A resistor. Without it, almost nothing limits the current. The LED flashed brightly and died, and that was the smell." },
            { task: "There's a glass of juice next to the breadboard. Why is that a problem, even if nobody spills it?", answer: "Because sooner or later somebody does. Juice conducts, so it connects everything with everything. Move the glass, not the breadboard." },
            { task: "The person wants to put in a new LED and try again right away. What do you suggest?", answer: "First calculate the resistor, then draw the circuit and try it in a simulator. A new LED in the same circuit dies the same way." }
          ]
        },
        exercise: {
          kind: "written",
          task: ["Write your own **power-on checklist**: the things you check every single time before you switch on the power in the [Circuit Lab](#/lab). Put them in an order that makes sense, and add a short reason to each one.", "Then use it on this imaginary workbench and write down what you would find: *A 9 V battery is connected. A red LED sits directly between plus and minus. The wires of a buzzer touch each other. A metal ruler lies under the breadboard.*"],
          minWords: 90,
          checklist: [
            "The list has at least five points, and power comes at the end.",
            "Every point has a reason.",
            "It includes plus and minus, loose or touching wires, and the values of the parts.",
            "I found at least three problems in the example.",
            "The list is short enough that I'll really use it."
          ],
          hints: [
            "Imagine you're going from the battery through the circuit. What could be wrong at each station?",
            "Some problems you can see, others you have to calculate. Your list needs both.",
            "In the example, two things are wrong with the circuit itself, one with the table, and one with the order of the work."
          ],
          sample: ["**My checklist.** 1. Battery is off, because I check with my fingers. 2. The table is clear, because metal and liquids conduct. 3. Every wire is where the diagram says, because most faults are wrong connections. 4. No bare ends touch, because that could be a short circuit. 5. Plus and minus are right at the battery, LEDs and big capacitors, because these can be damaged. 6. Resistors have the values I calculated, because the colors are easy to mix up. 7. Power on for one second, with my eyes on the parts and one hand on the battery.", "**The example.** The battery is already connected, so I take it off first. The LED has no resistor and would burn. The buzzer wires touch, which shorts the buzzer, and maybe the battery too. The metal ruler can connect things from below, so it goes away."]
        },
        quiz: [
          { ask: "You want to move one wire in a running circuit. What do you do?", options: [
            { text: "Do it quickly, so nothing can happen", why: "One slip and the wire touches the wrong place. Quick makes it worse." },
            { text: "Disconnect the power, move the wire, check, connect again", right: true, why: "Without power, a slip has no consequences." },
            { text: "Hold the wire only by its plastic", why: "That protects your finger, but not the parts." }
          ] },
          { ask: "A part has the letter Q in a diagram. What is it?", options: [
            { text: "A quartz lamp", why: "Lamps have an L or another letter." },
            { text: "A capacitor", why: "Capacitors have the letter C." },
            { text: "A transistor", right: true, why: "Q stands for transistors, in almost every diagram in the world." }
          ] },
          { ask: "A battery gets warm although the circuit seems to do nothing. What does that tell you?", options: [
            { text: "Too much current flows somewhere, probably a short circuit", right: true, why: "Heat in the battery means a lot of current. Disconnect it and look for wires that touch." },
            { text: "The battery is charging itself", why: "Batteries can't do that." },
            { text: "That's normal while it's connected", why: "At the small currents of our circuits, a battery stays cool." }
          ] }
        ],
        project: {
          title: "Set up your lab",
          brief: ["Your lab is the [Circuit Lab](#/lab/electronics/parts-and-bench) on this site. Get to know every drawer before you need it."],
          lab: "",
          steps: [
            "Open the board and all three drawers: *Sensors and knobs*, *More parts*, *Outputs and meters*.",
            "Place one part from each family of the table in this lesson. What can you change about it?",
            "Clear the board. Build a battery, a resistor of 470 Ω and an LED in one loop.",
            "Try the tools: turn a part around, delete it, undo it. Switch the power off and on.",
            "Measure the volts at the resistor with the red and the black probe. Then switch the power off. What does the meter show now?",
            "Do something wrong on purpose, such as a wire from plus to minus. Read the warning, then repair it.",
            "Write your three most important lab rules into the notes of this project, and one device you'd love to design one day."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 1.6
      {
        id: "engineering-loop",
        title: "Think like an engineer",
        goal: "Use one method for every project: define, plan, calculate, build, test, improve.",
        minutes: 60,
        words: ["engineering", "method", "design", "requirements", "blocks", "test", "improve", "document", "troubleshoot", "problem solving"],
        explain: [
          "Engineers don't get it right the first time. They have a method that makes every attempt teach them something. It's a loop, and you'll go around it many times in every project.",
          circuit`
            title The engineering loop
            box 0,0 3.4,2 "Define|what must it do?"
            arrow 3.4,1 4.6,1
            box 4.6,0 3.4,2 "Plan|blocks and parts"
            arrow 8,1 9.2,1
            box 9.2,0 3.4,2 "Calculate|volts, amps, watts"
            arrow 10.9,2 10.9,3.4
            box 9.2,3.4 3.4,2 "Build|one block at a time"
            arrow 9.2,4.4 8,4.4
            box 4.6,3.4 3.4,2 "Test|compare the numbers"
            arrow 4.6,4.4 3.4,4.4
            box 0,3.4 3.4,2 "Improve|change one thing"
            arrow 1.7,3.4 1.7,2
          `,
          "**Define.** Write down what the device must do, with numbers. *A bright light* can't be tested. *I can read a book at 20 cm* can. Such sentences are called **requirements**.",
          "**Plan.** Break the big problem into blocks. Nearly every device has four: **power**, **input** (a switch or a sensor), **brain** (something that decides) and **output** (light, sound, movement). A pocket light has only power, input and output.",
          "**Calculate.** Work out voltages, currents and heat before you build. Let's do it for an LED. A red one needs about 2 V and works well with 10 mA. With a battery of 4.5 V, the resistor has to take the rest: `4.5 − 2 = 2.5 V`. Now Ohm's law: `R = 2.5 V / 0.01 A = 250 Ω`. Nobody makes 250 Ω as a standard value, so engineers take the next one, 270 Ω.",
          "**Build and test.** Build one block, test it, then add the next. Write down what you expect *before* you measure. If the two numbers are different, you've found something interesting.",
          "**Find the fault.** When it doesn't work, check the simple things first: power, plus and minus, loose wires, wrong values. Change **one thing at a time** and test again.",
          "**Improve and document.** Every version has a weakness. Write down what it is, what you measured and what you'd do next. Without notes, you'll make the same mistake in a year."
        ],
        why: "Parts change every few years. The method doesn't. It works for a pocket light, for a robot and for things nobody has built yet.",
        demo: {
          text: "Let's design a pocket light with a white LED. A white LED needs about 3 V. Try the batteries and resistors and watch three things: the current, the energy lost in R1, and how long the batteries last.",
          bench: {
            circuit: code`
              battery 0,0 0,4 B1 4.5V left
              switch 0,0 3.5,0 S1 closed
              resistor 3.5,0 7,0 R1 150
              led 7,0 7,4 D1 white
              wire 0,4 7,4
            `,
            controls: [
              { part: "B1", label: "Battery", options: [["3", "2 × AA (3 V)"], ["4.5", "3 × AA (4.5 V)"], ["6", "4 × AA (6 V)"], ["9", "9 V block"]] },
              { part: "R1", label: "Resistor R1", options: ["47", "100", "150", "220", "330", "680"] }
            ],
            start: { B1: "4.5", R1: "150" },
            reads: [
              ["Current through the LED", (c) => c.amps("D1"), "A"],
              ["Energy lost in R1", (c) => `${Math.round(c.watts("R1") / Math.max(1e-9, c.volts("B1") * c.amps("B1")) * 100)} %`],
              ["AA cells last about", (c) => (c.amps("B1") > 1e-4 ? `${Math.round(2 / c.amps("B1"))} hours` : "forever, but it's dark")]
            ]
          },
          notes: [
            "With 3 V the light stays nearly dark. The battery has no push left for the resistor, so this white LED can't reach its current.",
            "With 9 V you need a bigger resistor, and two thirds of the energy become heat in it. The light isn't brighter, the battery only empties faster.",
            "4.5 V and 150 Ω give 10 mA and waste only a third. Engineers call this a trade-off: you don't look for the perfect value, but for the best balance."
          ]
        },
        practice: {
          text: "Design the light for a friend who reads at night. Go around the loop once, on paper.",
          steps: [
            { task: "**Define.** Your friend says: *It should be bright and last long.* Turn that into three requirements with numbers.", answer: "For example: I can read a book at 20 cm. One set of batteries lasts at least 100 hours. It fits into one hand. Now you can test each of them with yes or no." },
            { task: "**Plan.** Which blocks does it have? What goes into each one?", answer: "Power: three AA cells. Input: a switch. Output: a white LED with its resistor. There's no brain, because nothing has to decide." },
            { task: "**Calculate.** 4.5 V, a white LED with 3 V, 10 mA. Which resistor? How much heat?", answer: "`4.5 − 3 = 1.5 V` are left for the resistor. `R = 1.5 / 0.01 = 150 Ω`. Its power is `1.5 V × 0.01 A = 0.015 W`, far below 0.25 W." },
            { task: "**Check the battery.** AA cells have about 2000 mAh. Does it reach 100 hours?", answer: "`2000 mAh / 10 mA = 200 hours` on paper. Even if it's a third less in real life, the requirement is met." },
            { task: "**Test.** You build it and it stays dark. Name four checks in a clever order.", answer: "1. Do the batteries sit the right way round? 2. Is the LED the right way round, with the long leg toward plus? 3. Does every wire have contact? 4. Does the switch close? They're sorted by how quickly you can check them and how often they're the reason." }
          ]
        },
        exercise: {
          kind: "circuit",
          task: ["Your customer is a hiker. The light uses a **white LED** (about 3 V). These are the requirements:", "- The LED gets **8 to 12 mA**.\n- The AA cells (2000 mAh) last at least **150 hours**.\n- **Less than half** of the energy is lost in the resistor.\n- R1 stays below half of its limit of 0.25 W.", "Calculate first. Then choose the battery and the resistor."],
          bench: {
            circuit: code`
              battery 0,0 0,4 B1 9V left
              switch 0,0 3.5,0 S1 closed
              resistor 3.5,0 7,0 R1 100
              led 7,0 7,4 D1 white
              wire 0,4 7,4
            `,
            controls: [
              { part: "B1", label: "Battery", options: [["3", "2 × AA (3 V)"], ["4.5", "3 × AA (4.5 V)"], ["6", "4 × AA (6 V)"], ["9", "6 × AA (9 V)"]] },
              { part: "R1", label: "Resistor R1", options: ["47", "68", "100", "150", "220", "330", "560"] }
            ],
            start: { B1: "9", R1: "100" },
            reads: [["Current through the LED", (c) => c.amps("D1"), "A"]]
          },
          goals: [
            ["The LED gets 8 to 12 mA", (c) => (c.amps("D1") > 0.012 ? `It gets ${MB.circuit.amount(c.amps("D1"), "A")}. That's too much.` : c.amps("D1") < 0.008 ? `It only gets ${MB.circuit.amount(c.amps("D1"), "A")}. That's too little.` : true)],
            ["The batteries last 150 hours or more", (c) => 2 / Math.max(1e-9, c.amps("B1")) >= 150 || `They last about ${Math.round(2 / c.amps("B1"))} hours.`],
            ["Less than half of the energy is lost in R1", (c) => c.watts("R1") / Math.max(1e-9, c.volts("B1") * c.amps("B1")) < 0.49 || `R1 turns ${Math.round(c.watts("R1") / (c.volts("B1") * c.amps("B1")) * 100)} % into heat. A lower battery voltage would waste less.`],
            ["R1 stays below 0.125 W", (c) => c.watts("R1") < 0.125, "R1 gets too hot."]
          ],
          hints: [
            "Subtract the 3 V of the LED from every battery voltage. What's left is what the resistor gets.",
            "The part of the energy that's lost is the resistor's volts divided by the battery's volts. For which batteries is that below one half?",
            "Now use Ohm's law with 10 mA to find the resistor for that battery."
          ],
          solution: {
            settings: { B1: "4.5", R1: "150" },
            text: "With 3 V nothing is left for the resistor, so the LED stays dark. With 6 V, the resistor takes `3 / 6 = 50 %`, which is too much, and with 9 V it's even two thirds. So the battery has **4.5 V**. The resistor gets `4.5 − 3 = 1.5 V`, and `R = 1.5 / 0.01 = 150 Ω`. The batteries last `2000 / 10 = 200 hours`."
          }
        },
        quiz: [
          { ask: "Which of these is a good requirement?", options: [
            { text: "The light should be nice and bright", why: "Nobody can test that. How bright is nice?" },
            { text: "The light should use modern technology", why: "That says how, but not what it has to achieve." },
            { text: "I can read a page at 20 cm for 100 hours with one set of batteries", right: true, why: "You can test it and answer with yes or no." }
          ] },
          { ask: "Your circuit doesn't work. You have five ideas what it could be. What's the best next step?", options: [
            { text: "Check one idea, the quickest or the most likely first", right: true, why: "Then you know exactly what helped, and you learn something either way." },
            { text: "Change all five things, so one of them will be right", why: "If it works, you don't know why. If it doesn't, you may have added a new fault." },
            { text: "Take it apart and start again", why: "You'd probably build the same fault again, because you don't know what it was." }
          ] },
          { ask: "Why does an engineer write down the expected value **before** measuring?", options: [
            { text: "Because the meter needs it", why: "The meter doesn't care what you expect. You do." },
            { text: "Because only the comparison shows whether the circuit does what it should", right: true, why: "A number alone says little. If it differs from what you calculated, there's something to find." },
            { text: "To make the notebook look better", why: "It's not about looks. Afterwards, every number seems to make sense, so the guess has to come first." }
          ] }
        ],
        project: {
          title: "LED pocket light",
          brief: ["Design a small light for somebody: for reading in a tent, for a keyhole or for a dark cupboard. It stays on the screen, but you go through the whole loop like an engineer: requirements, calculation, building, testing and improving.", "You build it in the [Circuit Lab](#/lab/electronics/engineering-loop). All later projects work the same way."],
          lab: "",
          steps: [
            "Define: write three requirements with numbers in the report below.",
            "Plan: which parts do you need, and in which order does the current go through them?",
            "Calculate the resistor for a 4.5 V battery and a white LED (about 3 V), its power, and how long batteries with 2000 mAh would last. Write down every number.",
            "Build it in the lab with a battery, a switch, your resistor and the LED. Go through your checklist before you close the switch.",
            "Test three things and write down expected and measured results: the current, the volts at the LED, the volts at the resistor.",
            "Test the bad days too: change the battery to 3 V (nearly empty) and to 5 V. Is the light still useful, and is it still safe?",
            "Imagine the person who uses it. What would annoy them after a week? Change one thing in your circuit.",
            "Write down one fault you had and one thing the next version should do better."
          ]
        }
      }
    ]
  });
})();
