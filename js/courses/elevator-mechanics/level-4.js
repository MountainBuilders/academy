// level-4.js = Elevator Mechanics, level 4: electronics (modules 16 to 19 of the curriculum).
// Students build only on the screen: in the lessons and in the Circuit Lab.
(() => {
  const { q, n, p, sites } = MB.write;
  const { code, lessonCircuit: circuit, lessonTrade: trade } = MB;

  MB.addLevel("elevator-mechanics", {
    title: "Electronics",
    text: "The nervous system of a machine: parts that shape signals, sensors that notice, boards that decide, and a method to find what's broken.",
    skills: ["Resistors, capacitors, diodes, transistors and chips", "Sensors and their signals", "Inputs, outputs and logic gates", "Finding faults with measurements"],
    project: "electronic-troubleshooting",
    lessons: [
      // ------------------------------------------------------------ 4.1
      {
        id: "electronics-basics", stage: "Beginner", title: "The parts of electronics",
        goal: "Say what a resistor, a capacitor, a diode, a transistor and a chip do in a circuit.", minutes: 45,
        words: ["electronics", "resistor", "capacitor", "diode", "transistor", "led", "integrated circuit", "semiconductor", "rectifier", "flyback"],
        objectives: ["Explain the difference between electricity and electronics", "Name the parts and their jobs", "Calculate the resistor for an LED", "Explain why a coil needs a diode"],
        explain: [
          "Electricity brings **energy** to where it's needed. **Electronics** uses small currents as **signals**: it measures, decides and switches. The door motor is electricity. The board that tells it when to move is electronics.",
          "| Part | What it does | Example in an elevator |\n|---|---|---|\n| **Resistor** (R) | limits current, divides voltage | in front of every LED |\n| **Capacitor** (C) | stores charge for a short time, smooths voltage | power supply, drive |\n| **Diode** (D) | lets current through in one direction | turns AC into DC |\n| **LED** | a diode that shines | call buttons, displays |\n| **Transistor** (Q) | a switch without moving parts, controlled by a small signal | outputs of a board |\n| **Integrated circuit** (U) | thousands to billions of parts in one chip | controllers, logic |",
          "### Semiconductors",
          "Silicon is neither a good conductor nor an insulator. With tiny amounts of other elements, it becomes a **semiconductor**, whose conduction can be controlled. Diodes, transistors and chips are made of it.",
          "### An LED needs a resistor",
          "An LED uses up a nearly fixed voltage, for example 2 V. The resistor has to take the rest: `R = (supply − LED voltage) ÷ current`.",
          circuit`
            battery 0,0 0,4 B1 9V left
            resistor 0,0 4,0 R1 700
            led 4,0 4,4 D1 red
            wire 0,4 4,4
            title (9 − 2) ÷ 0.01 = 700 Ω for 10 mA
          `,
          "### A transistor switches a relay",
          "A chip can deliver only a few milliamps. A relay coil needs more. So the chip switches a transistor, and the transistor switches the coil. That's how a 3 V signal ends up starting a motor of 20 horsepower, step by step.",
          "When a coil is switched off, its magnetic field collapses and makes a voltage spike of a hundred volts or more. A diode across the coil, called a **flyback diode**, gives this energy a harmless way out.",
          "### Capacitors remember",
          "A capacitor in a power supply or a motor drive can stay charged for minutes after the power is off, sometimes with hundreds of volts. That's why \"switched off\" isn't the same as \"dead\". Trained people wait the time given by the manufacturer, and then measure."
        ],
        why: "Boards are usually replaced as a whole. But whoever knows the parts sees a bulging capacitor or a burned resistor and understands what happened.",
        safety: "Never open power supplies, drives or old monitors. Their capacitors can be charged long after the plug is out.",
        terms: [["Signal", "A voltage or current that carries information"], ["Semiconductor", "A material whose conduction can be controlled"], ["Forward voltage", "What a diode uses up: about 0.7 V, an LED 2 to 3 V"], ["Flyback diode", "Protects against the voltage spike of a coil"], ["Rectifier", "Diodes that turn AC into DC"]],
        worked: [
          { title: "an indicator light on 24 V", text: "A green LED uses 2 V and should get 10 mA.", steps: ["The resistor takes `24 − 2 = 22 V`.", "`R = 22 ÷ 0.01 =` **2,200 Ω**, or 2.2 kΩ.", "Its heat: `22 × 0.01 = 0.22 W`. A 1/4 W resistor is nearly at its limit, so 1/2 W is better."] }
        ],
        demo: { text: "Choose the resistor and watch the current. An LED like this wants about 10 mA, and 20 mA at most.",
          bench: { circuit: code`
              battery 0,0 0,4 B1 9V left
              resistor 0,0 4,0 R1 680
              led 4,0 4,4 D1 red
              wire 0,4 4,4
            `, controls: [{ part: "R1", label: "Resistor", options: [["100", "100 Ω"], ["330", "330 Ω"], ["680", "680 Ω"], ["2200", "2.2 kΩ"], ["10000", "10 kΩ"]] }], start: { R1: "680" }, reads: [["Current", (c) => c.amps("D1"), "A"], ["Voltage at the LED", (c) => c.volts("D1"), "V"]] },
          notes: ["The voltage at the LED hardly changes. The resistor sets the current.", "With 100 Ω the workbench warns you: too much."] },
        practice: { text: "Which part, and why?", steps: [
          p("You want DC from AC. Which part do you need first?", "**Diodes**, wired as a rectifier. Then a capacitor to smooth it."), p("A 5 V output feeds a red LED (2 V) with 15 mA. Which resistor?", "`3 ÷ 0.015 =` **200 Ω**."), p("Why not connect a relay coil directly to a chip?", "The coil needs **more current** than the chip can give, and its voltage spike would kill the chip."),
          p("A capacitor on a board has a domed top. What does that tell you?", "It's **damaged** and has probably lost its capacity. The board is due for replacement."), p("Which way does an LED work?", "Only **one way**. Turned around, it stays dark.") ] },
        exercise: { kind: "numbers", task: ["Calculate for three LEDs."],
          fields: [n("12 V supply, white LED with 3 V, 20 mA. Resistor", "Ω", 450, "9 ÷ 0.02"), n("Heat in that resistor", "W", 0.18, "9 V × 0.02 A"), n("24 V supply, red LED with 2 V, resistor 2.2 kΩ. Current", "mA", 10, "22 ÷ 2,200"), n("Two red LEDs in series at 24 V, 10 mA. Resistor", "Ω", 2000, "24 − 4 = 20 V"), n("A transistor gives 100 times the current it gets. 0.5 mA go in. Current out", "mA", 50, "Multiply.")],
          hints: ["First subtract the voltage of the LED.", "20 mA = 0.02 A", "Two LEDs in series use up twice the voltage."],
          solution: "1. **450 Ω**\n2. **0.18 W**\n3. 0.01 A = **10 mA**\n4. 20 ÷ 0.01 = **2,000 Ω**\n5. **50 mA**" },
        quiz: [
          q("What does a diode do?", 1, ["It stores energy", "That's a capacitor."], ["It lets current through in one direction", "Like a check valve in a pipe."], ["It amplifies", "That's a transistor."]),
          q("What is the flyback diode at a relay for?", 0, ["It catches the voltage spike when the coil switches off", "Otherwise the transistor dies."], ["It makes the relay faster", "It makes it a tiny bit slower."], ["It shows that the relay is on", "That would be an LED."]),
          q("A drive has been switched off for ten seconds. Is it safe to touch inside?", 2, ["Yes, off is off", "Capacitors stay charged."], ["Yes, with dry hands", "Hundreds of volts don't care."], ["No, its capacitors can still be charged", "Wait as the manufacturer says, then a trained person measures."]),
          q("Which part is a switch without moving parts?", 2, ["A relay", "It has a moving contact."], ["A fuse", "It opens only once."], ["A transistor", "It switches millions of times without wear."])
        ],
        project: { title: "Read a board from a picture", brief: ["Look at real parts without opening anything. Repair websites and encyclopedias have sharp pictures of circuit boards."], steps: ["Search for a picture of a simple circuit board, for example of a remote control.", "Find: resistors, capacitors, diodes or LEDs, transistors, chips.", "Look for the letters on the board: R, C, D, Q, U.", "Draw a block diagram: input, processing, output.", "Search for pictures of damaged boards: burns, cracks, domed capacitors, rust at the contacts. Write down how you'd recognize each one."], safety: "Pictures only. Don't open any device for this, also not a broken one." },
        summary: ["Electricity brings energy, electronics processes signals.", "R limits, C stores, D directs, Q switches, U thinks.", "R = (supply − LED voltage) ÷ current.", "A coil needs a flyback diode. A capacitor may still be charged."],
        resources: [sites.circuits("semiconductors/", "Semiconductors"), sites.engineering]
      },
      // ------------------------------------------------------------ 4.2
      {
        id: "sensors", stage: "Intermediate", title: "Sensors: how a machine notices",
        goal: "Choose the right sensor for a job, and read digital, analog and 4 to 20 mA signals.", minutes: 45,
        words: ["sensor", "proximity", "limit switch", "photoelectric", "encoder", "hall", "reed", "thermistor", "4-20 ma", "load cell", "light curtain"],
        objectives: ["Name the common sensors and what they detect", "Choose a sensor for a job", "Calculate with analog signals", "Explain how a sensor failure is noticed"],
        explain: [
          "A controller is blind and deaf. All it knows, it knows from **sensors**. A sensor turns something physical into an electric signal.",
          "| Sensor | Notices | In an elevator |\n|---|---|---|\n| Limit switch | touch, with a lever or roller | end of the hoistway |\n| Inductive proximity | metal, a few millimeters away | position plates |\n| Magnetic (reed, Hall) | a magnet | leveling at the floor |\n| Photoelectric | an interrupted light beam | door edge, light curtain |\n| Encoder | turns of a shaft, step by step | speed and position |\n| Load cell | weight, by a tiny bend | overload |\n| Thermistor, thermocouple | temperature | motor, oil |\n| Pressure sensor | pressure | hydraulics |",
          "### Two kinds of signals",
          "- **Digital:** yes or no. Door closed? Car here?\n- **Analog:** a value in between. How heavy? How warm?",
          "### 4 to 20 mA",
          "Industry likes to send analog values as a current. 4 mA means zero, 20 mA means full. Why not start at 0? Because then a broken wire would look like \"zero\". Here 0 mA means: **something is broken**.",
          "`value = (current − 4) ÷ 16 × full range`. A load sensor for 0 to 4,000 lb sends 12 mA: `8 ÷ 16 × 4,000 = 2,000 lb`.",
          "### Encoder",
          "An encoder sends a fixed number of pulses for each turn. Count pulses and you know the way. Count pulses per second and you know the speed. Two tracks that are a bit shifted (A and B) also show the direction.",
          trade`
            size 420 130
            line 30,40 60,40 60,20 100,20 100,40 140,40 140,20 180,20 180,40 220,40 220,20 260,20 260,40 300,40 300,20 340,20 340,40 380,40 blue
            line 30,100 80,100 80,80 120,80 120,100 160,100 160,80 200,80 200,100 240,100 240,80 280,80 280,100 320,100 320,80 360,80 360,100 380,100 orange
            text 14 34 "A"
            text 14 94 "B"
            title A rises before B: forward. If B rises first, the shaft turns backward.
          `,
          "### When sensors lie",
          "Dirt on the lens, a shifted magnet, a loose plug, a worn roller: sensors fail more often than controllers. So ask first whether the signal agrees with reality."
        ],
        why: "\"The controller is broken\" is said quickly. In most cases a sensor told it something wrong. Comparing what the sensor says with what you see is half of all troubleshooting.",
        terms: [["Digital signal", "On or off"], ["Analog signal", "Any value in a range"], ["Encoder", "Counts steps of a turning shaft"], ["Resolution", "The smallest step a sensor can show"], ["Light curtain", "Many light beams side by side in a doorway"], ["4–20 mA", "A current signal where 0 mA means a fault"]],
        worked: [
          { title: "distance from an encoder", text: "1,024 pulses per turn. The wheel on it has a circumference of 2 ft. The controller counts 5,120 pulses.", steps: ["Turns: `5,120 ÷ 1,024 = 5`.", "Distance: `5 × 2 =` **10 ft**.", "One pulse is `24 in ÷ 1,024 = 0.023 in`. That's fine enough to stop level."] },
          { title: "temperature as a current", text: "A sensor for 0 to 200 °F sends 10 mA.", steps: ["`10 − 4 = 6`.", "`6 ÷ 16 = 0.375`.", "`0.375 × 200 =` **75 °F**."] }
        ],
        demo: { text: "A load sensor for 0 to 4,000 lb. Move the current and read the weight.",
          explorer: { sliders: [{ id: "ma", label: "Signal", min: 0, max: 20, step: 1, value: 12, show: (v) => `${v} mA` }],
            chart: ({ ma }) => ({ x: { label: "Signal", unit: "mA", max: 20 }, y: { label: "Weight", unit: "lb", max: 4000 }, lines: [{ name: "Weight", points: [[4, 0], [20, 4000]] }], marks: [{ x: ma, name: `${ma} mA` }] }),
            reads: ({ ma }) => [["Weight", ma < 4 ? "no valid signal" : `${(ma - 4) / 16 * 4000} lb`]],
            say: ({ ma }) => (ma < 4 ? "Below 4 mA there's no weight, there's a **fault**: a broken wire, no power or a dead sensor." : "A valid value.") },
          notes: ["The line starts at 4 mA. That's the whole trick.", "A good controller reports a fault below about 3.6 mA instead of showing \"empty\"."] },
        practice: { text: "Which sensor would you take?", steps: [
          p("A steel plate passes at a distance of 1/8 inch, in dust and oil.", "An **inductive proximity** sensor. It doesn't mind dirt."), p("A door must stop before it touches a child.", "A **light curtain**. It notices without contact."), p("You want to know how fast a shaft turns.", "An **encoder**."),
          p("A sensor for 0 to 100 psi sends 4 mA. What's the pressure?", "**0 psi**, and the sensor works."), p("The same sensor sends 0 mA.", "**A fault**: wire, power or sensor.") ] },
        exercise: { kind: "numbers", task: ["Read the signals."],
          fields: [n("Load sensor 0 to 5,000 lb, 8 mA", "lb", 1250, "4 ÷ 16 = a quarter"), n("The same sensor at 3,750 lb. Signal", "mA", 16, "Three quarters of 16, plus 4"), n("Encoder with 500 pulses per turn, 3,000 pulses. Turns", "", 6, "Divide."), n("The wheel moves 1.5 ft per turn. Distance", "ft", 9, "Turns × 1.5"), n("Those 3,000 pulses came in 4 s. Speed", "ft/min", 135, "9 ft in 4 s, then × 15")],
          hints: ["Subtract 4 first.", "Going backward: share × 16 + 4.", "A minute has fifteen times 4 seconds."],
          solution: "1. 4 ÷ 16 × 5,000 = **1,250 lb**\n2. 0.75 × 16 + 4 = **16 mA**\n3. **6**\n4. **9 ft**\n5. 9 × 15 = **135 ft/min**" },
        quiz: [
          q("Why does a 4–20 mA signal not start at 0?", 0, ["So that a broken wire can be told apart from zero", "0 mA is always a fault."], ["Because small currents are dangerous", "They aren't."], ["To save energy", "It uses a little more."]),
          q("The light curtain always reports \"blocked\", but nobody is there. What do you think of first?", 1, ["The controller has to be replaced", "That's the most expensive guess, not the most likely."], ["Dirt or a shifted sensor", "Look and clean before you replace."], ["The motor is too weak", "It has nothing to do with the light."]),
          q("Which sensor notices only metal?", 2, ["Photoelectric", "It notices anything that blocks light."], ["Limit switch", "It notices anything that touches it."], ["Inductive proximity", "Its field reacts to metal."]),
          q("What do the two tracks of an encoder tell you, besides the distance?", 1, ["The temperature", "No."], ["The direction", "By which one comes first."], ["The weight", "That's a load cell."])
        ],
        project: { title: "Sensor walk", brief: ["Find out how many sensors serve you on one day."], steps: ["Write down ten sensors that you meet: automatic doors, faucets, phones, cars, elevators.", "For each: what does it notice, digital or analog, which type is it probably?", "Think of a way each one could be fooled or fail.", "What should the machine do in that case, to be safe?", "Choose one and draw its path: sensor, controller, output."] },
        summary: ["A sensor turns physics into a signal.", "Digital is yes or no, analog is how much.", "4 mA is zero, 0 mA is a fault.", "First compare the signal with reality."],
        resources: [["Khan Academy: Physics", "https://www.khanacademy.org/science/physics", "magnetism and light, the basis of many sensors"], sites.engineering]
      },
      // ------------------------------------------------------------ 4.3
      {
        id: "control-electronics", stage: "Intermediate", title: "Control electronics and logic gates",
        goal: "Follow a signal from the input through logic to the output, and read truth tables.", minutes: 45,
        words: ["logic gate", "and", "or", "not", "input", "output", "microcontroller", "control board", "feedback", "truth table", "binary", "adc", "pwm"],
        objectives: ["Name inputs and outputs of a control board", "Read truth tables of AND, OR, NOT, NAND, NOR and XOR", "Count in binary", "Explain feedback"],
        explain: [
          "Every control works in three steps: **input, decision, output**. Sensors and buttons are inputs. A board decides. Motors, lamps and valves are outputs.",
          "### Logic gates",
          "Digital electronics knows only two states: 1 (voltage, on, true) and 0 (no voltage, off, false). **Gates** connect them.",
          "| A | B | AND | OR | NAND | NOR | XOR |\n|---|---|---|---|---|---|---|\n| 0 | 0 | 0 | 0 | 1 | 1 | 0 |\n| 0 | 1 | 0 | 1 | 1 | 0 | 1 |\n| 1 | 0 | 0 | 1 | 1 | 0 | 1 |\n| 1 | 1 | 1 | 1 | 0 | 0 | 0 |",
          "- **AND:** all of them. Like switches in series.\n- **OR:** at least one. Like switches in parallel.\n- **NOT:** turns it around.\n- **NAND, NOR:** AND and OR, turned around.\n- **XOR:** exactly one of two.",
          "Such a list of all cases is called a **truth table**. With 2 inputs there are 4 lines, with 3 inputs 8.",
          "### Counting with two digits",
          "Computers count in **binary**. The places are worth 1, 2, 4, 8, 16. So `1011` is `8 + 0 + 2 + 1 = 11`. Three wires can tell 8 floors apart, four wires 16.",
          "### Microcontroller",
          "A **microcontroller** is a whole small computer on one chip: processor, memory, inputs and outputs. It reads its inputs, calculates, sets its outputs, and starts again, thousands of times per second. An analog input turns a voltage into a number. With 10 bits, 0 to 5 V become 0 to 1,023.",
          "### Feedback",
          "The controller gives an order and then looks at whether it happened. Speed too low? A little more power. Too high? A little less. This loop of measuring and correcting is **feedback**. Without it, a full car would run at a different speed than an empty one."
        ],
        why: "\"If the door is closed AND no overload AND a call\": every sentence of an elevator control is logic. Whoever thinks in AND and OR understands the software without being able to program.",
        terms: [["Gate", "A circuit that connects yes and no signals"], ["Truth table", "A list of all cases and their results"], ["Bit", "One place in a binary number: 0 or 1"], ["Microcontroller", "A small computer on one chip"], ["Feedback", "Measuring the result and correcting"]],
        worked: [
          { title: "door closes, or not?", text: "The door may close if the time is up AND the light curtain is free AND the open button is NOT pressed.", steps: ["Write it: `Close = Time AND Free AND NOT Open`.", "Time = 1, Free = 1, Open = 0: `1 AND 1 AND 1 = 1`. It closes.", "Somebody presses Open: `1 AND 1 AND 0 = 0`. It stays open."] },
          { title: "an analog input", text: "10 bits, 0 to 5 V. The program reads 614.", steps: ["`614 ÷ 1,023 = 0.6`.", "`0.6 × 5 V =` **3 V**."] }
        ],
        demo: { text: "AND from two switches in series, OR from two in parallel. Try all four cases for each.",
          bench: { circuit: code`
              battery 0,0 0,6 B1 9V left
              switch 0,0 3,0 A1 open
              switch 3,0 6,0 A2 open
              lamp 6,0 6,6 AND 90 full=0.9
              wire 0,6 14,6
              wire 0,0 0,-2 9,-2
              wire 9,-2 9,-3
              wire 9,-2 9,-1
              switch 9,-3 12,-3 B1x open
              switch 9,-1 12,-1 B2x open
              wire 12,-3 12,-1
              wire 12,-2 14,-2
              lamp 14,-2 14,6 OR 90 full=0.9
            `, reads: [["AND lamp", (c) => c.amps("AND"), "A"], ["OR lamp", (c) => c.amps("OR"), "A"]] },
          notes: ["AND shines in one of four cases, OR in three of four.", "Compare it with the truth table in step 1."] },
        practice: { text: "Think it through with 0 and 1.", steps: [
          p("A = 1, B = 0. What do AND, OR and XOR give?", "**0, 1, 1**."), p("What number is `1101` in binary?", "`8 + 4 + 0 + 1 =` **13**."), p("How many lines does a truth table with 4 inputs have?", "`2 × 2 × 2 × 2 =` **16**."),
          p("A warning lamp should shine when the oil is hot OR the pressure is low. Which gate?", "**OR**."), p("A heater runs for exactly ten minutes and never checks the temperature. Is there feedback?", "**No.** That's open-loop control.") ] },
        exercise: { kind: "numbers", task: ["Type 1 for on and 0 for off. `Run = Doors AND Call AND NOT Overload`. `Buzzer = Overload OR DoorBlocked`."],
          fields: [n("Run, with Doors = 1, Call = 1, Overload = 0", "", 1, "NOT 0 = 1"), n("Run, with Doors = 1, Call = 1, Overload = 1", "", 0, "NOT 1 = 0"), n("Buzzer, with Overload = 0, DoorBlocked = 1", "", 1, "One is enough."), n("Binary 10110 as a normal number", "", 22, "16 + 4 + 2"), n("Analog input with 10 bits, 0 to 5 V: which number for 2 V? Rounded", "", 409, "0.4 × 1,023", 1)],
          hints: ["First work out NOT.", "The places are worth 16, 8, 4, 2, 1.", "2 ÷ 5 = 0.4"],
          solution: "1. 1 AND 1 AND 1 = **1**\n2. 1 AND 1 AND 0 = **0**\n3. 0 OR 1 = **1**\n4. 16 + 4 + 2 = **22**\n5. 0.4 × 1,023 = **409**" },
        quiz: [
          q("Which gate acts like two switches in series?", 0, ["AND", "Both have to be closed."], ["OR", "That's parallel."], ["XOR", "It wants exactly one."]),
          q("NAND gives 0 only when...", 2, ["both inputs are 0", "Then it gives 1."], ["one input is 1", "Then it gives 1."], ["both inputs are 1", "It's AND turned around."]),
          q("A controller holds the speed, although the car is full. What makes that possible?", 1, ["A stronger lamp", "No."], ["Feedback from the encoder", "It measures the speed and corrects."], ["A bigger fuse", "It has nothing to do with speed."]),
          q("How many floors can 5 wires with 0 and 1 tell apart?", 2, ["5", "Every wire doubles the number."], ["10", "It isn't times two, it's two to the power of five."], ["32", "2⁵ = 32."])
        ],
        project: { title: "Logic for a safe machine", brief: ["Write the logic of a paper cutter that can never hurt anybody."], steps: ["List the inputs: two hand buttons, a guard, an emergency stop, a knife-up sensor.", "Write in a sentence when the knife may move.", "Turn it into AND, OR and NOT.", "Make the truth table for the two buttons and the guard.", "What happens if someone tapes down one button? Improve your logic."] },
        summary: ["Input, decision, output.", "AND: all. OR: at least one. NOT: turned around. XOR: exactly one.", "Binary places: 1, 2, 4, 8, 16.", "Feedback measures and corrects."],
        resources: [sites.circuits("digital/", "Digital circuits")]
      },
      // ------------------------------------------------------------ 4.4
      {
        id: "electronic-troubleshooting", stage: "Advanced", title: "Troubleshooting with a meter",
        goal: "Find a broken part by measuring step by step, on simulated and low-voltage circuits.", minutes: 50,
        words: ["troubleshooting", "multimeter", "fault", "measurement", "half split", "data sheet", "diagnosis", "open", "short"],
        objectives: ["Know the typical faults", "Use the voltage method in a series circuit", "Halve the search area", "Read component specifications"],
        explain: [
          "Troubleshooting isn't guessing, and it isn't swapping parts until it works. It's asking questions that a meter can answer.",
          "### Typical faults",
          "| Part | Often fails like this | You notice |\n|---|---|---|\n| Contact, plug, wire | open or loose | works sometimes, warm spot |\n| Fuse | open | full voltage across it |\n| Relay | coil open, contacts burned or stuck | no click, or a click and nothing happens |\n| Capacitor | loses its capacity, shorts | domed top, hum, unstable voltage |\n| Diode, transistor | short or open | same reading in both directions |\n| Resistor | open, burned | dark spot, OL |",
          "### The voltage method",
          "In a series circuit, a good closed contact shows 0 V between its two ends. An **open** one shows the full voltage. So you put one lead on minus and walk along the chain with the other. As long as you see the full voltage, everything up to there is fine. Where it disappears, the fault lies between the last two points.",
          circuit`
            battery 0,0 0,4 B1 9V left
            switch 0,0 3,0 S1 closed
            point A 3,0
            switch 3,0 6,0 S2 closed
            point B 6,0
            switch 6,0 9,0 S3 closed
            point C 9,0
            lamp 9,0 9,4 L1 90 full=0.9
            wire 0,4 9,4
            point G 4.5,4 below
            title Measure from G to A, then B, then C. Where does the voltage end?
          `,
          "### Halve it",
          "With 32 contacts in a row, start in the middle. Voltage there? Then the fault is in the second half. After five measurements you've found it, because `2⁵ = 32`. Step by step from the front, it could take 32.",
          "### Specifications",
          "A **data sheet** tells you what's normal: coil 24 V DC, 480 Ω ± 10%, contacts 5 A. Without the target value, a measured value is worth nothing. 455 Ω at this coil: fine, because 432 to 528 is allowed.",
          "### The order",
          "1. What exactly doesn't work? What still works?\n2. Look, listen, smell. With the power off, where that's required.\n3. Is the supply voltage there?\n4. Halve, measure, write down.\n5. Repair by a qualified person. Then test **all** functions, and ask why it broke."
        ],
        why: "An hour of standstill in a hospital is expensive and dangerous. A mechanic with a method finds in ten minutes what someone who guesses doesn't find in a day.",
        safety: "You practice only on the screen. Measuring inside elevator equipment is work for qualified people with the right training, meters and protection. An apprentice only does it under their direction.",
        terms: [["Fault", "The cause: a broken part or connection"], ["Symptom", "What you notice of it"], ["Half-split", "Cutting the search area in two with each measurement"], ["Data sheet", "The manufacturer's document with all values"], ["Tolerance", "How far a value may be off"]],
        worked: [
          { title: "a chain with 24 V", text: "From minus you measure: 24 V at point 1, 24 V at point 2, 24 V at point 3, 0 V at point 4.", steps: ["Up to point 3 all is well.", "At point 4 the voltage is gone.", "The open is **between point 3 and point 4**.", "Prove it: across that contact you'll measure 24 V."] },
          { title: "is the coil still good?", text: "Data sheet: 24 V, 1.2 W. You measure 475 Ω with the power off.", steps: ["`I = 1.2 ÷ 24 = 0.05 A`, so `R = 24 ÷ 0.05 = 480 Ω`.", "475 is 1% off. **The coil is good.** Look elsewhere."] }
        ],
        demo: { text: "The lamp stays dark, although all three switches are closed. Put the black probe on G and move the red one: A, B, C.",
          bench: { circuit: code`
              battery 0,0 0,4 B1 9V left
              switch 0,0 3,0 S1 closed
              point A 3,0
              switch 3,0 6,0 S2 closed
              point B 6,0
              switch 6,0 9,0 S3 closed
              point C 9,0
              lamp 9,0 9,4 L1 90 full=0.9
              wire 0,4 9,4
              point G 4.5,4 below
            `, meter: true, quiet: true, faults: { S3: "open" } },
          notes: ["9 V at A and B, but nothing at C. The fault is in S3, although it looks closed.", "Then measure from B to C: 9 V across a contact that should show 0 V. That's the proof."] },
        practice: { text: "What do the numbers tell you?", steps: [
          p("Across a closed contact you measure 0 V. Is it good?", "**Yes**, as long as current flows in the circuit. A good contact uses no voltage."), p("Across a closed contact you measure 6 V in a 24 V circuit.", "It has **resistance**: burned or dirty. It gets warm and the load gets too little."), p("16 contacts in series. How many measurements do you need at most, if you always halve?", "**4**, because 2⁴ = 16."),
          p("The fuse is good, but the lamp stays dark. What do you check next?", "Whether there's **voltage at the lamp**. Yes: lamp or its socket. No: the way there."), p("You found a burned relay contact. Why isn't the job done after replacing it?", "You need to know **why** it burned: too much current, wrong type, or simply age. Otherwise it happens again.") ] },
        exercise: { kind: "circuit",
          task: ["Two fault reports for the same small battery circuit. Lamps **H1** and **H2** both stay dark. **Each branch has exactly one fault.** Find it with the meter.", "Black probe on G. All switches are closed."],
          bench: { circuit: code`
              battery 0,0 0,8 B1 9V left
              switch 0,0 3,0 MAIN closed
              wire 3,0 9,0
              point A 3,0
              switch 4,0 4,3 DOOR closed
              point B 4,3 left
              lamp 4,3 4,8 H1 90 full=0.9
              fuse 9,0 9,3 F1 0.5
              point C 9,3 right
              switch 9,3 9,5.5 GATE closed
              point D 9,5.5 right
              lamp 9,5.5 9,8 H2 90 full=0.9
              wire 0,8 9,8
              point G 2,8 below
            `, meter: true, power: "MAIN", quiet: true, faults: { H1: "open", GATE: "open" },
            controls: [
              { pick: "left", label: "Left branch: what is broken?", options: [["", "Choose one"], ["DOOR", "The DOOR contact doesn't connect"], ["H1", "Lamp H1 is broken inside"]] },
              { pick: "right", label: "Right branch: what is broken?", options: [["", "Choose one"], ["F1", "Fuse F1 has blown"], ["GATE", "The GATE contact doesn't connect"], ["H2", "Lamp H2 is broken inside"]] }
            ] },
          goals: [
            ["The fault in the left branch", (c) => c.pick("left") === "H1" || (c.pick("left") ? "At B you measure the full 9 V. So the DOOR contact lets it through." : "Measure from G to B first.")],
            ["The fault in the right branch", (c) => c.pick("right") === "GATE" || (c.pick("right") === "F1" ? "There's voltage at C, behind the fuse. So it's good." : c.pick("right") === "H2" ? "At D there's no voltage. It's lost before the lamp." : "Measure from G to C, then to D.")]
          ],
          hints: ["Voltage at a point means: everything before it is fine.", "Left: is there voltage at B?", "Right: compare C and D."],
          solution: { settings: { left: "H1", right: "GATE" }, text: "Left: 9 V at B, right at the lamp, and it still stays dark. The lamp is broken. Right: 9 V at C, 0 V at D. The fault is between them, in the GATE contact." } },
        quiz: [
          q("Across a fuse you measure the full voltage of the circuit. What does that mean?", 1, ["The fuse is good", "A good fuse shows nearly 0 V."], ["The fuse has blown", "The gap takes the whole voltage."], ["The meter is set wrong", "The reading makes sense."]),
          q("A chain has 64 contacts. Where do you measure first?", 0, ["In the middle", "Each measurement removes half."], ["At the first one", "That can take up to 64 steps."], ["At the one that's easiest to reach", "Convenient, but it tells you little."]),
          q("The data sheet says 1,000 Ω ± 5%. You measure 1,060 Ω.", 2, ["Fine", "950 to 1,050 is allowed."], ["The part is shorted", "Then it would be near 0."], ["Out of tolerance", "It's 6% off."]),
          q("What comes first in troubleshooting?", 2, ["Replace the most expensive part", "That's guessing with money."], ["Measure everything", "Without a question, numbers don't help."], ["Find out exactly what doesn't work, and what still does", "That already rules out most of it."])
        ],
        project: { title: "The fault report", lab: "battery 1,1 1,9 B1 9V\nswitch 1,1 4,1 S1 closed\nwire 4,1 12,1\nresistor 7,1 7,5 R1 1M\nled 7,5 7,9 D1 green\nresistor 12,1 12,4 R2 470\nled 12,5 12,9 D2 red\nwire 1,9 12,9", brief: ["This panel in the [Circuit Lab](#/lab/elevator-mechanics/electronic-troubleshooting) has two signal lamps, and both stay dark although the switch is closed. **Each branch has one fault.** Find them, and write a report like a professional."], steps: ["Write down the symptom before you touch anything.", "Put the black probe on minus and leave it there. Measure along each branch with the red one.", "Note each step: where, expected, measured, conclusion.", "Repair the first branch and test it. Then do the second one.", "Test everything: both lamps on, 10 to 20 mA each, and both off when the switch is open.", "Write the report on one page: symptom, steps, cause, repair, test."] },
        summary: ["A good closed contact shows 0 V, an open one the full voltage.", "Halve the search area.", "Compare with the data sheet and its tolerance.", "After the repair: test everything, and ask why."],
        resources: [sites.circuits("direct-current/chpt-5/component-failure-analysis/", "Component failure analysis")]
      }
    ]
  });
})();
