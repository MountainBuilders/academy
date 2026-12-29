// level-2.js = Electronics, level 2: Electronic Components.
// circuit`...` draws a diagram, code`...` holds the text of a circuit for the workbench. See js/services/circuit-solver.js.
(() => {
  const { code, turn, lessonCircuit: circuit, lessonBreadboard: breadboard, lessonChart: chart } = MB;
  const amount = (value, unit) => MB.circuit.amount(value, unit);
  // Says what is wrong with a current that should be between two limits
  const between = (value, low, high, unit) => (value < low ? `It's ${amount(value, unit)}. That's too little.` : value > high ? `It's ${amount(value, unit)}. That's too much.` : true);

  MB.addLevel("electronics", {
    title: "Electronic Components",
    text: "Meet the parts one family at a time: what each one does, how to choose it, and what kills it. At the end you read a datasheet and build a light that switches itself on in the dark.",
    skills: ["Choosing resistors, capacitors, diodes and transistors", "Switching bigger loads with a transistor", "Reading sensors with a voltage divider", "Reading datasheets"],
    project: "ics-datasheets",
    lessons: [
      // ------------------------------------------------------------ LESSON 2.1
      {
        id: "resistors",
        title: "Resistors: the part you'll use most",
        goal: "Read, choose and combine resistors, and divide a voltage with two of them.",
        minutes: 50,
        words: ["resistor", "color code", "ohm", "tolerance", "e12", "voltage divider", "potentiometer", "knob", "pot", "bands"],
        explain: [
          "A **resistor** limits the current. That sounds humble, but you'll use it more than any other part. It protects LEDs, divides voltages and turns sensors into signals.",
          "Small resistors have no numbers on them, only colored bands:",
          "| Color | Digit or number of zeros |\n|---|---|\n| black | 0 |\n| brown | 1 |\n| red | 2 |\n| orange | 3 |\n| yellow | 4 |\n| green | 5 |\n| blue | 6 |\n| violet | 7 |\n| gray | 8 |\n| white | 9 |",
          "**Four bands:** digit, digit, number of zeros, tolerance. *Yellow, violet, red, gold* is 4, 7 and two zeros: 4700 Ω, or 4.7 kΩ. Gold means ±5 %, so the real value is between 4465 and 4935 Ω.\n**Five bands:** three digits, then the zeros. *Yellow, violet, black, brown, brown* is 470 and one zero, so 4.7 kΩ again. The last brown means ±1 %.",
          breadboard`
            title Look at the bands: 330 Ω, 1 kΩ, 4.7 kΩ and 10 kΩ
            columns 26
            resistor h2 h6 330
            resistor h8 h12 1k
            resistor h14 h18 4.7k
            resistor h20 h24 10k
          `,
          "You can't buy every value. The common series (E12) has 10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68 and 82, and then the same again with more zeros. If you calculate 250 Ω, you take 220 or 270. Ask yourself on which side it's safe. For an LED that's the bigger one, because it means less current.",
          "Two resistors in a row share the voltage. The bigger one gets the bigger part. That's a **voltage divider**, one of the most useful circuits there is:",
          circuit`
            title The voltage divider: A is a third of the supply
            battery 0,0 0,6 B1 9V left
            wire 0,0 4,0
            resistor 4,0 4,3 R1 20k
            resistor 4,3 4,6 R2 10k
            wire 0,6 4,6
            wire 4,3 6.5,3
            point A 6.5,3 right
            point G 4,6 below
          `,
          "`V at A = supply × R2 / (R1 + R2)`, so here `9 × 10 / 30 = 3 V`.",
          "A **potentiometer** (a knob, a volume control) is a divider you can turn. Its middle leg slides along a resistor and picks up any voltage between the two ends."
        ],
        why: "Half of all design questions end with *which resistor?* If you can answer that, you can already design a lot.",
        demo: {
          text: "A divider with something connected to it. The load RL stands for whatever uses the voltage at A. Change it and watch what happens to A.",
          bench: {
            circuit: code`
              battery 0,0 0,6 B1 9V left
              wire 0,0 4,0
              resistor 4,0 4,3 R1 10k
              resistor 4,3 4,6 R2 10k
              wire 0,6 8,6
              wire 4,3 8,3
              resistor 8,3 8,6 RL 100M show="load"
              point A 6,3
              point G 6,6 below
            `,
            controls: [
              { part: "R1", label: "R1", options: ["1k", "4.7k", "10k", "20k", "47k"] },
              { part: "R2", label: "R2", options: ["1k", "4.7k", "10k", "20k", "47k"] },
              { part: "RL", label: "Load at A", options: [["100M", "nothing"], ["100k", "100 kΩ"], ["10k", "10 kΩ"], ["1k", "1 kΩ"]] }
            ],
            start: { R1: "10k", R2: "10k" },
            reads: [["Voltage at A", (c) => c.volts("A", "G"), "V"], ["Current from the battery", (c) => c.amps("B1"), "A"]]
          },
          notes: [
            "Two equal resistors give exactly half: 4.5 V. It doesn't matter if both have 1 kΩ or both have 47 kΩ.",
            "Connect a load of 1 kΩ and the voltage collapses to 0.75 V. The load sits next to R2, so the lower half suddenly has far fewer ohms.",
            "Rule of thumb: the load should have at least ten times the resistance of R2. A divider is good for signals and bad as a power supply."
          ]
        },
        practice: {
          text: "Four small decisions with resistors.",
          steps: [
            { task: "A resistor has the bands brown, black, orange, gold. Which value is it?", answer: "1, 0 and three zeros: 10 000 Ω, so **10 kΩ** with ±5 %." },
            { task: "You calculate 310 Ω for an LED. Which E12 value do you take, and why?", answer: "330 Ω. It's the next bigger one, so the LED gets a little less than planned. Nobody will see the difference." },
            { task: "A board gives 5 V, but a chip only allows 3.3 V at its input. Which part of the voltage has to stay at R2?", answer: "`3.3 / 5 = 0.66`, so about two thirds. R2 needs twice as many ohms as R1. For example R1 = 10 kΩ and R2 = 20 kΩ gives `5 × 20 / 30 = 3.33 V`." },
            { task: "Why not use 1 Ω and 2 Ω? The proportion is the same.", answer: "Because `5 / 3 = 1.7 A` would flow all the time, just to make a signal. That's 8 watts of heat. With 30 kΩ it's 0.17 mA." }
          ]
        },
        exercise: {
          kind: "circuit",
          task: ["A chip reads a 9 V battery to show how full it is. Its input may get **2.9 to 3.1 V** when the battery has 9 V. The divider works day and night, so it may take **less than 1 mA**.", "The input itself behaves like a load of 1 MΩ. Calculate, then choose R1 and R2."],
          bench: {
            circuit: code`
              battery 0,0 0,6 B1 9V left
              wire 0,0 4,0
              resistor 4,0 4,3 R1 200
              resistor 4,3 4,6 R2 100
              wire 0,6 8,6
              wire 4,3 8,3
              resistor 8,3 8,6 RL 1M show="input 1 MΩ"
              point A 6,3
              point G 6,6 below
            `,
            controls: [{ part: "R1", label: "R1", options: ["200", "2k", "20k", "200k"] }, { part: "R2", label: "R2", options: ["100", "1k", "10k", "100k"] }],
            start: { R1: "2k", R2: "10k" },
            reads: [["Voltage at A", (c) => c.volts("A", "G"), "V"]]
          },
          goals: [
            ["A has 2.9 to 3.1 V", (c) => between(c.volts("A", "G"), 2.9, 3.1, "V")],
            ["The battery loses less than 1 mA", (c) => c.amps("B1") < 0.001 || `It loses ${amount(c.amps("B1"), "A")} all the time. A bigger pair of resistors would help.`]
          ],
          hints: [
            "3 V is one third of 9 V. How many times bigger than R2 must R1 be?",
            "Four pairs have the right proportion. Calculate the current for each: 9 V divided by R1 + R2.",
            "The biggest pair takes the least current. But the input with its 1 MΩ sits next to R2, so check what that does to the voltage."
          ],
          solution: {
            settings: { R1: "20k", R2: "10k" },
            text: "R1 has to be twice R2, because R1 gets 6 V and R2 gets 3 V. The current is `9 / 30 000 = 0.3 mA`. The pair 200 Ω and 100 Ω would take 30 mA, and 2 kΩ with 1 kΩ still takes 3 mA. The pair 200 kΩ and 100 kΩ takes very little, but the input with its 1 MΩ then pulls A down to 2.8 V. **20 kΩ and 10 kΩ** is the balance."
          }
        },
        quiz: [
          { ask: "Red, red, brown, gold. Which resistor is it?", options: [
            { text: "22 Ω", why: "The third band adds a zero: brown means one zero." },
            { text: "220 Ω", right: true, why: "2, 2 and one zero." },
            { text: "2.2 kΩ", why: "That would be red, red, red: 2, 2 and two zeros." }
          ] },
          { ask: "R1 and R2 are in a row on 12 V. R1 has 1 kΩ, R2 has 3 kΩ. What is the voltage across R2?", options: [
            { text: "9 V", right: true, why: "R2 has three quarters of the ohms, so it gets three quarters of the voltage." },
            { text: "3 V", why: "That's what R1 gets. The bigger resistor gets the bigger part." },
            { text: "6 V", why: "Half would only be right if both had the same value." }
          ] },
          { ask: "Can you run a small motor from the middle of a voltage divider?", options: [
            { text: "Yes, that's what dividers are for", why: "Dividers are for signals that need almost no current." },
            { text: "Yes, if the resistors are big enough", why: "Big resistors make it worse, because they let even less current through." },
            { text: "No, the motor pulls the voltage down as soon as it takes current", right: true, why: "A motor has only a few ohms. Next to R2 it changes the divider completely. You need a voltage regulator, and that comes in level 5." }
          ] }
        ],
        project: {
          title: "A dimmer with a knob",
          brief: ["Build an LED that you can turn brighter and darker with a potentiometer.", "Use only two of its three legs: the middle one and one end. Then it works as a resistor you can change.", circuit`
            title The knob limits the current. R1 protects the LED when the knob is at zero.
            battery 0,0 0,4 B1 9V left
            resistor 0,0 3.5,0 R1 470
            resistor 3.5,0 7,0 RV1 10k show="knob 0 to 10 kΩ"
            led 7,0 7,4 D1 red
            wire 0,4 7,4
          `],
          parts: ["9 V battery with a clip", "Resistor 470 Ω", "Potentiometer 10 kΩ", "Red LED", "Breadboard and wires"],
          simulate: "Tinkercad Circuits has a potentiometer you can turn while the simulation runs. It also shows a warning if the LED gets too much current.",
          steps: [
            "Calculate the current with the knob at 0 Ω and at 10 kΩ. An LED takes about 2 V.",
            "Explain in one sentence what would happen without R1.",
            "Build it, with the knob in the middle position.",
            "Turn it slowly. At which position does the LED look half as bright? Compare that with the current you calculated.",
            "Swap to the other end leg of the potentiometer. What changed, and why?"
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 2.2
      {
        id: "diodes-leds",
        title: "Diodes and LEDs: one-way streets",
        goal: "Choose the right resistor for any LED, and use diodes to protect a circuit.",
        minutes: 45,
        words: ["diode", "led", "anode", "cathode", "forward voltage", "polarity", "zener", "schottky", "light", "series resistor"],
        explain: [
          "A **diode** lets current through in one direction and blocks the other. An **LED** is a diode that shines while current flows through it.",
          circuit`
            title The arrow shows where the current may go
            diode 0,0 5,0 D1
            text 0,0.9 "plus side: anode" small left
            text 5,0.9 "minus side: cathode" small right
            led 8,0 13,0 D2 green
            text 8,0.9 "the long leg" small left
            text 13,0.9 "the short leg" small right
          `,
          "On a diode, a printed **ring** marks the cathode. On an LED, the cathode has the shorter leg and a flat edge on the plastic.",
          "A diode needs a certain push before it opens, its **forward voltage**. Below it, almost nothing flows. Above it, the current shoots up:",
          chart({
            x: { label: "Voltage across the part", unit: "V", max: 2.5 }, y: { label: "Current", unit: "mA", max: 30 }, title: "A red LED compared with a resistor",
            lines: [{ name: "Red LED", points: Array.from({ length: 80 }, (_, i) => i * 0.0247).map((v) => [v, 10 * Math.exp((v - 1.9) / 0.05)]) }, { name: "Resistor of 100 Ω", of: (v) => v * 10 }],
            marks: [{ y: 20, name: "limit of a normal LED" }]
          }),
          "Look how steep the LED line is. One tenth of a volt more, and the current is several times as big. That's why an LED always needs something that limits the current, and the simplest solution is a resistor.",
          "| Part | Forward voltage |\n|---|---|\n| Schottky diode | about 0.3 V |\n| Normal silicon diode | about 0.7 V |\n| Red, orange, yellow LED | about 1.8 to 2.1 V |\n| Blue and white LED | about 2.8 to 3.4 V |\n\nGreen LEDs exist in both groups, so check the datasheet.",
          "The recipe for the resistor has three steps: subtract the LED voltage from the supply, choose a current (10 mA is a good start), and use Ohm's law. `R = (V supply − V LED) / I`.",
          "**Several LEDs in a row** share one resistor, and their voltages add up. **Several LEDs side by side** need one resistor each. No two LEDs are exactly the same, and without their own resistors one of them would take most of the current.",
          "A **Zener diode** is special. In the wrong direction it opens at an exact voltage, for example 5.1 V. That makes it a guard that cuts off everything above it."
        ],
        why: "LEDs are how your devices talk to people. And a diode for a few cents saves a whole project when somebody puts the battery in backwards.",
        safety: "Don't look into very bright LEDs from close up, and never into a laser. An LED without a resistor can crack and throw small pieces, so keep your face away when you test a new circuit.",
        demo: {
          text: "Two LEDs on an adjustable supply. D1 points the right way, D2 is the wrong way round.",
          bench: {
            circuit: code`
              battery 0,0 0,5 B1 9V left
              wire 0,0 8,0
              resistor 4,0 4,2.5 R1 470
              led 4,2.5 4,5 D1 red
              resistor 8,0 8,2.5 R2 470
              led 8,5 8,2.5 D2 green
              wire 0,5 8,5
            `,
            controls: [turn.volts("B1", "Supply", 0, 12, 0.5), { part: "R1", label: "R1", options: ["100", "220", "470", "1k"] }],
            start: { B1: 6, R1: "470" },
            reads: [["Current through D1", (c) => c.amps("D1"), "A"], ["Voltage across D1", (c) => c.volts("D1"), "V"], ["Voltage across R1", (c) => c.volts("R1"), "V"], ["Current through D2", (c) => Math.abs(c.amps("D2")), "A"]]
          },
          notes: [
            "Up to about 1.5 V nothing happens. The push isn't big enough to open the LED.",
            "From then on, D1 stays near 1.9 V, whatever you do. Everything above that lands on R1.",
            "D2 never shines. A diode blocks in the wrong direction. A real LED only stands about 5 V that way, so check the legs before you switch on."
          ]
        },
        practice: {
          text: "Calculate four LED circuits. Use 2 V for red and 3 V for blue.",
          steps: [
            { task: "One blue LED on 9 V with 10 mA.", answer: "`(9 − 3) / 0.01 = 600 Ω`. The next bigger E12 value is **680 Ω**, which gives about 9 mA." },
            { task: "Three red LEDs in a row on 9 V with 10 mA.", answer: "The LEDs take `3 × 2 = 6 V`. `(9 − 6) / 0.01 = 300 Ω`, so **330 Ω**. One path of current makes three lights, so nothing is wasted." },
            { task: "Can you put five red LEDs in a row on 9 V?", answer: "No. They'd need 10 V before anything happens. The battery can't push that hard, so they all stay dark." },
            { task: "A normal diode sits in the plus wire of a 9 V battery to protect a circuit. What does it do when the battery is backwards, and what does it cost when it's right?", answer: "Backwards it blocks, and nothing gets damaged. The right way round it costs 0.7 V, so the circuit gets 8.3 V. A Schottky diode only costs about 0.3 V." }
          ]
        },
        exercise: {
          kind: "circuit",
          task: "A status panel with three LEDs runs on 5 V from USB. **Every LED should get 8 to 12 mA**, and the whole panel may take **35 mA at most**. The three colors need different voltages, so the same resistor for all of them won't work.",
          bench: {
            circuit: code`
              battery 0,0 0,5 B1 5V left
              wire 0,0 11,0
              resistor 3,0 3,2.5 R1 1k
              led 3,2.5 3,5 D1 red
              resistor 7,0 7,2.5 R2 1k
              led 7,2.5 7,5 D2 yellow
              resistor 11,0 11,2.5 R3 1k
              led 11,2.5 11,5 D3 blue
              wire 0,5 11,5
            `,
            controls: [["R1", "R1 (red LED)"], ["R2", "R2 (yellow LED)"], ["R3", "R3 (blue LED)"]].map(([part, label]) => ({ part, label, options: ["100", "150", "220", "330", "470", "1k"] })),
            start: { R1: "1k", R2: "1k", R3: "1k" }
          },
          goals: [
            ["The red LED gets 8 to 12 mA", (c) => between(c.amps("D1"), 0.008, 0.012, "A")],
            ["The yellow LED gets 8 to 12 mA", (c) => between(c.amps("D2"), 0.008, 0.012, "A")],
            ["The blue LED gets 8 to 12 mA", (c) => between(c.amps("D3"), 0.008, 0.012, "A")],
            ["The panel takes 35 mA at most", (c) => c.amps("B1") <= 0.035 || `It takes ${amount(c.amps("B1"), "A")}.`]
          ],
          hints: [
            "Do it one LED at a time. First subtract its voltage from 5 V.",
            "Red and yellow need about 2 V, so 3 V are left for their resistors. Blue needs about 3 V, so only 2 V are left.",
            "`3 V / 0.01 A` and `2 V / 0.01 A`. Take the nearest values from the list."
          ],
          solution: {
            settings: { R1: "330", R2: "330", R3: "220" },
            text: "Red and yellow: `(5 − 2) / 0.01 = 300 Ω`, the nearest value is **330 Ω**. Blue: `(5 − 3) / 0.01 = 200 Ω`, the nearest value is **220 Ω**. All together that's about 28 mA."
          }
        },
        quiz: [
          { ask: "Your LED stays dark. The battery is full and the resistor is right. What do you check next?", options: [
            { text: "Whether the LED is the wrong way round", right: true, why: "It's the most common reason. The long leg goes toward plus." },
            { text: "Whether the LED needs a bigger resistor", why: "A bigger one makes it even darker." },
            { text: "Whether the wires are too long", why: "On a table the length of the wires makes no difference." }
          ] },
          { ask: "Why does an LED need a resistor, but a small lamp doesn't?", options: [
            { text: "LEDs are always connected to higher voltages", why: "It has nothing to do with the supply." },
            { text: "Above its voltage, an LED lets the current rise almost without limit", right: true, why: "A lamp limits its own current through its resistance. An LED doesn't." },
            { text: "The resistor gives the LED its color", why: "The color comes from the material inside the LED." }
          ] },
          { ask: "You want four LEDs next to each other on 5 V. What's the best way?", options: [
            { text: "All four side by side with one shared resistor", why: "The LED with the slightly lowest voltage takes most of the current and dies first." },
            { text: "All four in a row with one resistor", why: "Four LEDs need at least 7 V before they shine." },
            { text: "Every LED with its own resistor", right: true, why: "Then each current is limited by itself, and small differences don't matter." }
          ] }
        ],
        project: {
          title: "A tester for plus and minus",
          brief: ["Build a tool you'll really use: touch two wires, and a green or a red light tells you which one is plus.", circuit`
            title Two LEDs in opposite directions. Only one of them can shine.
            point A 0,0 left
            resistor 0,0 4,0 R1 680
            wire 4,0 7,0
            led 4,0 4,3 D1 green
            led 7,3 7,0 D2 red
            wire 0,3 7,3
            point B 0,3 left
          `],
          parts: ["Green LED and red LED", "Resistor 680 Ω", "Two wires as test leads", "Something to put it in, such as an old pen"],
          simulate: "Build it in Tinkercad with a 9 V battery. Turn the battery around and watch the other LED take over.",
          safety: "Use it only for batteries and low-voltage DC up to 12 V. Never for a wall socket.",
          steps: [
            "Explain with the diagram why only one LED can shine.",
            "Calculate the current at 3 V and at 12 V. Are both okay for an LED?",
            "Build it on a breadboard and test it with a battery in both directions.",
            "Mark lead A: green means that A touches plus.",
            "Test every battery you find, including an old one. What do you see when a battery is nearly empty?",
            "Put it into a case, if you like, and use it from now on."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 2.3
      {
        id: "capacitors",
        title: "Capacitors: small and fast energy stores",
        goal: "Predict how fast a capacitor fills, and know what it does in nearly every circuit.",
        minutes: 45,
        words: ["capacitor", "farad", "microfarad", "charge", "time constant", "rc", "electrolytic", "ceramic", "smoothing", "decoupling"],
        explain: [
          "A **capacitor** stores a little electrical energy and can give it back very fast. Inside are two metal layers with an insulator between them.",
          "Its size is measured in **farads** (F). One farad is huge, so you'll see microfarads (µF), nanofarads (nF) and picofarads (pF). `1 µF = 1000 nF`.",
          circuit`
            title Two kinds you'll use
            capacitor 0,0 4,0 C1 100n
            text 2,1.4 "ceramic: small, no plus or minus" small
            ecap 8,0 12,0 C2 100u
            text 10,1.4 "electrolytic: bigger, has plus and minus" small
          `,
          "**Electrolytic** capacitors look like small cans. The longer leg is plus, and a stripe on the can marks **minus**. Turned the wrong way, they heat up and can burst.",
          "Connect a capacitor to a battery through a resistor. At first the current flows easily and the voltage rises fast. The fuller it gets, the slower it goes. When it's full, no more current flows:",
          chart({
            x: { label: "Time", unit: "s", max: 5 }, y: { label: "Voltage of the capacitor", unit: "V", max: 10 }, title: "10 kΩ and 100 µF on 9 V",
            lines: [{ name: "Voltage", of: (t) => 9 * (1 - Math.exp(-t)) }], marks: [{ x: 1, name: "1 time constant: 63 %" }, { y: 9, name: "the battery" }]
          }),
          "How long it takes depends on the resistor and the capacitor together. Multiply them and you get the **time constant**: `T = R × C`. With 10 kΩ and 100 µF that's `10 000 × 0.0001 = 1 second`. After one time constant the capacitor has 63 %, after five it's practically full.",
          "What do people use them for?",
          "- **Smoothing.** A big one next to the power input fills the gaps when a motor starts.\n- **Helping chips.** Chips take their current in tiny, quick gulps. A 100 nF capacitor right next to each chip delivers them. You'll see it in every serious circuit.\n- **Timing.** The time constant makes delays, blinkers and soft fades.\n- **Filtering.** Fast changes pass a capacitor, steady voltage doesn't."
        ],
        why: "Without capacitors, chips reset for no reason and motors disturb everything around them. Half of all mysterious faults disappear with a capacitor in the right place.",
        safety: "Check the stripe of an electrolytic capacitor before you switch on, and choose one that allows at least one and a half times your voltage. For 9 V, that's 16 V or more. Never open camera flashes, power supplies or microwave ovens. Their capacitors stay charged for a long time and can kill.",
        demo: {
          text: "Hold S1 for a moment (one click presses it, another click lets go). The capacitor fills up, and then it keeps the LED alive. Time really passes here.",
          bench: {
            circuit: code`
              battery 0,0 0,4 B1 9V left
              button 0,0 4,0 S1 open
              ecap 4,0 4,4 C1 470u max=16
              resistor 4,0 8,0 R1 2.2k
              led 8,0 8,4 D1 green
              wire 0,4 8,4
              point A 4,0
            `,
            controls: [{ part: "C1", label: "Capacitor C1", options: ["100u", "470u", "1000u"] }, { part: "R1", label: "Resistor R1", options: ["1k", "2.2k", "4.7k"] }],
            start: { C1: "470u", R1: "2.2k" },
            reads: [["Current through D1", (c) => c.amps("D1"), "A"]],
            live: true, scope: { point: "A", seconds: 8, max: 10 }
          },
          notes: [
            "The line jumps up when you press, because nothing slows the charging down. It falls in a curve, because R1 slows the emptying.",
            "A bigger capacitor or a bigger resistor makes the fade longer. The product of the two decides.",
            "The voltage stops falling near 2 V. Below that, the LED doesn't conduct anymore, so the rest stays in the capacitor."
          ]
        },
        practice: {
          text: "A lamp should fade out softly, like the light in a car.",
          steps: [
            { task: "You have 2.2 kΩ and 470 µF. Calculate the time constant.", answer: "`2200 × 0.00047 = 1.03 s`. After about one second, the voltage has fallen a lot." },
            { task: "It should take three times as long. Name two ways.", answer: "Three times the capacitor or three times the resistor. But a bigger resistor also makes the LED darker. The capacitor changes only the time, so it's the better choice." },
            { task: "Your shop has 1000 µF for 6.3 V, 16 V and 25 V. The battery has 9 V. Which one?", answer: "16 V or 25 V. 6.3 V is too low and would be damaged. 16 V is enough, and it's smaller and cheaper than 25 V." },
            { task: "The can has a stripe with a minus sign on one side. Which way does it go into the circuit?", answer: "The leg next to the stripe goes to minus, the other one toward plus. Check it twice, because this is the mistake with the loudest result." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: "Calculate with time constants. `T = R × C`, with ohms and farads. A handy shortcut: **kilo-ohms times microfarads gives milliseconds**.",
          fields: [
            { label: "10 kΩ and 220 µF. How long is one time constant?", answer: 2.2, unit: "s", help: "10 × 220 gives milliseconds. Turn them into seconds." },
            { label: "How long until this capacitor is practically full?", answer: 11, unit: "s", help: "That takes five time constants." },
            { label: "You have a resistor of 47 kΩ and want a time constant of 4.7 s. Which capacitor do you need?", answer: 100, unit: "µF", help: "4.7 s are 4700 ms. Divide them by the kilo-ohms." },
            { label: "A capacitor has 100 nF. How many µF is that?", answer: 0.1, unit: "µF", help: "1000 nF are 1 µF." }
          ],
          hints: [
            "Use the shortcut: kΩ × µF = ms. Then you never have to count zeros.",
            "For the third one, turn the formula around: C = T / R.",
            "Practically full means five time constants, so multiply the first result by 5."
          ],
          solution: "1. `10 kΩ × 220 µF = 2200 ms = 2.2 s`\n2. `5 × 2.2 = 11 s`\n3. `4700 ms / 47 kΩ = 100 µF`\n4. `100 / 1000 = 0.1 µF`"
        },
        quiz: [
          { ask: "A capacitor is fully charged and still connected to the battery. How much current flows into it?", options: [
            { text: "As much as the battery can give", why: "That's only true for the very first moment." },
            { text: "Practically none", right: true, why: "When it has the same voltage as the battery, nothing pushes anymore." },
            { text: "Half of the current from the beginning", why: "The current gets smaller and smaller until it stops." }
          ] },
          { ask: "Why does nearly every chip have a 100 nF capacitor right next to it?", options: [
            { text: "It protects the chip from being put in backwards", why: "That would be a job for a diode." },
            { text: "It makes the chip run faster", why: "The speed is set by something else." },
            { text: "It delivers the short, quick gulps of current that chips take", right: true, why: "The battery is too far away for that. The capacitor is right there." }
          ] },
          { ask: "You use an electrolytic capacitor for 6.3 V in a 9 V circuit. What can happen?", options: [
            { text: "It heats up and may burst", right: true, why: "The insulator inside breaks down. Choose at least one and a half times the voltage of your circuit." },
            { text: "It fills more slowly", why: "Its voltage limit has nothing to do with the speed." },
            { text: "Nothing, the number is only the size", why: "Farads are the size. Volts are a limit you must not cross." }
          ] }
        ],
        project: {
          title: "A light that says goodbye slowly",
          brief: ["Build the fading light from the demonstration, and find out how well the formula predicts reality.", "People use this in cars, staircases and theaters, because sudden darkness is unpleasant."],
          parts: ["9 V battery", "Push button", "Electrolytic capacitors of 100 µF and 470 µF or 1000 µF, for 16 V or more", "Resistor 2.2 kΩ", "Green LED", "A phone as a stopwatch"],
          simulate: "The [Falstad simulator](https://www.falstad.com/circuit/) shows the voltage as a curve while it runs. Build the circuit there and read the times from the curve.",
          safety: "Check the stripe of the capacitor and its voltage limit before you connect the battery.",
          steps: [
            "Draw the circuit and mark plus and minus of the capacitor.",
            "Make a table: capacitor, resistor, calculated time constant, measured time until the light is gone.",
            "Predict the times for two capacitors, then measure each one three times.",
            "Compare: is the measured time proportional to R × C?",
            "Find out why the light is gone before the capacitor is empty. The demonstration has the answer.",
            "Choose the values for a light that fades for about 5 seconds, and test them."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 2.4
      {
        id: "switches-coils-relays",
        title: "Switches, coils and relays",
        goal: "Choose the right switch, and keep coils from destroying your circuit.",
        minutes: 45,
        words: ["switch", "button", "relay", "coil", "inductor", "magnet", "flyback", "diode", "contact", "spike", "reed"],
        explain: [
          "A **switch** opens and closes a path by hand. A **coil** turns current into magnetism. Put the two together and you get a **relay**: a switch that's moved by a magnet.",
          "Switches differ in two ways: do they stay where you put them, and what do they do when nobody touches them?",
          "| Type | What it does | Example |\n|---|---|---|\n| Slide or toggle switch | stays on or off | main switch |\n| Push button, *normally open* (NO) | closes while you press | doorbell |\n| Push button, *normally closed* (NC) | opens while you press | emergency stop |\n| Changeover switch (SPDT) | connects the middle leg to one side or the other | two modes |\n| Reed switch | closes when a magnet comes near | window alarm |",
          "Why is an emergency stop *normally closed*? Because a broken wire then stops the machine too. If something fails, it should fail on the safe side. Engineers call that **fail-safe**.",
          "A **coil** (or inductor, measured in henry, H) is a wire wound many times. It has a strange habit: it hates changes. When you switch it on, the current rises slowly. When you switch it off, the coil wants the current to go on, and it pushes with whatever voltage it takes. For a moment that can be **hundreds of volts**.",
          "That spike kills transistors and chips. The cure costs a few cents: a diode across the coil, with its ring toward plus. Normally it blocks. At the moment you switch off, it gives the current a small loop to run in until its energy is gone. It's called a **flyback diode**.",
          circuit`
            title Every coil gets a flyback diode: relays, motors, magnet valves
            rail 0,0 V1 5V
            wire 0,0 4,0
            inductor 0,0 0,3 K1 50m show="coil of the relay"
            diode 4,3 4,0 D1
            wire 0,3 4,3
            switch 0,3 0,6 S1 open
            ground 0,6
          `,
          "A **relay** has two sides that don't touch each other electrically. The coil side needs a little current, about 70 mA for a small 5 V type. The contact side can switch something bigger. Its three legs are called **COM** (the moving part), **NO** (connected when the coil is on) and **NC** (connected when it's off)."
        ],
        why: "Motors, relays, magnet locks and even speakers are coils. If you forget what they do when they're switched off, your first robot will kill its own brain.",
        safety: "Relay modules are often sold for switching wall power. **Don't do that in this course**, not even if a video makes it look easy. Use their contacts only for low voltages, such as a 12 V light strip with its own finished power supply.",
        demo: {
          text: "A relay coil is switched on, and off again after 20 milliseconds. Look at how slowly the current changes, and at what would happen without the diode.",
          explorer: {
            sliders: [
              { id: "r", label: "Ohms of the coil", min: 40, max: 200, step: 10, value: 70, unit: "Ω" },
              { id: "l", label: "Size of the coil", min: 50, max: 400, step: 10, value: 200, unit: "mH" }
            ],
            chart: ({ r, l }) => {
              const full = 5 / r, slow = l / 1000 / r, end = full * (1 - Math.exp(-0.02 / slow));
              return {
                x: { label: "Time", unit: "ms", max: 40 }, y: { label: "Current through the coil", unit: "mA", max: 140 },
                lines: [{ name: "With a flyback diode", points: Array.from({ length: 121 }, (_, i) => i / 3).map((ms) => [ms, 1000 * (ms <= 20 ? full * (1 - Math.exp(-ms / 1000 / slow)) : end * Math.exp(-(ms - 20) / 1000 / slow))]) }],
                marks: [{ x: 20, name: "switched off" }]
              };
            },
            reads: ({ r, l }) => { const end = 5 / r * (1 - Math.exp(-0.02 * r / (l / 1000))); return [["Current before switching off", MB.circuit.amount(end, "A")], ["Energy in the coil", MB.circuit.amount(0.5 * l / 1000 * end * end, "J")], ["Spike without a diode, on paper", MB.circuit.amount(l / 1000 * end / 0.00001, "V")]]; },
            say: ({ r, l }) => `The last number assumes that the switch opens within 10 µs: \`V = L × change / time\`. In reality a spark or a breaking transistor stops it earlier. **That transistor is yours.** (Coil: ${r} Ω, ${l} mH)`
          },
          notes: [
            "The current doesn't jump, it curves up. A bigger coil needs more time.",
            "With the diode, the current fades out in its little loop, and nothing gets hurt.",
            "The energy in the coil is tiny. The danger comes from the speed: a small energy that has to go somewhere within microseconds makes a very high voltage."
          ]
        },
        practice: {
          text: "Choose the switch and the protection.",
          steps: [
            { task: "A light should go on only while a cupboard door is open. The door presses a small button when it's closed. Which type of button?", answer: "Normally closed. The closed door presses it, so the contact is open and the light is off. When the door opens, the contact closes by itself." },
            { task: "The window alarm should also ring when a burglar cuts the wire. Should the contact be open or closed while everything is fine?", answer: "Closed. Then current flows all the time through the loop, and both an open window and a cut wire interrupt it. The alarm watches for *no current*." },
            { task: "You find a circuit with a motor and a transistor, but no diode. It worked for a week and then died. What's your theory?", answer: "Every time the motor was switched off, its coil sent a voltage spike into the transistor. It survived for a while, and then one spike was too much. Add a flyback diode before you put in a new transistor." },
            { task: "The relay module says: *coil 5 V, 70 mA*. Can a pin of an Arduino supply that directly?", answer: "No. A pin should give 20 mA at most. You need a transistor in between, and that's the next lesson. Finished relay modules already have it on board." }
          ]
        },
        exercise: {
          kind: "circuit",
          task: ["A small 5 V circuit should switch a 12 V light strip that takes 1 A, with a relay. The strip should be **on while the coil has current**. If the control circuit loses power, the strip has to go **off**.", "Make the four decisions. Each wrong choice gets its own explanation."],
          bench: {
            quiet: true,
            circuit: code`
              rail 0,0 V1 5V
              wire 0,0 3,0
              inductor 0,0 0,3 K1 100m show="coil"
              diode 3,3 3,0 D1
              wire 0,3 3,3
              switch 0,3 0,6 S1 open
              ground 0,6
              arrow 4.5,1.5 7,1.5 "magnet" dashed
              rail 9,0 V2 12V
              switch 9,0 9,3 K1 open
              lamp 9,3 9,6 L1 12 show="light strip"
              ground 9,6
            `,
            controls: [
              { pick: "coil", label: "Coil of the relay", options: [["12", "12 V, 30 mA"], ["5", "5 V, 70 mA"], ["24", "24 V, 15 mA"]] },
              { pick: "contact", label: "Contact for the strip", options: [["nc", "COM and NC"], ["no", "COM and NO"]] },
              { pick: "rating", label: "The contact allows", options: [["0.5", "0.5 A"], ["1", "1 A"], ["5", "5 A"]] },
              { pick: "diode", label: "Diode D1", options: [["none", "leave it out"], ["wrong", "ring toward the switch"], ["right", "ring toward 5 V"]] }
            ]
          },
          goals: [
            ["The coil fits the 5 V supply", (c) => c.pick("coil") === "5", "5 V can't move a relay whose coil needs more."],
            ["The strip is off when the coil has no current", (c) => c.pick("contact") === "no", "NC means *normally closed*: this contact is closed when nothing happens. The strip would be on when the control circuit fails."],
            ["The contact can carry the current with a reserve", (c) => c.pick("rating") === "5" || (c.pick("rating") === "1" ? "1 A is exactly the limit. Light strips take more for a moment when they're switched on, and contacts wear out." : "The strip takes 1 A. This contact would melt or stick.")],
            ["The coil can't hurt the switch", (c) => c.pick("diode") === "right" || (c.pick("diode") === "none" ? "Without the diode, the coil makes a high voltage every time it's switched off." : "This way round, the diode conducts all the time. It's a short circuit as soon as S1 closes.")]
          ],
          hints: [
            "The two sides of the relay are separate. Which voltage belongs to the coil, and which one to the contact?",
            "Normally open, normally closed: *normally* means that the coil has no current.",
            "The diode must block while everything is normal. Current flows from 5 V to ground, so which way does the diode have to point?"
          ],
          solution: {
            settings: { coil: "5", contact: "no", rating: "5", diode: "right" },
            text: "The **5 V coil** fits the control side. **COM and NO** is only connected while the coil has current, so the strip goes off when the control circuit fails. A contact for **5 A** has enough reserve for 1 A. The **ring toward 5 V** lets the diode block normally and catch the spike when S1 opens."
          }
        },
        quiz: [
          { ask: "When does a coil make the dangerous voltage spike?", options: [
            { text: "At the moment it's switched on", why: "Then the current rises slowly. Nothing jumps." },
            { text: "All the time while current flows", why: "A steady current is no problem for the coil." },
            { text: "At the moment it's switched off", right: true, why: "The coil wants the current to go on, and it pushes with whatever voltage it takes." }
          ] },
          { ask: "How does a flyback diode sit across a coil?", options: [
            { text: "With its ring toward plus, so it blocks in normal operation", right: true, why: "It only conducts when the coil turns the voltage around at switch-off." },
            { text: "With its ring toward minus, so it always conducts", why: "That would be a short circuit past the coil." },
            { text: "In a row with the coil", why: "Then it couldn't give the current a loop when the switch opens." }
          ] },
          { ask: "An emergency stop button is *normally closed*. What's the advantage?", options: [
            { text: "It's cheaper to make", why: "The price is about the same." },
            { text: "A cut wire stops the machine as well", right: true, why: "Both the button and a broken wire interrupt the loop. The fault ends on the safe side." },
            { text: "It uses less electricity", why: "It even uses a tiny bit more, because the loop always carries current. Safety is worth it." }
          ] }
        ],
        project: {
          title: "A door alarm from a clothespin",
          brief: ["Build your own switch. Two pieces of aluminum foil on the jaws of a clothespin are the contacts. A strip of cardboard keeps them apart. When the door opens, a string pulls out the cardboard, the jaws snap shut and the buzzer sounds.", circuit`
            title The clothespin is the switch
            battery 0,0 0,4 B1 9V left
            switch 0,0 5,0 S1 open
            buzzer 5,0 5,4 BZ1
            wire 0,4 5,4
          `],
          parts: ["Wooden clothespin", "Aluminum foil and tape", "Two wires", "Buzzer for 9 V (an *active* one that sounds by itself)", "9 V battery with a clip", "String and a strip of cardboard"],
          simulate: "Test the electrical part in Tinkercad with a slide switch and a buzzer. The mechanical part you can try at home without any electronics.",
          safety: "Take the battery off when you don't use the alarm. If the buzzer is loud, don't hold it next to your ear.",
          steps: [
            "Wrap foil around both jaws and tape a bare wire end to each one.",
            "Check: does the buzzer sound when the jaws touch?",
            "Put the cardboard between the jaws. Silence?",
            "Fix the clothespin next to the door and the string to the door.",
            "Test it ten times. How often does it work? Write it down.",
            "This alarm is *normally closed* or *normally open*? What happens if somebody cuts the wire?",
            "Improve one thing, for example the contact or the string, and test it ten times again."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 2.5
      {
        id: "transistors",
        title: "Transistors: switches moved by electricity",
        goal: "Switch something big with a small signal, and work out the resistor for it.",
        minutes: 55,
        words: ["transistor", "npn", "mosfet", "base", "collector", "emitter", "gate", "drain", "source", "amplify", "gain", "switch"],
        explain: [
          "A **transistor** is a switch without a lever. A small electrical signal at one leg decides whether a much bigger current may flow through the other two.",
          "There are two big families. This is an **NPN transistor**, the classic one, with a base (B), a collector (C) and an emitter (E):",
          circuit`
            title A small current into the base lets a big one through the lamp
            battery 0,0 0,8 B1 9V left
            wire 0,0 7,0
            lamp 7,0 7,4 L1
            npn 6,5 7,4 7,6 Q1
            wire 7,6 7,8
            wire 0,8 7,8
            button 2,0 2,3 S1 open
            wire 2,3 2,5
            resistor 2,5 6,5 R1 1k below
            arrow 8.7,1 8.7,7 "big current" color=blue
          `,
          "The current through the collector can be about **100 times** as big as the current into the base. This number is called the **gain**, and it's in the datasheet. Between base and emitter there's a diode, so you always lose about **0.7 V** there.",
          "To use it as a switch, don't rely on the exact gain. Give the base about **one tenth of the load current**, and the transistor opens all the way. Then almost no voltage is left across it and it stays cool. For a lamp with 100 mA, the base should get about 10 mA: `R1 = (9 − 0.7) / 0.01 = 830 Ω`. 820 Ω or 1 kΩ is fine.",
          "The base **always** needs a resistor. It's a diode, and you know what diodes do without one.",
          "The other family is the **MOSFET**. Its legs are gate (G), drain (D) and source (S). The gate is controlled by *voltage* and takes almost no current. A good MOSFET lets several amperes through and hardly gets warm.",
          circuit`
            title A MOSFET with its two helpers
            rail 7,0 V1 5V
            motor 7,0 7,3 M1
            wire 7,0 10,0
            diode 10,3 10,0 D1
            wire 7,3 10,3
            nmos 5,4 7,3 7,5 Q1 power
            ground 7,5
            resistor 0,4 5,4 R1 220
            resistor 5,4 5,7 R2 10k
            ground 5,7
            text 0,3.2 "signal" small left
          `,
          "R2 pulls the gate to ground, so the motor stays off while the signal isn't connected yet. D1 is the flyback diode. For signals of 3.3 V or 5 V, look for a *logic level* MOSFET. Others need 10 V at the gate to open completely.",
          "The order of the legs is different from type to type, sometimes even between two makers of the same type. Look it up every time."
        ],
        why: "The pin of a microcontroller can give about 20 mA. A motor needs hundreds. The transistor closes that gap. And every chip in the world is made of transistors, some of them of billions.",
        safety: "A transistor that's only half open gets very hot, because both voltage and current are high in it. If yours is hot, switch off and give it more base current or choose a stronger type.",
        demo: {
          text: "Press S1 and try all four base resistors. Look at the power in Q1, because that's what makes it hot.",
          bench: {
            circuit: code`
              battery 0,0 0,8 B1 9V left
              wire 0,0 7,0
              lamp 7,0 7,4 L1 90 full=0.85
              npn 6,5 7,4 7,6 Q1
              wire 7,6 7,8
              wire 0,8 7,8
              button 2,0 2,3 S1 open
              wire 2,3 2,5
              resistor 2,5 6,5 R1 1k below
            `,
            controls: [{ part: "R1", label: "Base resistor R1", options: ["1k", "10k", "22k", "470k"] }],
            start: { S1: "closed", R1: "1k" },
            reads: [["Current into the base", (c) => Math.max(0, c.base("Q1")), "A"], ["Current through the lamp", (c) => c.amps("L1"), "A"], ["Voltage across Q1", (c) => c.volts("Q1"), "V"], ["Heat in Q1", (c) => c.watts("Q1"), "W"]]
          },
          notes: [
            "With 1 kΩ, Q1 is wide open. Only a little voltage is left across it, so it stays cool although the full current flows.",
            "With 22 kΩ, the lamp gets only about half of its current, and Q1 gets the hottest: 0.2 W. Half open is the worst place for a switch.",
            "The finger only moves the base current of a few milliamperes. The lamp gets ten or a hundred times as much."
          ]
        },
        practice: {
          text: "A pin with 5 V should switch a small motor that takes 150 mA.",
          steps: [
            { task: "Why can't you connect the motor directly to the pin?", answer: "The pin gives 20 mA at most. The motor would overload it and could damage the chip. On top of that, its coil makes spikes." },
            { task: "How much base current do you plan for an NPN transistor?", answer: "One tenth of the load: 15 mA. The pin can just give that. With 10 mA it still works, if the datasheet promises enough gain." },
            { task: "Calculate the base resistor for 10 mA.", answer: "`(5 − 0.7) / 0.01 = 430 Ω`. The nearest E12 value is **470 Ω**, and it gives about 9 mA." },
            { task: "What else belongs into the circuit, and where?", answer: "A flyback diode across the motor, with its ring toward plus. And the minus of the motor supply has to be connected with the minus of the board. Without a common ground, the base current has no way back." },
            { task: "The next motor takes 2 A. What do you change?", answer: "The transistor family. An NPN would need 200 mA into its base, which no pin can give. A logic level MOSFET does the job with almost no current." }
          ]
        },
        exercise: {
          kind: "circuit",
          task: ["A pin gives a 5 V signal, and S1 stands for that pin. The motor needs **at least 180 mA**. The pin may give **15 mA at most**, and Q1 should stay **below 0.1 W**.", "Calculate R1 first. Then check your choice with S1 closed."],
          bench: {
            circuit: code`
              battery 0,0 0,8 B1 5V left
              wire 0,0 7,0
              motor 7,0 7,4 M1 25
              wire 7,0 10,0
              diode 10,4 10,0 D1
              wire 7,4 10,4
              npn 6,5 7,4 7,6 Q1
              wire 7,6 7,8
              wire 0,8 7,8
              switch 2,0 2,3 S1 open
              wire 2,3 2,5
              resistor 2,5 6,5 R1 4.7k below
            `,
            controls: [{ part: "R1", label: "Base resistor R1", options: ["47", "220", "470", "4.7k", "47k"] }],
            start: { R1: "4.7k" },
            reads: [["Current from the pin", (c) => Math.max(0, c.base("Q1")), "A"]]
          },
          goals: [
            ["The motor gets 180 mA or more when S1 is closed", (c) => { const on = c.when({ S1: "closed" }).amps("M1"); return on >= 0.18 || `It only gets ${amount(on, "A")}. The base needs more current.`; }],
            ["The pin gives 15 mA at most", (c) => { const pin = c.when({ S1: "closed" }).base("Q1"); return pin <= 0.015 || `It would have to give ${amount(pin, "A")}. Use more ohms.`; }],
            ["Q1 stays below 0.1 W", (c) => { const heat = c.when({ S1: "closed" }).watts("Q1"); return heat < 0.1 || `It has to get rid of ${amount(heat, "W")}, because it's only half open.`; }],
            ["The motor stops when S1 is open", (c) => c.when({ S1: "open" }).amps("M1") < 0.001, "The motor still gets current."]
          ],
          hints: [
            "Start with the pin: 15 mA is the most it may give, and the base keeps 0.7 V for itself.",
            "`(5 − 0.7) / 0.015 = 287 Ω` is the smallest resistor you may use.",
            "The motor needs 180 mA. With a tenth or a twentieth of that in the base, Q1 opens completely. Which value from the list gives about 9 mA?"
          ],
          solution: {
            settings: { R1: "470" },
            text: "R1 has to be bigger than `4.3 / 0.015 = 287 Ω`, or the pin gives too much. With **470 Ω** the base gets `4.3 / 470 = 9 mA`. That's one twentieth of the motor current, and with a gain of 100 there's plenty of reserve. With 4.7 kΩ, Q1 is only half open: the motor is weak and the transistor gets hot."
          }
        },
        quiz: [
          { ask: "Your transistor switches a motor, but it gets very hot and the motor is weak. What's the most likely reason?", options: [
            { text: "The motor turns too fast", why: "It's weak, so it gets too little current, not too much." },
            { text: "The transistor is only half open, because its base gets too little current", right: true, why: "Then a lot of voltage stays across it while current flows. Voltage times current is heat." },
            { text: "The flyback diode is too small", why: "The diode only works at the moment of switching off." }
          ] },
          { ask: "What's the biggest difference between an NPN transistor and a MOSFET?", options: [
            { text: "The NPN needs a steady base current, the MOSFET mainly a voltage at its gate", right: true, why: "That's why MOSFETs suit microcontrollers and big loads so well." },
            { text: "MOSFETs only work with AC", why: "In our circuits they switch DC." },
            { text: "NPN transistors don't get hot", why: "Both get hot if they're half open or overloaded." }
          ] },
          { ask: "The motor has its own battery, the signal comes from an Arduino. What must not be missing?", options: [
            { text: "A second transistor for the battery", why: "One transistor is enough." },
            { text: "A connection between the two plus sides", why: "Never connect different plus voltages with each other." },
            { text: "A connection between the two minus sides", right: true, why: "The base current must flow back to the Arduino. Without common ground, nothing happens or strange things do." }
          ] }
        ],
        project: {
          title: "Switch on a light with your finger",
          brief: ["Your skin conducts a tiny current, far too small for an LED. Two transistors in a row make it big enough: the first one feeds the base of the second.", circuit`
            title Touch both contacts at once. R1 protects the first base.
            battery 0,0 0,9 B1 9V left
            wire 0,0 10,0
            wire 2,0 2,1.5
            point T 2,1.5 left
            point U 2,3.5 left
            text 1.1,2.6 "finger" small right
            wire 2,3.5 2,5
            resistor 2,5 5.5,5 R1 100k below
            npn 5.5,5 6.5,4 6.5,6 Q1
            wire 6.5,4 6.5,0
            wire 6.5,6 9,6
            npn 9,6 10,5 10,7 Q2
            resistor 10,0 10,2.5 R2 470
            led 10,2.5 10,5 D1 red
            wire 10,7 10,9
            wire 0,9 10,9
          `],
          parts: ["Two NPN transistors 2N2222 or BC547", "Red LED, resistors 470 Ω and 100 kΩ", "9 V battery", "Two bare wires or two coins as contacts", "Breadboard and wires"],
          simulate: "In Tinkercad, use a resistor of 1 MΩ as your finger. Remove it and the light goes out.",
          safety: "Use a battery only, never a power supply that's plugged into the wall. R1 has to stay in the circuit, so the current through your finger is always tiny.",
          steps: [
            "Look up the legs of your transistor in its datasheet and draw them.",
            "Calculate: with 1 MΩ of skin and R1, how big is the current into the first base? Multiply it by 100, and by 100 again.",
            "Build the second transistor with its LED first and test it: connect its base to plus through 10 kΩ.",
            "Add the first transistor and the contacts, and touch them.",
            "Try dry fingers, damp fingers and a chain of two people. What changes?",
            "Explain why the light also glows a little when you only touch one contact, if it does."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 2.6
      {
        id: "sensors",
        title: "Sensors: eyes and ears for a circuit",
        goal: "Turn light or heat into a voltage, and choose the resistor that makes the sensor useful.",
        minutes: 50,
        words: ["sensor", "ldr", "light sensor", "thermistor", "ntc", "temperature", "calibrate", "pir", "analog", "digital", "divider"],
        explain: [
          "A **sensor** turns something from the world, such as light, heat or movement, into something a circuit can read: a resistance, a voltage or a digital message.",
          "| Sensor | What it feels | What it gives you |\n|---|---|---|\n| LDR (light-dependent resistor) | light | fewer ohms when it's bright |\n| NTC thermistor | heat | fewer ohms when it's warm |\n| Potentiometer | position | a voltage |\n| PIR sensor | warm things that move, such as people | on or off |\n| Ultrasonic sensor (HC-SR04) | distance | a pulse, long for far away |\n| DHT22, BME280 | temperature, humidity and more | numbers, sent over one or two wires |",
          "A circuit can't read ohms directly, but it can read a voltage. So you put the sensor into a **voltage divider**. You already know everything you need for that:",
          circuit`
            title Brighter light, fewer ohms in LDR1, higher voltage at A
            battery 0,0 0,6 B1 5V left
            wire 0,0 4,0
            ldr 4,0 4,3 LDR1
            resistor 4,3 4,6 R1 10k
            wire 0,6 4,6
            wire 4,3 6.5,3
            point A 6.5,3 right
          `,
          "Swap the two and it works the other way round: the darker, the higher the voltage. Choose what fits your circuit.",
          "**Which fixed resistor?** Measure the sensor in the two situations you want to tell apart, for example 60 kΩ in the evening and 5 kΩ in room light. A value between them gives the biggest difference. Engineers take `√(60 × 5) = 17 kΩ`, so 15 or 18 kΩ, and 10 kΩ is fine too.",
          "Three words you'll see in every sensor datasheet: **range** (from where to where it works), **accuracy** (how far off it may be) and **response time** (how long it needs to notice a change). A cheap sensor may be 2 °C off but still notice a change of 0.1 °C. That's good enough for a fan and not for a doctor.",
          "**Calibrating** means comparing your sensor with something you trust and writing down the difference. Two sensors from the same bag never give exactly the same numbers."
        ],
        why: "Without sensors, a device is blind. It can only do the same thing over and over. With one sensor and two resistors it can react to the world.",
        demo: {
          text: "Turn the light up and down. Then try the other two resistors and look for the one that shows the difference best.",
          bench: {
            circuit: code`
              battery 0,0 0,6 B1 5V left
              wire 0,0 4,0
              ldr 4,0 4,3 LDR1
              resistor 4,3 4,6 R1 10k
              wire 0,6 6,6
              wire 4,3 6,3
              voltmeter 6,3 6,6 V1
              point A 4,3 left
            `,
            controls: [turn.light("LDR1", "Light on LDR1"), { part: "R1", label: "Resistor R1", options: ["100", "10k", "1M"] }],
            start: { R1: "10k" },
            reads: [["LDR1 has", (c) => c.volts("LDR1") / Math.max(1e-12, c.amps("LDR1")), "Ω"], ["Voltage at A", (c) => c.volts("R1"), "V"]]
          },
          notes: [
            "With 10 kΩ, the voltage goes from almost 0 V in the dark to more than 4 V in bright light. That's easy to read.",
            "With 100 Ω it hardly gets off the ground, and with 1 MΩ it's stuck near the top. The sensor works the same as before, but you can't see it.",
            "The LDR doesn't change evenly. Most of the change happens between dark and dim. Your eyes work like that too."
          ]
        },
        practice: {
          text: "A small greenhouse needs a warning when it gets too warm. You have an NTC thermistor: 10 kΩ at 25 °C, about 4 kΩ at 48 °C.",
          steps: [
            { task: "What happens to its resistance when it gets warmer?", answer: "It falls. NTC stands for *negative temperature coefficient*: more heat, fewer ohms." },
            { task: "The voltage at A should **rise** when it gets warmer. Does the thermistor go to the top or to the bottom of the divider?", answer: "To the top, toward plus. Fewer ohms at the top mean that more voltage is left for the resistor at the bottom, and A is measured there." },
            { task: "Which fixed resistor shows the difference between 25 °C and 48 °C best?", answer: "`√(10 × 4) = 6.3 kΩ`. The nearest E12 values are 5.6 and 6.8 kΩ." },
            { task: "Calculate the voltage at A for both temperatures, with 6.8 kΩ on 5 V.", answer: "At 25 °C: `5 × 6.8 / 16.8 = 2.0 V`. At 48 °C: `5 × 6.8 / 10.8 = 3.1 V`. More than 1 V of difference, so any circuit can see that." },
            { task: "Your circuit says 25 °C, a good thermometer says 23.5 °C. What do you do?", answer: "Write down the difference and subtract 1.5 °C from now on. Compare at a second temperature too, because the error isn't always the same everywhere. That's calibration." }
          ]
        },
        exercise: {
          kind: "circuit",
          task: ["A lamp controller has to tell day from evening. It reads the voltage at A.", "- In **room light** (LDR1 has 5.5 kΩ), A must have **3 V or more**.\n- In the **evening** (LDR1 has 60 kΩ), A must have **1 V or less**.", "Choose R1. Move the light slider to test both situations."],
          bench: {
            circuit: code`
              battery 0,0 0,6 B1 5V left
              wire 0,0 4,0
              ldr 4,0 4,3 LDR1
              resistor 4,3 4,6 R1 1k
              wire 0,6 6,6
              wire 4,3 6,3
              voltmeter 6,3 6,6 V1
              point A 4,3 left
            `,
            controls: [turn.light("LDR1", "Light on LDR1"), { part: "R1", label: "Resistor R1", options: ["1k", "4.7k", "10k", "33k", "100k"] }],
            start: { R1: "1k" },
            reads: [["Voltage at A", (c) => c.volts("R1"), "V"]]
          },
          goals: [
            ["Room light: A has 3 V or more", (c) => { const v = c.when({ LDR1: 5500 }).volts("R1"); return v >= 3 || `It only has ${amount(v, "V")}.`; }],
            ["Evening: A has 1 V or less", (c) => { const v = c.when({ LDR1: 60000 }).volts("R1"); return v <= 1 || `It still has ${amount(v, "V")}.`; }]
          ],
          hints: [
            "Use the divider formula for both situations: `5 × R1 / (LDR1 + R1)`.",
            "A bigger R1 lifts both voltages, a smaller one lowers both. You're looking for a value where one is high and the other is still low.",
            "Try the rule with the square root: `√(5.5 × 60)`. Which value from the list is near it, and does it pass both tests?"
          ],
          solution: {
            settings: { R1: "10k" },
            text: "With **10 kΩ** you get `5 × 10 / 15.5 = 3.2 V` in room light and `5 × 10 / 70 = 0.7 V` in the evening. With 4.7 kΩ the room light only gives 2.3 V, and with 33 kΩ the evening still gives 1.8 V. The square root `√(5.5 × 60) = 18 kΩ` tells you where to start looking. The two limits decide."
          }
        },
        quiz: [
          { ask: "Why does an LDR need a second resistor?", options: [
            { text: "Together they make a voltage divider, so light becomes a voltage", right: true, why: "A circuit reads voltages. The divider translates ohms into volts." },
            { text: "Without it the LDR would shine", why: "An LDR never shines. It only changes its resistance." },
            { text: "To protect it from too much light", why: "Light doesn't damage it." }
          ] },
          { ask: "Your thermistor circuit always shows about 4.9 V, whether it's hot or cold. What's the best idea?", options: [
            { text: "The thermistor is too slow, so wait longer", why: "Even a slow one would change after some minutes." },
            { text: "The fixed resistor doesn't fit, so the divider is stuck at one end", right: true, why: "Choose a value near the resistance of the sensor. Also check for a broken wire, which looks the same." },
            { text: "The battery is too strong", why: "The divider shares any voltage in proportion. The supply isn't the reason." }
          ] },
          { ask: "A sensor has a range of −40 to 80 °C and an accuracy of ±2 °C. It shows 25 °C. What do you know?", options: [
            { text: "It's exactly 25 °C", why: "No sensor is exact. The accuracy tells you how far off it may be." },
            { text: "The sensor is broken, because 2 °C is a lot", why: "That's normal for a cheap sensor, and fine for many jobs." },
            { text: "The real temperature is somewhere between 23 and 27 °C", right: true, why: "If you need it better, calibrate it or choose a better sensor." }
          ] }
        ],
        project: {
          title: "Get to know your light sensor",
          brief: ["Measure how your own LDR behaves. You'll need these numbers in the next lesson, when you build a night light."],
          parts: ["LDR", "Multimeter, set to ohms (the 200 kΩ range is a good start)", "Or: battery, 10 kΩ resistor and the volt range"],
          simulate: "Tinkercad has a *photoresistor* with a light slider. Use a multimeter there and measure it at five positions.",
          steps: [
            "Hold the two probes to the legs of the LDR. Your fingers shouldn't touch the metal, because skin conducts a little.",
            "Measure in five places: at the window, in room light, under the table, in a drawer, covered with your thumb.",
            "Make a table and sort it from bright to dark.",
            "Choose the two places your night light should tell apart, and calculate the best fixed resistor for them.",
            "Calculate the voltage at A for both. Is the difference bigger than 1 V?",
            "Measure one place three times. How much do the numbers differ? That's your real accuracy."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 2.7
      {
        id: "ics-datasheets",
        title: "Chips and their datasheets",
        goal: "Find what you need in a datasheet within ten minutes, and stay inside the limits.",
        minutes: 65,
        words: ["chip", "ic", "integrated circuit", "datasheet", "pinout", "absolute maximum ratings", "package", "comparator", "derating", "research"],
        explain: [
          "An **integrated circuit** (IC, or simply chip) is a complete circuit in one small package. You don't need to know everything that happens inside. You need to know what its legs do, and that's written in its **datasheet**.",
          circuit`
            title Find pin 1 at the notch or the dot, then count against the clock
            chip 4,0 4,5 U1 "comparator" left=1:1,2:2,3:3,4:4 right=8:1,7:2,6:3,5:4
            text 2.6,1 "output" small right
            text 2.6,2 "minus input" small right
            text 2.6,3 "plus input" small right
            text 2.6,4 "ground" small right
            text 9.4,1 "plus supply" small left
            text 9.4,3 "a second comparator" small left
          `,
          "This one is a **comparator**. It compares two voltages and answers with on or off. With a sensor on one input and a knob on the other, you've got a switch that reacts to light, heat or anything else you can measure.",
          "A datasheet can have 5 or 500 pages, and nobody reads it from the first page to the last. Read it in this order:",
          "1. **First page:** what is it, and is it the right part at all?\n2. **Pinout:** which leg does what? Does the drawing show the part from the top or from below?\n3. **Absolute maximum ratings:** beyond these numbers it's damaged. Never plan to be there.\n4. **Recommended operating conditions:** this is where you want to be.\n5. **Electrical characteristics:** a table with *min*, *typ* and *max*. Design with the worst number, not with the typical one.\n6. **Typical application:** a finished circuit from the maker. Start with that.",
          "Here are some lines from the datasheet of a small NPN transistor of the 2N2222A type, shortened:",
          "| Absolute maximum ratings | | |\n|---|---|---|\n| Collector-emitter voltage | 40 | V |\n| Collector current, continuous | 600 | mA |\n| Power dissipation at 25 °C | 625 | mW |\n| ... for every °C above 25 | −5 | mW |",
          "| Electrical characteristics | Condition | Min | Max |\n|---|---|---|---|\n| Gain (hFE) | 10 mA, 10 V | 75 | |\n| Gain (hFE) | 150 mA, 10 V | 100 | 300 |\n| Voltage when fully on | 150 mA, base 15 mA | | 0.3 V |",
          "Look at the last line of the first table. The hotter it is around the transistor, the less heat it can get rid of. That's called **derating**. At 65 °C inside a closed case, only `625 − 40 × 5 = 425 mW` are left.",
          "**Don't know a part?** Read what's printed on it, search for that text plus *datasheet*, and use the page of the maker. Check that the package fits the picture. Shops and forums are good for ideas, the datasheet decides."
        ],
        why: "Nobody can explain every part to you, because new ones appear every day. Somebody who can read a datasheet doesn't need a teacher for the next part.",
        safety: "The absolute maximum ratings aren't a goal. Parts at their limit get hot and die early. Stay below half where you can, and calculate with the temperature inside the case, not with the one in your room.",
        demo: {
          text: "This is the night light you'll build at the end of this level. In the dark, LDR1 gets a high resistance, the voltage at A rises, and Q1 switches the LED on. Turn the light down and try different values for R1.",
          bench: {
            circuit: code`
              battery 0,0 0,9 B1 9V left
              wire 0,0 7,0
              resistor 3,0 3,5 R1 100k
              ldr 3,5 3,9 LDR1
              wire 3,5 6,5
              npn 6,5 7,4 7,6 Q1
              resistor 7,0 7,2 R2 470
              led 7,2 7,4 D1 white
              wire 7,6 7,9
              wire 0,9 7,9
              point A 4,5
            `,
            controls: [turn.light("LDR1", "Light on LDR1"), { part: "R1", label: "Resistor R1", options: ["10k", "47k", "100k", "470k"] }],
            start: { R1: "100k" },
            reads: [["Voltage at A", (c) => c.volts("LDR1"), "V"], ["Current through the LED", (c) => c.amps("D1"), "A"]]
          },
          notes: [
            "The voltage at A never gets much higher than 0.7 V. Then the base of Q1 opens and takes the rest.",
            "R1 decides when the light comes on. With 10 kΩ it's already on in room light, with 470 kΩ it hardly works in the dark.",
            "The LDR is at the bottom here. That's why the voltage at A is high in the dark, the opposite of [the last lesson](#/lesson/electronics/sensors)."
          ]
        },
        practice: {
          text: "Use the two tables above. That's how engineers work with a datasheet: a question first, then the right line.",
          steps: [
            { task: "You want to switch 20 V. Is the transistor okay?", answer: "Yes. The limit is 40 V, and you use half of it." },
            { task: "A motor takes 500 mA while running. The limit is 600 mA. Would you use this transistor?", answer: "Better not. It's 83 % of the limit, and a motor takes much more for a moment when it starts. Look for a stronger part." },
            { task: "The gain at 10 mA is *min 75*. In a forum you read: *It's always 200*. Which number do you use?", answer: "75. Some parts will have 200, but the maker only promises 75. If your circuit works with the worst part, it works with all of them." },
            { task: "Your transistor switches 150 mA with 15 mA into the base. How much heat does it make at most?", answer: "The table says 0.3 V at most when it's fully on. `0.3 × 0.15 = 0.045 W`. That's 45 mW, far below 625 mW." },
            { task: "Where would you look if you want to know the order of its legs?", answer: "At the pinout, and carefully: there are types with the same number and the opposite order. The full name on the case and the name on the datasheet have to match." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: ["A fan controller uses the transistor from the tables. It sits in a closed case, and it gets **75 °C** warm in there.", "Answer the questions a careful engineer asks before building ten of them."],
          fields: [
            { label: "How much heat may the transistor make at 75 °C?", answer: 375, unit: "mW", help: "How many degrees is that above 25? For each one you lose 5 mW." },
            { label: "You want to use only half of that. How many mW are left?", answer: 187.5, margin: 0.6, unit: "mW", help: "Take half of your first answer." },
            { label: "The fan takes 150 mA, and the transistor is fully on. How much heat does it make in the worst case?", answer: 45, unit: "mW", help: "Use the maximum voltage from the last line of the table, times the current." },
            { label: "A colleague uses too little base current, so 2 V stay across the transistor. How much heat is it now?", answer: 300, unit: "mW", help: "P = V × I with 2 V and 150 mA." }
          ],
          hints: [
            "75 °C is 50 degrees above 25 °C.",
            "Volts times milliamperes gives milliwatts directly.",
            "Compare your last two answers with the second one. Which design survives the closed case?"
          ],
          solution: "1. `625 − 50 × 5 = 375 mW`\n2. `375 / 2 = 187.5 mW`\n3. `0.3 V × 150 mA = 45 mW`, no problem\n4. `2 V × 150 mA = 300 mW`. That's still below the absolute limit, but far above the half. It would run very hot and fail early. The difference is only the base current."
        },
        quiz: [
          { ask: "A datasheet says: gain min 75, typ 180, max 300. Which value do you design with?", options: [
            { text: "300, because that's the best case", why: "If your transistor only has 80, the circuit fails." },
            { text: "75, because every part has at least that", right: true, why: "Design for the worst part, and all of them will work." },
            { text: "180, because most parts are like that", why: "It works for most and fails for some. You'd get one of those on the day it matters." }
          ] },
          { ask: "What does *absolute maximum rating: 6 V* mean for your design with 5 V?", options: [
            { text: "It's allowed, but there's little reserve against spikes", right: true, why: "Look at the recommended operating conditions as well. They tell you where the part works properly." },
            { text: "You should use 6 V to get the best performance", why: "The absolute maximum is the edge of the cliff and not a goal." },
            { text: "The part needs at least 6 V", why: "Maximum means at most. The minimum supply is in another line." }
          ] },
          { ask: "You find a chip in an old toy and don't know it. What's the best first step?", options: [
            { text: "Connect 9 V to two legs and see what happens", why: "Then you'll know what it was. A burnt chip." },
            { text: "Ask in a forum what it does and trust the first answer", why: "An answer can be wrong. Use it as a hint, then check." },
            { text: "Search for the text printed on it together with *datasheet*", right: true, why: "The first page tells you what it is. The pinout tells you how to connect it." }
          ] }
        ],
        project: {
          title: "Night light that knows when it's dark",
          brief: [
            "Build a light for a hallway or a staircase. It switches itself on in the dark and off in the light, and it never needs a hand.",
            "Start with this circuit. The right value for R1 depends on your LDR and your room, so you have to find it yourself.",
            circuit`
              title The night light. R1 decides how dark it has to be.
              battery 0,0 0,9 B1 9V left
              wire 0,0 7,0
              resistor 3,0 3,5 R1 100k show="your value"
              ldr 3,5 3,9 LDR1
              wire 3,5 6,5
              npn 6,5 7,4 7,6 Q1
              resistor 7,0 7,2 R2 470
              led 7,2 7,4 D1 white
              wire 7,6 7,9
              wire 0,9 7,9
            `
          ],
          parts: ["LDR", "NPN transistor (2N2222 or BC547)", "White LED and resistor 470 Ω", "Resistors from 10 kΩ to 470 kΩ, or a 100 kΩ potentiometer to find the value", "9 V battery or three AA cells", "Breadboard and wires"],
          simulate: "Tinkercad has every part you need. Use the slider of the photoresistor as your day and night, and measure the voltage at the base.",
          safety: "Use batteries. This light has nothing to do with the lamps in your ceiling, so leave those alone.",
          steps: [
            "Write the requirements: when should it switch on, how bright, how long should the battery last?",
            "Look up the datasheet of your transistor. Note its legs, its limits and its smallest gain.",
            "Use your LDR table from [the last project](#/lesson/electronics/sensors/6) to calculate a first value for R1.",
            "Build and test in blocks: first the LED with the transistor, then the sensor.",
            "Measure the voltage at the base and the LED current in the light and in the dark. Compare with your calculation.",
            "Does the light of the LED fall on the LDR? What happens then? Find a better position.",
            "Leave it on for one night. Write down what worked and what didn't.",
            "Improve one thing: less current during the day, a softer switching point or a real case."
          ]
        }
      }
    ]
  });
})();
