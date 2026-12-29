// statistics.js = High School Math, class 5. How to write a class: see the top of js/courses/high-school.js
(() => {
  const { lessonChart: chart } = MB;
  const round = (value, places = 2) => Number(value.toFixed(places));
  const choose = (n, k) => { let result = 1; for (let i = 1; i <= k; i += 1) result = result * (n - k + i) / i; return Math.round(result); };

  MB.schoolClass("high-school-math", {
    id: "statistics", title: "Statistics and Probability", project: "st-regression",
    text: "Read data, measure chance and find out what a study really shows. It may be the math you'll use most often as an adult.",
    skills: ["Describing data with the right numbers", "Calculating probabilities", "Planning fair samples and experiments", "Judging results with intervals, tests and regression"],
    resources: [["OpenStax Statistics (high school)", "https://openstax.org/details/books/statistics", "a complete free textbook"], ["Khan Academy: Statistics and probability", "https://www.khanacademy.org/math/statistics-probability", "free videos and exercises"]]
  }, [
    {
      id: "st-describe", title: "Describing data", goal: "Sum up a list of numbers with a center, a spread and a picture.", words: "mean, median, mode, standard deviation, quartile, iqr, outlier, histogram, box plot",
      explain: [
        "A list of numbers says little until you sum it up. Three questions help: Where is the **center**? How far do the values **spread**? What **shape** do they have?",
        "- **Mean:** add everything, divide by how many there are.\n- **Median:** the middle value of the sorted list. With an even number of values, the mean of the two middle ones.\n- **Range:** largest minus smallest.\n- **Interquartile range (IQR):** the width of the middle half, `Q3 − Q1`.\n- **Standard deviation:** the typical distance from the mean.",
        "An **outlier** lies far from the rest. A common rule: more than `1.5 · IQR` below Q1 or above Q3.",
        "One outlier pulls the mean strongly and the median hardly at all. That's why news reports use the *median* income: a few billionaires would lift the mean far above what most people earn.",
        "**To calculate the standard deviation of a sample:** find the distance of each value from the mean, square it, add the squares, divide by `n − 1`, take the square root."
      ],
      why: "\"The average player\" and \"the average price\" can hide almost anything. If you ask for the spread and the median too, you're much harder to fool.",
      example: ["**Seven people earn (in thousands): 32, 35, 38, 40, 42, 45, 300.**", "Mean: `532 / 7 = 76`. Median: **40**.", "Six of the seven people earn far less than the mean. Here the median tells the truth, and the mean tells you about one person.", "Q1 = 35 and Q3 = 45, so IQR = 10. The limit is `45 + 15 = 60`, so 300 is an outlier."],
      notes: ["Compare mean and median first. If they are far apart, look for outliers or a long tail on one side."],
      practice: [["Find the median of 9, 2, 7, 4.", "Sorted 2, 4, 7, 9: `(4 + 7) / 2 = 5.5`"], ["Two classes both have a mean of 75. One has a standard deviation of 3, the other 15. What's the difference?", "In the first, almost everybody is close to 75. In the second, there are very strong and very weak results."], ["What happens to the median if the largest value doubles?", "Nothing."]],
      numbers: {
        task: "Eight quiz scores: 6, 7, 7, 8, 8, 8, 10, 10.",
        fields: [["Mean", "", 8, "The sum is 64."], ["Median", "", 8, "The 4th and 5th values"], ["Range", "", 4, "10 − 6"], ["Sum of the squared distances from the mean", "", 14, "4 + 1 + 1 + 0 + 0 + 0 + 4 + 4"], ["Standard deviation of the sample, two places", "", round(Math.sqrt(2)), "√(14 / 7)", 0.01]],
        hints: ["Divide by n − 1 for a sample: 7."],
        solution: "`64/8 = 8`. Middle: 8 and 8. `10 − 6 = 4`. The squares add up to 14. `√(14/7) = √2 = 1.41`."
      },
      quiz: [
        ["House prices in a town have a few mansions among them. Which number describes a typical house?", "The median || The mansions hardly move it.", "The mean || The mansions pull it up.", "The range || That's a measure of spread."],
        ["What does a small standard deviation mean?", "The values lie close to the mean || Small typical distance.", "The values are small || 1,000,001 and 1,000,002 are close together too.", "There are few values || It has nothing to do with how many there are."],
        ["You add 5 points to every score. What changes?", "The mean, but not the spread || Everything moves together.", "Mean and standard deviation || The distances stay the same.", "Nothing || The center moves up by 5."]
      ],
      exam: [
        (r, num) => { const list = Array.from({ length: 4 }, () => r.int(2, 20)), m = r.int(6, 14), sum = list.reduce((a, b) => a + b, 0), last = m * 5 - sum; return last > 0 ? num(`Four values are ${list.join(", ")}. Which fifth value makes the mean ${m}?`, last, [m, last + m, sum / 4], `The sum has to be 5 · ${m} = ${m * 5}. Minus ${sum} is ${last}.`) : num("What is the mean of 4, 8 and 15?", 9, [8, 27, 11], "27 / 3 = 9."); },
        (r, num) => { const q1 = r.int(10, 30), iqr = r.int(4, 12) * 2; return num(`Q1 is ${q1} and Q3 is ${q1 + iqr}. Above which value does the 1.5 · IQR rule call something an outlier?`, q1 + iqr * 2.5, [q1 + iqr * 1.5, q1 + iqr * 2, iqr * 1.5], `${q1 + iqr} + 1.5 · ${iqr} = ${q1 + iqr * 2.5}.`); },
        ["In which list is the mean larger than the median?", "1, 2, 3, 4, 90", ["1, 2, 3, 4, 5", "−90, 1, 2, 3, 4", "7, 7, 7, 7, 7"], "The 90 pulls the mean to 20. The median stays at 3."]
      ],
      build: ["Thirty numbers about us", "Collect real data and sum it up honestly.", ["Choose something you can count or measure for 30 people or days, without names", "Make a histogram and a box plot", "Calculate mean, median, IQR and standard deviation", "Look for outliers, and ask if they are mistakes or real", "Write three sentences: center, spread, shape"]]
    },
    {
      id: "st-normal", title: "The normal distribution", goal: "Use z-scores to say how unusual a value is.", words: "normal distribution, bell curve, z-score, percentile, empirical rule, 68-95-99.7",
      explain: [
        "Heights, measuring errors and many test scores pile up around the middle and get rare at both ends. Their shape is the **normal distribution**, the bell curve. Two numbers fix it: the mean μ and the standard deviation σ.",
        chart({ title: "The bell curve. The x-axis counts standard deviations from the mean", x: { label: "z", min: -3.5, max: 3.5 }, y: { label: "How common", max: 0.42 }, lines: [{ name: "normal", of: (z) => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI) }] }),
        "**The 68-95-99.7 rule:**",
        "- About **68%** lie within 1 standard deviation of the mean.\n- About **95%** within 2.\n- About **99.7%** within 3.",
        "The **z-score** counts how many standard deviations a value is away from the mean: `z = (x − μ) / σ`. With it, you can compare things that have different scales.",
        "A **percentile** says how many percent lie below. The 84th percentile is at z = 1, because 50% lie below the middle and half of the 68% above it.",
        "Not everything is normal. Incomes, city sizes and waiting times have a long tail. Using the bell curve there gives wrong answers."
      ],
      why: "Is a result special or ordinary? Doctors, factories and test makers answer that with exactly this method.",
      example: ["**Ana got 82 in math (mean 70, σ = 8) and 88 in history (mean 80, σ = 10).** Where was she better, compared with the class?", "Math: `z = (82 − 70) / 8 = 1.5`", "History: `z = (88 − 80) / 10 = 0.8`", "**In math**, although the number is smaller."],
      notes: ["A negative z means below the mean. It isn't bad in itself: for a running time it's good."],
      practice: [["μ = 100, σ = 15. What is the z-score of 130?", "`30 / 15 = 2`"], ["How many percent lie above z = 2?", "95% lie within 2, so 5% outside, half of it above: 2.5%."], ["z = −1, μ = 50, σ = 6. What is the value?", "`50 − 6 = 44`"]],
      numbers: {
        task: "A machine fills bags with a mean of 500 g and a standard deviation of 4 g. The weights are normally distributed.",
        fields: [["z-score of a bag with 506 g", "", 1.5, "6 / 4"], ["Percent of bags between 496 g and 504 g", "%", 68, "That's 1 standard deviation to each side."], ["Percent of bags below 492 g", "%", 2.5, "Below z = −2. Half of the 5% outside", 0.3], ["Weight at z = 3", "g", 512, "500 + 3 · 4"], ["Out of 1,000 bags, how many weigh more than 508 g?", "bags", 25, "2.5% of 1,000", 3]],
        hints: ["Draw the bell and mark 488, 492, 496, 500, 504, 508 and 512."],
        solution: "`6/4 = 1.5`. 68%. `5% / 2 = 2.5%`. `500 + 12 = 512`. `0.025 · 1000 = 25`."
      },
      quiz: [
        ["What does a z-score of 0 mean?", "The value is exactly the mean || No distance.", "The value is 0 || The mean could be 500.", "The value is impossible || It's the most common region."],
        ["About how many percent lie between z = −2 and z = 2?", "95% || The middle number of the rule.", "68% || That's within 1.", "50% || That's everything below the mean."],
        ["Which one is probably NOT normally distributed?", "Income in a country || A long tail to the right.", "The height of adult women || Close to a bell.", "Errors when many people measure the same table || A classic bell."]
      ],
      exam: [
        (r, num) => { const m = r.int(4, 12) * 10, s = r.int(2, 9), z = r.pick([-2, -1.5, -1, 0.5, 1, 1.5, 2, 2.5]); return num(`Mean ${m}, standard deviation ${s}. What is the z-score of ${m + z * s}?`, z, [z * s, -z, z + 1], `(${m + z * s} − ${m}) / ${s} = ${String(z).replace("-", "−")}.`); },
        (r, num) => { const m = r.int(5, 12) * 10, s = r.int(3, 9); return num(`Mean ${m}, standard deviation ${s}, normal distribution. About how many percent lie between ${m - 2 * s} and ${m + 2 * s}?`, 95, [68, 99.7, 50], "That's 2 standard deviations to each side.", { unit: "%", places: 1 }); },
        ["About which percentile is z = 1?", "84th", ["68th", "95th", "50th"], "50% + 34% = 84% lie below."]
      ],
      build: ["Is it a bell?", "Test whether something you can measure is normally distributed.", ["Measure at least 40 times: reaction time, length of leaves, or ten steps of your walk", "Draw a histogram", "Calculate mean and standard deviation", "Count how many percent lie within 1 and within 2 standard deviations", "Compare with 68 and 95 and give your verdict"]]
    },
    {
      id: "st-probability", title: "Probability", goal: "Calculate chances with \"and\", \"or\" and \"if\".", words: "probability, independent, conditional, complement, combination, permutation, expected value, binomial, bayes",
      explain: [
        "A **probability** is a number from 0 (impossible) to 1 (certain). If all results are equally likely, it's `good results / all results`.",
        "| Question | Rule |\n|---|---|\n| not A | `1 − P(A)` |\n| A **or** B | `P(A) + P(B) − P(both)` |\n| A **and** B, independent | `P(A) · P(B)` |\n| A **and** B, in general | `P(A) · P(B if A)` |",
        "**Independent** means that one doesn't change the other. Two coins are independent. Two cards drawn without putting the first one back are not. A coin has no memory: after five heads, the chance is still 1/2.",
        "\"**At least one**\" is easiest backward: `1 − P(none)`.",
        "**Counting:** if the order matters (a race), there are `n · (n − 1) · ...` ways. If it doesn't (a team), divide by the orders of the group: `C(n, k) = n! / (k! · (n − k)!)`.",
        "**Expected value** is the long-run average: multiply every result by its probability and add. It shows whether a game or an insurance is worth its price."
      ],
      why: "Insurance, medical tests, weather and games run on this. The next lines show a mistake that even trained people make.",
      example: ["**A disease affects 1% of people. A test finds 90% of the sick, but also gives a false alarm for 9% of the healthy. Your test is positive. How likely are you sick?**", "Take 1,000 people: 10 are sick, 990 are healthy.", "Positive and sick: `0.9 · 10 = 9`. Positive and healthy: `0.09 · 990 ≈ 89`.", "`9 / (9 + 89) ≈ 0.09`. **Only about 9%.** Most positive tests come from the many healthy people."],
      notes: ["Turning percent into real people makes it much easier.", "That's why doctors do a second, different test."],
      practice: [["You roll two dice. What is the chance of two sixes?", "`1/6 · 1/6 = 1/36`"], ["What is the chance of at least one six in four rolls?", "`1 − (5/6)⁴ ≈ 0.52`"], ["How many teams of 3 can you make from 8 people?", "`8 · 7 · 6 / 6 = 56`"]],
      numbers: {
        task: "Type decimals, rounded to three places where necessary.",
        fields: [["A bag has 3 red and 7 blue balls. You take two without putting back. Both red", "", round(6 / 90, 3), "3/10 · 2/9", 0.001], ["P(A) = 0.5, P(B) = 0.4, both 0.2. A or B", "", 0.7, "0.5 + 0.4 − 0.2"], ["A spam filter misses 10% of spam. 5 spam mails arrive. At least one gets through", "", round(1 - 0.9 ** 5, 3), "1 − 0.9⁵", 0.001], ["C(10, 4)", "", 210, "10 · 9 · 8 · 7 / 24"], ["A $2 ticket wins $50 with a chance of 1/100. Expected loss per ticket", "dollars", 1.5, "50 / 100 = 0.50 comes back on average."]],
        hints: ["For the filter: when does nothing get through?"],
        solution: `\`6/90 = ${round(6 / 90, 3)}\`. \`0.7\`. \`1 − 0.590 = ${round(1 - 0.9 ** 5, 3)}\`. \`5040 / 24 = 210\`. \`2 − 0.50 = 1.50\`.`
      },
      quiz: [
        ["A fair coin showed heads six times in a row. What is the chance of tails now?", "1/2 || The coin remembers nothing.", "More than 1/2, because tails is due || That's the gambler's fallacy. It has cost people fortunes.", "Less than 1/2 || A streak of a fair coin says nothing about the next throw."],
        ["Why do you subtract P(both) in the \"or\" rule?", "Otherwise you count those cases twice || They are in A and in B.", "Because both can't happen || Then it would be 0, and there'd be nothing to subtract.", "To get below 1 || That's a result, not the reason."],
        ["When do you use combinations instead of permutations?", "When the order doesn't matter || A team of Ana and Ben is the same as Ben and Ana.", "When the order matters || Those are permutations.", "When the numbers are large || Size has nothing to do with it."]
      ],
      exam: [
        (r, num) => { const n = r.int(5, 12), k = r.int(2, 3); return num(`How many different groups of ${k} can you choose from ${n} people?`, choose(n, k), [choose(n, k) * (k === 2 ? 2 : 6), n * k, choose(n, k) + n], `C(${n}, ${k}) = ${choose(n, k)}.`); },
        (r, num) => { const p = r.int(1, 9) / 10, q = r.int(1, 9) / 10; return num(`Two independent events have the probabilities ${p} and ${q}. What is the chance that both happen?`, p * q, [p + q - p * q, Math.min(1, p + q), Math.abs(p - q) + 0.01], `${p} · ${q} = ${round(p * q)}.`); },
        (r, num) => { const p = r.int(1, 4) / 10, k = r.int(2, 3); return num(`Something happens with a chance of ${p}. What is the chance that it happens at least once in ${k} independent tries?`, 1 - (1 - p) ** k, [p * k, p ** k, (1 - p) ** k], `1 − ${round(1 - p)} to the power of ${k} = ${round(1 - (1 - p) ** k, 3)}.`, { places: 3 }); }
      ],
      build: ["Build a fair game, and an unfair one", "Design a dice or card game and calculate who wins in the long run.", ["Write the rules on half a page", "Calculate the chance of every result", "Calculate the expected value for the player", "Change one rule so that the game is exactly fair", "Play it 50 times without money, and compare with your calculation"]]
    },
    {
      id: "st-sampling", title: "Samples, surveys and experiments", goal: "Tell a trustworthy study from a weak one.", words: "sample, bias, random, survey, experiment, control group, placebo, confounding, correlation, causation",
      explain: [
        "You rarely can ask everybody. The **population** is everyone you want to know about, and the **sample** is the part you ask. A good sample is a small copy of the whole.",
        "The best way is a **random** sample: everybody has the same chance to be chosen. Typical mistakes:",
        "- **Convenience:** you ask only your friends.\n- **Voluntary response:** only people with strong feelings answer, such as in online polls.\n- **Leading questions:** \"Don't you agree that...?\"\n- **Nonresponse:** the busy people never pick up.",
        "A large sample doesn't repair a biased one. In 1936, a magazine got 2.4 million answers and still predicted the wrong US president, because its lists held too many wealthy people.",
        "An **observational study** only watches. It can show that two things go together, but not that one causes the other. A third thing, a **confounder**, may cause both.",
        "An **experiment** changes something on purpose. With **random assignment**, a **control group** and, where possible, a **placebo** and people who don't know their group (**blind**), it can show a cause."
      ],
      why: "\"Studies show...\" is written on a lot of nonsense. Five questions are enough to see how much a study is worth.",
      example: ["**Headline: \"Students who eat breakfast get better grades.\"**", "Somebody asked 5,000 students. That's an observational study.", "What else could explain it? Families with more time or money may offer breakfast *and* more help with school. Rested students may have both.", "**An experiment** would let chance decide who gets a free breakfast for a semester, and then compare both groups."],
      notes: ["Ask: who was chosen and how? Compared with what? Who decided the groups? How many were there? Who paid for it?"],
      practice: [["A gym asks its members if exercise is important. What's the problem?", "The members already think so. The sample is biased."], ["Ice cream sales and drownings rise together. Does ice cream cause drowning?", "No. Hot weather causes both."], ["Why does a control group get a pill without medicine?", "People often feel better just because they expect to. The comparison takes that out."]],
      write: {
        task: ["A company claims: *\"In our survey, 92% said that our energy drink improves their focus.\"* The survey was on the company's own website.", "Explain at least three weaknesses. Then plan a better study in five or more sentences."], min: 90,
        check: ["I named at least three different weaknesses", "I said who is missing from the sample", "My study has a control group", "Chance decides who is in which group", "I said what is measured, not only what people feel"],
        hints: ["Who visits the website of an energy drink?", "How could you measure focus with a number?"],
        sample: "The people on the website already like the drink, so the sample is biased. Only those who wanted to answer did, and they often have strong opinions. There is no comparison: maybe they would also feel focused after water. And feeling focused isn't the same as being focused. The company also earns money with a good result.\n\nI would choose 200 students at random from a list and let chance put them into two groups. One gets the drink, the other a drink with the same taste but without the active ingredients. Nobody knows who got what, not even the person who hands it out. Half an hour later everybody does the same ten-minute test of attention. Then I compare the average scores of both groups. If the difference is larger than chance would usually make it, the drink may work."
      },
      quiz: [
        ["What does random assignment do in an experiment?", "It makes the groups similar in everything else || So the treatment is the likely reason for a difference.", "It makes the sample larger || The number stays the same.", "It makes the results random || Only the choice of the group is random."],
        ["100,000 people voted in an online poll of a TV show. Why isn't it trustworthy?", "They chose themselves || Viewers with strong opinions vote, others don't.", "The sample is too small || It's large. The way it was chosen is the problem.", "People lie online || Some do, but the main problem comes earlier."],
        ["Two things are strongly correlated. What is proven?", "Only that they go together || The cause could be the other way around, a third thing, or chance.", "That the first causes the second || It takes an experiment to show that.", "That nothing causes anything || There may be a cause. It just isn't shown yet."]
      ],
      exam: [
        ["Which study can show a cause?", "An experiment with random groups", ["A survey of 50,000 people", "A look at old records", "Interviews with experts"], "Only random assignment takes out the other explanations."],
        ["A school wants to know what all students think of the lunch. Which sample is best?", "80 names drawn at random from the list of all students", ["The first 80 in the lunch line", "All members of the student council", "Everybody who answers a poster"], "Everybody has the same chance, also those who never eat there."],
        ["What is a confounder?", "A third thing that influences both things you compare", ["A person who lies in a survey", "A mistake in the calculation", "A group without treatment"], "Such as warm weather for ice cream and drownings."]
      ],
      build: ["Ask well", "Plan and run a small, honest survey.", ["Choose one question that matters to a group you can reach", "Write five neutral questions and test them with two people", "Choose your sample at random, for example with a numbered list", "Collect at least 20 answers without names", "Report the result together with everything that could make it wrong"]]
    },
    {
      id: "st-inference", title: "How sure can we be?", goal: "Calculate a margin of error and understand what a p-value says.", words: "confidence interval, margin of error, hypothesis test, p-value, significance, null hypothesis, proportion",
      explain: [
        "Ask 100 people today and 100 others tomorrow, and you'll get slightly different results. That's not a mistake. It's **sampling variability**, and you can calculate its size.",
        "For a share p̂ in a random sample of n people, the **standard error** is `√(p̂(1 − p̂) / n)`. The **95% margin of error** is about `1.96 · standard error`.",
        "The **confidence interval** is `p̂ ± margin of error`. \"95% confident\" means: if you repeated the whole thing many times, about 95 of 100 such intervals would catch the true value.",
        "To halve the margin, you need **four times** as many people, because n is under a root.",
        "A **hypothesis test** asks: could this be just chance?",
        "1. The **null hypothesis** says that nothing special is going on.\n2. The **p-value** is the chance of getting a result at least this extreme *if the null hypothesis were true*.\n3. If p is small (often below 0.05), the result is called **statistically significant**.",
        "A p-value is **not** the chance that the null hypothesis is true. And *significant* doesn't mean *important*: with a huge sample, even a tiny, useless effect becomes significant."
      ],
      why: "Election polls, new medicine and app tests all end with these numbers. A poll with 51% and a margin of 3 has not found a winner.",
      example: ["**In a random sample of 400 voters, 54% are for the new park.** Does it have a majority?", "Standard error: `√(0.54 · 0.46 / 400) = 0.0249`", "Margin: `1.96 · 0.0249 = 0.049`, about 4.9 points", "Interval: **49.1% to 58.9%**. It reaches below 50%, so a majority is likely, but not certain."],
      notes: ["The size of the city doesn't appear in the formula. For a large population only the size of the sample counts."],
      practice: [["A poll says 48% ± 3%. What is the interval?", "45% to 51%"], ["How do you cut a margin of 6 points down to 3?", "Ask four times as many people."], ["p = 0.30. What does it say?", "Such a result happens often just by chance. There's no good evidence against the null hypothesis. It isn't proof that nothing is going on."]],
      numbers: {
        task: "A random sample of 900 people: 360 drink coffee every day.",
        fields: [["Share p̂ as a decimal", "", 0.4, "360 / 900"], ["Standard error, four places", "", round(Math.sqrt(0.24 / 900), 4), "√(0.4 · 0.6 / 900)", 0.0002], ["95% margin of error in percentage points, one place", "points", round(196 * Math.sqrt(0.24 / 900), 1), "1.96 · 0.0163 · 100", 0.1], ["Upper end of the interval in percent, one place", "%", round(40 + 196 * Math.sqrt(0.24 / 900), 1), "40 + 3.2", 0.1], ["People needed for half the margin", "people", 3600, "Four times as many"]],
        hints: ["Keep decimals until the last step, then multiply by 100."],
        solution: "`0.4`. `√0.0002667 = 0.0163`. `1.96 · 1.63 = 3.2` points. `43.2%`. `4 · 900 = 3600`."
      },
      quiz: [
        ["Candidate A has 51%, B has 49%, margin of error 3 points. What do you know?", "Nobody is clearly ahead || The intervals overlap a lot.", "A wins || A could just as well have 48%.", "The poll is useless || It shows that the race is close."],
        ["What is a p-value?", "The chance of such an extreme result if only chance were at work || It assumes the null hypothesis.", "The chance that the null hypothesis is true || The most common misunderstanding of all.", "The size of the effect || A tiny effect can have a tiny p-value."],
        ["20 useless pills are tested, each with the limit 0.05. What happens?", "One probably looks as if it works || 1 in 20 passes just by chance. That's why results have to be repeated.", "None will pass || Each has a 5% chance to look good.", "All will pass || Only about 5% do."]
      ],
      exam: [
        (r, num) => { const n = r.pick([100, 400, 900, 1600, 2500]); return num(`p̂ is 0.5 and the sample has ${n} people. What is the standard error?`, Math.sqrt(0.25 / n), [0.25 / Math.sqrt(n), 0.5 / n, 1.96 * Math.sqrt(0.25 / n)], `√(0.25 / ${n}) = ${round(Math.sqrt(0.25 / n), 4)}.`, { places: 4 }); },
        (r, num) => { const p = r.int(30, 60), m = r.int(2, 5); return num(`A poll reports ${p}% with a margin of error of ${m} points. What is the lower end of the interval?`, p - m, [p + m, p, p - 2 * m], `${p} − ${m} = ${p - m}.`, { unit: "%" }); },
        ["A result has p = 0.001, but the new method saves only 2 seconds a day. What do you say?", "Significant, but not important", ["It must be important", "It's only chance", "The test was wrong"], "The p-value says how surprising it is, not how much it matters."]
      ],
      build: ["Can you taste the difference?", "Run a real hypothesis test with two drinks.", ["Write down the null hypothesis: the person is only guessing", "Fill cups in random order, out of sight. Check allergies first", "Let one person taste ten cups and write down the answers", "Calculate the chance of getting that many right by guessing (each cup 1/2)", "Is it below 0.05? Write a careful conclusion"]]
    },
    {
      id: "st-regression", title: "Scatter plots and regression", goal: "Describe a relationship with a line, and know when not to trust it.", words: "scatter plot, correlation, regression, least squares, residual, r squared, prediction, extrapolation",
      explain: [
        "A **scatter plot** shows pairs of numbers as points. Look first: is there a direction, a shape, are there outliers?",
        "The **correlation** `r` measures how closely the points follow a straight *line*, from −1 (perfectly falling) through 0 (no line) to 1 (perfectly rising). A curve can have r = 0 and still be a strong relationship.",
        "The **regression line** `ŷ = a + bx` runs as close as possible to all points. The slope b says how much y changes *on average* when x grows by 1.",
        "A **residual** is what the line gets wrong: `real value − predicted value`. If the residuals make a pattern, a straight line is the wrong model.",
        "`r²` says which part of the ups and downs in y goes along with x. With r = 0.8, `r² = 0.64`: 64%.",
        "Two warnings. **Extrapolation**: the line is only good within your data. A baby that grows 2 cm a month won't be 7 meters tall at 30. And again: **correlation is not causation**."
      ],
      why: "Prices, sports, science and AI are full of predictions from data. Regression is the simplest one, and most of its traps come back in the big ones.",
      example: ["**For 40 used cars, the line is** `price = 21,500 − 0.11 · miles`, **with r = −0.86.**", "Slope: each extra mile goes along with 11 cents less.", "A car with 60,000 miles: `21,500 − 6,600 = $14,900` predicted.", "One such car costs $16,000. Residual: `16,000 − 14,900 = +$1,100`. Maybe it's in great shape, or maybe it's overpriced.", "At 250,000 miles the line says −$6,000. Nobody pays you to take it. That's extrapolation."],
      notes: ["Say \"goes along with\", not \"causes\"."],
      practice: [["r = −0.9. Strong or weak?", "Strong. The minus only says that it falls."], ["`ŷ = 12 + 3x`. What does the line predict for x = 5?", "27"], ["The real value was 24. What is the residual?", "`24 − 27 = −3`"]],
      numbers: {
        task: "A teacher finds `score = 52 + 4.5 · hours` with r = 0.7, from students who learned between 0 and 9 hours.",
        fields: [["Predicted score for 6 hours", "points", 79, "52 + 27"], ["A student with 6 hours got 73. The residual", "points", -6, "Real minus predicted"], ["Points for each extra hour, on average", "points", 4.5, "The slope"], ["r²", "", 0.49, "0.7 · 0.7"], ["Hours the line would need for 88 points", "hours", 8, "4.5x = 36"]],
        hints: ["Residual: real minus predicted, in this order."],
        solution: "`52 + 27 = 79`. `73 − 79 = −6`. `4.5`. `0.49`. `36 / 4.5 = 8`."
      },
      quiz: [
        ["What does r = 0 tell you?", "There is no straight-line relationship || There may still be a curve.", "There is no relationship at all || A perfect U shape can have r = 0.", "The data is wrong || It's a normal result."],
        ["Taller children read better. What is the most likely reason?", "Age || Older children are taller and have read more. Age is the confounder.", "Height helps with reading || Then giants would be the best readers.", "Reading makes you grow || Sadly not."],
        ["A line from data for ages 5 to 12 is used for a 40-year-old. What's that called?", "Extrapolation || The pattern may stop outside your data.", "Regression || That's how you got the line.", "A residual || That's a single mistake of the line."]
      ],
      exam: [
        (r, num) => { const a = r.int(5, 40), b = r.int(2, 9), x = r.int(3, 12), d = r.int(-8, 8) || 5; return num(`ŷ = ${a} + ${b}x. For x = ${x} the real value is ${a + b * x + d}. What is the residual?`, d, [-d, a + b * x, a + b * x + d], `Predicted ${a + b * x}. Real minus predicted: ${String(d).replace("-", "−")}.`); },
        (r, num) => { const c = r.int(3, 9) / 10; return num(`The correlation is ${c}. What is r²?`, c * c, [2 * c, c, 1 - c * c], `${c} · ${c} = ${round(c * c)}.`); },
        ["The residuals of a line form a U shape. What does it mean?", "A curve would fit better", ["The line is perfect", "The correlation is 1", "There are no outliers"], "The line is too low at both ends and too high in the middle, or the other way around."]
      ],
      build: ["Your own study", "This is the class project. Answer a real question with data, from the first idea to an honest report.", ["Ask a question about two things you can measure", "Say what you expect, before you collect anything", "Plan the sample and write down how it could be biased", "Collect at least 30 pairs of values, without names", "Describe both with center, spread and a picture", "Make a scatter plot and find the regression line and r with a spreadsheet", "Look at the residuals and at outliers", "Write the report: result, how sure you are, what else could explain it, and what you'd do better"]]
    }
  ]);
})();
