// physics.js = High School Science, class 3. How to write a class: see the top of js/courses/high-school.js
(() => {
  const { lessonChart: chart } = MB;
  const round = (value, places = 2) => Number(value.toFixed(places));

  MB.schoolClass("high-school-science", {
    id: "physics", title: "Physics", project: "phys-light-modern",
    text: "The rules behind motion, forces, energy, electricity, waves and light. You need Algebra 1 and a little trigonometry.",
    skills: ["Calculating motion and forces", "Using the conservation of energy and momentum", "Working out circuits with Ohm's law", "Explaining waves, light and the atom"],
    resources: [["OpenStax Physics (high school)", "https://openstax.org/details/books/physics", "a complete free textbook"], ["PhET simulations", "https://phet.colorado.edu/en/simulations/filter?subjects=physics", "free experiments on the screen"]]
  }, [
    {
      id: "phys-motion", title: "Motion", goal: "Describe and predict motion with velocity and acceleration.", words: "velocity, speed, acceleration, displacement, vector, free fall, projectile, kinematics, motion graph",
      explain: [
        "**Speed** says how fast, **velocity** says how fast and in which direction. A quantity with a direction is a **vector**.",
        "- Average velocity: `v = Δx / Δt`, in m/s\n- Acceleration: `a = Δv / Δt`, in m/s². It's how fast the velocity changes.",
        "**If the acceleration is constant:**",
        "| You don't need | Formula |\n|---|---|\n| x | `v = v₀ + a·t` |\n| v | `x = v₀·t + ½·a·t²` |\n| t | `v² = v₀² + 2·a·x` |",
        "**Free fall:** without air resistance, everything falls with `g = 9.8 m/s²`, a feather as well as a hammer. An astronaut showed it on the Moon.",
        "On a graph of position over time, the slope is the velocity. On a graph of velocity over time, the slope is the acceleration, and the **area** is the distance.",
        "A thrown ball is two motions at once: steady sideways, and falling downward. They don't influence each other."
      ],
      why: "If you know the braking distance of a car, you'll keep your distance. At double the speed you need four times as far to stop.",
      example: ["**A car goes 20 m/s (about 45 mph) and brakes with 5 m/s². How far until it stops?**", "`v² = v₀² + 2ax`, with v = 0 and a = −5", "`0 = 400 − 10x`, so `x = 40 m`", "At 40 m/s: `0 = 1600 − 10x`, so `160 m`. Double the speed, four times the distance.", "Add the way you drive before your foot reaches the brake: at 20 m/s and 1 second, that's another 20 m."],
      notes: ["Write down what you know, what you want, and pick the formula that has nothing else in it."],
      practice: [["A runner does 100 m in 12.5 s. What is the average speed?", "`100 / 12.5 = 8 m/s`"], ["A stone falls for 2 s. How fast is it?", "`9.8 · 2 = 19.6 m/s`"], ["You throw a ball straight up. What is its acceleration at the top?", "Still 9.8 m/s² downward. Only the velocity is 0 for a moment."]],
      numbers: { task: "Use `g = 9.8 m/s²` and ignore the air.", fields: [["From 0 to 27 m/s in 9 s: acceleration", "m/s²", 3, "27 / 9"], ["Distance in those 9 s", "m", 121.5, "½ · 3 · 81"], ["A stone falls for 3 s: depth of the well", "m", 44.1, "½ · 9.8 · 9", 0.05], ["A ball rolls off a table at 2 m/s and lands after 0.4 s: distance sideways", "m", 0.8, "Sideways nothing speeds it up."], ["Height of that table", "m", 0.784, "½ · 9.8 · 0.16", 0.006]], hints: ["Free fall from rest: ½ · g · t²."], solution: "`3`. `½ · 3 · 81 = 121.5`. `44.1`. `2 · 0.4 = 0.8`. `4.9 · 0.16 = 0.784`." },
      quiz: [
        ["Can something accelerate at constant speed?", "Yes, in a curve || The direction changes, so the velocity changes.", "No || Acceleration is a change of velocity, not only of speed.", "Only in space || Every car in a curve does it."],
        ["You drop a ball and throw another one sideways from the same height. Which lands first?", "Both at the same time || Falling doesn't care about sideways motion.", "The dropped one || It has a shorter path, but both fall equally fast.", "The thrown one || The speed sideways doesn't pull it down."],
        ["What is the slope of a velocity-time graph?", "The acceleration || Change of velocity per time.", "The distance || That's the area.", "The speed || That's the height of the line."]
      ],
      exam: [
        (r, num) => { const a = r.int(2, 6), t = r.int(3, 9), v = r.int(0, 10); return num(`A car drives ${v} m/s and accelerates with ${a} m/s² for ${t} s. What is its speed then?`, v + a * t, [a * t + v * t + 1, v + a + t, a * t - v - 1], `${v} + ${a} · ${t} = ${v + a * t}.`, { unit: "m/s" }); },
        (r, num) => { const a = r.int(1, 5) * 2, t = r.int(2, 9); return num(`Something starts from rest with ${a} m/s². How far does it get in ${t} s?`, a * t * t / 2, [a * t, a * t * t, a * t / 2 + 1], `½ · ${a} · ${t * t} = ${a * t * t / 2}.`, { unit: "m" }); },
        ["Which one is a vector?", "Velocity", ["Speed", "Mass", "Time"], "It has a direction."]
      ],
      build: ["Measure g", "Find the acceleration of gravity with a phone.", ["Film a ball that falls about 2 m next to a tape measure. Make sure nobody stands below", "Count the frames from release to landing and calculate the time", "Calculate `g = 2h / t²`", "Repeat five times and take the average", "Compare with 9.8 and explain the difference"]]
    },
    {
      id: "phys-forces", title: "Forces and Newton's laws", goal: "Find all forces on an object and calculate what it does.", words: "newton, force, inertia, friction, normal force, weight, free body diagram, tension, gravity, centripetal",
      explain: [
        "**Newton's three laws:**",
        "1. Without a net force, things stay at rest or keep going in a straight line at the same speed (**inertia**).\n2. `F = m · a`. The net force makes the acceleration. 1 newton = 1 kg·m/s².\n3. Forces come in pairs. If you push the wall, the wall pushes you, equally hard.",
        "The first step is always a **free body diagram**: draw the object as a box and every force **on** it as an arrow.",
        "| Force | Size |\n|---|---|\n| Weight | `m · g`, always down |\n| Normal force | the surface pushes back, at a right angle |\n| Friction | at most `μ · N`, along the surface |\n| Tension | along the rope |",
        "**Mass** is how much matter you have. It's the same everywhere. **Weight** is a force, and on the Moon it's a sixth.",
        "**Moving in a circle** needs a force toward the center: `F = m·v² / r`. Nothing pulls you outward in a curve. Your body wants to go straight, and the car turns.",
        "**Gravity** acts between all masses: `F = G·m₁·m₂ / r²`. At double the distance, it's a quarter."
      ],
      why: "Seat belts, bridges, rockets and your sports training are all F = ma.",
      example: ["**You push a 20 kg box with 80 N. The friction coefficient is 0.3. How fast does it speed up?**", "Weight `20 · 9.8 = 196 N`, so the normal force is 196 N.", "Friction: `0.3 · 196 = 58.8 N`, against the motion.", "Net force: `80 − 58.8 = 21.2 N`", "`a = 21.2 / 20 = 1.06 m/s²`"],
      notes: ["The two forces of a pair act on *different* objects, so they never cancel."],
      practice: [["A book lies on a table. Which forces act on it?", "Weight down, normal force up. They're equal."], ["A net force of 12 N acts on 4 kg. What is a?", "3 m/s²"], ["Why does a rocket fly in space without air to push against?", "It pushes the gas backward, and the gas pushes the rocket forward."]],
      numbers: { task: "Use `g = 9.8 m/s²`.", fields: [["Weight of a 50 kg person", "N", 490, "50 · 9.8"], ["Net force to give 1,200 kg an acceleration of 2.5 m/s²", "N", 3000, "m · a"], ["Friction on a 10 kg box with μ = 0.4", "N", 39.2, "0.4 · 98", 0.05], ["Acceleration of that box with a push of 59.2 N", "m/s²", 2, "(59.2 − 39.2) / 10", 0.01], ["Force on a 1,000 kg car at 10 m/s in a curve with r = 50 m", "N", 2000, "m · v² / r"]], hints: ["Net force = push minus friction."], solution: "490. 3,000. 39.2. `20 / 10 = 2`. `1000 · 100 / 50 = 2,000`." },
      quiz: [
        ["A car drives straight at a constant 60 mph. What is the net force?", "Zero || No acceleration, no net force. The engine only balances air and friction.", "Forward || Then it would get faster.", "It depends on the mass || With a = 0, m · a is 0 for any mass."],
        ["A truck hits a mosquito. Which one gets the larger force?", "Both the same || The mosquito just has much less mass, so it accelerates enormously.", "The mosquito || The damage is larger, not the force.", "The truck || Third law: equal and opposite."],
        ["What is your mass on the Moon?", "The same as on Earth || Only your weight is smaller.", "A sixth || That's the weight.", "Zero || There is gravity on the Moon."]
      ],
      exam: [
        (r, num) => { const m = r.int(2, 20), a = r.int(2, 9); return num(`A net force of ${m * a} N acts on ${m} kg. What is the acceleration?`, a, [m * a * m, m, m * a - m], `${m * a} / ${m} = ${a}.`, { unit: "m/s²" }); },
        (r, num) => { const m = r.int(2, 9) * 10; return num(`What is the weight of ${m} kg on Earth (g = 9.8 m/s²)?`, m * 9.8, [m, m / 9.8, m * 4.9], `${m} · 9.8 = ${round(m * 9.8)}.`, { unit: "N" }); },
        ["Two planets move to three times the distance. What happens to the gravity between them?", "It's a ninth", ["It's a third", "It's a sixth", "It stays the same"], "1 / 3² = 1/9."]
      ],
      build: ["The friction test", "Measure which shoe grips best.", ["Put a shoe on a board and lift one end slowly until the shoe slides", "Measure the angle. The friction coefficient is the tangent of that angle", "Test three shoes and two surfaces, five times each", "Make a table and a bar chart", "Recommend a shoe for a wet floor, and say how you'd test that safely"]]
    },
    {
      id: "phys-energy", title: "Energy and momentum", goal: "Solve problems with what stays the same.", words: "energy, kinetic, potential, work, power, momentum, impulse, conservation, collision, efficiency",
      explain: [
        "Some quantities never change in total. If you know them, you can skip everything in between.",
        "| Quantity | Formula | Unit |\n|---|---|---|\n| Work | `W = F · d` (along the motion) | joule |\n| Kinetic energy | `½ · m · v²` | joule |\n| Potential energy | `m · g · h` | joule |\n| Power | `P = W / t` | watt |\n| Momentum | `p = m · v` | kg·m/s |",
        "**Conservation of energy:** energy is never made or destroyed, only changed. Friction turns it into heat. **Efficiency** is `useful energy / energy put in`.",
        "**Conservation of momentum:** without an outside force, the total momentum before and after a collision is the same.",
        "- **Elastic:** they bounce, and kinetic energy stays the same too.\n- **Inelastic:** they stick or bend, and part of the kinetic energy turns into heat and dents.",
        "**Impulse** is the change of momentum: `F · Δt = Δp`. If you stretch the time, the force gets smaller. That's what airbags, helmets and bent knees do."
      ],
      why: "At double the speed a car has four times the energy. That's why a crash at 60 is so much worse than one at 30.",
      example: ["**A roller coaster starts at rest at 45 m. How fast is it at the bottom, without friction?**", "`m·g·h = ½·m·v²`. The mass cancels.", "`v = √(2 · 9.8 · 45) = √882 = 29.7 m/s`, about 66 mph", "You didn't need the shape of the track. Only the height counts."],
      notes: ["Use energy when it's about heights and speeds, momentum when things collide."],
      practice: [["What is the kinetic energy of 2 kg at 3 m/s?", "`½ · 2 · 9 = 9 J`"], ["You carry a box across a level room. How much work do you do on it, in the physics sense?", "None. The force is up, the motion sideways."], ["Why do you bend your knees when you land?", "The stop takes longer, so the force is smaller."]],
      numbers: { task: "Use `g = 9.8 m/s²`.", fields: [["Potential energy of 10 kg at 5 m", "J", 490, "m · g · h"], ["Speed after falling 10 m from rest", "m/s", 14, "√(2 · 9.8 · 10)", 0.05], ["Power to do 6,000 J of work in 20 s", "W", 300, "W / t"], ["3 kg at 4 m/s hit 1 kg at rest and stick to it. Common speed", "m/s", 3, "12 = 4 · v"], ["Kinetic energy lost in that collision", "J", 6, "24 − 18"]], hints: ["After sticking together, the mass is 4 kg."], solution: "490. `√196 = 14`. 300. `12 / 4 = 3`. `½·3·16 − ½·4·9 = 24 − 18 = 6`." },
      quiz: [
        ["You double your speed. What happens to your kinetic energy?", "It's four times as large || The speed is squared.", "It doubles || That's the momentum.", "It stays the same || Speed is part of the formula."],
        ["What does an airbag do?", "It makes the stop take longer || Same change of momentum, smaller force.", "It takes away your momentum before the crash || The crash happens anyway.", "It lowers your mass || Nothing does."],
        ["A swing slows down and stops. Where did the energy go?", "Into heat || By friction and air.", "It was used up and is gone || Energy is never gone.", "Back into gravity || It hangs at the lowest point."]
      ],
      exam: [
        (r, num) => { const m = r.int(1, 6) * 2, v = r.int(2, 9); return num(`What is the kinetic energy of ${m} kg at ${v} m/s?`, m * v * v / 2, [m * v, m * v * v, m * v / 2 + 0.5], `½ · ${m} · ${v * v} = ${m * v * v / 2}.`, { unit: "J" }); },
        (r, num) => { const v = r.int(1, 6), m = r.int(1, 4), n = r.int(1, 4); return num(`A ${m} kg cart at ${v * (m + n)} m/s hits a ${n} kg cart at rest, and they stick together. How fast are they then?`, v * m, [v * (m + n), v * m * (m + n) + 1, v * (m + n) / 2 + 0.25], `${m} · ${v * (m + n)} / ${m + n} = ${v * m}.`, { unit: "m/s" }); },
        ["A machine gets 500 J and does 350 J of useful work. What is its efficiency?", "70%", ["150%", "30%", "143%"], "350 / 500."]
      ],
      build: ["Save the egg", "Build a landing for an egg with the idea of impulse.", ["Calculate how fast an egg is after falling 3 m", "Design a protection from paper, tape and straws that makes the stop take longer", "Drop it with nobody standing below, and film the landing", "Estimate the time of the stop from the video, and calculate the force", "Improve one thing and test again"]]
    },
    {
      id: "phys-electricity", title: "Electricity and magnetism", goal: "Calculate voltage, current and power in circuits.", words: "voltage, current, resistance, ohm's law, series, parallel, magnet, electromagnetic induction, generator, charge",
      explain: [
        "Equal charges push each other away, opposite charges attract. **Current** is moving charge.",
        "| Quantity | Picture | Unit |\n|---|---|---|\n| Voltage V | the push | volt |\n| Current I | how much flows | ampere |\n| Resistance R | how much it's slowed down | ohm (Ω) |",
        "**Ohm's law:** `V = I · R`. **Power:** `P = V · I`, in watts.",
        "| | Series (one path) | Parallel (several paths) |\n|---|---|---|\n| Current | the same everywhere | splits |\n| Voltage | splits | the same for each |\n| Resistance | `R₁ + R₂` | `1/R = 1/R₁ + 1/R₂` |",
        "Your home is wired in parallel, so that each lamp gets the full voltage and can be switched on its own.",
        "**Magnetism** and electricity belong together. A current makes a magnetic field: that's an **electromagnet** and a **motor**. A changing magnetic field makes a voltage: that's **induction**, used in **generators** and wireless chargers.",
        "Your bill counts **kilowatt-hours**: kilowatts times hours."
      ],
      why: "You'll find out what your devices really cost, and why one power strip shouldn't feed three heaters.",
      safety: "Do experiments only with batteries up to 9 V. **Never open devices or work on an outlet.** Household voltage can kill.",
      example: ["**A 12 V battery drives two resistors of 4 Ω and 8 Ω in series. Find the current and both voltages.**", "Total: `4 + 8 = 12 Ω`, so `I = 12 / 12 = 1 A`", "`1 · 4 = 4 V` and `1 · 8 = 8 V`. Together 12 V, as they should be.", "**In parallel:** `12/4 + 12/8 = 3 + 1.5 = 4.5 A`. More paths, more current."],
      notes: ["Two equal resistors in parallel have half the resistance of one.", "The [Electronics course](#/course/electronics) on this site goes much deeper."],
      practice: [["What is the current with 9 V and 450 Ω?", "0.02 A"], ["One lamp in a series circuit burns out. What happens?", "All go out, because the only path is broken."], ["What does a 1,500 W heater use in 2 hours?", "3 kWh"]],
      numbers: { task: "Calculate. The last one uses a price of $0.16 per kWh.", fields: [["Current of a 60 Ω lamp at 120 V", "A", 2, "V / R"], ["Its power", "W", 240, "V · I"], ["6 Ω and 3 Ω in parallel", "Ω", 2, "1/6 + 1/3 = 1/2"], ["Current from 12 V through that pair", "A", 6, "12 / 2"], ["Cost of a 2,000 W heater for 5 hours", "dollars", 1.6, "10 kWh"]], hints: ["In parallel, the total is smaller than the smallest one."], solution: "`120/60 = 2`. `240`. `2`. `6`. `10 · 0.16 = $1.60`." },
      quiz: [
        ["Three lamps are connected in parallel and one breaks. What happens?", "The others keep shining || Each has its own path.", "All go out || That's a series circuit.", "The others get dimmer || They still get the full voltage."],
        ["What makes a voltage in a coil?", "A changing magnetic field || That's induction.", "Any magnet lying next to it || Without motion or change, nothing happens.", "Heat || Not in a coil."],
        ["You double the voltage on the same resistor. What happens to the power?", "It's four times as large || The current doubles too.", "It doubles || Only if the current stayed the same.", "It halves || More push, more power."]
      ],
      exam: [
        (r, num) => { const i = r.int(2, 9), R = r.int(2, 12); return num(`What voltage drives ${i} A through ${R} Ω?`, i * R, [R / i, i + R, i * i * R], `${i} · ${R} = ${i * R}.`, { unit: "V" }); },
        (r, num) => { const R = r.int(2, 30) * 2; return num(`Two resistors of ${R} Ω each are connected in parallel. What is the total?`, R / 2, [2 * R, R, R * R], "Two equal paths: half the resistance.", { unit: "Ω" }); },
        ["What is the same everywhere in a series circuit?", "The current", ["The voltage of each part", "The power of each part", "The resistance of each part"], "There's only one path."]
      ],
      build: ["Build an electromagnet", "Find out what makes it stronger.", ["Wind thin insulated wire around an iron nail and connect it to a AA battery for a few seconds at a time. It gets warm", "Count how many paper clips it lifts with 20, 40 and 60 turns", "Draw a graph", "Predict the number for 80 turns, then test it", "Name three devices at home with an electromagnet inside"]]
    },
    {
      id: "phys-waves", title: "Waves, sound and heat", goal: "Calculate with waves and explain what you hear and feel.", words: "wave, frequency, wavelength, amplitude, sound, doppler, resonance, interference, heat, conduction, convection, radiation",
      explain: [
        "A **wave** carries energy without carrying matter along. A duck on a wave goes up and down, but not to the shore.",
        chart({ title: "One wave: the wavelength is 4 m, the amplitude is 2", x: { label: "Distance", unit: "m", max: 8 }, y: { label: "Height", min: -3, max: 3 }, lines: [{ name: "wave", points: Array.from({ length: 161 }, (_, i) => [i / 20, 2 * Math.sin(i / 20 * Math.PI / 2)]) }] }),
        "- **Wavelength** λ: from crest to crest, in meters\n- **Frequency** f: waves per second, in hertz\n- **Period:** `T = 1 / f`\n- **Amplitude:** the height",
        "`v = f · λ`",
        "**Transverse** waves swing across their direction (light, a rope). **Longitudinal** ones swing along it (sound).",
        "**Sound** needs matter. In air it travels at about 343 m/s, faster in water and steel. High frequency means a high tone, a large amplitude means loud. The **Doppler effect**: a siren sounds higher while it comes toward you and lower when it leaves.",
        "When waves meet, they add up (**interference**). Pushed at just the right frequency, things swing wildly: **resonance**.",
        "**Heat** always flows from hot to cold, in three ways: **conduction** (touching), **convection** (moving gas or liquid), **radiation** (also through empty space)."
      ],
      why: "Music, earthquakes, ultrasound and phone signals follow the same formula. Heat transfer decides what your home costs to warm.",
      example: ["**You see lightning and hear the thunder 6 s later. How far away was it?**", "Light arrives almost at once. Sound needs time: `343 · 6 = 2,058 m`, about 2 km.", "If it's less than 30 seconds, go inside. Lightning can strike far from the rain."],
      notes: ["In one material, a higher frequency means a shorter wavelength. The speed stays the same."],
      practice: [["A wave has 5 Hz and 2 m. How fast is it?", "10 m/s"], ["Can you hear an explosion in space?", "No, there's nothing to carry the sound."], ["Why does metal feel colder than wood at the same temperature?", "It conducts heat away from your hand faster."]],
      numbers: { task: "Use 343 m/s for sound in air.", fields: [["Wavelength of a 686 Hz tone", "m", 0.5, "v / f"], ["Frequency of a wave with 12 m/s and 3 m", "Hz", 4, "v / λ"], ["Period of a 50 Hz wave", "s", 0.02, "1 / f", 0.0005], ["Distance of a cliff if the echo comes after 2 s", "m", 343, "There and back!"], ["A sonar ping (1,500 m/s) returns after 0.8 s. Depth", "m", 600, "1,500 · 0.4"]], hints: ["An echo travels the distance twice."], solution: "`343/686 = 0.5`. 4. `0.02`. `343 · 1 = 343`. `1500 · 0.4 = 600`." },
      quiz: [
        ["What does a wave carry?", "Energy || The matter only swings around its place.", "Water or air over long distances || They stay more or less where they are.", "Nothing || Ask a beach after a storm."],
        ["You play the same note louder. What changes?", "The amplitude || The frequency stays.", "The frequency || Then it would be another note.", "The speed of sound || That depends on the material."],
        ["How does the Sun's heat reach us?", "Radiation || It needs no matter.", "Convection || Space is empty.", "Conduction || Nothing touches the Sun and us."]
      ],
      exam: [
        (r, num) => { const f = r.int(2, 20), l = r.int(2, 9); return num(`A wave has a frequency of ${f} Hz and a wavelength of ${l} m. What is its speed?`, f * l, [f / l, l / f, f + l], `${f} · ${l} = ${f * l}.`, { unit: "m/s" }); },
        (r, num) => { const t = r.int(1, 6) * 2; return num(`An echo comes back after ${t} s. How far away is the wall (sound: 343 m/s)?`, 343 * t / 2, [343 * t, 343 / t, 686 * t], `The sound needs ${t / 2} s for one way.`, { unit: "m" }); },
        ["An ambulance drives away from you. How does the siren sound?", "Lower than when it stands still", ["Higher", "The same", "Only louder"], "The waves are stretched: the Doppler effect."]
      ],
      build: ["Speed of sound", "Measure the speed of sound with a wall and your hands.", ["Find a large wall outdoors with at least 50 m of space in front of it", "Clap in a steady rhythm so that each clap falls exactly between two echoes, or together with the echo", "Let a friend measure the time for 20 claps", "Calculate the speed from the distance and the time", "Compare with 343 m/s and list your measuring errors"]]
    },
    {
      id: "phys-light-modern", title: "Light and modern physics", goal: "Explain mirrors, lenses and colors, and what changed around 1900.", words: "light, reflection, refraction, snell, lens, spectrum, electromagnetic, photon, relativity, quantum, radioactivity, fission, fusion",
      explain: [
        "Light is an **electromagnetic wave** and travels at `c = 3 × 10⁸ m/s` in empty space. Nothing with mass can reach that speed.",
        "The whole spectrum, from long to short waves: radio, microwave, infrared, **visible light** (red to violet), ultraviolet, X-rays, gamma rays. Shorter waves carry more energy. That's why UV burns your skin and radio doesn't.",
        "**Reflection:** the angle in equals the angle out. **Refraction:** light bends when it changes its speed, for example from air into water. Snell's law: `n₁ · sin θ₁ = n₂ · sin θ₂`, and `v = c / n`.",
        "A **converging lens** collects light: `1/f = 1/dₒ + 1/dᵢ`. Your eye, a camera and a magnifying glass use it. The magnification is `dᵢ / dₒ`.",
        "**Around 1900**, experiments forced new ideas:",
        "- **Quantum physics:** light also comes in packages, the **photons**, with `E = h · f`. Electrons in atoms can only have certain energies. That's why every element glows in its own colors.\n- **Relativity (Einstein):** the speed of light is the same for everybody, so time runs differently for moving clocks. GPS has to correct for it. Mass and energy are the same thing: `E = mc²`.\n- **The nucleus:** splitting heavy nuclei (**fission**) runs power plants. Joining light ones (**fusion**) runs the Sun."
      ],
      why: "Lasers, phones, solar panels, X-rays and GPS don't work without these ideas.",
      safety: "Never look at the Sun, and never through a lens, binoculars or a camera without the right filter. Never point a laser at eyes or aircraft.",
      example: ["**A lens has f = 10 cm. An object stands 30 cm in front of it. Where is the image, and how large?**", "`1/dᵢ = 1/10 − 1/30 = 2/30`, so `dᵢ = 15 cm`", "Magnification: `15 / 30 = 0.5`. The image is half as large and upside down.", "Your eye does the same. Your brain turns the image around."],
      notes: ["Into the denser material: toward the normal line. Out of it: away from it."],
      practice: [["Light hits a mirror at 35° from the normal. At which angle does it leave?", "35° on the other side."], ["Why does a straw in water look bent?", "The light changes its direction when it leaves the water."], ["Which has more energy, a red or a blue photon?", "Blue. Its frequency is higher."]],
      numbers: { task: "Use `c = 3 × 10⁸ m/s`.", fields: [["Minutes the light needs for 1.5 × 10¹¹ m from the Sun, one decimal", "min", 8.3, "500 s / 60", 0.05], ["Image distance: f = 20 cm, object at 60 cm", "cm", 30, "1/20 − 1/60 = 2/60"], ["Its magnification", "", 0.5, "30 / 60"], ["Speed of light in glass with n = 1.5, in units of 10⁸ m/s", "", 2, "3 / 1.5"], ["Angle in water (n = 1.33) if light comes from air at 30°, one decimal", "°", round(Math.asin(0.5 / 1.33) * 180 / Math.PI, 1), "sin θ = 0.5 / 1.33", 0.15]], hints: ["For the last one use sin⁻¹ in degree mode."], solution: `\`1.5×10¹¹ / 3×10⁸ = 500 s = 8.3 min\`. \`60/2 = 30\`. \`0.5\`. \`2\`. \`sin⁻¹(0.376) = ${round(Math.asin(0.5 / 1.33) * 180 / Math.PI, 1)}°\`.` },
      quiz: [
        ["Which has the most energy per photon?", "Gamma rays || The highest frequency.", "Radio waves || The lowest.", "Visible light || Somewhere in the middle."],
        ["Why does a red shirt look red?", "It reflects red light and absorbs most of the rest || In pure blue light it would look nearly black.", "It makes red light || It only reflects.", "It absorbs red || Then you wouldn't see red."],
        ["What powers the Sun?", "Fusion || Hydrogen nuclei join to helium.", "Fire || There's no oxygen for that, and it would have burned out long ago.", "Fission || That's a nuclear power plant."]
      ],
      exam: [
        (r, num) => { const f = r.int(1, 6) * 5; return num(`A lens has a focal length of ${f} cm. An object stands ${2 * f} cm in front of it. Where is the image?`, 2 * f, [f, f / 2, 4 * f], `1/${f} − 1/${2 * f} = 1/${2 * f}.`, { unit: "cm" }); },
        ["What happens to light that goes from air into glass?", "It gets slower and bends toward the normal", ["It gets faster and bends away", "It always goes straight on", "It changes its frequency"], "Glass has a larger n than air."],
        ["What does `E = mc²` say?", "Mass is a form of energy", ["Light has a large mass", "Energy is always lost", "Heavy things are fast"], "A tiny mass is a huge amount of energy."]
      ],
      build: ["Physics of one machine", "This is the class project. Explain a real machine with the physics of the whole class.", ["Choose one: a bicycle, a guitar, a camera, a roller coaster, or something from your sport", "Find at least four topics of this class in it", "Draw it with the forces, energies or waves marked", "Measure something real about it, at least ten times, and safely", "Do two calculations with your numbers", "Compare a calculated value with a measured one and explain the difference", "Present it in a five-minute talk or a short video that a younger student understands"]]
    }
  ]);
})();
