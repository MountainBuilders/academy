// algebra-1.js = High School Math, class 1. How to write a class: see the top of js/courses/high-school.js
(() => {
  const { lessonChart: chart } = MB;
  const n = (value) => String(value).replace("-", "−"); // a real minus sign
  const plus = (value) => (value < 0 ? `− ${-value}` : `+ ${value}`);

  MB.schoolClass("high-school-math", {
    id: "algebra-1", title: "Algebra 1", project: "a1-quadratics",
    text: "Letters for numbers you don't know yet. You solve equations, draw lines and meet your first curves. Every later math class uses this one.",
    skills: ["Solving equations and inequalities", "Writing and graphing linear functions", "Solving systems of equations", "Factoring and solving quadratic equations"],
    resources: [["OpenStax Elementary Algebra 2e", "https://openstax.org/details/books/elementary-algebra-2e", "a complete free textbook"], ["Khan Academy: Algebra 1", "https://www.khanacademy.org/math/algebra", "free videos and exercises"]]
  }, [
    {
      id: "a1-equations", title: "Solving equations", goal: "Find the number that makes an equation true, and prove that it's right.", words: "equation, variable, solve, x, balance, like terms, distributive property",
      explain: [
        "An **equation** says that two things are equal. In `3x + 5 = 20`, the letter `x` stands for a number we don't know yet. Solving means finding the number that makes it true.",
        "Think of a scale in balance. Whatever you do to one side, you do to the other side too. Then it stays in balance.",
        "Work backward to get `x` alone:",
        "1. **Clean up** each side. Remove parentheses, then combine like terms: `2x + 5x` is `7x`.\n2. **Collect** the `x` terms on one side and the numbers on the other by adding or subtracting.\n3. **Divide** by the number in front of `x`.\n4. **Check** by putting your answer into the first equation.",
        "The **distributive property** removes parentheses: `4(x + 3) = 4x + 12`. The 4 multiplies *both* parts inside.",
        "Two special cases: if the `x` disappears and you get something false such as `3 = 7`, there is **no solution**. If you get something always true such as `5 = 5`, **every number** is a solution."
      ],
      why: "Any question of the kind \"how many until...\" is an equation: how many hours until I can pay for it, how many miles until the tank is empty.",
      example: ["**Solve** `5(x − 2) = 2x + 11`", "| Step | Equation |\n|---|---|\n| Remove the parentheses | `5x − 10 = 2x + 11` |\n| Subtract `2x` on both sides | `3x − 10 = 11` |\n| Add 10 on both sides | `3x = 21` |\n| Divide by 3 | `x = 7` |", "**Check:** left side `5(7 − 2) = 25`, right side `2 · 7 + 11 = 25`. Both are 25, so it's right."],
      notes: ["Every line has the same solution as the line before it.", "The check takes ten seconds and finds almost every mistake."],
      practice: [["Solve `x + 9 = 4`.", "Subtract 9: `x = −5`."], ["Solve `6x − 4 = 26`.", "Add 4: `6x = 30`. Divide by 6: `x = 5`."], ["Solve `x/3 + 2 = 6`.", "Subtract 2: `x/3 = 4`. Multiply by 3: `x = 12`."], ["Solve `2(x + 1) = 2x + 5`.", "`2x + 2 = 2x + 5` gives `2 = 5`. That's false, so there is no solution."]],
      numbers: {
        task: ["Solve each equation on paper, check it, then type in the value of `x`.", "The last one is a story: a gym costs $25 to join and $18 a month. You've paid $169 in total."],
        fields: [["4x + 7 = 31", "", (31 - 7) / 4, "Subtract 7 first, then divide by 4."], ["3(x − 5) = 12", "", 12 / 3 + 5, "3x − 15 = 12, so 3x = 27."], ["7x − 8 = 2x + 22", "", 30 / 5, "Subtract 2x on both sides, then add 8."], ["9 − 2x = 15", "", (9 - 15) / 2, "−2x = 6. Watch the minus sign."], ["Months at the gym", "months", (169 - 25) / 18, "25 + 18x = 169"]],
        hints: ["Do the opposite: minus undoes plus, divided by undoes times.", "Put your answer into the first equation. Are both sides equal?"],
        solution: "1. `4x = 24`, `x = 6`\n2. `3x − 15 = 12`, `3x = 27`, `x = 9`\n3. `5x = 30`, `x = 6`\n4. `−2x = 6`, `x = −3`\n5. `25 + 18x = 169`, `18x = 144`, `x = 8`"
      },
      quiz: [
        ["What is the first step in `5x − 3 = 17`?", "Add 3 on both sides || Then 5x stands alone, and you can divide.", "Subtract 3 on both sides || That gives 5x − 6. You need the opposite of −3.", "Divide only the 17 by 5 || Whatever you do must happen to the whole of both sides."],
        ["What is `3(x + 4)` without parentheses?", "`3x + 12` || The 3 multiplies both parts.", "`3x + 4` || The 4 has to be multiplied too.", "`7x` || x and 4 aren't like terms, so they can't be added."],
        ["You end up with `0 = 0`. What does it mean?", "Every number is a solution || Both sides were the same expression in different clothes.", "The solution is 0 || Then you would have x = 0.", "There is no solution || That's when you get something false, such as 0 = 4."]
      ],
      exam: [
        (r, num) => { const a = r.int(2, 9), x = r.int(-8, 12), b = r.int(2, 20); return num(`Solve ${a}x + ${b} = ${n(a * x + b)}. What is x?`, x, [(a * x + 2 * b) / a, a * x, -x], `Subtract ${b}: ${a}x = ${n(a * x)}. Divide by ${a}: x = ${n(x)}.`); },
        (r, num) => { const x = r.int(2, 12), a = r.int(5, 9), c = r.int(2, 4), b = r.int(1, 15); return num(`Solve ${a}x − ${b} = ${c}x + ${(a - c) * x - b}. What is x?`, x, [x + 1, x - 1, 2 * x], `Subtract ${c}x: ${a - c}x − ${b} = ${(a - c) * x - b}. Add ${b}: ${a - c}x = ${(a - c) * x}. So x = ${x}.`); },
        ["How many solutions does `2x + 6 = 2(x + 3)` have?", "Infinitely many", ["None", "Exactly one", "Exactly two"], "The right side is 2x + 6 too, so every number works."]
      ],
      build: ["Three equations from my life", "Turn three real questions into equations and solve them.", ["Find three questions with an unknown number, such as saving, distance or recipes", "Say what x stands for, with its unit", "Write and solve each equation", "Check each answer in the story, not only in the equation"]]
    },
    {
      id: "a1-inequalities", title: "Inequalities and absolute value", goal: "Solve questions with \"at least\" and \"at most\", and show the answer on a number line.", words: "inequality, greater than, less than, at least, at most, absolute value, number line",
      explain: [
        "An **inequality** compares two sides that don't have to be equal. Its answer is a whole range of numbers.",
        "| Sign | Say | Words in stories |\n|---|---|---|\n| `<` | less than | under, fewer than |\n| `>` | greater than | over, more than |\n| `≤` | less than or equal | at most, no more than |\n| `≥` | greater than or equal | at least, no less than |",
        "You solve it like an equation, with **one extra rule**: when you multiply or divide by a *negative* number, turn the sign around. Look at `2 < 5`. Times −1, that's `−2` and `−5`, and now `−2 > −5`.",
        "On a number line, an open circle means the number itself doesn't belong, and a filled circle means it does.",
        "**Absolute value** `|x|` is the distance from zero, so it's never negative: `|−6| = 6`.",
        "- `|x| = 4` has two answers: 4 and −4.\n- `|x| < 4` means closer than 4 to zero: `−4 < x < 4`.\n- `|x| > 4` means farther away: `x < −4` or `x > 4`."
      ],
      why: "Real limits are inequalities: a budget, a speed limit, a minimum grade, a weight limit on a bridge.",
      example: ["**Solve** `−3x + 4 ≥ 19`", "| Step | |\n|---|---|\n| Subtract 4 | `−3x ≥ 15` |\n| Divide by −3 and turn the sign | `x ≤ −5` |", "**Test a number from the answer:** x = −6 gives `18 + 4 = 22`, and 22 ≥ 19 is true. **Test one outside:** x = 0 gives 4, and 4 ≥ 19 is false."],
      notes: ["Testing one number inside and one outside shows right away if you forgot to turn the sign."],
      practice: [["Solve `x − 7 < 2`.", "`x < 9`"], ["Solve `−2x < 10`.", "Divide by −2 and turn the sign: `x > −5`."], ["Solve `|x − 3| = 5`.", "x is 5 away from 3, so `x = 8` or `x = −2`."], ["Write as an inequality: you need at least 70 points.", "`p ≥ 70`"]],
      numbers: {
        task: ["Find the border number of each inequality, and the answers of the last two.", "You have $60. A ticket costs $18 and each game costs $3.50. How many games can you play at most?"],
        fields: [["5x − 3 > 22, so x is greater than", "", 25 / 5, "Add 3, then divide by 5."], ["−4x ≤ 28, so x is greater than or equal to", "", -7, "Divide by −4. The sign turns, and the result is negative."], ["Largest number of games", "games", 12, "18 + 3.5g ≤ 60"], ["|x + 2| = 9: the larger solution", "", 7, "x + 2 = 9"], ["|x + 2| = 9: the smaller solution", "", -11, "x + 2 = −9"]],
        hints: ["Solve it like an equation, then think about the direction of the sign.", "You can't play half a game. Round down when money is the limit."],
        solution: "1. `5x > 25`, `x > 5`\n2. `x ≥ −7`\n3. `3.5g ≤ 42`, `g ≤ 12`\n4. and 5. `x + 2 = 9` gives 7, and `x + 2 = −9` gives −11."
      },
      quiz: [
        ["When do you turn the inequality sign around?", "When you multiply or divide by a negative number || The order of numbers flips on the other side of zero.", "Whenever a minus sign appears || Subtracting on both sides changes nothing about the direction.", "Never || Try 2 < 5 times −1."],
        ["\"At most 12 people\" is...", "`p ≤ 12` || 12 is allowed, more isn't.", "`p ≥ 12` || That's at least 12.", "`p < 12` || Then 12 itself wouldn't be allowed."],
        ["How many solutions does `|x| = −3` have?", "None || A distance can't be negative.", "Two: 3 and −3 || Both have the absolute value 3, not −3.", "One: −3 || The absolute value of −3 is 3."]
      ],
      exam: [
        (r, num) => { const a = r.int(2, 8), x = r.int(1, 9); return num(`−${a}x < ${a * x}. Then x is greater than...`, -x, [x, a * x, -a * x], `Divide by −${a} and turn the sign: x > ${n(-x)}.`); },
        (r, num) => { const c = r.int(2, 9), d = c + r.int(1, 9); return num(`|x − ${c}| = ${d}. What is the smaller solution?`, c - d, [c + d, d - c, -c - d], `x is ${d} away from ${c}: ${c} − ${d} = ${n(c - d)}, or ${c + d}.`); },
        ["Which numbers solve `|x| < 3`?", "All numbers between −3 and 3", ["All numbers below 3", "Only 3 and −3", "All numbers below −3 or above 3"], "They are closer than 3 to zero."]
      ],
      build: ["The limits of my week", "Describe a real week with inequalities.", ["List five limits: time, money, sleep, distance or data", "Write each one with <, >, ≤ or ≥, and say what the letter means", "Solve one that has two steps", "Draw two of them on a number line"]]
    },
    {
      id: "a1-lines", title: "Lines and slope", goal: "Read the slope and starting value of a line, and write its equation.", words: "slope, line, linear function, y-intercept, graph, rate of change, rise over run, y = mx + b",
      explain: [
        "A **linear function** changes by the same amount in every step. Its graph is a straight line, and its equation is `y = mx + b`.",
        "- **b** is the **y-intercept**: where the line crosses the y-axis, the value at the start.\n- **m** is the **slope**: how much y changes when x grows by 1.",
        "Slope is **rise over run**: `m = (y₂ − y₁) / (x₂ − x₁)`. Going up to the right is positive, going down is negative, a flat line has slope 0, and a vertical line has no slope at all.",
        chart({ title: "Two phone plans", x: { label: "Gigabytes", max: 10 }, y: { label: "Cost", unit: "$", max: 60 }, lines: [{ name: "20 + 3x", of: (x) => 20 + 3 * x }, { name: "10 + 5x", of: (x) => 10 + 5 * x }] }),
        "To write an equation from two points: find `m`, then put one point into `y = mx + b` and solve for `b`.",
        "**Parallel** lines have the same slope. **Perpendicular** lines (90° to each other) have slopes that multiply to −1, such as 2 and −1/2."
      ],
      why: "Slope is a rate: dollars per hour, miles per gallon, degrees per minute. If you can read it, you can predict what comes next.",
      example: ["**Find the line through (2, 7) and (5, 16).**", "`m = (16 − 7) / (5 − 2) = 9 / 3 = 3`", "Put in the point (2, 7): `7 = 3 · 2 + b`, so `b = 1`.", "**The line is `y = 3x + 1`.** Check with the other point: `3 · 5 + 1 = 16`. Right."],
      notes: ["Always check with the point you did *not* use.", "Subtract both coordinates in the same order, or the sign of the slope is wrong."],
      practice: [["What are the slope and the y-intercept of `y = −2x + 9`?", "Slope −2, y-intercept 9."], ["What is the slope through (1, 4) and (3, 4)?", "`(4 − 4) / (3 − 1) = 0`. The line is flat."], ["Write `2x + y = 8` in the form y = mx + b.", "`y = −2x + 8`"], ["A line has slope 4. What is the slope of a line perpendicular to it?", "`−1/4`, because `4 · (−1/4) = −1`."]],
      numbers: {
        task: ["A plumber charges a fixed fee plus a price per hour. 2 hours cost $145, and 5 hours cost $280.", "Find the equation `y = mx + b`, then use it."],
        fields: [["Slope m, the price of one hour", "dollars", (280 - 145) / 3, "(280 − 145) / (5 − 2)"], ["y-intercept b, the fixed fee", "dollars", 145 - 90, "145 = 45 · 2 + b"], ["Cost of 8 hours", "dollars", 45 * 8 + 55, "y = 45 · 8 + 55"], ["Hours for a bill of $235", "hours", (235 - 55) / 45, "Solve 45x + 55 = 235."]],
        hints: ["The two bills are two points: (2, 145) and (5, 280)."],
        solution: "`m = 135 / 3 = 45`. Then `145 = 90 + b`, so `b = 55`. The equation is `y = 45x + 55`.\n\n8 hours: `360 + 55 = 415`. For $235: `45x = 180`, `x = 4`."
      },
      quiz: [
        ["What does the slope of a cost graph with x = hours tell you?", "The price of one more hour || Slope is the change of y for one step of x.", "The price before you start || That's the y-intercept.", "The total cost || That's the y value at a point."],
        ["Which line is parallel to `y = 3x − 2`?", "`y = 3x + 8` || Same slope, different start.", "`y = −3x − 2` || That one falls.", "`y = 2x − 3` || The slope is 2, not 3."],
        ["What is the slope of a vertical line?", "It has none || The run is 0, and nobody can divide by 0.", "0 || That's a flat line.", "1 || That one goes up at 45°."]
      ],
      exam: [
        (r, num) => { const m = r.int(-5, 6) || 2, x1 = r.int(0, 4), d = r.int(2, 5), y1 = r.int(-3, 9); return num(`What is the slope of the line through (${x1}, ${n(y1)}) and (${x1 + d}, ${n(y1 + m * d)})?`, m, [-m, m * d, 1 / m], `Rise ${n(m * d)}, run ${d}: ${n(m * d)} / ${d} = ${n(m)}.`); },
        (r, num) => { const m = r.int(2, 7), b = r.int(-9, 9) || 4, x = r.int(2, 6); return num(`A line has slope ${m} and goes through (${x}, ${n(m * x + b)}). What is its y-intercept?`, b, [-b, m * x + b, m], `${n(m * x + b)} = ${m} · ${x} + b, so b = ${n(b)}.`); },
        ["Which slope belongs to a line perpendicular to `y = 2x + 1`?", "−1/2", ["2", "−2", "1/2"], "The two slopes have to multiply to −1."]
      ],
      build: ["Measure a rate", "Collect real data that grows in even steps, and find its line.", ["Choose something: a candle burning down, water filling a bucket, pages per minute", "Measure at least five points", "Draw them on graph paper with a line through them", "Find the slope and the y-intercept, with units", "Predict one value you haven't measured, then test it"]]
    },
    {
      id: "a1-systems", title: "Systems of equations", goal: "Find the one pair of numbers that makes two equations true.", words: "system, substitution, elimination, intersection, two equations, two unknowns",
      explain: [
        "Two unknown numbers need two equations. Together they are a **system**. Its solution is a pair `(x, y)` that makes both true. On a graph, it's the point where two lines cross.",
        "**Substitution** works well when one letter already stands alone. Put its expression into the other equation.",
        "**Elimination** adds or subtracts the equations so that one letter disappears. Multiply an equation first if you have to.",
        "- Lines that cross: **one** solution.\n- Parallel lines: **no** solution. You get something false such as `0 = 5`.\n- The same line twice: **infinitely many** solutions. You get `0 = 0`."
      ],
      why: "Which plan is cheaper, and from when on? Where do income and costs meet? Those are systems, and the crossing point is the answer.",
      example: ["**216 tickets were sold for $1,340. Adults paid $8, students $5.** How many of each?", "`a + s = 216` and `8a + 5s = 1340`", "Multiply the first by 5: `5a + 5s = 1080`. Subtract it from the second: `3a = 260`. That gives 86.67 adults.", "**A part of a person?** The numbers in the story can't be right. With $1,341 it works: `3a = 261`, `a = 87`, `s = 129`. Check: `8 · 87 + 5 · 129 = 696 + 645 = 1341`."],
      notes: ["A strange answer is information. Here it showed that the money was counted wrong.", "Define your letters first: a = number of adults, not \"adults\"."],
      practice: [["Solve `y = 2x` and `x + y = 12`.", "`x + 2x = 12`, so `x = 4` and `y = 8`."], ["Solve `x + y = 10` and `x − y = 4`.", "Add them: `2x = 14`, `x = 7`, `y = 3`."], ["Solve `y = 3x + 1` and `y = 3x − 2`.", "Same slope, different start: parallel. No solution."]],
      numbers: {
        task: ["Solve both systems.", "**A:** `2x + 3y = 23` and `x = y − 1`", "**B:** 3 tacos and 2 drinks cost $17. 5 tacos and 2 drinks cost $25."],
        fields: [["A: x", "", 4, "Put y − 1 in for x: 2(y − 1) + 3y = 23"], ["A: y", "", 5, "5y − 2 = 23"], ["B: price of a taco", "dollars", 4, "Subtract the two equations. The drinks disappear."], ["B: price of a drink", "dollars", 2.5, "3 · 4 + 2d = 17"]],
        hints: ["For A, use substitution. For B, use elimination."],
        solution: "**A:** `2y − 2 + 3y = 23`, `5y = 25`, `y = 5`, `x = 4`.\n\n**B:** `2t = 8`, `t = 4`. Then `12 + 2d = 17`, `d = 2.5`."
      },
      quiz: [
        ["What does the solution of a system look like on a graph?", "The point where the lines cross || It lies on both lines, so it makes both equations true.", "The point where a line crosses the x-axis || That's only about one line.", "The steeper line || A solution is a point."],
        ["Two lines have the same slope and different y-intercepts. How many solutions?", "None || They are parallel and never meet.", "One || They would have to cross.", "Infinitely many || Then the y-intercepts would be equal too."],
        ["When is substitution the easier way?", "When a letter already stands alone || Then you can put it in right away.", "When both equations have large numbers || That doesn't decide it.", "Only when the lines are parallel || Then there is nothing to find."]
      ],
      exam: [
        (r, num) => { const x = r.int(3, 14), y = r.int(1, x - 1); return num(`x + y = ${x + y} and x − y = ${x - y}. What is x?`, x, [y, x + y, x - y], `Add both: 2x = ${2 * x}, so x = ${x}.`); },
        (r, num) => { const m = r.int(2, 5), x = r.int(2, 8); return num(`y = ${m}x and x + y = ${x + m * x}. What is y?`, m * x, [x, m, x + m * x], `x + ${m}x = ${x + m * x}, so x = ${x} and y = ${m * x}.`); },
        (r, num) => { const a = r.int(20, 40), b = a + r.int(5, 20) * 2, p = r.int(2, 5), months = r.int(3, 12); return num(`Plan A costs $${b + 0} to start and $${p} a month. Plan B costs $${b - months * 2} to start and $${p + 2} a month. After how many months do they cost the same?`, months, [months + 2, months * 2, p], `${b} + ${p}m = ${b - months * 2} + ${p + 2}m gives ${months * 2} = 2m, so m = ${months}.`); }
      ],
      build: ["Which offer wins?", "Compare two real offers with a fixed price and a price per use.", ["Find two offers: phone plans, gyms, streaming, rides or printing", "Write an equation for each", "Find the point where they cost the same", "Draw both lines", "Write one sentence of advice: choose A if..., choose B if..."]]
    },
    {
      id: "a1-exponents", title: "Exponents and polynomials", goal: "Use the exponent rules, and add and multiply polynomials.", words: "exponent, power, polynomial, foil, scientific notation, monomial, binomial",
      explain: [
        "An **exponent** counts how often a number is multiplied by itself: `x⁴ = x · x · x · x`. All the rules come from that.",
        "| Rule | Example |\n|---|---|\n| Same base, multiply: add the exponents | `x³ · x² = x⁵` |\n| Same base, divide: subtract them | `x⁷ / x² = x⁵` |\n| Power of a power: multiply them | `(x³)² = x⁶` |\n| Zero as an exponent | `x⁰ = 1` (x isn't 0) |\n| Negative exponent: one over it | `x⁻² = 1 / x²` |",
        "**Scientific notation** writes very big and small numbers short: `4,500,000 = 4.5 · 10⁶` and `0.0003 = 3 · 10⁻⁴`.",
        "A **polynomial** is a sum of terms such as `3x² − 5x + 2`. To add polynomials, combine like terms. `x²` and `x` are not alike.",
        "To multiply two binomials, multiply **every** term of the first by every term of the second: `(x + 3)(x + 5) = x² + 5x + 3x + 15 = x² + 8x + 15`.",
        "Two patterns worth knowing: `(a + b)² = a² + 2ab + b²` and `(a + b)(a − b) = a² − b²`."
      ],
      why: "Areas, interest, computer memory and the distance to stars all use powers. And the next lesson runs this multiplication backward.",
      example: ["**Multiply** `(2x − 3)(x + 4)`", "`2x · x = 2x²`, `2x · 4 = 8x`, `−3 · x = −3x`, `−3 · 4 = −12`", "**Together:** `2x² + 5x − 12`", "**Test with x = 1:** `(2 − 3)(1 + 4) = −5`, and `2 + 5 − 12 = −5`. Right."],
      notes: ["Testing with x = 1 is quick. If both sides differ, look for a sign mistake first."],
      practice: [["Simplify `x⁵ · x³`.", "`x⁸`"], ["Simplify `(2x²)³`.", "`8x⁶`. The 2 gets the exponent too."], ["What is `5⁻²`?", "`1/25`, which is 0.04."], ["Multiply `(x + 7)(x − 7)`.", "`x² − 49`"]],
      numbers: {
        task: "Work these out. For the products, type in the missing number.",
        fields: [["2³ · 2⁴", "", 2 ** 7, "Add the exponents: 2⁷."], ["10⁶ / 10⁴", "", 100, "Subtract the exponents."], ["4⁻¹ as a decimal", "", 0.25, "One over 4."], ["(x + 6)(x + 2) = x² + ?x + 12", "", 8, "2x + 6x"], ["(x − 5)² = x² − 10x + ?", "", 25, "−5 · −5"]],
        hints: ["Write the power out if you don't trust a rule: 2³ · 2⁴ is seven twos."],
        solution: "`2⁷ = 128`, `10² = 100`, `1/4 = 0.25`, `2x + 6x = 8x`, `(−5)(−5) = 25`"
      },
      quiz: [
        ["What is `x³ · x³`?", "`x⁶` || Three factors and three more are six.", "`x⁹` || That would be (x³)³.", "`2x³` || That's x³ + x³."],
        ["What is `(x + 4)²`?", "`x² + 8x + 16` || It means (x + 4)(x + 4), and the middle is 4x + 4x.", "`x² + 16` || The middle part is missing. That's the most common mistake in algebra.", "`2x + 8` || That's 2(x + 4)."],
        ["How is 0.00052 written in scientific notation?", "`5.2 · 10⁻⁴` || The point moves four places to the right.", "`52 · 10⁻⁵` || The value is right, but the first number has to be between 1 and 10.", "`5.2 · 10⁴` || That's 52,000."]
      ],
      exam: [
        (r, num) => { const a = r.int(2, 9), b = r.int(2, 9); return num(`(x + ${a})(x + ${b}) = x² + ?x + ${a * b}. Which number is missing?`, a + b, [a * b, Math.abs(a - b), 2 * a], `The middle part is ${b}x + ${a}x = ${a + b}x.`); },
        (r, num) => { const base = r.pick([2, 3]), a = r.int(2, 3), b = r.int(1, 2); return num(`What is ${base}${"⁰¹²³⁴⁵"[a]} · ${base}${"⁰¹²³⁴⁵"[b]}?`, base ** (a + b), [base ** (a * b), (2 * base) ** (a + b), base * (a + b)], `Add the exponents: ${base} to the power of ${a + b} is ${base ** (a + b)}.`); },
        ["What is `(3x)²`?", "9x²", ["3x²", "6x", "6x²"], "The square belongs to the 3 and to the x."]
      ],
      build: ["From an atom to the Sun", "Make a size chart in scientific notation.", ["Choose eight things from very small to very large", "Look up their size in meters and note the source", "Write each in scientific notation", "Calculate how many times larger each one is than the one before", "Draw the chart with one step for each power of ten"]]
    },
    {
      id: "a1-quadratics", title: "Factoring and quadratic equations", goal: "Factor a trinomial and solve quadratic equations.", words: "quadratic, factoring, parabola, zero product property, vertex, roots, trinomial",
      explain: [
        "A **quadratic equation** has an `x²` in it, such as `x² + 5x + 6 = 0`. It can have two solutions, one, or none among the real numbers.",
        "**Factoring** runs multiplication backward. For `x² + bx + c`, look for two numbers that **multiply to c** and **add to b**. For `x² + 5x + 6`, that's 2 and 3, so it's `(x + 2)(x + 3)`.",
        "Then use the **zero product property**: a product is zero only if one of its factors is zero. `(x + 2)(x + 3) = 0` means `x = −2` or `x = −3`.",
        "One side must be **0** first. And always take out a common factor before anything else: `3x² − 12x = 3x(x − 4)`.",
        "The graph of a quadratic function is a **parabola**. It opens upward if the number in front of `x²` is positive. The solutions are the places where it crosses the x-axis, and the **vertex** is its lowest or highest point, exactly halfway between them.",
        chart({ title: "y = x² − 4x + 3 crosses the x-axis at 1 and 3. The vertex is at x = 2", x: { label: "x", min: -1, max: 5 }, y: { label: "y", min: -2, max: 8 }, lines: [{ name: "y", of: (x) => x * x - 4 * x + 3 }] })
      ],
      why: "Thrown balls, water jets, bridges, areas and profits follow parabolas. The solutions tell you where the ball lands, and the vertex tells you how high it flies.",
      example: ["**Solve** `x² = 2x + 15`", "Bring everything to one side: `x² − 2x − 15 = 0`", "Two numbers with the product −15 and the sum −2: **−5 and 3**", "`(x − 5)(x + 3) = 0`, so **x = 5 or x = −3**", "**Check:** `25 = 10 + 15` and `9 = −6 + 15`. Both are true."],
      notes: ["If c is negative, the two numbers have different signs.", "Never divide both sides by x. You'd lose the solution x = 0."],
      practice: [["Factor `x² + 9x + 20`.", "4 and 5: `(x + 4)(x + 5)`"], ["Solve `x² − 49 = 0`.", "`(x + 7)(x − 7) = 0`, so 7 or −7."], ["Solve `x² = 6x`.", "`x² − 6x = 0`, `x(x − 6) = 0`, so 0 or 6."], ["Factor `x² − 8x + 16`.", "−4 and −4: `(x − 4)²`"]],
      numbers: {
        task: ["Solve by factoring.", "The last two belong to a garden: it's 3 feet longer than it is wide, and its area is 40 square feet."],
        fields: [["x² − 7x + 10 = 0: the smaller solution", "", 2, "Product 10, sum −7: −2 and −5"], ["x² − 7x + 10 = 0: the larger solution", "", 5, "Product 10, sum −7: −2 and −5"], ["x² + 4x − 12 = 0: the positive solution", "", 2, "Product −12, sum 4: 6 and −2"], ["Width of the garden", "feet", 5, "w(w + 3) = 40, so w² + 3w − 40 = 0"], ["Length of the garden", "feet", 8, "3 feet more than the width"]],
        hints: ["Bring everything to one side first, so that the other side is 0.", "A width can't be negative."],
        solution: "1. `(x − 2)(x − 5) = 0`: 2 and 5\n2. `(x + 6)(x − 2) = 0`: −6 and 2\n3. `w² + 3w − 40 = (w + 8)(w − 5) = 0`. A width of −8 makes no sense, so it's 5, and the length is 8."
      },
      quiz: [
        ["Which two numbers factor `x² + x − 12`?", "4 and −3 || Product −12, sum 1.", "−4 and 3 || The product is right, but the sum is −1.", "6 and −2 || Their sum is 4."],
        ["Why does one side have to be 0?", "Only then you know that one factor is 0 || If a product is 8, the factors could be almost anything.", "Because parabolas start at 0 || They can start anywhere.", "It doesn't have to be || Then the zero product property can't be used."],
        ["What are the solutions of `(x − 1)(x + 6) = 0`?", "1 and −6 || Each factor becomes 0 at the opposite number.", "−1 and 6 || Put in x = −1: (−2)(5) isn't 0.", "1 and 6 || x = 6 gives 5 · 12."]
      ],
      exam: [
        (r, num) => { const a = r.int(1, 5), b = a + r.int(1, 6); return num(`x² − ${a + b}x + ${a * b} = 0. What is the larger solution?`, b, [a, -b, a + b], `(x − ${a})(x − ${b}) = 0, so x is ${a} or ${b}.`); },
        (r, num) => { const a = r.int(1, 4), b = a + 2 * r.int(1, 4); return num(`A parabola crosses the x-axis at ${a} and ${b}. What is the x value of its vertex?`, (a + b) / 2, [b - a, a + b, a], `The vertex is halfway: (${a} + ${b}) / 2 = ${(a + b) / 2}.`); },
        ["Solve `x² = 5x`.", "x = 0 or x = 5", ["Only x = 5", "x = 5 or x = −5", "x = 25"], "x² − 5x = x(x − 5) = 0. Dividing by x would lose the solution 0."]
      ],
      build: ["Algebra in one real plan", "This is the class project. Plan something real, such as an event, a garden or a small sale, and use every part of Algebra 1.", ["Describe the plan and what you want to find out", "Write a linear equation for the cost, and solve one question with it", "Add one limit as an inequality", "Compare two options with a system, and draw both lines", "Use a quadratic equation for an area, a thrown object or a price", "Check every answer in the real situation", "Explain the plan on two pages, so that somebody without algebra understands your decision"]]
    }
  ]);
})();
