// level-8.js = Elevator Mechanics, level 8: troubleshooting (modules 31 to 33 of the curriculum).
// All faults here are simulated. Students learn to think and to report. They never learn to repair live equipment
// or to defeat a safety device. Keep it that way.
(() => {
  const { q, n, p } = MB.write;
  const { code, lessonTrade: trade } = MB;

  MB.addLevel("elevator-mechanics", {
    title: "Troubleshooting",
    text: "A method for problems you've never seen before. All cases are simulated, and part of every solution is to know when to stop and call somebody.",
    skills: ["Telling symptoms from causes", "Recognizing typical faults", "Solving problems with several steps", "Knowing when to stop"],
    project: "technical-problem-solving",
    lessons: [
      // ------------------------------------------------------------ 8.1
      {
        id: "diagnostic-thinking", stage: "Intermediate", title: "Diagnostic thinking",
        goal: "Find the cause of a problem with a fixed method instead of guessing.", minutes: 45,
        words: ["diagnosis", "troubleshooting", "symptom", "cause", "evidence", "root cause", "five whys", "hypothesis"],
        objectives: ["Describe a problem exactly", "Tell symptom, cause and root cause apart", "Test explanations with evidence", "Avoid the usual thinking traps"],
        explain: [
          "Two mechanics stand in front of the same elevator. One changes parts until it runs. The other asks three questions, measures twice, and knows. The difference isn't talent. It's a method.",
          "1. **Describe.** What exactly happens? Since when? Always or sometimes? What still works?\n2. **Collect.** Look, listen, read the fault log, ask people.\n3. **Explain.** Write down at least three possible causes.\n4. **Test.** Which measurement decides between them? Begin with the quickest and safest.\n5. **Conclude.** What fits all observations?\n6. **Repair and prove.** Is the fault gone? Can you bring it back?\n7. **Ask why.** What keeps it from happening again?",
          "### Symptom, cause, root cause",
          "The door doesn't close: that's the **symptom**. A stone in the sill: that's the **cause**. The construction site next door, where nobody cleans: that's the **root cause**. If you only take the stone out, you'll be back on Thursday.",
          "A simple tool is **five whys**: ask \"why?\" until you reach something that can be changed.",
          trade`
            size 500 130
            box 6 40 110 50 "Symptom / fuse blows" soft
            box 134 40 110 50 "Why? / too much load" soft
            box 262 40 110 50 "Why? / bearing dry" soft
            box 390 40 104 50 "Why? / not in the plan" soft
            arrow 116,65 132,65
            arrow 244,65 260,65
            arrow 372,65 388,65
            title Whoever stops at the first box puts in a bigger fuse
          `,
          "### Evidence",
          "A good explanation makes a prediction. \"If the light curtain is dirty, the door closes normally as soon as it's clean.\" That can be tested. If the prediction doesn't come true, the explanation was wrong, even if it was yours.",
          "### Thinking traps",
          "- **\"It was that last time too.\"** Maybe. Check it anyway.\n- **\"After, so because of.\"** It broke after the painter was there. That's a hint, not a proof.\n- **Seeing only what fits.** Look for the fact that speaks against your idea.\n- **Changing two things at once.** Then you'll never know which one helped."
        ],
        why: "You can't learn all faults by heart. New machines bring new ones. The method always works, also on a car, a computer or a leaking roof.",
        terms: [["Symptom", "What you notice"], ["Cause", "What leads to it directly"], ["Root cause", "The deepest reason that can be changed"], ["Hypothesis", "An explanation that still has to be tested"], ["Evidence", "Facts that speak for or against it"], ["Intermittent", "Comes and goes"]],
        worked: [
          { title: "only when it rains", text: "An outdoor lift stops now and then. The log shows \"door contact, floor 1\". On dry days it never happens.", steps: ["Describe: sometimes, floor 1, only in the rain.", "Explanations: water in the contact, a door that swells, wind pushing at the door.", "What decides? Rain without wind: it still happens. So not the wind.", "Prediction: there are traces of water at the contact. The mechanic looks: rust. **Water** it is.", "Root cause: a missing seal above the door."] },
          { title: "what still works?", text: "All car buttons work, only 7 doesn't. Hall calls on 7 work.", steps: ["Hall calls on 7 work, so the car **can** go there.", "The other car buttons work, so panel and cable are basically fine.", "What's left is small: **button 7 or its wire**.", "Two questions, no tool."] }
        ],
        demo: { before: { title: "Guessing", text: ["Lamp dark. New lamp. Still dark. New switch. Still dark. New power supply. Works!", "Cost: three parts, two hours. And nobody knows whether the power supply was really broken, or just had a loose plug."] }, after: { title: "Method", text: ["Lamp dark. Do the others shine? Yes. Voltage at the lamp? No. Before the switch? Yes. So the switch or its plug.", "The plug was loose. Cost: nothing, six minutes."] },
          notes: ["\"What still works?\" cuts the search in half.", "Only one change at a time."] },
        practice: { text: "Think before you open.", steps: [
          p("\"The elevator is broken.\" Which three questions do you ask?", "For example: What does it do or not do **exactly**? Since when, and is it always? Which floors or functions **still work**?"), p("The door reopens. Symptom or cause?", "A **symptom**."), p("Two faults appear on the same day. What do you check first?", "Whether they have something **in common**: supply, cable, controller, the same event."),
          p("Your explanation fits 4 of 5 observations. Good enough?", "**No.** The fifth says that something is missing."), p("After cleaning, the fault is gone. Is it proven?", "Better: test **many cycles** and come back later. Faults that come and go like to hide.") ] },
        exercise: { kind: "written", minWords: 110,
          task: ["**Case:** An office building with 8 floors. Since Monday, car 1 has stopped several times with its doors closed, always between 8 and 9 a.m. After a few minutes it runs again. Car 2 is fine. On the weekend, new carpet was laid in the lobby. In the fault log you find \"overload\" three times.", "Write your diagnosis: a description, at least **three** possible causes, and for each one a test that decides. Say what you would do first, and what isn't your job as an apprentice."],
          checklist: ["I describe when, where and what still works.", "I name at least three possible causes.", "Each cause has a test with a prediction.", "I say which test comes first, and why.", "I say where I stop and call the mechanic."],
          hints: ["What's special between 8 and 9?", "\"Overload\" can mean: really too heavy, or measured wrong, or a motor that's overloaded.", "The carpet came right before the fault. How could you find out whether that matters?"],
          sample: ["**Description:** car 1 stops with closed doors, only in the morning rush, since Monday. Car 2 works. The log says \"overload\" three times. It isn't clear yet whether that means the load in the car or the motor.", "**Cause 1: too many people.** Test: count people when it stops. Prediction: it happens only with a full car.", "**Cause 2: the load sensor measures wrong.** Test: compare the display with a few people whose weight we know. Prediction: it shows too much, also at other times.", "**Cause 3: the new carpet rubs at the lobby door**, so the motor of the door works harder. Test: look at the gap and watch ten cycles in the lobby. Prediction: it happens only after a stop in the lobby.", "**First:** I look up in the manual what \"overload\" means for this controller. That's safe, free and rules out one or two causes. Then I watch the lobby between 8 and 9.", "**Not my job:** opening the controller, changing the load setting, or measuring in the cabinet. For that I call the mechanic, and give them my notes with times."] },
        quiz: [
          q("Fuse blown, replaced, blown again. What's the next step?", 1, ["A bigger fuse", "Then the cable burns."], ["Find out why the current is too high", "The fuse is only the symptom."], ["Try a third one", "The cause is still there."]),
          q("What makes an explanation good?", 0, ["It makes a prediction that can be tested", "And it can turn out wrong."], ["An experienced person said it", "They can be wrong too."], ["It's simple", "Nice, but no proof."]),
          q("You changed the contact and cleaned the sensor at the same time. It works. What do you know?", 2, ["The contact was broken", "Or the sensor was dirty."], ["The sensor was dirty", "Or the contact was broken."], ["Only that one of them helped", "One change at a time."]),
          q("What is the root cause here: a leak in the roof, a wet contact, an elevator that stops?", 0, ["The leak in the roof", "It's the deepest reason that can be changed."], ["The wet contact", "It's the direct cause."], ["The elevator that stops", "That's the symptom."])
        ],
        project: { title: "A week as a detective", brief: ["Use the method on a harmless problem from your everyday life, for example slow internet, an app that crashes, or a printer that doesn't answer."], steps: ["Describe it exactly, with numbers.", "Write down three explanations.", "Write a test with a prediction for each.", "Do them one at a time and note the results.", "Ask \"why?\" until you've found something you can change.", "Write one page: problem, method, cause, solution."], safety: "Only software, settings and cables you may touch. Nothing gets opened. Wall power, gas, height, vehicles and machines are off limits. If it leads there, the solution is: call a professional." },
        summary: ["Describe, collect, explain, test, conclude, prove, ask why.", "\"What still works?\" halves the search.", "A good explanation makes a prediction.", "One change at a time."],
        resources: []
      },
      // ------------------------------------------------------------ 8.2
      {
        id: "fault-recognition", stage: "Advanced", title: "Recognizing typical faults",
        goal: "Recognize common fault patterns of motors, sensors, circuits, doors, controls and mechanical parts in simulated examples.", minutes: 50,
        words: ["fault", "motor fault", "sensor fault", "wear", "vibration", "noise", "phase loss", "overheating", "fault code", "intermittent"],
        objectives: ["Match patterns to their likely causes", "Use sound, heat, smell and time as evidence", "Read a simple fault log", "Decide what's urgent"],
        explain: [
          "Faults leave traces. With experience you recognize them. Here is a collection to begin with. Each line says \"likely\", never \"certain\".",
          "| You notice | Likely | Why |\n|---|---|---|\n| Motor hums, doesn't turn, gets hot | a phase is missing, or it's blocked | no turning field, very high current |\n| Motor draws more current every month | bearing, friction, misalignment | it has to work harder |\n| High whining that rises with speed | bearing or gear | many small hits per turn |\n| A knock once per turn | one damaged spot | the same place comes around |\n| Reading stands still at 0 mA | broken wire or no supply | 4 mA would be zero |\n| Reading jumps | loose contact, interference | moves with vibration |\n| Contact gets warm | resistance in the contact | P = I² × R |\n| Works cold, fails warm | a crack or a loose joint | parts expand with heat |\n| Relay clicks, nothing happens | burned contact | the coil is fine |\n| No click | no voltage at the coil, or coil open | go back one step |\n| Door reopens | light curtain, sill, force | see [Doors, signals and communication](#/lesson/elevator-mechanics/doors-signals) |\n| Car stops not level | position signal, brake, or rope stretch | |",
          "### Use your senses, safely",
          "**Listen:** what changes with speed, what with load? **Smell:** burned varnish, hot rubber. **Look:** dust that turned brown, shiny spots, oil where there should be none. **Heat** is measured with a thermometer from a distance, never with the hand.",
          "### Reading a fault log",
          "Controllers write down faults with a time and a code. Look for patterns: always the same floor? Same time? What was **first**? One fault often causes ten others. The first line counts most.",
          "```text\n08:41:02  F12  door lock open, floor 3\n08:41:02  F01  safety chain open\n08:41:03  F20  emergency stop\n08:41:09  F33  car not at floor\n```",
          "Four faults, one cause: the lock at floor 3. Everything below follows from it.",
          "### How urgent?",
          "**At once out of service:** everything that concerns brake, ropes, doors, safety chain, smoke or smell of burning. **Soon:** noise, warmth, wear that grows. **With the next maintenance:** a dark display lamp. If you're not sure, choose the safer one, and ask."
        ],
        why: "Apprentices often notice things first, because they listen with fresh ears. A sentence like \"it has knocked once per turn since yesterday\" is worth gold to a mechanic.",
        safety: "Recognizing isn't repairing. You report what you notice. Covers stay on, moving parts stay untouched, and nothing gets \"tried out quickly\".",
        terms: [["Fault code", "A short code of the controller for a certain fault"], ["Phase loss", "One of three phases is missing"], ["Wear", "Slow loss of material through use"], ["Vibration", "Fast shaking, often a sign of imbalance or wear"], ["Trend", "How a value changes over weeks"]],
        worked: [
          { title: "a trend", text: "Current of the same motor at the same load: January 18.0 A, March 18.9 A, May 20.4 A, July 23.0 A. The plate says 24 A.", steps: ["All values are allowed. But the steps grow: 0.9, 1.5, 2.6 A.", "Something is getting worse, faster and faster. Likely: bearing or alignment.", "Report it now. In September it would be over 24 A, and in the middle of the night."] },
          { title: "find the damaged gear", text: "A knock comes 5 times per second. The motor turns at 1,500 rpm, the gearbox has 5:1.", steps: ["Motor: `1,500 ÷ 60 = 25` turns per second.", "Output: `25 ÷ 5 = 5` turns per second.", "The knock fits the **output shaft**. The damage is there, not at the motor."] }
        ],
        demo: { text: "A simulated motor with a growing bearing fault. Move the weeks.",
          explorer: { sliders: [{ id: "week", label: "Week", min: 0, max: 30, step: 1, value: 4, show: (v) => `week ${v}` }],
            chart: ({ week }) => ({ x: { label: "Week", max: 30 }, y: { label: "Motor current", unit: "A", max: 30 }, lines: [{ name: "Measured current", points: Array.from({ length: 31 }, (_, i) => [i, 18 + 0.2 * Math.exp(i / 8.2)]) }], marks: [{ y: 24, name: "Limit on the plate: 24 A", atStart: true }, { x: week, name: `week ${week}` }] }),
            reads: ({ week }) => { const a = 18 + 0.2 * Math.exp(week / 8.2); return [["Current", `${a.toFixed(1)} A`], ["More than at the start", `${((a / 18.2 - 1) * 100).toFixed(0)}%`]]; },
            say: ({ week }) => (week < 12 ? "One measurement alone looks normal. Only the comparison shows something." : week < 27 ? "The trend is clear, and the motor still runs. **This is the time to act.**" : "Over the limit. The overload relay trips, and people are standing in front of a dead elevator.") },
          notes: ["That's why values are written down in every maintenance.", "One number is a snapshot. Two numbers are a direction."] },
        practice: { text: "What's likely? What would you want to know next?", steps: [
          p("The relay clicks, but the pump doesn't start.", "The coil is fine. Likely a burned **contact**, or the fault is behind it. Next: is there voltage behind the contact?"), p("A pressure sensor shows exactly 0.0 mA.", "**Wire or supply**, not \"no pressure\"."), p("A squeal comes once per floor, always at the same place in the hoistway.", "Something at that **place**: a rail joint, a bracket, a rubbing cable."),
          p("In the log, 14 faults appear within two seconds. Which one do you look at?", "The **first**."), p("You smell burning at a control cabinet.", "**Out of service at once**, warn people, call the mechanic. Don't open it.") ] },
        exercise: { kind: "circuit",
          task: ["**Four simulated reports.** Choose the most likely cause for each one, and the right urgency for the last. The small circuit only shows how a relay works: coil on the left, contact on the right."],
          bench: { circuit: code`
              battery 0,0 0,4 B1 9V left
              switch 0,0 3,0 CTRL closed
              lamp 3,0 3,4 COIL 300 full=0.3
              wire 0,4 3,4
              arrow 5,2 7,2 "magnet" dashed
              battery 9,0 9,4 B2 9V left
              switch 9,0 12,0 CONTACT open
              lamp 12,0 12,4 LOAD 90 full=0.9 left
              wire 9,4 12,4
            `, quiet: true,
            controls: [
              { pick: "motor", label: "1. A three-phase motor hums loudly, doesn't start, and the housing gets hot.", options: [["", "Choose one"], ["phase", "One phase is missing"], ["level", "The floor sensor is dirty"], ["fast", "The frequency is too high"]] },
              { pick: "relay", label: "2. You hear the relay click. The load stays off. There's voltage before the contact, none behind it.", options: [["", "Choose one"], ["coil", "The coil is broken"], ["contact", "The contact is burned"], ["load", "The load is broken"]] },
              { pick: "sensor", label: "3. A 4–20 mA load sensor jumps between 9 and 0 mA whenever the car starts.", options: [["", "Choose one"], ["people", "People are jumping"], ["wire", "A loose plug or a broken wire"], ["zero", "The car is empty"]] },
              { pick: "urgent", label: "4. The brake makes a new grinding noise. The elevator still runs normally.", options: [["", "Choose one"], ["next", "Note it for the next maintenance"], ["now", "Take it out of service and call the mechanic now"], ["watch", "Watch it for a week"]] }
            ] },
          goals: [
            ["Report 1", (c) => c.pick("motor") === "phase" || "Think of the turning field of three phases. What happens if one is gone?"],
            ["Report 2", (c) => c.pick("relay") === "contact" || (c.pick("relay") === "coil" ? "It clicks. So the coil works." : c.pick("relay") === "load" ? "No voltage gets to the load at all. So it can't be blamed." : "Where does the voltage get lost?")],
            ["Report 3", (c) => c.pick("sensor") === "wire" || (c.pick("sensor") === "zero" ? "An empty car would be 4 mA, not 0." : "0 mA means a fault. What moves when the car starts?")],
            ["Report 4", (c) => c.pick("urgent") === "now" || "It's the brake. Brakes, ropes, doors and the safety chain never wait."]
          ],
          hints: ["Read the table of the lesson once more.", "For report 2, follow the voltage.", "For report 4: what happens if you're wrong?"],
          solution: { settings: { motor: "phase", relay: "contact", sensor: "wire", urgent: "now" }, text: "1: without one phase there's no proper turning field. 2: the coil clicks, and the voltage ends at the contact. 3: 0 mA is a fault, and it comes with the shaking at the start. 4: everything at the brake is urgent." } },
        quiz: [
          q("A noise gets higher and faster when the motor speeds up. Where does it probably come from?", 0, ["From a turning part", "Its rhythm follows the speed."], ["From the light", "That doesn't change with speed."], ["From the building", "Then it would stay the same."]),
          q("The log shows: 1. low supply voltage, 2. drive fault, 3. door fault, 4. communication fault. Where do you begin?", 1, ["At the door", "It's number three."], ["At the supply voltage", "It came first and can explain the rest."], ["At the newest line", "That's the end of the chain."]),
          q("A device fails after 40 minutes and works again after a break. What fits?", 2, ["A blown fuse", "It wouldn't heal."], ["A wrong program", "It would fail right away or by chance."], ["Something opens with heat", "A crack or a loose joint."]),
          q("How do you find out how warm a motor is?", 2, ["Touch it shortly", "Burns, and moving parts."], ["Pour water on it", "Never."], ["Read a sensor, or measure from a distance", "And write the value down."])
        ],
        project: { title: "Your fault encyclopedia", brief: ["Start a collection that you'll use for your whole working life."], steps: ["Make a table: noticed, likely, why, how to test, how urgent.", "Transfer ten lines from this lesson in your own words.", "Add five from your everyday life: car, bike, computer, washing machine.", "Ask a person with a trade for their best fault story, and add it.", "Mark in red what must never wait."] },
        summary: ["Patterns give you the first idea, measurements decide.", "0 mA is a fault. A click without effect points to the contact.", "In the log, the first fault counts.", "Brake, ropes, doors, safety chain, smoke: out of service at once."],
        resources: [["The Engineering Mindset", "https://theengineeringmindset.com/", "how motors, relays and circuits look from the inside"]]
      },
      // ------------------------------------------------------------ 8.3
      {
        id: "technical-problem-solving", stage: "Advanced", title: "Solving technical problems with several steps",
        goal: "Combine drawings, measurements and calculations, notice contradictions, and hand over a problem at the right moment.", minutes: 55,
        words: ["problem solving", "technical reasoning", "inconsistency", "handover", "escalate", "documentation", "case study"],
        objectives: ["Break a big problem into small questions", "Find contradictions in data", "Combine mechanics, electricity and reading", "Know the limits of your role and hand over well"],
        explain: [
          "Up to now, each lesson had its own subject. Real problems don't care about subjects. This lesson puts them together.",
          "### A frame for everything",
          "| Step | Question |\n|---|---|\n| **Given** | Which facts and numbers do I have? From where? |\n| **Wanted** | What exactly do I need to know? |\n| **Sketch** | How does it look? What acts on what? |\n| **Way** | Which small questions lead there? |\n| **Calculate** | One line per step, with units |\n| **Check** | Estimate, second way, does it fit reality? |",
          "### Contradictions are gifts",
          "If two facts don't fit together, one of them is wrong, or you're missing a third. That's exactly where the solution is hiding. Examples: the display says \"closed\", you see a gap. The motor pulls 30 A, but the load is empty. The drawing says 480 V, the plate 208 V.",
          "Don't push such things aside. Write them down with a question mark.",
          "### When to stop",
          "Good technicians know their limits. **Stop and refer to a qualified person** when:",
          "- the next step needs a cover, a cabinet, a hoistway or height\n- a safety device is involved\n- you'd have to measure on anything above low voltage\n- you've lost the thread, or you're tired, or somebody is rushing you\n- the instructions don't fit what you see",
          "### A good handover",
          "It takes one minute and has five parts: **where** (building, car), **what** (symptom, since when), **what I know** (measured, seen), **what I don't know**, **what state it's in now** (out of service, signs up, nobody trapped)."
        ],
        why: "In a job interview you'll hear: \"Tell us about a problem you solved.\" After this lesson you have a structure for the answer. And you have the best sentence for safety: \"At that point I stopped and got help.\"",
        terms: [["Contradiction", "Two facts that can't both be true"], ["Assumption", "Something you take as true without having checked"], ["Handover", "Passing on a problem with all information"], ["Escalate", "Bring in somebody with more knowledge or authority"]],
        worked: [
          { title: "can this be true?", text: "A report says: \"Hydraulic elevator, plunger with 6 in diameter, car with load 5,000 lb, pressure at the gauge 60 psi.\"", steps: ["Area: `3.14 × 3 × 3 = 28.3 sq in`.", "Expected pressure: `5,000 ÷ 28.3 = 177 psi`.", "The gauge shows only a third. **Contradiction.**", "Possible: the gauge is broken, the car was standing on something, the load is wrong, or a number was copied wrong.", "So the next step isn't a repair. It's a question."] },
          { title: "too slow", text: "Car speed should be 350 ft/min and is 292. The drive shows 60 Hz, the motor 1,750 rpm. Sheave 24 in, gearbox 37.5:1, roped 1:1.", steps: ["Sheave: `1,750 ÷ 37.5 = 46.7 rpm`.", "Rope: `46.7 × 6.28 ft = 293 ft/min`.", "So the machine does exactly what its parts allow. Nothing slips.", "For 350, the ratio would have to be about 31:1. **Is it the gearbox from the drawing?** That's a question for the mechanic."] }
        ],
        demo: { before: { title: "A handover that costs an hour", text: ["\"The elevator's down again, can you come?\""] }, after: { title: "A handover in one minute", text: ["\"City Hall, car 2. Stopped at floor 4 since 9:15, doors closed, nobody inside, I talked through the door and checked with the front desk.", "The log says 'safety chain open', first line 'governor switch'.", "I don't know why. I haven't opened or reset anything.", "It's switched to out of service, and signs are up on all floors.\""] },
          notes: ["The mechanic already knows what to bring.", "\"I haven't reset anything\" is one of the most valuable sentences."] },
        practice: { text: "Find the contradiction or the limit.", steps: [
          p("\"Circuit 24 V, coil 480 Ω, measured current 0.5 A.\"", "It should be 0.05 A. Ten times too much: a slip of the point, a partly shorted coil, or a **second load** in parallel."), p("\"The car weighs 3,000 lb, the counterweight 2,400 lb.\"", "Usually the counterweight is **heavier** than the empty car. Check it."), p("\"The gear has 20 teeth, drives one with 60, and the second turns faster.\"", "Impossible. It turns **three times slower**."),
          p("You're sure that a sensor in the hoistway is dirty. You could reach it from the floor if somebody held the door.", "**Stop.** Hoistway. That's for the mechanic, with the right procedure."), p("The building manager is rushing you. What do you say?", "Something like: \"I understand. It stays off until the mechanic has looked at it. I'll tell you as soon as I know when that is.\"") ] },
        exercise: { kind: "numbers",
          task: ["**Case:** A freight elevator with a gearbox takes too much current. Your data:", "- Car 4,200 lb, rated load 4,000 lb, counterweight 6,000 lb, roped 1:1\n- Car speed 150 ft/min, sheave with a circumference of 7.5 ft\n- Gearbox 87.5:1, motor on 3-phase power\n- Load in the car at the measurement: 4,000 lb, going up", "Work through the questions. Use 33,000 ft·lb per minute for 1 hp and 746 W for 1 hp."],
          fields: [
            n("Which weight difference does the machine lift?", "lb", 2200, "Car + load − counterweight"),
            n("Mechanical power for that, in hp", "hp", 10, "Force × speed ÷ 33,000"),
            n("Motor speed", "rpm", 1750, "Sheave: 150 ÷ 7.5 = 20 rpm, then × 87.5"),
            n("The gearbox should have 80% efficiency. Which power does the motor have to give?", "hp", 12.5, "10 ÷ 0.8"),
            n("Measured at the motor: 16 hp. Which efficiency does the gearbox have now?", "%", 62.5, "10 ÷ 16"),
            n("How many watts turn into heat in the gearbox now?", "W", 4476, "(16 − 10) × 746", 2)],
          hints: ["8,200 lb on one side, 6,000 lb on the other.", "2,200 × 150 = 330,000", "What goes in and doesn't come out becomes heat."],
          solution: "1. 8,200 − 6,000 = **2,200 lb**\n2. 330,000 ÷ 33,000 = **10 hp**\n3. 20 × 87.5 = **1,750 rpm**\n4. 10 ÷ 0.8 = **12.5 hp**\n5. 10 ÷ 16 = **62.5%**\n6. 6 × 746 = **4,476 W**\n\n**Conclusion:** the motor speed and the load fit. The gearbox loses far too much. Likely: oil, bearings or wear. Next step: report it to the mechanic with these numbers. Not opening it." },
        quiz: [
          q("Two measurements contradict each other. What do you do?", 1, ["Take the one that fits your idea", "That's how faults stay hidden."], ["Find out which one is wrong, or what's missing", "The contradiction is the clue."], ["Take the average", "Then you surely have a wrong value."]),
          q("When do you stop, even if you think you know the solution?", 0, ["When a safety device or the hoistway is involved", "And you aren't trained for it."], ["When it takes longer than 10 minutes", "Time isn't the measure."], ["When nobody is watching", "That's when it counts most."]),
          q("What belongs in a handover?", 2, ["Who is to blame", "That helps nobody now."], ["Only the fault code", "The mechanic needs more."], ["Where, what, what I know, what I don't know, state now", "One minute, five parts."]),
          q("A result is 40 times bigger than your estimate. Most likely...", 1, ["the estimate is bad, so ignore it", "It's rarely off by 40."], ["there's a mistake with units or the point", "Check them first."], ["the machine is special", "Check your calculation first."])
        ],
        project: { title: "The big case", brief: ["Solve a complete case from the first call to the final report. All data are simulated."], steps: ["Read the call: \"Museum, hydraulic elevator, 2 floors. Since last week it goes up more and more slowly. Down is normal. In the morning it stands 1 inch below the floor.\"", "More data: car 4,000 lb, plunger area 50 sq in, pressure while going up 85 psi (last year 82), oil level 3 in below last year's mark, oil 95 °F, no oil on the pit floor from what the mechanic says.", "Write down given and wanted. Calculate the expected pressure.", "What does it tell you that the car sinks overnight and the oil level drops? List three explanations with a test for each.", "Mark every test that only a qualified person may do.", "Decide how urgent it is, and why. Think of the environment too.", "Write the handover (one minute) and the report (one page).", "Compare: did you think of a leak in the part of the cylinder that nobody can see?"] },
        summary: ["Given, wanted, sketch, way, calculate, check.", "Contradictions show you where to look.", "Stop at safety devices, cabinets, the hoistway, and whenever you've lost the thread.", "A handover has five parts and takes a minute."],
        resources: []
      }
    ]
  });
})();
