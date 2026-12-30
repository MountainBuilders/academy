// level-2.js = Elevator Mechanics, level 2: physics, machines and motors (modules 7 to 10 of the curriculum), plus tools,
// because the real aptitude test asks about general tool knowledge.
(() => {
  const { q, n, p, sites } = MB.write;
  const { lessonTrade: trade } = MB;

  MB.addLevel("elevator-mechanics", {
    title: "Physics and mechanics",
    text: "Why things move, and how machines make small forces big. A third of the real aptitude test is about levers, gears, pulleys and hydraulics.",
    skills: ["Force, work, energy and power", "Levers, pulleys and hydraulics", "Gears, torque, bearings and shafts", "Electric motors", "Mechanical reasoning with drawings", "Hand tools and measuring tools"],
    project: "gears-torque",
    lessons: [
      // ------------------------------------------------------------ 2.1
      {
        id: "physics", stage: "Beginner", title: "Force, motion, energy and power",
        goal: "Explain and calculate the forces and the energy in a moving elevator.", minutes: 45,
        words: ["physics", "force", "mass", "weight", "gravity", "velocity", "acceleration", "energy", "work", "power", "friction", "horsepower"],
        objectives: ["Tell mass and weight apart", "Use force = mass × acceleration", "Calculate speed and acceleration", "Calculate work, energy and power", "Explain what friction does, good and bad"],
        explain: [
          "A **force** is a push or a pull. It has a size and a direction. If all forces on a thing cancel out, it stays still or keeps moving at the same speed. If one side is stronger, the thing speeds up, slows down or turns.",
          "### Mass and weight",
          "**Mass** is how much matter there is, in kilograms. **Weight** is the force with which the Earth pulls on it. On the Moon, your mass stays the same and your weight drops to about a sixth. In the metric system: `weight = mass × 9.81`, in newtons. In the US, a pound (lb) in daily work means the force.",
          "### Speed and acceleration",
          "**Velocity** is speed with a direction: 300 ft/min up. **Acceleration** says how fast the velocity changes: `a = change of speed ÷ time`. Slowing down is acceleration too, only the other way.",
          "**Newton's second law:** `force = mass × acceleration`, or `F = m × a`. Twice the mass needs twice the force for the same start.",
          "You feel it in an elevator. When the car starts upward, the floor has to carry you and speed you up as well. You feel heavier. When it brakes on the way up, you feel lighter.",
          trade`
            size 420 200
            box 60 40 90 120 "car" soft
            arrow 105,40 105,8 "rope 3,400 lb" orange
            arrow 105,160 105,194 "weight 3,000 lb" blue
            text 300 80 "The rope pulls with" 
            text 300 102 "400 lb more than the weight."
            text 300 134 "So the car speeds up."
          `,
          "### Work, energy, power",
          "- **Work** is force along a way: `work = force × distance`. Lifting 200 lb by 10 ft is 2,000 foot-pounds (ft·lb).\n- **Energy** is stored work. A raised car has potential energy, a moving car has kinetic energy. Energy never disappears. It turns into another form, often into heat.\n- **Power** is work per time: `power = work ÷ time`. The same job done twice as fast needs twice the power.",
          "One **horsepower** (hp) is 550 ft·lb per second. That's 746 watts.",
          "### Friction",
          "**Friction** is the force that brakes things that rub. `friction = coefficient × force pressing them together`. In a bearing you don't want it: it wastes energy and makes heat. Between rope and sheave, and in a brake, you can't do without it. Most elevators move only because of friction."
        ],
        why: "A counterweight, a brake, a buffer: each is there because of one of these laws. Whoever knows them can explain a machine instead of learning it by heart.",
        terms: [["Force", "A push or pull, in pounds (lb) or newtons (N)"], ["Weight", "The force of gravity on a mass"], ["Acceleration", "Change of velocity per time"], ["Work", "Force × distance, in ft·lb or joules"], ["Power", "Work ÷ time, in horsepower or watts"], ["Friction", "The force that resists sliding"]],
        worked: [
          { title: "power to lift", text: "A hoist lifts 1,100 lb by 20 ft in 10 s. How many horsepower are that?", steps: ["Work: `1,100 × 20 = 22,000 ft·lb`.", "Power: `22,000 ÷ 10 = 2,200 ft·lb per second`.", "In hp: `2,200 ÷ 550 =` **4 hp**. A real motor needs more, because of losses."] },
          { title: "a start in metric units", text: "A car with a mass of 1,500 kg speeds up from 0 to 2 m/s in 2.5 s. Which extra force does that take?", steps: ["Acceleration: `2 ÷ 2.5 = 0.8 m/s²`.", "Force: `1,500 × 0.8 =` **1,200 N**. This comes on top of the weight."] }
        ],
        demo: { text: "What does the motor really have to lift? An empty car weighs 3,000 lb and carries 1,000 lb of people. 100 ft up in 20 s.",
          before: { title: "Without a counterweight", text: ["Lift: `4,000 lb`", "Work: `4,000 × 100 = 400,000 ft·lb`", "Power: `400,000 ÷ 20 ÷ 550 = 36.4 hp`"] }, after: { title: "With a counterweight of 4,000 lb", text: ["Both sides weigh the same.", "Lift: `0 lb`", "The motor only needs power for speeding up and for friction."] },
          notes: ["The counterweight goes down while the car goes up, and gives its energy to the car.", "That's why nearly all tall elevators have one."] },
        practice: { text: "First the formula, then the numbers, then the unit.", steps: [
          p("You push a crate with 40 lb over 15 ft. How much work is that?", "`40 × 15 =` **600 ft·lb**."), p("A car goes from 0 to 500 ft/min in 4 s. What's its acceleration, in ft/min per second?", "`500 ÷ 4 =` **125 ft/min per second**."),
          p("Why do you feel lighter when an elevator starts to go down?", "The floor speeds up downward, away from you. It pushes less against your feet."), p("You carry a box level across the room. How much work do you do against gravity?", "**None.** The box doesn't get higher. Your muscles still get tired, but that's biology."), p("Name one place in an elevator where friction is wanted, and one where it isn't.", "Wanted: brake, or rope on the sheave. Not wanted: bearings, rollers on the guide rails.") ] },
        exercise: { kind: "numbers", task: ["A small freight lift raises **880 lb** by **30 ft** in **24 s**. There's no counterweight. 1 hp = 550 ft·lb per second."],
          fields: [n("Work", "ft·lb", 26400, "Force × distance"), n("Power", "ft·lb per s", 1100, "Work ÷ time"), n("Power in horsepower", "hp", 2, "÷ 550"), n("Power in watts", "W", 1492, "1 hp = 746 W"), n("Horsepower, if it had to do it in 12 s", "hp", 4, "The same work in half the time")],
          hints: ["880 × 30", "26,400 ÷ 24 = 1,100", "Half the time, twice the power."],
          solution: "1. 880 × 30 = **26,400 ft·lb**\n2. 26,400 ÷ 24 = **1,100**\n3. 1,100 ÷ 550 = **2 hp**\n4. 2 × 746 = **1,492 W**\n5. **4 hp**" },
        quiz: [
          q("An elevator goes up at a steady 400 ft/min. How big is the force of the rope, compared with the weight of the car?", 1, ["Bigger", "Then it would keep getting faster."], ["Equal", "Steady speed means that the forces cancel out. (Friction left aside.)"], ["Smaller", "Then it would slow down."]),
          q("What stays the same when you fly to the Moon?", 0, ["Your mass", "You're made of just as much matter."], ["Your weight", "The Moon pulls less."], ["Both", "Weight depends on gravity."]),
          q("Two workers carry equal loads up the same stairs. One needs half the time. What is different?", 2, ["The work", "Same force, same height, same work."], ["The energy", "It's equal to the work."], ["The power", "Half the time, twice the power."]),
          q("Where does the energy of a moving car go when a brake stops it?", 1, ["It disappears", "Energy never disappears."], ["Into heat", "Friction warms the brake."], ["Into the ground", "The brake sits at the machine."])
        ],
        project: { title: "Forces in the elevator", brief: ["In an elevator, you feel physics on your own body. Here you work out what you'd feel, with a person of 160 lb on a scale."], steps: ["The car starts upward with 3 ft/s². Calculate what the scale shows. (`g = 32 ft/s²`)", "It moves at a steady speed. What does the scale show now, and why?", "It slows down before the top floor with 3 ft/s². Calculate the scale again.", "Do the same for the way down.", "Draw a line of the trip up: time across, speed up. Mark where the acceleration is up, zero and down.", "Explain in three sentences why people feel heavier at one moment and lighter at another."] },
        summary: ["Equal forces: no change. Unequal forces: acceleration, F = m × a.", "Work = force × distance. Power = work ÷ time.", "Energy only changes its form.", "Friction is a waste in bearings and a must in brakes."],
        resources: [sites.khan("science/physics", "Physics"), sites.physics]
      },
      // ------------------------------------------------------------ 2.2
      {
        id: "levers-pulleys", stage: "Beginner", title: "Levers, pulleys and hydraulics",
        goal: "Work out how much force a lever, a pulley system or a hydraulic press saves.", minutes: 50,
        words: ["simple machines", "lever", "fulcrum", "pulley", "mechanical advantage", "hydraulics", "pressure", "psi", "inclined plane", "block and tackle"],
        objectives: ["Name the simple machines", "Calculate levers", "Count the ropes in a pulley system", "Calculate pressure, force and area in hydraulics", "Explain why nothing is free"],
        explain: [
          "Simple machines trade force for distance. You push with less force, but over a longer way. The work stays the same. Nobody has ever built a machine that gives you more work than you put in.",
          "The classic simple machines are the lever, the wheel and axle, the pulley, the ramp (inclined plane), the wedge and the screw.",
          "### Levers",
          trade`
            size 440 190
            thick 40,110 400,110
            fulcrum 130 113
            weight 45 62 60 46 "300 lb"
            arrow 385,40 385,104 "100 lb" left orange
            dim 75,160 130,160 "2 ft"
            dim 130,160 385,160 "6 ft"
            title The point where a lever turns is called the fulcrum
          `,
          "In balance, both sides have the same product: `weight × its distance = force × its distance`. Here `300 × 2 = 100 × 6`. Distances are always measured from the fulcrum.",
          "### Pulleys",
          "A single pulley fixed to the ceiling saves nothing. It only changes the direction: you pull down, the load goes up. A pulley that moves **with the load** halves the force, because two ropes share it.",
          trade`
            size 440 230
            hatch 20,20 420,20 left
            pulley 90 60 24 ""
            line 90,20 90,60
            rope 66,60 66,150
            weight 41 150 50 40 "100"
            rope 114,60 114,150
            arrow 114,150 114,196 "100 lb" orange
            text 80 222 "1 rope holds the load"
            rope 268,20 268,120
            pulley 292 120 24 ""
            line 292,120 292,150
            weight 262 150 60 40 "100"
            rope 316,120 316,70
            arrow 316,70 316,34 "50 lb" orange
            text 300 222 "2 ropes hold the load"
          `,
          "**The rule:** count the ropes that hold up the moving part. That's the mechanical advantage. With 4 ropes, you pull with a quarter of the force and need four times as much rope.",
          "Many elevators are **roped 2:1** like the right picture: the ropes run at twice the speed of the car, and each carries half.",
          "### Hydraulics",
          "Liquids can't be squeezed. If you press on them in one place, the pressure is the same everywhere. `pressure = force ÷ area`, in pounds per square inch (psi). So `force = pressure × area`.",
          trade`
            size 440 210
            fill 60,110 110,110 110,170 290,170 290,110 390,110 390,196 60,196 soft blue
            line 60,80 60,196 390,196 390,80
            line 110,80 110,170 290,170 290,80
            box 60 94 50 16
            box 290 94 100 16
            arrow 85,22 85,92 "50 lb" orange
            arrow 340,92 340,22 "500 lb" orange
            text 85 128 "2 sq in" small
            text 340 128 "20 sq in" small
            title 50 lb ÷ 2 sq in = 25 psi. And 25 psi × 20 sq in = 500 lb.
          `,
          "The price: when the small piston goes down 10 in, the big one rises only 1 in."
        ],
        why: "The official study guide shows exactly these pictures. And in the shaft they're everywhere: ropes over sheaves, hydraulic jacks, levers in every brake.",
        terms: [["Fulcrum", "The point where a lever turns"], ["Mechanical advantage", "Load ÷ force: how many times the machine helps"], ["Sheave", "A wheel with grooves for ropes (say: shiv)"], ["Pressure", "Force on each square inch, in psi"], ["Block and tackle", "Several pulleys with one rope"]],
        worked: [
          { title: "a pry bar", text: "A bar is 60 in long. The fulcrum is 6 in from the end, under a machine of 900 lb. Which force do you need at the other end?", steps: ["Your side: `60 − 6 = 54 in`.", "`900 × 6 = F × 54`.", "`F = 5,400 ÷ 54 =` **100 lb**."] },
          { title: "a hydraulic elevator", text: "The car with its load weighs 6,000 lb. The plunger has an area of 40 sq in.", steps: ["`pressure = 6,000 ÷ 40 =` **150 psi**.", "With a plunger of 20 sq in it would be 300 psi: half the area, twice the pressure."] },
          { title: "a tackle with four ropes", text: "You want to lift 480 lb by 5 ft.", steps: ["Force: `480 ÷ 4 =` **120 lb** (without friction).", "Rope to pull: `5 × 4 =` **20 ft**.", "Check the work: `480 × 5 = 2,400` and `120 × 20 = 2,400`."] }
        ],
        demo: { text: "Move the fulcrum of an 8 ft lever. The load of 400 lb hangs on the left end.",
          explorer: { sliders: [{ id: "at", label: "Fulcrum, distance from the load", min: 1, max: 6, step: 0.5, value: 2, show: (v) => `${v} ft` }],
            chart: ({ at }) => ({ x: { label: "Distance of the fulcrum from the load", unit: "ft", max: 6 }, y: { label: "Force you need", unit: "lb", max: 1200 }, lines: [{ name: "Force", points: Array.from({ length: 51 }, (_, i) => { const d = 1 + i / 10; return [d, 400 * d / (8 - d)]; }) }], marks: [{ x: at, name: `${at} ft` }] }),
            reads: ({ at }) => [["Force you need", `${(400 * at / (8 - at)).toFixed(0)} lb`], ["Mechanical advantage", ((8 - at) / at).toFixed(1)]],
            say: ({ at }) => (at < 4 ? "The fulcrum is closer to the load, so the lever helps you." : at === 4 ? "In the middle, both sides are equal. The lever saves nothing." : "Now the load has the longer side. You need more force than its weight, but you move it faster.") },
          notes: ["Close to the load is good for force.", "The curve shoots up on the right. A bad fulcrum makes it harder than lifting by hand."] },
        practice: { text: "Draw a small sketch for each one.", steps: [
          p("40 lb hang 3 ft left of the fulcrum. Where do 60 lb have to sit on the right?", "`40 × 3 = 120`, `120 ÷ 60 =` **2 ft** from the fulcrum."), p("A load hangs on 3 ropes and weighs 270 lb. How hard do you pull?", "`270 ÷ 3 =` **90 lb**."), p("A piston of 5 sq in is under 200 psi. Which force does it have?", "`200 × 5 =` **1,000 lb**."),
          p("Why is a screw a simple machine?", "Its thread is a ramp wound around a rod. A long way around gives a short, strong push forward."), p("A ramp is 12 ft long and 3 ft high. What's its mechanical advantage?", "`12 ÷ 3 =` **4**. A 400 lb cart needs about 100 lb, without friction.") ] },
        exercise: { kind: "numbers", task: ["Three machines, five questions. Leave friction aside."],
          fields: [n("Lever: 360 lb hang 1.5 ft from the fulcrum. Force at 4.5 ft on the other side", "lb", 120, "360 × 1.5 ÷ 4.5"), n("Tackle: 5 ropes hold 650 lb. Force on the rope", "lb", 130, "Divide by the number of ropes."), n("The same tackle: rope to pull for a lift of 6 ft", "ft", 30, "6 × 5"), n("Hydraulics: 60 lb press on 3 sq in. Pressure", "psi", 20, "Force ÷ area"), n("The same pressure on a piston of 45 sq in. Force", "lb", 900, "Pressure × area")],
          hints: ["Both sides of a lever have the same product.", "What you save in force, you pay in distance.", "The pressure is the same everywhere in the liquid."],
          solution: "1. 540 ÷ 4.5 = **120 lb**\n2. 650 ÷ 5 = **130 lb**\n3. **30 ft**\n4. 60 ÷ 3 = **20 psi**\n5. 20 × 45 = **900 lb**" },
        quiz: [
          q("You can't lift a load with a lever. What helps?", 0, ["Move the fulcrum closer to the load", "Then your side gets longer."], ["Move the fulcrum closer to you", "Then your side gets shorter."], ["Take a shorter lever", "That also shortens your side."]),
          q("How much force does this pulley system need for the load of 200 lb?", 1, ["50 lb", "That would take 4 ropes."], ["100 lb", "Two ropes hold the moving pulley, 200 ÷ 2."], ["200 lb", "That's true for one rope."], trade`
            size 260 220
            hatch 40,20 220,20 left
            rope 106,20 106,110
            pulley 130 110 24 ""
            line 130,110 130,142
            weight 100 142 60 40 "200"
            rope 154,110 154,64
            arrow 154,64 154,30 "?" orange
          `),
          q("The big piston has 10 times the area of the small one. The small one goes down 5 in. How far does the big one rise?", 2, ["50 in", "Then you'd gain force and distance. That's impossible."], ["5 in", "The same oil has to fill ten times the area."], ["1/2 in", "10 times the force, a tenth of the way."]),
          q("What does a single pulley on the ceiling do for you?", 0, ["It changes the direction of the pull", "You can use your own weight and stand on the ground."], ["It halves the force", "Only a pulley that moves with the load does that."], ["It doubles the speed", "Rope and load move equally fast."])
        ],
        project: { title: "Build a lever scale", brief: ["Weigh small things with a ruler and coins. A US nickel weighs exactly 5 grams."], steps: ["Lay a ruler over a pencil and balance it.", "Put 3 nickels on one side, 6 cm from the pencil.", "Put an unknown object on the other side and move it until it balances.", "Calculate its weight: `15 g × 6 ÷ its distance`.", "Test it with a thing whose weight you know. How far off are you, in percent?"] },
        summary: ["Lever: weight × distance is equal on both sides.", "Pulleys: count the ropes that hold the moving part.", "Hydraulics: pressure is the same everywhere, force = pressure × area.", "You always pay for force with distance."],
        resources: [sites.phet, sites.khan("science/physics", "Work, energy and simple machines")]
      },
      // ------------------------------------------------------------ 2.3
      {
        id: "gears-torque", stage: "Intermediate", title: "Gears, torque, bearings and shafts",
        goal: "Follow turning force from the motor to the load, and calculate its speed and torque.", minutes: 50,
        words: ["gear", "gear ratio", "torque", "rotation", "bearing", "shaft", "efficiency", "worm gear", "belt", "rpm", "coupling"],
        objectives: ["Calculate torque", "Calculate gear ratios, speed and direction", "Name gear types, bearings and shaft parts", "Calculate efficiency"],
        explain: [
          "**Torque** is turning force. `torque = force × length of the arm`. If you pull with 50 lb on a wrench of 2 ft, that's 100 pound-feet (lb·ft). A longer wrench gives more torque with the same muscle.",
          "### Gears",
          "Two gears that touch turn in **opposite** directions. The smaller one turns faster.",
          trade`
            size 420 200
            gear 130 100 40 "20" cw blue
            gear 240 100 70 "40" ccw
            text 130 170 "drives" small
            text 240 192 "is driven" small
          `,
          "`gear ratio = teeth of the driven gear ÷ teeth of the driving gear`. Here `40 ÷ 20 = 2`, or 2:1. The output turns half as fast, with twice the torque. Again: you win force and lose speed.",
          "**Idler:** a gear in between changes only the direction. Its number of teeth doesn't matter for the ratio.",
          "**Compound:** if two gears sit on one shaft, multiply the ratios. `3:1` followed by `4:1` is `12:1`.",
          "**Belts and chains:** both wheels turn in the **same** direction. If the belt is crossed, they turn in opposite directions. For belts, use the diameters instead of the teeth.",
          "| Gear | Looks like | Good for |\n|---|---|---|\n| Spur | straight teeth | simple and cheap, but loud |\n| Helical | slanted teeth | quiet, strong |\n| Bevel | cone | turning a corner, 90° |\n| Worm | screw and wheel | big ratio in one step. Older elevator machines use it |\n| Planetary | small gears around a middle one | much torque in little space |",
          "### Shafts and bearings",
          "A **shaft** carries the rotation. A **key** in a slot (keyway) stops a wheel from slipping on it. A **coupling** joins two shafts. If they aren't in line, that's called **misalignment**. It makes noise, heat and worn bearings.",
          "A **bearing** holds the shaft and lets it turn with little friction. A **sleeve bearing** is a smooth ring with an oil film. **Ball and roller bearings** roll. Too little grease ruins them, and so does too much.",
          "### Efficiency",
          "`efficiency = power out ÷ power in`. The rest becomes heat. In a row of machines, multiply: 90% and 80% give `0.9 × 0.8 = 72%`. A worm gear often reaches only 60 to 85%, a good helical gear more than 95%."
        ],
        why: "\"Which way does gear D turn?\" is the most famous question of all aptitude tests. And in the machine room, noise, heat and vibration nearly always come from these parts.",
        terms: [["Torque", "Turning force: force × arm, in lb·ft"], ["rpm", "Turns per minute"], ["Driver", "The gear that brings the power"], ["Idler", "A gear in between that only changes the direction"], ["Keyway", "The slot for the key between shaft and wheel"], ["Efficiency", "Useful power out ÷ power in"]],
        worked: [
          { title: "speed and torque after a gearbox", text: "A motor turns at 1,750 rpm with 30 lb·ft. The gearbox has 35:1 and an efficiency of 80%.", steps: ["Speed: `1,750 ÷ 35 =` **50 rpm**.", "Torque without loss: `30 × 35 = 1,050 lb·ft`.", "With loss: `1,050 × 0.80 =` **840 lb·ft**."] },
          { title: "direction in a row", text: "Five gears touch each other in a row. The first turns clockwise.", steps: ["Each touch turns the direction around: right, left, right, left, right.", "Odd gears turn like the first one.", "The fifth turns **clockwise**."] }
        ],
        demo: { text: "Choose the teeth of a driven gear. The driver has 20 teeth, 1,200 rpm and 10 lb·ft.",
          explorer: { sliders: [{ id: "teeth", label: "Teeth of the driven gear", min: 10, max: 100, step: 5, value: 40, show: (v) => String(v) }],
            chart: ({ teeth }) => ({ x: { label: "Teeth of the driven gear", min: 10, max: 100 }, y: { label: "Speed", unit: "rpm", max: 2400 }, lines: [{ name: "Speed", points: Array.from({ length: 46 }, (_, i) => [10 + i * 2, 24000 / (10 + i * 2)]) }], marks: [{ x: teeth, name: String(teeth) }] }),
            reads: ({ teeth }) => [["Ratio", `${(teeth / 20).toFixed(2)}:1`], ["Speed", `${(24000 / teeth).toFixed(0)} rpm`], ["Torque", `${(teeth / 2).toFixed(1)} lb·ft`]],
            say: ({ teeth }) => (teeth > 20 ? "Slower and stronger." : teeth === 20 ? "Equal gears: only the direction changes." : "Faster and weaker.") },
          notes: ["Speed × torque stays the same. That product is the power.", "A bicycle does the same when you shift."] },
        practice: { text: "Look at the direction, then at the ratio.", steps: [
          p("You hang 40 lb on a crank of 18 in. How much torque is that, in lb·ft?", "18 in = 1.5 ft. `40 × 1.5 =` **60 lb·ft**."), p("The driver has 15 teeth, the driven gear 60. What's the ratio?", "`60 ÷ 15 =` **4:1**."), p("Between them sits an idler with 30 teeth. What changes?", "Only the direction. The ratio stays **4:1**."),
          p("Two wheels are joined by an open belt. One turns clockwise. And the other?", "**Clockwise** too. Belts keep the direction."), p("A motor takes 10 kW and gives 9 kW. How efficient is it?", "`9 ÷ 10 =` **90%**. 1 kW becomes heat.") ] },
        exercise: { kind: "numbers", task: ["A motor with **1,800 rpm** and **20 lb·ft** drives a gear with **12 teeth**. It turns a gear with **48 teeth**. On the same shaft sits a gear with **10 teeth**, and that one drives a gear with **50 teeth**. Leave losses aside until the last question."],
          fields: [n("First ratio, ... to 1", "", 4, "48 ÷ 12"), n("Ratio of both steps together, ... to 1", "", 20, "Multiply both ratios."), n("Speed of the last gear", "rpm", 90, "1,800 ÷ 20"), n("Torque at the last gear without losses", "lb·ft", 400, "20 × 20"), n("Torque if the whole gearbox has an efficiency of 85%", "lb·ft", 340, "400 × 0.85")],
          hints: ["Driven ÷ driver.", "Gears on the same shaft turn equally fast.", "Speed gets divided, torque gets multiplied."],
          solution: "1. **4**\n2. 4 × (50 ÷ 10) = **20**\n3. 1,800 ÷ 20 = **90 rpm**\n4. 20 × 20 = **400 lb·ft**\n5. **340 lb·ft**" },
        quiz: [
          q("A turns clockwise. How does C turn?", 0, ["Clockwise", "A right, B left, C right."], ["Counterclockwise", "That's B."], ["Not at all", "Three gears in a row turn freely."], trade`
            size 420 170
            gear 90 80 45 "A" cw blue
            gear 184 80 45 "B"
            gear 278 80 45 "C"
          `),
          q("Three gears touch each other in a triangle, each one touching both others. What happens?", 2, ["All turn the same way", "Gears that touch turn against each other."], ["They turn faster", "They don't turn."], ["They lock", "The third would have to turn both ways at once."]),
          q("The machine should pull a heavier load with the same motor. What helps?", 1, ["A smaller driven gear", "That gives speed, not torque."], ["A bigger gear ratio", "More torque, less speed."], ["An idler", "It only changes the direction."]),
          q("A bearing runs hot and hums. Which cause is NOT plausible?", 2, ["Too little grease", "That's a classic."], ["Misaligned shafts", "They press sideways on the bearing."], ["The gear ratio is an even number", "That has nothing to do with heat."])
        ],
        project: { title: "Study a gear train", brief: ["A hand drill turns a slow crank into a fast drill bit. Study it on paper: the big wheel has **60 teeth**, the small one **15 teeth**, and the crank is **4 inches** long.", "Moving gears can crush fingers, so this project needs no machine at all."], steps: ["Draw both wheels from the side, with an arrow for each direction of turning.", "Calculate the ratio. How often does the bit turn when the crank turns once?", "Somebody pushes the crank with 10 lb. Calculate the torque at the crank, in lb·in.", "Calculate the torque at the bit, first without friction, then with 90% efficiency.", "Now swap the wheels. What does the machine win, and what does it lose?", "The bearings run dry. Write down what happens to noise, heat and efficiency.", "Write half a page: where does a gear train win force, where does it win speed, and why never both?"] },
        summary: ["Torque = force × arm.", "Gears that touch turn against each other. Belts keep the direction.", "Ratio = driven ÷ driver. Speed is divided by it, torque multiplied.", "Losses become heat, and efficiencies are multiplied."],
        resources: [sites.engineering, sites.khan("science/physics", "Torque")]
      },
      // ------------------------------------------------------------ 2.4
      {
        id: "motors", stage: "Intermediate", title: "Electric motors",
        goal: "Explain how a motor turns, and choose between types by speed, torque and control.", minutes: 40,
        words: ["motor", "induction motor", "stator", "rotor", "synchronous", "permanent magnet", "vfd", "drive", "encoder", "slip", "nameplate"],
        objectives: ["Explain why a motor turns", "Name the parts and the main types", "Calculate speed, torque and power", "Read a nameplate", "Explain how a drive controls motion"],
        explain: [
          "A motor turns electricity into rotation. It works with magnets: equal poles push each other away, different poles attract. A wire with current is a magnet too, and you can switch it on and off or turn its poles around.",
          "The part that stands still is the **stator**. The part that turns is the **rotor**. The stator makes a magnetic field that runs around in a circle, and the rotor follows it.",
          "| Type | How it works | Where you find it |\n|---|---|---|\n| AC induction motor | The field of the stator creates currents in the rotor. No brushes, very sturdy | pumps, fans, many geared elevators |\n| Permanent magnet synchronous motor | Strong magnets in the rotor follow the field exactly | modern gearless elevators |\n| DC motor | Brushes turn the current around in the rotor | older elevators, toys, car starters |\n| Stepper and servo motor | Moves in exact steps or positions | robots, printers, some door operators |",
          "### Speed",
          "The field of an AC motor turns at the **synchronous speed**: `rpm = 120 × frequency ÷ number of poles`. In the US, the frequency is 60 Hz. With 4 poles that's `120 × 60 ÷ 4 = 1,800 rpm`.",
          "An induction motor always runs a little slower, for example 1,750 rpm. The difference is called **slip**. Without slip there would be no current in the rotor, and no torque.",
          "### Power, torque, speed",
          "`horsepower = torque × rpm ÷ 5,252`. So `torque = hp × 5,252 ÷ rpm`. For the same power, a slow motor needs much more torque. That's why slow gearless machines are so wide.",
          "### Load",
          "The motor takes as much current as the load demands. With more load, it slows down a little and draws more current. If it's blocked, it draws many times its normal current and gets hot. Overload protection has to switch it off.",
          "### Control",
          "A **variable frequency drive** (VFD) changes frequency and voltage, and so the speed. An **encoder** on the shaft reports the real speed and position. The drive compares wanted and real and corrects. That gives the soft start and the exact stop at the floor.",
          "When a heavy side goes down, it turns the motor. Then the motor works as a generator. Modern drives feed this energy back into the building. Older ones turn it into heat in resistors."
        ],
        why: "The motor is the heart of every traction machine, and of the pump in a hydraulic elevator. Its noise, heat and current tell a mechanic how the whole machine is doing.",
        safety: "This lesson is about understanding. Don't open or connect motors that run on wall power. Capacitors can hold a dangerous charge, even when the plug is out.",
        terms: [["Stator", "The part of the motor that stands still"], ["Rotor", "The part that turns"], ["Slip", "How much slower the rotor is than the field"], ["VFD", "Variable frequency drive: controls the speed through the frequency"], ["Encoder", "A sensor that reports turns and position"], ["Nameplate", "The plate with power, voltage, current and speed"]],
        worked: [
          { title: "slip", text: "A 6-pole motor at 60 Hz runs at 1,164 rpm.", steps: ["Synchronous speed: `120 × 60 ÷ 6 = 1,200 rpm`.", "Difference: `1,200 − 1,164 = 36 rpm`.", "Slip: `36 ÷ 1,200 =` **3%**. That's normal."] },
          { title: "torque of two motors with 20 hp", text: "One runs at 1,750 rpm, the other at 175 rpm.", steps: ["Fast: `20 × 5,252 ÷ 1,750 =` **60 lb·ft**.", "Slow: ten times less speed, ten times more torque, **600 lb·ft**.", "The fast one needs a gearbox, the slow one doesn't."] }
        ],
        demo: { text: "A drive changes the frequency of a 4-pole motor.",
          explorer: { sliders: [{ id: "hz", label: "Frequency", min: 5, max: 60, step: 5, value: 30, show: (v) => `${v} Hz` }],
            chart: ({ hz }) => ({ x: { label: "Frequency", unit: "Hz", max: 60 }, y: { label: "Speed of the field", unit: "rpm", max: 2000 }, lines: [{ name: "4 poles", points: [[0, 0], [60, 1800]] }, { name: "6 poles", points: [[0, 0], [60, 1200]] }], marks: [{ x: hz, name: `${hz} Hz` }] }),
            reads: ({ hz }) => [["4 poles", `${hz * 30} rpm`], ["6 poles", `${hz * 20} rpm`]],
            say: ({ hz }) => (hz <= 10 ? "Creeping speed, as just before the floor." : hz < 60 ? "Somewhere in between. The drive can choose any speed." : "Full speed, as if the motor were connected to the network directly.") },
          notes: ["Without a drive, there's only standstill and full speed. That's a jerk for the passengers.", "More poles mean a slower field."] },
        practice: { text: "Calculate or explain.", steps: [
          p("How fast does the field of an 8-pole motor turn at 60 Hz?", "`7,200 ÷ 8 =` **900 rpm**."), p("A nameplate says 1,745 rpm at 60 Hz. How many poles does the motor have?", "The next synchronous speed above it is 1,800, so **4 poles**."), p("A motor hums, doesn't turn and gets hot. What does the current do?", "It's **very high**, because the rotor is blocked. The overload protection should trip."),
          p("Why does a gearless machine have a big diameter?", "It turns slowly, so it needs much torque. A longer arm gives more torque."), p("What does the encoder do?", "It reports speed and position to the drive, so the drive can correct.") ] },
        exercise: { kind: "numbers", task: ["A nameplate says: **15 hp, 60 Hz, 4 poles, 1,755 rpm, efficiency 92%**. 1 hp = 746 W."],
          fields: [n("Synchronous speed", "rpm", 1800, "120 × 60 ÷ 4"), n("Slip, in percent, one decimal", "%", 2.5, "45 ÷ 1,800"), n("Torque at full load, rounded to a whole number", "lb·ft", 45, "15 × 5,252 ÷ 1,755", 0.6), n("Mechanical power in watts", "W", 11190, "15 × 746"), n("Electric power it takes in, rounded to whole watts", "W", 12163, "Power out ÷ efficiency", 5)],
          hints: ["Slip is the difference divided by the synchronous speed.", "15 × 5,252 = 78,780", "The motor takes in more than it gives: divide by 0.92."],
          solution: "1. **1,800 rpm**\n2. 45 ÷ 1,800 = **2.5%**\n3. 78,780 ÷ 1,755 = 44.9, about **45 lb·ft**\n4. 15 × 746 = **11,190 W**\n5. 11,190 ÷ 0.92 = **12,163 W**" },
        quiz: [
          q("Why can't an induction motor reach the speed of its field?", 0, ["Without a difference there's no current in the rotor and no torque", "That difference is the slip."], ["The bearings brake it", "Even with perfect bearings there'd be slip under load."], ["The nameplate forbids it", "A plate describes, it doesn't cause."]),
          q("What does a VFD change to set the speed?", 1, ["The number of poles", "Those are built into the winding."], ["The frequency", "And the voltage along with it."], ["The number of gears", "It's an electronic device."]),
          q("The load of a motor grows. What happens?", 2, ["It turns faster and draws less current", "It's the other way around."], ["Nothing, until it breaks", "Speed and current change right away."], ["It turns slightly slower and draws more current", "The current shows the load."]),
          q("A full car goes down and pulls the motor along. What does the motor do?", 0, ["It works as a generator", "The energy goes back into the building, or into resistors as heat."], ["It stands still", "It's coupled to the sheave."], ["It needs the most power now", "Lifting needs power, going down gives it."])
        ],
        project: { title: "Nameplate hunt", brief: ["Learn to read motors without going near one. Manufacturers show their nameplates online."], steps: ["Search for *motor nameplate* on the website of a manufacturer, and choose four motors of different sizes.", "Write down voltage, frequency, current, power and speed.", "Work out the number of poles and the slip, where possible.", "Calculate the torque of each.", "Order them by torque. Why is the order different from the one by power?"] },
        summary: ["The field runs around in the stator, and the rotor follows.", "rpm = 120 × frequency ÷ poles, minus the slip.", "hp = torque × rpm ÷ 5,252.", "A drive controls the speed with the frequency, and an encoder reports back."],
        resources: [sites.engineering, sites.circuits("alternating-current/chpt-13/introduction-ac-motors/", "AC motors")]
      },
      // ------------------------------------------------------------ 2.5
      {
        id: "mechanical-reasoning", stage: "Advanced", title: "Mechanical reasoning: predict the motion",
        goal: "Look at a drawing and say what moves, which way, and where the force is biggest.", minutes: 45,
        words: ["mechanical reasoning", "mechanical aptitude", "gear train", "prediction", "spatial", "diagram", "center of gravity"],
        objectives: ["Follow motion through a machine step by step", "Compare forces without exact numbers", "Judge balance and stability", "Use a routine for picture questions"],
        explain: [
          "Mechanical questions on a test look like riddles. In truth it's always the same handful of ideas from the last lessons. What you need is a routine.",
          "1. **Find the start.** What is driven, and which way?\n2. **Go from part to part.** Draw a small arrow on each one.\n3. **Ask at each contact:** touching gears turn around, belts keep the direction, crossed belts turn it around.\n4. **Then compare sizes:** longer arm, more ropes, bigger area.\n5. **Test with an extreme.** What if the arm were ten times as long?",
          "### Gears and belts mixed",
          trade`
            size 440 190
            pulley 70 95 26 "A" cw blue
            pulley 200 95 46 "B"
            line 66,69 196,49
            line 66,121 196,141
            gear 300 95 46 "C" ccw
            title A and B share a belt: same direction. B and C touch: C turns the other way.
          `,
          "A is smaller than B, so B turns slower. (B here stands for a belt wheel with a gear on the same shaft.)",
          "### Who carries more?",
          "Two people carry a beam with a load on it. The one closer to the load carries more. If the load sits exactly in the middle, both carry the same.",
          trade`
            size 440 170
            thick 50,90 390,90
            fulcrum 60 93
            fulcrum 380 93
            weight 110 44 60 44 "120"
            text 60 146 "Left: more"
            text 380 146 "Right: less"
          `,
          "### Balance",
          "Every body has a **center of gravity**. As long as it's above the base, the thing stands. Low and wide is stable, high and narrow tips over. That's why heavy things go at the bottom of a cart.",
          "### Liquids, heat, springs",
          "- In water, pressure depends on the depth, not on the width of the tank.\n- Metal gets longer when it's warm. Long rails need a small gap.\n- Two springs next to each other are stiffer than one. Two springs in a row are softer.\n- Heavy and light things fall equally fast when air doesn't matter.",
          "### On the test",
          "You have less than a minute for a question. If you don't have an idea after 40 seconds, mark it, guess, and come back."
        ],
        why: "35 of the 100 questions of the official test belong here. And on a job, this is what people call having an eye for machines. It can be trained.",
        terms: [["Center of gravity", "The point where you can imagine all the weight"], ["Base", "The area between the points a thing stands on"], ["In series", "One behind the other"], ["In parallel", "Next to each other"], ["Expansion", "Getting longer or bigger with heat"]],
        worked: [
          { title: "a beam with two supports", text: "A beam is 10 ft long. A load of 200 lb sits 2 ft from the left support. What does each side carry?", steps: ["Take the left support as the fulcrum. The load turns with `200 × 2 = 400`.", "The right support holds against it, 10 ft away: `400 ÷ 10 = 40 lb`.", "The left one carries the rest: `200 − 40 =` **160 lb**.", "Check: the closer side carries more."] },
          { title: "two belts and a gear", text: "Motor M turns clockwise. An open belt goes to N. N sits on a shaft with a gear that touches gear O. O has a crossed belt to P.", steps: ["N: open belt, same direction, clockwise.", "O: touches, so it turns around, counterclockwise.", "P: crossed belt, turns around again.", "P turns **clockwise**."] }
        ],
        demo: { before: { title: "Guessing by feeling", text: ["\"Seven gears, that's a lot. The last one probably turns left.\""] }, after: { title: "With the routine", text: ["Gear 1 turns right. Every odd gear turns like the first one.", "Seven is odd, so the last one turns right.", "Three seconds, and you're sure."] },
          notes: ["Rules are faster than imagination.", "Odd number of gears: first and last turn the same way."] },
        practice: { text: "Answer before you open. Say your reason out loud.", steps: [
          p("Eight gears in a row. The first turns clockwise. The last?", "Even number: **counterclockwise**."), p("Which wrench loosens a tight bolt more easily, 6 in or 12 in?", "**12 in**. Twice the arm, twice the torque."), p("Two tanks are filled 5 ft high. One is ten times as wide. Where is the pressure at the bottom higher?", "**Equal in both.** Only the depth counts."),
          p("A cart with tools on the top shelf tips easily. Why?", "The center of gravity is high. A small tilt brings it outside of the base."), p("A ball rolls out of a curved pipe on a table. Which way does it go after the end?", "**Straight ahead**, in the direction it had at the exit. Nothing bends its path any more.") ] },
        exercise: { kind: "numbers", task: ["For directions, type **1** for clockwise and **2** for counterclockwise.",
          trade`
            size 440 170
            gear 70 80 32 "16" cw blue
            gear 138 80 32 "16"
            gear 226 80 52 "32"
            gear 330 80 48 "24"
          `, "The numbers on the gears are teeth. The first gear on the left turns **clockwise** at **120 rpm**."],
          fields: [n("Direction of the last gear", "", 2, "Count the touches: 3."), n("Speed of the gear with 32 teeth", "rpm", 60, "16 × 120 ÷ 32"), n("Speed of the last gear", "rpm", 80, "16 × 120 ÷ 24. The ones in between don't matter."), n("A 12 ft beam lies on two ends. 300 lb sit 4 ft from the left end. What does the right end carry?", "lb", 100, "300 × 4 ÷ 12"), n("What does the left end carry?", "lb", 200, "The rest")],
          hints: ["Draw an arrow on every gear.", "Teeth × speed is the same for all gears in a row: 1,920.", "Take the left end as the fulcrum."],
          solution: "1. Right, left, right, left: counterclockwise, **2**\n2. 1,920 ÷ 32 = **60 rpm**\n3. 1,920 ÷ 24 = **80 rpm**\n4. 1,200 ÷ 12 = **100 lb**\n5. 300 − 100 = **200 lb**" },
        quiz: [
          q("Which person carries more?", 0, ["The left one", "The load is closer to the left side."], ["The right one", "The load is further away from that side."], ["Both the same", "Only if the load is in the middle."], trade`
            size 420 160
            thick 40,70 380,70
            weight 80 24 60 44 "150"
            arrow 50,130 50,78 "left" orange
            arrow 370,130 370,78 "right" left orange
          `),
          q("You want a cabinet to stand as safely as possible. What do you do?", 1, ["Heavy things on top", "That raises the center of gravity."], ["Heavy things at the bottom and a wide base", "Low and wide is stable."], ["Make it narrower", "Then it tips sooner."]),
          q("Two wheels are joined by a crossed belt. The left turns clockwise.", 2, ["The right turns clockwise", "That's true for an open belt."], ["The right stands still", "The belt pulls it along."], ["The right turns counterclockwise", "Crossing turns the direction around."]),
          q("A steel rail is installed on a cold morning, tight between two walls. What happens on a hot day?", 0, ["It presses against the walls and can bend", "Steel gets longer with heat."], ["It gets shorter", "Metals grow with heat."], ["Nothing", "On long parts, expansion is easy to measure."])
        ],
        project: { title: "Twenty questions a day", brief: ["Mechanical reasoning grows with practice. This project takes two weeks."], steps: ["Open your [performance page](#/performance/elevator-mechanics) and scroll down to **Aptitude practice**. Do the test \"Mechanical, beginner\" there and write down your score.", "Do ten questions a day. You find them under **More exercises**, at the bottom of step 4 of [this lesson](#/lesson/elevator-mechanics/mechanical-reasoning/4), of [Gears, torque, bearings and shafts](#/lesson/elevator-mechanics/gears-torque/4) and of [Levers, pulleys and hydraulics](#/lesson/elevator-mechanics/levers-pulleys/4).", "For each mistake, write the rule that would have helped.", "Every third day, explain one question to somebody else.", "After two weeks, go back to **Aptitude practice** on your [performance page](#/performance/elevator-mechanics), take \"Mechanical, intermediate\" and compare."] },
        summary: ["Go from part to part and draw arrows.", "Odd number of gears: the last turns like the first.", "The support closer to the load carries more.", "Low and wide is stable."],
        resources: [["NEIEP: study guide of the aptitude test (PDF)", "https://www.neiep.org/wp-content/uploads/2024/08/study-guide-eiat-2024.pdf", "official examples with levers, gears, pulleys and pistons"], sites.phet]
      },
      // ------------------------------------------------------------ 2.6
      {
        id: "tools-measuring", stage: "Beginner", title: "Tools and measuring instruments",
        goal: "Name the common tools, choose the right one, and read calipers, micrometers and torque wrenches.", minutes: 40,
        words: ["tools", "wrench", "socket", "screwdriver", "pliers", "caliper", "micrometer", "torque wrench", "level", "multimeter", "ppe", "hand tools"],
        objectives: ["Name common hand tools and what they're for", "Match wrench and bolt sizes", "Read a caliper and a micrometer", "Handle tools safely"],
        explain: [
          "The page for applicants of the official program names \"general tool knowledge\" next to math and reading. Nobody expects a master. But you should know what a tool is called and what it's for.",
          "| Job | Tool | Watch out |\n|---|---|---|\n| Turn hex bolts | combination wrench, socket with ratchet | exact size, or the corners get round |\n| Turn bolts in awkward places | adjustable wrench | the pull goes toward the movable jaw |\n| Hex sockets | hex keys (Allen) | push them all the way in |\n| Slots, Phillips, Torx | screwdriver | same type, same size as the screw |\n| Hold, bend, cut wire | pliers, diagonal cutters | never use them on nuts |\n| Hold pipes | pipe wrench | it leaves marks |\n| Hit | ball-peen hammer, soft-face hammer | soft face for finished parts |\n| Cut metal | hacksaw, file | teeth point forward |\n| Check level and plumb | spirit level, plumb bob, laser | plumb means exactly upright |\n| Measure electricity | multimeter, clamp meter | rating (CAT) must fit the place |",
          "**Threads:** `3/8-16` means 3/8 inch thick, 16 threads per inch. Metric `M10 × 1.5` means 10 mm thick, 1.5 mm from thread to thread. Right to tighten, left to loosen. **Grade** marks on the bolt head show its strength. A bolt is always replaced by the same grade, never a weaker one.",
          "### Measuring to a thousandth",
          "A **thousandth** of an inch (0.001 in) is about a third of a hair. Mechanics just say \"a thou\".",
          "- **Caliper:** measures outside, inside and depth, usually to 0.001 in.\n- **Micrometer:** measures outside, more exactly. One full turn of the thimble is 0.025 in.\n- **Feeler gauge:** thin blades for gaps.\n- **Dial indicator:** shows movement, for example whether a shaft runs true.",
          "Reading a micrometer means adding three numbers: the last visible number on the sleeve (0.100 each), the small lines after it (0.025 each), and the thimble (0.001 each).",
          "### Torque wrench",
          "It shows or clicks when the set torque is reached. Too loose, and the bolt works itself free. Too tight, and it stretches or breaks. Pull steadily, at the middle of the handle, and stop at the click.",
          "### Safety",
          "Glasses on when anything can fly. No loose sleeves, gloves or rings near turning parts. Pull a wrench toward you instead of pushing it. A tool that can fall gets a lanyard when you work above others. Broken tools get a tag and go out of use."
        ],
        why: "In your first weeks you'll mostly hand over tools, carry, clean and watch. Whoever brings the right wrench at the first call is noticed.",
        terms: [["Combination wrench", "Open on one side, closed ring on the other"], ["Plumb", "Exactly upright"], ["Level", "Exactly horizontal"], ["Thou", "A thousandth of an inch, 0.001 in"], ["PPE", "Personal protective equipment: glasses, gloves, helmet, shoes, harness"], ["Grade", "The strength class of a bolt"]],
        worked: [
          { title: "read a micrometer", text: "The sleeve shows the number 2 and three small lines after it. The thimble stands at 14.", steps: ["Number 2: `0.200`.", "Three small lines: `3 × 0.025 = 0.075`.", "Thimble: `0.014`.", "Together: **0.289 in**."] },
          { title: "a wrench is too small", text: "9/16 doesn't fit over the nut. What is the next size with sixteenths?", steps: ["`9/16`, next: `10/16`.", "Simplified: **5/8**.", "In a typical set, that's the next wrench."] }
        ],
        demo: { before: { title: "\"It'll do\"", text: ["A bolt is stuck. Someone takes pliers, slips off, and rounds the corners. Then a pipe on the wrench for more arm, and the bolt breaks."] }, after: { title: "The right way", text: ["Clean the bolt, choose a six-point socket in the exact size, use penetrating oil and wait.", "Steady pull instead of jerks. If it doesn't give, stop and ask the mechanic."] },
          notes: ["A broken bolt costs hours. Waiting ten minutes costs ten minutes.", "Asking early is a sign of skill."] },
        practice: { text: "Name the tool or read the value.", steps: [
          p("You need to check whether a rail stands exactly upright.", "A **plumb bob**, a level or a laser."), p("What does 1/2-13 on a bolt mean?", "**1/2 inch** thick, **13 threads** per inch."), p("A micrometer shows 0.300 on the sleeve, one small line, and 8 on the thimble.", "`0.300 + 0.025 + 0.008 =` **0.333 in**."),
          p("Which is bigger, 7/16 or 1/2?", "`1/2 = 8/16`, so **1/2**."), p("Why no gloves near a turning shaft?", "The fabric gets caught and pulls the hand in. The same is true for sleeves, rings and long hair.") ] },
        exercise: { kind: "numbers", task: ["Read the instruments and calculate."],
          fields: [n("Micrometer: number 4, two small lines, thimble 21", "in", 0.471, "0.400 + 0.050 + 0.021", 0.0001), n("Caliper: outside 1.250 in, inside 1.000 in. Wall thickness of the pipe", "in", 0.125, "The difference is two walls."), n("A torque of 90 lb·ft is wanted. Your wrench is 1.5 ft long. Force at its end", "lb", 60, "Torque ÷ arm"), n("How many turns does a nut need on a 3/8-16 bolt for 1/2 inch?", "turns", 8, "16 threads on an inch"), n("Shaft 0.998 in, bearing 1.001 in. Gap, in thousandths", "thou", 3, "1.001 − 0.998")],
          hints: ["Small lines on the sleeve are 0.025 each.", "A pipe has a wall on both sides.", "0.001 in is one thou."],
          solution: "1. **0.471 in**\n2. 0.250 ÷ 2 = **0.125 in**\n3. 90 ÷ 1.5 = **60 lb**\n4. 16 ÷ 2 = **8**\n5. **3 thou**" },
        quiz: [
          q("Which tool is best for a stuck hex bolt?", 1, ["Slip-joint pliers", "They round the corners."], ["A six-point socket in the exact size", "It grips all six sides."], ["An adjustable wrench, a bit loose", "Play ruins the corners."]),
          q("What does a dial indicator show?", 0, ["Tiny movements, such as a shaft that wobbles", "Right."], ["Electric current", "That's a clamp meter."], ["The weight of a part", "That's a scale."]),
          q("The manual asks for a grade 8 bolt. You only have grade 5 in the same size.", 2, ["It fits, so it's fine", "The same size doesn't mean the same strength."], ["Use two of them", "There's only one hole, and it's still the wrong part."], ["Don't use it, and get the right one", "The strength belongs to the part."]),
          q("You notice a crack in a hammer handle. What do you do?", 2, ["Work carefully with it", "The head can fly off."], ["Wrap tape around it", "Tape hides the crack."], ["Tag it and take it out of use", "So nobody else grabs it either."])
        ],
        project: { title: "Know the toolbox", brief: ["Learn thirty tools by name until you can name each one without thinking. Pictures are enough for that."], steps: ["Look at the tool department on the website of a hardware store.", "Make thirty cards: picture on the front, name and purpose on the back.", "Sort them: turning, holding, cutting, hitting, measuring, protecting.", "Write on each card what protects the person who uses it: glasses, gloves, ear protection, or nothing special.", "Test yourself, or let somebody test you. Aim for thirty out of thirty.", "Look for a picture of a caliper that shows a measurement, and read it to 0.001 in."] },
        summary: ["The right size and type, or none.", "Micrometer: numbers + small lines × 0.025 + thimble.", "Plumb is upright, level is flat.", "Damaged tools get a tag and go out of use."],
        resources: [["OSHA: hand and power tools", "https://www.osha.gov/hand-power-tools", "rules and dangers"], sites.osha]
      }
    ]
  });
})();
