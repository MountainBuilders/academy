// level-1.js = Elevator Mechanics, level 1: Mathematics (modules 1 to 6 of the curriculum).
(() => {
  const { q, n, p, sites } = MB.write;
  const { lessonTrade: trade, lessonChart: chart } = MB;

  MB.addLevel("elevator-mechanics", {
    title: "Mathematics for the trade",
    text: "All the math of the trade, from adding fractions to angles. Work on paper and without a calculator, because the real aptitude test is written that way too.",
    skills: ["Arithmetic, fractions and percent without a calculator", "Solving equations and rearranging formulas", "Geometry and trigonometry", "Technical calculations with units"],
    project: "applied-math",
    lessons: [
      // ------------------------------------------------------------ 1.1
      {
        id: "numbers", stage: "Beginner", title: "Whole numbers, order and minus",
        goal: "Calculate safely on paper, in the right order, also below zero.", minutes: 35,
        words: ["arithmetic", "order of operations", "pemdas", "negative numbers", "multiplication", "division", "elevator", "start"],
        objectives: ["Multiply and divide bigger numbers on paper", "Use the right order of operations", "Add, subtract, multiply and divide with negative numbers", "Check a result with a rough estimate"],
        explain: [
          "This course starts at zero and ends at the door of an apprenticeship. It can't make you an elevator mechanic. That takes four to five years of paid, supervised work and an exam. What it can do is make you ready to get in and to understand what you're taught there.",
          "### Split big numbers",
          "`23 × 14` looks hard. Split it: `23 × 10 = 230` and `23 × 4 = 92`. Together **322**. Division is the question backward: `322 ÷ 14` asks how often 14 fits into 322.",
          "### The order of operations",
          "Everybody has to read `4 + 3 × 2` the same way. The order is:",
          "1. Brackets\n2. Powers, such as 5²\n3. Multiplying and dividing, from left to right\n4. Adding and subtracting, from left to right",
          "So `4 + 3 × 2 = 4 + 6 = 10`. With brackets it's different: `(4 + 3) × 2 = 14`.",
          "### Below zero",
          "Think of a building with a basement. Floor 0 is the lobby, −2 is two floors down.",
          trade`
            size 420 120
            line 30,60 390,60
            line 60,52 60,68
            line 120,52 120,68
            line 180,52 180,68
            line 240,48 240,72
            line 300,52 300,68
            line 360,52 360,68
            text 60 90 "−3"
            text 120 90 "−2"
            text 180 90 "−1"
            text 240 90 "0"
            text 300 90 "1"
            text 360 90 "2"
            arrow 360,36 120,36 "2 − 4 = −2" orange
            title Minus means going left
          `,
          "- Subtracting goes down: `2 − 5 = −3`.\n- Subtracting a negative number goes up: `2 − (−3) = 5`. Taking away a debt makes you richer.\n- Multiplying and dividing: two equal signs give plus, two different signs give minus. `−4 × 3 = −12`, but `−4 × −3 = 12`.",
          "### Estimate first",
          "Before you calculate, round. `48 × 21` is about `50 × 20 = 1,000`. If your result is 10,080, you know that something went wrong. On a test without a calculator, this habit is worth many points."
        ],
        why: "Every formula in this course ends in plain arithmetic. If this is safe, you have your head free for the thinking.",
        terms: [["Sum", "The result of adding"], ["Product", "The result of multiplying"], ["Quotient", "The result of dividing"], ["Integer", "A whole number, also a negative one: −3, 0, 7"], ["Estimate", "A quick, rough result that shows whether the exact one can be right"]],
        worked: [
          { title: "a long line", text: "`20 − (3 + 5) × 2 + 12 ÷ 4 = ?`", steps: ["Brackets first: `3 + 5 = 8`. Now it's `20 − 8 × 2 + 12 ÷ 4`.", "Multiply and divide: `8 × 2 = 16` and `12 ÷ 4 = 3`. Now it's `20 − 16 + 3`.", "From left to right: `20 − 16 = 4`, then `4 + 3 = 7`.", "The result is **7**."] },
          { title: "steel for brackets", text: "17 brackets weigh 26 lb each. A cart carries 500 lb. Is that enough?", steps: ["Estimate: `17 × 26` is about `20 × 25 = 500`. That's close, so you need the exact number.", "`17 × 26 = 17 × 20 + 17 × 6 = 340 + 102 = 442`.", "442 lb is less than 500 lb. It fits, with **58 lb** to spare."] }
        ],
        demo: { text: "The same numbers, two readings.",
          before: { title: "From left to right", text: ["`100 − 10 × 5 + 2`", "`90 × 5 + 2 = 452`", "Wrong. The multiplication had to come first."] },
          after: { title: "In the right order", text: ["`100 − 10 × 5 + 2`", "`100 − 50 + 2 = 52`", "Right. And the estimate agrees: a bit more than half of 100."] },
          notes: ["Write one line for each step. Skipped steps are where mistakes hide.", "When you write a formula yourself, set brackets, even if they aren't needed."] },
        practice: { text: "Paper and pencil. Look at the answer only after yours is written down.", steps: [
          p("`36 × 12 = ?`", "`36 × 10 = 360`, `36 × 2 = 72`, together **432**."),
          p("`5 + 4 × (9 − 6) = ?`", "Brackets: 3. Multiply: `4 × 3 = 12`. Add: **17**."),
          p("`−7 + 12 = ?` and `−7 − 12 = ?`", "**5** and **−19**. Start at −7 and go up 12 or down 12."),
          p("`(−6) × (−4) ÷ 3 = ?`", "Two equal signs give plus: 24. Then `24 ÷ 3 =` **8**."),
          p("An elevator starts at floor 3, goes down 5 floors and then up 9. Where is it?", "`3 − 5 + 9 =` floor **7**.") ] },
        exercise: { kind: "numbers", task: ["Solve these on paper, in the right order."],
          fields: [n("18 + 6 × 7", "", 60, "Multiply before you add."), n("(18 + 6) × 7", "", 168, "Now the brackets come first."), n("50 − 4² × 2", "", 18, "4² is 16. Then multiply, then subtract."), n("−15 + 8 − 6", "", -13, "Go step by step from the left. Type a minus sign for results below zero."), n("−9 × 4 ÷ (−6)", "", 6, "−9 × 4 = −36. Two equal signs then give plus.")],
          hints: ["Write a new line after every step.", "4² means 4 × 4.", "Count the minus signs when you multiply and divide: an even number gives plus."],
          solution: "1. 6 × 7 = 42, plus 18 = **60**\n2. 24 × 7 = **168**\n3. 4² = 16, 16 × 2 = 32, 50 − 32 = **18**\n4. −15 + 8 = −7, −7 − 6 = **−13**\n5. −9 × 4 = −36, −36 ÷ −6 = **6**" },
        quiz: [
          q("What is 8 + 12 ÷ 4?", 1, ["5", "That's (8 + 12) ÷ 4. Divide first."], ["11", "12 ÷ 4 = 3, and 8 + 3 = 11."], ["20", "That leaves out the division."]),
          q("The basement garage is floor −4, the office floor 11. How many floors are between them?", 2, ["7", "11 − 4 forgets that one of them is below zero."], ["11", "That's only the way from the lobby."], ["15", "11 − (−4) = 11 + 4 = 15."]),
          q("Which estimate fits 61 × 29?", 0, ["About 1,800", "60 × 30 = 1,800. The exact result is 1,769."], ["About 180", "One zero is missing."], ["About 900", "That's half of it."]),
          q("−3 × −5 = ?", 0, ["15", "Two equal signs give plus."], ["−15", "That would be −3 × 5."], ["−8", "That's adding, not multiplying."])
        ],
        project: { title: "Your starting point", brief: ["Find out where you stand today. In a few weeks you'll compare, and that keeps you going."], steps: ["Open your [performance page](#/performance/elevator-mechanics) and scroll down to **Aptitude practice**. Take the test \"Math, beginner\" there, without studying first.", "Write down your score and the subjects with the lowest numbers.", "Choose three fixed times a week for this course and put them in your calendar.", "Buy a cheap notebook. Every calculation of this course goes in there.", "Write one sentence on the first page: why do you want this job?"] },
        summary: ["Brackets, powers, multiply and divide, add and subtract: always in this order.", "Equal signs give plus, different signs give minus, when you multiply or divide.", "Estimate first, then calculate, then compare."],
        resources: [sites.khan("math/arithmetic", "Arithmetic")]
      },
      // ------------------------------------------------------------ 1.2
      {
        id: "fractions-decimals", stage: "Beginner", title: "Fractions and decimals",
        goal: "Add, multiply and divide fractions of an inch, and change them into decimals and back.", minutes: 45,
        words: ["fraction", "decimal", "inch", "mixed number", "common denominator", "tape measure"],
        objectives: ["Simplify fractions and turn mixed numbers around", "Add, subtract, multiply and divide fractions", "Calculate with decimals on paper", "Change between fractions and decimals"],
        explain: [
          "American tools and drawings are full of fractions: a 9/16 wrench, a 3/8 bolt, 7 5/8 inches. A **fraction** is a division that isn't finished. `3/4` means 3 parts of something that was cut into 4.",
          trade`
            size 420 110
            box 20 20 90 40 soft blue
            box 110 20 90 40 soft blue
            box 200 20 90 40 soft blue
            box 290 20 90 40
            text 200 88 "3/4: three of four equal parts"
          `,
          "### Same size, other numbers",
          "`3/4 = 6/8 = 12/16`. If you multiply top and bottom by the same number, the size stays. The other way around is called **simplifying**: divide both by the same number until it no longer works. `12/16`: both by 4 is `3/4`.",
          "### Add and subtract",
          "You can only add pieces of the same size. So make the bottoms equal first.",
          "`1/2 + 3/8 = 4/8 + 3/8 = 7/8`",
          "### Multiply and divide",
          "- **Multiply:** top times top, bottom times bottom. `2/3 × 3/5 = 6/15 = 2/5`\n- **Divide:** turn the second fraction over, then multiply. `3/4 ÷ 1/8 = 3/4 × 8/1 = 24/4 = 6`. In words: an eighth fits six times into three quarters.",
          "### Mixed numbers",
          "`2 3/8` means 2 whole ones and 3/8. For multiplying, make it one fraction: `2 × 8 + 3 = 19`, so `19/8`.",
          "### Decimals",
          "Divide the top by the bottom: `3/8 = 3 ÷ 8 = 0.375`. When you add decimals, write the points under each other. When you multiply, forget the points, multiply, then count: as many digits behind the point as both numbers had together. When you divide, move both points until the second number is whole: `12.6 ÷ 0.3 = 126 ÷ 3 = 42`.",
          "| Fraction | 1/16 | 1/8 | 1/4 | 3/8 | 1/2 | 5/8 | 3/4 | 7/8 |\n|---|---|---|---|---|---|---|---|---|\n| Decimal | 0.0625 | 0.125 | 0.25 | 0.375 | 0.5 | 0.625 | 0.75 | 0.875 |",
          "Learn this table by heart. You'll use it for the rest of your working life."
        ],
        why: "On a job, a mistake of 1/16 inch can mean that a part doesn't fit. On the aptitude test, fractions and decimals are named in the official study guide.",
        terms: [["Numerator", "The top number: how many parts"], ["Denominator", "The bottom number: how many parts make a whole"], ["Mixed number", "A whole number and a fraction together: 2 3/8"], ["Simplify", "Divide top and bottom by the same number"], ["Reciprocal", "The fraction turned over: 3/4 becomes 4/3"]],
        worked: [
          { title: "adding two lengths", text: "`2 3/4 + 1 5/8 = ?`", steps: ["Whole numbers: `2 + 1 = 3`.", "Fractions with the same bottom: `6/8 + 5/8 = 11/8`.", "`11/8` is more than one: `1 3/8`.", "Together: `3 + 1 3/8 =` **4 3/8**."] },
          { title: "an example like on the test", text: "`3 1/2 × 2/3 = ?`", steps: ["Mixed number to fraction: `3 1/2 = 7/2`.", "Top times top, bottom times bottom: `14/6`.", "Simplify by 2: `7/3`.", "As a mixed number: **2 1/3**."] },
          { title: "dividing decimals", text: "`125.4 ÷ 6.6 = ?`", steps: ["Move both points one place: `1254 ÷ 66`.", "66 fits into 125 once. 59 is left, bring down the 4: 594.", "66 fits into 594 nine times: `66 × 9 = 594`.", "The result is **19**."] }
        ],
        demo: { text: "Five shims (thin metal plates) of 3/16 inch lie on top of each other. How high is the stack?",
          before: { title: "With fractions", text: ["`5 × 3/16 = 15/16` inch"] }, after: { title: "With decimals", text: ["`3 ÷ 16 = 0.1875`", "`5 × 0.1875 = 0.9375` inch", "And `15 ÷ 16 = 0.9375`. Both ways agree."] },
          notes: ["Two ways to the same result are the best check there is.", "Use fractions with a tape measure, and decimals with a micrometer."] },
        practice: { text: "Simplify every result.", steps: [
          p("Simplify 20/32.", "Both by 4: **5/8**."), p("`5/8 − 1/4 = ?`", "`5/8 − 2/8 =` **3/8**."), p("Which is bigger, 9/16 or 5/8?", "`5/8 = 10/16`, so **5/8** is bigger. If a 9/16 wrench is too small, try 5/8."),
          p("`1 1/2 ÷ 3/8 = ?`", "`3/2 × 8/3 = 24/6 =` **4**."), p("`0.35 × 1.2 = ?`", "`35 × 12 = 420`. Three digits behind the points together, so 0.420, or **0.42**.") ] },
        exercise: { kind: "numbers", task: ["A bar is **24 inches** long. You cut off one piece of **7 5/8 in** and two pieces of **4 3/16 in**. Every one of the three cuts turns **1/8 in** into dust.", "Type the results as decimals. For example, 5 3/8 is 5.375."],
          fields: [n("7 5/8 as a decimal", "in", 7.625, "5 ÷ 8 = 0.625"), n("The two smaller pieces together", "in", 8.375, "2 × 4 3/16 = 8 6/16 = 8 3/8"), n("Lost to the three cuts", "in", 0.375, "3 × 1/8"), n("What is left of the bar", "in", 7.625, "24 minus all of it")],
          hints: ["Work in sixteenths or in decimals, but don't mix them.", "7.625 + 8.375 is a whole number.", "Don't forget the dust."],
          solution: "1. 7 5/8 = **7.625**\n2. 2 × 4 3/16 = 8 3/8 = **8.375**\n3. 3 × 1/8 = 3/8 = **0.375**\n4. 24 − 7.625 − 8.375 − 0.375 = **7.625** in, which is 7 5/8" },
        quiz: [
          q("1/3 + 1/6 = ?", 2, ["2/9", "You added the bottoms too. They have to be made equal first."], ["1/9", "The pieces don't get smaller by adding."], ["1/2", "2/6 + 1/6 = 3/6 = 1/2."]),
          q("Which decimal is 7/8?", 0, ["0.875", "7 ÷ 8 = 0.875."], ["0.78", "The digits of the fraction aren't the digits of the decimal."], ["1.14", "That's 8 ÷ 7."]),
          q("How many pieces of 3/4 ft can you cut from 6 ft, without loss?", 1, ["4 1/2", "That's 6 × 3/4. You need to divide."], ["8", "6 ÷ 3/4 = 6 × 4/3 = 8."], ["6", "Each piece is shorter than a foot, so there are more."]),
          q("4.8 ÷ 0.06 = ?", 1, ["8", "Move both points two places: 480 ÷ 6."], ["80", "480 ÷ 6 = 80."], ["0.8", "Dividing by a number below 1 gives a bigger result."])
        ],
        project: { title: "Fraction cards", brief: ["Make cards that you can use on the bus. After two weeks you'll know all sixteenths by heart."], steps: ["Make 15 cards, from 1/16 to 15/16. Fraction on the front, simplified fraction and decimal on the back.", "Go through them twice a day. A card you know three times in a row goes into a second pile.", "Measure five things on your desk with a ruler, to the nearest 1/16 inch, and write each as a fraction and a decimal.", "Let somebody test you with ten cards and write down your time."] },
        summary: ["Add and subtract only with equal bottoms.", "Multiply straight across. Divide by turning the second fraction over.", "Top divided by bottom gives the decimal.", "Know the eighths and sixteenths by heart."],
        resources: [sites.khan("math/arithmetic", "Fractions and decimals")]
      },
      // ------------------------------------------------------------ 1.3
      {
        id: "percent-ratio", stage: "Beginner", title: "Percent, ratios and units",
        goal: "Calculate with percentages and ratios, and change units without mistakes.", minutes: 40,
        words: ["percent", "ratio", "proportion", "unit conversion", "feet", "inches", "pounds"],
        objectives: ["Find a percentage, the whole, and a percent change", "Solve proportions", "Tell whether two things grow together or against each other", "Convert units with a fraction that equals one"],
        explain: [
          "**Percent** means out of a hundred: 45% is 45/100, or 0.45. A counterweight that balances 45% of the load balances 45 lb of every 100 lb.",
          "There are three questions, and one picture for all of them: `part = percent × whole`.",
          "| Question | Example | Way |\n|---|---|---|\n| Find the part | 45% of 2,500 lb | `0.45 × 2,500 = 1,125` |\n| Find the percent | 300 of 2,500 | `300 ÷ 2,500 = 0.12 = 12%` |\n| Find the whole | 90 is 60% of what? | `90 ÷ 0.60 = 150` |",
          "A **change** in percent always looks back at the old value: `change ÷ old value`. From 80 to 100 is `20 ÷ 80 = 25%` up. From 100 back to 80 is `20 ÷ 100 = 20%` down.",
          "### Ratios",
          "A **ratio** compares two amounts. A gear ratio of 3 to 1 (written 3:1) means three turns in for one turn out. Two equal ratios make a **proportion**: if 4 bolts cost $6, then 10 bolts cost `6 ÷ 4 × 10 = $15`. Find the value of one first, then multiply.",
          "Be careful: some things go **against** each other. Twice as many workers need half the time. Then multiply first: 4 workers × 6 days = 24 worker-days, so 3 workers need `24 ÷ 3 = 8` days.",
          "### Units",
          "Multiply by a fraction that is worth exactly 1, such as `12 in / 1 ft`. Write it so that the unit you don't want cancels out:",
          "`7 ft × 12 in / 1 ft = 84 in`",
          "| Length | Weight and mass | Time |\n|---|---|---|\n| 1 ft = 12 in | 1 US ton = 2,000 lb | 1 min = 60 s |\n| 1 yd = 3 ft | 1 lb = 16 oz | 1 h = 60 min |\n| 1 in = 2.54 cm | 1 kg is about 2.2 lb | |"
        ],
        why: "Loads, speeds, gear ratios, voltage drops: the trade speaks in percent and ratios. And a wrong unit is one of the most common reasons for a wrong result.",
        terms: [["Percent", "Hundredths: 7% = 0.07"], ["Ratio", "A comparison of two amounts, such as 3:1"], ["Proportion", "Two equal ratios"], ["Inverse", "One goes up while the other goes down"], ["Conversion factor", "A fraction worth 1, such as 12 in / 1 ft"]],
        worked: [
          { title: "the counterweight", text: "An empty car weighs 3,200 lb. Its rated load is 2,500 lb. The counterweight weighs as much as the car plus 45% of the load.", steps: ["45% of the load: `0.45 × 2,500 = 1,125 lb`.", "Plus the car: `3,200 + 1,125 =` **4,325 lb**."] },
          { title: "feet per minute into miles per hour", text: "An elevator runs at 700 ft/min. How fast is that in miles per hour? 1 mile = 5,280 ft.", steps: ["Per hour: `700 × 60 = 42,000 ft/h`.", "Into miles: `42,000 ÷ 5,280`.", "Estimate: `42 ÷ 5.25 = 8`. The exact result is **7.95 mph**, a good jogging speed."] }
        ],
        demo: { text: "A price goes up 20% and then down 20%. Is it back where it started?",
          before: { title: "What many people think", text: ["+20 − 20 = 0, so nothing changed."] }, after: { title: "What really happens", text: ["`$100 × 1.20 = $120`", "`$120 × 0.80 = $96`", "The second 20% was taken from a bigger number."] },
          notes: ["Always ask: percent of what?", "\"Up 20%\" is the same as \"times 1.2\"."] },
        practice: { text: "Write the units into every line.", steps: [
          p("What is 15% of 240?", "10% is 24, and 5% is half of that, 12. Together **36**."), p("A crew finished 18 of 24 floors. How many percent is that?", "`18 ÷ 24 = 3/4 =` **75%**."),
          p("6 brackets weigh 21 lb. What do 10 weigh?", "One: `21 ÷ 6 = 3.5 lb`. Ten: **35 lb**."), p("Two pumps empty a tank in 9 hours. How long do three equal pumps need?", "`2 × 9 = 18` pump-hours, `18 ÷ 3 =` **6 hours**. More pumps, less time."),
          p("Change 5 1/2 yards into inches.", "`5.5 × 3 = 16.5 ft`, and `16.5 × 12 =` **198 in**.") ] },
        exercise: { kind: "numbers", task: ["An empty car weighs **4,000 lb**. Its rated load is **3,500 lb**. The counterweight equals the car plus **40%** of the load. Right now, the car carries **5 people of 150 lb** each."],
          fields: [n("40% of the rated load", "lb", 1400, "0.40 × 3,500"), n("Weight of the counterweight", "lb", 5400, "Car + that part of the load"), n("Weight of the car with the people", "lb", 4750, "5 × 150 = 750"), n("Difference between both sides", "lb", 650, "Heavier side minus lighter side"), n("How full is the car, compared with its rated load? One decimal", "%", 21.4, "750 ÷ 3,500", 0.1)],
          hints: ["10% of 3,500 is 350.", "Add the people to the empty car.", "750 ÷ 3,500 is the same as 3 ÷ 14."],
          solution: "1. 0.40 × 3,500 = **1,400 lb**\n2. 4,000 + 1,400 = **5,400 lb**\n3. 4,000 + 750 = **4,750 lb**\n4. 5,400 − 4,750 = **650 lb**, so the counterweight side is heavier\n5. 750 ÷ 3,500 = 0.214 = **21.4%**" },
        quiz: [
          q("A motor used 50 kWh, now it uses 40 kWh. How big is the change?", 1, ["10%", "10 is the difference. Divide it by the old value."], ["20% less", "10 ÷ 50 = 0.20."], ["25% less", "You divided by the new value."]),
          q("The gear ratio is 4:1. The motor turns 1,200 times a minute. How often does the output turn?", 0, ["300", "1,200 ÷ 4 = 300."], ["4,800", "Then the output would be faster than the motor."], ["1,196", "A ratio divides. It doesn't subtract."]),
          q("8 workers need 3 days. How long do 6 workers need?", 2, ["2 1/4 days", "Fewer workers can't be faster."], ["3 days", "Two hands fewer make a difference."], ["4 days", "8 × 3 = 24 worker-days, 24 ÷ 6 = 4."]),
          q("How many feet are 90 inches?", 1, ["1,080", "You multiplied. Inches are smaller, so there are fewer feet."], ["7.5", "90 ÷ 12 = 7.5."], ["9", "A foot has 12 inches, not 10."])
        ],
        project: { title: "Percent in the wild", brief: ["Find percentages and ratios around you, and check whether they're right."], steps: ["Find three price signs or web shops with a discount and recalculate them.", "The plate in an elevator says: 2,500 lb, 16 persons. How many pounds does it count for each person?", "On an average trip, 5 people are in it. How full is that elevator, in percent?", "A bicycle has 44 teeth in front and 16 in the back. Write the ratio, and simplify it."] },
        summary: ["part = percent × whole.", "A change in percent is measured from the old value.", "More of one, less of the other: multiply first, then divide.", "Write units down and let them cancel."],
        resources: [sites.khan("math/pre-algebra", "Ratios and percent")]
      },
      // ------------------------------------------------------------ 1.4
      {
        id: "equations", stage: "Beginner", title: "Equations: find the unknown",
        goal: "Solve equations with one unknown, step by step, and check them.", minutes: 40,
        words: ["algebra", "equation", "variable", "expression", "solve", "x", "substitution"],
        objectives: ["Read expressions with letters", "Put numbers in place of letters", "Solve equations with one, two and more steps", "Check a solution"],
        explain: [
          "**Algebra** uses a letter for a number you don't know yet. `x + 5 = 12` asks: which number plus 5 is 12? The letter is called a **variable**.",
          "Some ways of writing you have to know: `4x` means 4 times x. `x/3` means x divided by 3. `ab` means a times b. `2(x + 1)` means 2 times the whole bracket.",
          "### An equation is a balance",
          trade`
            size 420 180
            thick 60,90 360,90
            fulcrum 210 93
            weight 90 46 50 44 "x"
            weight 146 46 34 44 "5"
            weight 250 46 90 44 "12"
            title What you do on one side, you do on the other
          `,
          "Take 5 off the left side, and it tips. Take 5 off both sides, and it stays balanced: `x = 7`. That's the only rule: **do the same thing to both sides.**",
          "To get x alone, undo what was done to it, from the outside in:",
          "| In the equation | Undo it with |\n|---|---|\n| + 5 | − 5 on both sides |\n| − 5 | + 5 on both sides |\n| × 4 | ÷ 4 on both sides |\n| ÷ 4 | × 4 on both sides |",
          "### x on both sides",
          "`5x + 3 = 2x + 18`. First bring all x to one side: subtract 2x. `3x + 3 = 18`. Then `3x = 15`, and `x = 5`.",
          "### Brackets",
          "Multiply everything inside: `3(x − 2) = 3x − 6`. The most common mistake is to forget the second part.",
          "### Always check",
          "Put your result into the first equation. `5 × 5 + 3 = 28` and `2 × 5 + 18 = 28`. Both sides are equal, so it's right. This check takes ten seconds and makes you sure."
        ],
        why: "Ohm's law, torque, speed: every formula of the trade is an equation. Whoever can solve one can use them all.",
        terms: [["Variable", "A letter that stands for a number"], ["Expression", "Numbers and letters without an equals sign: 3x + 2"], ["Equation", "Two expressions that are equal: 3x + 2 = 14"], ["Coefficient", "The number in front of a letter: the 3 in 3x"], ["Substitute", "Put a number in place of a letter"]],
        worked: [
          { title: "two steps", text: "`4x − 7 = 21`", steps: ["Undo the − 7: add 7 on both sides. `4x = 28`.", "Undo the × 4: divide both sides by 4. `x = 7`.", "Check: `4 × 7 − 7 = 28 − 7 = 21`. Right."] },
          { title: "brackets and x on both sides", text: "`3(x + 4) = 5x − 2`", steps: ["Open the bracket: `3x + 12 = 5x − 2`.", "Subtract 3x: `12 = 2x − 2`.", "Add 2: `14 = 2x`.", "Divide by 2: `x = 7`.", "Check: `3 × 11 = 33` and `35 − 2 = 33`. Right."] }
        ],
        demo: { before: { title: "A step on one side only", text: ["`2x + 6 = 20`", "`2x = 20` (6 vanished on the left)", "`x = 10`", "Check: `2 × 10 + 6 = 26`. Not 20."] }, after: { title: "The same step on both sides", text: ["`2x + 6 = 20`", "`2x = 14`", "`x = 7`", "Check: `2 × 7 + 6 = 20`."] },
          notes: ["The check found the mistake. Without it, the wrong result looks just as good.", "Write the equals signs under each other. Then you see both sides."] },
        practice: { text: "Solve, then check.", steps: [
          p("What is `3a + 2b` when a = 4 and b = 5?", "`3 × 4 + 2 × 5 = 12 + 10 =` **22**."), p("`x − 9 = 4`", "Add 9: **x = 13**."), p("`x/5 = 7`", "Multiply by 5: **x = 35**."),
          p("`6x + 4 = 40`", "`6x = 36`, so **x = 6**."), p("`7x − 5 = 4x + 10`", "`3x − 5 = 10`, then `3x = 15`, so **x = 5**.") ] },
        exercise: { kind: "numbers", task: ["Find x in each equation. Check every result before you type it."],
          fields: [n("x + 17 = 45", "", 28, "Subtract 17 on both sides."), n("9x = 108", "", 12, "Divide both sides by 9."), n("5x − 8 = 32", "", 8, "Add 8 first."), n("4(x − 3) = 20", "", 8, "Divide by 4 first, or open the bracket: 4x − 12."), n("8x + 3 = 5x + 24", "", 7, "Subtract 5x, then 3.")],
          hints: ["Undo adding and subtracting before you undo multiplying.", "In the bracket, 4 also multiplies the 3.", "Put your number back into the equation."],
          solution: "1. 45 − 17 = **28**\n2. 108 ÷ 9 = **12**\n3. 5x = 40, x = **8**\n4. x − 3 = 5, x = **8**\n5. 3x = 21, x = **7**" },
        quiz: [
          q("Which first step solves 3x + 9 = 24 best?", 0, ["Subtract 9 on both sides", "Then 3x = 15 and x = 5."], ["Divide only the 24 by 3", "Then the sides aren't equal any more."], ["Add 9 on both sides", "That gives 3x + 18. The 9 should go away."]),
          q("2(x + 5) is the same as...", 2, ["2x + 5", "The 2 multiplies the 5 too."], ["x + 10", "The 2 multiplies the x too."], ["2x + 10", "Everything inside gets multiplied."]),
          q("x/4 + 2 = 5. What is x?", 1, ["28", "You added the 2. It has to be subtracted."], ["12", "x/4 = 3, so x = 12."], ["3", "That's x/4. One more step."]),
          q("How do you know that x = 6 is right for 5x − 4 = 26?", 1, ["It's a whole number", "Solutions can be fractions too."], ["5 × 6 − 4 is 26", "Putting it back in is the proof."], ["It feels right", "Feelings don't count on a test."])
        ],
        project: { title: "Equations from your day", brief: ["Turn real questions into equations. That's the skill behind every word problem."], steps: ["Write three questions from your life in which one number is missing, such as: how many hours do I have to work for new boots?", "Choose a letter and write what it stands for, with its unit.", "Write the equation and solve it.", "Check the result against real life. Is it possible?"] },
        summary: ["A letter stands for a number you don't know yet.", "Do the same thing to both sides, always.", "Undo from the outside in, and check by putting the result back in."],
        resources: [sites.khan("math/algebra", "Algebra 1")]
      },
      // ------------------------------------------------------------ 1.5
      {
        id: "formulas", stage: "Intermediate", title: "Formulas, limits and word problems",
        goal: "Rearrange a formula for any letter, use inequalities, and turn words into equations.", minutes: 40,
        words: ["formula", "rearrange", "inequality", "word problem", "transpose", "solve for"],
        objectives: ["Solve a formula for any letter", "Read and solve inequalities", "Turn a text into an equation", "Solve problems with several steps"],
        explain: [
          "A **formula** is an equation that is always true for something. `distance = speed × time`, or short `d = v × t`. If you know two of the three, you can find the third. You don't need three formulas. You need one, and the skill to **rearrange** it.",
          "It works like solving for x. Everything that isn't the wanted letter moves to the other side:",
          "- `d = v × t`, wanted is t. t is multiplied by v, so divide both sides by v: `t = d ÷ v`.\n- `F = m × a + R`, wanted is a. Subtract R: `F − R = m × a`. Divide by m: `a = (F − R) ÷ m`. The bracket matters.",
          "### Inequalities",
          "Limits are written with these signs:",
          "| Sign | Read it as | Example |\n|---|---|---|\n| x < 5 | smaller than 5 | less than 5 A |\n| x ≤ 5 | 5 at most | 5 people may ride |\n| x > 5 | greater than 5 | |\n| x ≥ 5 | 5 at least | at least 5 threads |",
          "You solve them like equations, with one special rule: **if you multiply or divide by a negative number, the sign turns around.** `−2x < 10` becomes `x > −5`.",
          "### From words to an equation",
          "1. Read everything once. What is asked? Underline it.\n2. Give the unknown a letter and a unit.\n3. Translate piece by piece. \"More than\" is +, \"of\" is ×, \"per\" is ÷, \"is\" is =.\n4. Solve.\n5. Ask whether the answer makes sense, and answer the question that was asked."
        ],
        why: "The official study guide of the aptitude test names \"manipulating formulas\" word for word. You'll also need it in nearly every lesson of levels 2 and 3.",
        terms: [["Formula", "A rule written with letters"], ["Rearrange", "Bring another letter to stand alone"], ["Inequality", "A comparison with <, >, ≤ or ≥"], ["At most", "≤, this much or less"], ["At least", "≥, this much or more"]],
        worked: [
          { title: "a fee and an hourly price", text: "A repair company charges $95 for the trip and $70 per hour. The customer can pay at most $400. How many hours are possible?", steps: ["Unknown: h, the hours.", "Translate: `95 + 70h ≤ 400`.", "Subtract 95: `70h ≤ 305`.", "Divide by 70: `h ≤ 4.36`.", "**A bit more than 4 hours.** With whole hours only: 4."] },
          { title: "two parts, one sum", text: "Two rails are 46 ft long together. One is 8 ft longer than the other. How long are they?", steps: ["The short one is x, the long one is x + 8.", "`x + x + 8 = 46`, so `2x + 8 = 46`.", "`2x = 38`, `x = 19`.", "**19 ft and 27 ft.** Check: 19 + 27 = 46."] }
        ],
        demo: { text: "Rearranging the formula for the area of a triangle, `A = b × h ÷ 2`, to find the height.",
          before: { title: "Guessing", text: ["`h = A ÷ b ÷ 2`", "With A = 30 and b = 10 you'd get h = 1.5. Then the area would be 10 × 1.5 ÷ 2 = 7.5, not 30."] }, after: { title: "Step by step", text: ["`A = b × h ÷ 2`", "times 2: `2A = b × h`", "divided by b: `h = 2A ÷ b`", "`60 ÷ 10 = 6`, and `10 × 6 ÷ 2 = 30`."] },
          notes: ["Test a rearranged formula with easy numbers. It takes seconds.", "Undo ÷ 2 with × 2, not with another ÷ 2."] },
        practice: { text: "Letters first, numbers later.", steps: [
          p("Solve `V = I × R` for R.", "Divide by I: **R = V ÷ I**. You'll meet this one again in level 3."), p("Solve `P = 2a + 2b` for a.", "Subtract 2b, divide by 2: **a = (P − 2b) ÷ 2**."), p("Solve `3x + 4 ≥ 19`.", "`3x ≥ 15`, so **x ≥ 5**."),
          p("Solve `−4x > 12`.", "Divide by −4 and turn the sign: **x < −3**."), p("An elevator may carry 2,500 lb. A cart weighs 340 lb, and each box 60 lb. How many boxes fit, if one person of 200 lb rides along?", "`340 + 200 + 60b ≤ 2,500`, `60b ≤ 1,960`, `b ≤ 32.7`. So **32 boxes**. Round down when it's about a limit.") ] },
        exercise: { kind: "numbers", task: ["Solve each problem with an equation."],
          fields: [n("d = v × t, with d = 450 ft and v = 180 ft/min. Find t", "min", 2.5, "t = d ÷ v"), n("F = m × a + R, with F = 500, R = 80 and m = 60. Find a", "", 7, "a = (F − R) ÷ m"), n("A job costs $120 plus $85 per hour. The bill is $630. How many hours?", "h", 6, "630 − 120 = 510"), n("A rope of 90 ft is cut in two. One part is twice as long as the other. How long is the shorter part?", "ft", 30, "x + 2x = 90"), n("A cart holds 1,000 lb at most. It weighs nothing extra. How many whole parts of 65 lb may you load?", "parts", 15, "1,000 ÷ 65, then round down.")],
          hints: ["Rearrange first, then put in the numbers.", "Twice as long: call the short one x and the long one 2x.", "At a limit, always round down."],
          solution: "1. 450 ÷ 180 = **2.5 min**\n2. (500 − 80) ÷ 60 = 420 ÷ 60 = **7**\n3. 510 ÷ 85 = **6 h**\n4. 3x = 90, x = **30 ft**\n5. 1,000 ÷ 65 = 15.38, so **15**" },
        quiz: [
          q("Solve P = W ÷ t for t.", 1, ["t = P ÷ W", "Test it: P = 6, W = 12, t = 2. 6 ÷ 12 isn't 2."], ["t = W ÷ P", "Multiply by t, then divide by P. 12 ÷ 6 = 2."], ["t = P × W", "Then t would be 72 in the example with 6 and 12."]),
          q("\"No more than 8 persons\" is written as...", 2, ["p < 8", "Then 8 persons wouldn't be allowed."], ["p ≥ 8", "That's 8 or more."], ["p ≤ 8", "8 or fewer."]),
          q("−3x ≤ 15 becomes...", 0, ["x ≥ −5", "Dividing by a negative number turns the sign around."], ["x ≤ −5", "The sign has to turn around. Try x = 0: it fits the first line."], ["x ≤ 5", "15 ÷ −3 is −5."]),
          q("\"5 less than three times a number is 16.\" Which equation is it?", 0, ["3x − 5 = 16", "Three times the number, then 5 less."], ["5 − 3x = 16", "\"5 less than\" means that 5 is taken away from the rest."], ["3(x − 5) = 16", "Here you'd subtract before multiplying."])
        ],
        project: { title: "Your formula sheet", brief: ["Start one page with all formulas of this course. Writing it yourself is half of the learning."], steps: ["Write down `d = v × t`, `A = b × h ÷ 2` and `V = I × R`, and rearrange each for every letter.", "Test each one with small numbers.", "Leave space. You'll add torque, power, pressure and more in the next levels.", "Write one word problem of your own and let somebody solve it."] },
        summary: ["One formula answers a question for each of its letters.", "Turn the inequality sign around when you multiply or divide by a negative number.", "Translate words piece by piece, then check whether the result makes sense."],
        resources: [sites.khan("math/algebra", "Solving equations and inequalities")]
      },
      // ------------------------------------------------------------ 1.6
      {
        id: "powers", stage: "Intermediate", title: "Powers, roots and very big numbers",
        goal: "Calculate with exponents and square roots, and write any number in scientific notation.", minutes: 35,
        words: ["exponent", "power", "square root", "radical", "scientific notation", "milli", "kilo", "mega", "prefix"],
        objectives: ["Calculate powers and use their rules", "Find square roots and estimate the ones that don't come out even", "Read and write scientific notation", "Use prefixes such as milli, kilo and mega"],
        explain: [
          "`5³` means `5 × 5 × 5 = 125`. The small number is the **exponent**. It says how often the big number is multiplied by itself. It's not `5 × 3`.",
          "| Rule | Example |\n|---|---|\n| Same base times: add the exponents | `2³ × 2² = 2⁵ = 32` |\n| Same base divided: subtract them | `2⁵ ÷ 2² = 2³ = 8` |\n| Anything to the power of 0 is 1 | `7⁰ = 1` |\n| A negative exponent means 1 divided by it | `10⁻² = 1/100 = 0.01` |",
          "### Square roots",
          "The **square root** turns a square around: `√49 = 7`, because `7 × 7 = 49`. Know these by heart:",
          "| n | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |\n|---|---|---|---|---|---|---|---|---|---|---|---|\n| n² | 25 | 36 | 49 | 64 | 81 | 100 | 121 | 144 | 169 | 196 | 225 |",
          "`√60` lies between 7 and 8, nearer to 8, because 60 is nearer to 64. It's about 7.7.",
          "You can split roots of products: `√50 = √25 × √2 = 5√2`.",
          "### Scientific notation",
          "Very big and very small numbers are written as a number from 1 up to 10, times a power of ten. `45,000 = 4.5 × 10⁴`: the point moved 4 places to the left. `0.0032 = 3.2 × 10⁻³`: the point moved 3 places to the right.",
          "### Prefixes",
          "| Prefix | Letter | Means | Example |\n|---|---|---|---|\n| mega | M | × 1,000,000 | 2 MΩ |\n| kilo | k | × 1,000 | 15 kW |\n| milli | m | ÷ 1,000 | 20 mA |\n| micro | µ | ÷ 1,000,000 | 100 µF |"
        ],
        why: "Electronics jumps from millionths of an amp to millions of ohms. With powers of ten you don't lose zeros on the way.",
        terms: [["Exponent", "The small number that says how often to multiply"], ["Base", "The number that is multiplied"], ["Square root", "The number that gives the original when squared"], ["Radical", "Another word for a root sign, √"], ["Prefix", "Letters in front of a unit, such as k for 1,000"]],
        worked: [
          { title: "mixed powers", text: "`2 × 3² + √64 − 5⁰`", steps: ["Powers and roots first: `3² = 9`, `√64 = 8`, `5⁰ = 1`.", "Multiply: `2 × 9 = 18`.", "`18 + 8 − 1 =` **25**."] },
          { title: "current through a big resistor", text: "12 V are connected to 2.4 MΩ. I = V ÷ R.", steps: ["`2.4 MΩ = 2.4 × 10⁶ Ω`.", "`12 ÷ 2.4 = 5`, and `1 ÷ 10⁶ = 10⁻⁶`.", "`I = 5 × 10⁻⁶ A`, which is **5 µA**."] }
        ],
        demo: { text: "Squares grow faster than people expect. This is the energy of a moving car compared with its energy at 100 ft/min. It grows with speed².",
          explorer: { sliders: [{ id: "speed", label: "Speed", min: 100, max: 1000, step: 100, value: 200, show: (v) => `${v} ft/min` }],
            chart: ({ speed }) => ({ x: { label: "Speed", unit: "ft/min", max: 1000 }, y: { label: "Energy, times as much", max: 100 }, lines: [{ name: "Energy", points: Array.from({ length: 41 }, (_, i) => [i * 25, (i / 4) ** 2]) }], marks: [{ x: speed, name: `${speed}` }] }),
            reads: ({ speed }) => [["Speed, times as much", String(speed / 100)], ["Energy, times as much", String((speed / 100) ** 2)]],
            say: ({ speed }) => `${speed / 100} times the speed means ${speed / 100}² = ${(speed / 100) ** 2} times the energy that brakes have to take.` },
          notes: ["Twice the speed, four times the energy. Three times the speed, nine times the energy.", "That's why faster elevators need much stronger brakes and buffers."] },
        practice: { text: "Without a calculator.", steps: [
          p("`4³ = ?`", "`4 × 4 × 4 =` **64**."), p("`10³ × 10⁴ = ?`", "Add the exponents: **10⁷**, ten million."), p("Between which whole numbers lies √90?", "`9² = 81` and `10² = 100`, so between **9 and 10**. About 9.5."),
          p("Write 720,000 in scientific notation.", "**7.2 × 10⁵**."), p("How many amps are 35 mA?", "`35 ÷ 1,000 =` **0.035 A**.") ] },
        exercise: { kind: "numbers", task: ["Calculate on paper."],
          fields: [n("3⁴", "", 81, "3 × 3 × 3 × 3"), n("√144 + 2³", "", 20, "12 + 8"), n("6.5 × 10³ as a normal number", "", 6500, "Move the point 3 places to the right."), n("0.00047 = 4.7 × 10 to the power of ...", "", -4, "How many places did the point move? Small numbers have a negative exponent."), n("2.2 kΩ in ohms", "Ω", 2200, "kilo = 1,000")],
          hints: ["An exponent isn't a factor: 3⁴ isn't 12.", "Count the places from the old point to the new one.", "Type a minus sign for a negative exponent."],
          solution: "1. **81**\n2. 12 + 8 = **20**\n3. **6,500**\n4. The point moves 4 places to the right: **−4**\n5. **2,200 Ω**" },
        quiz: [
          q("What is 2⁵?", 2, ["10", "That's 2 × 5."], ["25", "That's 5²."], ["32", "2 × 2 × 2 × 2 × 2 = 32."]),
          q("√(9 + 16) = ?", 0, ["5", "Add first: √25 = 5."], ["7", "You can't take the roots one by one when there's a plus."], ["12.5", "Half of 25 isn't its root."]),
          q("Which number is 3.1 × 10⁻²?", 1, ["310", "The negative exponent makes it small."], ["0.031", "The point moves two places to the left."], ["0.0031", "That's one place too far."]),
          q("Which is the biggest current?", 1, ["900 µA", "That's 0.0009 A."], ["0.05 A", "That's 50 mA."], ["12 mA", "That's 0.012 A."])
        ],
        project: { title: "Powers of ten around you", brief: ["Get a feeling for sizes. It helps you notice impossible results."], steps: ["Search online for the data of five devices and write their power, voltage and current with the right prefix.", "Write each value in scientific notation.", "Order the five devices by power.", "Look up how much power a big elevator motor has, and compare it with your kettle. How many times as much?"] },
        summary: ["An exponent says how often a number is multiplied by itself.", "Know the squares up to 15 by heart.", "Scientific notation: one digit before the point, and count the places.", "milli is a thousandth, kilo is a thousand."],
        resources: [sites.khan("math/algebra2", "Algebra 2"), sites.khan("math/pre-algebra", "Exponents and roots")]
      },
      // ------------------------------------------------------------ 1.7
      {
        id: "systems-functions", stage: "Advanced", title: "Two unknowns, curves and graphs",
        goal: "Solve systems of equations and quadratic equations, and read a graph.", minutes: 45,
        words: ["system of equations", "polynomial", "quadratic", "function", "graph", "slope", "factoring"],
        objectives: ["Solve two equations with two unknowns", "Multiply out and factor simple polynomials", "Solve a quadratic equation", "Read slope and starting value from a graph"],
        explain: [
          "Sometimes two things are unknown at once. Then you need two equations. Together they're called a **system**.",
          "**Way 1, put one into the other:** `y = 2x` and `x + y = 12`. Write 2x in place of y: `x + 2x = 12`, so `x = 4` and `y = 8`.",
          "**Way 2, add or subtract the equations:** `x + y = 10` and `x − y = 4`. Added, the y disappears: `2x = 14`, so `x = 7` and `y = 3`.",
          "### Functions and graphs",
          "A **function** is a machine for numbers: one goes in, exactly one comes out. `y = 3x + 2` gives 2 for x = 0 and 5 for x = 1. Its picture is a straight line. The 3 is the **slope**: how much y grows when x grows by 1. The 2 is the start.",
          chart({ title: "Two offers for a rental lift: A costs $40 plus $20 a day, B costs $30 a day", x: { label: "Days", max: 8 }, y: { label: "Price", unit: "$", max: 240 }, lines: [{ name: "A: y = 20x + 40", of: (x) => 20 * x + 40 }, { name: "B: y = 30x", of: (x) => 30 * x }], marks: [{ x: 4, name: "4 days" }] }),
          "Where the lines cross, both prices are equal: after 4 days, $120. That crossing point is the solution of the system.",
          "### Polynomials",
          "A **polynomial** is a sum of powers, such as `x² + 5x + 6`. You multiply two brackets by taking each part times each part: `(x + 2)(x + 3) = x² + 3x + 2x + 6 = x² + 5x + 6`.",
          "### Quadratic equations",
          "An equation with x² can have two solutions. For `x² + 5x + 6 = 0`, search for two numbers that multiply to 6 and add up to 5: 2 and 3. So `(x + 2)(x + 3) = 0`. A product is zero if one of its parts is zero: `x = −2` or `x = −3`.",
          "If no such numbers can be found, this formula always works for `ax² + bx + c = 0`: `x = (−b ± √(b² − 4ac)) ÷ 2a`."
        ],
        why: "This is the hardest algebra of the course. The entrance test usually stays below it, but in electrical classes you'll meet two unknowns again, and graphs are everywhere.",
        terms: [["System", "Two or more equations that are true at the same time"], ["Function", "A rule that gives one result for each input"], ["Slope", "Up divided by across"], ["Polynomial", "A sum of powers such as x² + 5x + 6"], ["Factor", "Write as a product, the opposite of multiplying out"]],
        worked: [
          { title: "bolts and nuts", text: "3 bolts and 2 nuts cost $13. 1 bolt and 2 nuts cost $7. What does each cost?", steps: ["`3b + 2n = 13` and `b + 2n = 7`.", "Subtract the second from the first. The nuts disappear: `2b = 6`, so `b = 3`.", "Put it in: `3 + 2n = 7`, so `n = 2`.", "**A bolt costs $3, a nut $2.** Check: 9 + 4 = 13."] },
          { title: "a quadratic from geometry", text: "A platform is 3 ft longer than it is wide. Its area is 40 square feet.", steps: ["Width x, length x + 3: `x(x + 3) = 40`.", "`x² + 3x − 40 = 0`.", "Multiply to −40, add to 3: 8 and −5. `(x + 8)(x − 5) = 0`.", "x = −8 or x = 5. A width can't be negative, so **5 ft by 8 ft**."] }
        ],
        demo: { text: "Move the slope and the start, and watch the line.",
          explorer: { sliders: [{ id: "slope", label: "Slope", min: 0, max: 5, step: 0.5, value: 2, show: (v) => String(v) }, { id: "start", label: "Start", min: 0, max: 20, step: 1, value: 5, show: (v) => String(v) }],
            chart: ({ slope, start }) => ({ x: { label: "x", max: 10 }, y: { label: "y", max: 70 }, lines: [{ name: "y", points: [[0, start], [10, start + slope * 10]] }] }),
            reads: ({ slope, start }) => [["y at x = 0", String(start)], ["y at x = 1", String(start + slope)], ["y at x = 10", String(start + slope * 10)]],
            say: ({ slope, start }) => `y = ${slope}x + ${start}. Every step to the right adds ${slope}.` },
          notes: ["The start moves the whole line up. The slope tilts it.", "A slope of 0 is a flat line: nothing changes."] },
        practice: { text: "Step by step.", steps: [
          p("`x + y = 15` and `x − y = 1`", "Add: `2x = 16`, **x = 8, y = 7**."), p("`y = 3x` and `2x + y = 20`", "`2x + 3x = 20`, **x = 4, y = 12**."), p("Multiply out `(x + 4)(x − 1)`.", "`x² − x + 4x − 4 =` **x² + 3x − 4**."),
          p("Solve `x² − 7x + 12 = 0`.", "Multiply to 12, add to −7: −3 and −4. **x = 3 or x = 4**."), p("A line goes through (0, 4) and (2, 10). What is its equation?", "Slope: `6 ÷ 2 = 3`. Start: 4. **y = 3x + 4**.") ] },
        exercise: { kind: "numbers", task: ["Solve on paper."],
          fields: [n("x + y = 20 and x − y = 6. x = ?", "", 13, "Add both equations."), n("The same system. y = ?", "", 7, "20 − x"), n("y = 4x and x + y = 35. x = ?", "", 7, "x + 4x = 35"), n("x² − 9x + 20 = 0. The larger solution", "", 5, "Two numbers that multiply to 20 and add up to 9."), n("Slope of the line through (1, 3) and (5, 23)", "", 5, "Up ÷ across: 20 ÷ 4")],
          hints: ["Added, + y and − y disappear.", "4 × 5 = 20 and 4 + 5 = 9.", "For the slope, subtract the y values and divide by the difference of the x values."],
          solution: "1. 2x = 26, x = **13**\n2. **7**\n3. 5x = 35, x = **7**\n4. (x − 4)(x − 5) = 0, so the larger one is **5**\n5. (23 − 3) ÷ (5 − 1) = **5**" },
        quiz: [
          q("How many equations do you need for two unknowns?", 1, ["One", "x + y = 10 has endless solutions."], ["Two", "Together they fix both values."], ["Three", "Two are enough, if they say different things."]),
          q("(x − 2)(x − 6) = 0. What is x?", 0, ["2 or 6", "Each bracket can be the one that is zero."], ["−2 or −6", "Put −2 in: −4 × −8 = 32, not 0."], ["12", "That's the product."]),
          q("In y = 25x + 80 (a price in dollars, x in hours), what is the 80?", 2, ["The price for each hour", "That's the 25."], ["The number of hours", "That's x."], ["The basic fee before the first hour", "At x = 0, y = 80."]),
          q("(x + 3)² = ?", 2, ["x² + 9", "The part in the middle is missing."], ["2x + 6", "Squaring isn't doubling."], ["x² + 6x + 9", "(x + 3)(x + 3) = x² + 3x + 3x + 9."])
        ],
        project: { title: "Which offer wins?", brief: ["Compare two real offers with a graph, for example phone plans, gym memberships or tool rentals."], steps: ["Find two offers with a fixed fee and a price per unit.", "Write a function for each.", "Draw both lines on squared paper.", "Calculate where they cross and compare with your drawing.", "Write one sentence: for whom is each offer better?"] },
        summary: ["Two unknowns need two equations.", "In y = mx + b, m is the slope and b is the start.", "A quadratic equation can have two solutions. Check which one makes sense."],
        resources: [sites.khan("math/algebra2", "Algebra 2")]
      },
      // ------------------------------------------------------------ 1.8
      {
        id: "geometry", stage: "Intermediate", title: "Geometry: areas, volumes, right angles",
        goal: "Calculate areas, circles, volumes and the sides of a right triangle.", minutes: 45,
        words: ["geometry", "area", "volume", "perimeter", "circle", "pi", "pythagorean", "triangle", "angle", "coordinates"],
        objectives: ["Find missing angles", "Calculate perimeter, area, surface and volume", "Calculate circles with π", "Use the Pythagorean theorem and coordinates"],
        explain: [
          "Four words that people mix up: **perimeter** is once around (feet), **area** is the surface you could paint (square feet), **surface area** is all sides of a body together, and **volume** is what fits inside (cubic feet).",
          "| Shape | Area | Around |\n|---|---|---|\n| Rectangle | `length × width` | `2 × (length + width)` |\n| Triangle | `base × height ÷ 2` | add the sides |\n| Circle | `π × r²` | `π × d` |",
          "π is about 3.14. The **radius** r goes from the middle to the edge. The **diameter** d goes across and is twice as long.",
          "- Volume of a box: `length × width × height`\n- Volume of a cylinder: `π × r² × height`\n- Surface of a box: add the areas of all six sides",
          "### Angles",
          "A right angle has 90°, a straight line 180°, a full turn 360°. The three angles of every triangle add up to 180°.",
          "### The Pythagorean theorem",
          "In a triangle with a right angle, the longest side c lies opposite the right angle: `a² + b² = c²`.",
          trade`
            size 360 210
            fill 60,170 260,170 260,50 soft
            line 248,170 248,158 260,158
            text 160 194 "b = 4"
            text 274 115 "a = 3" left
            text 140 98 "c = 5"
            title 3² + 4² = 9 + 16 = 25, and √25 = 5
          `,
          "Builders use this triangle to check a corner: 3 ft along one wall, 4 ft along the other. If the distance between the marks is exactly 5 ft, the corner is square. It also works with 6, 8, 10.",
          "### Coordinates",
          "A place on squared paper has two numbers: (across, up). The distance between two places is a right triangle too. From (1, 2) to (4, 6) it's 3 across and 4 up, so 5."
        ],
        why: "Hoistways, platforms, pistons, sheaves: everything in this trade is a box, a circle or a triangle. A hoistway that isn't square causes trouble for thirty years.",
        terms: [["Radius", "From the middle of a circle to its edge"], ["Circumference", "The way around a circle: π × d"], ["Hypotenuse", "The longest side of a right triangle"], ["Square (corner)", "With an angle of exactly 90°"], ["Volume", "How much space something fills"]],
        worked: [
          { title: "is the hoistway square?", text: "A hoistway is 6 ft by 8 ft. You measure 10 ft 1 in from corner to corner. Is it square?", steps: ["If it's square, the diagonal is `√(6² + 8²) = √(36 + 64) = √100 = 10 ft`.", "You measured 1 inch more.", "**No.** The corners aren't exactly 90°."] },
          { title: "oil in a cylinder", text: "A cylinder has an inside diameter of 8 in. The plunger comes out by 10 ft. How much oil pushed it, in cubic inches?", steps: ["Radius: 4 in. Area: `3.14 × 4 × 4 = 50.24 sq in`. (Here we treat the plunger as wide as the cylinder.)", "Height in inches: `10 × 12 = 120 in`.", "Volume: `50.24 × 120 =` **about 6,029 cu in**."] }
        ],
        demo: { text: "What happens to a pit when you make it bigger?",
          before: { title: "4 × 4 × 4 ft", text: ["Floor: 16 sq ft", "Volume: 64 cu ft"] }, after: { title: "8 × 8 × 8 ft", text: ["Floor: 64 sq ft, that's 4 times as much", "Volume: 512 cu ft, that's 8 times as much"] },
          notes: ["Double the lengths, and the area grows by 2 × 2, the volume by 2 × 2 × 2.", "The same is true for circles: a pipe with twice the diameter has four times the area."] },
        practice: { text: "Make a small sketch for each one.", steps: [
          p("A triangle has a base of 10 ft and a height of 7 ft. What's its area?", "`10 × 7 ÷ 2 =` **35 sq ft**."), p("Two angles are 90° and 35°. And the third?", "`180 − 90 − 35 =` **55°**."), p("A wheel has a diameter of 20 in. How far does it roll in one turn?", "`3.14 × 20 =` **62.8 in**."),
          p("The short sides are 9 ft and 12 ft. How long is the longest?", "`81 + 144 = 225`, and `√225 =` **15 ft**. It's 3-4-5 times three."), p("How far is it from (2, 1) to (8, 9)?", "6 across, 8 up: `√(36 + 64) =` **10**.") ] },
        exercise: { kind: "numbers", task: ["A hoistway is **9 ft wide**, **12 ft deep** and **60 ft high**. Its drive sheave has a **diameter of 30 in**. Use π = 3.14."],
          fields: [n("Area of the floor", "sq ft", 108, "9 × 12"), n("Volume of the hoistway", "cu ft", 6480, "Floor × height"), n("Diagonal of the floor, if it's square", "ft", 15, "9² + 12² = 225"), n("Rope moved by one turn of the sheave", "in", 94.2, "π × d"), n("Area of all four walls, without openings", "sq ft", 2520, "Perimeter × height")],
          hints: ["Volume is floor area times height.", "9 and 12 are 3 × 3 and 3 × 4.", "The perimeter is 2 × (9 + 12) = 42 ft."],
          solution: "1. **108 sq ft**\n2. 108 × 60 = **6,480 cu ft**\n3. √(81 + 144) = √225 = **15 ft**\n4. 3.14 × 30 = **94.2 in**\n5. 42 × 60 = **2,520 sq ft**" },
        quiz: [
          q("You want to paint a wall. What do you need?", 0, ["Its area", "Paint covers square feet."], ["Its perimeter", "That's for a frame around it."], ["Its volume", "That's for filling something."]),
          q("A circle has a diameter of 10 in. What is its area?", 2, ["314 sq in", "You used the diameter. The formula needs the radius."], ["31.4 sq in", "That's the way around, in inches."], ["78.5 sq in", "3.14 × 5 × 5 = 78.5."]),
          q("How do you check a corner with a tape measure?", 1, ["Look if it seems straight", "The eye misses an inch easily."], ["Mark 3 ft and 4 ft, and measure 5 ft across", "Then the angle is 90°."], ["Measure both walls", "That says nothing about the angle."]),
          q("A right triangle has the longest side 13 and one short side 5. How long is the other?", 0, ["12", "169 − 25 = 144, and √144 = 12."], ["8", "You can't subtract the sides themselves. Square them first."], ["18", "No side is longer than the longest."])
        ],
        project: { title: "Measure a room like a hoistway", brief: ["Survey a room at home, the way a hoistway is checked."], steps: ["Measure length, width and height to the nearest 1/8 in.", "Measure both diagonals of the floor. In a square room they're equal.", "Calculate the diagonal with the Pythagorean theorem and compare.", "Calculate the floor, the walls and the volume.", "Draw the room from above with all measurements."], safety: "Stay on the floor. For the height, use a number from somebody who knows it, or count: a normal door is 6 ft 8 in high. No ladder, no chair." },
        summary: ["Around is perimeter, on it is area, in it is volume.", "Circle: π × d around, π × r² inside.", "a² + b² = c² in every right triangle, and 3-4-5 checks a corner."],
        resources: [sites.khan("math/geometry", "Geometry")]
      },
      // ------------------------------------------------------------ 1.9
      {
        id: "trigonometry", stage: "Advanced", title: "Trigonometry: sides from angles",
        goal: "Find unknown lengths and angles with sine, cosine and tangent.", minutes: 40,
        words: ["trigonometry", "sine", "cosine", "tangent", "sin", "cos", "tan", "radian", "angle", "slope"],
        objectives: ["Name the sides of a right triangle", "Choose between sine, cosine and tangent", "Find lengths and angles", "Change degrees into radians"],
        explain: [
          "Take every right triangle in the world with an angle of 30°. Small or huge, the side opposite the angle is always exactly half as long as the longest side. **Trigonometry** uses such fixed relations.",
          trade`
            size 400 220
            fill 60,170 300,170 300,50 soft
            line 288,170 288,158 300,158
            arc 60 170 46 0 27 "A"
            text 180 196 "adjacent (next to A)"
            text 310 116 "opposite" left
            text 158 96 "hypotenuse"
          `,
          "Which side is which depends on the angle you look from. The three relations are:",
          "| Name | Relation | To remember |\n|---|---|---|\n| sine | `sin A = opposite ÷ hypotenuse` | **S**OH |\n| cosine | `cos A = adjacent ÷ hypotenuse` | **C**AH |\n| tangent | `tan A = opposite ÷ adjacent` | **T**OA |",
          "The values stand in a table or in a calculator. These come up all the time:",
          "| Angle | sin | cos | tan |\n|---|---|---|---|\n| 30° | 0.5 | 0.866 | 0.577 |\n| 45° | 0.707 | 0.707 | 1 |\n| 60° | 0.866 | 0.5 | 1.732 |",
          "**How to choose:** mark the side you know and the side you want. Take the relation that contains both. Then it's a normal equation.",
          "**To find an angle**, go backward. If `sin A = 0.5`, the table says A = 30°. Calculators call this sin⁻¹.",
          "### Radians",
          "Engineers also measure angles by the way along a circle. A full circle is `2π` radians, so 180° is `π`. `radians = degrees × π ÷ 180`. One radian is about 57.3°."
        ],
        why: "Escalators run at an angle, ropes pull at an angle, and ladders lean at an angle. With one angle and one side you know everything about the triangle, without climbing up to measure.",
        terms: [["Hypotenuse", "The longest side, opposite the right angle"], ["Opposite", "The side that doesn't touch the angle"], ["Adjacent", "The short side that touches the angle"], ["SOH CAH TOA", "A word to remember the three relations"], ["Radian", "An angle measured along the circle: 180° = π"]],
        worked: [
          { title: "the length of an escalator", text: "An escalator rises 15 ft at 30°. How long is its slope?", steps: ["Known: opposite = 15 ft. Wanted: the hypotenuse. That's sine.", "`sin 30° = 15 ÷ c`, so `0.5 = 15 ÷ c`.", "`c = 15 ÷ 0.5 =` **30 ft**."] },
          { title: "the angle of a ladder", text: "A ladder reaches 17.3 ft high. Its foot is 10 ft from the wall.", steps: ["Known: opposite 17.3 and adjacent 10. That's tangent.", "`tan A = 17.3 ÷ 10 = 1.73`.", "The table says **60°**. Too flat for a ladder. It should be about 75°."] }
        ],
        demo: { text: "Change the angle of a ladder that is 20 ft long.",
          explorer: { sliders: [{ id: "angle", label: "Angle to the ground", min: 30, max: 85, step: 5, value: 75, show: (v) => `${v}°` }],
            chart: ({ angle }) => { const a = angle * Math.PI / 180; return { x: { label: "Distance from the foot", unit: "ft", max: 20 }, y: { label: "Height", unit: "ft", max: 20 }, lines: [{ name: "Ladder", points: [[0, 0], [Number((20 * Math.cos(a)).toFixed(3)), Number((20 * Math.sin(a)).toFixed(3))]] }] }; },
            reads: ({ angle }) => [["Reaches", `${(20 * Math.sin(angle * Math.PI / 180)).toFixed(1)} ft high`], ["Foot from the wall", `${(20 * Math.cos(angle * Math.PI / 180)).toFixed(1)} ft`]],
            say: ({ angle }) => (angle < 70 ? "Too flat. The foot could slide away." : angle > 80 ? "Too steep. It could tip backward." : "About right: 1 ft out for every 4 ft up.") },
          notes: ["The rule \"1 out, 4 up\" gives an angle of about 75°.", "Height is sine times length, distance is cosine times length."] },
        practice: { text: "Sketch the triangle first.", steps: [
          p("Opposite is 5, hypotenuse is 13. What is sin A?", "**5/13**, about 0.385."), p("You know the adjacent side and want the opposite side. Which relation?", "**Tangent**. It's the one without the hypotenuse."), p("A rope of 40 ft leaves the ground at 45°. How high is its end?", "`40 × 0.707 =` **28.3 ft**."),
          p("cos A = 0.5. What is A?", "**60°**."), p("How many radians are 90°?", "`90 × π ÷ 180 =` **π/2**, about 1.57.") ] },
        exercise: { kind: "numbers", task: ["Use the table of the lesson: sin 30° = 0.5, cos 30° = 0.866, tan 60° = 1.732."],
          fields: [n("A ramp is 24 ft long and rises at 30°. How high does it end?", "ft", 12, "Opposite = hypotenuse × sin"), n("The same ramp: how much floor does it cover? Two decimals", "ft", 20.78, "Adjacent = hypotenuse × cos", 0.02), n("You stand 20 ft from a wall and see its top at 60°. How far is it above your eyes? Two decimals", "ft", 34.64, "Opposite = adjacent × tan", 0.02), n("An escalator rises 22 ft at 30°. How long is its slope?", "ft", 44, "Hypotenuse = opposite ÷ sin")],
          hints: ["SOH CAH TOA.", "24 × 0.866", "In the last one, the unknown stands below the line: divide."],
          solution: "1. 24 × 0.5 = **12 ft**\n2. 24 × 0.866 = **20.78 ft**\n3. 20 × 1.732 = **34.64 ft**\n4. 22 ÷ 0.5 = **44 ft**" },
        quiz: [
          q("Which relation needs no hypotenuse?", 2, ["Sine", "It's opposite ÷ hypotenuse."], ["Cosine", "It's adjacent ÷ hypotenuse."], ["Tangent", "Opposite ÷ adjacent."]),
          q("The angle is 30° and the longest side 50 ft. How long is the opposite side?", 0, ["25 ft", "50 × 0.5."], ["43.3 ft", "That's the adjacent side."], ["100 ft", "No side is longer than the hypotenuse."]),
          q("180° in radians is...", 1, ["2π", "That's a full circle."], ["π", "Half a circle."], ["90", "Radians are counted in π."]),
          q("tan A = 1. What do you know about the triangle?", 1, ["It has no right angle", "Tangent only works with a right angle."], ["Both short sides are equally long", "And the angle is 45°."], ["The hypotenuse is 1", "The tangent says nothing about it."])
        ],
        project: { title: "Measure a height from the ground", brief: ["Find the height of a building with an angle and a distance, without climbing anything. All numbers are given here."], steps: ["You stand 40 ft from a wall and see its top at exactly 45°. Your eyes are 5 ft above the ground. Draw it.", "Calculate the height. Explain with the tangent why 45° is so practical.", "Now you stand 60 ft away and see the top of another building at 35°. How high is it?", "You were wrong by 2° when you measured. How many feet does that change?", "Compare the second result with a count of floors at about 10 ft each. Which number of floors fits?"] },
        summary: ["SOH CAH TOA: choose the relation with the side you know and the side you want.", "Going backward gives the angle.", "180° = π radians."],
        resources: [sites.khan("math/trigonometry", "Trigonometry")]
      },
      // ------------------------------------------------------------ 1.10
      {
        id: "applied-math", stage: "Advanced", title: "Applied math: measuring and estimating",
        goal: "Read scales, judge accuracy, and solve technical problems with several steps.", minutes: 45,
        words: ["measurement", "tape measure", "accuracy", "tolerance", "dimensional analysis", "speed", "distance", "mechanical advantage", "scale"],
        objectives: ["Read a tape measure to 1/16 inch", "Say how exact a measurement is", "Use units to check a formula", "Solve problems in several steps with speed, distance and ratios"],
        explain: [
          "A measurement always has two parts: a number, and how far you can trust it.",
          "### The tape measure",
          trade`
            size 440 130
            box 20 40 402 60
            line 20,40 20,86
            line 220,40 220,86
            line 420,40 420,86
            line 120,40 120,74
            line 320,40 320,74
            line 70,40 70,66
            line 170,40 170,66
            line 270,40 270,66
            line 370,40 370,66
            line 45,40 45,58
            line 95,40 95,58
            line 145,40 145,58
            line 195,40 195,58
            line 245,40 245,58
            line 295,40 295,58
            line 345,40 345,58
            line 395,40 395,58
            text 30 94 "0" left
            text 230 94 "1" left
            text 412 94 "2" right
            text 120 92 "1/2" small
            text 70 84 "1/4" small
            text 45 76 "1/8" small
            arrow 345,8 345,36 red
            title The arrow shows 1 5/8 in. On most tapes there are also sixteenths between these lines.
          `,
          "Every inch is halved again and again: 1/2, 1/4, 1/8, 1/16. The longer the line, the bigger the step. Count from the last whole inch.",
          "### Accurate and precise",
          "**Precise** means that repeated measurements agree. **Accurate** means that they hit the true value. A bent tape is precise and wrong. Measure twice, from the other end if you can. Hold the tape straight, and look at it from directly above.",
          "The last digit you write down says how exact you were. `4.50 in` is a stronger claim than `4.5 in`. Round at the end, not in between.",
          "### Units tell you the formula",
          "This is called **dimensional analysis**. You know 900 ft and 300 ft/min, and you want minutes. `ft ÷ (ft/min) = min`, so divide: 3 min. If the units come out wrong, the formula was wrong.",
          "### Speed, distance, time",
          "`speed = distance ÷ time`. A trip also needs time for speeding up, slowing down and doors. A formula with only full speed gives the shortest time possible.",
          "### Mechanical advantage",
          "`mechanical advantage = load ÷ force`. A tool with an advantage of 4 lifts 400 lb with 100 lb. In the next level you'll see where that comes from.",
          "### Several steps",
          "Long problems are short problems in a row. Write down: given, wanted, sketch, steps, check."
        ],
        why: "Here the math becomes the trade. The level test mixes everything, and so does the work.",
        terms: [["Accuracy", "How close a measurement is to the true value"], ["Precision", "How well repeated measurements agree"], ["Tolerance", "How far off is still allowed"], ["Dimensional analysis", "Checking a calculation with its units"], ["Mechanical advantage", "Load divided by force"]],
        worked: [
          { title: "a whole trip", text: "A car travels 120 ft. It runs at 300 ft/min. Speeding up and slowing down cost 3 s extra, and the doors need 7 s.", steps: ["Full speed only: `120 ÷ 300 = 0.4 min = 24 s`.", "Plus 3 s: 27 s.", "Plus the doors: **34 s**."] },
          { title: "from motor to car", text: "A motor turns at 1,200 rpm. A gearbox of 30:1 follows, then a sheave with a diameter of 24 in. How fast is the car?", steps: ["Sheave: `1,200 ÷ 30 = 40 rpm`.", "Around the sheave: `3.14 × 24 = 75.36 in = 6.28 ft`.", "Speed: `40 × 6.28 =` **251 ft/min**."] }
        ],
        demo: { before: { title: "One measurement, no thought", text: ["\"The opening is 42 inches.\"", "The tape hung through, was read at an angle, and nobody knows whether it's 41 3/4 or 42 1/4."] }, after: { title: "A measurement you can trust", text: ["\"Opening: 41 7/8 in at the top, 41 13/16 in at the bottom, ± 1/16. Measured twice.\"", "Now you know that it's narrower at the bottom, and how far you can trust it."] },
          notes: ["Where, how much, how exact: a good measurement answers all three.", "Measure openings in at least two places."] },
        practice: { text: "Given, wanted, sketch, steps, check.", steps: [
          p("The tape shows the third small line after 5 inches, and the small lines are sixteenths. What is it?", "**5 3/16 in**."), p("Which is more exact: 3.20 in or 3.2 in?", "**3.20 in**. It says that the hundredths were measured and are zero."), p("You divide pounds by square inches. What do you get?", "Pounds per square inch, **psi**. That's pressure."),
          p("A car goes 250 ft/min. How many feet is that in 12 seconds?", "`250 × 12 ÷ 60 =` **50 ft**."), p("You lift 360 lb with 90 lb. What's the mechanical advantage?", "`360 ÷ 90 =` **4**.") ] },
        exercise: { kind: "numbers", task: ["A machine has a motor with **1,150 rpm**, a gearbox of **46:1** and a sheave with a diameter of **28 in**. The rope goes straight to the car. The trip is **146.6 ft** long. Use π = 3.14."],
          fields: [n("Speed of the sheave", "rpm", 25, "1,150 ÷ 46"), n("Rope moved in one turn, in feet. Two decimals", "ft", 7.33, "3.14 × 28 ÷ 12", 0.01), n("Speed of the car, rounded to a whole number", "ft/min", 183, "Turns per minute × feet per turn", 0.6), n("Time for the trip at full speed, rounded to whole seconds", "s", 48, "Distance ÷ speed, then × 60", 0.6)],
          hints: ["Inches into feet: divide by 12.", "25 × 7.33", "146.6 ÷ 183.2 is about 0.8 minutes."],
          solution: "1. 1,150 ÷ 46 = **25 rpm**\n2. 3.14 × 28 = 87.92 in, ÷ 12 = **7.33 ft**\n3. 25 × 7.33 = 183.2, about **183 ft/min**\n4. 146.6 ÷ 183.2 = 0.8 min = **48 s**" },
        quiz: [
          q("Five measurements agree within 1/32 inch, but the tape is bent at its end. What are they?", 1, ["Accurate, not precise", "They miss the true value every time."], ["Precise, not accurate", "They agree with each other and are all wrong."], ["Accurate and precise", "A bent tape shifts them all."]),
          q("When do you round?", 2, ["After every step", "Small errors add up that way."], ["Never", "Seven digits behind the point aren't honest either."], ["At the end", "Then only one rounding error remains."]),
          q("Force is wanted, in pounds. You have psi and square inches. What do you do?", 0, ["Multiply them", "lb/sq in × sq in = lb."], ["Divide them", "Then the units don't become pounds."], ["Add them", "You can't add different units."]),
          q("Which line comes right after the 1/2 line on a tape with sixteenths?", 1, ["5/8", "That's two lines further."], ["9/16", "1/2 is 8/16, and the next is 9/16."], ["3/4", "That's 12/16."])
        ],
        project: { title: "The elevator report", brief: ["Somebody timed an elevator with a stopwatch. You turn the notes into a report, and you use every kind of math from this level.", "| What | Value |\n|---|---|\n| Plate | 3,500 lb, 23 persons |\n| Floors | 1 to 9 |\n| Stairs between two floors | 20 steps of 7 in |\n| Trip from 1 to 9, three times | 33.0 s, 32.4 s, 33.6 s |\n| Doors, opening and closing together | 6.5 s of each trip |"], steps: ["Calculate the pounds per person from the plate.", "Calculate the height of one floor in feet and inches, and the height of the whole trip.", "Calculate the average time of the three trips.", "Take away the time of the doors, and calculate the average speed in ft/min.", "How much of the trip do the doors take, in percent?", "The stopwatch was started and stopped by hand, so each time can be wrong by 0.5 s. How much does that change the speed?", "Write one page: given, wanted, calculation, result, and how exact you think it is."] },
        summary: ["A measurement is a number and how far you can trust it.", "Units show you whether to multiply or divide.", "Long problems are short ones in a row."],
        resources: [sites.khan("math/algebra", "Units and working with them"), ["NIST: metric and US units", "https://www.nist.gov/pml/owm/metric-si/unit-conversion", "official conversion tables"]]
      }
    ]
  });
})();
