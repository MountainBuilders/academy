// algebra-2.js = High School Math, class 3. How to write a class: see the top of js/courses/high-school.js
(() => {
  const { lessonChart: chart } = MB;
  const n = (value) => String(value).replace("-", "−");
  const round = (value, places = 2) => Number(value.toFixed(places));

  MB.schoolClass("high-school-math", {
    id: "algebra-2", title: "Algebra 2", project: "a2-sequences",
    text: "Functions in all their forms: parabolas, polynomials, roots, growth and logarithms. You learn which kind of curve fits which kind of change.",
    skills: ["Moving and combining functions", "Using the quadratic formula and complex numbers", "Working with polynomials, roots and fractions", "Modeling growth with exponentials and logarithms"],
    resources: [["OpenStax Algebra and Trigonometry 2e", "https://openstax.org/details/books/algebra-and-trigonometry-2e", "a complete free textbook"], ["Khan Academy: Algebra 2", "https://www.khanacademy.org/math/algebra2", "free videos and exercises"], ["Desmos", "https://www.desmos.com/calculator", "a free graphing calculator"]]
  }, [
    {
      id: "a2-functions", title: "Functions and how to move them", goal: "Read function notation, and shift, flip and stretch a graph.", words: "function, domain, range, transformation, composition, inverse, f(x), shift, reflect",
      explain: [
        "A **function** gives every input exactly one output. `f(x) = x² + 1` is a rule with the name f, and `f(3)` means: put 3 in. `f(3) = 10`. The parentheses don't mean \"times\".",
        "- **Domain:** all inputs that are allowed.\n- **Range:** all outputs that can come out.\n- **Vertical line test:** if a vertical line hits a graph twice, it isn't a function.",
        "You can move any graph by changing its formula:",
        "| Change | What happens to the graph |\n|---|---|\n| `f(x) + 3` | up 3 |\n| `f(x − 3)` | **right** 3 |\n| `f(x + 3)` | **left** 3 |\n| `−f(x)` | flipped over the x-axis |\n| `f(−x)` | flipped over the y-axis |\n| `2 · f(x)` | twice as tall |",
        chart({ title: "x², and the same curve moved 2 to the right and 1 up", x: { label: "x", min: -3, max: 5 }, y: { label: "y", min: 0, max: 9 }, lines: [{ name: "x²", points: Array.from({ length: 61 }, (_, i) => [-3 + i / 10, (-3 + i / 10) ** 2]) }, { name: "(x − 2)² + 1", points: Array.from({ length: 57 }, (_, i) => [-0.8 + i / 10, (-2.8 + i / 10) ** 2 + 1]) }] }),
        "**Composition** puts one function into another: `f(g(x))` means g first, then f. The **inverse** `f⁻¹` undoes f: swap x and y, then solve for y."
      ],
      why: "Six basic shapes and a few moves describe thousands of graphs. Animators, engineers and economists all move curves this way.",
      example: ["**f(x) = 2x − 6 and g(x) = x².**", "`f(g(3)) = f(9) = 12`, but `g(f(3)) = g(0) = 0`. The order matters.", "**Find the inverse of f:** write `y = 2x − 6`, swap to `x = 2y − 6`, solve: `y = (x + 6) / 2`.", "**Check:** `f(5) = 4` and `f⁻¹(4) = 10 / 2 = 5`. It undoes f."],
      notes: ["Inside the parentheses, everything works the opposite way: minus 3 means to the right."],
      practice: [["`f(x) = x² − 4x`. What is f(−2)?", "`4 + 8 = 12`"], ["What is the domain of `√(x − 5)`?", "`x ≥ 5`, because the root of a negative number isn't real."], ["How is `|x + 4| − 1` moved from `|x|`?", "4 to the left and 1 down."]],
      numbers: {
        task: "Use `f(x) = 3x + 2` and `g(x) = x² − 1`.",
        fields: [["f(4)", "", 14, "3 · 4 + 2"], ["g(−3)", "", 8, "(−3)² is 9."], ["f(g(2))", "", 11, "g(2) = 3, then f(3)"], ["g(f(1))", "", 24, "f(1) = 5, then g(5)"], ["f⁻¹(17)", "", 5, "Which x gives 3x + 2 = 17?"]],
        hints: ["Work from the inside to the outside."],
        solution: "`f(4) = 14`. `g(−3) = 9 − 1 = 8`. `f(3) = 11`. `g(5) = 24`. `3x = 15`, so 5."
      },
      quiz: [
        ["Where does `(x − 5)²` lie compared with `x²`?", "5 to the right || It's zero at x = 5 now.", "5 to the left || That's (x + 5)².", "5 down || That's x² − 5."],
        ["What does f(g(x)) tell you to do first?", "g || The inner function runs first.", "f || It comes second and gets the result of g.", "Multiply f and g || That would be f(x) · g(x)."],
        ["Which one is NOT a function of x?", "A circle || A vertical line hits it twice, so one x has two y values.", "A parabola that opens upward || Every x has one y.", "A flat line || Every x has the same y. That's allowed."]
      ],
      exam: [
        (r, num) => { const a = r.int(2, 5), b = r.int(1, 9), c = r.int(2, 6); return num(`f(x) = ${a}x − ${b} and g(x) = x². What is f(g(${c}))?`, a * c * c - b, [(a * c - b) ** 2, a * c - b, a * c * c + b], `g(${c}) = ${c * c}, and f(${c * c}) = ${a * c * c - b}.`); },
        (r, num) => { const a = r.int(2, 6), b = r.int(1, 12), x = r.int(-3, 8); return num(`f(x) = ${a}x + ${b}. What is f⁻¹(${n(a * x + b)})?`, x, [a * (a * x + b) + b, -x, x + b], `Solve ${a}x + ${b} = ${n(a * x + b)}: x = ${n(x)}.`); },
        ["What is the range of `x² + 3`?", "All numbers from 3 up", ["All numbers", "All numbers from 0 up", "All numbers up to 3"], "x² is never below 0, so the smallest output is 3."]
      ],
      build: ["Draw with functions", "Make a picture out of graphs in Desmos or on paper.", ["Sketch a simple picture, such as a face, a house or a mountain", "Use at least eight graphs and four kinds of functions", "Limit each one with a domain, so that it stops where it should", "Write a list with every formula and what was moved, flipped or stretched"]]
    },
    {
      id: "a2-quadratic-formula", title: "The quadratic formula and complex numbers", goal: "Solve every quadratic equation, even those without real solutions.", words: "quadratic formula, discriminant, complex number, imaginary, completing the square, vertex form",
      explain: [
        "Factoring works only when the numbers are friendly. The **quadratic formula** always works. For `ax² + bx + c = 0`, the solutions are `x = (−b ± √(b² − 4ac)) / (2a)`.",
        "The part under the root, `b² − 4ac`, is the **discriminant**. It tells you how many solutions there are before you calculate them:",
        "- Positive: two real solutions\n- Zero: one\n- Negative: none among the real numbers, but two **complex** ones",
        "**Complex numbers** use the imaginary unit `i` with `i² = −1`. So `√−9 = 3i`. A complex number has the form `a + bi`. Add like terms as usual, and replace `i²` with −1 when you multiply.",
        "**Vertex form** shows the highest or lowest point: `y = a(x − h)² + k` has its vertex at `(h, k)`. From the standard form, `h = −b / (2a)`."
      ],
      why: "Complex numbers sound invented, but electrical engineers use them every day to describe alternating current. And the discriminant tells you early if a goal can be reached at all.",
      example: ["**A ball is thrown up at 48 feet per second from 6 feet. When does it land?** `−16t² + 48t + 6 = 0`", "`a = −16, b = 48, c = 6`. Discriminant: `48² − 4 · (−16) · 6 = 2304 + 384 = 2688`", "`√2688 ≈ 51.85`, so `t = (−48 ± 51.85) / −32`", "That gives −0.12 and **3.12**. Time can't be negative, so it lands after about **3.1 seconds**.", "**Highest point:** `t = −48 / −32 = 1.5` s, height `−36 + 72 + 6 = 42` feet."],
      notes: ["Write a, b and c with their signs first. Most mistakes happen there.", "Both answers are correct for the equation. The story decides which one makes sense."],
      practice: [["How many real solutions has `x² + 2x + 5 = 0`?", "Discriminant `4 − 20 = −16`: none."], ["Solve it with complex numbers.", "`(−2 ± 4i) / 2 = −1 ± 2i`"], ["Multiply `(2 + 3i)(1 − i)`.", "`2 − 2i + 3i − 3i² = 2 + i + 3 = 5 + i`"]],
      numbers: {
        task: "Solve with the formula. Round to two decimal places where necessary.",
        fields: [["Discriminant of 2x² + 3x − 5 = 0", "", 49, "9 − 4 · 2 · (−5)"], ["Its positive solution", "", 1, "(−3 + 7) / 4"], ["Its negative solution", "", -2.5, "(−3 − 7) / 4"], ["x² − 6x + 4 = 0: the larger solution", "", round(3 + Math.sqrt(5)), "(6 + √20) / 2", 0.01], ["x value of the vertex of y = 2x² − 12x + 7", "", 3, "−b / (2a) = 12 / 4"]],
        hints: ["Minus times minus is plus: −4 · 2 · (−5) is +40."],
        solution: `\`9 + 40 = 49\`, root 7. \`4/4 = 1\` and \`−10/4 = −2.5\`. \`(6 + 4.472) / 2 = ${round(3 + Math.sqrt(5))}\`. Vertex: \`12 / 4 = 3\`.`
      },
      quiz: [
        ["The discriminant is 0. What does the parabola do?", "It touches the x-axis at one point || Both solutions fall together.", "It never touches the x-axis || That's a negative discriminant.", "It goes through (0, 0) || That happens when c is 0."],
        ["What is i²?", "−1 || That's the definition of i.", "1 || No real or imaginary rule gives that.", "−i || That's i³."],
        ["Where is the vertex of `y = −2(x + 1)² + 8`?", "(−1, 8), the highest point || It opens downward because of the −2.", "(1, 8), the highest point || The sign inside works the opposite way.", "(−1, 8), the lowest point || A negative number in front turns it upside down."]
      ],
      exam: [
        (r, num) => { const a = r.int(1, 4), b = r.int(-7, 7) || 3, c = r.int(-6, 6) || 2; return num(`What is the discriminant of ${a === 1 ? "" : a}x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x ${c < 0 ? "−" : "+"} ${Math.abs(c)} = 0?`, b * b - 4 * a * c, [b * b + 4 * a * c, 2 * b - 4 * a * c, b * b - a * c], `b² − 4ac = ${b * b} − 4 · ${a} · (${n(c)}) = ${n(b * b - 4 * a * c)}.`); },
        (r, num) => { const a = r.int(1, 5), b = r.int(1, 6); return num(`(${a} + ${b}i)(${a} − ${b}i) = ?`, a * a + b * b, [a * a - b * b, 2 * a, a * a], `The i terms cancel, and −${b * b}i² = +${b * b}: ${a * a} + ${b * b} = ${a * a + b * b}.`); },
        ["What is `√−25`?", "5i", ["−5", "5", "−5i²"], "√25 · √−1 = 5i."]
      ],
      build: ["Film a throw", "Find the parabola of a real throw.", ["Film a ball from the side, next to something with a known height", "Mark the ball's position every few frames", "Find the vertex and one more point, and write the vertex form", "Predict another position and compare it with your film", "Explain why it isn't a perfect fit"]]
    },
    {
      id: "a2-polynomials", title: "Polynomials", goal: "Divide polynomials, find their zeros and sketch the graph.", words: "polynomial, degree, end behavior, long division, remainder theorem, synthetic division, zeros, multiplicity",
      explain: [
        "The highest exponent of a polynomial is its **degree**. It says a lot about the graph: a polynomial of degree *n* has at most *n* real zeros and at most *n* − 1 turning points.",
        "**End behavior** is what happens far left and far right. Only the first term counts there:",
        "| Degree | Number in front | Left end | Right end |\n|---|---|---|---|\n| even | positive | up | up |\n| even | negative | down | down |\n| odd | positive | down | up |\n| odd | negative | up | down |",
        "**Factor theorem:** if `p(a) = 0`, then `(x − a)` is a factor. **Remainder theorem:** if you divide p by `(x − a)`, the remainder is `p(a)`.",
        "To find zeros: guess one (try the divisors of the last number), divide by its factor, and solve what is left.",
        "If a factor appears twice, such as `(x − 1)²`, the graph only **touches** the axis there and turns back.",
        chart({ title: "y = (x + 2)(x − 1)(x − 3): degree 3, three zeros, two turning points", x: { label: "x", min: -3, max: 4 }, y: { label: "y", min: -12, max: 12 }, lines: [{ name: "y", points: Array.from({ length: 121 }, (_, i) => -2.4 + i * 0.0517).map((x) => [x, (x + 2) * (x - 1) * (x - 3)]) }] })
      ],
      why: "Smooth curves on a screen, from fonts to car bodies, are made of polynomials. Computers love them, because they need only plus and times.",
      example: ["**Find all zeros of** `x³ − 4x² + x + 6`", "Try divisors of 6: `p(1) = 4`, `p(−1) = −1 − 4 − 1 + 6 = 0`. So `(x + 1)` is a factor.", "Divide: `(x³ − 4x² + x + 6) / (x + 1) = x² − 5x + 6`", "`x² − 5x + 6 = (x − 2)(x − 3)`", "**The zeros are −1, 2 and 3.** Check the last number: `1 · (−2) · (−3) = 6`. Right."],
      notes: ["Multiply the factors' last numbers. They have to give the last number of the polynomial."],
      practice: [["What is the degree of `(x² + 1)(x³ − x)`?", "5, because 2 + 3 = 5."], ["Where do the ends of `−2x⁴ + 7x` go?", "Both go down."], ["What is the remainder of `x³ − 5` divided by `(x − 2)`?", "`p(2) = 8 − 5 = 3`"]],
      numbers: {
        task: "Work with `p(x) = x³ − 2x² − 5x + 6`.",
        fields: [["p(1)", "", 0, "1 − 2 − 5 + 6"], ["Divide by (x − 1). The result is x² − x + ?", "", -6, "The last numbers have to multiply to 6: −1 · ? = 6"], ["The largest zero", "", 3, "x² − x − 6 = (x − 3)(x + 2)"], ["The smallest zero", "", -2, "x² − x − 6 = (x − 3)(x + 2)"], ["The remainder when you divide p by (x − 2)", "", -4, "p(2) = 8 − 8 − 10 + 6"]],
        hints: ["The first zero is free: you just calculated p(1)."],
        solution: "`p(1) = 0`, so `(x − 1)` is a factor. `p(x) = (x − 1)(x² − x − 6) = (x − 1)(x − 3)(x + 2)`. The zeros are 1, 3 and −2. `p(2) = −4`."
      },
      quiz: [
        ["How many real zeros can a polynomial of degree 5 have at most?", "5 || Each zero gives a factor, and more than five factors would make the degree higher.", "4 || That's the largest number of turning points.", "As many as it likes || The degree is the limit."],
        ["p(4) = 0. What do you know?", "(x − 4) is a factor || That's the factor theorem.", "(x + 4) is a factor || That belongs to p(−4) = 0.", "The degree is 4 || The degree is the highest exponent."],
        ["What does the graph do at x = 2 for `(x − 2)²(x + 1)`?", "It touches the axis and turns back || The factor appears twice.", "It crosses the axis || That's what happens at x = −1.", "It has a gap || Polynomials never have gaps."]
      ],
      exam: [
        (r, num) => { const a = r.int(1, 3), b = r.int(1, 6), c = r.int(1, 9); return num(`What is the remainder when x³ − ${b}x + ${c} is divided by (x − ${a})?`, a ** 3 - b * a + c, [c, -(a ** 3) + b * a + c, a ** 3 + b * a + c], `Put ${a} in: ${a ** 3} − ${b * a} + ${c} = ${n(a ** 3 - b * a + c)}.`); },
        ["Where do the ends of `−x³ + 5x` go?", "Up on the left, down on the right", ["Down on the left, up on the right", "Both up", "Both down"], "Odd degree with a negative number in front."],
        (r, num) => { const a = r.int(1, 4), b = a + r.int(1, 4), c = r.int(1, 5); return num(`What is the largest zero of (x − ${a})(x − ${b})(x + ${c})?`, b, [a, c + b, a + b + c], `The zeros are ${a}, ${b} and −${c}.`); }
      ],
      build: ["The best box", "Find the largest box you can fold from one sheet of paper.", ["Take a sheet of 8.5 by 11 inches. Cutting a square with side x from each corner lets you fold a box", "Write its volume as a polynomial in x", "Which values of x make sense? Say why", "Graph it and find the highest point", "Fold the best box, fill it and check the volume"]]
    },
    {
      id: "a2-rational-radical", title: "Fractions with x, and roots", goal: "Simplify rational expressions and solve equations with roots.", words: "rational expression, radical, asymptote, extraneous solution, fractional exponent, simplify, square root",
      explain: [
        "A **rational expression** is a fraction with polynomials. Work with it like with any fraction: factor top and bottom, then cancel common **factors**.",
        "`(x² − 9) / (x² + 3x) = (x + 3)(x − 3) / (x(x + 3)) = (x − 3) / x`",
        "The bottom can never be 0. So x can't be 0 or −3 here, even though the −3 is gone from the simple form. In the graph, a canceled factor leaves a **hole**, and one that stays gives a **vertical asymptote**, a line the graph never touches.",
        "**Roots are exponents too:** `√x = x^(1/2)` and `∛(x²) = x^(2/3)`. All exponent rules still work.",
        "Simplify a root by taking out squares: `√72 = √(36 · 2) = 6√2`.",
        "To solve an equation with a root, get the root alone and square both sides. Squaring can add a false answer, an **extraneous solution**. So here the check isn't optional."
      ],
      why: "Working together, mixing, lenses, average speeds and the swing of a pendulum all lead to fractions or roots with x.",
      example: ["**Solve** `√(x + 7) = x − 5`", "Square both sides: `x + 7 = x² − 10x + 25`", "`x² − 11x + 18 = 0`, so `(x − 2)(x − 9) = 0`", "**Check 9:** `√16 = 4` and `9 − 5 = 4`. True.", "**Check 2:** `√9 = 3`, but `2 − 5 = −3`. False. **Only x = 9 is a solution.**"],
      notes: ["Never cancel parts of a sum. In (x + 3) / 3, the 3s don't cancel."],
      practice: [["Simplify `√50`.", "`√(25 · 2) = 5√2`"], ["What is `8^(2/3)`?", "The cube root of 8 is 2, squared that's 4."], ["Simplify `(2x + 6) / (x + 3)`.", "`2(x + 3) / (x + 3) = 2`, for x not −3."]],
      numbers: {
        task: ["The last one is a story: Ana paints a room in 6 hours, Ben in 3. Together they do `1/6 + 1/3` of the room in an hour."],
        fields: [["√(2x + 3) = 5. What is x?", "", 11, "Square: 2x + 3 = 25"], ["27^(2/3)", "", 9, "Cube root first: 3"], ["√75 = ? · √3", "", 5, "75 = 25 · 3"], ["Vertical asymptote of 4 / (x − 7): x =", "", 7, "When is the bottom 0?"], ["Hours for Ana and Ben together", "hours", 2, "1/6 + 2/6 = 1/2 of the room in one hour"]],
        hints: ["Together must be faster than the faster one alone."],
        solution: "`2x = 22`, `x = 11`. `3² = 9`. `√(25 · 3) = 5√3`. `x = 7`. Half a room per hour means 2 hours."
      },
      quiz: [
        ["Why do you have to check solutions of root equations?", "Squaring can add false ones || −3 and 3 have the same square.", "Because roots are never exact || They are exact, only their decimals aren't.", "You don't have to || Then you'd accept x = 2 in the example above."],
        ["What is `(x² − 4) / (x − 2)` in simple form?", "`x + 2`, for x not 2 || (x + 2)(x − 2) on top, and one factor cancels.", "`x − 2` || Put in x = 3: 5 / 1 = 5, not 1.", "`x² − 2` || You can't cancel parts of a sum."],
        ["What does `x^(1/3)` mean?", "The cube root of x || Because (x^(1/3))³ = x.", "A third of x || That's x / 3.", "1 / x³ || That's x⁻³."]
      ],
      exam: [
        (r, num) => { const s = r.int(3, 9), a = r.int(1, 8); return num(`√(x + ${a}) = ${s}. What is x?`, s * s - a, [s - a, s * s + a, 2 * s - a], `Square: x + ${a} = ${s * s}, so x = ${s * s - a}.`); },
        (r, num) => { const s = r.int(2, 9), k = r.pick([2, 3, 5, 7]); return num(`√${s * s * k} = ? · √${k}`, s, [s * s, s * k, k], `${s * s * k} = ${s * s} · ${k}, and √${s * s} = ${s}.`); },
        ["Which values of x are not allowed in `5 / (x² − 16)`?", "4 and −4", ["Only 4", "0", "16"], "The bottom is (x − 4)(x + 4)."]
      ],
      build: ["Pendulum lab", "Test a formula with a root in it.", ["Hang a small weight on a string of 25, 50 and 100 cm", "Time ten swings for each length and divide by ten", "Calculate the time with T = 2π√(L / 9.8), with L in meters", "Compare measured and calculated times in percent", "How long must a pendulum be for exactly 2 seconds? Solve the equation, then build it"]]
    },
    {
      id: "a2-exponential-log", title: "Exponential functions and logarithms", goal: "Describe growth and decay, and use logarithms to find the time.", words: "exponential, logarithm, growth, decay, half-life, compound interest, e, ln, log",
      explain: [
        "A linear function **adds** the same amount in every step. An **exponential** function **multiplies** by the same factor: `y = a · bˣ`.",
        "- **a** is the starting value.\n- **b** is the factor. `b = 1 + r` for growth, `b = 1 − r` for decay. So 5% growth means b = 1.05, and 20% loss means b = 0.80.",
        chart({ title: "$1,000 at 8%: simple steps of $80, and growth on growth", x: { label: "Years", max: 30 }, y: { label: "Value", unit: "$", max: 10000 }, lines: [{ name: "Compound", of: (x) => 1000 * 1.08 ** x }, { name: "Linear", of: (x) => 1000 + 80 * x }] }),
        "A **logarithm** answers the question: *which exponent?* `log₂ 8 = 3`, because `2³ = 8`. `log` alone usually means base 10, and `ln` means base **e** ≈ 2.718, the number of natural, continuous growth.",
        "| Rule | |\n|---|---|\n| `log(a · b)` | `log a + log b` |\n| `log(a / b)` | `log a − log b` |\n| `log(aⁿ)` | `n · log a` |",
        "The last rule is the key to unknown exponents: it brings x down from the exponent, so you can solve for it."
      ],
      why: "Savings, debt, viruses, medicine in your blood and radioactive material all change by a factor. People often underestimate that, because it starts slowly.",
      example: ["**$2,000 grows at 6% a year. When does it reach $5,000?**", "`2000 · 1.06ˣ = 5000`, so `1.06ˣ = 2.5`", "Take the logarithm on both sides: `x · log 1.06 = log 2.5`", "`x = log 2.5 / log 1.06 = 0.3979 / 0.0253 = 15.7` years", "**Check:** `2000 · 1.06^15.7 ≈ 4,993`. Close, and the rest is rounding."],
      notes: ["Get the power alone first. Only then take the logarithm.", "2000 · 1.06 is one step. Never multiply 2000 · 1.06 first and then raise it to a power."],
      practice: [["What is `log₃ 81`?", "4, because `3⁴ = 81`."], ["A car worth $20,000 loses 15% a year. Write the function.", "`y = 20000 · 0.85ˣ`"], ["What is `log 1000`?", "3"]],
      numbers: {
        task: "Round to two decimal places if necessary.",
        fields: [["$500 at 4% for 10 years", "dollars", round(500 * 1.04 ** 10), "500 · 1.04¹⁰", 0.02], ["log₅ 125", "", 3, "5 to which power is 125?"], ["A medicine has a half-life of 6 hours. How many mg of 80 mg are left after 18 hours?", "mg", 10, "Three half-lives"], ["3ˣ = 50. What is x?", "", round(Math.log(50) / Math.log(3)), "log 50 / log 3", 0.01], ["Years until money doubles at 7%", "years", round(Math.log(2) / Math.log(1.07)), "log 2 / log 1.07", 0.02]],
        hints: ["For the last one, the starting amount doesn't matter: 1.07ˣ = 2."],
        solution: `\`500 · 1.4802 = ${round(500 * 1.04 ** 10)}\`. \`5³ = 125\`. 80, 40, 20, 10. \`log 50 / log 3 = ${round(Math.log(50) / Math.log(3))}\`. \`log 2 / log 1.07 = ${round(Math.log(2) / Math.log(1.07))}\`.`
      },
      quiz: [
        ["A town grows by 3% a year. What is the factor b?", "1.03 || 100% stay and 3% are added.", "0.03 || Then almost everybody would be gone after a year.", "3 || That would be three times as many people every year."],
        ["What does `log₂ 32` ask?", "2 to which power is 32? || The answer is 5.", "What is 2 times 32? || A logarithm looks for an exponent.", "What is 32 squared? || It works in the other direction."],
        ["Which one is exponential?", "A rumor: every person tells two others each hour || The number multiplies by a factor.", "Saving $20 a week || That adds the same amount: linear.", "The height of a thrown ball || That's quadratic."]
      ],
      exam: [
        (r, num) => { const b = r.pick([2, 3, 4, 5]), e = r.int(2, 4); return num(`What is the logarithm of ${b ** e} to the base ${b}?`, e, [b ** e / b, b, e + 1], `${b} to the power of ${e} is ${b ** e}.`); },
        (r, num) => { const half = r.int(2, 9), times = r.int(2, 4), start = r.pick([160, 240, 320, 400]); return num(`A substance has a half-life of ${half} days. You start with ${start} g. How much is left after ${half * times} days?`, start / 2 ** times, [start / (2 * times), start / times, start / 2 ** (times + 1)], `${times} half-lives: ${start} / ${2 ** times} = ${start / 2 ** times} g.`, { unit: "g" }); },
        ["What is `log 2 + log 50`?", "2", ["log 52", "100", "log 25"], "Adding logarithms multiplies the numbers: log 100 = 2."]
      ],
      build: ["Watch something cool down", "Measure a real decay and find its factor.", ["Measure warm (not boiling) water every 5 minutes for 45 minutes", "Subtract the room temperature from each value", "Divide each value by the one before. Are the factors similar?", "Write the function and draw it with your points", "Predict when it's 5 degrees above the room, and test it"]]
    },
    {
      id: "a2-sequences", title: "Sequences and series", goal: "Find any term of a pattern, and add up long lists without adding.", words: "sequence, series, arithmetic, geometric, sum, sigma, common difference, common ratio",
      explain: [
        "A **sequence** is a list with a rule. A **series** is its sum.",
        "| | Arithmetic | Geometric |\n|---|---|---|\n| Rule | add **d** each time | multiply by **r** each time |\n| Example | 5, 8, 11, 14 | 3, 6, 12, 24 |\n| Term number n | `aₙ = a₁ + (n − 1) · d` | `aₙ = a₁ · rⁿ⁻¹` |\n| Sum of n terms | `n · (a₁ + aₙ) / 2` | `a₁ · (1 − rⁿ) / (1 − r)` |",
        "It's `n − 1` and not `n`, because the first term needs no step.",
        "The sum of an arithmetic series is *number of terms times the average of first and last*. That's how you add 1 to 100 in seconds: `100 · 101 / 2 = 5050`.",
        "If r is between −1 and 1, a geometric series can go on forever and still have a sum: `a₁ / (1 − r)`. For example `1/2 + 1/4 + 1/8 + ... = 1`.",
        "The sign **Σ** (sigma) means \"add up\": `Σ (2k + 1)` for k = 1 to 4 is `3 + 5 + 7 + 9 = 24`."
      ],
      why: "Regular savings, loan payments, seats in a theater and repeated doses of medicine are series. One formula replaces hundreds of additions.",
      example: ["**A theater has 20 seats in the first row and 2 more in every next row. There are 25 rows. How many seats?**", "Last row: `20 + 24 · 2 = 68`", "Sum: `25 · (20 + 68) / 2 = 25 · 44 = 1,100` seats", "**You save $100 a month and it grows by 0.5% each month. What do you have after 24 payments?**", "Geometric with r = 1.005: `100 · (1 − 1.005²⁴) / (1 − 1.005) ≈ $2,543`"],
      notes: ["First question: do I add or multiply? Compare two pairs of neighbors.", "Check a formula with n = 1. It has to give the first term."],
      practice: [["Find the 10th term of 7, 11, 15, ...", "`7 + 9 · 4 = 43`"], ["Find the 6th term of 2, 6, 18, ...", "`2 · 3⁵ = 486`"], ["Add `8 + 4 + 2 + 1 + ...` forever.", "`8 / (1 − 0.5) = 16`"]],
      numbers: {
        task: "Decide first: arithmetic or geometric?",
        fields: [["20th term of 3, 8, 13, ...", "", 98, "3 + 19 · 5"], ["Sum of its first 20 terms", "", 1010, "20 · (3 + 98) / 2"], ["7th term of 5, 10, 20, ...", "", 320, "5 · 2⁶"], ["Sum of its first 7 terms", "", 635, "5 · (1 − 2⁷) / (1 − 2)"], ["9 + 3 + 1 + 1/3 + ... forever", "", 13.5, "9 / (1 − 1/3)"]],
        hints: ["n − 1 steps lead to term number n."],
        solution: "`3 + 95 = 98`. `20 · 101 / 2 = 1010`. `5 · 64 = 320`. `5 · 127 = 635`. `9 / (2/3) = 13.5`."
      },
      quiz: [
        ["What kind of sequence is 81, 27, 9, 3?", "Geometric with r = 1/3 || Every number is a third of the one before.", "Arithmetic with d = −54 || That fits only the first step.", "Neither || Divide neighbors: always 1/3."],
        ["Why n − 1 in `a₁ + (n − 1) · d`?", "The first term is there before any step || Term 5 needs four steps.", "Because sequences start at 0 || They can start anywhere.", "It's only a habit || With n you'd get the wrong term."],
        ["Which infinite series has a sum?", "10 + 5 + 2.5 + ... || r = 0.5, and the pieces shrink fast enough. The sum is 20.", "1 + 2 + 4 + ... || It grows without end.", "3 + 3 + 3 + ... || It grows without end, too."]
      ],
      exam: [
        (r, num) => { const a = r.int(1, 12), d = r.int(2, 9), k = r.int(8, 25); return num(`The sequence starts ${a}, ${a + d}, ${a + 2 * d}, ... What is term number ${k}?`, a + (k - 1) * d, [a + k * d, a * k, k * d], `${a} + ${k - 1} · ${d} = ${a + (k - 1) * d}.`); },
        (r, num) => { const k = r.int(2, 9) * 10; return num(`What is 1 + 2 + 3 + ... + ${k}?`, k * (k + 1) / 2, [k * k, k * k / 2, k * (k + 1)], `${k} · ${k + 1} / 2 = ${k * (k + 1) / 2}.`); },
        (r, num) => { const a = r.int(1, 5), q = r.int(2, 3), k = r.int(4, 6); return num(`The sequence starts ${a}, ${a * q}, ${a * q * q}, ... What is term number ${k}?`, a * q ** (k - 1), [a * q ** k, a + (k - 1) * q, a * q * k], `${a} · ${q} to the power of ${k - 1} = ${a * q ** (k - 1)}.`); }
      ],
      build: ["Model something that changes", "This is the class project. Collect data about something that changes, and find the function that describes it best.", ["Choose a topic: followers, prices, temperature, a plant, population, or savings", "Get at least ten data points and note where they come from", "Draw them. Which shape do you see: line, parabola, exponential, root?", "Find the formula, and test a second kind of function against it", "Use a logarithm or an equation to answer one question with \"when\"", "Say how far into the future you trust your model, and why not farther", "Present everything on two pages with one graph"]]
    }
  ]);
})();
