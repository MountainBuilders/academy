// level-6.js = Elevator Mechanics, level 6: elevator systems (modules 24 to 28 of the curriculum).
// SAFETY RULE FOR THIS FILE: explain what protective devices do and why. Never explain how to bypass one,
// how to open a hoistway door, how to get onto a car top or into a pit, or how to free trapped people.
(() => {
  const { q, n, p, sites } = MB.write;
  const { code, lessonTrade: trade, lessonCircuit: circuit, lessonChart: chart } = MB;

  MB.addLevel("elevator-mechanics", {
    title: "Elevator systems",
    text: "Everything you've learned comes together: how traction and hydraulic elevators work, what every part is called, how the control thinks, and why an elevator is one of the safest ways to travel.",
    skills: ["Traction and hydraulic elevators", "The parts and their names", "Door systems", "Elevator control and dispatching", "Safety devices and the safety chain", "Codes and safe work"],
    project: "elevator-control",
    lessons: [
      // ------------------------------------------------------------ 6.1
      {
        id: "elevator-types", stage: "Beginner", title: "History and types of elevators",
        goal: "Tell the main types apart and say which one fits a building.", minutes: 40,
        words: ["elevator", "traction", "hydraulic", "geared", "gearless", "machine room less", "mrl", "freight", "passenger", "otis", "history", "escalator"],
        objectives: ["Tell why the safety brake changed cities", "Explain traction and hydraulic elevators", "Compare speed, height and use", "Tell passenger, freight and other types apart"],
        explain: [
          "People have lifted loads with ropes for more than two thousand years. But nobody liked to ride along, because ropes break. In 1854, Elisha Otis stood on a platform at an exhibition in New York and had the rope cut. The platform dropped a few inches and stopped. His safety brake had caught it.",
          "In 1857, the first passenger elevator with this safety opened in a department store in New York. In 1880, Werner von Siemens showed the first electric one. From then on, buildings could grow into the sky, and the top floor became the most expensive one. Before, it had been the cheapest.",
          "### Traction elevators",
          "Steel ropes or belts run over a wheel with grooves, the **drive sheave**. On one side hangs the car, on the other a **counterweight**. The ropes aren't fastened to the sheave. Only friction moves them, and that's called **traction**.",
          trade`
            size 560 420
            pulley 230 62 60 ""
            line 84,130 160,130
            line 180,130 280,130
            line 300,130 346,130
            line 84,130 84,398
            line 346,130 346,398
            rope 170,62 170,180
            rope 290,62 290,210
            box 112 180 116 110 "car" soft
            weight 264 210 52 96 "CW"
            line 104,140 104,398 gray
            line 236,140 236,398 gray
            line 256,140 256,398 gray
            line 324,140 324,398 gray
            spring 170,352 170,396
            spring 290,352 290,396
            hatch 84,398 346,398
            line 294,62 366,62 gray
            text 372 67 "Drive sheave, motor, brake" left
            line 292,160 366,160 gray
            text 372 165 "Hoist ropes" left
            line 318,250 366,250 gray
            text 372 255 "Counterweight" left
            line 326,310 366,310 gray
            text 372 315 "Guide rails" left
            line 298,374 366,374 gray
            text 372 379 "Buffers in the pit" left
          `,
          "- **Geared:** a gearbox sits between motor and sheave. Common in mid-rise buildings, up to roughly 500 ft/min.\n- **Gearless:** a slow, strong motor turns the sheave directly. For tall buildings, up to more than 2,000 ft/min.\n- **MRL (machine room-less):** a small gearless machine sits in the hoistway itself. Very common in new buildings.",
          "### Hydraulic elevators",
          "A pump pushes oil into a cylinder, and a steel **plunger** lifts the car. Going down, a valve lets the oil flow back, and the weight of the car does the work.",
          trade`
            size 520 340
            line 50,40 50,230
            line 210,40 210,230
            box 76 60 108 96 "car" soft
            box 122 156 16 104
            box 113 206 34 120 soft
            hatch 50,230 113,230
            hatch 147,230 210,230
            thick 147,300 262,300
            box 262 276 60 48 "valves" soft
            thick 322,300 356,300
            box 356 262 110 70 "oil tank / and pump" soft
            line 140,184 230,184 gray
            text 236 189 "Plunger" left
            line 148,262 230,250 gray
            text 236 250 "Cylinder" left
          `,
          "They're strong and simple, but slow (usually up to 150 or 200 ft/min) and made for low buildings of about two to six floors. They need much power going up, because there's usually no counterweight.",
          "| | Traction | Hydraulic |\n|---|---|---|\n| Height | any | low |\n| Speed | medium to very high | low |\n| Energy | saves with the counterweight | needs more going up |\n| Typical risks | rope wear, brake | oil leaks, corrosion underground |",
          "### By use",
          "**Passenger** elevators are smooth and quick. **Freight** elevators are wide and tough, often with doors that open up and down. There are also service elevators, hospital elevators, **dumbwaiters** for things only, platform lifts for wheelchairs, home elevators, **escalators** and moving walks. The mechanic takes care of all of them."
        ],
        why: "In an interview you'll be asked what you know about elevators. After this lesson you can explain in two minutes how both main types work.",
        terms: [["Traction", "Moving ropes by friction on a sheave"], ["Counterweight", "Balances the car and part of the load"], ["Plunger", "The steel piston that lifts a hydraulic car"], ["MRL", "Machine room-less: the machine is in the hoistway"], ["Hoistway", "The shaft in which the elevator runs"], ["Rated load", "The load the elevator is built and approved for"]],
        worked: [
          { title: "which type?", text: "A medical office with 3 floors, few trips a day. A hotel with 22 floors.", steps: ["Office: low, slow is fine. **Hydraulic**, or an MRL that saves energy.", "Hotel: `22 × 10 ft = 220 ft`. At 150 ft/min a trip takes `1.5 min`. Far too slow.", "At 500 ft/min it's `26 s` plus start and stop. So **traction**."] }
        ],
        demo: { text: "Choose the height of a building and compare the time for the longest trip, at full speed only.",
          explorer: { sliders: [{ id: "floors", label: "Floors", min: 2, max: 60, step: 1, value: 10, show: (v) => `${v} floors` }],
            chart: ({ floors }) => ({ x: { label: "Floors", max: 60 }, y: { label: "Time", unit: "s", max: 250 }, lines: [{ name: "150 ft/min", points: [[1, 0], [60, 236]] }, { name: "500 ft/min", points: [[1, 0], [60, 70.8]] }, { name: "1,200 ft/min", points: [[1, 0], [60, 29.5]] }], marks: [{ x: floors, name: `${floors} floors` }] }),
            reads: ({ floors }) => [["Hydraulic, 150 ft/min", `${((floors - 1) * 4).toFixed(0)} s`], ["Geared, 500 ft/min", `${((floors - 1) * 1.2).toFixed(0)} s`], ["Gearless, 1,200 ft/min", `${((floors - 1) * 0.5).toFixed(1)} s`]],
            say: ({ floors }) => (floors <= 6 ? "Low building: a hydraulic elevator is quick enough." : floors <= 25 ? "Here people would lose patience with a hydraulic one. Traction." : "Tall building: only gearless machines make sense.") },
          notes: ["Each floor is counted as 10 ft.", "In low buildings, doors and stops take more time than the ride itself. High speed would be wasted."] },
        practice: { text: "Answer in one sentence.", steps: [
          p("What did Otis really invent?", "A **safety brake** that catches the car when the rope fails. Lifts existed long before."), p("Why don't the ropes slip on the sheave?", "The weights on both sides press them into the grooves. Friction holds them."), p("A hydraulic elevator goes down. What does the pump do?", "**Nothing.** A valve opens, and the weight of the car pushes the oil back."),
          p("A museum wants to move sculptures of 8,000 lb over two floors.", "A **freight elevator**, probably hydraulic."), p("Where is the machine of an MRL?", "In the **hoistway**, usually at the top.") ] },
        exercise: { kind: "numbers", task: ["A building has **13 floors**, 12 ft each. You compare two elevators for the trip from floor 1 to floor 13."],
          fields: [n("Length of the trip", "ft", 144, "12 steps from floor 1 to 13"), n("Time at 160 ft/min, full speed only", "s", 54, "144 ÷ 160 × 60"), n("Time at 480 ft/min", "s", 18, "Three times as fast"), n("Pump pressure of a hydraulic elevator: 9,000 lb on a plunger of 60 sq in", "psi", 150, "Weight ÷ area"), n("Counterweight for a car of 3,600 lb with a rated load of 3,000 lb and 45%", "lb", 4950, "3,600 + 1,350")],
          hints: ["From floor 1 to 13 you climb only 12 floors.", "0.9 minutes are 54 seconds.", "45% of 3,000 is 1,350."],
          solution: "1. 12 × 12 = **144 ft**\n2. 0.9 min = **54 s**\n3. **18 s**\n4. 9,000 ÷ 60 = **150 psi**\n5. **4,950 lb**" },
        quiz: [
          q("What moves the ropes of a traction elevator?", 1, ["They're wound onto a drum", "That's the old drum machine. It's hardly built any more."], ["Friction between rope and sheave", "That's the meaning of traction."], ["Oil pressure", "That's hydraulic."]),
          q("Which elevator needs almost no energy to go down?", 0, ["A hydraulic one", "The weight pushes the oil back."], ["Every elevator", "An empty traction car is lighter than its counterweight and has to be pulled down."], ["None", "Letting oil out costs almost nothing."]),
          q("Why are gearless machines used in tall buildings?", 2, ["They're lighter", "They're often heavier."], ["They need no brake", "Every machine needs one."], ["They can run very fast and smoothly", "No gearbox limits them."]),
          q("What is a dumbwaiter?", 0, ["A small elevator for things only", "For food, books or laundry."], ["An elevator without a display", "No."], ["A person who waits", "Not in this trade."])
        ],
        project: { title: "Elevator spotter", brief: ["Decide like a professional which kind of elevator stands in a building. You only get what a passenger could notice.", "| Building | Floors | Speed | What people notice |\n|---|---|---|---|\n| A: motel | 3 | 100 ft/min | goes up with a hum, comes down nearly silent |\n| B: office tower | 28 | 1,000 ft/min | very smooth, ears pop |\n| C: new apartment house | 6 | 200 ft/min | no machine room on the roof |\n| D: hospital | 4 | 150 ft/min | wide car, small room with an oil smell in the basement |\n| E: hotel | 12 | 500 ft/min | machine room on the roof |"], steps: ["Decide for each one: hydraulic, geared traction, gearless traction, or without a machine room? Give two reasons.", "Calculate how long each one needs from the lowest to the highest floor, at 11 ft per floor.", "Which building would you never equip with a hydraulic elevator, and why?", "Search online for the brochure of one manufacturer. Which of its models fits building C?", "Make a table with your decisions, and mark where you aren't sure."] },
        summary: ["Otis made riding safe, and so made tall buildings possible.", "Traction: friction moves the ropes, and a counterweight balances.", "Hydraulic: oil pushes up, weight brings it down.", "Low and slow: hydraulic. High and fast: traction."],
        resources: [["Wikipedia: Elevator", "https://en.wikipedia.org/wiki/Elevator", "history and types, with many pictures"], sites.engineering]
      },
      // ------------------------------------------------------------ 6.2
      {
        id: "hoistway-car", stage: "Intermediate", title: "The parts: hoistway, car and machine",
        goal: "Name the main parts, say what each one does, and calculate with ropes and counterweight.", minutes: 50,
        words: ["hoistway", "car", "guide rail", "counterweight", "sheave", "governor", "safeties", "buffer", "pit", "traveling cable", "roping", "traction machine", "brake", "compensation"],
        objectives: ["Name at least 20 parts and where they are", "Explain what each one is for", "Calculate rope speed for 1:1 and 2:1", "Explain traction and its limits"],
        explain: [
          "Mechanics talk quickly and in short words. If someone calls \"check the governor rope and the traveling cable\", you should know where to look. Go through an elevator from top to bottom.",
          "### The machine",
          "| Part | What it does |\n|---|---|\n| **Motor** | turns the sheave, directly or through a gearbox |\n| **Drive sheave** | moves the ropes by friction |\n| **Brake** | springs press it closed, electricity holds it open. If the power fails, it closes |\n| **Encoder** | reports speed and position |\n| **Controller and drive** | logic and motor control in a cabinet |\n| **Governor** | watches the speed and triggers the safeties if the car is too fast |",
          "### The hoistway",
          "| Part | What it does |\n|---|---|\n| **Guide rails** | T-shaped steel rails that keep car and counterweight on track. The safeties grip them |\n| **Hoist ropes or belts** | carry the car and the counterweight. Always several of them |\n| **Counterweight** | car plus about 40 to 50% of the rated load |\n| **Compensation** | chains or ropes under the car that balance the weight of the hoist ropes in tall buildings |\n| **Traveling cable** | flexible cable that brings power and signals to the car |\n| **Limit switches** | notice if the car goes too far |\n| **Buffers** | springs or oil cylinders in the pit, the last cushion |\n| **Pit** | the space below the lowest floor |",
          "### The car",
          "The **sling** (car frame) is the steel frame that takes the forces. The top beam is called the **crosshead**. On the sling stands the **platform**, and on it the **cab** with walls and panel. **Roller guides** or sliding shoes run along the rails. Under the car sit the **safeties**, wedges or jaws that clamp onto the rails.",
          "### Roping",
          "**1:1:** the ropes are fastened to the car. Rope speed = car speed. **2:1:** the ropes run around a sheave on the car. The rope moves twice as fast, and each rope carries half. You know this from [the pulleys in level 2](#/lesson/elevator-mechanics/levers-pulleys).",
          "### The limit of friction",
          "`traction ratio = heavier side ÷ lighter side`. If it gets too big, the ropes slip. That's one reason for the counterweight and for compensation. It also has a good side: if the counterweight lands on its buffer, the ropes lose their grip, and the car can't be pulled into the ceiling."
        ],
        why: "Your first weeks are full of names. If you know them already, you can listen to what's being explained instead of asking for words.",
        safety: "Hoistway, pit, car top and machine room are places where people die when procedures aren't followed. You go there only as an employed apprentice, with a mechanic, after training.",
        terms: [["Sling", "The steel frame of the car"], ["Crosshead", "The top beam of the sling"], ["Governor", "Speed watchdog with its own rope"], ["Safeties", "Clamps that grip the guide rails"], ["Traveling cable", "The electric cable that moves with the car"], ["Compensation", "Balances the weight of the hoist ropes"]],
        worked: [
          { title: "2:1 roping", text: "A car runs at 350 ft/min, roped 2:1. The sheave has a circumference of 5 ft. How fast does it turn?", steps: ["Rope speed: `350 × 2 = 700 ft/min`.", "`700 ÷ 5 =` **140 rpm**."] },
          { title: "traction ratio", text: "Empty car 3,000 lb, counterweight 4,200 lb, rated load 2,500 lb.", steps: ["Empty: `4,200 ÷ 3,000 =` **1.40**.", "Full: `5,500 ÷ 4,200 =` **1.31**.", "The empty car is the harder case here. Both have to be checked."] },
          { title: "why compensation?", text: "Six ropes of 1 lb per foot hang in a hoistway of 600 ft.", steps: ["`6 × 1 × 600 =` **3,600 lb** of rope.", "At the bottom, all of it hangs on the car side, at the top on the counterweight side.", "Compensation chains of the same weight make it equal at any height."] }
        ],
        demo: { text: "How the difference between both sides changes with the load. Car 3,000 lb, rated load 2,500 lb. This difference is what the motor has to lift.",
          explorer: { sliders: [{ id: "share", label: "Counterweight balances", min: 0, max: 60, step: 5, value: 45, show: (v) => `${v}% of the load` }, { id: "load", label: "People and things", min: 0, max: 2500, step: 125, value: 0, show: (v) => `${v} lb` }],
            chart: ({ share, load }) => ({ x: { label: "Load in the car", unit: "lb", max: 2500 }, y: { label: "Difference", unit: "lb", max: 2500 }, lines: [{ name: "Difference between both sides", points: Array.from({ length: 51 }, (_, i) => [i * 50, Math.abs(i * 50 - share * 25)]) }], marks: [{ x: load, name: `${load} lb` }] }),
            reads: ({ share, load }) => [["Counterweight", `${(3000 + share * 25).toFixed(0)} lb`], ["Car with load", `${3000 + load} lb`], ["Difference", `${Math.abs(load - share * 25).toFixed(0)} lb`]],
            say: ({ share, load }) => { const d = load - share * 25; return Math.abs(d) < 1 ? "Perfect balance. The motor only has to overcome friction." : d > 0 ? "The car side is heavier. Going up needs power, going down gives it back." : "The counterweight is heavier. The car wants to go **up**."; } },
          notes: ["With 0% balance, the motor would have to lift up to 2,500 lb. With 45%, never more than 1,375 lb.", "An empty car wants to go up. Many people don't expect that."] },
        practice: { text: "Where is it, and what does it do?", steps: [
          p("Buffer", "In the **pit**. It softens the landing if a car goes past the lowest floor."), p("Governor", "Usually in the **machine room** or at the top of the hoistway. It notices overspeed."), p("What would happen if the brake needed electricity to close?", "It wouldn't hold in a power failure. That's why **springs** close it."),
          p("A car roped 2:1 moves up 10 ft. How far does the rope run at the sheave?", "**20 ft**."), p("Why always several ropes?", "Each one can carry much more than its share. If one fails, the others still hold.") ] },
        exercise: { kind: "numbers", task: ["Car empty **3,800 lb**, rated load **3,500 lb**, counterweight = car + **40%** of the load. Roped **2:1**, car speed **500 ft/min**, circumference of the sheave **4 ft**."],
          fields: [n("Weight of the counterweight", "lb", 5200, "3,800 + 1,400"), n("Difference with an empty car", "lb", 1400, "The counterweight is heavier."), n("Difference with a full car", "lb", 2100, "7,300 − 5,200"), n("Rope speed at the sheave", "ft/min", 1000, "Twice the car speed"), n("Speed of the sheave", "rpm", 250, "1,000 ÷ 4")],
          hints: ["40% of 3,500 = 1,400", "Full car: 3,800 + 3,500", "2:1 doubles the speed of the rope."],
          solution: "1. **5,200 lb**\n2. 5,200 − 3,800 = **1,400 lb**\n3. 7,300 − 5,200 = **2,100 lb**\n4. **1,000 ft/min**\n5. **250 rpm**" },
        quiz: [
          q("The power fails. What does the brake do?", 0, ["It closes, because springs press it", "Electricity only holds it open."], ["It opens", "Then the car would run away."], ["Nothing", "It loses the force that holds it open."]),
          q("What is the traveling cable for?", 2, ["It carries the car", "The hoist ropes do."], ["It triggers the safeties", "That's the governor rope."], ["Power and signals between car and controller", "Light, doors, buttons, intercom."]),
          q("An empty car stands still, and somebody imagines the brake opening. Which way would it go?", 1, ["Down", "It's lighter than the counterweight."], ["Up", "The counterweight pulls it."], ["It stays", "Only at 40 to 50% load."]),
          q("What do the safeties grip?", 2, ["The ropes", "They have to work without ropes too."], ["The hoistway wall", "Too uneven."], ["The guide rails", "Steel on steel."])
        ],
        project: { title: "Your own cutaway drawing", brief: ["Draw a traction elevator from memory, with at least 20 parts. Mechanics who trained others say that this is how the names stick."], steps: ["Take a big sheet and draw the building from the side: machine, hoistway, pit.", "Add car, counterweight, ropes, rails, buffers, governor and doors.", "Label everything without looking.", "Compare with the lesson and add the rest in another color.", "Cover the names and explain each part out loud.", "Repeat after a week, on a new sheet."] },
        summary: ["Brake closes by spring, opens by power.", "Governor notices, safeties grip the rails, buffers cushion.", "Counterweight: car + 40 to 50% of the load.", "2:1: twice the rope speed, half the pull."],
        resources: [sites.engineering]
      },
      // ------------------------------------------------------------ 6.3
      {
        id: "doors-signals", stage: "Intermediate", title: "Doors, signals and communication",
        goal: "Explain how the doors work together, and what buttons, displays and sensors tell people and the controller.", minutes: 45,
        words: ["door operator", "hoistway door", "car door", "interlock", "light curtain", "door protection", "hall lantern", "position indicator", "emergency phone", "door zone"],
        objectives: ["Explain how car door and hoistway door open together", "Name door types and door parts", "Explain interlock, door zone and light curtain", "Describe position and communication systems"],
        explain: [
          "Ask a mechanic what breaks most often, and you'll hear: the doors. No wonder. A busy elevator opens and closes them several hundred thousand times a year. They're touched, kicked and blocked with carts.",
          "### Two doors, one drive",
          "Every opening has two doors: the **car door** travels with the car, and a **hoistway door** hangs at each floor. Only the car door has a motor, the **door operator** on top of the car. When the car stands at the floor, a metal blade on the car door (**clutch** or vane) takes hold of the rollers on the hoistway door. It unlocks the door and pulls it along.",
          trade`
            size 460 240
            box 70 20 320 30 "header with track and hangers" soft
            box 100 56 128 134 "panel"
            box 232 56 128 134 "panel"
            arrow 214,164 126,164 orange
            arrow 246,164 334,164 orange
            thick 70,196 390,196
            text 230 220 "sill with grooves"
            title Center-opening doors: both panels run apart
          `,
          "| Part | What it does |\n|---|---|\n| **Hanger and track** | the door hangs on rollers, like a sliding door |\n| **Sill** | the threshold with a groove that guides the door. Dirt in it is a classic fault |\n| **Interlock** | locks the hoistway door and reports electrically that it's closed **and** locked |\n| **Car door contact** | reports that the car door is closed |\n| **Closer** | a spring or weight that closes the hoistway door by itself |\n| **Light curtain** | many invisible beams that notice people and things |",
          "Door types: **center-opening** is the fastest. **Side-opening** (one or two speed) needs less width for the same opening.",
          "### Door zone",
          "Doors may be opened by the operator only in the **door zone**, a few inches above and below the floor. Everywhere else, a **restrictor** keeps the car door from being pulled open far. Codes also limit how hard and how fast a door may close, so that it doesn't hurt anybody.",
          "### Signals",
          "- **Hall call:** you press up or down at the floor. **Car call:** you press a floor inside.\n- **Hall lantern:** shows which car comes and which way it will go on.\n- **Position indicator:** shows the floor.\n- **Load weighing:** notices a full or overloaded car.",
          "### Communication",
          "Every passenger elevator needs a way to call for help in both directions, day and night. Newer rules also want text and picture communication for people who can't hear or speak. Whoever answers has to know the building and the car."
        ],
        why: "Most service calls are about doors. A mechanic who understands them completely solves the greatest part of all problems.",
        safety: "Never pull at an elevator door, not even when it's stuck, and never help trapped people out yourself. Behind the door may be an open hoistway. Call the emergency number in the car or the fire department.",
        terms: [["Door operator", "The motor drive for the doors, on the car"], ["Interlock", "Lock with an electric contact at the hoistway door"], ["Clutch", "The part of the car door that takes the hoistway door along"], ["Door zone", "The small area around the floor where doors may open"], ["Light curtain", "Invisible beams across the doorway"], ["Hall lantern", "The arrow light above or beside the door"]],
        worked: [
          { title: "door time in a day", text: "An elevator makes 600 stops a day. Opening takes 2.5 s, closing 3.5 s, and it stands open for 5 s.", steps: ["One stop: `2.5 + 5 + 3.5 = 11 s`.", "`600 × 11 = 6,600 s = 110 min`.", "Door cycles per year: `600 × 365 =` **219,000**."] },
          { title: "a door that keeps opening again", text: "The door closes halfway and opens again, over and over.", steps: ["Which signals make it reopen? Open button, light curtain, too much force.", "Look: dirt on the light curtain? Something in the sill? Is the button stuck?", "Three possible causes, all visible from outside. A qualified person checks and fixes them."] }
        ],
        demo: { before: { title: "The door as people see it", text: ["It opens. It closes."] }, after: { title: "What the controller does in that time", text: ["1. Is the car in the door zone, and does it stand still? Then open.", "2. Run fast, then slow down before the end.", "3. Wait. More time if the light curtain sees people.", "4. Close: slow, watching beam and force.", "5. Car door closed? Hoistway door closed **and** locked? Only then may the car move."] },
          notes: ["Step 5 is the most important one of the whole elevator.", "When a car \"doesn't want to go\", it's very often still waiting for step 5."] },
        practice: { text: "Think like the controller.", steps: [
          p("Which door has the motor?", "Only the **car door**. The hoistway door is taken along."), p("Why does the interlock report \"closed\" only when it's locked as well?", "A door that is closed but not locked could be **pushed open**, with nothing behind it."), p("The car stands 3 feet below the floor. May the operator open the door?", "**No**, it's outside the door zone."),
          p("Someone holds the door with a chair for ten minutes. What should the elevator do?", "Sound a buzzer, report a fault and **stay**. Other cars take over its calls."), p("Why does a small stone in the sill stop a whole elevator?", "The door doesn't close completely. The contact doesn't report \"closed\", and the car **must not** move.") ] },
        exercise: { kind: "ladder",
          task: ["Write the logic for a door on a small model.", "- **Open** runs when the car is in the `Zone` and stands `Still`, and either `Button` is pressed or `Beam` is interrupted.\n- **MayRun** is 1 only when the car door is closed (`CarShut`), the hoistway door is locked (`Locked`) and `Open` isn't running."],
          ladder: `title Door logic
in Zone toggle on "Car is in the door zone"
in Still toggle on "Car stands still"
in Button push "Open button"
in Beam toggle "Somebody in the doorway"
in CarShut toggle on "Car door closed"
in Locked toggle on "Hoistway door locked"
rung ? -> Open
rung ? -> MayRun`,
          rungs: ["Open runs when", "MayRun is 1 when"],
          tests: [
            ["The button opens the door at the floor", [{ wait: 0.1, expect: { Open: 0 } }, { set: { Button: 1 }, wait: 0.1, expect: { Open: 1 } }], "Zone and Still are 1. The button should be enough now."],
            ["A person in the doorway opens it as well", [{ set: { Beam: 1 }, wait: 0.1, expect: { Open: 1 } }], "Button or Beam: put them side by side with |."],
            ["Never between two floors", [{ set: { Zone: 0, Button: 1, Beam: 1 }, wait: 0.1, expect: { Open: 0 } }], "Zone has to be in series with everything. Did you set brackets around the \"or\"?"],
            ["Never while the car is moving", [{ set: { Still: 0, Beam: 1 }, wait: 0.1, expect: { Open: 0 } }], "Still has to be in series too."],
            ["The car may run only when both doors are safe", [{ wait: 0.1, expect: { MayRun: 1 } }, { set: { Locked: 0 }, wait: 0.1, expect: { MayRun: 0 } }, { set: { Locked: 1, CarShut: 0 }, wait: 0.1, expect: { MayRun: 0 } }, { set: { CarShut: 1, Button: 1 }, wait: 0.2, expect: { MayRun: 0 } }], "Three conditions in series: CarShut, Locked and not Open."]
          ],
          hints: ["Write the \"or\" in brackets: (Button | Beam).", "\"And\" is &.", "\"Not running\" is !Open."],
          solution: { rungs: ["(Button | Beam) & Zone & Still", "CarShut & Locked & !Open"], text: "The brackets make sure that zone and standstill count for both reasons to open. In real elevators, door contacts also sit in the safety chain, which works without any program." } },
        quiz: [
          q("Why does the hoistway door open together with the car door?", 1, ["Both have a motor", "Only the car door has one."], ["The clutch on the car door takes its rollers along", "And unlocks it at the same time."], ["A magnet pulls it", "It's a mechanical connection."]),
          q("What does an interlock report?", 0, ["The hoistway door is closed and locked", "Both together."], ["The car is at the floor", "That's a position sensor."], ["Somebody stands in the door", "That's the light curtain."]),
          q("You're stuck in an elevator. What's right?", 2, ["Pry the door open and climb out", "That's how people fall into the hoistway."], ["Jump to make it move", "It doesn't help."], ["Press the alarm, stay calm, wait for trained people", "The car is the safest place now."]),
          q("The car doesn't start, although the door looks closed. What's the most likely reason?", 1, ["The motor is worn out", "Possible, but rare."], ["A door contact doesn't report \"closed and locked\"", "Dirt in the sill is enough."], ["The ropes slip", "Then the motor would be running."])
        ],
        project: { title: "Door study", brief: ["Study doors like a professional, from the data of a busy elevator. Somebody else has done the watching.", "| Cycle | Opening | Waiting | Closing | Note |\n|---|---|---|---|---|\n| 1 | 2.1 s | 4.0 s | 3.0 s | |\n| 2 | 2.1 s | 4.0 s | 3.1 s | |\n| 3 | 2.2 s | 9.5 s | 3.0 s | somebody stepped in late, the door opened again |\n| 4 | 2.1 s | 4.0 s | 4.6 s | scraping sound |\n| 5 | 2.1 s | 4.1 s | 4.9 s | scraping sound, small stones in the sill |"], steps: ["Calculate the average of each column.", "Which device noticed the person in cycle 3? What happens step by step?", "What changed in cycles 4 and 5? What's the likely cause?", "How urgent is it? Would you take the elevator out of service?", "Try the doors of the [elevator simulator](#/lesson/elevator-mechanics/elevator-control/2). Which steps do you recognize?", "Write three sentences about what a mechanic would check first in maintenance, and why."] },
        summary: ["The car door has the motor, the hoistway door is taken along.", "The interlock reports closed and locked. Without it, nothing moves.", "Doors open only in the door zone.", "Doors cause the most service calls."],
        resources: [["US Access Board: elevators", "https://www.access-board.gov/ada/guides/chapter-4-elevators-and-platform-lifts/", "what elevators need so that everybody can use them"]]
      },
      // ------------------------------------------------------------ 6.4
      {
        id: "elevator-control", stage: "Advanced", title: "How the control thinks",
        goal: "Follow a ride through all its steps, and explain how calls are collected and shared between cars.", minutes: 50,
        words: ["elevator control", "dispatching", "collective control", "floor selection", "position feedback", "leveling", "motion profile", "group control", "destination dispatch", "inspection"],
        objectives: ["Describe the sequence of a ride", "Explain collective control", "Explain position feedback and leveling", "Calculate trip times", "Compare simple dispatching rules"],
        explain: [
          "A ride feels simple. Behind it is a chain of small steps, and each has a condition. Whoever knows the chain can say at which step it stopped.",
          "1. **A call comes in.** It's stored, and the lamp in the button shows that.\n2. **Direction.** Is the call above or below?\n3. **Doors close.** Car door contact and interlocks report.\n4. **The safety chain is complete.** Only then can the brake open and the motor get power.\n5. **Start.** The drive holds the load, the brake opens, the car speeds up gently.\n6. **Run.** The encoder counts, the controller always knows where it is.\n7. **Slow down.** At the right distance before the floor.\n8. **Leveling.** The last inches, slowly, until sensors report \"exact\".\n9. **Brake closes, doors open.** The call is deleted.",
          chart({ title: "Speed during a ride of 14 seconds", x: { label: "Time", unit: "s", max: 14 }, y: { label: "Speed", unit: "ft/min", max: 450 }, lines: [{ name: "Speed", of: (t) => { const s = (v) => { const u = Math.min(1, Math.max(0, v)); return u * u * (3 - 2 * u); }; return 400 * s(t / 3.5) * (t < 9 ? 1 : 1 - 0.95 * s((t - 9) / 3.2)) * (t > 13.4 ? Math.max(0, (14 - t) / 0.6) : 1); } }] }),
          "The soft curves at the start and the end aren't an accident. People don't feel speed, but they feel **changes** of acceleration, called **jerk**.",
          "### Collecting calls",
          "The simplest rule would be: first come, first served. The car would zigzag through the building. **Collective control** is better: keep going in one direction, stop at every call in that direction, and turn around only when nobody is left ahead.",
          "A call \"down\" on floor 6 is not served by a car on its way up, unless it's the highest call. That's why you should press only the button for the direction you want.",
          "### Several cars",
          "A **group controller** decides which car takes which call. It estimates for each car how long it would need. In the morning it sends free cars to the lobby. With **destination dispatch**, you type your floor in the lobby, and the system puts people with the same floors into the same car.",
          "### Special modes",
          "**Independent service** lets one person use a car alone, for example for moving furniture. **Firefighters' operation** brings cars to a safe floor and stops taking calls. **Inspection** lets trained mechanics move the car slowly under their own control. The keys for these modes belong to those who are trained for them."
        ],
        why: "\"It doesn't move\" can have a hundred reasons. \"It has the call, the doors are closed, but the chain isn't complete\" has only a few.",
        terms: [["Hall call", "A call from a floor, with a direction"], ["Car call", "A floor chosen inside the car"], ["Leveling", "The slow, exact arrival at the floor"], ["Jerk", "How fast the acceleration changes"], ["Collective control", "Serve all calls in one direction, then turn"], ["Dispatching", "Choosing which car takes which call"]],
        worked: [
          { title: "in which order?", text: "The car stands at floor 1 and goes up. Car calls: 4 and 9. Hall calls: 6 up, 7 down.", steps: ["Going up: 4, then 6 (same direction), then 9.", "7 wants down, so the car passes it.", "At 9 nothing is above, so it turns. On the way down it takes 7.", "Order: **4, 6, 9, 7**."] },
          { title: "round trip", text: "1 to 9 and back, 12 ft per floor, 400 ft/min. Six stops of 10 s each. Speeding up and slowing down cost 2 s per stop.", steps: ["Distance: `2 × 8 × 12 = 192 ft`, at 400 ft/min that's `28.8 s`.", "Stops: `6 × (10 + 2) = 72 s`.", "Together about **101 s**. The stops take far more time than the ride."] }
        ],
        demo: { text: "Your own elevator. Press hall buttons and car buttons, watch the steps, and then try the simulated faults.", elevator: { floors: 5, faults: true },
          notes: ["Press \"down\" on floor 3 while the car goes up to 5. It passes, and picks you up on the way back.", "With a fault in the safety chain nothing moves, no matter how many calls there are."] },
        practice: { text: "Say at which of the nine steps it hangs.", steps: [
          p("The button lights up, the door closes, opens again, closes again.", "**Step 3.** The doors aren't reported closed and locked, or something is in the beam."), p("Doors are closed, you hear the brake click, the motor hums, but it doesn't start.", "**Step 5.** Brake not fully open, or the drive has a problem."), p("The car stops 2 inches too high.", "**Step 8**, leveling."),
          p("Car at 5, going down. Hall calls: 3 up, 2 down. Car call: 1. In which order?", "**2, 1, then 3.** The call \"3 up\" waits until it comes back up."), p("Why does the group controller send empty cars to the lobby in the morning?", "Because that's where most people **arrive**. It shortens the wait.") ] },
        exercise: { kind: "numbers", task: ["One car with collective control stands at floor **2** and starts **up**. Car calls: **8** and **5**. Hall calls: **6 up**, **4 down**, **9 down**. Floors are **11 ft** apart, the speed is **330 ft/min**."],
          fields: [n("First stop", "floor", 5, "Lowest call above that fits the direction up"), n("Second stop", "floor", 6, "6 wants up."), n("Highest stop, where it turns", "floor", 9, "9 is the last call above."), n("Last stop", "floor", 4, "On the way down"), n("Whole way from floor 2 to the last stop", "ft", 132, "7 floors up, 5 floors down"), n("Time for it at full speed", "s", 24, "132 ÷ 330 × 60")],
          hints: ["Order: up first, all that fit. Then turn.", "2 to 9 is 7 floors, 9 to 4 is 5 floors.", "0.4 minutes"],
          solution: "The order is 5, 6, 8, 9, 4.\n1. **5**\n2. **6**\n3. **9**\n4. **4**\n5. 12 × 11 = **132 ft**\n6. 0.4 min = **24 s**" },
        quiz: [
          q("You want to go down and press both buttons. What do you gain?", 1, ["You get there faster", "The car may come on its way up, and you ride along for nothing."], ["Nothing, and you slow everybody down", "The car stops twice."], ["The cars are shared better", "The controller gets wrong information."]),
          q("When may the brake open?", 0, ["When the safety chain is complete and the drive holds the load", "Never earlier."], ["As soon as somebody presses a button", "The doors could still be open."], ["When the car is full", "The load doesn't decide that."]),
          q("How does the controller know where the car is?", 2, ["From the weight", "That says nothing about the place."], ["From the time", "Too inexact."], ["From the encoder and the sensors at the floors", "One counts, the others correct."]),
          q("What do passengers notice as uncomfortable?", 2, ["High constant speed", "Nobody feels it."], ["A closed door", "No."], ["Sudden changes of acceleration", "That's jerk."])
        ],
        project: { title: "Design an elevator control", brief: ["Write the complete plan for the control of an elevator with four floors. It's the big project of this level."], steps: ["List all inputs and outputs, with the rest state of each input.", "Draw the states: idle, closing, starting, running, leveling, opening, fault.", "Write the conditions for each arrow. Nothing moves without a complete safety chain.", "Decide the rule for collecting calls, and test it with three examples on paper.", "Choose three faults. What does your control do in each one?", "Play it with a friend: one is the controller, one is the building.", "Write two pages that a stranger could understand."] },
        summary: ["A ride has nine steps, each with a condition.", "Collective control: serve one direction, then turn.", "Encoder counts, floor sensors correct.", "Stops take more time than riding."],
        resources: [["PhET simulations", "https://phet.colorado.edu/", "experiments on motion and forces"]]
      },
      // ------------------------------------------------------------ 6.5
      {
        id: "elevator-safety", stage: "Advanced", title: "Safety systems",
        goal: "Explain the layers of safety in an elevator, and what they do in an emergency.", minutes: 45,
        words: ["safety", "safety circuit", "safety chain", "governor", "overspeed", "safeties", "buffer", "final limit", "emergency", "entrapment", "firefighters", "rope gripper"],
        objectives: ["Explain the principle of layers and fail-safe", "Describe what happens step by step at overspeed", "Explain the safety chain", "Say what to do in an emergency, and what not"],
        explain: [
          "In films, elevators fall. In reality, a car hangs on several ropes, and each alone could carry a multiple of its share. And if all of them were gone, the safeties would still stop it. The idea behind it: **never rely on one thing**. There are layers, and each one works without the others.",
          "| Layer | What it notices or does |\n|---|---|\n| **Control** | keeps speed and position, stops at the floor |\n| **Safety chain** | many contacts in series. If one opens, the power for motor and brake is cut |\n| **Brake** | closes by spring force as soon as the power is gone |\n| **Limit switches** | stop the car if it goes past the last floor |\n| **Governor and safeties** | catch the car at overspeed |\n| **Protection against unintended movement** | stops a car that moves with open doors, or upward too fast |\n| **Buffers** | the last cushion in the pit |",
          "### Overspeed, step by step",
          "1. A thin rope runs with the car around the **governor**.\n2. Too fast: a switch at the governor opens the safety chain. Motor off, brake on.\n3. Still too fast: the governor clamps its rope.\n4. The car keeps moving, the rope doesn't. It pulls a lever on the car.\n5. The **safeties** press wedges against the guide rails. The car stops within a short distance.",
          "No electricity, no computer, no hoist rope is needed for that. It's still Otis's idea.",
          "### The safety chain",
          circuit`
            battery 0,0 0,4 B1 24V left
            switch 0,0 3,0 GOV closed
            switch 3,0 6,0 LIMIT closed
            switch 6,0 9,0 STOP closed
            switch 9,0 12,0 DOORS closed
            lamp 12,0 12,4 RUN 480 full=0.05
            wire 0,4 12,4
            title Simplified: governor, limits, stop switches and doors, all in series
          `,
          "All contacts are normally closed or closed in the safe state. A cut wire, a loose screw or an open door all have the same effect: standstill. An elevator that stands still is annoying. One that moves with an open door is deadly.",
          "**A safety contact is never bridged to \"make it run for now\".** If the chain is open, it's doing its job. The task is to find the reason. For certain tests there are strict procedures for trained mechanics, with written rules and a second look. They aren't part of this course.",
          "### In an emergency",
          "- **Trapped people:** they're safer in the car than on any way out. Talk to them, call the elevator company or 911. Only trained people get them out.\n- **Fire:** take the stairs. Smoke detectors send the cars to a safe floor.\n- **Injury:** 911 first, then switch off if you're trained for it, then first aid as far as you've learned it.\n- **Earthquake:** in some regions, sensors stop the car at the nearest floor."
        ],
        why: "Whoever works on elevators is responsible for people who will never know their name. The first thing an interviewer wants to hear is that you understand this.",
        safety: "This lesson explains what the devices do. It gives no instructions for testing, setting or bypassing them. That's work for licensed mechanics under the rules of their state.",
        terms: [["Fail-safe", "A fault leads to the safe state"], ["Safety chain", "Safety contacts in series that cut the power"], ["Overspeed", "More speed than allowed"], ["Final limit", "The last switch behind the highest and lowest floor"], ["Entrapment", "People are stuck in a car"], ["Redundancy", "More than one protection for the same danger"]],
        worked: [
          { title: "how strong are the ropes?", text: "A loaded car of 6,000 lb hangs on 5 ropes, 1:1. Each rope breaks at 14,400 lb.", steps: ["Share of each: `6,000 ÷ 5 = 1,200 lb`.", "Safety factor: `14,400 ÷ 1,200 =` **12**.", "Even a single rope could carry this car more than twice over."] },
          { title: "what a buffer has to do", text: "A buffer slows a car from 5 ft/s to 0 over a way of 1 ft. How strong is the braking?", steps: ["`v² = 2 × a × way`, so `a = 25 ÷ 2 = 12.5 ft/s²`.", "Gravity is 32.2 ft/s². So about **0.4 g**. Uncomfortable, but people survive it.", "At double the speed, the way would have to be four times as long."] }
        ],
        demo: { text: "A safety chain as a model on a battery. RUN means: the motor may get power. Open each contact once.",
          bench: { circuit: code`
              battery 0,0 0,4 B1 9V left
              switch 0,0 3,0 GOV closed
              switch 3,0 6,0 LIMIT closed
              switch 6,0 9,0 STOP closed
              switch 9,0 12,0 DOORS closed
              lamp 12,0 12,4 RUN 90 full=0.9
              wire 0,4 12,4
            `, reads: [["Current in the chain", (c) => c.amps("RUN"), "A"]] },
          notes: ["The chain doesn't know which contact opened. A controller shows it with lamps or codes at each section.", "The machine stands still until **all** of them are closed."] },
        practice: { text: "Which layer works here?", steps: [
          p("The car runs past the top floor by a few inches.", "The **limit switches** open the chain."), p("The motor gets too fast because the drive has a fault.", "First the **governor switch**: motor off, brake on. If that isn't enough, the **safeties**."), p("Power failure in the whole building.", "The **brake** closes by its springs. The emergency light and the phone run on a battery."),
          p("Somebody says: \"The door contact is always acting up, just put a wire across it.\"", "**No.** Say that you won't do that, stop, and tell the responsible person. This wire has killed people."), p("Why does the governor have its own rope?", "It has to work even when the hoist ropes **don't**.") ] },
        exercise: { kind: "circuit",
          task: ["The model of a safety chain stands still: RUN is dark, although all contacts look closed. One of them has a fault. Find it **with the meter**, black probe on G.", "Then decide what's right."],
          bench: { circuit: code`
              battery 0,0 0,5 B1 9V left
              switch 0,0 3,0 GOV closed
              point A 3,0
              switch 3,0 6,0 LIMIT closed
              point B 6,0
              switch 6,0 9,0 STOP closed
              point C 9,0
              switch 9,0 12,0 DOORS closed
              point D 12,0
              lamp 12,0 12,5 RUN 90 full=0.9
              wire 0,5 12,5
              point G 6,5 below
            `, meter: true, quiet: true, faults: { DOORS: "open" },
            controls: [
              { pick: "where", label: "Where is the chain open?", options: [["", "Choose one"], ["GOV", "GOV"], ["LIMIT", "LIMIT"], ["STOP", "STOP"], ["DOORS", "DOORS"], ["RUN", "The lamp RUN"]] },
              { pick: "what", label: "What do you do as an apprentice?", options: [["", "Choose one"], ["bridge", "Bridge the contact, so that the people can ride again"], ["bang", "Close the door a bit harder until it works"], ["report", "Keep it out of service, write down the reading, tell the mechanic"]] }
            ] },
          goals: [
            ["The open contact is found", (c) => c.pick("where") === "DOORS" || (c.pick("where") ? "Compare the voltage before and after this contact." : "Measure A, B, C, D, one after another.")],
            ["The decision is right", (c) => c.pick("what") === "report" || (c.pick("what") === "bridge" ? "Then the car could run with an open door. Never." : c.pick("what") === "bang" ? "It might run for an hour. The reason is still there, and nobody knows about it." : "Choose what you would do.")]
          ],
          hints: ["Voltage at C means: GOV, LIMIT and STOP are fine.", "There's no voltage at D. What lies between C and D?", "Would you let your own family ride?"],
          solution: { settings: { where: "DOORS", what: "report" }, text: "9 V at A, B and C, 0 V at D: the chain is open at DOORS. As an apprentice you keep the elevator out of service, write down what you measured, and tell the mechanic. They find the cause and fix it." } },
        quiz: [
          q("What triggers the safeties at overspeed?", 0, ["The governor, through its rope", "Without electricity."], ["The passengers with a button", "Nobody has to do anything."], ["The controller by radio", "It has to work without a controller."]),
          q("A wire in the safety chain breaks. What happens?", 1, ["Nothing, until the next inspection", "Then it wouldn't be fail-safe."], ["The elevator stands still", "A broken wire acts like an open contact."], ["The elevator falls", "The brake holds it."]),
          q("People are trapped, and one of them panics. What do you do first?", 2, ["Pull the door open", "There may be a gap to the hoistway."], ["Switch the main power on and off", "Never without training."], ["Talk to them calmly and call for trained help", "They're safe in the car."]),
          q("What does \"redundancy\" mean here?", 0, ["Several protections for the same danger", "If one fails, another one works."], ["A part that isn't needed", "In safety, the second one is what counts."], ["A very strong rope", "One strong thing is still only one."])
        ],
        project: { title: "Explain it to a nervous person", brief: ["Many people are afraid of elevators. Whoever can take away that fear with facts has understood the lesson."], steps: ["Write down the three fears you hear most: falling, no air, being crushed.", "Answer each with the devices from this lesson, in simple words.", "Draw one picture for it.", "Explain it to somebody who doesn't like elevators, and note their questions.", "Improve your explanation. Two minutes, no jargon. You'll use it in the interview."] },
        summary: ["Several layers, each independent.", "Governor notices, safeties grip.", "The safety chain is in series: one open contact stops everything.", "Never bridge a safety contact. Trapped people wait for trained helpers."],
        resources: [["OSHA bulletin about a bypassed door contact", "https://www.osha.gov/sites/default/files/publications/SHIB081604.pdf", "a real accident, and why nobody bridges a safety contact"], sites.osha]
      },
      // ------------------------------------------------------------ 6.6
      {
        id: "codes-safety", stage: "Intermediate", title: "Codes, inspections and safety at work",
        goal: "Explain which rules apply, who inspects, and how people protect themselves at work.", minutes: 50,
        words: ["asme a17.1", "csa b44", "code", "osha", "lockout tagout", "loto", "inspection", "license", "jurisdiction", "fall protection", "ppe", "arc flash"],
        objectives: ["Explain ASME A17.1/CSA B44 and who makes it law", "Tell inspections, tests and maintenance apart", "Explain lockout/tagout and fall protection", "Know your rights and duties as an apprentice"],
        explain: [
          "Hardly any machine is regulated as strictly as an elevator. The reason is simple: strangers trust it with their lives, ten times a day, without thinking.",
          "### The code",
          "**ASME A17.1/CSA B44** is the safety code for elevators and escalators in the US and Canada. It describes how they're built, tested, maintained and changed. The newest edition is from 2025. Related documents are **A17.2** (guide for inspections), **A17.3** (existing elevators) and **A17.5** (electrical equipment).",
          "A code is not a law by itself. It becomes one when a state or city adopts it, and each chooses the edition and may change parts. That place is called the **jurisdiction**. The office in charge is the **AHJ**, the authority having jurisdiction. So always ask: which edition applies **here**?",
          "### Inspection, test, maintenance",
          "- **Inspection:** a qualified inspector looks whether everything follows the code. How often, the jurisdiction says.\n- **Test:** a device is tried out under fixed conditions, for example the safeties with a certain load.\n- **Maintenance:** cleaning, adjusting, replacing, by a written plan (**maintenance control program**). Every job is recorded.",
          "Most states also want mechanics to have a **license**.",
          "### OSHA: safety at work",
          "OSHA is the federal agency for safety at work. Three dangers kill in this trade: **falling, being crushed, electricity**.",
          "**Lockout/tagout (LOTO).** Before anyone works on a machine, its energy is switched off and locked, so that nobody can switch it on. The basic order that trained employees follow:",
          "1. Prepare: which energies are there? Also gravity, springs, oil pressure, capacitors.\n2. Tell everybody concerned.\n3. Shut the machine down.\n4. Separate it from its energy.\n5. Put on your **own** lock and tag. One person, one lock, one key.\n6. Release or block stored energy.\n7. **Verify:** try to start it, and test that it's dead.",
          "Switched off but not locked counts as **live**.",
          "**Falls.** OSHA asks for fall protection from 6 feet in construction and from 4 feet in general industry, and at any height above dangerous machines. **PPE** (helmet, glasses, gloves, shoes, harness) is the last layer. It doesn't replace the others.",
          "### Your rights",
          "You may ask for training in a language you understand. You may refuse work that puts you in immediate danger, under certain conditions, and report hazards. Your employer isn't allowed to punish you for that. OSHA's number is 1-800-321-6742."
        ],
        why: "Interviewers don't expect that you know the code. They want to see that you take rules seriously, that you ask, and that you don't touch things you haven't been shown.",
        safety: "Reading about lockout/tagout doesn't allow you to do it. Your employer has to train you for the machine you work on.",
        terms: [["Code", "Technical rules for safety"], ["Jurisdiction", "The state or city whose rules apply"], ["AHJ", "Authority having jurisdiction: the office that decides"], ["LOTO", "Lockout/tagout: switch off, lock, tag, verify"], ["PPE", "Personal protective equipment"], ["Qualified person", "Someone trained who can recognize and avoid the dangers"]],
        worked: [
          { title: "which rule applies?", text: "A colleague from another state says: \"With us, that's inspected every six months.\"", steps: ["Is it the same jurisdiction? No.", "So his rule proves nothing for you.", "Look up the rules of your state or city, or ask the AHJ."] },
          { title: "stored energy", text: "A hydraulic elevator is switched off and locked. Is all energy gone?", steps: ["Electricity: yes, once it's tested.", "Oil under pressure: **no**, as long as the car stands above the lowest point.", "Gravity: **no**, the car could sink. It has to be secured mechanically, as the procedure says.", "That's why step 6 exists."] }
        ],
        demo: { before: { title: "\"Only five minutes\"", text: ["The switch is off. No lock, because it'll be quick.", "A colleague comes, sees the switch and turns it on. He means well.", "The machine starts with a hand in it."] }, after: { title: "One lock, one life", text: ["Off, locked, tagged with name and time. The key is in the pocket of the person who works there.", "Tried to start it: nothing. Tested: dead.", "The colleague sees the lock and calls first."] },
          notes: ["The lock costs 30 seconds.", "Nobody removes somebody else's lock. There's a fixed procedure for exceptions."] },
        practice: { text: "What's right?", steps: [
          p("Who decides which edition of the code applies in your city?", "The **jurisdiction**: state, county or city."), p("Three people work on one machine. How many locks?", "**Three.** Each person uses their own."), p("The mechanic says: \"The power's off, go ahead.\" You see no lock.", "Ask kindly and **don't begin**. Off without a lock counts as live."),
          p("Is an OSHA 10-hour card a certificate for a profession?", "**No.** It shows that you attended a safety course. It's a good sign in an application, though."), p("You work 5 feet above the floor on a construction site. Next to you is an open machine with turning parts.", "Protection is needed. Above **dangerous machines**, height doesn't matter.") ] },
        exercise: { kind: "written", minWords: 110,
          task: ["It's your second week. The mechanic is on the phone. A building manager asks you to \"quickly\" reset an elevator that stopped, because a wheelchair user is waiting. You know which switch it is, because you saw it yesterday.", "Write what you **do**, what you **say** to the manager and to the person in the wheelchair, and **why**."],
          checklist: ["I don't switch anything on my own.", "I explain politely why not, in simple words.", "I get the mechanic, and I say what I've seen.", "I help the person who's waiting, for example with another elevator or a chair for company.", "I name at least one danger that I can't rule out."],
          hints: ["An elevator stops for a reason. Do you know it?", "What does the person in the wheelchair need right now, besides an elevator?"],
          sample: ["**What I do:** I don't touch the switch. I put myself in front of the doors so that nobody else tries, and I get the mechanic off the phone.", "**To the manager:** \"I understand that it's urgent. I'm an apprentice and I'm not allowed to switch it on. It stopped for a reason, and we don't know it yet. If a door contact is open, somebody could fall. The mechanic is here in two minutes.\"", "**To the person waiting:** \"I'm sorry. We're looking at it right now. Is there another elevator here that I can take you to? If not, I'll stay with you and tell you every few minutes how it's going.\"", "**Why:** a stopped elevator is safe, a wrongly started one isn't. I would only be guessing. Two minutes of waiting are nothing against an accident, and my mechanic has to be able to trust that I don't do anything on my own."] },
        quiz: [
          q("When does ASME A17.1 become law?", 1, ["When it's printed", "ASME writes standards, not laws."], ["When a jurisdiction adopts it", "And it chooses the edition."], ["Never", "In most places it is adopted."]),
          q("What comes right after you've put on your lock?", 0, ["Release stored energy, then verify", "Trying to start it and testing are part of it."], ["Begin to work", "Two steps are missing."], ["Give the key to the boss", "The key stays with you."]),
          q("From which height does OSHA ask for fall protection in construction?", 1, ["10 feet", "Much earlier."], ["6 feet", "In general industry it's 4 feet."], ["20 feet", "Much earlier."]),
          q("What is a maintenance control program?", 2, ["Software for the motor", "No."], ["The yearly inspection", "That's done by an inspector."], ["The written plan for maintenance and its records", "What, how often, by whom."])
        ],
        project: { title: "The rules in your state", brief: ["Find out what really applies where you live. In an interview, almost nobody can answer this."], steps: ["Search for your state's elevator safety office (often in the department of labor or buildings).", "Which edition of ASME A17.1 is in force?", "Does a mechanic need a license, and what are the conditions?", "How often are elevators inspected?", "What does the inspection certificate in an elevator look like? Find a picture, and name the date and the authority on it.", "Write half a page with links and the date of your search."] },
        summary: ["A17.1/B44 is the code. The jurisdiction makes it law and picks the edition.", "Inspection checks, test tries out, maintenance takes care.", "Off without a lock counts as live. One person, one lock.", "Falls, crushing and electricity are the three great dangers. You may always ask and always stop."],
        resources: [["ASME A17.1/CSA B44", "https://www.asme.org/codes-standards/find-codes-standards/safety-code-for-elevators-and-escalators", "the page of the publisher"], ["OSHA: control of hazardous energy", "https://www.osha.gov/control-hazardous-energy", "lockout/tagout"], ["OSHA: fall protection", "https://www.osha.gov/fall-protection", ""], sites.osha]
      }
    ]
  });
})();
