// level-5.js = Elevator Mechanics, level 5: automation (modules 20 to 23 of the curriculum).
// The ladder programs run in js/components/ladder-logic.js.
(() => {
  const { q, n, p, sites } = MB.write;
  const { code, lessonLadder: ladder, lessonTrade: trade } = MB;

  MB.addLevel("elevator-mechanics", {
    title: "Automation and PLCs",
    text: "How a machine makes decisions. You write real ladder logic, with timers, counters and interlocks, and a small door controller in Python.",
    skills: ["Open and closed control loops", "Ladder logic with timers and counters", "Interlocks and states", "First steps in programming"],
    project: "control-logic",
    lessons: [
      // ------------------------------------------------------------ 5.1
      {
        id: "automation", stage: "Beginner", title: "Industrial automation",
        goal: "Break any automatic machine into inputs, control and outputs, and tell open from closed loops.", minutes: 35,
        words: ["automation", "control system", "open loop", "closed loop", "feedback", "actuator", "setpoint", "process", "hmi"],
        objectives: ["Describe a machine as a control system", "Tell open loop from closed loop", "Name sensors, controllers and actuators", "Explain how a controller corrects an error"],
        explain: [
          "Automation means that a machine does a job without a person pressing something at every step. A dishwasher, a traffic light, a bottling line and an elevator are all built the same way.",
          trade`
            size 460 150
            box 4 40 122 56 "Inputs / sensors, buttons" soft
            box 175 40 110 56 "Controller / decides" soft
            box 340 40 110 56 "Outputs / motors, lamps" soft
            arrow 126,68 172,68
            arrow 285,68 337,68
            line 395,96 395,130 65,130
            arrow 65,130 65,98
            text 230 122 "feedback" small
          `,
          "- **Sensors** report what is.\n- The **controller** compares with what should be.\n- **Actuators** do something: motors, valves, brakes, lamps.",
          "### Open loop, closed loop",
          "In an **open loop**, the controller gives orders and never looks. A toaster runs on time, whether the bread is thin or thick. In a **closed loop**, it measures the result and corrects. An oven with a thermostat holds the temperature, even if you open the door.",
          "Three words belong to it: the **setpoint** (what you want), the **actual value** (what's measured) and the **error** (the difference). The controller turns the error into an order.",
          "How strongly should it react? Too weak, and it takes forever. Too strong, and it overshoots and swings back and forth. Good controllers also look at how long the error has been there, and how fast it changes. This is called **PID control**.",
          "### An elevator",
          "The setpoint is a speed curve: start gently, run, slow down, stop level. The encoder reports the actual speed. The drive corrects a hundred times per second or more. So you feel nothing, whether two or twelve people are on board.",
          "### People and machines",
          "People talk to the controller through an **HMI** (human-machine interface): buttons, displays, alarms. A good machine says clearly what it's doing and what it needs."
        ],
        why: "When a machine stands still, one of three things failed: it didn't notice, it didn't decide, or it couldn't act. That one question cuts the search into thirds.",
        terms: [["Actuator", "A part that acts: motor, valve, brake"], ["Setpoint", "The value that's wanted"], ["Error", "Setpoint minus actual value"], ["Open loop", "Control without checking the result"], ["Closed loop", "Control with feedback"], ["HMI", "Where people and machine talk to each other"]],
        worked: [
          { title: "a proportional controller", text: "Setpoint 400 ft/min, measured 380. The controller adds 0.5% power for each ft/min of error.", steps: ["Error: `400 − 380 = 20`.", "Correction: `20 × 0.5 =` **+10%** power.", "When the speed reaches 396, only 2% is left. The correction gets smaller as it gets closer."] },
          { title: "which third?", text: "An automatic door stays closed, although somebody stands in front of it. The light on its sensor comes on.", steps: ["Noticed? The light says **yes**.", "Decided? Does the controller switch its output on? That can be read at a small lamp.", "Lamp on, but the motor doesn't move: **acting** is the problem."] }
        ],
        demo: { before: { title: "Open loop", text: ["The pump runs for 60 seconds.", "Sometimes the tank is half full, sometimes it spills over. It depends on what was in there."] }, after: { title: "Closed loop", text: ["The pump runs until the level sensor reports \"full\".", "It's always right. And if the sensor doesn't report after 90 seconds, there's an alarm."] },
          notes: ["The time limit in the closed loop is important. A broken sensor would otherwise flood the room.", "Good automation always plans for the case that a sensor fails."] },
        practice: { text: "Sort and explain.", steps: [
          p("Open or closed: a lawn sprinkler with a timer?", "**Open.** It also runs in the rain."), p("Open or closed: cruise control in a car?", "**Closed.** It measures the speed and corrects."), p("Name an actuator in an elevator door.", "The **door motor** of the door operator."),
          p("Setpoint 70 °F, measured 74 °F. What's the error, and what should the heating do?", "**−4 °F**. It should be off."), p("A controller swings: too fast, too slow, too fast. What's wrong?", "It reacts **too strongly**.") ] },
        exercise: { kind: "written", minWords: 90, task: ["Describe an **automatic parking garage gate** as a control system. Write in short sentences, as if you explained it to a new colleague."],
          checklist: ["I name at least three inputs, and what each one notices.", "I name at least two outputs.", "I say when the gate may open and when it may close.", "I say how it protects a car or person under the gate.", "I say what happens if a sensor fails."],
          hints: ["Walk through one car, from arriving to being gone.", "What must never happen? Which sensor prevents it?"],
          sample: ["**Inputs:** a ticket button, a wire loop in the floor that notices the metal of a car, a light beam under the gate, and two end switches for open and closed.", "**Outputs:** the gate motor with two directions, a red and green light, and a display.", "**Opening:** a car stands on the loop AND the ticket was taken. The motor runs until the end switch \"open\" reports.", "**Closing:** the car has left the light beam AND three seconds have passed. If the beam is interrupted while closing, the gate stops and opens again.", "**If a sensor fails:** the light beam reports \"blocked\" when its wire breaks, so the gate stays open. If an end switch doesn't report within ten seconds, the motor stops and the display calls for help."] },
        quiz: [
          q("What makes a loop closed?", 1, ["A housing around the machine", "It's about information."], ["The result is measured and used", "That's feedback."], ["A switch in the circuit", "Every circuit can have one."]),
          q("Which one is an actuator?", 0, ["A valve", "It does something."], ["A thermometer", "It notices. It's a sensor."], ["A program", "It decides."]),
          q("The sensor works, the output lamp of the controller is on, the motor stands still. Where do you look?", 2, ["At the sensor", "It works."], ["At the program", "It gave the order."], ["Between output and motor", "Relay, contactor, fuse, cable or motor."]),
          q("Why does a closed loop also need a time limit?", 0, ["A broken sensor would never report \"done\"", "Then it would run forever."], ["To save electricity", "That's nice, but not the reason."], ["Because clocks are exact", "That's no reason."])
        ],
        project: { title: "Map a machine", brief: ["Choose a machine you use every week and draw it as a control system."], steps: ["Choose: washing machine, vending machine, car wash, automatic door.", "Watch it for a full run and write down each step.", "Draw boxes: inputs, controller, outputs, feedback.", "Mark which parts are open loop and which closed.", "Think of three failures. How would the machine notice?"], safety: "Only watch, from where customers stand. Don't open or touch anything that moves." },
        summary: ["Notice, decide, act.", "Closed loops measure and correct.", "Setpoint minus actual value is the error.", "Plan for the failure of every sensor."],
        resources: [sites.engineering]
      },
      // ------------------------------------------------------------ 5.2
      {
        id: "plc", stage: "Intermediate", title: "PLCs and ladder logic",
        goal: "Read and write simple ladder programs with latches, timers and counters.", minutes: 55,
        words: ["plc", "programmable logic controller", "ladder logic", "timer", "counter", "scan", "ton", "tof", "ctu", "rung", "latch"],
        objectives: ["Explain what a PLC is and how it scans", "Write a start-stop latch", "Use on-delay timers, off-delay timers and counters", "Read a program on the screen"],
        explain: [
          "A **PLC** (programmable logic controller) is an industrial computer. It's built for dust, heat, vibration and twenty years of work. It replaced walls full of relays. To change the logic, you change the program and not the wires.",
          "Electricians should be able to read it, so its language looks like a relay drawing: **ladder logic**. (Elevators usually have controllers of their own from the manufacturer, but the logic inside is the same.)",
          "### The scan",
          "A PLC always does the same: **read all inputs, work through the program from top to bottom, set all outputs**, start again. One round takes a few milliseconds.",
          "### The two contacts",
          "- `| |` asks: is this bit **1**?\n- `|/|` asks: is this bit **0**?",
          "The contact in the program isn't the switch on the wall. A real Stop button is wired **normally closed**, so its input is 1 at rest. In the program you then use the contact `| |`. Pressed, or with a broken wire, it's 0, and the machine stops. (In a relay drawing, the same button is drawn with a slash.)",
          "### The latch",
          ladder`
            title Start and stop
            in Start push
            in Stop push on
            rung (Start | Motor) & Stop -> Motor
          `,
          "The output Motor also appears as a contact next to Start. It holds itself.",
          "### Timers and counters",
          "- **TON** (on-delay): becomes 1 after its input has been 1 for the set time.\n- **TOF** (off-delay): becomes 1 at once and stays 1 for the set time after its input is gone.\n- **CTU** (count up): becomes 1 when the set number is reached.",
          ladder`
            title The lamp comes on 3 seconds after the button, and the fan runs 5 seconds longer
            in Button toggle
            rung Button -> TON T1 3
            rung T1 -> Lamp
            rung Button -> TOF T2 5
            rung T2 -> Fan
          `
        ],
        why: "Many job ads for technicians name PLCs. And anyone who can read a latch, a timer and an interlock can follow what an elevator controller is waiting for.",
        safety: "A normal PLC program may never be the only thing that protects people. Safety circuits are built separately, with approved parts, and are designed and tested by qualified people.",
        terms: [["PLC", "Programmable logic controller"], ["Scan", "One round: read, work, write"], ["Bit", "A memory for 0 or 1"], ["TON", "Timer, on-delay"], ["TOF", "Timer, off-delay"], ["CTU", "Counter, counts up"]],
        worked: [
          { title: "a warning before the start", text: "A conveyor may start only 3 s after a horn begins to sound.", steps: ["Latch: `(Start | Request) & Stop -> Request`.", "Timer: `Request -> TON T1 3`.", "Horn: `Request & !T1 -> Horn`. It sounds until the time is up.", "Belt: `T1 -> Belt`."] },
          { title: "count boxes", text: "After 12 boxes, a lamp should shine until somebody resets.", steps: ["`Sensor -> CTU C1 12 reset Reset`.", "`C1 -> Lamp`.", "The counter counts only when the sensor changes from 0 to 1, not all the time while a box stands there."] }
        ],
        demo: { text: "A conveyor with a warning horn. Press Start. Then press Stop while the horn sounds.",
          ladder: `title Horn first, then the belt
in Start push "Start button"
in Stop push on "Stop button (1 at rest)"
rung (Start | Request) & Stop -> Request
rung Request -> TON T1 3
rung Request & !T1 -> Horn
rung T1 -> Belt`,
          notes: ["The green contacts show where the logic is true. In a real PLC program it looks the same on a laptop.", "Stop works at any time, also in the middle of the warning."] },
        practice: { text: "Read the rung out loud: when is the output 1?", steps: [
          p("`A & B -> Lamp`", "When **A and B** are 1."), p("`(A | B) & !C -> Lamp`", "When A or B is 1 **and C is 0**."), p("`Door -> TOF T1 10`, `T1 -> Light`. The door opens for 2 seconds and closes. How long does the light shine?", "2 seconds plus 10, so **12 seconds**."),
          p("The input Stop is 1 at rest. The wire breaks. What happens?", "The input becomes **0**, and the motor stops. Safe."), p("Why does the program need a latch at all?", "A push button gives only a **short** signal. The latch remembers it.") ] },
        exercise: { kind: "ladder",
          task: ["Write the program for a small **material hoist** with a door.", "- **Motor:** runs after a short press on `Start` and keeps running. It stops when `Stop` is pressed or when the `Door` opens. (`Stop` and `Door` are 1 when all is well.)\n- **Lamp:** shines only when the motor has been running for **2 seconds** (timer T1).\n- **Ready:** shines when the door is closed and the motor is off.", "Type names with `&` (and), `|` (or), `!` (not) and brackets."],
          ladder: `title Material hoist
in Start push "Start button"
in Stop push on "Stop button (1 at rest)"
in Door toggle on "Door is closed"
rung ? -> Motor
rung Motor -> TON T1 2
rung ? -> Lamp
rung ? -> Ready`,
          rungs: ["The motor runs when", "The lamp shines when", "Ready shines when"],
          tests: [
            ["The motor starts and keeps running after you let go", [{ set: { Start: 1 }, wait: 0.2, expect: { Motor: 1 } }, { set: { Start: 0 }, wait: 0.5, expect: { Motor: 1 } }], "The motor needs its own contact next to Start: (Start | Motor)."],
            ["Stop switches it off", [{ set: { Start: 1 }, wait: 0.2 }, { set: { Start: 0 }, wait: 0.2, expect: { Motor: 1 } }, { set: { Stop: 0 }, wait: 0.2, expect: { Motor: 0 } }, { set: { Stop: 1 }, wait: 0.3, expect: { Motor: 0 } }], "Stop is 1 at rest and 0 when pressed. So it's a condition for running: & Stop."],
            ["An open door stops it, and closing the door doesn't start it", [{ set: { Start: 1 }, wait: 0.2 }, { set: { Start: 0, Door: 0 }, wait: 0.2, expect: { Motor: 0 } }, { set: { Door: 1 }, wait: 0.5, expect: { Motor: 0 } }], "The door has to be in the same row as Stop, behind the bracket."],
            ["The lamp waits two seconds", [{ set: { Start: 1 }, wait: 1, expect: { Lamp: 0 } }, { wait: 1.6, expect: { Lamp: 1 } }], "Use the timer T1 for the lamp."],
            ["Ready shows that you may start", [{ wait: 0.2, expect: { Ready: 1 } }, { set: { Start: 1 }, wait: 0.2, expect: { Ready: 0 } }, { set: { Start: 0, Stop: 0 }, wait: 0.2, expect: { Ready: 1 } }, { set: { Door: 0 }, wait: 0.2, expect: { Ready: 0 } }], "Ready needs two things: the door closed AND the motor NOT running."]
          ],
          hints: ["Start with the latch from the lesson and add one more condition.", "The timer is already there. Its name is T1.", "\"Off\" is written with !, as in !Motor."],
          solution: { rungs: ["(Start | Motor) & Stop & Door", "T1", "Door & !Motor"], text: "The motor holds itself with its own contact. Stop and Door are in series with it, so each of them breaks the latch. After that, only a new press on Start brings it back." } },
        quiz: [
          q("In which order does a PLC work?", 0, ["Read inputs, run the program, set outputs", "Again and again."], ["Set outputs, then read inputs", "Then it would act before it knows."], ["Only when something changes", "It scans all the time."]),
          q("The input of a normally closed stop button shows 1. What does that mean?", 2, ["It's pressed", "Pressed, it opens and shows 0."], ["The wire is broken", "Then it would be 0."], ["It isn't pressed, and the wire is fine", "Exactly why it's wired this way."]),
          q("Input X is 1 for 4 seconds. TON has 5 seconds. When does its bit become 1?", 1, ["After 4 seconds", "The time isn't reached."], ["Never", "The input went away before the time was up."], ["After 5 seconds", "The input is already 0 then."]),
          q("What does this rung do?", 1, ["It blinks", "There's no timer in it."], ["It keeps Pump on after Go, until Halt is 0", "A latch."], ["It never switches on", "Go is enough, if Halt is 1."], ladder`
            in Go push
            in Halt push on
            rung (Go | Pump) & Halt -> Pump
          `)
        ],
        project: { title: "Program a traffic light", brief: ["Plan a traffic light for a construction site, with timers."], steps: ["Write down the sequence with times: green 10 s, yellow 3 s, red 13 s.", "Decide which bits and timers you need, and give them clear names.", "Write the rungs on paper in the way of this lesson.", "Play PLC: go through your rungs line by line, second by second, and note the outputs.", "Add a button for \"all red\". It has to work at any time."] },
        summary: ["Read, work, write: that's a scan.", "Latch: (Start | Output) & Stop.", "TON waits, TOF runs on, CTU counts.", "Stop inputs are 1 at rest, so a broken wire stops the machine."],
        resources: [sites.circuits("digital/chpt-6/programmable-logic-controllers-plc/", "PLCs")]
      },
      // ------------------------------------------------------------ 5.3
      {
        id: "control-logic", stage: "Advanced", title: "Control logic: interlocks and states",
        goal: "Design logic with interlocks and states, so that a machine can't do two dangerous things at once.", minutes: 50,
        words: ["interlock", "state machine", "sequence", "and", "or", "not", "conditional logic", "set", "reset", "priority"],
        objectives: ["Translate sentences into AND, OR, NOT", "Build interlocks", "Describe a machine with states", "Test logic with the worst cases"],
        explain: [
          "A control program starts with a sentence, never with a contact. \"The door may close when the car stands still, nobody is in the way and the time is up.\" The small words decide: **and** becomes series, **or** becomes parallel, **not** becomes a slash.",
          "### Interlocks",
          "An **interlock** makes sure that two things never happen together: up and down, door open and driving. Each side blocks the other.",
          ladder`
            title Up only without Down, Down only without Up
            in CallUp toggle
            in CallDown toggle
            rung CallUp & !Down -> Up
            rung CallDown & !Up -> Down
          `,
          "### States",
          "Bigger machines are easier as **states**. The machine is always in exactly one, and for each one you write down what leads out of it.",
          trade`
            size 460 190
            box 10 60 90 44 "Idle" soft
            box 130 60 90 44 "Closing" soft
            box 250 60 90 44 "Moving" soft
            box 370 60 80 44 "Opening" soft
            arrow 100,82 128,82
            arrow 220,82 248,82
            arrow 340,82 368,82
            line 410,104 410,150 55,150
            arrow 55,150 55,106
            text 112 40 "call" small
            text 234 40 "doors locked" small
            text 354 40 "floor reached" small
            text 235 170 "time is up, door closed again, no more calls" small
          `,
          "| State | Door | Motor | Next state when |\n|---|---|---|---|\n| Idle | closed | off | a call comes |\n| Closing | closes | off | all doors are closed and locked |\n| Moving | locked | on | the floor is reached |\n| Opening | opens | off | the time is up |",
          "This table prevents mistakes. In \"Moving\", there's no line in which the door opens. What isn't in the table can't happen.",
          "### Three questions for every logic",
          "1. What if two inputs come at the same moment? Who has **priority**?\n2. What if a sensor never comes?\n3. What does the machine do when the power comes back?",
          "For safety the answer is always the same: **stop wins**."
        ],
        why: "The strangest elevator faults are states nobody thought of: \"It stands there, the door is closed and nothing happens.\" With a table of states you ask: which condition is it waiting for?",
        terms: [["Interlock", "Two functions that block each other"], ["State", "What the machine is doing right now, exactly one thing"], ["Transition", "The change to another state, and its condition"], ["Priority", "Which signal wins if two come together"], ["SET / RST", "Switch a bit on for good / switch it off"]],
        worked: [
          { title: "from sentence to rung", text: "\"The buzzer sounds when the car is overloaded, or when the door has been blocked for more than 20 seconds.\"", steps: ["Timer: `Blocked -> TON T1 20`.", "\"or\" is parallel: `Overload | T1 -> Buzzer`.", "Test: Overload alone, blocked for 5 s, blocked for 25 s."] },
          { title: "stop wins", text: "Start and Stop are pressed at the same moment. Latch: `(Start | M) & Stop -> M`, with Stop = 1 at rest.", steps: ["The bracket is 1.", "Stop is 0, because it's pressed.", "`1 & 0 = 0`. The motor stays off. **Stop has priority.**"] }
        ],
        demo: { text: "A door with a sequence. Call the car, let the door close, then block the beam.",
          ladder: `title The motor may run only with a closed door
in Call push "Call button"
in Beam toggle "Somebody is in the door"
in Arrived push "Car is at the floor"
rung (Call | Memory) & !Arrived -> Memory
rung Memory & !Beam -> CloseDoor
rung CloseDoor -> TON Closed 2
rung Closed & Memory -> Motor`,
          notes: ["The door needs 2 seconds. Only then does the motor start.", "While you block the beam, the door doesn't close, and the call isn't forgotten."] },
        practice: { text: "Translate into logic.", steps: [
          p("\"The light is on when the door is open or somebody is inside.\"", "`Open | Inside -> Light`"), p("\"The pump runs when the switch is on and the tank isn't full.\"", "`Switch & !Full -> Pump`"), p("\"It runs up only if it isn't running down and the top isn't reached.\"", "`UpCall & !Down & !Top -> Up`"),
          p("A machine starts by itself when the power comes back. Good?", "**No.** Somebody could have their hands in it. A new start command should be needed."), p("In the table of states, what may happen in \"Closing\" if somebody steps in?", "A second way out: back to **Opening**.") ] },
        exercise: { kind: "ladder",
          task: ["Program a **hoist with two floors**. `UpBtn` and `DownBtn` are short presses. `Top` and `Bottom` are sensors, 1 when the car is there. `Safe` is 1 when all doors are closed.", "- **Up** starts with UpBtn and holds itself until `Top` comes.\n- **Down** starts with DownBtn and holds itself until `Bottom` comes.\n- Up and Down may **never** be on together.\n- If `Safe` goes to 0, **everything stops**."],
          ladder: `title Hoist with two floors
in UpBtn push "Up button"
in DownBtn push "Down button"
in Top toggle "Car is at the top"
in Bottom toggle "Car is at the bottom"
in Safe toggle on "All doors closed"
rung ? -> Up
rung ? -> Down
rung Up | Down -> Moving`,
          rungs: ["Up is on when", "Down is on when"],
          tests: [
            ["Up holds itself until the top", [{ set: { UpBtn: 1 }, wait: 0.2, expect: { Up: 1 } }, { set: { UpBtn: 0 }, wait: 0.5, expect: { Up: 1, Moving: 1 } }, { set: { Top: 1 }, wait: 0.2, expect: { Up: 0 } }], "(UpBtn | Up) holds itself, and !Top ends it."],
            ["Down holds itself until the bottom", [{ set: { DownBtn: 1 }, wait: 0.2, expect: { Down: 1 } }, { set: { DownBtn: 0 }, wait: 0.5, expect: { Down: 1 } }, { set: { Bottom: 1 }, wait: 0.2, expect: { Down: 0 } }], "Write it like Up, with DownBtn, Down and !Bottom."],
            ["Down can't switch on while Up is on", [{ set: { UpBtn: 1 }, wait: 0.2 }, { set: { UpBtn: 0, DownBtn: 1 }, wait: 0.3, expect: { Up: 1, Down: 0 } }], "Down needs the condition !Up."],
            ["Up can't switch on while Down is on", [{ set: { DownBtn: 1 }, wait: 0.2 }, { set: { DownBtn: 0, UpBtn: 1 }, wait: 0.3, expect: { Up: 0, Down: 1 } }], "Up needs the condition !Down."],
            ["An open door stops everything, and it stays off", [{ set: { UpBtn: 1 }, wait: 0.2 }, { set: { UpBtn: 0, Safe: 0 }, wait: 0.2, expect: { Up: 0, Down: 0 } }, { set: { Safe: 1 }, wait: 0.3, expect: { Up: 0 } }], "Both rungs need & Safe."]
          ],
          hints: ["Each rung has four parts: the latch in brackets, the end sensor, the interlock, Safe.", "The latch looks like (UpBtn | Up).", "Both rungs look the same, only with the names exchanged."],
          solution: { rungs: ["(UpBtn | Up) & !Top & !Down & Safe", "(DownBtn | Down) & !Bottom & !Up & Safe"], text: "Four conditions in each rung: the latch, the end, the interlock and the doors. In a real machine, a separate safety circuit would also cut the power without asking the program." } },
        quiz: [
          q("What is an interlock?", 1, ["A lock for the control cabinet", "It's about logic."], ["Two functions block each other", "Such as up and down."], ["A password", "No."]),
          q("Start and stop come at the same time. What should win?", 0, ["Stop", "The safe side always wins."], ["Start", "Then a stuck start button would be deadly."], ["Whichever came first", "Nobody can see that."]),
          q("The machine is in the state \"Closing\", and the door never reports \"closed\". What does good logic do?", 2, ["Wait forever", "Then it seems dead to everybody."], ["Drive anyway", "Never without the door contact."], ["Open again after a time and report a fault", "It has a plan for the missing sensor."]),
          q("\"A or B, but not C\" is...", 2, ["A | B & C", "The \"not\" is missing."], ["A & B & !C", "\"or\" is parallel."], ["(A | B) & !C", "The brackets keep the \"or\" together."])
        ],
        project: { title: "Design the logic of a dumbwaiter", brief: ["A dumbwaiter is a small elevator for food and things. Design its complete logic for two floors, on paper and in ladder."], steps: ["List all inputs and outputs, and write for each input whether it's 1 or 0 at rest.", "Draw the states and the arrows between them.", "Write the table: state, door, motor, next state when.", "Write the rungs. Use interlocks for up and down, and for door and motor.", "Test ten cases on paper, among them: both buttons together, door opened on the way, sensor broken, power failure.", "Correct your logic, and note what you changed and why."] },
        summary: ["Sentence first, then logic.", "Interlock: each side blocks the other.", "A machine is always in exactly one state.", "Stop wins. Plan for sensors that fail and for power that comes back."],
        resources: [sites.circuits("digital/chpt-6/permissive-interlock-circuits/", "Permissive and interlock circuits")]
      },
      // ------------------------------------------------------------ 5.4
      {
        id: "programming", stage: "Intermediate", title: "Programming: a door controller in Python",
        goal: "Read simple code, and program the decisions of an elevator door.", minutes: 50,
        words: ["programming", "python", "variable", "condition", "function", "if", "loop", "software", "simulation"],
        objectives: ["Explain variables, conditions and functions", "Read a short Python program", "Write a function that makes a safe decision", "Explain how software and hardware meet"],
        explain: [
          "Modern elevator controllers are computers. You don't have to be a programmer. But if you know how a program thinks, you'll understand parameters, error codes and why \"restart it\" sometimes helps and sometimes only hides the fault.",
          "Four ideas are enough for the start:",
          "- A **variable** is a name for a value: `floor = 3`.\n- A **condition** decides: `if floor == 5:`. Two equals signs compare, one sets a value.\n- A **loop** repeats: `while moving:`.\n- A **function** is a small machine with a name: values go in, a result comes out.",
          "```python\ndef direction(car, call):\n    if call > car:\n        return \"up\"\n    if call < car:\n        return \"down\"\n    return \"stay\"\n\nprint(direction(2, 7))   # up\n```",
          "Read it out loud: \"If the call is higher than the car, return up. If it's lower, return down. Otherwise stay.\" The lines that are pushed in belong to the `if` above them.",
          "### Where software meets hardware",
          "A program can only read inputs and set outputs. An input `door_closed = True` means just that 24 V are on a terminal. If the contact is bent or dirty, the program believes something that isn't true. Software can't look into the hoistway.",
          "### Order matters",
          "A program is read from top to bottom, and the first `return` ends the function. So the dangerous cases are checked **first**, before anything may move.",
          "If you'd like to learn more, the course [Python Foundations](#/course/python-foundations) starts at zero."
        ],
        why: "Mechanics today work with a laptop or a service tool. They read states and error codes, and set times and speeds. Understanding what the software waits for saves hours.",
        terms: [["Variable", "A name for a value"], ["Condition", "A question with yes or no: if"], ["Function", "A named piece of code with a result"], ["Parameter", "A value that can be set, such as the door time"], ["Error code", "A number the controller shows for a certain fault"]],
        worked: [
          { title: "read a function", text: "```python\ndef overloaded(weight, limit):\n    return weight > limit\n```", steps: ["`overloaded(2600, 2500)`: 2,600 is more than 2,500, so **True**.", "`overloaded(2500, 2500)`: equal isn't more, so **False**.", "Exactly at the limit is still allowed. Whether that's right, the specification says, not the programmer."] }
        ],
        demo: { text: "The nearest car answers a call. Read the program first, then run it and change the numbers.",
          kind: "python", files: { "main.py": code`
              # Three cars, and the floor where each one stands
              cars = {"A": 1, "B": 6, "C": 12}

              def nearest(call):
                  best = None
                  for name, floor in cars.items():
                      way = abs(floor - call)              # abs = the distance, never negative
                      if best is None or way < best[1]:
                          best = (name, way)
                  return best

              for call in [2, 8, 11]:
                  name, way = nearest(call)
                  print("Call on floor", call, "-> car", name, "drives", way, "floors")
            ` },
          notes: ["Floor 8: B is 2 floors away, C is 4. So B drives.", "Real dispatching also looks at directions, stops and waiting times. You'll meet it in level 6."] },
        practice: { text: "Be the computer.", steps: [
          p("`x = 3`, then `x = x + 2`. What is x?", "**5**."), p("What is the difference between `=` and `==`?", "`=` sets a value, `==` compares."), p("`direction(5, 5)` with the function from the lesson?", "Neither higher nor lower: **\"stay\"**."),
          p("The controller shows \"door zone sensor missing\". Is the software broken?", "Probably **not**. It reports that a signal doesn't come. Look at the sensor, its wire and its position."), p("Why are dangerous cases checked first?", "Because the function ends at the first `return`. What comes later might never be reached.") ] },
        exercise: { kind: "python",
          task: ["Write the function `door_order`. It decides what the door does next. It gets five values:", "- `moving`: the car is moving (True or False)\n- `at_floor`: the car stands level at a floor\n- `blocked`: something is in the doorway\n- `open_button`: somebody presses \"open\"\n- `seconds`: how long the door has been open", "Return one of three words:\n\n1. **\"keep closed\"** if the car is moving or isn't at a floor. This is checked first.\n2. **\"open\"** if the doorway is blocked or the open button is pressed.\n3. **\"close\"** if the door has been open for **5 seconds or more**.\n4. Otherwise **\"open\"**."],
          files: { "main.py": code`
              def door_order(moving, at_floor, blocked, open_button, seconds):
                  # 1. Safety first: moving, or not at a floor
                  # 2. Somebody is in the way, or wants it open
                  # 3. Open long enough
                  return "open"

              print(door_order(False, True, False, False, 6))   # should say: close
            ` },
          tests: code`
            def _order(*values):
                return program.get("door_order")(*values)

            def test_moving():
                """The door stays closed while the car is moving"""
                assert _order(True, True, False, True, 0) == "keep closed", "The car is moving and somebody presses the button. The door must stay closed. Is this checked first?"

            def test_between():
                """The door stays closed between two floors"""
                assert _order(False, False, True, True, 9) == "keep closed", "The car stands between two floors. at_floor is False. The door must stay closed."

            def test_blocked():
                """A person in the doorway keeps it open"""
                assert _order(False, True, True, False, 30) == "open", "Somebody is in the doorway, and the time is up. The door must not close."

            def test_button():
                """The open button keeps it open"""
                assert _order(False, True, False, True, 30) == "open", "Somebody presses open. The door must not close."

            def test_time():
                """It closes after 5 seconds, not before"""
                assert _order(False, True, False, False, 4) == "open", "After 4 seconds it should still be open."
                assert _order(False, True, False, False, 5) == "close", "After exactly 5 seconds it should close. Use >= for 5 or more."
          `,
          hints: ["The first check starts with `if moving or not at_floor:`. The next line is pushed in and returns \"keep closed\".", "The second: `if blocked or open_button:`", "The third: `if seconds >= 5:`"],
          solution: { "main.py": code`
              def door_order(moving, at_floor, blocked, open_button, seconds):
                  if moving or not at_floor:        # safety first
                      return "keep closed"
                  if blocked or open_button:        # people before time
                      return "open"
                  if seconds >= 5:
                      return "close"
                  return "open"

              print(door_order(False, True, False, False, 6))
            ` } },
        quiz: [
          q("What does `if a == b:` do?", 0, ["It checks whether both are equal", "Two equals signs compare."], ["It makes a equal to b", "That's one equals sign."], ["It adds them", "No."]),
          q("The program says `door_closed = True`, but you see the door standing open. What is likely?", 2, ["Python has a bug", "Very unlikely."], ["You're mistaken", "Trust your eyes first."], ["The contact or its wiring gives a wrong signal", "The program only knows its input. Stop, secure it and call a qualified person."]),
          q("Why does the order of the checks matter?", 1, ["It looks nicer", "It changes what the program does."], ["The first matching return ends the function", "So danger has to come first."], ["Python sorts them anyway", "It doesn't."]),
          q("What is a parameter of a controller?", 1, ["A broken part", "No."], ["A value that can be set, such as the door time", "The program itself stays the same."], ["The name of the programmer", "No."])
        ],
        project: { title: "Simulate a ride", brief: ["Write a small program that takes a car from one floor to another and reports each step."], steps: ["Open the [Coding Workspace](#/code) and make a new Python project. Begin with `car = 1` and `call = 5`.", "Use the function `direction` from this lesson.", "Write a loop: as long as the car isn't at the call, move one floor and print it.", "Add the door: open at the end, wait, close.", "Add a limit, so that the loop can never run forever.", "Let somebody try to break it: call = car, call = −3, call = 99."] },
        summary: ["Variable, condition, loop, function.", "== compares, = sets.", "Check danger first.", "Software only knows what its inputs say."],
        resources: [["Python Foundations", "#/course/python-foundations", "the course of this Academy, from zero"]]
      }
    ]
  });
})();
