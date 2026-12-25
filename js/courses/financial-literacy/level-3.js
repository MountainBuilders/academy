// level-3.js = Financial Literacy, level 3: Bank and save.
(() => {
  const { money: m, lessonChart: chart } = MB;
  const usd = m.dollars;

  MB.addLevel("financial-literacy", {
    title: "Bank and save",
    text: "Choose accounts that don't cost you money, let interest work for you, and build a safety net that catches you before a credit card has to.",
    skills: ["Comparing bank accounts", "Calculating compound interest", "Building an emergency fund", "Saving for goals and beating inflation"],
    project: "saving-goals",
    lessons: [
      // ------------------------------------------------------------ LESSON 3.1
      {
        id: "bank-accounts",
        title: "Pick the right accounts",
        goal: "Set up accounts that are safe, cost nothing and pay you interest.",
        minutes: 30,
        words: ["bank", "account", "checking", "savings", "fdic", "ncua", "credit union", "fees", "overdraft", "apy", "cd", "debit"],
        explain: [
          "A bank account can cost you hundreds of dollars a year or pay you. Many people keep the first account they ever opened and never check which of the two it does.",
          "| Account | What it's for | Interest |\n|---|---|---|\n| **Checking** | Pay comes in, bills go out | Almost none |\n| **High-yield savings** | Emergency fund and goals | The best online accounts pay many times more than the average |\n| **Money market account** | Like savings, sometimes with checks | Similar to savings |\n| **Certificate of deposit (CD)** | Money you won't need for a fixed time | Fixed, with a penalty if you take it out early |",
          "Interest is given as **APY**, the yearly percentage with interest on interest included, so you can compare accounts directly. In December 2026, the national average for savings accounts was about 0.4%, while the best online accounts paid about 4%. These rates change all the time.",
          "### Is it safe?",
          "In banks with **FDIC** insurance and credit unions with **NCUA** insurance, up to **$250,000** per person, per bank and per type of ownership is protected if the bank fails. Look the bank up on fdic.gov or ncua.gov. Money in a payment app isn't always insured, so don't leave your savings there.",
          "### The fees that eat your money",
          "- **Monthly fee.** Choose an account without one, or one where your paycheck cancels it.\n- **Overdraft fee.** You pay with money you don't have, and the bank charges up to about $35. Tell the bank you don't want overdraft coverage for debit card purchases. Then the card is simply declined.\n- **ATM fee** at another bank's machine. Often both banks charge.\n- **Minimum balance fee.** You pay because you have little. Leave.",
          "### A simple setup",
          "1. One checking account without fees, where your pay arrives.\n2. One high-yield savings account, best at *another* bank, so the money is a day away and not one tap.\n3. An alert on your phone when the balance falls under $200.",
          "If your card is stolen, speed matters. Report a debit card within two business days and you're responsible for at most $50. Wait longer and it can be $500. After 60 days from the statement, there may be no limit. By law, a credit card never costs you more than $50."
        ],
        why: "Moving your savings takes about 20 minutes. With a few thousand dollars saved, those 20 minutes can earn you more than $100 every year.",
        demo: {
          before: {
            title: "The old account",
            text: [
              "- $12 monthly fee because the balance is under $1,500\n- 2 overdrafts this year at $35\n- Savings at 0.4% in the same bank",
              "`12 × 12 + 2 × 35 = 214`",
              "**$214 of fees** a year, and $8 interest on $2,000."
            ]
          },
          after: {
            title: "The new setup",
            text: [
              "- Checking without a monthly fee\n- Overdraft for card purchases turned off, alert at $200\n- Online savings at 4%, FDIC insured",
              "**$0 of fees** a year, and $80 interest on $2,000.",
              "Together that's **$286 a year** better, for one afternoon of work."
            ]
          },
          notes: [
            "Before you close the old account, move every automatic payment and wait one month.",
            "A credit union belongs to its members and often has low fees and good loan rates.",
            "Banks advertise bonuses for new customers. Read which deposits they want, and for how long."
          ]
        },
        practice: {
          text: "Which account would you use?",
          steps: [
            { task: "$1,500 for rent and bills this month.", answer: "**Checking.** You need it in a few days." },
            { task: "$6,000 emergency fund.", answer: "**High-yield savings.** You can get it within a day or two, it's insured, and it earns interest." },
            { task: "$5,000 you need for a car in exactly 12 months.", answer: "High-yield savings, or a **12-month CD** if its rate is higher. The CD keeps its rate even if others fall." },
            { task: "A website offers *savings with a guaranteed 14%*. It says nothing about FDIC or NCUA.", answer: "Stay away. No insured savings account pays anything like that. High guaranteed interest is one of the clearest signs of a scam." },
            { task: "Your debit card has been missing since this morning. What do you do first?", answer: "Lock the card in the app or call the bank **now**. Within two business days you're responsible for at most $50." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "Kai's bank charges **$12** a month, charged two overdraft fees of **$35** this year, and **$3.50** each time for 36 visits to other ATMs. Kai has **$3,000** in savings at **0.4%**.",
            "The new bank charges nothing for any of this and pays **4%**. Calculate for one year."
          ],
          fields: [
            { label: "All fees at the old bank", unit: "dollars", answer: 340, help: "12 monthly fees + 2 overdrafts + 36 ATM visits." },
            { label: "Interest at the old bank", unit: "dollars", answer: 12, help: "$3,000 × 0.004." },
            { label: "Interest at the new bank", unit: "dollars", answer: 120, help: "$3,000 × 0.04." },
            { label: "How much better off Kai is per year", unit: "dollars", answer: 448, help: "Fees saved + the difference in interest." }
          ],
          hints: [
            "The fees are 144, 70 and 126 dollars.",
            "0.4% is 0.004, not 0.04.",
            "The difference in interest is 120 − 12 = 108 dollars."
          ],
          solution: "1. $12 × 12 = $144, $35 × 2 = $70, $3.50 × 36 = $126. Together: $144 + $70 + $126 = **$340**\n2. $3,000 × 0.004 = **$12**\n3. $3,000 × 0.04 = **$120**\n4. $340 + $120 − $12 = **$448**"
        },
        quiz: [
          {
            ask: "What does FDIC insurance protect?",
            options: [
              { text: "Your money if you invest badly", why: "Investments can lose value, and no insurance pays for that." },
              { text: "Your deposits if the bank fails, up to $250,000", right: true, why: "Per person, per bank and per type of ownership. Credit unions have the same through the NCUA." },
              { text: "Your card if it's stolen", why: "That's covered by other laws, and speed matters there." }
            ]
          },
          {
            ask: "Your bank asks if you want *overdraft coverage* for your debit card. What's usually better?",
            options: [
              { text: "No. Then a purchase without enough money is declined", right: true, why: "A declined card is unpleasant for a moment. A $5 snack for $40 is worse." },
              { text: "Yes, it protects me", why: "The name sounds good, but the protection can cost about $35 every time." },
              { text: "It makes no difference", why: "It's one of the most expensive small choices you can make at a bank." }
            ]
          },
          {
            ask: "Why keep savings at a different bank than checking?",
            options: [
              { text: "It's required by law", why: "It isn't. It's a trick against yourself." },
              { text: "Because then the money is insured twice", why: "Each bank insures up to $250,000. For most people that isn't the reason." },
              { text: "You don't see it all the time, and the rate is often better", right: true, why: "A transfer that takes a day gives you a night to think about it." }
            ]
          }
        ],
        project: {
          title: "Bank checkup",
          brief: ["Find out what your accounts cost and what they pay. If you don't have an account yet, choose the ones you'd open."],
          steps: [
            "Search the last 12 months of statements for the words *fee*, *charge* and *overdraft*. Add them up.",
            "Look up the APY of your savings account. It's in small print on the website.",
            "Compare three high-yield savings accounts: APY, fees, minimum, and FDIC or NCUA insurance.",
            "Check each bank on fdic.gov or ncua.gov.",
            "Calculate how much better the best one would be per year.",
            "Set up the alert for a low balance, and turn off overdraft for card purchases.",
            "If it's worth it, open the new account and move your savings."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 3.2
      {
        id: "compound-interest",
        title: "Compound interest: time does the work",
        goal: "Calculate how money grows on its own, and why starting early beats starting big.",
        minutes: 35,
        words: ["compound interest", "interest", "growth", "rule of 72", "early", "time", "simple interest", "doubling"],
        explain: [
          "Put $1,000 into an account at 5%. After a year you have $1,050. In the second year you earn 5% on $1,050, not on $1,000, so you get $52.50. This interest on interest is called **compound interest**.",
          "At first it looks boring. Over decades it becomes stronger than your own payments:",
          chart({
            title: "What $1,000 becomes in 40 years",
            x: { label: "Years", max: 40 }, y: { label: "Balance", unit: "$", max: 16000 },
            lines: [
              { name: "7% with compound interest", of: (year) => 1000 * 1.07 ** year },
              { name: "7% without interest on interest", of: (year) => 1000 + 70 * year },
              { name: "Under the mattress", of: () => 1000, color: "quiet" }
            ]
          }),
          "The formula, if you like formulas: `future = start × (1 + rate) ^ years`. For 5% over 2 years: `1,000 × 1.05 × 1.05 = 1,102.50`.",
          "### The rule of 72",
          "You don't need a calculator for a quick answer. Divide 72 by the rate, and you get the years until the money **doubles**:",
          "| Rate | Doubles in about |\n|---|---|\n| 2% | 36 years |\n| 4% | 18 years |\n| 6% | 12 years |\n| 8% | 9 years |\n| 24% | 3 years |",
          "The last line is a typical credit card. Compound interest doesn't care which side you're on. If you save, it works for you. If you owe, it works against you, and usually at a much higher rate.",
          "### Early beats much",
          "Ana saves $200 a month from 20 to 30 and then stops. She paid in $24,000. Ben starts at 30 and saves $200 a month until 65. He paid in $84,000. At 7%, Ana still has more than Ben at 65: about $398,000 against $360,000. Her money simply had ten more years.",
          "The rate matters too, but you can't choose a high rate without risk. Savings accounts are safe and pay a little. Investments have paid more over long times, with bad years in between. That's level 6."
        ],
        why: "Time is the one thing young people have more of than anybody else. Every year you wait costs you the *last* doubling, and that's the biggest one.",
        demo: {
          text: "Set your own numbers. The gray line is what you paid in. Everything above it was earned by time.",
          explorer: {
            sliders: [
              m.cash("start", "Start with", 0, 10000, 500, 1000),
              m.cash("monthly", "Add every month", 0, 1000, 25, 200),
              m.percent("rate", "Rate per year", 0, 12, 0.5, 7),
              m.years("years", "Time", 5, 45, 1, 40)
            ],
            chart: ({ start, monthly, rate, years }) => {
              const points = m.grow({ start, monthly, rate, years });
              return {
                x: { label: "Years", max: years }, y: { label: "Balance", unit: "$", max: m.top(Math.max(1000, m.last(points))) },
                lines: [{ name: "With interest", points }, { name: "Paid in", points: [[0, start], [years, start + monthly * 12 * years]], color: "quiet" }]
              };
            },
            reads: ({ start, monthly, rate, years }) => {
              const [end, paid] = [m.last(m.grow({ start, monthly, rate, years })), start + monthly * 12 * years];
              return [["Balance", usd(end)], ["You paid in", usd(paid)], ["Earned by time", usd(end - paid)]];
            },
            say: ({ rate }) => (rate ? `At ${rate}%, money doubles in about **${(72 / rate).toFixed(rate > 7 ? 1 : 0)} years**.` : "At 0%, nothing grows. That's cash at home.")
          },
          notes: [
            "Change the time from 40 to 30 years. You lose far more than a quarter.",
            "No real investment pays the same rate every year. The chart shows an average.",
            "In 40 years, a dollar will buy less than today. At 3% inflation, only about a third."
          ]
        },
        practice: {
          text: "Calculate in your head where you can.",
          steps: [
            { task: "How long does money need to double at 3%?", answer: "`72 ÷ 3 = 24`, so about **24 years**." },
            { task: "Your money doubled in 8 years. What was the rate, about?", answer: "`72 ÷ 8 = 9`, so about **9%** a year." },
            { task: "$500 at 10% for two years, interest added once a year?", answer: "`500 × 1.10 = 550`, then `550 × 1.10 = 605`, so **$605**." },
            { task: "$2,000 of credit card debt at 24%, and nobody pays anything. What's owed after about 3 years? After 6?", answer: "It doubles every 3 years: about **$4,000**, then about **$8,000**. Real cards add late fees on top." },
            { task: "Which is better: $100 a month for 40 years or $200 a month for 20 years, both at 7%?", answer: "Both pay in $48,000. The first gives about **$262,000**, the second about $104,000. Check it with the sliders." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "**Part 1:** You put $2,000 into an account that pays 5% a year. Interest is added once a year, and you don't touch it.",
            "**Part 2:** Use the rule of 72 for money that earns 6% a year. You start with $1,000 and leave it alone for 36 years."
          ],
          fields: [
            { label: "Part 1: balance after 1 year", unit: "dollars", answer: 2100, help: "$2,000 × 1.05." },
            { label: "Part 1: balance after 2 years", unit: "dollars", answer: 2205, help: "Multiply the balance after year 1 by 1.05." },
            { label: "Part 2: years until it doubles", unit: "years", answer: 12, help: "72 ÷ the rate." },
            { label: "Part 2: balance after 36 years, about", unit: "dollars", answer: 8000, margin: 0.02, help: "How many times does it double in 36 years?" }
          ],
          hints: [
            "In year 2, you also earn interest on the first $100 of interest.",
            "36 years are three times 12 years, so the money doubles three times.",
            "1,000, then 2,000, then 4,000, then the last doubling."
          ],
          solution: "1. $2,000 × 1.05 = **$2,100**\n2. $2,100 × 1.05 = **$2,205**\n3. 72 ÷ 6 = **12 years**\n4. 36 ÷ 12 = 3 doublings: $1,000 × 2 × 2 × 2 = **$8,000**\n\nThe exact result is $8,147. The rule of 72 is an estimate, and a good one."
        },
        quiz: [
          {
            ask: "Why does the curve get steeper and steeper?",
            options: [
              { text: "Because you also earn interest on earlier interest", right: true, why: "The pile that earns interest gets bigger every year." },
              { text: "Because the bank raises the rate", why: "The rate stays the same. The amount it's applied to grows." },
              { text: "Because you pay in more every year", why: "It also gets steeper if you never add another dollar." }
            ]
          },
          {
            ask: "You're 20 and can save only $50 a month. A friend says it's too little to bother. What do you say?",
            options: [
              { text: "True, I'll wait until I earn more", why: "Then you lose the years that count the most." },
              { text: "$50 with 45 years ahead is worth more than $50 later ever will be, and I'm building the habit", right: true, why: "At 7%, $50 a month becomes about $190,000 in 45 years. When you earn more, you raise the amount." },
              { text: "I'll look for something with 20% a year instead", why: "Nobody can promise that. Whoever does is selling you something." }
            ]
          },
          {
            ask: "A credit card costs 24% a year. What does the rule of 72 tell you?",
            options: [
              { text: "The debt is gone in 3 years", why: "It's the other way round." },
              { text: "You pay 72% interest", why: "72 is only the number you divide by." },
              { text: "Unpaid debt doubles in about 3 years", right: true, why: "72 ÷ 24 = 3. That's why expensive debt comes before almost everything else." }
            ]
          }
        ],
        project: {
          title: "Your number at 65",
          brief: ["Build a small spreadsheet that shows what your saving can become, and test how much a change today does."],
          steps: [
            "Make one row per year, from your age today to 65.",
            "In each row: balance at the start, payments of the year, interest, balance at the end.",
            "Start with an amount you can really save, and use 6% as a careful guess for investing.",
            "Make a second column where you start five years later. Note the difference.",
            "Make a third one where the monthly payment rises by 3% every year.",
            "Write down the one change with the biggest effect, and the date you'll start."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 3.3
      {
        id: "emergency-fund",
        title: "The emergency fund",
        goal: "Build a cushion of the right size, in the right order.",
        minutes: 30,
        words: ["emergency fund", "safety net", "savings", "job loss", "cushion", "starter fund", "rainy day"],
        explain: [
          "A flat tire, a hospital bill, a lost job. None of them asks if you have money right now. An **emergency fund** turns a disaster into a bad day, because you don't have to borrow at 24% to survive it.",
          "How much? It depends on what you *need* in a month, not on what you earn. Count housing, food, transport, insurance, phone and minimum payments. Leave out fun.",
          "| Stage | Amount | Why |\n|---|---|---|\n| **Starter** | $1,000, or one month of needs if you can | Covers most small emergencies |\n| **Full** | 3 months of needs | Good for a stable job without children |\n| **Strong** | 6 months or more | Children, one income, own business, or a field where jobs are hard to find |",
          "### In which order?",
          "Saving at 4% while you pay 24% on a card loses money. But without any cushion, the next emergency goes right back on the card. So this order works for most people:",
          "1. Starter fund\n2. The full retirement match, if your employer offers one\n3. Debts with a high rate, about 8% and more\n4. The full emergency fund\n5. Investing and other goals",
          "### Is it an emergency?",
          "Ask three questions: Is it **unexpected**? Is it **necessary**? Is it **urgent**? Three times yes: use the money without feeling bad, that's what it's for. Then fill it up again before you go on with other goals.",
          "A car inspection isn't an emergency, because you know it's coming. That belongs in a [sinking fund](#/lesson/financial-literacy/budget).",
          "The fund belongs in a high-yield savings account. Not in stocks, because crises like to come together: in a recession, people lose jobs at the same time as prices fall."
        ],
        why: "A cushion changes more than your account. You can say no to a bad boss, wait for a better offer, and sleep when the car makes a strange noise.",
        demo: {
          text: "How long does it take? Set what you need in a month and what you can save.",
          explorer: {
            sliders: [
              m.cash("needs", "Needs per month", 800, 6000, 50, 2200),
              m.count("months", "Months of safety", 1, 12, 1, 3),
              m.cash("have", "Already saved", 0, 10000, 100, 1200),
              m.cash("save", "Saving per month", 50, 1500, 25, 400)
            ],
            chart: ({ needs, months, have, save }) => {
              const goal = needs * months, time = Math.max(1, Math.ceil(Math.max(0, goal - have) / save));
              return {
                x: { label: "Months", max: time + 2 }, y: { label: "Emergency fund", unit: "$", max: m.top(Math.max(goal * 1.1, have + save * (time + 2))) },
                lines: [{ name: "Your fund", points: Array.from({ length: time + 3 }, (_, i) => [i, have + save * i]) }],
                marks: [{ y: goal, name: "Goal" }]
              };
            },
            reads: ({ needs, months, have, save }) => [["Goal", usd(needs * months)], ["Still missing", usd(Math.max(0, needs * months - have))], ["Time", m.span(Math.ceil(Math.max(0, needs * months - have) / save))]],
            say: ({ needs, have }) => `What you have today covers **${(have / needs).toFixed(1)} months**.`
          },
          notes: [
            "Lowering your needs helps twice: the goal gets smaller, and you can save more.",
            "A tax refund or bonus can cut months off the time.",
            "The starter fund comes first. Don't let the big number stop you."
          ]
        },
        practice: {
          text: "Emergency or not? Decide with the three questions.",
          steps: [
            { task: "Your refrigerator stops working in July.", answer: "**Yes.** Unexpected, necessary, urgent. A simple or used one is enough." },
            { task: "The new phone is 30% off, only today.", answer: "**No.** It isn't necessary, and a sale isn't an emergency." },
            { task: "Your yearly car registration is due.", answer: "**No.** It comes every year, so it belongs in a sinking fund. If you forgot it this time, use the fund, and plan it from now on." },
            { task: "Your grandmother is very ill and lives 900 miles away.", answer: "**Yes.** For most people, that's exactly the moment the fund is for." },
            { task: "Maya has $1,200 saved, needs $2,190 a month, and owes $2,600 at 24%. Should she first save three full months?", answer: "No. She already has a starter fund. At 24%, the card costs her about $52 every month, so she pays that off first, then builds the full fund." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "Priya needs **$2,190** a month and has no expensive debt. She has **$1,200** saved and wants three months of needs.",
            "**Plan 1:** she saves $400 a month. **Plan 2:** she adds her tax refund of $650 right away and then saves $500 a month. Round months up, because half a month isn't enough."
          ],
          fields: [
            { label: "Her goal", unit: "dollars", answer: 6570, help: "Three months of needs." },
            { label: "Still missing", unit: "dollars", answer: 5370, help: "Goal − what she has." },
            { label: "Plan 1: months", unit: "months", answer: 14, help: "Still missing ÷ $400, rounded up." },
            { label: "Plan 2: months", unit: "months", answer: 10, help: "First take the refund away from what's missing." }
          ],
          hints: [
            "2,190 × 3 = 6,570.",
            "5,370 ÷ 400 = 13.4. After 13 months she isn't there yet.",
            "For plan 2, 5,370 − 650 = 4,720 is missing."
          ],
          solution: "1. $2,190 × 3 = **$6,570**\n2. $6,570 − $1,200 = **$5,370**\n3. 5,370 ÷ 400 = 13.4, rounded up **14 months**\n4. $5,370 − $650 = $4,720, and 4,720 ÷ 500 = 9.4, rounded up **10 months**"
        },
        quiz: [
          {
            ask: "How big should a full emergency fund be?",
            options: [
              { text: "$1,000 for everybody", why: "That's a good start, but it doesn't carry you through a job loss." },
              { text: "Three to six months of what you need", right: true, why: "The less certain your income and the more people depend on you, the more." },
              { text: "Three to six months of your salary", why: "In a crisis you cut spending. What counts is what you need, and that's less." }
            ]
          },
          {
            ask: "You have $1,500 saved and $4,000 on a card at 26%. What's next?",
            options: [
              { text: "Keep the starter fund and attack the card", right: true, why: "No savings account pays 26%. The starter fund keeps the next emergency off the card." },
              { text: "Use all $1,500 for the card", why: "Good for the interest, but with $0 the next flat tire goes on the card again." },
              { text: "Build six months of savings first", why: "Meanwhile the card costs you about $87 every month." }
            ]
          },
          {
            ask: "Why shouldn't the fund be in stocks?",
            options: [
              { text: "Stocks are only for rich people", why: "Anyone can invest small amounts. That isn't the reason." },
              { text: "It's not allowed", why: "It's allowed. It's just a bad idea." },
              { text: "It could be worth much less exactly when you need it", right: true, why: "Recessions bring job losses and falling prices at the same time." }
            ]
          }
        ],
        project: {
          title: "Start your safety net",
          brief: ["Work out your own numbers and start the fund this week, even with $10."],
          steps: [
            "Take your budget and add up only what you'd need if your income stopped tomorrow.",
            "Decide how many months fit your life, and write down why.",
            "Calculate the goal, what's missing, and the time.",
            "Open a separate savings account, and give it a name such as *Do not touch*.",
            "Set up an automatic transfer for the day after payday.",
            "Write your own rule for what counts as an emergency, in one sentence.",
            "Sell three things you don't use, and put the money in the fund."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 3.4
      {
        id: "saving-goals",
        title: "Save for several things at once",
        goal: "Split your savings between goals, automate them, and keep up with inflation.",
        minutes: 30,
        words: ["saving", "goals", "inflation", "real return", "automate", "sinking fund", "buckets", "prices"],
        explain: [
          "By now you have several goals: a safety net, a trip, a car, gifts in December. If all the money sits in one pile, you never know if you can afford something. The answer is **buckets**: one amount per goal. Many banks let you make them inside one savings account, and a spreadsheet works too.",
          "For each bucket: `monthly amount = (goal − already saved) ÷ months left`",
          "If the sum is more than you can save, choose. Move a date, make a goal smaller, or drop one. Doing three goals properly feels better than failing at six.",
          "### Let it run by itself",
          "Willpower gets tired. A standing transfer doesn't. Set it for the day after payday, so the money is gone before you can plan with it. Whenever a goal is reached or a debt is paid off, send the same amount to the next goal on the same day.",
          "### Inflation, the quiet thief",
          "Prices rise over time. At 3% **inflation**, something that costs $100 today costs $103 next year. Your account shows the same number, but it buys less.",
          chart({
            title: "What $100 in cash can still buy",
            x: { label: "Years", max: 30 }, y: { label: "Buying power", unit: "$", max: 100 },
            lines: [{ name: "Inflation 2%", of: (year) => 100 / 1.02 ** year }, { name: "Inflation 3%", of: (year) => 100 / 1.03 ** year }, { name: "Inflation 5%", of: (year) => 100 / 1.05 ** year }]
          }),
          "What counts is the **real return**: about your interest rate minus inflation. Savings at 4% with 3% inflation really grow by about 1%. Savings at 0.4% really *shrink* by about 2.6% a year.",
          "This leads to a simple rule. Money for the next few years stays in savings, because safety matters more. Money for more than five years has to earn more than inflation, so it needs to be invested. That comes in level 6.",
          "For goals far away, plan with the price of the future. If a car costs $20,000 today, plan $20,600 for next year at 3% inflation."
        ],
        why: "Separate buckets take away guilt. You can spend the trip money on the trip, because you can see that the emergency fund is still whole.",
        demo: {
          before: {
            title: "One pile",
            text: [
              "> Savings: $4,300",
              "Can Zoe book the trip for $900? It looks like it. In December, she notices that the money was also meant for car insurance and gifts."
            ]
          },
          after: {
            title: "Buckets",
            text: [
              "| Bucket | Saved | Goal | Per month |\n|---|---|---|---|\n| Emergency fund | $3,000 | $6,000 | $150 |\n| Car insurance | $450 | $600 | $75 |\n| Trip | $600 | $900 | $100 |\n| Gifts | $250 | $400 | $50 |",
              "The same **$4,300**. But now she sees at once: the trip is still $300 short, so she'll book in three months."
            ]
          },
          notes: [
            "The buckets are all in one insured savings account. Only the labels are different.",
            "$375 a month leaves automatically, one day after payday.",
            "When the car insurance bucket is full, its $75 waits for the next bill or helps the trip."
          ]
        },
        practice: {
          text: "Plan and calculate.",
          steps: [
            { task: "A course costs $750. You have $150 and 8 months. How much per month?", answer: "`(750 − 150) ÷ 8 = 75`, so **$75**." },
            { task: "You can save $300 a month, but your buckets need $390. Name two honest ways out.", answer: "Give one goal more time, or make one smaller. You could also earn $90 more. What doesn't work: starting all of them and hoping." },
            { task: "Something costs $50 today. What does it cost in a year at 4% inflation?", answer: "`50 × 1.04 = 52`, so **$52**." },
            { task: "Your savings pay 1.5%, and inflation is 3%. What's your real return?", answer: "About `1.5 − 3 = −1.5`, so **−1.5%** a year. The number grows, the value shrinks." },
            { task: "You just paid off a loan with $180 a month. What do you do with the $180?", answer: "Change the transfer on the same day, so it flows into the next bucket. You're already used to living without it." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "Marco has three goals: **$4,800** for a used car in 24 months, **$1,200** for a trip in 6 months, and **$720** for gifts and yearly fees in 12 months. He starts at zero.",
            "His savings pay 4%, and inflation is 3%. Another goal, a solar roof for his parents, costs $20,000 today."
          ],
          fields: [
            { label: "Car, per month", unit: "dollars", answer: 200, help: "$4,800 ÷ 24." },
            { label: "All three goals, per month", unit: "dollars", answer: 460, help: "Calculate each one, then add." },
            { label: "Price of the roof in one year", unit: "dollars", answer: 20600, help: "3% more than today." },
            { label: "Real return on his savings, about", unit: "percent", answer: 1, margin: 0.03, help: "Interest rate − inflation." }
          ],
          hints: [
            "The trip needs 1,200 ÷ 6 = 200 dollars a month.",
            "The gifts need 720 ÷ 12 = 60 dollars a month.",
            "3% of 20,000 is 600."
          ],
          solution: "1. $4,800 ÷ 24 = **$200**\n2. Trip $1,200 ÷ 6 = $200, gifts $720 ÷ 12 = $60. Together: $200 + $200 + $60 = **$460**\n3. $20,000 × 1.03 = **$20,600**\n4. 4 − 3 = **1%**, about\n\nAfter six months the trip is paid, and $200 a month is free for the next goal."
        },
        quiz: [
          {
            ask: "Your savings pay 2%, and prices rise by 3% a year. What happens?",
            options: [
              { text: "You get richer by 2%", why: "The number grows by 2%, but you can buy less with it." },
              { text: "You lose about 1% of buying power a year", right: true, why: "2% − 3% = −1%. For short goals that's fine. For 20 years it isn't." },
              { text: "Nothing, the money is insured", why: "Insurance protects you if the bank fails, not from rising prices." }
            ]
          },
          {
            ask: "When is the best day for an automatic transfer to savings?",
            options: [
              { text: "The last day of the month, with what's left", why: "Usually nothing is left. That's why it's called *pay yourself first*." },
              { text: "Whenever you think of it", why: "Then it depends on your mood and memory." },
              { text: "The day after payday", right: true, why: "The money is gone before you make plans with it, and you live on the rest." }
            ]
          },
          {
            ask: "Your goals need $500 a month, and you can save $350. What's the best plan?",
            options: [
              { text: "Choose which goals get less money or more time", right: true, why: "You decide the order. If you don't, chance will." },
              { text: "Put $350 in one pile and see", why: "Then you find out in December which goal lost." },
              { text: "Pay the missing $150 by credit card", why: "That's saving at 4% with money borrowed at 22%." }
            ]
          }
        ],
        project: {
          title: "Your complete savings system",
          brief: ["Bring this level together: the right accounts, a safety net and buckets that fill up by themselves. You need the result again for your final plan."],
          steps: [
            "List all goals for the next five years with an amount, a date and what you've already saved.",
            "Add the emergency fund as the first bucket.",
            "Calculate the monthly amount for each, and add them up.",
            "Compare the sum with your budget. Change dates, amounts or order until it fits.",
            "Create the buckets at your bank or in a spreadsheet.",
            "Set up the automatic transfer for the day after payday.",
            "Decide in writing where the money goes when the first bucket is full.",
            "Check after 30 days: did every transfer run, and did you leave the money alone?"
          ]
        }
      }
    ]
  });
})();
