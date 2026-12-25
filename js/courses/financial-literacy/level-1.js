// level-1.js = Financial Literacy, level 1: Know where you stand.
// money-facts.js holds the numbers that change every year and the formulas (MB.money).
(() => {
  const { money: m } = MB;
  const usd = m.dollars;

  MB.addLevel("financial-literacy", {
    title: "Know where you stand",
    text: "What you own, what you owe, where your money goes, and a budget that survives real life. Everything else in this course is built on these numbers.",
    skills: ["Setting money goals with an amount and a date", "Calculating net worth", "Tracking cash flow", "Building and running a budget"],
    project: "budget",
    lessons: [
      // ------------------------------------------------------------ LESSON 1.1
      {
        id: "money-purpose",
        title: "What is your money for?",
        goal: "Turn a wish into a goal with an amount, a date and a monthly step.",
        minutes: 30,
        words: ["goal", "goals", "needs", "wants", "money", "opportunity cost", "priorities", "values", "maya", "start"],
        explain: [
          "Money is a tool. It buys three things: what you need today, safety for bad days, and choices for later. People who are good with money don't always spend the least. They decide what their money should do *before* it's gone.",
          "Every dollar can go to only one place. What you give up is called the **opportunity cost**. A $60 game doesn't only cost $60. It also costs whatever else that $60 could have done for you.",
          "It helps to turn prices into time. If you keep $15 for every hour you work, a pair of shoes for $120 costs you **8 hours**. Sometimes that's a good trade. Sometimes you put them back.",
          "A wish becomes a goal when it has three parts:",
          "- **What** exactly do you want?\n- **How much** does it cost?\n- **By when** do you want it?",
          "Then the monthly step is simple: `amount ÷ months`. *I want to travel* is a wish. *$900 for a trip in 9 months, so $100 a month* is a plan.",
          "The date also tells you where the money should wait:",
          "| When you need it | Where it belongs | Why |\n|---|---|---|\n| Within a year | Checking or savings account | It has to be there, safe and complete |\n| In 1 to 5 years | Savings account or CD | Safe, and it earns some interest |\n| In more than 5 years | Can be invested | Enough time to sit out bad years |",
          "### Meet Maya",
          "Real numbers are the best teacher, so use your own whenever you can. If you don't earn money yet, or don't want to use your own numbers, work with Maya. She comes back in every level.",
          "Maya is 24 and works in an office. She earns $44,400 a year, which is $3,700 a month, and about **$3,000** of that arrives in her account.",
          "| Maya spends every month | |\n|---|---|\n| Rent and utilities, shared apartment | $1,100 |\n| Groceries | $340 |\n| Car loan | $240 |\n| Car insurance | $130 |\n| Gas | $110 |\n| Phone | $45 |\n| Credit card, minimum payment | $75 |\n| Student loan | $150 |\n| Eating out | $260 |\n| Subscriptions | $62 |\n| Shopping | $150 |\n| Everything else | $188 |",
          "| What Maya owns | | What Maya owes | |\n|---|---|---|---|\n| Checking account | $900 | Credit card at 24% | $2,600 |\n| Savings account | $1,200 | Car loan at 8% | $7,400 |\n| Car, if she sold it today | $9,000 | Student loan at 5.5% | $14,000 |",
          "This course uses the rules of the United States. If you live somewhere else, the thinking is the same, but look up the taxes, accounts and laws of your own country."
        ],
        why: "Without a goal, saving feels like losing. With a goal, every dollar you don't spend is a step toward something you chose yourself.",
        safety: "Never type account numbers, card numbers, passwords or your Social Security number into this site, not even in a project. Rounded amounts are all you need. This course teaches general rules. It isn't personal financial, tax or legal advice.",
        demo: {
          before: {
            title: "Wishes",
            text: [
              "> I want to save more. I'd like to have a better car someday. And I should probably do something about my credit card.",
              "Nothing here can be started on Monday. In a year, the same three sentences will still be true."
            ]
          },
          after: {
            title: "Goals",
            text: [
              "> 1. **$2,600** credit card debt gone in **13 months**: $200 a month\n> 2. **$1,000** more in savings in **10 months**: $100 a month\n> 3. **$6,000** for a better car in **4 years**: $125 a month",
              "Now there's a total: $425 a month. Maya has about $150 left. So she has to choose an order, earn more or spend less. That's an honest picture."
            ]
          },
          notes: [
            "The goals didn't make it easier. They made it clear, and only then can you decide.",
            "When the total is too high, change the date or the order. Don't pretend.",
            "One or two goals at a time work better than five."
          ]
        },
        practice: {
          text: "Practice with these before you write your own.",
          steps: [
            { task: "You want a laptop for $840 in 7 months. What's the monthly step?", answer: "`840 ÷ 7 = 120`, so **$120 a month**." },
            { task: "You can only put away $70 a month. How long does the same laptop take?", answer: "`840 ÷ 70 = 12`, so **12 months**. You move the date and keep the goal." },
            { task: "You keep $14 per hour of work. How many hours does a $98 concert ticket cost?", answer: "`98 ÷ 14 = 7`, so **7 hours**." },
            { task: "Is a phone a need or a want?", answer: "Both. A working phone with a cheap plan is a need for most people. The newest model is a want. Many things have a *need part* and a *want part*, and the want part is where you have a choice." },
            { task: "You'll need $4,000 for school in 8 months. Should you invest it?", answer: "No. Eight months are too short. Investments can lose value at any time, and you couldn't wait until they recover. It belongs in a savings account." }
          ]
        },
        exercise: {
          kind: "written",
          task: [
            "Write three goals: one for the next 12 months, one for 1 to 5 years, and one for later. Give each an amount, a date and a monthly step.",
            "Then add up the monthly steps, compare the total with what you can really put away, and say which goal comes first and why. You may use Maya's numbers."
          ],
          minWords: 80,
          checklist: [
            "Every goal has an amount in dollars",
            "Every goal has a date",
            "I calculated a monthly step for each goal",
            "I added the steps and compared them with what's possible",
            "I chose which goal comes first and gave a reason"
          ],
          hints: [
            "Don't know the price? Look it up now. A rough real number is better than a perfect guess.",
            "If the total is too high, you have three levers: a later date, a smaller amount, or a different order."
          ],
          sample: [
            "1. Within a year: $600 for new tires and brakes by August. That's 8 months, so $75 a month.\n2. In 3 years: $5,400 for a training course. 36 months, so $150 a month.\n3. Later: money for old age. I don't know the amount yet, so I start with $50 a month.",
            "Together that's $275 a month. At the moment I have about $180 left at the end of the month. The tires come first, because without the car I can't get to work. I start the training course with $105 a month and raise it to $150 when the tires are paid. The $50 for later has to wait 8 months, and I put the date in my calendar so I don't forget it."
          ]
        },
        quiz: [
          {
            ask: "Which of these is a goal and not only a wish?",
            options: [
              { text: "I want to stop wasting money", why: "What would you do on Monday? There's no amount and no date." },
              { text: "I'll save $1,200 for a certificate by December, $100 a month", right: true, why: "What, how much, by when, and the monthly step. You can start today and see if you're on track." },
              { text: "I'd like to be rich", why: "Rich means something different to everybody. How much, and for what?" }
            ]
          },
          {
            ask: "What is the opportunity cost of spending $300 on a weekend trip?",
            options: [
              { text: "The best other thing you could have done with the $300", right: true, why: "For Maya, it could be more than a month of extra payments on her credit card." },
              { text: "The $300", why: "That's the price. The opportunity cost is what you give up for it." },
              { text: "Nothing, if you enjoy the trip", why: "The trip may be worth it. You still gave up something else." }
            ]
          },
          {
            ask: "You need the money in 10 months. Where does it belong?",
            options: [
              { text: "In stocks, because they grow faster", why: "Over long times, yes. But in 10 months they could easily be 20% lower." },
              { text: "Under the mattress", why: "It earns nothing there, and it can be stolen or burn." },
              { text: "In a savings account", right: true, why: "It's safe, it earns some interest, and it's there on the day you need it." }
            ]
          }
        ],
        project: {
          title: "My money map",
          brief: ["Make one page that shows what your money is for. You'll look at it whenever a decision is hard, and you'll need it again for your final plan."],
          steps: [
            "Write down three things that matter to you more than most things money can buy.",
            "Write down everything you'd like money to do in the next ten years. Don't judge yet.",
            "Choose five, and look up what each one really costs.",
            "Give each a date and calculate the monthly step.",
            "Put them in order. Mark the first two.",
            "Hang the page somewhere you see it every day."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 1.2
      {
        id: "net-worth",
        title: "Net worth: one honest number",
        goal: "Work out what would be left if you sold everything and paid every debt.",
        minutes: 30,
        words: ["net worth", "assets", "liabilities", "debt", "own", "owe", "wealth", "rich", "balance sheet"],
        explain: [
          "**Net worth** is everything you own minus everything you owe. It's the same number a company shows in its balance sheet, and it's the best single measure of how you're doing.",
          "- **Assets** are what you own: money in accounts, retirement savings, investments, a car, a home.\n- **Liabilities** are what you owe: credit cards, loans, money you borrowed from your aunt.",
          "`net worth = assets − liabilities`",
          "Three rules keep the number honest:",
          "1. Use the price you'd get if you **sold it today**, not what you paid. Look up your car on two price websites.\n2. Leave out small things. Clothes and furniture bring very little when you sell them.\n3. For debt, use the **full balance you still owe**, not the monthly payment.",
          "Maya owns $900 + $1,200 + $9,000 = **$11,100**. She owes $2,600 + $7,400 + $14,000 = **$24,000**. Her net worth is $11,100 − $24,000 = **−$12,900**.",
          "A minus is common when you're young, above all after school. It doesn't say you failed. What counts is the **direction**: is the number higher than three months ago?",
          "There are only four ways to move it up: save more, pay down debt, let investments grow, and avoid buying things that lose value fast. A new car on credit does the opposite of all four."
        ],
        why: "Income tells you how fast water flows into the tub. Net worth tells you how full the tub is. People with high salaries can have an empty tub.",
        demo: {
          text: "Two people live in the same street. Who is better off?",
          before: {
            title: "Looks rich",
            text: [
              "Chris earns $120,000 and drives a new car.",
              "| Owns | | Owes | |\n|---|---|---|---|\n| Car | $48,000 | Car loan | $57,000 |\n| Accounts | $3,000 | Credit cards | $21,000 |\n| Retirement | $12,000 | Student loan | $30,000 |",
              "$63,000 − $108,000 = **−$45,000**"
            ]
          },
          after: {
            title: "Is better off",
            text: [
              "Rosa earns $52,000 and drives a nine-year-old car.",
              "| Owns | | Owes | |\n|---|---|---|---|\n| Car | $6,000 | Car loan | $0 |\n| Accounts | $14,000 | Credit cards | $0 |\n| Retirement | $41,000 | Student loan | $4,000 |",
              "$61,000 − $4,000 = **$57,000**"
            ]
          },
          notes: [
            "You can see a car from the street. You can't see the loan.",
            "Chris owes more on the car than it's worth. That's called being *upside down*, and level 7 shows how to avoid it.",
            "If both lost their jobs tomorrow, Rosa would have months to find a new one. Chris would have days."
          ]
        },
        practice: {
          text: "Sort and calculate.",
          steps: [
            { task: "Asset or liability: a savings account, a credit card balance, a paid-off motorcycle, a student loan, a retirement account?", answer: "Assets: savings account, motorcycle, retirement account. Liabilities: credit card balance, student loan." },
            { task: "Your car is worth $12,000, and you still owe $9,500 on it. How much does it add to your net worth?", answer: "`12,000 − 9,500 = 2,500`. The car is an asset and the loan is a liability. Together they add **$2,500**." },
            { task: "You take $1,000 from savings and pay down your credit card. How does your net worth change?", answer: "It doesn't. You own $1,000 less and owe $1,000 less. But from now on you pay less interest, so it will grow faster." },
            { task: "You buy a $900 TV with your card. How does your net worth change today?", answer: "It falls. You owe $900 more, and a used TV would bring maybe $500. That's about $400 gone on the first day." },
            { task: "Maya's net worth is −$12,900. She pays off $300 of debt every month and saves $100. Where is it after a year, if nothing else changes?", answer: "`12 × $400 = $4,800`, so −$12,900 + $4,800 = **−$8,100**. In reality, her car also loses value, so it's a bit less." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "Jordan has $1,400 in checking, $5,600 in savings, $8,000 in a retirement account and a car worth $11,000. Jordan owes $1,800 on a credit card, $9,200 on the car and $12,500 in student loans.",
            "During the next year, Jordan pays off $3,500 of debt and adds $2,000 to savings. The car loses $1,500 in value. Nothing else changes."
          ],
          fields: [
            { label: "Assets today", unit: "dollars", answer: 26000, help: "Add everything Jordan owns, also the car at today's value." },
            { label: "Liabilities today", unit: "dollars", answer: 23500, help: "Add the three debts." },
            { label: "Net worth today", unit: "dollars", answer: 2500, help: "Assets − liabilities." },
            { label: "Change during the year", unit: "dollars", answer: 4000, help: "Paying off debt and saving both push it up. The car pulls it down." },
            { label: "Net worth after a year", unit: "dollars", answer: 6500, help: "Net worth today + the change." }
          ],
          hints: [
            "Make two columns: owns and owes.",
            "Paying off $3,500 of debt makes the net worth $3,500 higher, just like saving $3,500.",
            "For the change, calculate 3,500 + 2,000 − 1,500."
          ],
          solution: "1. $1,400 + $5,600 + $8,000 + $11,000 = **$26,000**\n2. $1,800 + $9,200 + $12,500 = **$23,500**\n3. $26,000 − $23,500 = **$2,500**\n4. $3,500 + $2,000 − $1,500 = **$4,000**\n5. $2,500 + $4,000 = **$6,500**"
        },
        quiz: [
          {
            ask: "Which number belongs in your net worth for a car you bought for $20,000 two years ago?",
            options: [
              { text: "$20,000, because that's what you paid", why: "The money is gone. What counts is what the car would bring today." },
              { text: "The monthly payment", why: "That belongs in your cash flow. The full loan balance goes under liabilities." },
              { text: "What you'd get if you sold it today", right: true, why: "And if there's still a loan, the balance goes on the other side." }
            ]
          },
          {
            ask: "Someone earns $150,000 a year. What do you know about their net worth?",
            options: [
              { text: "It must be high", why: "Only if they keep some of it. Many people with high salaries owe more than they own." },
              { text: "Nothing yet", right: true, why: "Income is what comes in. Net worth is what stayed, minus the debts." },
              { text: "It's $150,000", why: "That's the income of one year." }
            ]
          },
          {
            ask: "Your net worth is −$8,000 and was −$11,000 a year ago. What does that say?",
            options: [
              { text: "You moved $3,000 in the right direction", right: true, why: "The direction matters more than the sign. Keep going and it turns positive." },
              { text: "You're bad with money", why: "You improved it by $3,000 in a year. That's the opposite." },
              { text: "You lost $3,000", why: "−$8,000 is higher than −$11,000. You gained $3,000." }
            ]
          }
        ],
        project: {
          title: "My balance sheet",
          brief: ["Make your own balance sheet, on paper or in a spreadsheet. You'll update it every three months for the rest of your life, and it takes ten minutes."],
          steps: [
            "List everything you own that you could sell for more than $200, and every account.",
            "Look up today's value. For a car, use two websites and take the lower price.",
            "List every debt with its full balance and its interest rate.",
            "Subtract, and write the result with today's date.",
            "Put a reminder in your calendar for three months from now.",
            "Write one sentence: which of the four ways could move your number the most this year?"
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 1.3
      {
        id: "cash-flow",
        title: "Where does it all go?",
        goal: "Track what comes in and goes out, including the costs that surprise people.",
        minutes: 35,
        words: ["cash flow", "spending", "tracking", "expenses", "income", "fixed", "variable", "irregular", "savings rate", "subscriptions"],
        explain: [
          "**Cash flow** is what comes in minus what goes out in a month. If it's positive, you have something to build with. If it's negative, you're paying with savings or debt, even if you don't notice it yet.",
          "Spending comes in three kinds, and the third one ruins most budgets:",
          "| Kind | Examples | How to handle it |\n|---|---|---|\n| **Fixed** | Rent, loan payments, insurance, phone | The same every month. Hard to change quickly, but a change helps every month |\n| **Variable** | Groceries, gas, eating out, fun | You decide every week |\n| **Irregular** | Car repairs, gifts, yearly fees, new glasses | Add up a year and divide by 12 |",
          "Irregular costs aren't surprises. You don't know *when* the car breaks, but you know that it will. Someone who spends $1,200 a year on repairs, gifts and yearly fees really spends **$100 every month**, and it only looks like less.",
          "To find out where your money goes, look at what you *did*, not at what you think you do. Take the last two or three months from your bank and card statements and put every line into about eight groups. Most people find at least one group that's twice as high as they guessed.",
          "Cash is the hole in the statement. If you take out $200, write down what became of it.",
          "One number sums it all up, the **savings rate**: the part of your take-home pay you don't spend.",
          "`savings rate = money left ÷ take-home pay × 100`",
          "Extra payments on debt count as saving too, because they also move your net worth up."
        ],
        why: "You can't steer something you can't see. Two hours with your statements will teach you more about your money than any book.",
        demo: {
          text: "This is what a small daily habit does over time. Move the sliders. It isn't about never buying coffee. It's about knowing the price.",
          explorer: {
            sliders: [
              m.cash("cost", "Price each time", 1, 30, 1, 6),
              m.count("times", "Times a week", 1, 14, 1, 5)
            ],
            chart: ({ cost, times }) => {
              const year = cost * times * 52;
              return {
                x: { label: "Years", max: 10 }, y: { label: "Spent so far", unit: "$", max: m.top(year * 10) },
                lines: [{ name: "This habit", points: [[0, 0], [10, year * 10]] }]
              };
            },
            reads: ({ cost, times }) => [["In a month", usd(cost * times * 52 / 12)], ["In a year", usd(cost * times * 52)], ["In 10 years", usd(cost * times * 520)]],
            say: ({ cost, times }) => `\`${usd(cost)} × ${times} × 52 weeks = ${usd(cost * times * 52)}\` a year. Is it worth that much to you? If yes, enjoy it. If not, you just found money.`
          },
          notes: [
            "Small amounts grow through repetition. That's true for spending, and later for saving.",
            "Look at the yearly number for every subscription you have.",
            "The big wins are usually somewhere else: housing, cars and food make up most of what people spend."
          ]
        },
        practice: {
          text: "Work with Maya's list from the [first lesson](#/lesson/financial-literacy/money-purpose).",
          steps: [
            { task: "Add up everything Maya spends in a month.", answer: "$1,100 + $340 + $240 + $130 + $110 + $45 + $75 + $150 + $260 + $62 + $150 + $188 = **$2,850**." },
            { task: "What is her monthly cash flow?", answer: "$3,000 − $2,850 = **$150**. It's positive, but thin." },
            { task: "Last year Maya also paid $420 for car repairs, $300 for gifts and $180 for a dentist. None of that is in her list. What does it do to her cash flow?", answer: "$420 + $300 + $180 = $900 a year, and $900 ÷ 12 = **$75 a month**. Her real cash flow is only $75. Now you know why her card balance never goes down." },
            { task: "What's her savings rate with the $75?", answer: "`75 ÷ 3,000 × 100 = 2.5`, so **2.5%**." },
            { task: "Which three lines would you look at first?", answer: "The big ones you can change: eating out ($260), everything else ($188) and shopping ($150). *Everything else* is suspicious, because nobody knows what it is." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "Sam takes home $2,600 a month. Fixed costs are $1,420. Groceries, gas, eating out and fun add up to $860.",
            "Sam also pays $600 for car insurance every **six months**, about $240 for gifts and $480 for car repairs a **year**."
          ],
          fields: [
            { label: "Irregular costs per month", unit: "dollars", answer: 160, help: "Turn each one into a monthly amount: $600 ÷ 6, $240 ÷ 12 and $480 ÷ 12." },
            { label: "All spending per month", unit: "dollars", answer: 2440, help: "Fixed + variable + irregular." },
            { label: "Money left per month", unit: "dollars", answer: 160, help: "Take-home pay − all spending." },
            { label: "Savings rate, one decimal", unit: "percent", answer: 6.2, margin: 0.1, help: "Money left ÷ take-home pay × 100." }
          ],
          hints: [
            "The insurance comes twice a year, so divide $600 by 6 months and not by 12.",
            "$100 + $20 + $40 gives the irregular costs per month.",
            "For the rate, divide 160 by 2,600 and multiply by 100."
          ],
          solution: "1. $600 ÷ 6 = $100, $240 ÷ 12 = $20 and $480 ÷ 12 = $40. Together: $100 + $20 + $40 = **$160**\n2. $1,420 + $860 + $160 = **$2,440**\n3. $2,600 − $2,440 = **$160**\n4. 160 ÷ 2,600 × 100 = **6.2%**"
        },
        quiz: [
          {
            ask: "Your car insurance costs $720 twice a year. How do you treat it?",
            options: [
              { text: "As $120 every month", right: true, why: "$720 ÷ 6 = $120. Put it aside every month and the bill is already paid when it comes." },
              { text: "As a surprise in March and September", why: "You know the date and the amount. That's the opposite of a surprise." },
              { text: "It doesn't belong in a monthly plan", why: "Then two months a year will go wrong, and many people use a credit card to fill the gap." }
            ]
          },
          {
            ask: "What's the best way to find out what you spend on food?",
            options: [
              { text: "Think about it carefully", why: "Almost everybody guesses too low, because we forget small amounts." },
              { text: "Look at last week", why: "One week can be unusual. Two or three months show the pattern." },
              { text: "Add it up from two or three months of statements", right: true, why: "The statement doesn't forget anything and doesn't flatter you." }
            ]
          },
          {
            ask: "Two people each have $400 left every month. Ana takes home $2,500, Ben $6,000. What does the savings rate show?",
            options: [
              { text: "Both are equally good", why: "The amount is the same, but Ana keeps 16% and Ben less than 7%." },
              { text: "Ana keeps a bigger part of what she earns", right: true, why: "$400 ÷ $2,500 is 16%. If Ben kept 16%, he'd have $960 a month." },
              { text: "Ben saves more", why: "They save the same amount. As a part of his income, Ben saves less." }
            ]
          }
        ],
        project: {
          title: "Three months under the microscope",
          brief: ["Find out where your money really went. If you don't have statements yet, write down every expense for 30 days instead."],
          steps: [
            "Download the statements of every account and card for the last three months.",
            "Choose about eight groups, such as housing, food, transport, debt, fun, health, gifts and other.",
            "Before you start, write down what you *think* you spend in each group.",
            "Sort every line into a group. If *other* gets bigger than 5%, split it.",
            "Calculate the monthly average of each group and compare it with your guess.",
            "List every subscription with its yearly price. Cancel one you don't use.",
            "Write down your cash flow and your savings rate."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 1.4
      {
        id: "budget",
        title: "A budget that survives real life",
        goal: "Give every dollar a job before the month begins, and adjust without giving up.",
        minutes: 40,
        words: ["budget", "50/30/20", "zero-based", "sinking fund", "pay yourself first", "plan", "categories", "envelopes"],
        explain: [
          "A budget is a plan for money you haven't spent yet. Tracking looks back, a budget looks ahead. It isn't a punishment. It's permission: if the money for fun is in the plan, you can spend it without a bad feeling.",
          "There are three common ways to do it:",
          "| Method | How it works | Good for |\n|---|---|---|\n| **50/30/20** | 50% needs, 30% wants, 20% saving and extra debt payments | A quick check, and a start |\n| **Zero-based** | Every dollar gets a job until nothing is left over | Tight months, debts, clear control |\n| **Pay yourself first** | Saving goes out on payday, and you live on the rest | People who don't like lists |",
          "The percentages are a guide and not a law. In an expensive city, needs can eat 60% or more. Then the plan is to bring that down over time, or to raise income.",
          "**Sinking funds** solve the problem of irregular costs. You put aside a little each month for something you know will come, such as $75 for repairs, gifts and the dentist. When the bill arrives, the money is waiting.",
          "Four habits make a budget last:",
          "1. **Make it before the month starts.** Every month is different.\n2. **Give yourself some free money** that you don't have to explain, even if it's only $30.\n3. **Look at it once a week** for ten minutes.\n4. **When one group runs over, move money from another.** That's not cheating. A budget that never changes isn't used.",
          "The first month is always wrong, because you forget things. The second one is better. After three months it fits."
        ],
        why: "A budget is the smallest version of what every company does. The rest of this course adds taxes, debt, insurance and investing to it, but it all starts with this one page.",
        demo: {
          text: "The 50/30/20 split for any income. See what happens to savings when needs take a bigger part.",
          explorer: {
            sliders: [
              m.cash("pay", "Take-home pay per month", 1000, 8000, 100, 3000),
              m.percent("needs", "Needs", 30, 80, 1, 50),
              m.percent("wants", "Wants", 5, 50, 1, 30)
            ],
            chart: ({ pay, needs, wants }) => {
              const left = pay * Math.max(0, 100 - needs - wants) / 100;
              return {
                x: { label: "Months", max: 24 }, y: { label: "Saved so far", unit: "$", max: m.top(Math.max(left, pay * 0.2) * 24) },
                lines: [{ name: "Your split", points: [[0, 0], [24, left * 24]] }, { name: "Saving 20%", points: [[0, 0], [24, pay * 0.2 * 24]], color: "quiet" }]
              };
            },
            reads: ({ pay, needs, wants }) => [["Needs", usd(pay * needs / 100)], ["Wants", usd(pay * wants / 100)], ["Saving and extra debt payments", usd(pay * (100 - needs - wants) / 100)]],
            say: ({ needs, wants }) => (needs + wants > 100 ? "**That's more than 100%.** The gap ends up on a credit card." : needs + wants === 100 ? "Nothing is left. One broken tire, and this plan fails." : needs > 60 ? "Needs above 60% leave little room. The big levers are housing and the car." : `${100 - needs - wants}% builds your future.`)
          },
          notes: [
            "Set needs to 73%. That's Maya today.",
            "Bringing needs down by 10 points helps every month, without any willpower.",
            "A raise only helps if the needs don't grow with it."
          ]
        },
        practice: {
          text: "Build Maya's budget for next month. She takes home $3,000.",
          steps: [
            { task: "What would 50/30/20 look like for her?", answer: "Needs $1,500, wants $900, saving $600." },
            { task: "Her needs are rent, groceries, car loan, car insurance, gas, phone, card minimum and student loan. How much is that really?", answer: "$1,100 + $340 + $240 + $130 + $110 + $45 + $75 + $150 = **$2,190**, which is 73%. That's why the classic split doesn't fit her yet." },
            { task: "She needs $75 a month for repairs, gifts and the dentist. What does she have to do before she plans anything else?", answer: "Put it in as its own line, a **sinking fund**. Now $3,000 − $2,190 − $75 = $735 is left for wants and saving." },
            { task: "She wants to save $300. How much is left for wants?", answer: "$735 − $300 = **$435**. Until now she spent $660. So she has to cut $225, for example $100 less eating out, $75 less from *everything else* and $50 less shopping." },
            { task: "In the second week her phone screen breaks: $90. What now?", answer: "She moves $90 from other groups, for example from shopping. The plan changes, and the month still ends at zero. She also asks herself whether her sinking fund is big enough." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "Check Maya's old spending against 50/30/20. She takes home $3,000. Her needs add up to $2,190. Her wants are eating out $260, subscriptions $62, shopping $150 and everything else $188.",
            "Then she cuts eating out by $90, subscriptions by $30, shopping by $60 and everything else by $70."
          ],
          fields: [
            { label: "Needs, if they were 50%", unit: "dollars", answer: 1500, help: "Half of $3,000." },
            { label: "Her wants today", unit: "dollars", answer: 660, help: "Add the four lines." },
            { label: "Money left before the cuts", unit: "dollars", answer: 150, help: "$3,000 − needs − wants." },
            { label: "Money left after the cuts", unit: "dollars", answer: 400, help: "Add up the four cuts, then add them to what was left before." },
            { label: "Savings rate after the cuts, one decimal", unit: "percent", answer: 13.3, margin: 0.1, help: "Money left ÷ $3,000 × 100." }
          ],
          hints: [
            "Wants: 260 + 62 + 150 + 188.",
            "The cuts are 90 + 30 + 60 + 70 = 250.",
            "400 ÷ 3,000 × 100 gives the savings rate."
          ],
          solution: "1. $3,000 × 0.5 = **$1,500**\n2. $260 + $62 + $150 + $188 = **$660**\n3. $3,000 − $2,190 − $660 = **$150**\n4. $90 + $30 + $60 + $70 = $250, and $150 + $250 = **$400**\n5. 400 ÷ 3,000 × 100 = **13.3%**"
        },
        quiz: [
          {
            ask: "Your grocery budget is $300, and it's gone on the 24th. What's the best reaction?",
            options: [
              { text: "Give up the budget, because it doesn't work", why: "The first months are always wrong. That's how you find the right numbers." },
              { text: "Move money from another group and plan a better number for next month", right: true, why: "The plan bends and the total stays the same. That's exactly what a budget is for." },
              { text: "Pay the rest by credit card and forget about it", why: "Then the plan says one thing and reality another, and the debt grows quietly." }
            ]
          },
          {
            ask: "What is a sinking fund?",
            options: [
              { text: "Money you lost", why: "The name sounds like it, but it's the opposite." },
              { text: "Money for a job loss", why: "That's the emergency fund. You'll build it in level 3." },
              { text: "Money you put aside every month for a cost you know will come", right: true, why: "Repairs, gifts, yearly fees: they come for sure, only not every month." }
            ]
          },
          {
            ask: "Needs take 68% of someone's pay. Which change helps the most?",
            options: [
              { text: "Lower a big fixed cost, such as housing or the car", right: true, why: "One decision helps every month, and it doesn't take willpower." },
              { text: "Cancel one streaming service", why: "It helps a little. But $12 won't move 68% by much." },
              { text: "Change the rule to 70/20/10 and stop there", why: "That describes the problem. As a first step it's fine, but the goal is to bring the needs down." }
            ]
          },
          {
            ask: "Why plan a small amount of free money?",
            options: [
              { text: "Because saving isn't important", why: "It is. That's why the plan has to last longer than two weeks." },
              { text: "Because a plan without any freedom gets dropped", right: true, why: "It's like a diet. A plan you can keep beats a perfect plan you quit." },
              { text: "Because you have to spend it all", why: "You don't. What's left can go into savings." }
            ]
          }
        ],
        project: {
          title: "One month with a real budget",
          brief: [
            "Build a zero-based budget and live with it for a full month. This is the most important project of the course, because every later level uses these numbers.",
            "No income yet? Plan a month for Maya, then keep a budget for your pocket money or for one family expense, such as groceries."
          ],
          steps: [
            "Write down your take-home pay for the coming month. If it changes, use the lowest of the last six months.",
            "List all fixed costs, then food and transport.",
            "Add a sinking fund: all irregular costs of a year, divided by 12.",
            "Choose an amount for saving and extra debt payments *before* you plan any wants.",
            "Give the rest to wants, with a little free money, until income minus everything is exactly zero.",
            "Check it once a week. Move money between groups when you have to, and write down why.",
            "At the end of the month, compare plan and reality for every group.",
            "Write three sentences: what surprised you, what was too tight, and what you'll change next month."
          ]
        }
      }
    ]
  });
})();
