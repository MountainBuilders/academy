// level-2.js = Financial Literacy, level 2: Earn and understand your pay.
// The tax numbers in the texts and sliders come from money-facts.js, so they follow when you update that file.
(() => {
  const { money: m, moneyFacts: f } = MB;
  const usd = m.dollars;
  const percent = (rate) => `${Math.round(rate * 100)}%`;

  MB.addLevel("financial-literacy", {
    title: "Earn and understand your pay",
    text: "Read every line of a paycheck, understand how taxes really work, file a return, and compare job offers by what they're worth.",
    skills: ["Reading a pay stub", "Calculating income tax with brackets", "Preparing a tax return", "Comparing job offers and asking for more"],
    project: "job-offers",
    lessons: [
      // ------------------------------------------------------------ LESSON 2.1
      {
        id: "paycheck",
        title: "Read your paycheck",
        goal: "Explain every line between what you earn and what arrives in your account.",
        minutes: 35,
        words: ["paycheck", "pay stub", "gross", "net", "take-home", "withholding", "fica", "social security", "medicare", "overtime", "w-4", "w-2"],
        explain: [
          "Your first real paycheck is a small shock: a good part is missing. It isn't lost. Every line on the **pay stub** says where it went, and it's your job to check it.",
          "- **Gross pay** is what you earned.\n- **Deductions** are what's taken out.\n- **Net pay**, or take-home pay, is what arrives. Your budget uses this number.",
          "This is Maya's month:",
          "| Line | Amount | What it is |\n|---|---|---|\n| Gross pay | $3,700.00 | $44,400 ÷ 12 |\n| Federal income tax | −$256.67 | An advance on her yearly tax |\n| Social Security, 6.2% | −$229.40 | Pays for pensions and disability |\n| Medicare, 1.45% | −$53.65 | Health insurance for people over 65 |\n| State income tax | −$90.00 | Depends on the state. Some have none |\n| Health insurance | −$70.00 | Her part. The employer pays the rest |\n| **Net pay** | **$3,000.28** | Arrives in her account |",
          "Social Security and Medicare together are called **FICA**. Your employer pays the same amount again on top, and you never see that part. In 2027, Social Security stops at a salary of $192,300. Medicare doesn't stop.",
          "### Hourly pay and overtime",
          "`gross pay = hours × hourly rate`. In most hourly jobs, every hour over 40 in a week must be paid at **1.5 times** the rate. At $18 an hour, overtime is $27.",
          "### Two forms you should know",
          "- **W-4:** you fill it in when you start a job. It tells the employer how much income tax to hold back. If you have two jobs, marry or have a child, update it. The IRS has a free *Tax Withholding Estimator* that tells you what to write.\n- **W-2:** you get it by the end of January. It shows the whole year, and you need it for your tax return.",
          "**Check every pay stub:** the hours, the rate, the overtime, and whether your retirement and insurance deductions are right. Payroll programs do what people type in, and people make mistakes. Report an error in writing, and keep your stubs until the W-2 matches."
        ],
        why: "Plan with gross pay and you'll be short every month. In Maya's case the difference is $700. And if nobody checks the stub, nobody finds the mistake.",
        demo: {
          text: "Move the salary and see what's left for a single person with one job. State tax and insurance aren't included, because they're different everywhere.",
          explorer: {
            sliders: [m.cash("salary", "Salary per year", 15000, 200000, 1000, 44000)],
            chart: ({ salary }) => {
              const places = Array.from({ length: 38 }, (_, i) => 15000 + i * 5000);
              return {
                x: { label: "Salary per year", unit: "$", min: 15000, max: 200000 }, y: { label: "Per month", unit: "$", max: 18000 },
                lines: [
                  { name: "Gross", points: places.map((one) => [one, one / 12]), color: "quiet" },
                  { name: "After federal taxes", points: places.map((one) => [one, (one - m.tax(one) - m.payroll(one)) / 12]) }
                ],
                marks: [{ x: salary, name: "You" }]
              };
            },
            reads: ({ salary }) => [["Gross per month", usd(salary / 12)], ["Federal income tax", usd(m.tax(salary) / 12)], ["Social Security and Medicare", usd(m.payroll(salary) / 12)], ["Left per month", usd((salary - m.tax(salary) - m.payroll(salary)) / 12)]],
            say: ({ salary }) => `Of every dollar, about **${Math.round((salary - m.tax(salary) - m.payroll(salary)) / salary * 100)} cents** are left before state tax and insurance.`
          },
          notes: [
            `Calculated with the federal rules for ${f.year}.`,
            "At low salaries, FICA is more than the income tax.",
            "The gap grows with the salary, because higher slices are taxed at higher rates. The next lesson shows how."
          ]
        },
        practice: {
          text: "Read and calculate.",
          steps: [
            { task: "You work 25 hours at $16. What's the gross pay?", answer: "`25 × 16 = 400`, so **$400**." },
            { task: "How much FICA is taken from $400?", answer: "6.2% + 1.45% = 7.65%, and `400 × 0.0765 = 30.60`, so **$30.60**." },
            { task: "Your stub shows 38 hours, but you worked 42. What do you do?", answer: "Collect your own notes of the hours, then write to payroll the same day: the date, what the stub says, what's right. Two of the four missing hours are overtime. Keep a copy." },
            { task: "A friend says: *I put my retirement money in before tax, so my paycheck is smaller. That's bad.* Is it?", answer: "The paycheck is smaller, but the money still belongs to your friend, in another account. And because it's taken out before income tax, the tax is lower too." },
            { task: "You start a second job. Why should you update your W-4?", answer: "Each employer calculates as if theirs were your only job. Together, they usually hold back too little, and in April you'd owe the rest." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "Alex earns $18 an hour and worked **45 hours** this week. Hours over 40 are paid at 1.5 times the rate. Federal income tax of $62 is withheld. There's no state tax and no insurance.",
            "Calculate the paycheck. Round to cents."
          ],
          fields: [
            { label: "Overtime pay", unit: "dollars", answer: 135, help: "5 hours at $18 × 1.5." },
            { label: "Gross pay", unit: "dollars", answer: 855, help: "40 normal hours + the overtime pay." },
            { label: "Social Security, 6.2%", unit: "dollars", answer: 53.01, help: "Gross pay × 0.062." },
            { label: "Medicare, 1.45%", unit: "dollars", answer: 12.4, help: "Gross pay × 0.0145." },
            { label: "Net pay", unit: "dollars", answer: 727.59, help: "Gross pay − the three deductions." }
          ],
          hints: [
            "The overtime rate is 18 × 1.5 = 27 dollars.",
            "The normal part is 40 × 18 = 720 dollars.",
            "Take 62, 53.01 and 12.40 away from the gross pay."
          ],
          solution: "1. $18 × 1.5 = $27, and 5 × $27 = **$135**\n2. 40 × $18 = $720, and $720 + $135 = **$855**\n3. $855 × 0.062 = **$53.01**\n4. $855 × 0.0145 = $12.3975, rounded **$12.40**\n5. $855 − $62 − $53.01 − $12.40 = **$727.59**"
        },
        quiz: [
          {
            ask: "Which number belongs in your budget?",
            options: [
              { text: "Gross pay", why: "Part of it never reaches you. The plan would be too big from the first day." },
              { text: "Net pay", right: true, why: "That's the money you can really use." },
              { text: "Your hourly rate", why: "You need it to check the stub, but a budget needs the amount that arrives." }
            ]
          },
          {
            ask: "What does the W-4 do?",
            options: [
              { text: "It tells your employer how much income tax to hold back", right: true, why: "If your life changes, change the form. It isn't done once and for all." },
              { text: "It shows what you earned last year", why: "That's the W-2." },
              { text: "It lowers your tax", why: "The tax stays the same. The W-4 only decides how much you pay in advance." }
            ]
          },
          {
            ask: "Your colleague sees FICA on the stub and says: *I'll get that back with my tax return.* Right?",
            options: [
              { text: "Yes, all of it", why: "Only income tax that was held back too much comes back." },
              { text: "Yes, if they earn little", why: "Some credits can give low earners more money back than they paid, but FICA itself isn't refunded." },
              { text: "No, that's not an advance", right: true, why: "FICA is final. In return, you build up a right to Social Security and Medicare." }
            ]
          }
        ],
        project: {
          title: "Decode a real pay stub",
          brief: ["Take your last pay stub, or ask someone you trust to show you theirs with the name covered. No stub? Build Maya's in a spreadsheet and let it calculate every line."],
          steps: [
            "Write down gross pay, every deduction and net pay.",
            "Explain each line in one sentence. Look up the short names you don't know.",
            "Check hours × rate, and check Social Security and Medicare with the two percentages.",
            "Calculate which part of the gross pay arrives, in percent.",
            "Find the IRS Tax Withholding Estimator and note what you'd need to use it.",
            "Correct your budget if you used a wrong income."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 2.2
      {
        id: "tax-brackets",
        title: "How income tax really works",
        goal: "Calculate a federal income tax with brackets, and stop fearing a raise.",
        minutes: 40,
        words: ["taxes", "tax", "brackets", "marginal", "effective", "standard deduction", "taxable income", "raise", "irs"],
        explain: [
          "Many people believe this: *If I earn more, I land in a higher tax bracket and end up with less.* It's wrong, and it has made people refuse raises. Each rate applies only to the slice of income inside its bracket, not to everything you earn.",
          "Think of buckets. The first dollars fill the 10% bucket. When it's full, the next dollars fall into the 12% bucket. What's already in the first bucket stays taxed at 10%.",
          `Before the buckets start, everybody can take away the **standard deduction**. For a single person in ${f.year} it's **${usd(f.deduction)}**. Income below that isn't taxed at all.`,
          "`taxable income = income − deduction`",
          `| Taxable income, single person, ${f.year} | Rate for this slice |\n|---|---|\n${f.brackets.slice(0, 5).map(([from, rate], i) => `| ${usd(from)} to ${usd(f.brackets[i + 1][0])} | ${percent(rate)} |`).join("\n")}\n| More | ${percent(f.brackets[5][1])} and ${percent(f.brackets[6][1])} |`,
          "### One example, step by step",
          "Nora is single and earns $56,600 in 2027.",
          "1. Taxable income: $56,600 − $16,600 = **$40,000**\n2. The first $12,800 at 10% = $1,280\n3. The rest: $40,000 − $12,800 = $27,200, at 12% = $3,264\n4. Tax: $1,280 + $3,264 = **$4,544**",
          "There are two different tax rates, and mixing them up causes most of the fear:",
          "- The **marginal rate** is the rate of your *next* dollar. For Nora it's 12%.\n- The **effective rate** is your tax divided by your whole income. For Nora it's $4,544 ÷ $56,600 = **8%**.",
          "Use the marginal rate for decisions: *What's left of a raise? What does a deduction save?* Use the effective rate to describe how much you pay overall.",
          "Married couples who file together have a deduction twice as high and wider brackets. Most states have their own income tax on top. A few benefits for people with low income do shrink when you earn more, so check those before a big change."
        ],
        why: "Once you can calculate this, taxes stop being magic. You know what a raise is worth, what a deduction saves, and when someone is telling you nonsense.",
        demo: {
          text: "Move the income. The orange line jumps, but the blue one, what you really pay, climbs slowly.",
          explorer: {
            sliders: [m.cash("salary", "Income per year", 10000, 250000, 1000, 57000)],
            chart: ({ salary }) => {
              const places = Array.from({ length: 121 }, (_, i) => 10000 + i * 2000);
              return {
                x: { label: "Income per year", unit: "$", min: 10000, max: 250000 }, y: { label: "Federal income tax", unit: "%", max: 40 },
                lines: [
                  { name: "Effective rate", points: places.map((one) => [one, m.tax(one) / one * 100]) },
                  { name: "Marginal rate", points: places.map((one) => [one, m.topRate(one) * 100]), steps: true }
                ],
                marks: [{ x: salary, name: "You" }]
              };
            },
            reads: ({ salary }) => [["Taxable income", usd(Math.max(0, salary - f.deduction))], ["Federal income tax", usd(m.tax(salary))], ["Marginal rate", percent(m.topRate(salary))], ["Effective rate", `${(m.tax(salary) / salary * 100).toFixed(1)}%`]],
            say: ({ salary }) => `If you earned $1,000 more, you'd pay about **${usd(m.tax(salary + 1000) - m.tax(salary))}** more income tax and keep the rest, minus Social Security, Medicare and state tax.`
          },
          notes: [
            `Single person, standard deduction, only income from a job, ${f.year}.`,
            "Search for a place where more income leaves you with less. In this chart there isn't one.",
            "Below the standard deduction, both rates are zero."
          ]
        },
        practice: {
          text: "Use the table above for a single person.",
          steps: [
            { task: "Maya earns $44,400. What's her taxable income with a deduction of $16,600?", answer: "`44,400 − 16,600 = 27,800`, so **$27,800**." },
            { task: "What's her federal income tax for the year?", answer: "$12,800 × 10% = $1,280. The rest is $27,800 − $12,800 = $15,000, and 12% of it is $1,800. Together **$3,080**, or $256.67 a month, as on her pay stub." },
            { task: "Maya gets a raise of $2,000. How much more income tax does she pay?", answer: "Her marginal rate is 12%, so `2,000 × 0.12 = 240`. She pays **$240** more and keeps $1,760, minus FICA of $153 and some state tax." },
            { task: "A student earns $9,000 in a summer job. How much federal income tax?", answer: "**None**, because $9,000 is below the standard deduction. If tax was held back, a tax return brings it back. FICA was still taken." },
            { task: "Someone says: *I'm in the 22% bracket, so I pay 22% of my income.* What's wrong?", answer: "22% is the marginal rate. It applies only to the top slice. The effective rate is much lower, often around 10%." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "Omar is single and earns **$76,600** in 2027. The standard deduction is $16,600. The rates are 10% up to $12,800, 12% up to $52,025, and 22% up to $109,125 of taxable income.",
            "Calculate his federal income tax, then what a raise of $1,000 would cost him in income tax."
          ],
          fields: [
            { label: "Taxable income", unit: "dollars", answer: 60000, help: "Income − standard deduction." },
            { label: "Tax in the 12% slice", unit: "dollars", answer: 4707, help: "This slice goes from $12,800 to $52,025." },
            { label: "Federal income tax", unit: "dollars", answer: 7741.5, help: "Add up all three slices." },
            { label: "Effective rate, one decimal", unit: "percent", answer: 10.1, margin: 0.1, help: "Tax ÷ the whole income of $76,600 × 100." },
            { label: "Extra income tax on a $1,000 raise", unit: "dollars", answer: 220, help: "Use the marginal rate." }
          ],
          hints: [
            "The slices are $12,800, then $52,025 − $12,800 = $39,225, then $60,000 − $52,025 = $7,975.",
            "Multiply each slice by its own rate: 10%, 12% and 22%.",
            "The effective rate uses the income before the deduction."
          ],
          solution: "1. $76,600 − $16,600 = **$60,000**\n2. The slice is $52,025 − $12,800 = $39,225, and $39,225 × 0.12 = **$4,707**\n3. $12,800 × 0.10 = $1,280. The top slice is $60,000 − $52,025 = $7,975, and $7,975 × 0.22 = $1,754.50. Together: $1,280 + $4,707 + $1,754.50 = **$7,741.50**\n4. 7,741.50 ÷ 76,600 × 100 = **10.1%**\n5. $1,000 × 0.22 = **$220**"
        },
        quiz: [
          {
            ask: "A raise moves the top $500 of your income into the 22% bracket. What happens?",
            options: [
              { text: "Your whole income is now taxed at 22%", why: "That's the myth. Only the $500 is taxed at 22%." },
              { text: "Only the $500 is taxed at 22%", right: true, why: "The rest stays in the lower buckets. You still take home more than before." },
              { text: "You should refuse the raise", why: "You'd give up $390 to save $110." }
            ]
          },
          {
            ask: "What does the standard deduction do?",
            options: [
              { text: "It's money the government sends you", why: "Nobody sends it. It makes the income that's taxed smaller." },
              { text: "It lowers your tax by the full amount", why: "It lowers the *taxable income*. The tax falls by that amount times your rate." },
              { text: "It lowers the income that's taxed", right: true, why: "The first part of your income is free of federal income tax." }
            ]
          },
          {
            ask: "You want to know what's left of a $3,000 bonus. Which rate do you use?",
            options: [
              { text: "The marginal rate", right: true, why: "The bonus comes on top, so it falls into your highest bucket. FICA and state tax also apply." },
              { text: "The effective rate", why: "It's an average over all buckets, and the bonus doesn't fall into the lower ones." },
              { text: "The highest rate, 37%", why: "Only income above several hundred thousand dollars is taxed at 37%." }
            ]
          }
        ],
        project: {
          title: "Your own tax calculator",
          brief: ["Build a small calculator for federal income tax, in a spreadsheet or in Python. You understand something when you can teach it to a computer."],
          steps: [
            "Make a field for the income and one for the deduction.",
            "List the brackets of the current year. Look them up on irs.gov.",
            "Let it calculate the tax of every slice, then the sum.",
            "Add the marginal and the effective rate.",
            "Test it with Nora ($56,600 gives $4,544) and with your own income.",
            "Explain the bracket myth to someone, with your calculator as proof."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 2.3
      {
        id: "tax-return",
        title: "File a tax return without fear",
        goal: "Know what a return does, what you need for it, and how side income is taxed.",
        minutes: 40,
        words: ["tax return", "refund", "1040", "w-2", "1099", "deduction", "credit", "self-employed", "side hustle", "quarterly", "records", "vita"],
        explain: [
          "All year, money is held back from your pay as a guess. The **tax return** is the bill at the end: it compares what you really owe with what you already paid. Then either you get the difference back, or you pay it.",
          "`refund = tax already paid − tax you owe`",
          "So a refund isn't a gift. It's your own money that you lent to the government without interest. A small refund or a small bill means your W-4 was right.",
          "### The way through",
          "1. **Collect your forms**, usually by the middle of February: W-2 from every employer, 1099 forms for interest, freelance work or investments, 1098-T for school.\n2. **Fill in Form 1040.** Software asks you questions and does it for you.\n3. **Take away deductions and credits.**\n4. **Send it by April 15**, best online, with direct deposit for the refund.\n5. **Keep a copy** of the return and the papers for at least three years.",
          "### Deductions and credits",
          "They sound alike, but one is much stronger. A **deduction** lowers the income that's taxed. A **credit** lowers the tax itself, dollar for dollar.",
          "| $1,000 as a | Saves at a 12% rate |\n|---|---|\n| Deduction | $120 |\n| Credit | $1,000 |",
          "Credits worth checking: the Earned Income Tax Credit for lower incomes, the Child Tax Credit, education credits, and the credit for retirement savers. Some rules exist only for a few years, such as the deductions for tips and overtime pay. The official instructions for Form 1040 list the ones that count this year.",
          "### Money from your own work",
          "If you mow lawns, edit videos or drive for an app, nobody holds back tax for you. From **$400** of profit a year you owe **self-employment tax**. That's Social Security and Medicare, but now you pay both halves: **15.3%** on 92.35% of your profit. Income tax comes on top, if you earn enough.",
          "- Profit is income minus the costs of the work, so keep every receipt.\n- Put **25 to 30%** of the profit into a separate savings account. It was never yours.\n- If you'll owe $1,000 or more, pay in four parts during the year. The IRS calls them *estimated taxes*.",
          "### Good to know",
          "- IRS Free File offers free software below an income limit, and **VITA** gives free help in person to people with lower incomes. Ask your library.\n- Can't pay? **File anyway.** The penalty for not filing is much higher than the one for paying late, and the IRS offers payment plans.\n- You signed it, so you're responsible, even when someone else prepared it. Never sign an empty form, and stay away from anyone who promises a bigger refund before seeing your papers."
        ],
        why: "People who are afraid of the form leave refunds and credits lying around, or pay hundreds of dollars for a simple return. For most young people it's an hour of work once a year.",
        safety: "Send tax papers only through the official IRS site or the software you chose yourself. The IRS doesn't start contact by text message, email or social media, and never wants gift cards. For complicated cases, such as a business or income from another country, pay a CPA or enrolled agent.",
        demo: {
          before: {
            title: "Without a system",
            text: [
              "On April 13, Dev looks for his papers. One W-2 is missing. He earned $4,000 by repairing bikes and spent it all.",
              "He remembers *about $300* for tools, but has no receipts. He owes money he doesn't have, so he doesn't file at all. Now penalties are added every month."
            ]
          },
          after: {
            title: "With a system",
            text: [
              "Dev has one folder called *Taxes 2027*. Every receipt goes in as a photo, and a simple list shows date, customer and amount.",
              "$4,000 − $640 for tools and parts = **$3,360** profit. He moved 25% of it to savings each time he was paid: **$840**. In February he files, pays his tax from that account, and has some left."
            ]
          },
          notes: [
            "The difference isn't knowledge about taxes. It's a folder and a second account.",
            "$340 more in proven costs lowered his profit, and with it the tax.",
            "The 25% rule works because the money is moved on the day it arrives."
          ]
        },
        practice: {
          text: "Decide and calculate.",
          steps: [
            { task: "Your tax for the year is $2,900, and $3,400 was held back. What happens?", answer: "`3,400 − 2,900 = 500`, so you get a refund of **$500**." },
            { task: "What's better for you at a 22% rate: a $2,000 deduction or a $500 credit?", answer: "The deduction saves `2,000 × 0.22 = 440` dollars. The credit saves **$500**, so the credit is better." },
            { task: "You earned $7,000 in a job, and $210 of income tax was held back. You don't have to file. Should you?", answer: "Yes. Your income is below the standard deduction, so you owe no income tax and get the **$210** back. But only if you file." },
            { task: "You made $900 with a side job and had $150 of costs. Do you owe self-employment tax?", answer: "The profit is $750, and that's over $400. Yes: `750 × 0.9235 × 0.153 = 105.97`, so about **$106**." },
            { task: "A message says: *IRS: your refund of $812 is waiting, confirm your card.* What do you do?", answer: "Delete it and don't tap anything. Check your refund only at irs.gov, by typing the address yourself." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "Lena designs logos next to her job. This year customers paid her **$8,000**, and she had **$1,500** of costs. Self-employment tax is 15.3% on 92.35% of the profit.",
            "In her main job, **$3,900** of income tax was held back. Her income tax for the year comes to **$3,250**. For this exercise, leave the two parts separate."
          ],
          fields: [
            { label: "Profit from the side job", unit: "dollars", answer: 6500, help: "Income − costs." },
            { label: "Self-employment tax", unit: "dollars", answer: 918.42, margin: 0.05, help: "Profit × 0.9235 × 0.153." },
            { label: "Income tax she gets back", unit: "dollars", answer: 650, help: "Held back − owed." },
            { label: "The same money per month, if it hadn't been held back", unit: "dollars", answer: 54.17, margin: 0.01, help: "Divide the refund by 12." }
          ],
          hints: [
            "First 6,500 × 0.9235 = 6,002.75.",
            "Then multiply 6,002.75 by 0.153.",
            "Lena gets $650 back, but still owes the self-employment tax, so in the end she pays."
          ],
          solution: "1. $8,000 − $1,500 = **$6,500**\n2. $6,500 × 0.9235 × 0.153 = **$918.42**\n3. $3,900 − $3,250 = **$650**\n4. $650 ÷ 12 = **$54.17**\n\nTogether she still has to pay $918.42 − $650 = $268.42. If she put 25% of her profit aside, that's $1,625, and she has more than enough."
        },
        quiz: [
          {
            ask: "Your friend is happy about a $3,000 refund. What does it mean?",
            options: [
              { text: "The government gave them a present", why: "It was their own money. Only some credits can pay out more than you paid in." },
              { text: "They paid about $250 a month too much all year", right: true, why: "With a corrected W-4, the money could have paid down a credit card month by month." },
              { text: "They're good at taxes", why: "A big refund only shows that the guess during the year was too high." }
            ]
          },
          {
            ask: "You owe $1,800 and can't pay it by April 15. What's the best step?",
            options: [
              { text: "Don't file until you have the money", why: "The penalty for not filing is much higher than the one for paying late." },
              { text: "Pay it with a payday loan", why: "At almost 400% interest a year, that's far worse than any IRS plan." },
              { text: "File on time, pay what you can, and ask for a payment plan", right: true, why: "The IRS has plans for exactly this. You can apply online." }
            ]
          },
          {
            ask: "You earn $500 profit with a side job. What do you do first?",
            options: [
              { text: "Move $125 to $150 into a separate savings account", right: true, why: "Nobody holds tax back for you, so you have to do it yourself. What's left over in April is yours." },
              { text: "Spend it and wait for a letter", why: "In April the money is gone, but the tax isn't." },
              { text: "Nothing, side jobs are free of tax", why: "From $400 of profit a year you owe self-employment tax." }
            ]
          }
        ],
        project: {
          title: "Practice return and tax folder",
          brief: ["Fill in a real Form 1040 for Maya, and build the folder that makes every later return easy."],
          steps: [
            "Download Form 1040 and its instructions from irs.gov.",
            "Fill it in for Maya: single, wages $44,400, and $3,080 of federal tax held back. Use the standard deduction of the year on the form. If it isn't 2027, your result will differ a little.",
            "Look at the credits on the form. Write down which ones could fit you now or in a few years.",
            "Make a folder for this tax year with parts for income, costs, school, health and giving.",
            "If you have side income, start a list with date, customer, amount and cost.",
            "Put January 31 (forms arrive) and April 15 (deadline) in your calendar."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 2.4
      {
        id: "job-offers",
        title: "Compare offers and earn more",
        goal: "Work out what a job is really worth per hour, and ask for more with good reasons.",
        minutes: 40,
        words: ["job", "salary", "offer", "benefits", "raise", "negotiate", "match", "income", "career", "hourly"],
        explain: [
          "You can cut spending only down to a point, but income can keep growing. A raise early in life is worth the most, because later raises are calculated from it.",
          "The salary is only the biggest line of an offer. Look at the whole package:",
          "| Part | What to ask |\n|---|---|\n| **Pay** | Salary or hourly? Is overtime paid? How sure is the bonus? |\n| **Health insurance** | What do I pay per month, and what's the deductible? |\n| **Retirement match** | How much do you add, and when does it really belong to me (*vesting*)? |\n| **Time** | Hours per week, days off, sick days |\n| **Commute** | Miles, gas, parking, hours |\n| **Growth** | Will I learn something that makes me worth more in two years? |",
          "Turn everything into dollars per year, then divide by the hours you really give, with the commute if it's long. The **real hourly rate** makes very different jobs comparable.",
          "### Asking for more",
          "Most employers expect a question, and a polite question rarely costs you an offer. Four steps:",
          "1. **Find out the market price.** Look at job ads with a salary range, at the Bureau of Labor Statistics, and ask people in the field.\n2. **Collect proof:** what you did, with numbers. *I cut the waiting time from 20 to 8 minutes* beats *I work hard.*\n3. **Say a clear number, then be quiet.** *Based on the market and my results, I'm looking for $51,000.*\n4. **If the pay can't move, ask for something else:** a review in six months, training, more days off, a different schedule.",
          "Never argue with your rent or your debts. The company pays for the value of the work.",
          "### Four ways to raise your income",
          "- Get better at something that's paid well, and prove it with a certificate or a project.\n- Ask for more where you are.\n- Change jobs. For many people, that's when the biggest raises come.\n- Add a side income, best with a skill you want to grow anyway. The course [Business Basics](#/course/business-basics) shows how to test an idea with little money.",
          "When a raise comes, decide on the same day where it goes. A good rule: at least **half of every raise** to saving, investing or debt. You still live a bit better, and you don't get used to spending all of it."
        ],
        why: "Someone who starts $3,000 higher and gets the same percentage raises earns well over $100,000 more in a working life. A conversation of ten minutes can be the best-paid ten minutes you ever have.",
        demo: {
          text: "What does a better start do over the years? Both people get the same raise in percent.",
          explorer: {
            sliders: [
              m.cash("start", "Your starting salary", 25000, 90000, 1000, 45000),
              m.cash("more", "What you negotiate on top", 0, 10000, 500, 3000),
              m.percent("raise", "Raise per year", 0, 8, 0.5, 3)
            ],
            chart: ({ start, more, raise }) => {
              const total = [[0, 0]];
              for (let year = 1; year <= 30; year++) total.push([year, total[year - 1][1] + more * (1 + raise / 100) ** (year - 1)]);
              return { x: { label: "Years", max: 30 }, y: { label: "Extra income so far", unit: "$", max: m.top(Math.max(1000, m.last(total))) }, lines: [{ name: "Extra income", points: total }] };
            },
            reads: ({ start, more, raise }) => {
              let sum = 0;
              for (let year = 0; year < 30; year++) sum += more * (1 + raise / 100) ** year;
              return [["Salary in year 1", usd(start + more)], ["Salary in year 30", usd((start + more) * (1 + raise / 100) ** 29)], ["Extra income in 30 years", usd(sum)]];
            },
            say: ({ more }) => (more ? `${usd(more)} more on the first day comes back every year, and it grows with every raise.` : "You didn't ask. That's the only answer that's always no.")
          },
          notes: [
            "All amounts are before tax, and prices will rise too.",
            "Skills raise the starting point *and* the yearly raise."
          ]
        },
        practice: {
          text: "Work through these situations.",
          steps: [
            { task: "Job A pays $20 an hour. Job B pays $22, but costs you $60 a week more for gas and parking. Both have 40 hours. Which one pays more?", answer: "B pays $80 a week more and costs $60 more. That leaves $20 a week before tax, and tax takes part of the $80. **They're about equal**, so look at benefits, hours and what you learn." },
            { task: "An employer adds 100% of what you put in, up to 5% of your salary. You earn $40,000. What's the match worth?", answer: "`40,000 × 0.05 = 2,000`, so up to **$2,000 a year**, if you put in $2,000 yourself." },
            { task: "They ask: *What salary do you expect?* You haven't done any research yet. What do you say?", answer: "*I'd like to understand the role first. What range did you plan for this position?* Then do your homework before you name a number." },
            { task: "Turn this into proof: *I'm a reliable employee.*", answer: "For example: *In 14 months I never missed a shift, and I trained three new people.* Numbers and facts that somebody can check." },
            { task: "You get a raise of $200 a month after tax. How do you split it?", answer: "At least $100 goes to your most important goal, set up as an automatic transfer on payday. The rest may make life nicer." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "**Offer A:** $52,000 a year. Health insurance costs you $220 a month, commuting $180 a month. No retirement match. You'd work 2,250 hours a year.",
            "**Offer B:** $49,000 a year. The employer adds a 4% match, which you'd use fully. Health insurance costs $90 a month, commuting $60 a month. You'd work 2,000 hours a year.",
            "Calculate the value before tax."
          ],
          fields: [
            { label: "Offer A: value per year", unit: "dollars", answer: 47200, help: "Salary − 12 × insurance − 12 × commuting." },
            { label: "Offer A: value per hour", unit: "dollars", answer: 20.98, margin: 0.01, help: "Value per year ÷ 2,250." },
            { label: "Offer B: value per year", unit: "dollars", answer: 49160, help: "Salary + match − insurance − commuting." },
            { label: "Offer B: value per hour", unit: "dollars", answer: 24.58, margin: 0.01, help: "Value per year ÷ 2,000." },
            { label: "How much more B is worth per year", unit: "dollars", answer: 1960, help: "B − A." }
          ],
          hints: [
            "For A, the costs are $2,640 for insurance and $2,160 for commuting.",
            "The match of B is 49,000 × 0.04 = 1,960 dollars.",
            "For B, the costs are $1,080 and $720."
          ],
          solution: "1. $52,000 − $2,640 − $2,160 = **$47,200**\n2. $47,200 ÷ 2,250 = **$20.98**\n3. $49,000 + $1,960 − $1,080 − $720 = **$49,160**\n4. $49,160 ÷ 2,000 = **$24.58**\n5. $49,160 − $47,200 = **$1,960**\n\nThe offer with the lower salary is worth more, and it leaves you 250 hours of life."
        },
        quiz: [
          {
            ask: "Which sentence works best when you ask for a raise?",
            options: [
              { text: "My rent went up, so I need more", why: "It's true, but the company pays for the work, not for your rent." },
              { text: "If I don't get more, I quit", why: "Only say that if you have another offer and really mean it." },
              { text: "I took over scheduling, and we saved 12 hours a week. Similar roles pay $47,000. I'd like to get there", right: true, why: "A result, a market price, and a clear number." }
            ]
          },
          {
            ask: "Offer A pays $3,000 more, offer B has a match, cheaper insurance and a short commute. What do you do?",
            options: [
              { text: "Turn every part into dollars per year and per hour", right: true, why: "Only then can you see which one is worth more. Add what you'd learn there." },
              { text: "Take A, because salary is what counts", why: "In the exercise above, the job with the lower salary was worth more." },
              { text: "Ask your friends which company sounds better", why: "Their experience can help, but it doesn't replace the numbers." }
            ]
          },
          {
            ask: "You get a raise. What protects you from having nothing left in a year?",
            options: [
              { text: "Deciding to be careful", why: "A good idea without a system is usually forgotten by the second month." },
              { text: "Sending half of it to savings automatically from the first payday", right: true, why: "You never get used to that half, so you don't miss it." },
              { text: "Keeping it a secret", why: "That may be wise, but it doesn't save a dollar." }
            ]
          }
        ],
        project: {
          title: "Your income plan",
          brief: ["Plan how your income will grow in the next two years. You need this page again for the final plan of the course."],
          steps: [
            "Choose one job you'd like to have in two years. Collect five real job ads for it.",
            "Write down the pay range and the three skills that appear most often.",
            "Compare them with what you can do today. Name the biggest gap.",
            "Plan how you'll close it: which course, project or certificate, how many hours a week, by when.",
            "Write a list of proof: five things you've done, each with a number.",
            "Practice the salary conversation aloud with a friend, until you can say your number and then stay quiet.",
            "Decide now where the first raise will go, in percent."
          ]
        }
      }
    ]
  });
})();
