// calculus.js = High School Math, class 6. How to write a class: see the top of js/courses/high-school.js
(() => {
  const { lessonChart: chart } = MB;
  const n = (value) => String(value).replace("-", "−");
  const round = (value, places = 2) => Number(value.toFixed(places));

  MB.schoolClass("high-school-math", {
    id: "calculus", title: "Calculus", project: "ca-applications",
    text: "The math of change. Derivatives tell you how fast something changes right now, integrals add up what has changed. It covers the core of a first calculus class.",
    skills: ["Finding limits", "Calculating derivatives with all basic rules", "Solving optimization and motion problems", "Calculating integrals, areas and volumes"],
    resources: [["OpenStax Calculus Volume 1", "https://openstax.org/details/books/calculus-volume-1", "a complete free textbook"], ["Khan Academy: Calculus 1", "https://www.khanacademy.org/math/calculus-1", "free videos and exercises"]]
  }, [
    {
      id: "ca-limits", title: "Limits and continuity", goal: "Find out which value a function heads for, even where it isn't defined.", words: "limit, continuity, infinity, approach, one-sided limit, removable, asymptote",
      explain: [
        "A **limit** asks: which value does f(x) get close to when x gets close to a? What happens exactly *at* a doesn't matter. We write `lim x→a f(x) = L`.",
        "**How to find it:**",
        "1. Put the number in. If you get a normal value, you're done.\n2. If you get `0/0`, the answer is hidden. Factor and cancel, or multiply by the conjugate, then put it in again.\n3. If you get a number over 0, such as `5/0`, the function shoots up or down there: a vertical asymptote.",
        "The limit exists only if both sides agree: from the left and from the right.",
        "**x → ∞:** for a fraction of polynomials, compare the highest powers. Bottom wins: 0. Same power: the ratio of the numbers in front. Top wins: it grows without limit.",
        "A function is **continuous** at a if the limit exists, f(a) exists, and both are equal. You can draw it there without lifting your pencil.",
        "One limit worth knowing: `lim x→0 (sin x) / x = 1`, with x in radians."
      ],
      why: "\"The speed right now\" would be a distance of 0 in a time of 0, and that's 0/0. Limits give this nonsense a clear meaning. All of calculus stands on them.",
      example: ["**Find** `lim x→3 (x² − 9) / (x − 3)`", "Putting in 3 gives `0/0`. So factor: `(x − 3)(x + 3) / (x − 3) = x + 3`", "Now put in 3: **6**", "**Feel it with numbers:** x = 2.99 gives 5.99, and x = 3.01 gives 6.01. At exactly 3, the function has a hole."],
      notes: ["0/0 doesn't mean \"no answer\". It means \"keep working\"."],
      practice: [["`lim x→2 (x² + 1)`", "Just put it in: 5."], ["`lim x→∞ (3x² + x) / (5x² − 2)`", "Same highest power: `3/5`."], ["`lim x→0 5/x²`", "It grows without limit from both sides: ∞."]],
      numbers: {
        task: "Find the limits.",
        fields: [["lim x→4 of (x² − 16) / (x − 4)", "", 8, "x + 4 is left."], ["lim x→1 of (x² + 3x − 4) / (x − 1)", "", 5, "(x − 1)(x + 4) on top"], ["lim x→∞ of (8x + 1) / (2x − 7)", "", 4, "Same power: 8 / 2"], ["lim x→∞ of 100 / x", "", 0, "The bottom wins."], ["lim x→0 of sin(3x) / x", "", 3, "sin(3x) / (3x) goes to 1, and there's a 3 too many below."]],
        hints: ["Always put the number in first."],
        solution: "`4 + 4 = 8`. `1 + 4 = 5`. `8/2 = 4`. `0`. `3 · sin(3x)/(3x)` goes to `3 · 1`."
      },
      quiz: [
        ["You put the number in and get 0/0. What does it mean?", "You need another step, such as factoring || The limit may well exist.", "The limit is 0 || It can be anything.", "The limit doesn't exist || You can't know that yet."],
        ["From the left f goes to 2, from the right to 5. What is the limit?", "It doesn't exist || Both sides have to agree.", "3.5 || Limits don't take the average.", "5 || That's only the limit from the right."],
        ["What does `lim x→∞ 1/x = 0` say?", "1/x gets as close to 0 as you like || It never has to reach it.", "1/x is 0 at some point || It never is.", "x becomes 0 || x grows."]
      ],
      exam: [
        (r, num) => { const a = r.int(2, 9); return num(`What is the limit of (x² − ${a * a}) / (x − ${a}) for x → ${a}?`, 2 * a, [0, a, a * a], `Cancel (x − ${a}). x + ${a} is left, and that's ${2 * a}.`); },
        (r, num) => { const b = r.int(2, 5), a = b * r.int(2, 6); return num(`What is the limit of (${a}x² + 3x) / (${b}x² − 1) for x → ∞?`, a / b, [0, a, b], `Same highest power: ${a} / ${b} = ${a / b}.`); },
        ["When is f continuous at a?", "When the limit at a exists and equals f(a)", ["When f(a) exists", "When f has no zero there", "When the limit is 0"], "No hole, no jump, no asymptote."]
      ],
      build: ["Hunt a limit", "Show a limit with numbers, a graph and algebra.", ["Choose a function that gives 0/0 somewhere", "Make a table that comes closer from both sides, down to 0.001", "Draw the graph and mark the hole", "Find the limit with algebra", "Explain the three ways to somebody who has never heard of limits"]]
    },
    {
      id: "ca-derivative", title: "What a derivative is", goal: "Find the slope of a curve at one point.", words: "derivative, tangent line, slope, rate of change, instantaneous, difference quotient, secant, velocity",
      explain: [
        "On a line, the slope is the same everywhere. On a curve, it changes from point to point. The **derivative** `f'(x)` is the slope of the curve at x.",
        "Take two points on the curve that are h apart. The line through them has the slope `(f(x + h) − f(x)) / h`. Now let the second point slide into the first: h goes to 0.",
        "`f'(x) = lim h→0 (f(x + h) − f(x)) / h`",
        "The line that is left touches the curve at x. It's the **tangent line**.",
        chart({ title: "x² and its tangent at x = 2. The slope there is 4", x: { label: "x", max: 4 }, y: { label: "y", min: -4, max: 14 }, lines: [{ name: "x²", points: Array.from({ length: 75 }, (_, i) => [i / 20, (i / 20) ** 2]) }, { name: "tangent", of: (x) => 4 * x - 4 }] }),
        "What it means depends on the units: *units of y per unit of x*.",
        "- Position → derivative is the **velocity**\n- Velocity → derivative is the **acceleration**\n- Cost → derivative is the cost of the next piece",
        "f' > 0 means f rises, f' < 0 means f falls. There is **no** derivative at a corner, a jump or a vertical tangent. People also write `dy/dx`."
      ],
      why: "A speedometer shows a derivative. So does the word \"inflation\", and so does every sentence with \"right now, it's growing by...\".",
      example: ["**Find the derivative of** `f(x) = x²` **from the definition.**", "`((x + h)² − x²) / h = (2xh + h²) / h = 2x + h`", "Let h go to 0: **`f'(x) = 2x`**", "At x = 3 the slope is 6. The tangent goes through (3, 9): `y = 9 + 6(x − 3)`, so `y = 6x − 9`."],
      notes: ["The h cancels *before* you let it go to 0. That's the whole trick."],
      practice: [["What is the derivative of `f(x) = 5x + 2`?", "5. A line has the same slope everywhere."], ["What is the derivative of a constant, such as 7?", "0. It doesn't change."], ["A tank holds V(t) liters after t minutes, and V'(10) = −3. What does it mean?", "After 10 minutes it loses 3 liters per minute."]],
      numbers: {
        task: "Use `f'(x) = 2x` for `f(x) = x²`, and think about the meaning.",
        fields: [["Slope of x² at x = 5", "", 10, "2 · 5"], ["Slope of x² at x = −1", "", -2, "2 · (−1)"], ["At which x is the slope of x² equal to 7?", "", 3.5, "2x = 7"], ["Average slope of x² between x = 1 and x = 4", "", 5, "(16 − 1) / 3"], ["Tangent of x² at x = 4: its y-intercept", "", -16, "y = 16 + 8(x − 4)"]],
        hints: ["Average slope uses two points, the derivative only one."],
        solution: "10. −2. `7/2 = 3.5`. `15/3 = 5`. `y = 8x − 16`."
      },
      quiz: [
        ["What does f'(2) = −5 tell you?", "At x = 2, f falls with a slope of 5 || Negative slope means falling.", "f(2) = −5 || That's the value, not the slope.", "f has its lowest point at 2 || There the slope would be 0."],
        ["Where does `|x|` have no derivative?", "At x = 0 || It has a corner there: slope −1 from the left, 1 from the right.", "Everywhere || Away from 0 it's a straight line.", "At negative x || There the slope is −1."],
        ["Position is measured in meters, time in seconds. What unit has the derivative?", "Meters per second || Unit of y per unit of x.", "Meters || That's the position.", "Seconds per meter || Upside down."]
      ],
      exam: [
        (r, num) => { const a = r.int(-6, 9) || 4; return num(`What is the slope of x² at x = ${n(a)}?`, 2 * a, [a * a, a, 2 * a + 2], `2 · (${n(a)}) = ${n(2 * a)}.`); },
        (r, num) => { const a = r.int(0, 3), b = a + r.int(2, 5); return num(`What is the average rate of change of x² between ${a} and ${b}?`, a + b, [b * b - a * a, 2 * b, b - a], `(${b * b} − ${a * a}) / ${b - a} = ${a + b}.`); },
        ["What is the derivative of velocity?", "Acceleration", ["Position", "Distance", "Force"], "It says how fast the speed changes."]
      ],
      build: ["The speed of a real thing", "Find a speed at one moment from a video.", ["Film something that speeds up, such as a ball on a ramp, next to a ruler", "Note the position every tenth of a second", "Calculate the average speed over 1 s, 0.4 s and 0.2 s around the same moment", "Where do the numbers head?", "Explain how this is the definition of a derivative"]]
    },
    {
      id: "ca-rules", title: "Derivative rules", goal: "Find derivatives fast with the power, product, quotient and chain rules.", words: "power rule, product rule, quotient rule, chain rule, derivative of sin, derivative of e, ln, implicit",
      explain: [
        "Nobody uses the definition every time. A few rules do the work.",
        "| Function | Derivative |\n|---|---|\n| `xⁿ` | `n · xⁿ⁻¹` |\n| `sin x` | `cos x` |\n| `cos x` | `−sin x` |\n| `eˣ` | `eˣ` |\n| `ln x` | `1 / x` |",
        "Sums go term by term, and constant factors stay: `(4x³ − 5x + 7)' = 12x² − 5`.",
        "| Rule | For | Derivative |\n|---|---|---|\n| Product | `u · v` | `u'v + uv'` |\n| Quotient | `u / v` | `(u'v − uv') / v²` |\n| Chain | `f(g(x))` | `f'(g(x)) · g'(x)` |",
        "The **chain rule** is for a function inside a function. *Derivative of the outside, with the inside unchanged, times the derivative of the inside.* `(sin 3x)' = cos(3x) · 3`.",
        "Rewrite roots and fractions as powers first: `√x = x^(1/2)` has the derivative `½ · x^(−1/2)`, and `1/x² = x⁻²` has `−2x⁻³`."
      ],
      why: "These few lines cover nearly every function you'll meet. The chain rule is also how AI programs learn: training a neural network is one enormous chain rule.",
      example: ["**1.** `f(x) = x² · eˣ` **(product)**: `f' = 2x · eˣ + x² · eˣ = eˣ(x² + 2x)`", "**2.** `f(x) = (3x² + 1)⁵` **(chain)**: outside `5(...)⁴`, inside `6x`. So `f' = 30x(3x² + 1)⁴`", "**3.** `f(x) = x / (x + 1)` **(quotient)**: `f' = (1 · (x + 1) − x · 1) / (x + 1)² = 1 / (x + 1)²`"],
      notes: ["The derivative of a product is not the product of the derivatives. Test it with x · x."],
      practice: [["`(x⁶)'`", "`6x⁵`"], ["`(2x³ − 4x² + 9)'`", "`6x² − 8x`"], ["`(e^(5x))'`", "`5e^(5x)`"], ["`(x · ln x)'`", "`1 · ln x + x · 1/x = ln x + 1`"]],
      numbers: {
        task: "Find the derivative first, then put in the number.",
        fields: [["f(x) = x³ − 4x. f'(2)", "", 8, "3x² − 4"], ["f(x) = (2x + 1)³. f'(1)", "", 54, "3(2x + 1)² · 2"], ["f(x) = x² · (x − 5). f'(1)", "", -7, "x³ − 5x² gives 3x² − 10x."], ["f(x) = sin(2x). f'(0)", "", 2, "2 cos(2x)"], ["f(x) = √x. f'(25)", "", 0.1, "1 / (2√x)"]],
        hints: ["Forgetting the derivative of the inside is the most common mistake."],
        solution: "`12 − 4 = 8`. `6 · 9 = 54`. `3 − 10 = −7`. `2 · cos 0 = 2`. `1/10 = 0.1`."
      },
      quiz: [
        ["What is the derivative of `cos(x²)`?", "`−2x · sin(x²)` || Outside −sin, inside 2x.", "`−sin(x²)` || The derivative of the inside is missing.", "`−sin(2x)` || The inside has to stay unchanged."],
        ["Which function is its own derivative?", "`eˣ` || Its slope always equals its height.", "`x²` || Its derivative is 2x.", "`ln x` || Its derivative is 1/x."],
        ["What is the derivative of `1/x`?", "`−1/x²` || x⁻¹ gives −1 · x⁻².", "`ln x` || The other way around: (ln x)' = 1/x.", "`1` || That's the derivative of x."]
      ],
      exam: [
        (r, num) => { const a = r.int(2, 6), e = r.int(2, 4), x = r.int(1, 3); return num(`f(x) = ${a}x${"⁰¹²³⁴"[e]}. What is f'(${x})?`, a * e * x ** (e - 1), [a * x ** (e - 1), a * x ** e, e * x ** (e - 1)], `f'(x) = ${a * e}x${"⁰ ²³"[e - 1].trim()}, and at ${x} that's ${a * e * x ** (e - 1)}.`); },
        (r, num) => { const a = r.int(2, 5), b = r.int(1, 4); return num(`f(x) = (${a}x + ${b})². What is f'(1)?`, 2 * a * (a + b), [2 * (a + b), (a + b) ** 2, a * (a + b)], `2(${a}x + ${b}) · ${a}, and at 1 that's ${2 * a * (a + b)}.`); },
        ["What is the derivative of `x² · sin x`?", "`2x · sin x + x² · cos x`", ["`2x · cos x`", "`x² · cos x`", "`2x · sin x − x² · cos x`"], "u'v + uv'."]
      ],
      build: ["The derivative cheat sheet", "Make one page you'd trust in an exam.", ["Collect all rules with one example each", "Write your three most common mistakes with the right version next to them", "Check every example by measuring the slope on a graph in Desmos", "Add five tasks with answers on the back", "Let a friend solve them with your sheet, and improve what was unclear"]]
    },
    {
      id: "ca-using-derivatives", title: "Using derivatives", goal: "Find the largest, smallest and best values.", words: "optimization, maximum, minimum, critical point, concave, inflection, second derivative, related rates, motion",
      explain: [
        "At the top of a hill or the bottom of a valley, a smooth curve is flat: **f'(x) = 0**. These places are **critical points**. So are places without a derivative.",
        "To decide what it is, use the **second derivative**, the derivative of the derivative:",
        "- `f'' > 0`: the curve bends upward like a cup, so it's a **minimum**.\n- `f'' < 0`: it bends downward like a cap, so it's a **maximum**.\n- Where f'' changes its sign, the bend changes: an **inflection point**.",
        "**Optimization in five steps:**",
        "1. Draw it and name the variables.\n2. Write a formula for what should be largest or smallest.\n3. Use the other condition to get rid of all variables but one.\n4. Set the derivative to 0 and solve.\n5. Check the ends of the allowed range too. The best value can be there.",
        "**Related rates:** if two things are connected by an equation, their speeds are too. Take the derivative of the whole equation with respect to time."
      ],
      why: "Least material, lowest cost, shortest way, highest profit: \"the best\" is nearly always where a derivative is 0 or at the edge of what's allowed.",
      example: ["**You have 100 feet of fence for a rectangular garden along a wall. The wall side needs no fence. How do you get the largest area?**", "Two sides x and one side y: `2x + y = 100`, so `y = 100 − 2x`", "`A(x) = x(100 − 2x) = 100x − 2x²`", "`A'(x) = 100 − 4x = 0`, so `x = 25` and `y = 50`", "`A'' = −4 < 0`: a maximum. **The largest area is 1,250 square feet.**"],
      notes: ["Not a square! The wall changes the answer.", "Read the question again at the end. Did they ask for x, for y or for the area?"],
      practice: [["Find the critical points of `x³ − 12x`.", "`3x² − 12 = 0`: x = 2 and x = −2."], ["Which one is the maximum?", "`f'' = 6x`. At −2 it's negative: maximum at x = −2."], ["A ball has the height `−5t² + 20t`. When is it highest?", "`−10t + 20 = 0`: after 2 s, at 20 m."]],
      numbers: {
        task: ["First a curve, then a story: a shop earns `P(x) = −2x² + 120x − 800` dollars a day at the price x.", "Last: a round oil spill grows. Its radius is 10 m and grows by 0.5 m per minute."],
        fields: [["f(x) = x² − 10x + 3 has its minimum at x =", "", 5, "2x − 10 = 0"], ["The minimum value", "", -22, "25 − 50 + 3"], ["Best price x", "dollars", 30, "−4x + 120 = 0"], ["Largest profit", "dollars", 1000, "−1800 + 3600 − 800"], ["Growth of the oil's area, one place", "square meters per minute", round(10 * Math.PI, 1), "dA/dt = 2πr · dr/dt", 0.1]],
        hints: ["For the oil: A = πr². Both A and r change with time."],
        solution: "`x = 5`, value −22. `x = 30`, profit $1,000. `2π · 10 · 0.5 = 31.4`."
      },
      quiz: [
        ["f'(3) = 0 and f''(3) = 4. What is at x = 3?", "A minimum || Flat, and it bends upward.", "A maximum || For that, f'' would be negative.", "A zero of f || f(3) can be anything."],
        ["Why do you have to check the ends of the range?", "The largest value can be there, without a flat tangent || Such as the highest point of a road that keeps climbing.", "Because the derivative is always 0 there || It usually isn't.", "You don't have to || Then you'd miss some answers."],
        ["What is an inflection point?", "A place where the bend changes its direction || From cup to cap or back.", "The highest point || That's a maximum.", "A corner || There is no derivative at a corner."]
      ],
      exam: [
        (r, num) => { const h = r.int(2, 9), k = r.int(-9, 20); return num(`Where does x² − ${2 * h}x + ${h * h + k + 30} have its minimum?`, h, [2 * h, h * h, -h], `2x − ${2 * h} = 0, so x = ${h}.`); },
        (r, num) => { const side = r.int(5, 30); return num(`A rectangle has a perimeter of ${4 * side} m. What is its largest possible area?`, side * side, [2 * side * side, 4 * side, side * side / 2], `It's the square with sides of ${side} m.`, { unit: "m²" }); },
        ["A curve has f' > 0 and f'' < 0. What does it do?", "It rises, but slower and slower", ["It rises faster and faster", "It falls slower and slower", "It falls faster and faster"], "Positive slope that gets smaller."]
      ],
      build: ["The perfect can", "Is a real can designed to use the least metal?", ["Measure the radius and height of three cans and calculate their volume", "Write the surface area with r only, using the volume", "Find the r with the least surface", "Compare it with the real can", "Think of reasons why companies choose another shape, such as the thickness of the lid or your hand"]]
    },
    {
      id: "ca-integrals", title: "Integrals", goal: "Undo derivatives and calculate the area under a curve.", words: "integral, antiderivative, area, riemann sum, fundamental theorem, substitution, accumulation",
      explain: [
        "Add up many thin rectangles under a curve, and you get close to its area. Make them thinner and thinner, and the limit is the **integral** `∫ₐᵇ f(x) dx`.",
        "The **Fundamental Theorem of Calculus** says that you don't have to add rectangles. Find a function F whose derivative is f, an **antiderivative**. Then:",
        "`∫ₐᵇ f(x) dx = F(b) − F(a)`",
        "So integrals and derivatives undo each other.",
        "| Function | Antiderivative |\n|---|---|\n| `xⁿ` (n not −1) | `xⁿ⁺¹ / (n + 1) + C` |\n| `1/x` | `ln x + C` (for x > 0) |\n| `eˣ` | `eˣ + C` |\n| `cos x` | `sin x + C` |\n| `sin x` | `−cos x + C` |",
        "The **+ C** is there because constants disappear in a derivative. With limits a and b it cancels.",
        "**Substitution** undoes the chain rule: call the inside `u`. For `∫ 2x(x² + 1)³ dx`, take `u = x² + 1` and `du = 2x dx`. That leaves `∫ u³ du = u⁴/4`.",
        "Area *below* the x-axis counts as negative. An integral adds up change: the integral of velocity is the distance from the start."
      ],
      why: "Water through a pipe, energy on your bill, miles from a speed: whenever a rate keeps changing and you want the total, you need an integral.",
      example: ["**Find the area under** `x²` **from 0 to 3.**", "`F(x) = x³/3`, so the area is `27/3 − 0 = 9`", "**Compare with three rectangles of width 1**, with heights at the right edge: `1 + 4 + 9 = 14`. Too much.", "With 300 rectangles, it's 9.045. The integral is the exact end of this road."],
      notes: ["Check an antiderivative by taking its derivative. It takes five seconds.", "Upper limit first, then minus the lower one."],
      practice: [["`∫ 6x² dx`", "`2x³ + C`"], ["`∫₁⁴ 2x dx`", "`16 − 1 = 15`"], ["`∫₀^π sin x dx`", "`−cos π + cos 0 = 1 + 1 = 2`"]],
      numbers: {
        task: ["The last one: a car brakes with the velocity `v(t) = 24 − 6t` meters per second."],
        fields: [["∫ from 0 to 2 of 3x² dx", "", 8, "F = x³"], ["∫ from 1 to 3 of (4x − 2) dx", "", 12, "F = 2x² − 2x: 12 − 0"], ["∫ from 0 to 1 of 2x(x² + 1)³ dx", "", 3.75, "u⁴/4 from 1 to 2: (16 − 1) / 4"], ["∫ from −2 to 2 of x³ dx", "", 0, "The left part is negative, and both cancel."], ["Meters until the car stands still", "meters", 48, "It stops at t = 4. F = 24t − 3t²"]],
        hints: ["When is v(t) = 0? That's the upper limit."],
        solution: "`8`. `(18 − 6) − (2 − 2) = 12`. `15/4 = 3.75`. `0`. `96 − 48 = 48`."
      },
      quiz: [
        ["What does the Fundamental Theorem connect?", "Derivatives and integrals || Each one undoes the other.", "Limits and fractions || Limits are only a tool in it.", "Areas and volumes || That's one use."],
        ["Why + C?", "Many functions have the same derivative || x² + 1 and x² + 9 both give 2x.", "C stands for calculus || It stands for constant.", "To make the area positive || It has nothing to do with the sign."],
        ["An integral is −7. What does it mean?", "More area lies below the axis than above || Areas below count as negative.", "You made a mistake, areas can't be negative || Areas can't, integrals can.", "The curve is falling || A falling curve can lie above the axis."]
      ],
      exam: [
        (r, num) => { const k = r.int(1, 5), b = r.int(2, 6); return num(`What is the integral of ${2 * k}x from 0 to ${b}?`, k * b * b, [2 * k * b, 2 * k * b * b, k * b], `F = ${k}x², and ${k} · ${b * b} = ${k * b * b}.`); },
        (r, num) => { const a = r.int(1, 3), b = a + r.int(1, 3); return num(`What is the integral of 3x² from ${a} to ${b}?`, b ** 3 - a ** 3, [b ** 3, 3 * b * b - 3 * a * a, (b - a) ** 3], `F = x³: ${b ** 3} − ${a ** 3} = ${b ** 3 - a ** 3}.`); },
        ["What is an antiderivative of `cos x`?", "sin x", ["−sin x", "−cos x", "cos² x / 2"], "The derivative of sin x is cos x."]
      ],
      build: ["Distance from a speedometer", "Calculate how far you went from the speed only.", ["As a passenger, note the speed every 30 seconds for ten minutes. Never do this as the driver", "Draw speed over time", "Add up rectangles, once with the left value and once with the right one", "Compare with the real distance from the map", "Explain what the area under your curve means"]]
    },
    {
      id: "ca-applications", title: "Areas, volumes and growth", goal: "Use integrals for areas between curves, solids and differential equations.", words: "area between curves, volume of revolution, disk method, differential equation, average value, exponential growth, separation",
      explain: [
        "**Area between two curves:** integrate the upper minus the lower one, from crossing to crossing: `∫ (top − bottom) dx`.",
        "**Average value** of f from a to b: `1/(b − a) · ∫ₐᵇ f(x) dx`. It's the height of a rectangle with the same area.",
        "**Volume of a turned shape:** let a curve spin around the x-axis. Every slice is a thin disk with the radius f(x), so `V = π ∫ₐᵇ f(x)² dx`. That's where the formulas for cones and spheres come from.",
        "A **differential equation** describes a function by its change. The most famous one: `dy/dt = k · y`. *The more there is, the faster it grows.* Its solution is `y = y₀ · e^(kt)`.",
        "To solve it, **separate the variables**: `dy / y = k dt`. Integrate both sides: `ln y = kt + C`. Then `y = e^C · e^(kt)`, and `e^C` is the starting value.",
        "With k > 0 it's growth, with k < 0 decay. The doubling time is `ln 2 / k`."
      ],
      why: "Laws of nature are usually written as differential equations: how something changes, given how it is now. Integrals turn them into predictions.",
      example: ["**Prove the volume of a cone** with height h and radius r.", "Lay it on its side. The edge is the line `f(x) = (r/h) · x` from 0 to h.", "`V = π ∫₀ʰ (r²/h²) x² dx = π · (r²/h²) · h³/3 = ⅓πr²h`", "In geometry you had to believe the third. Now you know where it comes from."],
      notes: ["Sketch both curves first. Which one is on top can change at a crossing."],
      practice: [["Where do `y = x²` and `y = 2x` cross?", "At x = 0 and x = 2."], ["What is the area between them?", "`∫₀² (2x − x²) dx = 4 − 8/3 = 4/3`"], ["A colony doubles in 3 hours. What is k?", "`ln 2 / 3 = 0.231` per hour"]],
      numbers: {
        task: "Round to two decimal places if necessary.",
        fields: [["Area between y = 6x and y = x² (they cross at 0 and 6)", "", 36, "3 · 36 − 216/3"], ["Average value of 3x² from 0 to 4", "", 16, "64 / 4"], ["Volume when y = √x spins from 0 to 4", "", round(8 * Math.PI), "π ∫ x dx = π · 8", 0.02], ["dy/dt = 0.05y. Doubling time", "", round(Math.log(2) / 0.05), "ln 2 / 0.05", 0.02], ["y₀ = 200, k = −0.1. y after 10", "", round(200 * Math.exp(-1)), "200 · e⁻¹", 0.05]],
        hints: ["(√x)² is x."],
        solution: `\`108 − 72 = 36\`. \`64/4 = 16\`. \`8π = ${round(8 * Math.PI)}\`. \`0.6931/0.05 = ${round(Math.log(2) / 0.05)}\`. \`200/e = ${round(200 * Math.exp(-1))}\`.`
      },
      quiz: [
        ["What does `dy/dt = −0.2y` describe?", "Something that loses a fixed share all the time || Such as medicine in the blood.", "Something that loses a fixed amount all the time || That would be dy/dt = −0.2.", "Something that doesn't change || Then it would be 0."],
        ["Which integral gives the area between `y = x` (top) and `y = x²` from 0 to 1?", "`∫ (x − x²) dx` || Top minus bottom.", "`∫ (x² − x) dx` || That gives the negative.", "`∫ x³ dx` || Areas are subtracted, not multiplied."],
        ["Where does the π come from in the disk method?", "Every slice is a circle || Its area is π times radius squared.", "It makes the units fit || π has no unit.", "From the derivative of sine || No sine here."]
      ],
      exam: [
        (r, num) => { const a = r.int(1, 4) * 3; return num(`The curves y = ${a}x and y = x² cross at 0 and ${a}. How large is the area between them?`, a ** 3 / 6, [a ** 3 / 3, a ** 3 / 2, a * a], `${a ** 3}/2 − ${a ** 3}/3 = ${round(a ** 3 / 6)}.`); },
        (r, num) => { const k = r.pick([0.01, 0.02, 0.05, 0.1]); return num(`dy/dt = ${k}y. How long does it take to double? Round to one decimal place.`, Math.log(2) / k, [2 / k, 1 / k, Math.log(2) * k * 100 + 1], `ln 2 / ${k} = ${(Math.log(2) / k).toFixed(1)}.`, { places: 1 }); },
        ["What is the solution of `dy/dt = ky` with the starting value y₀?", "`y = y₀ · e^(kt)`", ["`y = y₀ + kt`", "`y = k · t²`", "`y = y₀ · tᵏ`"], "Only an exponential has a rate that is proportional to itself."]
      ],
      build: ["Design with calculus", "This is the class project. Design a vase, a bottle or a bowl and let calculus do the work.", ["Draw the outline as one or two functions", "Calculate the volume with the disk method", "Find the widest and the narrowest place with derivatives", "Change one number so that it holds exactly the volume you want", "Water runs in at a steady rate. How fast does the level rise at the bottom and at the widest place?", "Build it from paper, clay or in a 3D program and check the volume with water or rice", "Explain every step so that a student of Algebra 2 can follow"]]
    }
  ]);
})();
