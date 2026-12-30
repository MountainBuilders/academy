// level-3.js = Electronics, level 3: Circuit Design.
// circuit`...` draws a diagram, breadboard`...` draws a breadboard, code`...` holds the text of a circuit for the workbench.
(() => {
  const { code, lessonCircuit: circuit, lessonBreadboard: breadboard } = MB;
  const amount = (value, unit) => MB.circuit.amount(value, unit);

  MB.addLevel("electronics", {
    title: "Circuit Design",
    text: "Now you put parts together on purpose. You learn the rules that every circuit obeys, plan a breadboard, measure like a professional, simulate, and design a reading light from a list of requirements.",
    skills: ["Calculating any circuit with Ohm and Kirchhoff", "Planning a breadboard from a diagram", "Measuring and finding faults with a multimeter", "Simulating like an engineer", "Designing for the worst case"],
    project: "design-a-circuit",
    lessons: [
      // ------------------------------------------------------------ LESSON 3.1
      {
        id: "series-parallel",
        title: "Series and parallel",
        goal: "See how parts are connected, and work out what that does to current, voltage and resistance.",
        minutes: 45,
        words: ["series", "parallel", "total resistance", "equivalent resistance", "string lights", "batteries", "branch"],
        explain: [
          "There are only two ways to connect two parts. **In series** means one after the other, like cars on a one-lane road. **In parallel** means side by side, like the lanes of a highway. Every circuit, even the one in your phone, is a mix of these two.",
          circuit`
            title Left: in series, there's one path. Right: in parallel, there are two.
            battery 0,0 0,4 B1 9V left
            wire 0,0 3.5,0
            resistor 3.5,0 3.5,2 R1 1k
            resistor 3.5,2 3.5,4 R2 1k
            wire 0,4 3.5,4
            battery 9,0 9,4 B2 9V left
            wire 9,0 15,0
            resistor 12,0 12,4 R3 1k
            resistor 15,0 15,4 R4 1k
            wire 9,4 15,4
          `,
          "| | In series | In parallel |\n|---|---|---|\n| Current | the same in every part | splits up, then comes together again |\n| Voltage | splits up | the same for every part |\n| Total resistance | `R1 + R2` | smaller than the smallest one |\n| One part breaks | everything stops | the others go on |",
          "**Series** is easy, you just add the ohms. 220 Ω and 330 Ω make 550 Ω.",
          "**Parallel** surprises most people: another resistor makes the total *smaller*. Think of a second checkout in a supermarket. More ways through means less waiting. For two resistors, multiply them and divide by their sum: `R = R1 × R2 / (R1 + R2)`. Equal ones are even easier. Two of them give you half, three give you a third.",
          "Two shortcuts save a lot of arithmetic:",
          "- In series, the **biggest** resistor decides. In parallel, the **smallest** one does.\n- If one is 100 times bigger than the other, forget about the unimportant one. Your parts are only accurate to 5 % anyway.",
          "**Batteries** follow the same idea. In series, their voltages add up: three AA cells of 1.5 V make 4.5 V. In parallel, the voltage stays the same, but they last longer.",
          "**In real devices**, everything that should work on its own is in parallel. That's why you can switch off one lamp at home and the others stay on. Everything that controls or protects is in series: a switch, a fuse, the resistor of an LED."
        ],
        why: "Once you see what's in series and what's in parallel, you can predict what a circuit does before you calculate anything.",
        safety: "Batteries in parallel are dangerous if they aren't the same type, the same age and equally full. A full one pushes a strong current into an empty one, and both get hot.",
        demo: {
          text: "Four identical lamps on one battery. L1 and L2 are in series, L3 and L4 are in parallel. Open the switches one after the other, as if a lamp had burned out.",
          bench: {
            circuit: code`
              battery 0,0 0,6 B1 9V left inside=0.01
              wire 0,0 11,0
              switch 4,0 4,2 S1 closed
              lamp 4,2 4,4 L1 100 full=0.8
              lamp 4,4 4,6 L2 100 full=0.8
              switch 7.5,0 7.5,2 S2 closed
              lamp 7.5,2 7.5,6 L3 100 full=0.8
              switch 11,0 11,2 S3 closed
              lamp 11,2 11,6 L4 100 full=0.8
              wire 0,6 11,6
            `,
            reads: [["Current from the battery", (c) => c.amps("B1"), "A"], ["L1 gets", (c) => c.volts("L1"), "V"], ["L3 gets", (c) => c.volts("L3"), "V"]]
          },
          notes: [
            "L1 and L2 share the 9 V, so each gets 4.5 V. Half the voltage also means half the current, and that leaves only a quarter of the power. That's why they're so dim.",
            "Open S1, and both lamps on the left go dark. Open S2, and only L3 does.",
            "With everything on, the battery delivers 225 mA, and most of it goes through L3 and L4. Every branch you add in parallel makes the battery work harder."
          ]
        },
        practice: {
          text: "Try to answer without a calculator first. The shortcuts help.",
          steps: [
            { task: "You need 500 Ω, but you only have 1 kΩ resistors.", answer: "Put two of them in parallel. Two equal ones give half: 500 Ω. As a bonus, each of them only gets half of the heat." },
            { task: "What's 100 Ω in series with 100 kΩ, about?", answer: "About 100 kΩ. The exact value is 100.1 kΩ, but no resistor from your box is that accurate." },
            { task: "And what's 100 Ω in parallel with 100 kΩ?", answer: "About 100 Ω. Nearly all the current takes the easy way." },
            { task: "Three resistors of 330 Ω are in parallel, and 90 Ω are in series with all of them. What's the total?", answer: "Collapse the group first: `330 / 3 = 110 Ω`. Then add: `110 + 90 = 200 Ω`." },
            { task: "A battery string light with 20 lamps goes completely dark. What do you know about how it's connected, and how do you find the bad lamp?", answer: "They're in series, because one fault stops all of them. A technician takes out the batteries and tests each lamp with the beeper of a multimeter. The one that doesn't conduct is the bad one. If only a few lamps go dark, it's a mix of both: groups in series, connected in parallel." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "Take this circuit apart, step by step. Collapse the pair first, then the whole circuit. Then go back to the parts.",
            circuit`
              battery 0,0 0,6 B1 12V left
              resistor 0,0 6,0 R1 100
              point A 6,0
              wire 6,0 9.5,0
              resistor 6,0 6,6 R2 300
              resistor 9.5,0 9.5,6 R3 600
              wire 0,6 9.5,6
            `
          ],
          fields: [
            { label: "R2 and R3 together", answer: 200, unit: "Ω", help: "They're in parallel. Multiply the two, then divide by their sum." },
            { label: "The whole circuit", answer: 300, unit: "Ω", help: "R1 is in series with that pair." },
            { label: "Current from the battery", answer: 40, margin: 0.1, unit: "mA", help: "Ohm's law with the total. 1 A is 1000 mA." },
            { label: "Voltage at A (against minus)", answer: 8, margin: 0.05, unit: "V", help: "How many volts does R1 take with that current? The rest is left at A." },
            { label: "Current through R2", answer: 26.7, margin: 0.3, unit: "mA", help: "R2 gets the voltage at A. Use Ohm's law for R2 alone." }
          ],
          hints: [
            "The total has to be smaller than 300 Ω for the pair, and bigger than 100 Ω for the whole circuit.",
            "The whole current goes through R1. That tells you what R1 takes: `V = R × I`.",
            "Check yourself: the currents through R2 and R3 must add up to the current from the battery."
          ],
          solution: "1. `300 × 600 / 900 = 200 Ω`\n2. `100 + 200 = 300 Ω`\n3. `12 V / 300 Ω = 0.04 A = 40 mA`\n4. R1 takes `100 × 0.04 = 4 V`, so `12 − 4 = 8 V` are left at A.\n5. `8 V / 300 Ω = 26.7 mA`. R3 gets `8 / 600 = 13.3 mA`, and together that's 40 mA again."
        },
        quiz: [
          { ask: "You add a third lamp in parallel to two others. What happens to the current from the battery?", options: [
            { text: "It stays the same, because the battery is the same", why: "The battery keeps its voltage. The current depends on what you connect." },
            { text: "It falls, because there's one more resistance", why: "That would be true in series. In parallel, one more path makes the total resistance smaller." },
            { text: "It rises, because there's one more path", right: true, why: "Each lamp takes its own current, and the battery has to deliver the sum." }
          ] },
          { ask: "10 kΩ and 10 MΩ are in parallel. About how big is the total?", options: [
            { text: "About 10 kΩ", right: true, why: "In parallel, the smallest one decides. The other one is 1000 times bigger, so you can forget it." },
            { text: "About 5 MΩ", why: "The total is always smaller than the smallest one." },
            { text: "About 10 MΩ", why: "That's what you'd get in series." }
          ] },
          { ask: "Where do you put a fuse that protects the whole circuit?", options: [
            { text: "In parallel with the battery", why: "Then it would short the battery and blow at once." },
            { text: "In series, right after the battery", right: true, why: "The whole current has to go through it. If it blows, everything stops." },
            { text: "In parallel with the most expensive part", why: "It would take the current away from that part all the time." }
          ] }
        ],
        project: {
          title: "Two strings of lights",
          brief: ["Build two tiny strings of lights in the [Circuit Lab](#/lab/electronics/series-parallel), one in series and one in parallel, and find out which one you'd sell."],
          lab: "",
          steps: [
            "Series: 9 V, one resistor of 470 Ω and two red LEDs, one after the other. Calculate the current first, then build it.",
            "Parallel: two branches from the same battery, each with its own resistor of 680 Ω and one LED. Calculate the current of each branch and the sum.",
            "Measure the voltage at each resistor with the probes and work out the currents.",
            "Delete one LED in each string. What happens? *Undo* brings it back.",
            "Make a table: number of parts, current from the battery, what happens if one LED fails.",
            "Decide which one you'd choose for 30 LEDs, and write down why."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 3.2
      {
        id: "kirchhoff",
        title: "Kirchhoff's two rules",
        goal: "Find unknown currents and voltages, and notice when a measurement can't be right.",
        minutes: 50,
        words: ["kirchhoff", "junction", "loop", "node", "kcl", "kvl", "current law", "voltage law", "sum"],
        explain: [
          "In 1845 a student named Gustav Kirchhoff wrote down two rules. They sound so simple that you might think they don't need a name. With these two and Ohm's law, you can calculate every circuit in this course.",
          "**Rule 1, the junction rule.** Everything that flows into a junction also flows out. Think of a fork on a mountain trail. If 30 hikers arrive and 20 take the path on the right, then 10 went down. Nobody disappears.",
          circuit`
            title What arrives also leaves: 30 = 20 + 10
            arrow 0,0 3.4,0 "30 mA"
            box 3.4,-0.7 3,1.4 "junction"
            arrow 6.4,0 9.8,0 "20 mA"
            arrow 4.9,0.7 4.9,3 "10 mA"
          `,
          "**Rule 2, the loop rule.** Go around any closed loop, and all the voltages add up to zero. That's a mountain trail too: on a round trip, you go down exactly as many feet as you climbed. The battery lifts you up, and the parts bring you back down.",
          circuit`
            title A round trip: 9 V up, then 4 V, 3 V and 2 V down
            battery 0,0 0,6 B1 9V left
            resistor 0,0 6,0 R1 400 show="takes 4 V"
            resistor 6,0 6,3 R2 300 show="takes 3 V"
            led 6,3 6,6 D1 red show="takes 2 V"
            wire 0,6 6,6
          `,
          "`9 − 4 − 3 − 2 = 0`. If you know all but one of them, you know that one too. That's how you calculated the resistor for your first LED, without knowing the name of the rule.",
          "**How to use them in a bigger circuit:**",
          "1. Draw an arrow for every current you don't know. If you guess the wrong direction, the result has a minus sign. That's fine.\n2. Write the junction rule for the junctions.\n3. Write the loop rule for the loops.\n4. Use `V = R × I` for every resistor, and solve it step by step.",
          "**The rules also check your work.** Measure every voltage in a loop. If they don't add up to the voltage of the battery, the missing volts are hiding somewhere: in a loose contact, in a thin wire, or in a number you misread."
        ],
        why: "The rules tell you a value you can't measure, and they show you when a measurement can't be true. They hold in a pocket light and in a power plant.",
        demo: {
          text: "Three ammeters watch the currents. Change the battery and the resistors, and check both rules yourself.",
          bench: {
            circuit: code`
              battery 0,0 0,6 B1 9V left inside=0.01
              ammeter 0,0 4,0 A1
              wire 4,0 9,0
              ammeter 4.5,0 4.5,2 A2
              resistor 4.5,2 4.5,6 R1 470 watts=1
              ammeter 9,0 9,2 A3
              resistor 9,2 9,4 R2 330 watts=1
              led 9,4 9,6 D1 red
              wire 0,6 9,6
            `,
            controls: [MB.turn.volts("B1", "Battery voltage", 3, 9, 0.5), { part: "R1", label: "Resistor R1", options: ["220", "470", "1k"] }, { part: "R2", label: "Resistor R2", options: ["330", "680", "1k"] }],
            start: { B1: 9, R1: "470", R2: "330" },
            reads: [["A1", (c) => c.amps("A1"), "A"], ["A2 + A3", (c) => c.amps("A2") + c.amps("A3"), "A"], ["R2 takes", (c) => c.volts("R2"), "V"], ["D1 takes", (c) => c.volts("D1"), "V"], ["R2 + D1", (c) => c.volts("R2") + c.volts("D1"), "V"]]
          },
          notes: [
            "A1 always shows the sum of A2 and A3, whatever you choose. That's the junction rule.",
            "R2 and D1 together always take exactly the voltage of the battery. That's the loop rule.",
            "Change R1 and watch A3. Nothing happens. Both branches get the full voltage, so they don't notice each other."
          ]
        },
        practice: {
          text: "Four small puzzles. Draw each one before you calculate.",
          steps: [
            { task: "Three wires meet. 50 mA come in on the first, 15 mA leave on the second. What does the third one do?", answer: "35 mA leave on it: `50 − 15 = 35`." },
            { task: "A loop has a battery of 6 V, a resistor and a blue LED that takes 3 V. The resistor has 200 Ω. What's the current?", answer: "The resistor gets the rest: `6 − 3 = 3 V`. Then `3 V / 200 Ω = 15 mA`. In a loop, the current is the same everywhere, so the LED gets 15 mA too." },
            { task: "You don't know what's inside a small gadget. You put 100 Ω in series with it, connect 5 V and measure 1.2 V at the resistor. What can you say about the gadget?", answer: "The current is `1.2 V / 100 Ω = 12 mA`, and it's the same in the gadget. It gets `5 − 1.2 = 3.8 V`, so it uses `3.8 × 0.012 = 0.046 W`. You found all that without opening it." },
            { task: "You measure 9.0 V at the battery, 6.1 V at the resistor and 2.0 V at the LED. What's strange?", answer: "`6.1 + 2.0 = 8.1 V`. That leaves 0.9 V without an owner. They're lost somewhere else in the loop, often at a bad contact or an old switch. Put the probes on both sides of every connection. A good one shows almost 0 V." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "Here's the power plan of a small robot. The battery has **12 V**, and you measured **850 mA** in its main wire.",
            circuit`
              box 0,1.2 4,1.8 "Battery|12 V, 850 mA"
              arrow 4,2.1 6,2.1
              box 6,1.4 2.4,1.4 "junction"
              arrow 8.4,2.1 11.4,2.1
              arrow 9.6,2.1 9.6,0 11.4,0
              arrow 9.6,2.1 9.6,4.2 11.4,4.2
              box 11.4,-0.8 4,1.6 "Motors|480 mA"
              box 11.4,1.3 4,1.6 "Lights|130 mA"
              box 11.4,3.4 4,1.6 "Electronics|? mA"
            `,
            "The electronics starts with a diode that takes 0.7 V. After that, a regulator brings the rest down to 5 V."
          ],
          fields: [
            { label: "Current into the electronics", answer: 240, unit: "mA", help: "What arrives at the junction must also leave it." },
            { label: "Volts that the regulator takes for itself", answer: 6.3, margin: 0.02, unit: "V", help: "Loop rule: 12 V come in, the diode takes 0.7 V, and 5 V go to the electronics." },
            { label: "Heat in the regulator", answer: 1.51, margin: 0.02, unit: "W", help: "Its own volts times the current of the electronics, in amperes." },
            { label: "Power from the battery", answer: 10.2, margin: 0.05, unit: "W", help: "The whole voltage times the whole current." },
            { label: "Part of the power that goes to the motors", answer: 56.5, margin: 0.6, unit: "%", help: "Divide the power of the motors by the total power, then multiply by 100." }
          ],
          hints: [
            "Start with the junction: 850 mA come in, and you know two of the three that go out.",
            "The volts of the diode, the regulator and the electronics must add up to 12 V.",
            "All three branches get 12 V, so you can compare the currents instead of the watts for the last question."
          ],
          solution: "1. `850 − 480 − 130 = 240 mA`\n2. `12 − 0.7 − 5 = 6.3 V`\n3. `6.3 V × 0.24 A = 1.5 W`. That's a lot of heat for a small part. You'll see better ways in level 5.\n4. `12 V × 0.85 A = 10.2 W`\n5. `480 / 850 = 56.5 %`"
        },
        quiz: [
          { ask: "40 mA flow into a junction. 15 mA leave through one of two other wires. What does the last wire do?", options: [
            { text: "25 mA leave through it", right: true, why: "15 mA and 25 mA together are the 40 mA that arrived." },
            { text: "25 mA come in through it", why: "Then 65 mA would arrive and only 15 mA would leave." },
            { text: "55 mA leave through it", why: "That's more than what arrived." }
          ] },
          { ask: "You measure 4.9 V at the battery, 2.8 V at the resistor and 2.1 V at the LED. What does that tell you?", options: [
            { text: "The battery is broken, because 5 V were printed on it", why: "4.9 V instead of 5 V is normal." },
            { text: "The three values fit together, so no voltage gets lost anywhere else", right: true, why: "`2.8 + 2.1 = 4.9`. The loop is complete." },
            { text: "The LED takes too little, because it should take the same as the resistor", why: "In a loop, the current is the same for both. The voltages can be different." }
          ] },
          { ask: "You drew an arrow to the right, and your result is −12 mA. What does that mean?", options: [
            { text: "You made a mistake, because currents can't be negative", why: "The minus sign only tells you the direction." },
            { text: "The battery is being charged", why: "That can happen in a circuit with two batteries, but the sign alone doesn't say it." },
            { text: "12 mA flow to the left", right: true, why: "The amount is right, and the direction is opposite to your arrow." }
          ] }
        ],
        project: {
          title: "Check Kirchhoff, then track a fault",
          brief: ["First you check both rules with the meter of the [Circuit Lab](#/lab/electronics/kirchhoff). Then you use them to find out what a hidden fault does to the numbers."],
          lab: code`
            battery 1,1 1,9 B1 9V
            wire 1,1 6,1
            wire 6,1 12,1
            resistor 6,1 6,9 R1 1k
            resistor 12,1 12,5 R2 680
            led 12,5 12,9 D1 red
            wire 1,9 12,9
          `,
          steps: [
            "Measure all voltages of both loops, write them into a table and add them up. Does each loop give 9 V?",
            "Work out all currents from the volts at the resistors.",
            "Put a current meter next to the battery and check the junction: is the current from the battery the sum of both branches?",
            "Now build in a fault: replace the wire between the two branches by a resistor of 100 Ω. A bad contact behaves like that.",
            "Measure everything again. Which numbers changed, and which didn't?",
            "Imagine you couldn't see the 100 Ω. Which single measurement gives it away? Write it down as a rule."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 3.3
      {
        id: "circuit-analysis",
        title: "Take any circuit apart",
        goal: "Analyze an unknown circuit step by step, and predict what happens when you connect something to it.",
        minutes: 55,
        words: ["analysis", "node", "thevenin", "internal resistance", "source resistance", "load", "voltage sag", "loading"],
        explain: [
          "A big circuit isn't harder than a small one. It's only longer. Engineers don't look at everything at once.",
          "They follow the same steps every time:",
          "1. **Redraw it.** Plus at the top, ground at the bottom, everything that belongs together close together.\n2. **Name the nodes.** All places that are connected by wires only are one node. Give each one a letter.\n3. **Collapse it.** Replace groups in series or in parallel by one resistor, until only one is left.\n4. **Calculate the total current.**\n5. **Go back** to the parts, one step at a time.\n6. **Check it** with Kirchhoff, and with common sense. Can a point between 0 and 9 V have 12 V? Not in a circuit like this.",
          "**Now the most useful trick of this level.** Every source behaves as if it had a small resistor hidden inside: batteries, the pins of a chip, solar cells, voltage dividers. As long as nothing is connected, you don't notice it. When current flows, it takes a part of the voltage.",
          circuit`
            title These two behave the same for everything you connect to A
            rail 0,0 V1 5V
            resistor 0,0 0,3 R1 10k
            resistor 0,3 0,6 R2 10k
            ground 0,6
            wire 0,3 3,3
            point A 3,3 right
            battery 8,3 8,6 V2 2.5V left
            resistor 8,3 12,3 R3 5k show="hidden: 5 kΩ"
            wire 12,3 13,3
            point A2 13,3 right
            ground 8,6
          `,
          "For a voltage divider, the hidden resistor is as big as R1 and R2 in parallel. Here that's 5 kΩ. The voltage under load is `V = V without load − I × R hidden`.",
          "| Source | Hidden resistor, about |\n|---|---|\n| Fresh AA cell | 0.2 Ω |\n| Fresh 9 V block | 2 Ω |\n| Coin cell CR2032 | 15 Ω, much more when it's old |\n| Pin of an Arduino Uno | 30 Ω |\n| Divider with 2 × 10 kΩ | 5000 Ω |",
          "**The rule of ten:** if your load has at least ten times as many ohms as the hidden resistor, the voltage falls by less than 10 %. Usually that's good enough."
        ],
        why: "It explains things that otherwise look like magic: why a motor doesn't start on a battery that measures 8.5 V, and why your sensor shows less as soon as you connect it.",
        safety: "The hidden resistor makes heat too, inside the battery. That's why a shorted battery gets hot. The smaller the hidden resistor, the stronger the current. Lithium cells have a very small one, so a short circuit there can start a fire.",
        demo: {
          text: "Three batteries, and all of them measure 9 V when nothing is connected. Give them something to do.",
          bench: {
            circuit: code`
              battery 0,0 0,6 B1 9V left inside=0.01
              resistor 0,0 5,0 R0 2 watts=1000
              wire 5,0 8,0
              switch 8,0 8,2.5 S1 open
              resistor 8,2.5 8,6 RL 10 watts=1000
              wire 0,6 8,6
              point A 5,0
            `,
            controls: [
              { part: "R0", label: "Battery", options: [["1.2", "6 fresh AA cells (1.2 Ω inside)"], ["2", "Fresh 9 V block (2 Ω inside)"], ["35", "Old 9 V block (35 Ω inside)"]] },
              { part: "RL", label: "What you connect", options: [["10k", "A sensor (10 kΩ)"], ["220", "Some LEDs (220 Ω)"], ["12", "A small motor (12 Ω)"]] }
            ],
            start: { R0: "2", RL: "220" },
            reads: [["Voltage at A", (c) => c.volts("B1") - c.volts("R0"), "V"], ["Current", (c) => c.amps("RL"), "A"], ["Heat inside the battery", (c) => c.watts("R0"), "W"]]
          },
          notes: [
            "With S1 open, all three batteries show 9 V. A voltmeter alone can't tell a good one from an old one.",
            "The old block still runs the sensor and the LEDs. With the motor it falls to about 2.3 V, and nothing moves.",
            "So test a battery while it's working. That's what a battery tester does: it connects a small load."
          ]
        },
        practice: {
          text: [
            "Take this circuit apart. All numbers are friendly, so you can do it in your head.",
            circuit`
              battery 0,0 0,8 B1 9V left
              resistor 0,0 6,0 R1 2k
              point A 6,0
              wire 6,0 10,0
              resistor 6,0 6,8 R2 2k
              resistor 10,0 10,4 R3 1k
              point B 10,4 right
              resistor 10,4 10,8 R4 1k
              wire 0,8 10,8
            `
          ],
          steps: [
            { task: "Which two resistors are in series? Collapse them.", answer: "R3 and R4. The same current has to go through both, because nothing else is connected at B. Together they have 2 kΩ." },
            { task: "What's in parallel now?", answer: "R2 and the new 2 kΩ. Two equal ones give half, so 1 kΩ." },
            { task: "What's the total, and how much current does the battery deliver?", answer: "`2 kΩ + 1 kΩ = 3 kΩ`, and `9 V / 3 kΩ = 3 mA`. Volts divided by kiloohms gives milliamperes directly." },
            { task: "What voltage do you expect at A?", answer: "R1 takes `2 kΩ × 3 mA = 6 V`. That leaves **3 V** at A." },
            { task: "And at B?", answer: "R3 and R4 are equal, so they share the 3 V. **1.5 V** at B. Now check the junction at A: 3 mA arrive, `3 V / 2 kΩ = 1.5 mA` go through each branch. It fits." }
          ]
        },
        exercise: {
          kind: "circuit",
          task: [
            "You need **2.5 V** from a 5 V supply, for the input of a measuring chip. The input isn't perfect: it behaves like a resistor of 47 kΩ (RL). S1 connects it.",
            "- Without the input (S1 open), A has **2.4 to 2.6 V**.\n- With the input (S1 closed), A still has **2.3 V or more**.\n- The divider takes **1 mA or less**, because it runs from a battery."
          ],
          bench: {
            circuit: code`
              battery 0,0 0,6 B1 5V left
              wire 0,0 4,0
              resistor 4,0 4,3 R1 10k
              resistor 4,3 4,6 R2 10k
              point A 4,3 left
              switch 4,3 8,3 S1 open
              resistor 8,3 8,6 RL 47k
              wire 0,6 8,6
            `,
            controls: [{ part: "R1", label: "Resistor R1", options: ["1k", "4.7k", "10k", "47k", "100k"] }, { part: "R2", label: "Resistor R2", options: ["1k", "4.7k", "10k", "47k", "100k"] }],
            start: { R1: "47k", R2: "47k" },
            reads: [["Voltage at A", (c) => c.volts("R2"), "V"], ["Current through R1", (c) => c.amps("R1"), "A"]]
          },
          goals: [
            ["Without the input, A has 2.4 to 2.6 V", (c) => { const v = c.when({ S1: "open" }).volts("R2"); return (v > 2.4 && v < 2.6) || `It has ${amount(v, "V")}.`; }],
            ["With the input, A has 2.3 V or more", (c) => { const v = c.when({ S1: "closed" }).volts("R2"); return v >= 2.3 || `It falls to ${amount(v, "V")}. The hidden resistor of your divider is too big.`; }],
            ["The divider takes 1 mA or less", (c) => { const i = c.when({ S1: "open" }).amps("R1"); return i <= 0.001 || `It takes ${amount(i, "A")}, all day long.`; }]
          ],
          hints: [
            "For half of the voltage, R1 and R2 have to be equal.",
            "The hidden resistor is half of R1 then. With 47 kΩ at the input, how big may it be, if you use the rule of ten?",
            "Small resistors make a stiff voltage but waste current: `I = 5 V / (R1 + R2)`. Look for the biggest value that still passes the second test."
          ],
          solution: {
            settings: { R1: "4.7k", R2: "4.7k" },
            text: "Both are **4.7 kΩ**. The hidden resistor is 2.35 kΩ, twenty times smaller than the input, so A only falls from 2.5 to 2.38 V. The divider takes `5 / 9400 = 0.53 mA`. With 10 kΩ, A falls to 2.26 V. With 1 kΩ the voltage is even stiffer, but it takes 2.5 mA all the time. Engineers meet this trade-off every day: stiff or economical."
          }
        },
        quiz: [
          { ask: "A battery measures 8.6 V without a load. With a motor it falls to 3 V. What's wrong?", options: [
            { text: "The multimeter, because a battery can't change so fast", why: "It can. As soon as the load is gone, the voltage comes back." },
            { text: "The battery is old, and its hidden resistor has grown", right: true, why: "Without current, the hidden resistor takes nothing. With the motor, it takes most of the voltage." },
            { text: "The motor produces a voltage of its own", why: "A running motor does that, but it isn't the reason for this." }
          ] },
          { ask: "What's the hidden resistor of a divider with 20 kΩ and 20 kΩ?", options: [
            { text: "40 kΩ, because they're in series", why: "They're in series for the battery. Seen from A, both lead to a fixed voltage, so they count as parallel." },
            { text: "20 kΩ, because one of them doesn't matter", why: "Both of them matter. Seen from A, they're in parallel." },
            { text: "10 kΩ, because they're in parallel, seen from A", right: true, why: "Two equal ones in parallel give half." }
          ] },
          { ask: "Your calculation says that a point in a 9 V circuit with resistors has 11 V. What do you do?", options: [
            { text: "Look for the mistake, because that's impossible", right: true, why: "Resistors only bring the voltage down. Common sense is the fastest test there is." },
            { text: "Round it to 9 V", why: "Then you'd build on a wrong calculation." },
            { text: "Accept it, because a calculation doesn't lie", why: "A calculation is only as good as its first line." }
          ] }
        ],
        project: {
          title: "Find the hidden resistor of a battery",
          brief: ["Every battery has a small resistor inside that nobody can see. The older it is, the bigger it gets. In the [Circuit Lab](#/lab/electronics/circuit-analysis), R9 plays this hidden resistor. Find its value as if you didn't know it."],
          lab: code`
            battery 2,1 2,9 B1 9V
            resistor 2,1 6,1 R9 47
            wire 6,1 12,1
            switch 9,1 9,3 S1 open
            resistor 9,3 9,9 R1 470
            resistor 12,3 12,9 R2 470
            wire 9,3 12,3
            wire 2,9 12,9
          `,
          steps: [
            "Leave S1 open. Measure the volts between the end of R9 and minus. That's the battery without a load.",
            "Close S1. Both 470 Ω resistors share the load, so together they are 235 Ω. Measure the same place again.",
            "Work out the current: volts under load, divided by 235 Ω.",
            "Work out the hidden resistor: the volts that got lost, divided by the current. Does it fit R9?",
            "Change R9 to 100 Ω and to 220 Ω. That's an old battery and a very old one. Repeat the measurement.",
            "Decide on a limit for *good*, *still okay for LEDs* and *recycle*, and give a reason for each number."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 3.4
      {
        id: "breadboard",
        title: "From the diagram to the breadboard",
        goal: "Move any diagram onto a breadboard without guessing, and read a breadboard backward.",
        minutes: 55,
        words: ["breadboard", "prototype", "prototyping", "layout", "rails", "columns", "wiring", "jumper", "darlington", "touch switch"],
        explain: [
          "A **breadboard** is a board with holes. Engineers use it to try out a circuit without soldering, and you'll see it in every video and manual. Here you learn to read and plan one on the screen. Its holes are connected inside: five in a column, and the long lines at the edge. The two halves aren't connected with each other, and that's why chips fit across the gap.",
          "Beginners copy the *look* of a diagram onto the board. That gets messy after five parts. Engineers copy the *connections*. **Every node of the diagram gets its own column.** Here's how that works with a button, a transistor and an LED:",
          circuit`
            title Six nodes: plus, A, B, C, D and minus
            battery 0,0 0,8 B1 9V left
            wire 0,0 9,0
            button 3.5,0 3.5,3 S1
            wire 3.5,3 3.5,5
            point A 3.5,3.6 left
            resistor 3.5,5 7,5 R1 10k
            wire 7,5 8,5
            point B 7.2,5
            npn 8,5 9,4 9,6 Q1
            resistor 9,0 9,2 R2 470
            point C 9,2 right
            led 9,2 9,4 D1 red
            point D 9,4 right
            wire 9,6 9,8
            wire 0,8 9,8
          `,
          "| Node | What's connected there | Place on the board |\n|---|---|---|\n| plus | battery, S1, R2 | upper red line |\n| A | S1, R1 | column 6 |\n| B | R1, base of Q1 | column 11 |\n| D | collector of Q1, short leg of the LED | column 12, with a wire to 16 |\n| C | long leg of the LED, R2 | column 17 |\n| minus | emitter of Q1, battery | column 10, with a wire to the blue line |",
          breadboard`
            title The same circuit on a breadboard
            columns 24
            battery +1 -1 9V
            wire +4 j4 red
            button f4 e6 "S1"
            resistor i6 i11 10k
            transistor f10 f11 f12 "2N2222"
            wire j10 -10 black
            wire h12 h16 orange
            led g17 g16 red
            resistor i17 i22 470
            wire j22 +22 red
          `,
          "**The order that works:** chips, transistors and buttons first, because they need fixed places. Then the other parts between the columns. Wires come last. In a plan, you mark each connection in the diagram as soon as it exists on the board.",
          "**What a good plan looks like:** red for plus, black for minus, other colors for signals. Wires are short and flat, and not a jungle you can't look through. Next to each chip, there are 100 nF between plus and minus.",
          "**What a breadboard can't do:** its contacts are made for about 1 A at most, they get loose with time, and very fast signals suffer. It's for trying things out. What should last gets soldered."
        ],
        why: "Most circuits that don't work are correct on paper. The fault is in the wiring. With one column per node, you can check any board in two minutes, also on a picture.",
        safety: "Wall power never belongs on a breadboard. Its holes are open and close together. You plan boards here on the screen, so nobody gets near a voltage.",
        demo: {
          text: "Here's the same circuit on the bench. Press S1 (click it), and compare each value with its place on the board above.",
          bench: {
            circuit: code`
              battery 0,0 0,8 B1 9V left
              wire 0,0 9,0
              button 3.5,0 3.5,3 S1
              wire 3.5,3 3.5,5
              point A 3.5,4 left
              resistor 3.5,5 7,5 R1 10k
              wire 7,5 8,5
              point B 7.2,5
              npn 8,5 9,4 9,6 Q1
              resistor 9,0 9,2 R2 470
              point C 9,2 right
              led 9,2 9,4 D1 red
              point D 9,4 right
              wire 9,6 9,8
              point G 6,8 below
              wire 0,8 9,8
            `,
            meter: true,
            reads: [["Current through the LED", (c) => c.amps("D1"), "A"], ["Current into the base", (c) => c.amps("R1"), "A"]]
          },
          notes: [
            "Every letter in the diagram is one column on the board. If you measure column 11 against the blue line, you measure B against G.",
            "While S1 is pressed, B stays near 0.7 V and D near 0 V. If a board shows something else, you know where to look.",
            "The button connects column 4 with column 6 only while you press it. The two legs of the same column are always connected."
          ]
        },
        practice: {
          text: "Four boards, four faults. Find each one before you open the answer. The plan is always the same: 9 V, a 330 Ω resistor and an LED.",
          steps: [
            {
              task: ["What's wrong here?", breadboard`
                columns 14
                battery +1 -1 9V
                wire +5 j5 red
                resistor i5 f5 330 left
                led g5 g11 red
                wire j11 -11 black
              `],
              answer: "Both legs of the resistor are in column 5. The column connects them inside, so the current goes around the resistor. The LED gets far too much current and burns."
            },
            {
              task: ["And here?", breadboard`
                columns 14
                battery +1 -1 9V
                wire +3 j3 red
                resistor h3 h8 330
                led g10 g8 red
                wire j10 -10 black
              `],
              answer: "The long leg of the LED (+) is on the side of minus. The LED is the wrong way round and blocks. It usually survives 9 V for a moment, but turn it around right away."
            },
            {
              task: ["This one looks good. Why does the LED stay dark?", breadboard`
                columns 14
                battery +1 -1 9V
                wire +3 j3 red
                resistor h3 h8 330
                led d8 d10 red
                wire e10 -12 black
              `],
              answer: "The resistor ends in the upper half of column 8, and the LED starts in the lower half. The gap separates them. A short wire from f8 to e8 fixes it."
            },
            {
              task: ["Which part gets hot when you connect this one?", breadboard`
                columns 14
                battery +1 -1 9V
                wire +3 j3 red
                resistor h3 h8 330
                led g8 g10 red
                wire j10 -10 black
                wire i3 -5 black
              `],
              answer: "The battery and the wires. Column 3 is connected to plus *and* to minus. That's a short circuit. The black wire at i3 has nothing to do there. This is why you check the board before the battery is connected."
            }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "Now the other way round. Somebody built this and left no diagram. Draw it yourself, then calculate.",
            breadboard`
              title The three resistors on the left: 1 kΩ, 2 kΩ and 2 kΩ
              columns 26
              battery +1 -1 9V
              wire +3 j3 red
              resistor i3 i8 1k
              resistor h8 h13 2k
              wire j13 -13 black
              resistor f8 f16 2k
              wire j16 -16 black
              wire +19 j19 red
              resistor h19 h24 470
              led f24 f25 red
              wire j25 -25 black
            `
          ],
          fields: [
            { label: "The two 2 kΩ resistors together", answer: 1, margin: 0.01, unit: "kΩ", help: "Both go from column 8 to minus. How are they connected?" },
            { label: "Voltage at column 8 (against minus)", answer: 4.5, margin: 0.05, unit: "V", help: "The 1 kΩ resistor and the pair make a voltage divider." },
            { label: "Current through the 1 kΩ resistor", answer: 4.5, margin: 0.05, unit: "mA", help: "It gets 9 V minus the voltage at column 8." },
            { label: "Current through the LED (it takes about 2 V)", answer: 14.9, margin: 0.5, unit: "mA", help: "The rest of the 9 V is for the 470 Ω resistor." },
            { label: "Current from the battery", answer: 19.4, margin: 0.6, unit: "mA", help: "Two branches start at plus. Junction rule." }
          ],
          hints: [
            "Make a list of the columns that are used: 3, 8, 13, 16, 19, 24 and 25. Next to each, write what's connected there.",
            "Columns 3 and 19 are the same node, because both have a wire to plus. Columns 13, 16 and 25 are the same node too.",
            "So there are four nodes: plus, minus, column 8 and column 24. Draw them first, then put the parts between them."
          ],
          solution: "Four nodes: plus (3, 19), minus (13, 16, 25), column 8 and column 24.\n1. Both 2 kΩ resistors go from column 8 to minus, so they're in parallel: 1 kΩ.\n2. 1 kΩ and 1 kΩ share the 9 V: 4.5 V.\n3. `4.5 V / 1 kΩ = 4.5 mA`\n4. `(9 − 2) / 470 = 14.9 mA`\n5. `4.5 + 14.9 = 19.4 mA`"
        },
        quiz: [
          { ask: "Your diagram has seven nodes. Two of them are plus and minus. How many columns do you need at least?", options: [
            { text: "One for each part", why: "Parts don't need columns. The places where they meet do." },
            { text: "Five, one for each node that isn't plus or minus", right: true, why: "Plus and minus get the long lines. If more than five legs meet in a node, connect a second column with a wire." },
            { text: "Fourteen, because each node has two ends", why: "A node is one place, however many legs meet there." }
          ] },
          { ask: "On a long breadboard, everything works on the left half, and nothing has power on the right. What's likely?", options: [
            { text: "The parts on the right are all broken", why: "Possible, but not likely. One reason for all of them is more likely." },
            { text: "The battery is too weak for the whole board", why: "Then the left half would suffer too." },
            { text: "The long lines are interrupted in the middle", right: true, why: "Many long boards are built that way. Bridge the middle with two wires." }
          ] },
          { ask: "Why does each node get its own column?", options: [
            { text: "Because then you can compare the board with the diagram, node by node", right: true, why: "Checking and measuring get easy, because every letter has a place." },
            { text: "Because a column can only hold two legs", why: "It has five holes, so up to five legs meet there." },
            { text: "Because the current gets weaker in a shared column", why: "The metal inside carries the current without a problem." }
          ] }
        ],
        project: {
          title: "Touch lamp",
          brief: [
            "Plan and simulate a lamp that goes on at a touch. Skin has about a million ohms, so only a tiny current gets through. Two transistors, one after the other, make it more than 10,000 times stronger. This pair is called a Darlington.",
            circuit`
              title Touch A and B with one finger
              battery 0,0 0,9 B1 9V left
              wire 0,0 10,0
              wire 3,0 3,2
              point A 3,2 left
              point B 3,4 left
              text 3.4,3 "your finger" small left
              wire 3,4 3,6
              resistor 3,6 7,6 R1 100k
              npn 7,6 8,5 8,7 Q1
              wire 8,7 9,7
              npn 9,7 10,6 10,8 Q2
              resistor 10,0 10,2 R2 470
              led 10,2 10,4 D1 white
              wire 10,4 10,6
              wire 8,5 10,5
              wire 10,8 10,9
              wire 0,9 10,9
            `,
            "Two plans come out of this: the working circuit in the [Circuit Lab](#/lab/electronics/breadboard), and a table that says which breadboard column each node would get. The table is a thinking exercise. Nobody has to build it."
          ],
          lab: "",
          steps: [
            "Name all nodes in the diagram and make a table: node, parts, column. Every node gets a column of its own.",
            "Check your table: do both legs of any part stand in the same column? Then the part would do nothing.",
            "Now build the circuit in the lab **from your table**, without looking at the diagram. A button and a resistor of 1 MΩ in a row play the finger.",
            "Compare the result with the diagram. Every difference is a mistake in the table. Correct it there.",
            "Press the button. Measure the voltage at both bases. What do you expect, and why?",
            "Replace the 1 MΩ by 100 kΩ. Why does the brightness hardly change?",
            "Write down one thing such a circuit could be used for, for example a water alarm."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 3.5
      {
        id: "multimeter",
        title: "Measure like a professional",
        goal: "Measure volts, ohms and amperes without damaging the meter, and use the numbers to find a fault.",
        minutes: 55,
        words: ["multimeter", "voltmeter", "ammeter", "ohmmeter", "continuity", "beep", "probe", "range", "accuracy", "troubleshoot", "fault"],
        explain: [
          "A **multimeter** is an engineer's sixth sense. Nobody can see voltage, but the meter can. It has three jobs, and for each one it's connected differently. You use one on every workbench of this site, and in the [Circuit Lab](#/lab): scroll down to **Multimeter** under the board.",
          "| You want | Power | How to connect it | What to know |\n|---|---|---|---|\n| **Volts** (V⎓) | on | in parallel, the probes touch both ends of the part | the safest measurement, use it most |\n| **Ohms** (Ω), beeper | **off** | at both ends of the part | take one leg out of the circuit, or you measure the neighbors too |\n| **Amperes** (A) | on | in series: open the circuit, the meter closes the gap | the meter is like a wire here |",
          "On a real meter, the black probe always stays in the socket **COM**. The red one goes into **VΩ**. Only for amperes it moves to **mA** or **10 A**. In the lab you don't need sockets: with the power on it shows volts, with the power off ohms, and for amperes there's a *Current meter* among the parts.",
          "**How meters die:** somebody measures a current and leaves the red probe in the ampere socket. The next day they measure the voltage of a battery. In that socket the meter is a piece of wire, so it shorts the battery. That's why professionals put the red probe back after every current measurement.",
          "**The trick:** you rarely need the ampere socket. Measure the volts at a resistor you know, and divide. 3.3 V at 330 Ω are 10 mA. You don't have to open the circuit for that.",
          "**How exact is it?** A datasheet says something like *±(0.5 % + 2 digits)*. If the display shows 5.00 V, that's `0.025 + 0.02 = 0.045 V` in each direction. So the real voltage is between 4.95 and 5.05 V. Don't lose sleep over the last digit.",
          "**Finding a fault with volts.** Put the black probe on minus and leave it there. Then move the red one along the path, from plus on. Where the voltage suddenly isn't what you expected, you've just passed the fault. In a long chain, start in the middle. Each measurement then cuts the search in half."
        ],
        why: "Without a meter, you can only guess. With it, a fault that would cost you an evening takes five minutes.",
        safety: ["You measure only on the screen in this course. A real meter often has a range for wall power, but one slip with the probe can be deadly there. That's a job for trained people with the right equipment.", "Even professionals look at their probes first. If the plastic is cracked, the probe is thrown away."],
        demo: {
          text: "A working circuit, and your multimeter. First measure volts: red on A, B and C, black always on G. Then open S1 and switch to ohms.",
          bench: {
            circuit: code`
              battery 0,0 0,7 B1 9V left
              switch 0,0 4,0 S1 closed
              point A 4,0
              resistor 4,0 8,0 R1 330
              point B 8,0 right
              led 8,0 8,3 D1 red
              point C 8,3 right
              resistor 8,3 8,7 R2 100
              point G 4,7 below
              wire 0,7 8,7
            `,
            meter: true, power: "S1"
          },
          notes: [
            "Against G, the volts go down like stairs: A, then B, then C. Each step is what one part takes.",
            "Put both probes on the ends of R1. Divide the volts by 330 Ω and you know the current, without opening anything.",
            "If you measure ohms while the power is on, the meter shows nonsense. This one tells you. A real one doesn't."
          ]
        },
        practice: {
          text: "Think it through, as if you had a meter in your hand. Decide on the setting, the place and the value you expect.",
          steps: [
            { task: "A technician wants to know whether a cable is broken inside. How?", answer: "Take the cable out of the circuit, choose the beeper and measure from end to end. A beep means it's connected. Bending the cable during the test finds the breaks that only show when it moves." },
            { task: "You want to know how much current an LED gets. It has a 470 Ω resistor.", answer: "Measure the volts at the resistor and divide by 470. With 7 V, that's 15 mA. You also could open the circuit and put the meter in the gap, but why bother?" },
            { task: "You measure a resistor that's still in the circuit. It should have 10 kΩ, and the meter says 4.2 kΩ.", answer: "Other parts are in parallel, and the current of the meter goes through them too. Take one leg out and measure again. In a circuit, you can only measure less than the real value, never more. (Unless a capacitor is still charged and disturbs you.)" },
            { task: "The display shows −8.94 V. What happened?", answer: "The probes are swapped. The value is right, only the sign tells you that red touches the lower voltage. Nothing gets damaged." },
            { task: "A chain of eight blocks doesn't work. The input is fine, and the output is dead. Where do you measure first?", answer: "In the middle, after block 4. If it's good there, the fault is in blocks 5 to 8. Then measure after block 6. With three measurements you've found one block out of eight." }
          ]
        },
        exercise: {
          kind: "circuit",
          task: [
            "Two LEDs, and both stay dark. **Each branch has one broken part.** Find out which one, only by measuring.",
            "Black probe on G, red one on the other letters. If volts aren't enough to decide, open S1 and measure ohms. Then choose your answers."
          ],
          bench: {
            circuit: code`
              battery 0,0 0,8 B1 9V left
              switch 0,0 4,0 S1 closed
              wire 4,0 10,0
              point A 4,0
              resistor 5.5,0 5.5,3 R1 470
              point B 5.5,3 left
              led 5.5,3 5.5,6 D1 red
              wire 5.5,6 5.5,8
              resistor 10,0 10,3 R2 470
              point C 10,3 right
              led 10,3 10,6 D2 green
              wire 10,6 10,8
              point G 2.5,8 below
              wire 0,8 10,8
            `,
            controls: [
              { pick: "left", label: "Left LED: what's the reason?", options: [["", "Choose one"], ["R1 open", "R1 is broken inside, no connection"], ["D1 open", "D1 is broken inside, no connection"], ["D1 short", "D1 has a short circuit inside"]] },
              { pick: "right", label: "Right LED: what's the reason?", options: [["", "Choose one"], ["R2 open", "R2 is broken inside, no connection"], ["D2 open", "D2 is broken inside, no connection"], ["D2 short", "D2 has a short circuit inside"]] }
            ],
            meter: true, power: "S1", quiet: true,
            faults: { D1: "open", D2: "short" }
          },
          goals: [
            ["You found the fault of the left LED", (c) => c.pick("left") === "D1 open" || "Not that one. If it were the reason, what would you measure at B?"],
            ["You found the fault of the right LED", (c) => c.pick("right") === "D2 short" || "Not that one. If it were the reason, what would you measure at C, in volts and in ohms?"]
          ],
          hints: [
            "Think it through before you measure: if R1 were broken, no voltage would arrive at B. If D1 were broken, B would have the full 9 V, because no current flows and R1 takes nothing.",
            "On the right, C has 0 V. There are two explanations: R2 doesn't let anything through, or D2 connects C directly to G.",
            "Volts can't tell the two apart. Open S1 and measure ohms, first between A and C, then between C and G. What should a good R2 show?"
          ],
          solution: {
            settings: { left: "D1 open", right: "D2 short" },
            text: "**Left:** B has 9 V. So R1 lets the voltage through, but no current flows. D1 is interrupted.\n**Right:** C has 0 V. With the power off, the meter shows 470 Ω between A and C, so R2 is fine. Between C and G it beeps: D2 has a short circuit inside.\nBoth LEDs were dark, but for opposite reasons."
          }
        },
        quiz: [
          { ask: "How do you measure a current with the ampere setting?", options: [
            { text: "Touch both ends of the part with the probes", why: "That's how you measure volts. In the ampere setting, the meter would short the part." },
            { text: "Open the circuit and put the meter into the gap", right: true, why: "Then the whole current has to go through the meter." },
            { text: "Hold one probe to plus and leave the other in the air", why: "Then nothing flows at all." }
          ] },
          { ask: "The ohmmeter shows 510 Ω for a resistor of 1 kΩ that's soldered into a circuit. What's most likely?", options: [
            { text: "Something else is in parallel with it", right: true, why: "Take one leg out and measure again before you blame the resistor." },
            { text: "The resistor has lost half of its ohms", why: "Resistors hardly ever get smaller. When they burn, they usually get bigger or open." },
            { text: "The battery of the meter is empty", why: "That can cause wrong readings, but check the simple explanation first." }
          ] },
          { ask: "At a closed switch you measure 0.8 V between its two contacts, while current flows. What does that mean?", options: [
            { text: "The switch is perfect, because 0.8 V isn't much", why: "A good closed switch shows almost 0 V." },
            { text: "The switch is open", why: "Then you'd measure nearly the whole battery voltage." },
            { text: "Its contacts are worn or dirty and act like a resistor", right: true, why: "It takes voltage that the rest of the circuit needs, and it gets warm." }
          ] }
        ],
        project: {
          title: "Meter training",
          brief: ["Ten measurements in the [Circuit Lab](#/lab/electronics/multimeter), and for each one a guess first. After this, the meter feels like a normal tool."],
          lab: code`
            battery 1,1 1,9 B1 9V
            switch 1,1 4,1 S1 closed
            wire 4,1 14,1
            resistor 6,1 6,5 R1 1k
            resistor 6,5 6,9 R2 2.2k
            resistor 10,1 10,5 R3 470
            led 10,5 10,9 D1 red
            resistor 14,1 14,9 R4 10k
            wire 1,9 14,9
          `,
          steps: [
            "Make a table with four columns: what, setting (volts or ohms), expected, measured.",
            "**Volts, power on:** the battery, R1, R2, R3 and the LED. Guess each one first.",
            "Swap the red and the black probe once. What does the minus sign tell you?",
            "Work out the current through the LED from the volts at R3. Then put a current meter into that branch and compare.",
            "**Ohms, power off:** measure R4 with S1 closed. Why does the meter show less than 10 kΩ?",
            "Find a way to measure the true value of R4. Which connection do you have to open?",
            "Measure across the open and the closed switch in ohms. What would a beeper do each time?",
            "Write a rule for each of the two settings: what has to be true before you touch the circuit?"
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 3.6
      {
        id: "simulation",
        title: "Simulate like an engineer",
        goal: "Use a simulator the right way, and know what it can't tell you.",
        minutes: 60,
        words: ["simulation", "simulator", "spice", "ltspice", "model", "python", "step", "circuit lab"],
        explain: [
          "A **simulator** calculates your circuit before it exists. You can try ten versions in ten minutes, and nothing burns. The [Circuit Lab](#/lab) on this site is one, and so is every workbench in these lessons.",
          "| Tool | Good for |\n|---|---|\n| The [Circuit Lab](#/lab) | your own circuits, measuring, quick ideas |\n| The [Coding Workspace](#/code) with its pretend boards | programs for Arduino and Pico |\n| A small program of your own | one question, answered exactly the way you want |\n| Big programs such as LTspice | what companies use: serious analysis with exact models of real parts |",
          "**How does it work inside?** It cuts time into tiny steps. In each step it asks: what are the voltages now, which currents do they cause, and what does that change until the next step? Let's do it by hand for a capacitor of 100 µF that's charged from 5 V through 10 kΩ, with steps of 0.1 seconds:",
          "| Time | Voltage at C | Left for R | Current | Rise in 0.1 s |\n|---|---|---|---|---|\n| 0.0 s | 0 V | 5 V | 0.5 mA | 0.5 V |\n| 0.1 s | 0.5 V | 4.5 V | 0.45 mA | 0.45 V |\n| 0.2 s | 0.95 V | 4.05 V | 0.405 mA | 0.405 V |\n| 0.3 s | 1.355 V | ... | ... | ... |",
          "The rise is `current / farads × step`. That's the whole secret. A real simulator does the same thing with thousands of nodes and much smaller steps.",
          "**Use it like an engineer:** first write down what you expect, then simulate, then compare. If the result surprises you, either you've learned something or you've drawn something wrong. Try the extremes too: an empty battery, the hottest day, a sensor that's not connected.",
          "**What it doesn't know:** loose wires, tired batteries, heat, dust, parts that differ from each other, and everything you forgot to draw. *It works in the simulator* means that the idea is good. It doesn't mean that the device is good."
        ],
        why: "Companies simulate because a mistake on the screen costs a minute and a mistake in 10,000 finished devices can cost the company.",
        demo: {
          text: "The same capacitor (10 kΩ, 100 µF, 5 V), once exact and once simulated. Make the steps bigger and watch the simulation go wrong.",
          explorer: {
            sliders: [{ id: "step", label: "Length of one step", min: 0.05, max: 2, step: 0.05, value: 0.25, show: (v) => `${v} s` }],
            chart: ({ step }) => {
              const points = [];
              for (let time = 0, volts = 0; time <= 6.001; time += step) { points.push([Number(time.toFixed(3)), volts]); volts += (5 - volts) * step; }
              return {
                x: { label: "Time", unit: "s", max: 6 }, y: { label: "Voltage at C", unit: "V", max: 10 },
                lines: [{ name: "Exact", points: Array.from({ length: 121 }, (_, i) => [i / 20, 5 * (1 - Math.exp(-i / 20))]) }, { name: "Simulated", points, dots: step >= 0.2 }],
                marks: [{ y: 5, name: "supply" }]
              };
            },
            reads: ({ step }) => { let volts = 0; for (let i = 0; i < Math.round(1 / step); i++) volts += (5 - volts) * step; return [["Steps in 6 seconds", String(Math.round(6 / step))], ["Exact after 1 s", "3.16 V"], ["Simulated after about 1 s", `${volts.toFixed(2)} V`]]; },
            say: ({ step }) => (step <= 0.1 ? "Small steps: both lines are nearly the same." : step < 1 ? "The simulation runs ahead, because it uses the current from the beginning of a step for the whole step." : step === 1 ? "One jump, and it's full. The curve is gone." : "**Now it shows voltages above 5 V.** A real capacitor could never do that. The steps are too big for this circuit.")
          },
          notes: [
            "The circuit is the same every time. Only the way it's calculated changes.",
            "With steps longer than 1 s, the simulator invents an overshoot. If a simulation shows something wild, make the steps smaller and see whether it stays.",
            "Good simulators choose their steps themselves. But they can be fooled too, and then your common sense has to notice it."
          ]
        },
        practice: {
          text: "You're going to simulate your [night light from level 2](#/lesson/electronics/ics-datasheets/6). Prepare it like a professional.",
          steps: [
            { task: "What do you write down before you start the simulator?", answer: "The values you expect: voltage at the base in the light and in the dark, and the current through the LED. Without them, every result looks plausible." },
            { task: "The simulator shows 12 mA through the LED, and you calculated 12.3 mA. Which one is right?", answer: "Both. The simulator uses a slightly different voltage for the LED. If two ways of looking at it differ by a few percent, that's a good sign." },
            { task: "It shows 0 mA. What do you check first?", answer: "Your drawing: a missing ground, a wire that only seems to touch, a part the wrong way round. Beginners blame the simulator, and it's the drawing in 9 of 10 cases." },
            { task: "Everything works. Which three extreme cases do you try?", answer: "For example: a battery that's down to 7 V, a room that's never completely dark, and a transistor with the smallest gain from the datasheet." },
            { task: "It works in all three cases. Is it a finished product?", answer: "No. The simulator doesn't know that the LED shines on the LDR, that a wire can get loose, or that a room is damp. A company would now build prototypes and test them. For this course, the simulated and well-tested design is the goal." }
          ]
        },
        exercise: {
          kind: "python",
          task: [
            "Write the heart of a simulator. The function `charge_time` finds out how long a capacitor needs to reach a target voltage. Two lines are missing.",
            "You don't need to know Python for this. Everything after `#` is a note for people. `voltage = voltage + 1` means: take the old value, add 1 and keep the result.",
            "1. Work out the **current**: the volts that are left for the resistor, divided by the ohms.\n2. Work out the new **voltage**: the old one, plus `current / farads * step`."
          ],
          files: {
            "main.py": code`
              def charge_time(supply, ohms, farads, target):
                  step = 0.001                 # one step is a thousandth of a second
                  voltage = 0                  # the capacitor starts empty
                  for n in range(60000):       # at most 60 seconds
                      if voltage >= target:
                          return n * step      # it's there: this many seconds have passed
                      current = 0              # 1. replace the 0
                      voltage = voltage + 0    # 2. replace the 0
                  return None                  # it never gets there

              # 5 V, 10 kΩ, 100 µF: how long until 3.16 V?
              print(charge_time(5, 10000, 0.0001, 3.16), "seconds")
            `
          },
          tests: code`
            def _near(seconds, right):
                assert seconds is not None, "It never reached the target. Does the voltage rise in every step?"
                assert abs(seconds - right) < 0.02 * right, f"It says {seconds:.2f} s, and it should be about {right:.2f} s."

            def test_first():
                """5 V, 10 kΩ and 100 µF need about 1 second to reach 3.16 V"""
                _near(program.get("charge_time")(5, 10000, 0.0001, 3.16), 1.0)

            def test_resistor():
                """Twice the ohms take twice as long"""
                _near(program.get("charge_time")(5, 20000, 0.0001, 3.16), 2.0)

            def test_other_supply():
                """9 V, 4.7 kΩ and 470 µF need about 1.8 seconds to reach 5 V"""
                _near(program.get("charge_time")(9, 4700, 0.00047, 5), 1.79)

            def test_never():
                """A target above the supply is never reached"""
                assert program.get("charge_time")(5, 10000, 0.0001, 6) is None, "5 V can't charge a capacitor to 6 V. Is the current calculated from what's left for the resistor?"
          `,
          hints: [
            "What's left for the resistor? The supply minus the voltage that the capacitor already has.",
            "In Python, that's `(supply - voltage)`. The brackets make sure it's calculated before the division.",
            "The two lines look like the table in the lesson: `current = (supply - voltage) / ohms`, and the rise is `current / farads * step`."
          ],
          solution: {
            "main.py": code`
              def charge_time(supply, ohms, farads, target):
                  step = 0.001
                  voltage = 0
                  for n in range(60000):
                      if voltage >= target:
                          return n * step
                      current = (supply - voltage) / ohms              # Ohm's law for what's left
                      voltage = voltage + current / farads * step      # the capacitor fills up a little
                  return None

              print(charge_time(5, 10000, 0.0001, 3.16), "seconds")
            `
          }
        },
        quiz: [
          { ask: "Your simulation shows 14 V in a circuit with a 9 V battery and no coil. What do you think first?", options: [
            { text: "Great, a free voltage booster", why: "Resistors, capacitors and one battery can't do that here." },
            { text: "The steps are too big, or there's a mistake in the drawing", right: true, why: "If a result contradicts the basic rules, look for the mistake before you believe it." },
            { text: "The battery model is better than real batteries", why: "A model battery gives exactly its voltage, and not more." }
          ] },
          { ask: "Why do you write down the expected value before you simulate?", options: [
            { text: "Because the simulator asks for it", why: "It doesn't. This step is for you." },
            { text: "To save computing time", why: "The simulator calculates the same way with or without it." },
            { text: "Because otherwise you'd believe any number that appears", right: true, why: "Only a comparison shows you that something is wrong." }
          ] },
          { ask: "Which fault will a normal circuit simulator **not** show you?", options: [
            { text: "A loose wire on your breadboard", right: true, why: "It calculates the circuit you drew, with perfect connections." },
            { text: "A resistor with the wrong value", why: "It'll show wrong voltages, if you've drawn the wrong value." },
            { text: "An LED the wrong way round", why: "It'll show that no current flows." }
          ] }
        ],
        project: {
          title: "Three ways to the same number",
          brief: ["Get the same number in three ways: calculate it, read it in the [Circuit Lab](#/lab/electronics/simulation), and let your own small simulator work it out in the Coding Workspace. Then explain every difference. It's the best way to find out how much you can trust each of them."],
          kind: "python",
          lab: code`
            battery 2,1 2,9 B1 5V
            switch 2,1 6,1 S1 open
            resistor 6,1 10,1 R1 10k
            ecap 10,1 10,9 C1 220u
            wire 2,9 10,9
          `,
          steps: [
            "The board charges a capacitor. Calculate its time constant. Which voltage should C1 have after exactly one time constant?",
            "Close S1 in the lab and watch C1. Count how many seconds it takes to reach that voltage.",
            "Press *Open code* and write your simulator: start with `volts = 0`, and repeat *current, then new voltage* in small steps. The exercise of this lesson shows how.",
            "Print the voltage once per second, for 10 seconds.",
            "Make a table with three columns: calculated, lab, your program. Work out the differences in percent.",
            "Explain each difference above 5 %: step size, your counting, or a mistake?",
            "Make the steps of your program ten times bigger, and ten times smaller. What happens to the result?"
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 3.7
      {
        id: "design-a-circuit",
        title: "Design a circuit from requirements",
        goal: "Go from a wish to a finished design that works even when every part is at the edge of its tolerance.",
        minutes: 75,
        words: ["design", "requirements", "worst case", "tolerance", "trade-off", "usb", "power bank", "led light", "margin"],
        explain: [
          "So far, somebody gave you a circuit. Now somebody gives you a **problem**: *I'd like a small reading light that runs from my power bank.* This lesson shows you how to get from that sentence to a circuit, and the project at the end is the real thing.",
          "**1. Turn the wish into numbers.** Ask until you can test it. How bright? Compare it with a light that's bright enough. From where does the power come? USB, so 5 V. How long should it run? How big may it be?",
          "**2. Draw the blocks.** Power (USB) → protection → switch → LEDs. Do you need a brain? No. Leave out what isn't needed. A part that isn't there can't break.",
          "**3. Choose and calculate.** A white LED takes about 3 V, and 15 mA is a comfortable current. `R = (5 − 3) / 0.015 = 133 Ω`. Each LED gets its own resistor. If several shared one, the LED that needs the least voltage would take most of the current.",
          "**4. Now ask the question that separates engineers from tinkerers: what if everything goes wrong at the same time?** USB isn't exactly 5 V. It can be anything from 4.75 to 5.25 V, and less at the end of a thin cable. White LEDs take between 2.8 and 3.4 V, even from the same bag. Resistors are off by 5 %. So calculate two more times:",
          "| Case | USB | LED | Resistor | Current |\n|---|---|---|---|---|\n| Typical | 5.00 V | 3.0 V | 133 Ω | 15 mA |\n| Brightest | 5.25 V | 2.8 V | 126 Ω | 19 mA |\n| Darkest | 4.75 V | 3.4 V | 140 Ω | 10 mA |",
          "Is that okay? 19 mA is still below the limit of 20 mA, and 10 mA is still bright enough. The design survives its worst case. If it didn't, you'd change it now, on paper, for free.",
          "**5. Decide and write down why.** Not only *133 Ω*, but *133 Ω, because the LED stays below 20 mA even at 5.25 V*. In half a year you'll have forgotten it, and the next person never knew."
        ],
        why: "Anybody can make one device work once. A design is good when the hundredth one works too, with other parts, on another day, for another person.",
        safety: "Real USB power supplies can deliver 2 A or more. That's enough to make a thin wire glow. That's why engineers put a small fuse right behind the plug, and why you test the short circuit here in the lab, where it's only a message.",
        demo: {
          text: "How much do your LEDs differ in brightness, just because no two are the same? The resistor is always chosen for 15 mA with a typical LED (3.1 V). Only the supply changes.",
          explorer: {
            sliders: [{ id: "supply", label: "Supply voltage", min: 3.6, max: 12, step: 0.2, value: 5, show: (v) => `${v} V` }],
            chart: ({ supply }) => {
              const ohms = (supply - 3.1) / 0.015;
              return {
                x: { label: "Voltage this LED really takes", unit: "V", min: 2.8, max: 3.4 }, y: { label: "Current", unit: "mA", max: 30 },
                lines: [{ name: "Current through the LED", points: Array.from({ length: 31 }, (_, i) => [Number((2.8 + i * 0.02).toFixed(2)), Math.max(0, (supply - 2.8 - i * 0.02) / ohms * 1000)]) }],
                marks: [{ y: 20, name: "limit" }]
              };
            },
            reads: ({ supply }) => { const ohms = (supply - 3.1) / 0.015; return [["Resistor", MB.circuit.amount(ohms, "Ω")], ["Current, from the darkest to the brightest LED", `${Math.max(0, (supply - 3.4) / ohms * 1000).toFixed(1)} to ${((supply - 2.8) / ohms * 1000).toFixed(1)} mA`], ["Energy lost in the resistor", `${Math.round((supply - 3.1) / supply * 100)} %`]]; },
            say: ({ supply }) => (supply < 4.2 ? "**Little is lost, but the LEDs differ wildly.** There's hardly any voltage left for the resistor, so it can't even things out." : supply < 7 ? "A good compromise: the LEDs look alike, and less than half or about half of the energy is lost." : "**The LEDs all look the same, but most of the energy only heats the resistors.** For this voltage, put two or three LEDs in series.")
          },
          notes: [
            "The resistor needs some voltage to do its job. As a rule of thumb, give it at least a third of the supply.",
            "At 12 V, one LED with its resistor wastes three quarters of the energy. Three LEDs in series waste only a quarter. That's how LED strips are built.",
            "No value on this slider is perfect. Design means choosing which disadvantage you can live with."
          ]
        },
        practice: {
          text: "Another customer: *I want a sign with eight red LEDs for my door. It should run from a 9 V power supply.*",
          steps: [
            { task: "Which three questions do you ask first?", answer: "For example: Should it be readable in daylight or only at night? Does it have to be on all the time? How much current can the power supply deliver? The answers change the design, so ask before you calculate." },
            { task: "A red LED takes about 2 V. How many can you put in series on 9 V, if the resistor should get about a third?", answer: "A third of 9 V is 3 V. That leaves 6 V, so three LEDs. With eight LEDs, that's awkward. Two groups of three and one group of two work, or four groups of two." },
            { task: "Take four groups of two LEDs with 10 mA each. Which resistor?", answer: "`(9 − 4) / 0.01 = 500 Ω`. The next bigger value is 560 Ω, and that gives 8.9 mA." },
            { task: "Check the worst case: the supply has 9.9 V, the LEDs take only 1.8 V each, and the resistor is 5 % too small.", answer: "`(9.9 − 3.6) / 532 = 11.8 mA`. That's far below 20 mA. The heat in the resistor is `6.3 V × 0.0118 A = 0.075 W`, also fine." },
            { task: "What's the total current, and what do you write next to the plug of the sign?", answer: "Four groups with about 9 mA are 36 mA, at most 47 mA. Write: *9 V DC, 50 mA, plus inside*. Somebody will try another plug one day." }
          ]
        },
        exercise: {
          kind: "circuit",
          task: [
            "Design the LED part of the reading light. The bench shows one branch, and all branches are the same. Requirements:",
            "- Even at **5.25 V**, no LED gets more than **20 mA**.\n- Even at **4.75 V**, each LED gets at least **12 mA**.\n- All branches together never take more than **100 mA**.\n- All branches together have at least **60 mA**, even in the weakest case. Otherwise it's too dark, and some power banks switch themselves off."
          ],
          bench: {
            circuit: code`
              battery 0,0 0,6 USB 5V left
              fuse 0,0 4,0 F1 0.5
              resistor 4,0 7.5,0 R1 220
              led 7.5,0 7.5,6 D1 white
              wire 0,6 7.5,6
            `,
            controls: [
              { part: "USB", label: "Voltage of the USB supply", options: [["4.75", "4.75 V (the lowest)"], ["5", "5 V (typical)"], ["5.25", "5.25 V (the highest)"]] },
              { part: "R1", label: "Resistor in each branch", options: ["82", "100", "120", "150", "220"] },
              { pick: "branches", label: "Number of branches", options: [["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"], ["8", "8"]] }
            ],
            start: { USB: "5", R1: "220", branches: "8" },
            reads: [["Current in one branch", (c) => c.amps("D1"), "A"], ["All branches together", (c) => c.amps("D1") * Number(c.pick("branches")), "A"]]
          },
          goals: [
            ["At 5.25 V, each LED gets 20 mA or less", (c) => { const i = c.when({ USB: 5.25 }).amps("D1"); return i <= 0.02 || `It would get ${amount(i, "A")}.`; }],
            ["At 4.75 V, each LED gets 12 mA or more", (c) => { const i = c.when({ USB: 4.75 }).amps("D1"); return i >= 0.012 || `It would only get ${amount(i, "A")}.`; }],
            ["Never more than 100 mA together", (c) => { const i = c.when({ USB: 5.25 }).amps("D1") * Number(c.pick("branches")); return i <= 0.1 || `In the worst case it's ${amount(i, "A")}.`; }],
            ["Never less than 60 mA together", (c) => { const i = c.when({ USB: 4.75 }).amps("D1") * Number(c.pick("branches")); return i >= 0.06 || `In the weakest case it's only ${amount(i, "A")}.`; }]
          ],
          hints: [
            "First find the resistor. The LED takes about 3 V. Calculate the current for 5.25 V and for 4.75 V.",
            "`(5.25 − 3) / 0.02` tells you the smallest resistor that's allowed, and `(4.75 − 3) / 0.012` the biggest one.",
            "When the resistor is right, multiply the highest and the lowest current by the number of branches. The first must stay below 100 mA, the second above 60 mA."
          ],
          solution: {
            settings: { USB: "5", R1: "120", branches: "5" },
            text: "The resistor has to be between `2.25 / 0.02 = 113 Ω` and `1.75 / 0.012 = 146 Ω`. The only standard value on the list is **120 Ω**. That gives about 14 mA at 4.75 V and 18 mA at 5.25 V. With **5 branches** you have about 71 to 91 mA. Four branches are too weak, and six go over 100 mA. You designed it for the edges, so it works everywhere in between.\n\nThe bench uses typical LEDs. If yours take only 2.8 V, 120 Ω would let through a little more than 20 mA. So measure a few of your own, or choose 130 Ω."
          }
        },
        quiz: [
          { ask: "Your design works with 5.0 V on your table. What do you check next?", options: [
            { text: "Whether it works at the lowest and the highest supply voltage", right: true, why: "Your customer has a different power supply. Test the edges, not the middle." },
            { text: "Whether you can sell it", why: "First make sure that the next one works too." },
            { text: "Nothing, because 5 V is the standard", why: "The standard allows a range. Real supplies use all of it." }
          ] },
          { ask: "Why does every LED branch get its own resistor?", options: [
            { text: "So the light can be repaired more easily", why: "It helps a little, but it isn't the reason." },
            { text: "Because LEDs differ, and with a shared resistor one of them would take most of the current", right: true, why: "A small difference in voltage makes a big difference in current. Each resistor evens out its own LED." },
            { text: "Because one resistor can't take 100 mA", why: "A bigger one could. The problem is how the current splits." }
          ] },
          { ask: "Which note in your design documents helps the most in a year?", options: [
            { text: "R1 = 120 Ω", why: "That's in the diagram already. Nobody knows why it isn't 100." },
            { text: "I tried several resistors, and this one looked good", why: "That's honest, but the next person can't build on it." },
            { text: "R1 = 120 Ω, so that the LED stays below 20 mA even at 5.25 V", right: true, why: "The reason lets others check it, and change it without breaking something." }
          ] }
        ],
        project: {
          title: "Reading light for a power bank",
          brief: [
            "Design a reading light that runs from USB. You start with a wish, not with a circuit. The numbers from the exercise are a good beginning, but the light has to fit a person: somebody who reads in bed and doesn't want to wake anyone.",
            "It isn't finished when it lights up in the [Circuit Lab](#/lab/electronics/design-a-circuit). It's finished when it meets your requirements in the worst case, and when somebody else could copy it from your notes."
          ],
          lab: "",
          steps: [
            "Write at least four requirements with numbers: how bright (how many LEDs with how much current), how long, how hot, how safe.",
            "Write down the blocks and how they're connected: power, protection, switch, light.",
            "Calculate the resistor, the number of LEDs, the total current and the heat. Do it three times: typical (5 V), brightest (5.25 V) and darkest case (4.75 V).",
            "Build one branch in the lab with a 5 V battery, a fuse, a switch, a resistor and a white LED. Test it, then add the others.",
            "Check the edges: set the battery to 4.5 V, a bit worse than your darkest case. Is there still enough light?",
            "Test it systematically: every requirement gets at least one measurement.",
            "Create a short circuit behind the fuse on purpose. Does the fuse melt? Repair it with *Undo*.",
            "Some power banks switch off when less than about 50 mA flows. How much does your light take? What are your options?",
            "Write down each decision with its reason, so somebody else could copy it in the lab."
          ]
        }
      }
    ]
  });
})();
