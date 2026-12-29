// precalculus.js = High School Math, class 4. How to write a class: see the top of js/courses/high-school.js
(() => {
  const { lessonChart: chart } = MB;
  const round = (value, places = 1) => Number(value.toFixed(places));
  const rad = (degrees) => degrees * Math.PI / 180;

  MB.schoolClass("high-school-math", {
    id: "precalculus", title: "Precalculus and Trigonometry", project: "pc-conics",
    text: "Trigonometry beyond the triangle: waves, identities, vectors and curves. It's the bridge to calculus, physics and engineering.",
    skills: ["Using the unit circle and radians", "Describing waves with sine and cosine", "Solving any triangle", "Calculating with vectors, polar coordinates and conic sections"],
    resources: [["OpenStax Precalculus 2e", "https://openstax.org/details/books/precalculus-2e", "a complete free textbook"], ["Khan Academy: Precalculus", "https://www.khanacademy.org/math/precalculus", "free videos and exercises"]]
  }, [
    {
      id: "pc-unit-circle", title: "Radians and the unit circle", goal: "Find sine and cosine of any angle, also beyond 90°.", words: "unit circle, radian, sine, cosine, reference angle, quadrant, coterminal",
      explain: [
        "The **unit circle** has its center at (0, 0) and the radius 1. Walk around it by the angle θ, starting at the right and going counterclockwise. The point where you stop is `(cos θ, sin θ)`.",
        "So cosine is how far right you are, and sine is how high. This works for every angle: 200°, −45° or 1000°.",
        "**Radians** measure an angle by the length of the arc on this circle. A full turn is `2π`, so `180° = π`. Degrees to radians: times `π/180`. Radians to degrees: times `180/π`.",
        "| Angle | 0° | 30° | 45° | 60° | 90° |\n|---|---|---|---|---|---|\n| Radians | 0 | π/6 | π/4 | π/3 | π/2 |\n| sin | 0 | 1/2 | √2/2 | √3/2 | 1 |\n| cos | 1 | √3/2 | √2/2 | 1/2 | 0 |",
        "For other angles, use the **reference angle**: the distance to the closest part of the x-axis. The size of the value is the same, and the quadrant gives the sign. Positive are: **A**ll in the first quadrant, **S**ine in the second, **T**angent in the third, **C**osine in the fourth.",
        "With radians, an arc is simply `s = r · θ`."
      ],
      why: "Everything that turns or repeats lives on this circle: wheels, tides, sound, alternating current. Calculus works only with radians.",
      example: ["**Find sin 210° and cos 210° without a calculator.**", "210° lies in the third quadrant, 30° past 180°. The reference angle is 30°.", "In the third quadrant you are left of and below the center, so both are negative:", "`sin 210° = −1/2` and `cos 210° = −√3/2`"],
      notes: ["Draw the circle and the point. Left or right gives the sign of cosine, up or down the sign of sine."],
      practice: [["Turn 150° into radians.", "`150 · π/180 = 5π/6`"], ["Turn `3π/4` into degrees.", "`3 · 180 / 4 = 135°`"], ["What is cos 180°?", "−1, the point at the far left."], ["What is sin 300°?", "Reference angle 60°, fourth quadrant: `−√3/2`."]],
      numbers: {
        task: "Try it without a calculator first. Type decimals.",
        fields: [["7π/6 in degrees", "°", 210, "7 · 180 / 6"], ["sin 150°", "", 0.5, "Reference angle 30°, second quadrant"], ["cos 120°", "", -0.5, "Reference angle 60°, second quadrant"], ["tan 225°", "", 1, "Third quadrant: sine and cosine are both −√2/2"], ["Arc for 2 radians in a circle with radius 9", "", 18, "s = r · θ"]],
        hints: ["Tangent is sine divided by cosine."],
        solution: "`7 · 30 = 210`. `sin 30° = 0.5`, positive above the axis. `cos 60° = 0.5`, negative on the left. Minus divided by minus is 1. `9 · 2 = 18`."
      },
      quiz: [
        ["What are the coordinates of the point at the angle θ on the unit circle?", "(cos θ, sin θ) || First how far right, then how high.", "(sin θ, cos θ) || At 0° you stand at (1, 0), and cos 0 = 1.", "(θ, tan θ) || That would be a point on a graph of tangent."],
        ["In which quadrant are sine negative and cosine positive?", "The fourth || Right and below.", "The second || Left and above.", "The third || Left and below: both are negative."],
        ["How many radians is a right angle?", "π/2 || A quarter of 2π.", "π || That's half a turn.", "90 || Those are degrees."]
      ],
      exam: [
        (r, num) => { const [k, m] = r.pick([[2, 3], [3, 4], [5, 6], [4, 3], [5, 4], [7, 4], [11, 6]]); return num(`Turn ${k}π/${m} into degrees.`, 180 * k / m, [360 * k / m, 90 * k / m, 180 * m / k], `${k} · 180 / ${m} = ${180 * k / m}.`, { unit: "°", places: 0 }); },
        ["What is sin 270°?", "−1", ["0", "1", "−1/2"], "That's the lowest point of the unit circle."],
        ["Which angle has the same sine as 40°?", "140°", ["220°", "320°", "−40°"], "180° − 40° is at the same height on the other side."]
      ],
      build: ["Your own unit circle", "Make a large unit circle you can use in every later class.", ["Draw a circle with a radius of 10 cm on graph paper, so that 1 cm is 0.1", "Mark all angles in steps of 30° and 45°, in degrees and radians", "Read sine and cosine of each from the grid", "Compare them with the exact values", "Mark the four quadrants with their signs"]]
    },
    {
      id: "pc-waves", title: "Waves: graphs of sine and cosine", goal: "Read and write the equation of a wave.", words: "amplitude, period, frequency, phase shift, midline, sine graph, wave, tide",
      explain: [
        "Plot the height of a point that walks around the unit circle, and you get a **wave**. It repeats after 2π.",
        "`y = A · sin(B(x − C)) + D`",
        "- **A**, the **amplitude**: how far it goes up and down from the middle.\n- **B** sets the **period**, the length of one full wave: `period = 2π / B`.\n- **C**, the **phase shift**: how far it's moved to the right.\n- **D**, the **midline**: the height of the middle.",
        chart({ title: "sin x, and 2 sin(2x) with twice the amplitude and half the period", x: { label: "x", max: 6.28 }, y: { label: "y", min: -2.2, max: 2.2 }, lines: [{ name: "sin x", of: (x) => Math.sin(x) }, { name: "2 sin 2x", of: (x) => 2 * Math.sin(2 * x) }] }),
        "From data: `A = (highest − lowest) / 2` and `D = (highest + lowest) / 2`.",
        "Sine starts in the middle and goes up. Cosine starts at the top. Otherwise they are the same curve, shifted by π/2. The **frequency** is `1 / period`: how many waves fit in one unit of time."
      ],
      why: "Sound, light, tides, day length, heartbeats and the current in your wall are waves. Loud means a big amplitude, high pitch means a short period.",
      example: ["**A harbor has its high tide at midnight with 12 feet of water, and its low tide 6 hours later with 4 feet.**", "Amplitude `(12 − 4) / 2 = 4`, midline `(12 + 4) / 2 = 8`", "Half a wave takes 6 hours, so the period is 12 and `B = 2π / 12 = π/6`", "It starts at the top, so take cosine: `d(t) = 4 cos(πt/6) + 8`", "**Water at 2 a.m.:** `4 · cos(π/3) + 8 = 4 · 0.5 + 8 = 10` feet"],
      notes: ["Starts at the top? Cosine. Starts in the middle? Sine. That saves you the shift."],
      practice: [["What are the amplitude and period of `5 sin(4x)`?", "Amplitude 5, period `2π/4 = π/2`."], ["What is the highest value of `3 cos x − 1`?", "`3 − 1 = 2`"], ["A wave repeats every 0.02 seconds. What is its frequency?", "`1 / 0.02 = 50` per second (50 Hz)."]],
      numbers: {
        task: ["A Ferris wheel lifts you from 2 meters to 42 meters. One turn takes 8 minutes, and you get on at the bottom.", "Your height is `h(t) = −A · cos(Bt) + D`."],
        fields: [["A", "meters", 20, "(42 − 2) / 2"], ["D", "meters", 22, "(42 + 2) / 2"], ["B, rounded to three places", "", round(Math.PI / 4, 3), "2π / 8", 0.001], ["Height after 2 minutes", "meters", 22, "A quarter turn: cosine is 0."], ["Height after 3 minutes, rounded to one place", "meters", round(22 - 20 * Math.cos(3 * Math.PI / 4)), "22 − 20 · cos(3π/4)", 0.1]],
        hints: ["Set the calculator to radians.", "Why the minus? Because you start at the bottom."],
        solution: `\`40/2 = 20\`, \`44/2 = 22\`, \`2π/8 = ${round(Math.PI / 4, 3)}\`. After 2 minutes: \`22 − 0\`. After 3: \`22 + 14.1 = ${round(22 - 20 * Math.cos(3 * Math.PI / 4))}\`.`
      },
      quiz: [
        ["What does a larger B do to the graph?", "The waves get shorter || The period is 2π / B.", "The waves get higher || That's A.", "The graph moves up || That's D."],
        ["Highest value 9, lowest value 1. What is the midline?", "y = 5 || (9 + 1) / 2", "y = 4 || That's the amplitude.", "y = 8 || That's the whole distance from bottom to top."],
        ["You turn up the volume of a tone. What changes in its wave?", "The amplitude || Louder means bigger swings.", "The period || Then the pitch would change.", "The midline || The air still swings around the same middle."]
      ],
      exam: [
        (r, num) => { const low = r.int(-5, 6), a = r.int(2, 9); return num(`A wave goes from ${String(low).replace("-", "−")} to ${low + 2 * a}. What is its amplitude?`, a, [2 * a, low + a, low + 2 * a], `Half of the distance ${2 * a}.`); },
        (r, num) => { const p = r.pick([30, 45, 60, 90, 120, 180]); return num(`y = sin(Bx) in degrees repeats every ${p}°. What is B?`, 360 / p, [p / 360, 180 / p, 360 - p], `360 / ${p} = ${360 / p}.`); },
        ["What is the period of `cos(x/2)`?", "4π", ["π", "2π", "π/2"], "2π divided by 1/2 is 4π."]
      ],
      build: ["The length of the day", "Model how the day length changes over the year where you live.", ["Find sunrise and sunset for the 21st of every month", "Calculate the hours of daylight", "Find A, D and B, and write the function", "Draw data and function together", "Predict the length of your next birthday and check it"]]
    },
    {
      id: "pc-identities", title: "Identities and trig equations", goal: "Rewrite trig expressions and find all solutions of a trig equation.", words: "identity, pythagorean identity, double angle, trig equation, secant, cosecant, cotangent, inverse sine",
      explain: [
        "An **identity** is an equation that is true for *every* angle. The most important one comes straight from the unit circle and Pythagoras: `sin²θ + cos²θ = 1`.",
        "| Kind | Identity |\n|---|---|\n| Quotient | `tan θ = sin θ / cos θ` |\n| Reciprocal | `sec = 1/cos`, `csc = 1/sin`, `cot = 1/tan` |\n| Double angle | `sin 2θ = 2 sin θ cos θ` |\n| Double angle | `cos 2θ = cos²θ − sin²θ` |\n| Sum | `sin(a + b) = sin a cos b + cos a sin b` |",
        "To **prove** an identity, work on one side only until it looks like the other. Turning everything into sine and cosine often helps.",
        "A trig **equation** is true only for some angles, but because waves repeat there are usually many. Your calculator shows just one:",
        "- For sine, the second angle in a full turn is `180° − θ`.\n- For cosine, it's `360° − θ`.\n- For tangent, it's `θ + 180°`.",
        "Then add full turns, `+ 360° · k`, if the question asks for all of them."
      ],
      why: "Identities turn a messy expression into a short one. In calculus and physics that's often the only way forward.",
      example: ["**Solve** `2 sin²x − sin x − 1 = 0` for 0° ≤ x < 360°.", "It's a quadratic in disguise. With `s = sin x`: `2s² − s − 1 = (2s + 1)(s − 1) = 0`", "`s = 1` gives **90°**.", "`s = −1/2`: the reference angle is 30°, below the axis: **210°** and **330°**.", "**Three solutions:** 90°, 210° and 330°."],
      notes: ["sin²x means (sin x)². It doesn't mean sin(x²).", "Never stop at the one angle the calculator shows."],
      practice: [["Simplify `(1 − cos²θ) / sin θ`.", "`sin²θ / sin θ = sin θ`"], ["Solve `cos x = 0.5` for 0° ≤ x < 360°.", "60° and 300°"], ["sin θ = 0.6 in the first quadrant. What is cos θ?", "`√(1 − 0.36) = 0.8`"]],
      numbers: {
        task: "Give angles between 0° and 360°.",
        fields: [["sin x = 0.5: the larger solution", "°", 150, "180° − 30°"], ["tan x = 1: the larger solution", "°", 225, "45° + 180°"], ["cos θ = 5/13 in the first quadrant. sin θ as a decimal, two places", "", round(12 / 13, 2), "√(1 − 25/169) = 12/13", 0.006], ["sin θ = 0.6 and cos θ = 0.8. sin 2θ", "", 0.96, "2 · 0.6 · 0.8"], ["How many solutions has 2 cos x = 1 in one full turn?", "", 2, "Where is cosine 0.5?"]],
        hints: ["Draw the unit circle and mark every point with that height or width."],
        solution: "30° and 150°. 45° and 225°. `12/13 = 0.92`. `0.96`. 60° and 300°, so two."
      },
      quiz: [
        ["What is the difference between an identity and an equation?", "An identity is true for all angles || An equation only for some.", "An identity has no equals sign || Both have one.", "There is none || sin x = 1 is true only for 90° and full turns from there."],
        ["What is `1 − sin²θ`?", "`cos²θ` || From sin² + cos² = 1.", "`cos θ` || The square is missing.", "`tan²θ` || That's sin² / cos²."],
        ["Your calculator says sin⁻¹(0.4) = 23.6°. What is the other solution in a full turn?", "156.4° || 180 − 23.6: same height on the other side.", "336.4° || There the sine is −0.4.", "203.6° || There the sine is −0.4, too."]
      ],
      exam: [
        (r, num) => { const [a, b, c] = r.pick([[3, 4, 5], [8, 6, 10], [5, 12, 13], [7, 24, 25]]); return num(`sin θ = ${a}/${c} in the first quadrant. What is cos θ?`, b / c, [a / b, c / b, 1 - a / c], `√(1 − ${a * a}/${c * c}) = ${b}/${c} = ${(b / c).toFixed(2)}.`); },
        ["Simplify `tan θ · cos θ`.", "sin θ", ["cos²θ", "1", "sin θ / cos²θ"], "sin/cos · cos = sin."],
        ["How many solutions does `sin x = 2` have?", "None", ["One", "Two", "Infinitely many"], "Sine never goes above 1."]
      ],
      build: ["Identity cards", "Make a set of cards that trains your eye.", ["Write ten identities on cards, half on one card and half on another", "Prove three of them on paper", "Test each with an angle of your choice on the calculator", "Play memory with a friend, or against the clock", "Write down which ones you mix up, and a trick against it"]]
    },
    {
      id: "pc-triangles-vectors", title: "Any triangle, and vectors", goal: "Solve triangles without a right angle, and add forces and speeds.", words: "law of sines, law of cosines, vector, magnitude, component, dot product, navigation, resultant",
      explain: [
        "Most triangles have no right angle. Two laws solve them all. Side a lies across from angle A, and so on.",
        "- **Law of sines:** `a / sin A = b / sin B = c / sin C`. Use it when you know an angle *and* the side across from it.\n- **Law of cosines:** `c² = a² + b² − 2ab · cos C`. Use it for two sides and the angle between them, or for three sides.",
        "With C = 90°, the cosine is 0 and Pythagoras is left over.",
        "A **vector** has a size and a direction: a force, a speed, a path. Write it in **components**, `⟨x, y⟩`: how far right and how far up.",
        "- From size and angle: `x = |v| cos θ`, `y = |v| sin θ`\n- Back again: `|v| = √(x² + y²)`, `tan θ = y / x`\n- Add vectors by adding their components.",
        "The **dot product** `a · b = a₁b₁ + a₂b₂` equals `|a||b| cos θ`. If it's **0**, the vectors are perpendicular."
      ],
      why: "A plane in side wind, a boat in a current, three people pulling a rope: real pushes don't add up like plain numbers. Vectors show where you'll really end up.",
      example: ["**A plane flies east at 200 mph. The wind blows north at 50 mph.**", "`⟨200, 0⟩ + ⟨0, 50⟩ = ⟨200, 50⟩`", "Real speed: `√(200² + 50²) = 206.2` mph", "Direction: `tan⁻¹(50 / 200) = 14.0°` north of east. After an hour, the pilot would be 50 miles off course."],
      notes: ["200 and 50 don't make 250. They'd do that only in the same direction.", "Add 180° to the angle if x is negative, because tan⁻¹ only knows the right half."],
      practice: [["Two sides are 5 and 8, the angle between them 60°. Find the third side.", "`c² = 25 + 64 − 80 · 0.5 = 49`, so 7."], ["Add `⟨3, −2⟩` and `⟨−1, 6⟩`.", "`⟨2, 4⟩`"], ["Are `⟨2, 3⟩` and `⟨−3, 2⟩` perpendicular?", "`−6 + 6 = 0`. Yes."]],
      numbers: {
        task: "Round to one decimal place.",
        fields: [["Sides 7 and 10, angle between them 50°. Third side", "", round(Math.sqrt(149 - 140 * Math.cos(rad(50)))), "c² = 49 + 100 − 140 cos 50°", 0.1], ["Angle A = 40°, a = 8, angle B = 75°. Side b", "", round(8 * Math.sin(rad(75)) / Math.sin(rad(40))), "8 · sin 75° / sin 40°", 0.1], ["Length of the vector ⟨−6, 8⟩", "", 10, "√(36 + 64)"], ["A force of 50 pounds pulls at 30° above the ground. Its horizontal part", "pounds", round(50 * Math.cos(rad(30))), "50 · cos 30°", 0.1]],
        hints: ["An angle and the side across from it: law of sines. Otherwise: law of cosines."],
        solution: `\`√(149 − 90.0) = ${round(Math.sqrt(149 - 140 * Math.cos(rad(50))))}\`. \`8 · 0.966 / 0.643 = ${round(8 * Math.sin(rad(75)) / Math.sin(rad(40)))}\`. 10. \`50 · 0.866 = ${round(50 * Math.cos(rad(30)))}\`.`
      },
      quiz: [
        ["You know all three sides and want an angle. Which law?", "The law of cosines || Put in all sides and solve for cos C.", "The law of sines || It needs at least one angle.", "Pythagoras || It works only with a right angle."],
        ["What makes something a vector?", "It has a size and a direction || 5 mph is a speed, 5 mph to the north is a vector.", "It has an x in it || That's a variable.", "It's always longer than 1 || It can have any length, even 0."],
        ["The dot product of two vectors is 0. What do you know?", "They are perpendicular || cos 90° = 0. (Or one of them has no length.)", "They are parallel || Then it would be as large as possible.", "They are equal || Then it would be the square of their length."]
      ],
      exam: [
        (r, num) => { const [x, y, c] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17]]), k = r.int(1, 4); return num(`How long is the vector ⟨${x * k}, −${y * k}⟩?`, c * k, [(x + y) * k, (y - x) * k, c * k * c], `√(${(x * k) ** 2} + ${(y * k) ** 2}) = ${c * k}.`); },
        (r, num) => { const a = r.int(-4, 6), b = r.int(-4, 6), c = r.int(1, 6), d = r.int(1, 6); return num(`What is the dot product of ⟨${String(a).replace("-", "−")}, ${String(b).replace("-", "−")}⟩ and ⟨${c}, ${d}⟩?`, a * c + b * d, [a * d + b * c, (a + b) * (c + d), a + b + c + d], `${a * c} + ${b * d} = ${a * c + b * d}`.replaceAll("-", "−") + "."); },
        ["Two sides and the angle between them are known. What comes first?", "Law of cosines for the third side", ["Law of sines for an angle", "Pythagoras for the third side", "It can't be solved"], "There is no angle with its opposite side yet."]
      ],
      build: ["Cross the river", "Plan a boat trip across a river with a current, as vectors.", ["Choose the width, the speed of the boat and the speed of the water", "Where do you land if you steer straight across?", "At which angle must you steer to land exactly on the other side?", "How long does each way take?", "Draw both to scale, with all vectors and angles"]]
    },
    {
      id: "pc-conics", title: "Conic sections and polar coordinates", goal: "Recognize circles, ellipses, parabolas and hyperbolas, and describe points by distance and angle.", words: "conic, ellipse, hyperbola, parabola, focus, polar coordinates, orbit, limit",
      explain: [
        "Cut a cone with a flat plane and you get one of four curves, the **conic sections**.",
        "| Curve | Equation with center (0, 0) | What makes it special |\n|---|---|---|\n| Circle | `x² + y² = r²` | same distance from one point |\n| Ellipse | `x²/a² + y²/b² = 1` | distances to two foci have the same **sum** |\n| Hyperbola | `x²/a² − y²/b² = 1` | those distances have the same **difference** |\n| Parabola | `y = x² / (4p)` | same distance from the focus and from a line |",
        "How to recognize them: both squares with the same number is a circle, plus with different numbers an ellipse, minus a hyperbola, and only one square a parabola.",
        "An ellipse has its **foci** at the distance c from the center, with `c² = a² − b²` (a is the longer half). Planets move on ellipses with the Sun in one focus. A parabolic dish collects everything at its focus.",
        "**Polar coordinates** describe a point as `(r, θ)`: how far, in which direction. That's how a radar works.",
        "- To x and y: `x = r cos θ`, `y = r sin θ`\n- To polar: `r = √(x² + y²)`, `tan θ = y / x`",
        "In polar form, a circle around the center is simply `r = 5`."
      ],
      why: "Satellite dishes, headlights, bridges, GPS and orbits are conic sections. Choosing the right coordinates can turn a hard problem into an easy one.",
      example: ["**What is** `9x² + 25y² = 225`?", "Divide by 225: `x²/25 + y²/9 = 1`. Plus with different numbers: an **ellipse**.", "`a = 5` to the left and right, `b = 3` up and down.", "Foci: `c = √(25 − 9) = 4`, so they lie at (−4, 0) and (4, 0)."],
      notes: ["Bring the right side to 1 first. Then a² and b² stand right there."],
      practice: [["Which curve is `x² − 4y² = 16`?", "A hyperbola, because of the minus."], ["Which curve is `2x² + 2y² = 18`?", "A circle with radius 3."], ["Turn (4, 90°) into x and y.", "(0, 4)"]],
      numbers: {
        task: "Work these out.",
        fields: [["x²/100 + y²/36 = 1: total width of the ellipse", "", 20, "a = 10, and the width is 2a."], ["Distance of its foci from the center", "", 8, "√(100 − 36)"], ["Polar point (10, 60°): x", "", 5, "10 · cos 60°"], ["The point (5, 5) in polar form: the angle", "°", 45, "tan θ = 1"], ["Its distance r, two places", "", round(Math.sqrt(50), 2), "√50", 0.01]],
        hints: ["100 is a², not a."],
        solution: `\`2 · 10 = 20\`. \`√64 = 8\`. \`10 · 0.5 = 5\`. 45°. \`√50 = ${round(Math.sqrt(50), 2)}\`.`
      },
      quiz: [
        ["Why is a satellite dish shaped like a parabola?", "All signals that come in straight meet at the focus || That's where the receiver sits.", "It's the strongest shape || That may help, but it isn't the reason.", "It looks like the orbit || Orbits are ellipses."],
        ["Which equation is an ellipse?", "`x²/9 + y²/4 = 1` || Plus, with two different numbers.", "`x²/9 − y²/4 = 1` || Minus makes a hyperbola.", "`x² + y² = 9` || That's a circle."],
        ["What does `r = 3` look like in polar coordinates?", "A circle with radius 3 || All directions, always the distance 3.", "A vertical line || That's x = 3.", "A single point || The angle is free, so there are many points."]
      ],
      exam: [
        (r, num) => { const [b, c, a] = r.pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]]); return num(`x²/${a * a} + y²/${b * b} = 1. How far are the foci from the center?`, c, [a, b, a - b], `√(${a * a} − ${b * b}) = ${c}.`); },
        (r, num) => { const radius = r.int(2, 12) * 2; return num(`A point has the polar coordinates (${radius}, 30°). What is its y?`, radius / 2, [radius, radius * 0.87, radius * 2], `${radius} · sin 30° = ${radius / 2}.`); },
        ["Planets move around the Sun on...", "ellipses", ["perfect circles", "parabolas", "hyperbolas"], "The Sun stands in one focus."]
      ],
      build: ["The mathematics of an amusement park", "This is the class project. Design three rides and describe their motion with precalculus.", ["A Ferris wheel: write the height as a wave, with amplitude, period and midline", "A swing or a ship: find the angle and the length of its path in radians", "A coaster hill as a parabola, and one track as an ellipse with its foci", "Use a vector for one force or speed and split it into components", "Solve one triangle without a right angle for a support beam", "Solve one trig equation, such as: when is the cabin above 30 meters?", "Present the park with drawings to scale and all calculations"]]
    }
  ]);
})();
