// level-3.js = Elevator Mechanics, level 3: electricity (modules 11 to 15 of the curriculum).
// Students build only on the screen: in the lessons and in the Circuit Lab. Never add a task with real electricity.
(() => {
  const { q, n, p, sites } = MB.write;
  const { code, lessonCircuit: circuit, lessonLadder: ladder } = MB;

  MB.addLevel("elevator-mechanics", {
    title: "Electricity",
    text: "From the first volt to a control circuit with contactors. A modern elevator mechanic spends more hours with a meter and a schematic than with a wrench.",
    skills: ["Voltage, current, resistance and power", "Ohm's law without a calculator", "Series, parallel and mixed circuits", "Relays, contactors, fuses, transformers and grounding", "Reading schematics and ladder diagrams"],
    project: "electrical-drawings",
    lessons: [
      // ------------------------------------------------------------ 3.1
      {
        id: "electricity", stage: "Beginner", title: "What electricity is",
        goal: "Explain voltage, current, resistance and power, and what makes electricity dangerous.", minutes: 40,
        words: ["electricity", "voltage", "current", "resistance", "power", "charge", "conductor", "insulator", "ac", "dc", "watt", "volt", "amp"],
        objectives: ["Explain charge, conductors and insulators", "Tell voltage, current and resistance apart", "Explain direct and alternating current", "Say why electricity hurts and how people protect themselves"],
        explain: [
          "All matter contains tiny charged particles. In metals, some of them, the **electrons**, can move freely. Electric current is nothing more than many electrons drifting in the same direction.",
          "- A **conductor** lets them through: copper, aluminum, steel, salty water, the human body.\n- An **insulator** holds them back: rubber, plastic, glass, dry wood, air.",
          "### Three values, one picture",
          "Think of water in a pipe.",
          "| Electricity | Unit | Like water |\n|---|---|---|\n| **Voltage** (V or E) pushes | volt (V) | the pressure |\n| **Current** (I) flows | ampere, or amp (A) | the amount of water per second |\n| **Resistance** (R) holds back | ohm (Ω) | a narrow place in the pipe |",
          "Voltage is always measured **between two points**. Current flows **through** a part. Without a closed loop there's voltage, but no current.",
          circuit`
            battery 0,0 0,4 B1 9V left
            switch 0,0 4,0 S1 closed
            lamp 4,0 4,4 L1 90 full=0.9
            wire 0,4 4,4
            title A loop: battery, switch, lamp and back
          `,
          "### Power and energy",
          "**Power** (P) says how much the electricity does each second: `P = V × I`, in watts (W). **Energy** is power times time. The electric company counts it in kilowatt-hours: 1,000 W for one hour is 1 kWh.",
          "### DC and AC",
          "**Direct current** (DC) always flows the same way. Batteries, electronics and many control circuits use it. **Alternating current** (AC) changes its direction, in the US 60 full cycles a second (60 Hz). It comes from the power plant, because its voltage is easy to change with a transformer.",
          "### Why it's dangerous",
          "What hurts is the current through the body. About 1 mA tingles. From about 10 mA, muscles cramp and people may not be able to let go. About 100 mA through the chest can stop the heart, and burns and falls come on top. Wall power can easily push that much through a person. Dry skin protects a little, wet skin hardly at all."
        ],
        why: "Doors, motors, brakes, lights and safety circuits of an elevator all run on electricity. This lesson is the language for everything that follows.",
        safety: "In this course you work only on the screen. Please don't try the circuits with real parts. Work on wall power and in machine rooms belongs to trained people who first switch it off, lock it and test that it's dead.",
        terms: [["Voltage", "The push between two points, in volts"], ["Current", "The flow of charge, in amps"], ["Resistance", "What holds the current back, in ohms"], ["Power", "Voltage × current, in watts"], ["DC", "Direct current: always the same direction"], ["AC", "Alternating current: changes its direction, 60 Hz in the US"]],
        worked: [
          { title: "a lamp", text: "A 24 V lamp draws 0.5 A.", steps: ["`P = V × I = 24 × 0.5 =` **12 W**.", "In 10 hours it uses `12 × 10 = 120 Wh = 0.12 kWh`."] },
          { title: "which device draws more current?", text: "A 1,200 W heater and a 60 W lamp, both on 120 V.", steps: ["`I = P ÷ V`.", "Heater: `1,200 ÷ 120 =` **10 A**.", "Lamp: `60 ÷ 120 =` **0.5 A**."] }
        ],
        demo: { text: "Click the switch and watch the meters. Then open it again.",
          bench: { circuit: code`
              battery 0,0 0,4 B1 9V left
              switch 0,0 3,0 S1 open
              ammeter 3,0 6,0 A1
              lamp 6,0 6,4 L1 90 full=0.9
              wire 0,4 6,4
            `, reads: [["Voltage of the battery", (c) => c.volts("B1"), "V"], ["Current in the loop", (c) => c.amps("A1"), "A"], ["Power of the lamp", (c) => c.watts("L1"), "W"]] },
          notes: ["With the switch open, the battery still has its voltage. There's no current, because the loop has a gap.", "With the switch closed, the current is the same everywhere in the loop."] },
        practice: { text: "In your own words first.", steps: [
          p("Why can a bird sit on a power line?", "Both feet have nearly the same voltage. There's no difference that could push a current through the bird."), p("Which one can exist without the other: voltage without current, or current without voltage?", "**Voltage without current**, for example in a battery on the shelf."), p("A 9 V battery feeds 0.02 A. What's the power?", "`9 × 0.02 =` **0.18 W**."),
          p("Is the human body a conductor?", "**Yes**, a poor one, and better when the skin is wet. That's the danger."), p("A 100 W lamp burns for 5 hours. How many kWh are that?", "`100 × 5 = 500 Wh =` **0.5 kWh**.") ] },
        exercise: { kind: "numbers", task: ["Use `P = V × I`."],
          fields: [n("Power of a door lock with 24 V and 1.5 A", "W", 36, "Multiply."), n("Current of a 1,500 W heater at 120 V", "A", 12.5, "P ÷ V"), n("Voltage, if 5 A give 600 W", "V", 120, "P ÷ I"), n("Energy of 36 W in 50 hours", "kWh", 1.8, "In watt-hours first, then ÷ 1,000"), n("Cost of 1.8 kWh at $0.20 each, in dollars", "$", 0.36, "Multiply.")],
          hints: ["Rearrange P = V × I for the letter you need.", "36 × 50 = 1,800 Wh", "1,000 Wh are 1 kWh."],
          solution: "1. **36 W**\n2. 1,500 ÷ 120 = **12.5 A**\n3. 600 ÷ 5 = **120 V**\n4. 1,800 Wh = **1.8 kWh**\n5. **$0.36**" },
        quiz: [
          q("What does a voltmeter compare?", 1, ["The start and the end of a wire's length", "Length isn't a voltage."], ["Two points", "Voltage always exists between two points."], ["Two moments", "It shows the value of now."]),
          q("The switch is open. What is true?", 0, ["There's voltage at the battery, but no current", "The loop has a gap."], ["There's current, but no voltage", "Current needs a push and a closed loop."], ["Both are zero", "The battery keeps its voltage."]),
          q("Which of these is a good insulator?", 2, ["Aluminum", "A good conductor."], ["Salt water", "It conducts."], ["Dry rubber", "That's why cables and gloves are made of it."]),
          q("Why does alternating current travel over the country?", 0, ["A transformer can change its voltage easily", "High voltage means small current and small losses."], ["It isn't dangerous", "It is, very much."], ["It doesn't need wires", "It does."])
        ],
        project: { title: "Energy detective", brief: ["Find out what electricity in a home costs. These are typical labels, so you don't have to look for them behind your devices.", "| Device | Label | Hours per day |\n|---|---|---|\n| Refrigerator | 120 V, 1.3 A | 8 |\n| TV | 120 V, 100 W | 4 |\n| Microwave | 120 V, 1,100 W | 0.25 |\n| Space heater | 120 V, 12.5 A | 3 |\n| Router | 12 V, 1 A | 24 |\n| LED lamp | 120 V, 9 W | 5 |"], steps: ["Calculate the missing value for each device: volts, amps or watts.", "Calculate the kWh per month (30 days).", "Use 17 cents per kWh, or the price from an electric bill, and calculate the cost of each one.", "Order them by cost. Which one surprised you?", "The heater runs on a circuit with a 15 A breaker. How many amps are left for everything else?"] },
        summary: ["Voltage pushes, current flows, resistance holds back.", "Current needs a closed loop.", "P = V × I.", "The current through the body is what kills. Trained people work on circuits that are switched off, locked and tested."],
        resources: [sites.circuits("direct-current/chpt-1/static-electricity/", "Basic concepts"), sites.engineering]
      },
      // ------------------------------------------------------------ 3.2
      {
        id: "ohms-law", stage: "Beginner", title: "Ohm's law and electrical math",
        goal: "Calculate voltage, current, resistance and power, and read a multimeter.", minutes: 45,
        words: ["ohm's law", "ohm", "resistance", "multimeter", "watt's law", "current", "voltage", "calculation"],
        objectives: ["Use Ohm's law in all three forms", "Combine it with the power formula", "Convert milli, kilo and mega", "Say how a meter is connected"],
        explain: [
          "The most important formula of this course has three letters: `V = I × R`. Voltage is current times resistance. It's named after Georg Ohm, a teacher from Germany.",
          "| Wanted | Formula | In words |\n|---|---|---|\n| Voltage | `V = I × R` | |\n| Current | `I = V ÷ R` | more push, more current |\n| Resistance | `R = V ÷ I` | |",
          "Put into the power formula, you get two more useful ones: `P = I² × R` and `P = V² ÷ R`.",
          "`P = I² × R` explains why cables get warm: twice the current makes **four times** the heat. It also explains loose screws. A bad contact has resistance, and with a high current it gets hot.",
          "### Units",
          "Ohm's law wants volts, amps and ohms. Convert first: `20 mA = 0.02 A`, `4.7 kΩ = 4,700 Ω`. A shortcut: volts ÷ kilohms gives milliamps.",
          "### Reading a meter",
          "- **Voltage:** the meter touches two points from outside, next to the part.\n- **Current:** the meter must sit **in** the loop, or a clamp goes around one wire.\n- **Resistance and continuity:** only with the power off. Otherwise the reading is wrong, and the meter can be damaged.",
          "Always look at the unit on the display. `0.45 kΩ` is 450 Ω. `OL` means over limit: the value is too big, or there's no connection at all.",
          circuit`
            battery 0,0 0,4 B1 12V left
            ammeter 0,0 4,0 A1
            resistor 4,0 4,4 R1 600
            wire 0,4 7,4
            wire 4,0 7,0
            voltmeter 7,0 7,4 V1
            title A1 sits in the loop. V1 touches both ends of R1. Here 12 ÷ 600 = 0.02 A.
          `
        ],
        why: "A coil that should have 200 Ω measures 20 Ω. Ohm's law tells you at once that ten times the current will flow, and why the fuse blew.",
        safety: "You practice measuring on the screen, in the lesson and in the Circuit Lab. A real meter used the wrong way on wall power can explode in your hand.",
        terms: [["Ohm's law", "V = I × R"], ["Multimeter", "Measures voltage, current and resistance"], ["Continuity", "A connection with almost no resistance. The meter beeps"], ["OL", "Over limit: too big to show, or an open circuit"], ["Clamp meter", "Measures the current from outside, around one wire"]],
        worked: [
          { title: "a relay coil", text: "A relay coil for 24 V has 480 Ω.", steps: ["`I = V ÷ R = 24 ÷ 480 = 0.05 A` = **50 mA**.", "`P = V × I = 24 × 0.05 =` **1.2 W**."] },
          { title: "a loose terminal", text: "A bad contact has 0.5 Ω, and 20 A flow through it.", steps: ["Lost voltage: `20 × 0.5 = 10 V`.", "Heat: `P = I² × R = 400 × 0.5 =` **200 W**, on a spot as small as a pea.", "That's how terminals burn."] }
        ],
        demo: { text: "Change the battery and the resistor, and predict the current before you look.",
          bench: { circuit: code`
              battery 0,0 0,4 B1 9V left
              ammeter 0,0 3.5,0 A1
              resistor 3.5,0 3.5,4 R1 1k
              wire 0,4 3.5,4
            `, controls: [{ part: "B1", label: "Voltage", options: [["3", "3 V"], ["6", "6 V"], ["9", "9 V"], ["12", "12 V"], ["24", "24 V"]] }, { part: "R1", label: "Resistor", options: [["500", "500 Ω"], ["1000", "1 kΩ"], ["2000", "2 kΩ"], ["6000", "6 kΩ"]] }], start: { B1: "12", R1: "1000" },
            reads: [["Current", (c) => c.amps("A1"), "A"], ["Power in R1", (c) => c.watts("R1"), "W"]] },
          notes: ["Double the voltage: double the current, four times the power.", "Double the resistance: half the current.", "At 24 V and 500 Ω the workbench warns you: more than 1 W is too much for a small resistor."] },
        practice: { text: "Write the formula first.", steps: [
          p("12 V at 3 kΩ. What current flows?", "`12 ÷ 3 =` **4 mA**."), p("2 A flow through 15 Ω. What's the voltage?", "`2 × 15 =` **30 V**."), p("A heater draws 8 A at 240 V. What's its resistance?", "`240 ÷ 8 =` **30 Ω**."),
          p("How much heat does 3 A make in 10 Ω?", "`3² × 10 =` **90 W**."), p("The meter shows OL when you test a fuse. The fuse is out of its holder. What does that mean?", "It has **no connection**. The fuse has melted.") ] },
        exercise: { kind: "numbers", task: ["Convert first, then calculate."],
          fields: [n("Current of a coil: 48 V, 960 Ω", "mA", 50, "48 ÷ 960 = 0.05 A"), n("Resistance: 5 V push 2 mA", "Ω", 2500, "5 ÷ 0.002"), n("Voltage: 0.25 A through 96 Ω", "V", 24, "I × R"), n("Heat in a cable of 0.2 Ω at 30 A", "W", 180, "I² × R"), n("The same cable at 15 A", "W", 45, "Half the current, a quarter of the heat")],
          hints: ["1 A = 1,000 mA", "Dividing by 0.002 is the same as multiplying by 500.", "30² = 900"],
          solution: "1. 0.05 A = **50 mA**\n2. **2,500 Ω**\n3. **24 V**\n4. 900 × 0.2 = **180 W**\n5. 225 × 0.2 = **45 W**" },
        quiz: [
          q("The resistance doubles, the voltage stays. What does the current do?", 2, ["It doubles", "More resistance lets less through."], ["It stays", "I = V ÷ R changes with R."], ["It halves", "Twice the resistance, half the current."]),
          q("How is an ammeter connected?", 0, ["In the loop, so the current flows through it", "Or as a clamp around one wire."], ["Across the battery", "That's nearly a short circuit."], ["Anywhere next to the wire", "Only a clamp works from outside."]),
          q("Before you measure ohms, you...", 1, ["turn the voltage up", "The meter brings its own small voltage."], ["switch the power off and check that it's dead", "Otherwise the value is wrong and the meter is at risk."], ["touch both tips with your fingers", "Then you measure yourself too."]),
          q("The display shows 1.2 kΩ. That's...", 1, ["1.2 Ω", "Don't miss the k."], ["1,200 Ω", "kilo = 1,000."], ["12,000 Ω", "One zero too many."])
        ],
        project: { title: "Ohm's law in the lab", lab: "battery 2,2 2,8 B1 9V\nammeter 2,2 7,2 A1\nresistor 12,2 12,8 R1 1k\nwire 7,2 12,2\nwire 2,8 12,8", brief: ["Prove the law yourself in the [Circuit Lab](#/lab/elevator-mechanics/ohms-law): a battery, a resistor and a current meter, all on the screen."], steps: ["Calculate the current for 1 kΩ, 2.2 kΩ and 4.7 kΩ at 9 V.", "Click R1, choose each value, and read A1. Make a table: calculated, measured.", "Do it again with 12 V.", "Measure the volts at R1 with the red and the black probe. Divide by the current. What do you get?", "Real resistors have a tolerance of 5%. Between which two values can a real 1 kΩ resistor lie, and what does that do to the current?"] },
        summary: ["V = I × R, in volts, amps and ohms.", "P = V × I and P = I² × R.", "Voltage next to the part, current in the loop, ohms with the power off.", "Double current means four times the heat."],
        resources: [sites.circuits("direct-current/chpt-2/voltage-current-resistance-relate/", "Ohm's law"), sites.phet]
      },
      // ------------------------------------------------------------ 3.3
      {
        id: "series-parallel", stage: "Beginner", title: "Series and parallel circuits",
        goal: "Calculate both kinds of circuits and predict what happens when a part fails.", minutes: 45,
        words: ["series", "parallel", "circuit", "voltage drop", "kirchhoff", "branch", "safety chain", "short circuit", "open circuit"],
        objectives: ["Recognize series and parallel", "Calculate total resistance", "Find voltages and currents of the parts", "Predict the effect of an open or a short"],
        explain: [
          "There are only two ways to connect parts: one after the other, or side by side. Everything bigger is made of these two.",
          "### Series: one path",
          circuit`
            battery 0,0 0,4 B1 12V left
            resistor 0,0 4,0 R1 100
            resistor 4,0 8,0 R2 200
            wire 8,0 8,4 0,4
          `,
          "- The **current is the same** everywhere. There's only one path.\n- **Resistances add up:** `100 + 200 = 300 Ω`.\n- **The voltage is shared.** The bigger resistance gets more. `I = 12 ÷ 300 = 0.04 A`, so R1 gets 4 V and R2 gets 8 V.\n- If one part opens, **everything stops**.",
          "### Parallel: several paths",
          circuit`
            battery 0,0 0,4 B1 12V left
            wire 0,0 8,0
            resistor 4,0 4,4 R1 300
            resistor 8,0 8,4 R2 600
            wire 0,4 8,4
          `,
          "- The **voltage is the same** at every branch: 12 V.\n- **Currents add up:** `12 ÷ 300 = 0.04 A` and `12 ÷ 600 = 0.02 A`, together 0.06 A.\n- The total resistance is **smaller than the smallest** one: `12 ÷ 0.06 = 200 Ω`.\n- If one branch opens, the others **keep working**.",
          "The formula for two resistors: `R = (R1 × R2) ÷ (R1 + R2)`. For any number of equal ones: divide one by their count.",
          "### Kirchhoff's two rules",
          "1. At a junction, as much current flows in as flows out.\n2. Around a loop, the voltages of the parts add up to the voltage of the source.",
          "### Why an elevator needs both",
          "Safety contacts sit in **series**. If a single door is open, the whole chain is broken and the elevator can't run. Lights and call buttons sit in **parallel**. Each works on its own."
        ],
        why: "The most important circuit in every elevator is a series circuit. When you know why it was built that way, you know why no contact may ever be bridged.",
        terms: [["Series", "One after the other, only one path"], ["Parallel", "Side by side, several paths"], ["Voltage drop", "The part of the voltage that a component uses"], ["Open", "A gap where no current can flow"], ["Short circuit", "A path with almost no resistance"]],
        worked: [
          { title: "three in series", text: "24 V, with 100 Ω, 200 Ω and 300 Ω in a row.", steps: ["Total: `600 Ω`.", "Current: `24 ÷ 600 = 0.04 A`.", "Voltages: `4 V`, `8 V` and `12 V`.", "Check: `4 + 8 + 12 = 24`."] },
          { title: "two in parallel", text: "60 Ω and 30 Ω side by side at 12 V.", steps: ["Branches: `12 ÷ 60 = 0.2 A` and `12 ÷ 30 = 0.4 A`.", "Total: `0.6 A`.", "Resistance: `12 ÷ 0.6 =` **20 Ω**.", "With the formula: `1,800 ÷ 90 = 20`."] }
        ],
        demo: { text: "This is the idea of a safety chain, with a battery and a lamp. The lamp means \"allowed to run\". Open any contact.",
          bench: { circuit: code`
              battery 0,0 0,4 B1 9V left
              switch 0,0 3,0 S1 closed
              switch 3,0 6,0 S2 closed
              switch 6,0 9,0 S3 closed
              lamp 9,0 9,4 RUN 90 full=0.9
              wire 0,4 9,4
            `, reads: [["Current in the chain", (c) => c.amps("RUN"), "A"], ["Voltage at the lamp", (c) => c.volts("RUN"), "V"]] },
          notes: ["Three contacts, one path. Each one alone can stop the machine.", "A broken wire also stops it. The chain fails to the safe side."] },
        practice: { text: "Series or parallel? Decide first.", steps: [
          p("50 Ω, 70 Ω and 80 Ω in series. Total?", "**200 Ω**."), p("Three resistors of 90 Ω in parallel. Total?", "`90 ÷ 3 =` **30 Ω**."), p("In a chain of lights, one bulb fails and all go dark. How are they connected?", "In **series**."),
          p("Two loads in parallel draw 3 A and 5 A. What comes from the source?", "**8 A**."), p("In a series circuit, a part has an open. Where do you measure the full voltage of the source?", "**Across the open.** No current flows, so the other parts use no voltage. This is the most useful trick in troubleshooting.") ] },
        exercise: { kind: "numbers", task: ["**Circuit A:** 48 V, with 150 Ω, 250 Ω and 400 Ω in **series**.", "**Circuit B:** 24 V, with 120 Ω and 40 Ω in **parallel**."],
          fields: [n("A: total resistance", "Ω", 800, "Add them."), n("A: current", "mA", 60, "48 ÷ 800 = 0.06 A"), n("A: voltage at the 250 Ω resistor", "V", 15, "0.06 × 250"), n("B: current from the source", "A", 0.8, "0.2 A + 0.6 A"), n("B: total resistance", "Ω", 30, "24 ÷ 0.8")],
          hints: ["In series, first the total, then the current.", "In parallel, first each branch, then add.", "Check B with (120 × 40) ÷ 160."],
          solution: "1. **800 Ω**\n2. 48 ÷ 800 = 0.06 A = **60 mA**\n3. 0.06 × 250 = **15 V**\n4. 24 ÷ 120 + 24 ÷ 40 = 0.2 + 0.6 = **0.8 A**\n5. 24 ÷ 0.8 = **30 Ω**" },
        quiz: [
          q("You add one more resistor in parallel. The total resistance...", 1, ["gets bigger", "That's true in series."], ["gets smaller", "One more path makes it easier for the current."], ["stays the same", "Only without a new path."]),
          q("Why are door contacts connected in series?", 0, ["So that one open door stops everything", "Every contact has to be closed."], ["To save wire", "Safety is the reason."], ["So that the others keep working if one fails", "That's parallel, and it would be deadly here."]),
          q("In a series circuit, R1 is twice as big as R2. Which gets more voltage?", 2, ["R2", "The smaller one gets less."], ["Both the same", "Only the current is the same."], ["R1, twice as much", "Same current, twice the resistance."]),
          q("What is dangerous about a short circuit?", 1, ["No current flows any more", "That's an open circuit."], ["The current gets extremely high", "Almost no resistance. Wires get hot until the fuse cuts them off."], ["The voltage doubles", "It breaks down instead."])
        ],
        project: { title: "Two circuits side by side", lab: "", brief: ["Build both kinds in the [Circuit Lab](#/lab/elevator-mechanics/series-parallel), with a 9 V battery and two lamps each."], steps: ["Predict: in which circuit are the lamps brighter? What happens if you take out one lamp?", "Build the series circuit: battery and two lamps in one loop.", "Build the parallel circuit next to it, with a battery of its own.", "Click each lamp and note its volts and amps. Were you right?", "Delete one lamp in each circuit. What happens to the other one? *Undo* brings it back.", "Write down two things in a home that are in parallel, and explain how you know."] },
        summary: ["Series: same current, resistances add, voltage is shared.", "Parallel: same voltage, currents add, total smaller than the smallest.", "Across an open in series you measure the full voltage.", "Safety contacts belong in series."],
        resources: [sites.circuits("direct-current/chpt-5/what-are-series-and-parallel-circuits/", "Series and parallel"), sites.phet]
      },
      // ------------------------------------------------------------ 3.4
      {
        id: "combination-circuits", stage: "Intermediate", title: "Combination circuits",
        goal: "Take a mixed circuit apart step by step, and find every voltage and current.", minutes: 45,
        words: ["combination circuit", "series-parallel", "simplify", "equivalent resistance", "voltage divider", "analysis"],
        objectives: ["Spot which parts are really in series or parallel", "Simplify a circuit step by step", "Go back and find each value", "Predict what a fault changes"],
        explain: [
          "Real circuits mix both kinds. You don't need a new formula. You need patience: replace two parts by one, again and again, until only one is left. Then go the same way back.",
          circuit`
            battery 0,0 0,4 B1 12V left
            resistor 0,0 4,0 R1 40
            wire 4,0 8,0
            resistor 4,0 4,4 R2 120
            resistor 8,0 8,4 R3 60
            wire 0,4 8,4
            title R2 and R3 are in parallel. R1 is in series with both.
          `,
          "### Way there",
          "1. R2 and R3 in parallel: `(120 × 60) ÷ 180 = 40 Ω`.\n2. That's in series with R1: `40 + 40 = 80 Ω`.\n3. Total current: `12 ÷ 80 = 0.15 A`.",
          "### Way back",
          "1. All the current goes through R1: `0.15 × 40 = 6 V`.\n2. The rest is left for R2 and R3: `12 − 6 = 6 V`.\n3. Branches: `6 ÷ 120 = 0.05 A` and `6 ÷ 60 = 0.10 A`.\n4. Check at the junction: `0.05 + 0.10 = 0.15`. Right.",
          "### How to see what belongs together",
          "- **Series:** two parts share one end, and nothing else is connected there.\n- **Parallel:** two parts share both ends.\n- If neither is true, leave them alone and look for another pair.",
          "Redraw confusing circuits. Give each junction a letter. Everything joined by plain wire has the same letter.",
          "### What a fault does",
          "If R3 opens, only R2 is left. The total resistance rises to 160 Ω, the current falls to 0.075 A, and the voltage at R2 rises to 9 V. So a fault in one place changes readings in another place."
        ],
        why: "A panel doesn't show you neat rows. Whoever can take a circuit apart on paper finds the fault with three measurements instead of thirty.",
        terms: [["Combination circuit", "Series and parallel mixed"], ["Equivalent resistance", "One resistor that acts like the whole group"], ["Junction (node)", "A point where three or more wires meet"], ["Voltage divider", "Two resistors in series that split a voltage"]],
        worked: [
          { title: "a parallel pair with a tail", text: "24 V. R1 = 20 Ω in series with two parallel resistors of 60 Ω each.", steps: ["Two equal ones: `60 ÷ 2 = 30 Ω`.", "Total: `20 + 30 = 50 Ω`.", "Current: `24 ÷ 50 = 0.48 A`.", "At R1: `0.48 × 20 = 9.6 V`. At the pair: `14.4 V`.", "Each branch: `14.4 ÷ 60 = 0.24 A`, half of the total."] },
          { title: "a branch with two parts", text: "12 V. Branch 1 has 100 Ω. Branch 2 has 50 Ω and 150 Ω in series.", steps: ["Branch 2 first: `50 + 150 = 200 Ω`.", "Parallel: `(100 × 200) ÷ 300 = 66.7 Ω`.", "Or with currents: `0.12 + 0.06 = 0.18 A`, and `12 ÷ 0.18 = 66.7 Ω`."] }
        ],
        demo: { text: "The circuit from step 1, with ten times the resistance, so that small resistors stay cool. Open S1 to cut off R3, and see what changes at R1 and R2.",
          bench: { circuit: code`
              battery 0,0 0,5 B1 12V left
              resistor 0,0 4,0 R1 400
              wire 4,0 8,0
              resistor 4,0 4,5 R2 1200
              switch 8,0 8,2 S1 closed
              resistor 8,2 8,5 R3 600
              wire 0,5 8,5
            `, reads: [["Total current", (c) => c.amps("R1"), "A"], ["Voltage at R1", (c) => c.volts("R1"), "V"], ["Voltage at R2", (c) => c.volts("R2"), "V"]] },
          notes: ["R2 wasn't touched, and still its voltage rises from 6 V to 9 V.", "If a reading is too high, look for a missing load nearby."] },
        practice: { text: "Redraw, letter the junctions, simplify.", steps: [
          p("10 Ω in series with two parallel resistors of 20 Ω. Total?", "`20 ÷ 2 = 10`, plus 10 is **20 Ω**."), p("At 10 V: what current flows in total, and in each 20 Ω resistor?", "`10 ÷ 20 =` **0.5 A**, and half of it, **0.25 A**, in each."), p("Two parts share one end, but a third wire leaves there. Are they in series?", "**No.** The current can split."),
          p("Two equal resistors in series at 24 V. What is the voltage in the middle, measured to minus?", "**12 V**. That's a voltage divider."), p("One of the two parallel resistors shorts out. What does the other one get?", "**0 V.** The short bridges both ends.") ] },
        exercise: { kind: "numbers", task: ["Take this circuit apart.", circuit`
            battery 0,0 0,4 B1 24V left
            resistor 0,0 4,0 R1 60
            wire 4,0 8,0
            resistor 4,0 4,4 R2 90
            resistor 8,0 8,4 R3 180
            wire 0,4 8,4
          `],
          fields: [n("R2 and R3 together", "Ω", 60, "90 × 180 ÷ 270"), n("Total resistance", "Ω", 120, "Plus R1"), n("Total current", "A", 0.2, "24 ÷ 120"), n("Voltage at R3", "V", 12, "24 minus the voltage of R1"), n("Current through R2, two or three decimals", "A", 0.133, "12 ÷ 90", 0.004)],
          hints: ["Start on the right side, with the parallel pair.", "R1 carries the whole current.", "R2 and R3 have the same voltage."],
          solution: "1. 16,200 ÷ 270 = **60 Ω**\n2. **120 Ω**\n3. **0.2 A**\n4. 24 − 0.2 × 60 = **12 V**\n5. 12 ÷ 90 = **0.133 A**" },
        quiz: [
          q("Where do you start to simplify?", 1, ["At the battery", "The groups far away have to be solved first."], ["With a clear series or parallel pair, usually the one farthest from the source", "Then work toward the source."], ["With the biggest resistor", "Size doesn't matter, connection does."]),
          q("Two parts are connected at both ends with plain wire. They are...", 0, ["in parallel", "Both ends in common."], ["in series", "Then they'd share only one end."], ["shorted", "Only if a wire goes from one end to the other of the same part."]),
          q("In the lesson's circuit, R2 opens. What does the voltage at R3 do?", 2, ["It falls to 0", "R3 still has its path."], ["It stays at 6 V", "The share of R1 changes."], ["It rises", "The remaining resistance is bigger and gets more of the voltage."]),
          q("How do you check your results?", 0, ["Currents at a junction and voltages in a loop have to add up", "Kirchhoff's two rules."], ["All currents have to be equal", "Only in series."], ["The sum of all resistors is the total", "Only in series."])
        ],
        project: { title: "Design a puzzle", lab: "", brief: ["Whoever can invent a problem has understood it. The [Circuit Lab](#/lab/elevator-mechanics/combination-circuits) checks your solution."], steps: ["Draw a circuit with four resistors, two of them in parallel.", "Solve it completely: total, all voltages, all currents.", "Build it in the lab and compare every number.", "Add a fault: delete one resistor. Calculate again, then compare.", "Write the readings down as a puzzle: which resistor is missing? Solve it again next week."] },
        summary: ["Simplify until one resistor is left, then go back.", "Series shares one end alone, parallel shares both ends.", "Check with Kirchhoff.", "A fault changes readings in other places too."],
        resources: [sites.circuits("direct-current/chpt-7/what-is-a-series-parallel-circuit/", "Series-parallel circuits")]
      },
      // ------------------------------------------------------------ 3.5
      {
        id: "electrical-components", stage: "Intermediate", title: "Relays, fuses, transformers and grounding",
        goal: "Explain what each part in a control cabinet does, and what protects people and cables.", minutes: 50,
        words: ["switch", "fuse", "circuit breaker", "transformer", "relay", "contactor", "power supply", "grounding", "overload", "gfci", "normally open", "normally closed", "three phase"],
        objectives: ["Tell normally open and normally closed apart", "Explain relay and contactor", "Tell apart what fuse, breaker, overload relay and ground do", "Calculate a transformer"],
        explain: [
          "A control cabinet looks like chaos. But it holds only about ten kinds of parts, each with one job.",
          "### Switches and contacts",
          "- **Normally open (NO):** no connection at rest. A call button closes when pressed.\n- **Normally closed (NC):** connected at rest. A stop button opens when pressed.",
          "\"Normal\" always means: not pressed, no power. Stop buttons and safety contacts are normally closed. If a wire breaks, the machine stops. That principle is called **fail-safe**.",
          "### Relay and contactor",
          "A **relay** is a switch that is pulled by an electromagnet. A small current through the **coil** moves contacts, and they switch another circuit. So 24 V can control a much stronger circuit, with no wire between the two. A **contactor** is the same thing for motors and big currents.",
          "### Protection",
          "| Part | Protects | How |\n|---|---|---|\n| Fuse | cables | a wire inside melts. Used once |\n| Circuit breaker | cables | switches off, can be reset |\n| Overload relay | the motor | reacts to a current that is a bit too high for a while |\n| GFCI | people | compares the current going out and coming back, reacts to a few milliamps |\n| Grounding | people | connects metal cases to earth, so a fault trips the breaker at once |",
          "A fuse that blows again has a reason. A bigger fuse isn't a repair. It turns the cable into the fuse.",
          "### Transformer and power supply",
          "A **transformer** changes AC voltage with two coils on an iron core. `voltage out ÷ voltage in = turns out ÷ turns in`. It doesn't work with DC. A **power supply** turns AC into smooth DC for the controller, often 24 V.",
          "### Motor and three-phase power",
          "Big motors run on **three-phase** power: three AC voltages, one after another. Together they make a turning magnetic field all by themselves. If one phase is missing, the motor hums, gets hot and hardly turns. Common systems in US buildings are 208 V and 480 V."
        ],
        why: "When an elevator stands still, the way to the fault leads through exactly these parts. Their job tells you what to expect at each one.",
        safety: "You learn here what the parts do. Cabinets stay closed for you until you're trained and somebody qualified stands next to you.",
        terms: [["NO", "Normally open: no connection at rest"], ["NC", "Normally closed: connected at rest"], ["Coil", "The electromagnet of a relay"], ["Contactor", "A strong relay for motors"], ["Fail-safe", "If something breaks, it goes to the safe state"], ["Ground", "The connection of metal parts to earth"]],
        worked: [
          { title: "a control transformer", text: "480 V go in, 24 V should come out. The input coil has 1,000 turns.", steps: ["Ratio: `480 ÷ 24 = 20`.", "Turns out: `1,000 ÷ 20 =` **50**.", "If 2 A are drawn at 24 V, that's 48 W. On the 480 V side, only `48 ÷ 480 = 0.1 A` flows."] },
          { title: "why a ground trips the breaker", text: "A hot wire touches a metal case. The case is grounded with 0.5 Ω, at 120 V.", steps: ["`I = 120 ÷ 0.5 = 240 A`.", "A 20 A breaker trips at once.", "Without the ground, nothing would happen, until a person touches the case."] }
        ],
        demo: { text: "A relay in a ladder diagram. Press Start and let go. Then press Stop.",
          ladder: `title A relay that holds itself
in Start push "Start button, normally open"
in Stop push "Stop button, normally closed"
rung (Start | K1) & !Stop -> K1
rung K1 -> Motor`,
          notes: ["After Start, the relay K1 closes its own contact next to the button and holds itself. This is called a latch or seal-in circuit.", "If the power fails, K1 drops out. The motor doesn't start by itself when the power returns. That's intended."] },
        practice: { text: "What does it do, and why is it there?", steps: [
          p("Is the contact of a refrigerator door that switches on the light NO or NC?", "The door presses the switch and the light is off. Not pressed: light on. So it's **normally closed**."), p("A transformer has 600 turns in and 60 turns out. 120 V go in. What comes out?", "A tenth: **12 V**."), p("Why does a motor need an overload relay when there's already a breaker?", "The breaker protects the cable against very high currents. A motor can already burn at a current that is only a little too high."),
          p("A 15 A fuse blows every day. Somebody puts in 30 A. What happens?", "The cable carries more than it's made for, gets hot and can **start a fire**. The reason is still there."), p("Why is a stop button normally closed?", "So that a broken wire has the same effect as pressing it.") ] },
        exercise: { kind: "circuit",
          task: ["This model of a machine runs on a 9 V battery. The lamp **RUN** stands for the contactor of the motor. Set the four switches so that the machine **runs**, and so that the **stop button and the door contact can still stop it**. One switch is a bridge around both. A bridge like that is forbidden in real life, and here you'll see why."],
          bench: { circuit: code`
              battery 0,2 0,6 B1 9V left
              switch 0,2 3,2 STOP open
              switch 3,2 6,2 DOOR open
              switch 6,2 9,2 START open
              lamp 9,2 9,6 RUN 90 full=0.9
              wire 0,6 9,6
              wire 0,2 0,0 1.5,0
              switch 1.5,0 4.5,0 BRIDGE closed
              wire 4.5,0 6,0 6,2
            `, reads: [["Current through RUN", (c) => c.amps("RUN"), "A"]] },
          goals: [
            ["The machine runs", (c) => c.amps("RUN") > 0.05, "RUN stays dark. Follow the path from the plus side of the battery."],
            ["The stop button works", (c) => Math.abs(c.when({ STOP: "open" }).amps("RUN")) < 0.001, "STOP is open, and the machine keeps running. Which path goes around it?"],
            ["An open door stops the machine", (c) => Math.abs(c.when({ DOOR: "open" }).amps("RUN")) < 0.001, "The door is open, and the machine keeps running. People could be hurt."]
          ],
          hints: ["Stop, door and start are in series. What must they be so that current flows?", "The bridge is a second path, in parallel to STOP and DOOR.", "Close three, open one."],
          solution: { settings: { STOP: "closed", DOOR: "closed", START: "closed", BRIDGE: "open" }, text: "STOP, DOOR and START are closed, BRIDGE is open. As long as the bridge is closed, both safety contacts are worthless, and nobody notices. That's why trained people never leave a jumper in a safety circuit, and why this course doesn't show how to place one." } },
        quiz: [
          q("What is the difference between a fuse and a GFCI?", 0, ["The fuse protects the cable, the GFCI protects people", "It reacts to a few milliamps of leakage."], ["None", "A fuse lets through hundreds of times more than a person survives."], ["The GFCI is only for DC", "It's used on wall power."]),
          q("The coil of a relay gets no voltage. What do its NC contacts do?", 2, ["They're open", "Those are the NO contacts."], ["They change all the time", "Without the coil, nothing moves."], ["They're closed", "Normal means without power."]),
          q("Why doesn't a transformer work with a battery?", 1, ["The voltage is too small", "Small AC voltages work fine."], ["It needs a changing current", "Only a changing magnetic field pushes current in the second coil."], ["The battery has no ground", "That's not needed."]),
          q("One phase of a three-phase motor is missing. What do you notice?", 2, ["It runs faster", "It loses power."], ["Nothing", "It's very easy to hear."], ["It hums, gets hot and hardly turns", "The overload relay should switch it off."])
        ],
        project: { title: "Protection tour", brief: ["Find out what protects people in a home. Everything you need is in this table and in pictures on the internet. The real panel stays closed.", "| Protection | What it notices | Typical value |\n|---|---|---|\n| Breaker | too much current | 15 or 20 A |\n| GFCI outlet | current that leaks away, for example through a person | about 5 mA |\n| Ground pin | gives a fault a safe way, so the breaker trips | - |"], steps: ["Search for a picture of an open breaker panel with labels. Name five things you know from this lesson.", "A hair dryer falls into water. Which of the three protections reacts, and why not the breaker?", "Which kinds of devices have a ground pin, and which don't? Look at pictures and find the rule.", "Draw the path of the current if a hot wire touched the metal case of a washing machine.", "Write three sentences for a family member: why a bigger fuse is a bad idea."] },
        summary: ["NO closes when used, NC opens. Safety uses NC.", "A relay lets a small current switch a big one.", "Fuses and breakers protect cables, overload relays protect motors, GFCI and ground protect people.", "Transformer: voltages behave like the turns."],
        resources: [sites.engineering, sites.circuits("digital/chpt-5/relay-construction/", "Relays")]
      },
      // ------------------------------------------------------------ 3.6
      {
        id: "electrical-drawings", stage: "Advanced", title: "Reading electrical drawings",
        goal: "Read schematics and ladder diagrams, and follow a control circuit on paper.", minutes: 50,
        words: ["schematic", "wiring diagram", "ladder diagram", "symbol", "print reading", "trace", "terminal", "electrical drawing"],
        objectives: ["Name the common symbols", "Tell a schematic from a wiring diagram", "Read a ladder diagram", "Trace a circuit and predict what a contact does"],
        explain: [
          "A drawing answers one question. Which question, depends on its kind.",
          "| Drawing | Shows | You use it to |\n|---|---|---|\n| **Schematic** | how it works, without real positions | understand and find faults |\n| **Ladder diagram** | the control logic as rungs between two lines | follow a sequence |\n| **Wiring diagram** | which wire goes to which terminal | find the place in the cabinet |\n| **Block diagram** | the big parts as boxes | get an overview |",
          "### Symbols in a ladder diagram",
          "- `| |` two lines: a contact that is **normally open**\n- `|/|` with a slash: a contact that is **normally closed**\n- `( )` a circle: a **coil** or a load, such as a relay, a contactor or a lamp",
          "The left line is the power, the right line is the way back. Every rung is read from left to right: is there an unbroken path to the coil?",
          ladder`
            title Three door contacts in series allow the machine to run
            in Door1 toggle on "Door, floor 1"
            in Door2 toggle on "Door, floor 2"
            in Door3 toggle on "Door, floor 3"
            in Run push "Command to run"
            rung Door1 & Door2 & Door3 -> DoorsOK
            rung DoorsOK & Run -> Motor
          `,
          "### Three rules for reading",
          "1. Contacts are drawn **at rest**: no power, not pressed. A normally closed contact may be open while the machine works.\n2. **Same name, same device.** The coil K1 may be on page 2 and its contacts on pages 5 and 9. Numbers at the coil tell you where. This is called a cross-reference.\n3. **Wire numbers** stay the same until the wire passes through a contact or a part.",
          "### Tracing on paper",
          "Take a copy and a marker. Color everything that has power. Stop at each open contact and ask: who closes it? Go to that coil and trace its rung. So you walk backward from \"the motor doesn't run\" to the cause.",
          "Every drawing has a title block with number, date and **revision**. Check first whether it belongs to this machine and is the newest one."
        ],
        why: "The drawing is the map. On the job, the mechanic with the schematic is standing in front of the fault while the other one is still pulling wires.",
        terms: [["Schematic", "A drawing of how the circuit works"], ["Rung", "One line of a ladder diagram"], ["Rail", "The vertical power lines on the left and right"], ["Terminal", "A numbered place where a wire is connected"], ["Cross-reference", "Tells where else a device appears"], ["Revision", "The version of a drawing"]],
        worked: [
          { title: "why doesn't the motor run?", text: "Look at the ladder above. Run is pressed. Motor stays off.", steps: ["Motor needs `DoorsOK` and `Run`. Run is there.", "So DoorsOK is missing. Go to its rung.", "It needs three doors. One of them is open.", "Only three contacts are left to check, and you haven't touched a tool yet."] },
          { title: "a normally closed contact", text: "A rung reads: `Start` normally open, then `K2` normally closed, then the coil `K1`.", steps: ["K1 can switch on only while K2 is off.", "In K2's rung there's a contact of K1, also normally closed.", "So both can never be on together. Up and Down of a motor are locked against each other this way. It's called an **interlock**."] }
        ],
        demo: { text: "Up and down with an interlock. Try to switch on both.",
          ladder: `title Up and down lock each other
in UpBtn push "Up button"
in DownBtn push "Down button"
in Stop push "Stop button, normally closed"
rung (UpBtn | Up) & !Stop & !Down -> Up
rung (DownBtn | Down) & !Stop & !Up -> Down`,
          notes: ["While Up is on, its normally closed contact in the second rung is open. The Down button does nothing.", "Contactors for two directions also have a mechanical lock. One protection alone isn't enough here."] },
        practice: { text: "Read, don't guess.", steps: [
          p("A symbol shows two lines with a slash. What is it?", "A **normally closed** contact."), p("You want to know which terminal the brown wire goes to. Which drawing do you take?", "The **wiring diagram**."), p("Coil K7 has the numbers 12 and 31 next to it. What do they mean?", "Contacts of K7 are found in lines **12 and 31**."),
          p("Wire 15 enters a closed contact. Is it still wire 15 behind it?", "**No.** Behind a contact, a new number begins."), p("The drawing says revision B, the cabinet has a note with revision D. What do you do?", "Get the **right drawing** before you go on.") ] },
        exercise: { kind: "circuit",
          task: ["A schematic for a small call circuit on a battery. The lamp **K1** stands for a relay coil. Read it, then set the switches so that K1 is **on**.", "Afterwards both of these must be true: K1 goes off when **any** door contact opens. K1 stays on when only **one** of the two calls ends."],
          bench: { circuit: code`
              battery 0,1 0,7 B1 9V left
              switch 0,1 3,1 DOOR1 open
              switch 3,1 6,1 DOOR2 closed
              wire 6,1 6,0
              wire 6,1 6,3
              switch 6,0 10,0 CAR closed
              switch 6,3 10,3 HALL open
              wire 10,0 10,3
              wire 10,1.5 12,1.5
              lamp 12,1.5 12,7 K1 90 full=0.9
              wire 0,7 12,7
            `, reads: [["Current through K1", (c) => c.amps("K1"), "A"]] },
          goals: [
            ["K1 is on", (c) => c.amps("K1") > 0.05, "There's a gap between the battery and K1. Trace it with your finger."],
            ["Every door can switch K1 off", (c) => ["DOOR1", "DOOR2"].every((one) => Math.abs(c.when({ [one]: "open" }).amps("K1")) < 0.001), "One of the doors has no effect."],
            ["One call alone is enough", (c) => ["CAR", "HALL"].every((one) => c.when({ [one]: "open" }).amps("K1") > 0.05), "If one call ends, K1 goes off. The other branch has to be closed too."]
          ],
          hints: ["Doors in series, calls in parallel.", "The third goal needs both calls."],
          solution: { settings: { DOOR1: "closed", DOOR2: "closed", CAR: "closed", HALL: "closed" }, text: "All four are closed. The doors are in series: each can stop K1. The calls are in parallel: each alone keeps K1 on." } },
        quiz: [
          q("In which state are contacts drawn?", 1, ["In operation", "Then the drawing would change all the time."], ["At rest, without power", "That's the agreement."], ["As the electrician found them", "Drawings are the same for everybody."]),
          q("Look at the rung. When is Lamp on?", 2, ["When A and B are pressed", "B has a slash."], ["When B is pressed", "Then the contact opens."], ["When A is pressed and B isn't", "A closes, and B stays closed."], ladder`
            in A push
            in B push
            rung A & !B -> Lamp
          `),
          q("Two contacts and a coil have the name K3. How many devices are that?", 0, ["One", "The coil moves both contacts."], ["Two", "Same name, same device."], ["Three", "Same name, same device."]),
          q("What do you check first on a drawing?", 0, ["Whether it belongs to this machine, and its revision", "A wrong map leads you into the wrong street."], ["The number of pages", "It helps, but it isn't the first thing."], ["Who drew it", "That matters only for questions."])
        ],
        project: { title: "Draw and explain a control circuit", brief: ["Make your own set of drawings for a small machine: a garage door that opens and closes, with a stop button and two end switches."], steps: ["Write in sentences what the machine must do, and what it must never do.", "Draw a ladder diagram with Start-Open, Start-Close, Stop, two end switches and an interlock.", "Give every device a name and every wire a number.", "Trace it with a marker for three situations: at rest, opening, end switch reached.", "Let one wire break. Does it stop safely? If not, improve it.", "Put a title block on it: name, date, revision A."] },
        summary: ["Schematic: how it works. Wiring diagram: where the wire goes.", "Contacts are drawn at rest.", "Same name, same device.", "Trace backward from the load to the cause, and check the revision first."],
        resources: [sites.circuits("digital/chpt-6/ladder-diagrams/", "Ladder diagrams")]
      }
    ]
  });
})();
