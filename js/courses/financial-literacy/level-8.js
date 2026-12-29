// level-8.js = Financial Literacy, level 8: Run your money like a professional.
(() => {
  const { money: m } = MB;
  const usd = m.dollars;

  MB.addLevel("financial-literacy", {
    title: "Run your money like a professional",
    text: "Companies have a system, a monthly report, a plan for bad times and good advisers. In this level, you build all four for yourself.",
    skills: ["Automating your finances", "Closing the month with key numbers", "Stress-testing a plan", "Planning the far future and choosing advisers"],
    project: "future-and-advisors",
    lessons: [
      // ------------------------------------------------------------ LESSON 8.1
      {
        id: "money-system",
        title: "A system that runs by itself",
        goal: "Set up accounts and transfers so that the right things happen without willpower.",
        minutes: 35,
        words: ["system", "automation", "autopay", "accounts", "payday", "irregular income", "freelance", "bills", "calendar", "checklist"],
        explain: [
          "Professionals don't rely on memory or motivation. They build a system once, and then the normal case runs by itself. You only step in when something is unusual.",
          "### The money map",
          "Every payday, the money flows the same way:",
          "1. **Pay arrives** in checking. Retirement was already taken out before.\n2. **One day later:** savings, investments and sinking funds leave automatically.\n3. **Bills** are paid automatically from the same account.\n4. **The rest** is your spending money. Move it to a *second* checking account or card once a week.",
          "The trick is the second account. What's on it may be spent, all of it. You don't have to count anything. When it's empty, you wait until Monday.",
          "### Maya's payday",
          "| $3,000 a month | |\n|---|---|\n| Fixed bills | $2,040 |\n| Savings | $300 |\n| Sinking funds | $120 |\n| Weekly spending money, 4.33 × $105 | $455 |\n| Buffer that stays in checking | $85 |",
          "A month has 4.33 weeks, not 4. `weekly amount × 52 ÷ 12` gives the right number. If you forget this, you're short four times a year.",
          "### Set it up safely",
          "- Move the due dates of your bills to a few days after payday. Most companies do it if you ask.\n- Keep a **buffer** in checking, about a week of expenses, so a late payday doesn't cause a fee.\n- Pay cards in full by autopay, but still look at every statement for two minutes.\n- Use autopay with care for bills that change a lot, such as the hospital.\n- Set alerts: low balance, large payment, every card purchase.",
          "### When your income changes every month",
          "Freelancers, servers and sellers need one more step. All income goes into an *income account*. From there, you pay yourself the same **salary** every month: the average of your weakest three months of the last year. In good months the account fills up, in weak ones you use it. And 25 to 30% for taxes goes out first.",
          "### The two lists",
          "- **Every week, 10 minutes:** look at all accounts, sort payments into the budget, check what's due.\n- **Every month, 45 minutes:** the monthly close. That's the next lesson."
        ],
        why: "You'll have tired, sad and busy months. A good system pays the bills and builds your future in those months too. That's the real difference between knowing and doing.",
        demo: {
          before: {
            title: "Run by memory",
            text: [
              "- Bills on seven different days, paid when a reminder comes\n- Savings: *whatever is left*, so about $40\n- One account for everything. It shows $1,310, but $1,100 is for the rent\n- Two late fees this year: $64",
              "It works in quiet months. In the month with the flu, nothing gets paid."
            ]
          },
          after: {
            title: "Run by a system",
            text: [
              "- Payday on the 1st, transfers on the 2nd, bills on the 3rd to 5th\n- $420 is saved before the first coffee\n- The spending account shows $105 on Monday, and that's the truth\n- No late fees",
              "Work per week: ten minutes. Work with the flu: none."
            ]
          },
          notes: [
            "It's the same income. Only the order changed: first the future, then the bills, then the rest.",
            "It took one Saturday to set up.",
            "A system also makes mistakes visible, because everything unusual sticks out."
          ]
        },
        practice: {
          text: "Build the flow.",
          steps: [
            { task: "You can spend $80 a week. How much is that per month?", answer: "`80 × 52 ÷ 12 = 346.67`, so about **$347**, not $320." },
            { task: "You're paid every two weeks. How many paychecks are there in a year, and what do you do with the two special ones?", answer: "**26**. Plan your months with two paychecks. Twice a year there's a third one, and it can go to savings or debt completely." },
            { task: "Your car insurance is due on the 28th, and payday is the 1st. What do you do?", answer: "Ask the insurer to move the date to the 4th. Until then, let the money wait in a sinking fund." },
            { task: "A designer earned $2,100, $4,800, $3,000, $2,400, $5,200 and $2,700 in six months. Which salary would you pay out, before tax?", answer: "The three weakest are $2,100, $2,400 and $2,700. The average is **$2,400**. The rest fills the income account, and tax goes out first." },
            { task: "Which payment shouldn't run fully automatically without a look?", answer: "Everything that changes: medical bills, utilities after a hot month, card statements. Autopay is fine if you check the amount before the date." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "Maya takes home **$3,000**. Fixed bills are **$2,040**. She wants **$300** for savings and **$120** for sinking funds, and gives herself **$105 a week** to spend."
          ],
          fields: [
            { label: "Weekly money, per month", unit: "dollars", answer: 455, help: "$105 × 52 ÷ 12." },
            { label: "What stays as a buffer per month", unit: "dollars", answer: 85, help: "Take-home pay − bills − savings − sinking funds − weekly money." },
            { label: "Savings and sinking funds, as a part of her pay", unit: "percent", answer: 14, help: "Both together ÷ $3,000 × 100." },
            { label: "What would be missing per year if she calculated with 4 weeks a month", unit: "dollars", answer: 420, help: "52 weeks − 48 weeks, times $105." }
          ],
          hints: [
            "105 × 52 = 5,460 dollars a year.",
            "300 + 120 = 420 dollars leave automatically.",
            "12 months with 4 weeks are only 48 weeks."
          ],
          solution: "1. $105 × 52 ÷ 12 = **$455**\n2. $3,000 − $2,040 − $300 − $120 − $455 = **$85**\n3. 420 ÷ 3,000 × 100 = **14%**\n4. 4 × $105 = **$420**"
        },
        quiz: [
          {
            ask: "In which order should money flow on payday?",
            options: [
              { text: "Fun, bills, and what's left goes to savings", why: "Then usually nothing is left." },
              { text: "Savings, bills, then spending money", right: true, why: "The future is paid first, and the rest may be spent without guilt." },
              { text: "Bills, spending, and at the end of the year savings", why: "A year is long, and the money would be gone." }
            ]
          },
          {
            ask: "Why have a separate account for spending?",
            options: [
              { text: "The balance tells the truth: that's what you may spend", right: true, why: "In one big account, rent and pizza look the same." },
              { text: "It earns more interest", why: "Hardly. It's about clarity." },
              { text: "The bank requires it", why: "No. But many banks let you open it for free." }
            ]
          },
          {
            ask: "Your income changes a lot. What helps the most?",
            options: [
              { text: "Spend more in good months, because you earned it", why: "Then the weak months go on the credit card." },
              { text: "Plan with your best month", why: "Then you're short in most of the others." },
              { text: "Collect everything in one account and pay yourself the same salary", right: true, why: "The good months carry the weak ones, and your budget finally stays the same." }
            ]
          }
        ],
        project: {
          title: "Set up your system",
          brief: ["Take one afternoon and build your own money map, then let it run for a month."],
          steps: [
            "Draw your accounts as boxes and every transfer as an arrow with amount and date.",
            "List all bills with their due dates and move them to the days after payday.",
            "Set up the automatic transfers: savings, sinking funds, investments, debt.",
            "Open or choose the account for spending money, and calculate your weekly amount with 52 ÷ 12.",
            "Set up autopay and the alerts.",
            "Put the 10 minutes a week into your calendar as a repeating date.",
            "After a month, note what went wrong and fix the system, not yourself."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 8.2
      {
        id: "monthly-close",
        title: "The monthly close",
        goal: "Finish every month with a one-page report and five key numbers.",
        minutes: 35,
        words: ["monthly close", "review", "report", "savings rate", "debt-to-income", "key numbers", "kpi", "variance", "dashboard"],
        explain: [
          "Every company closes its books at the end of the month. It checks that all numbers are right, compares them with the plan and decides what to change. You can do the same in 45 minutes.",
          "### Five steps",
          "1. **Check:** does the balance in your list match the bank? Do you know every payment?\n2. **Compare** plan and reality for each group. Look only at differences of more than 10%.\n3. **Calculate** the five numbers.\n4. **Decide** on one change for next month. Only one.\n5. **Write** the new budget and one line about the month.",
          "### The five numbers",
          "| Number | How | Good to aim for |\n|---|---|---|\n| **Net worth** | Assets − debts | Rising over the year |\n| **Savings rate** | Saved ÷ take-home pay | 10% to start, 20% and more later |\n| **Debt-to-income (DTI)** | Debt payments and rent ÷ gross pay | Below 36% |\n| **Months of safety** | Emergency fund ÷ needs per month | 3 to 6 |\n| **Difference from the plan** | (Real − plan) ÷ plan | Within 10% |",
          "Each number answers a different question: *Am I moving forward? Do I keep enough? Do I owe too much? Can I survive a shock? Do I know myself?*",
          "### Read a difference like a professional",
          "Groceries were planned at $400 and came out at $460. That's **+15%**. Don't ask *who's to blame?* Ask *once or again?* If guests came, do nothing. If it's the third month, the plan is wrong or a habit has changed. Then change one of them.",
          "One month tells you little. Look at the average of three months and at the direction. Months with a bad number are normal. Months without a look are the dangerous ones."
        ],
        why: "What gets measured gets better. Many people work 2,000 hours a year for their money and don't spend a single hour a month managing it.",
        demo: {
          text: "This is Maya's report after eight months with this course. It took her 40 minutes.",
          before: {
            title: "April",
            text: [
              "- **Net worth:** −$12,900\n- **Savings rate:** 5%\n- **DTI:** 42%\n- **Months of safety:** 0.5\n- **Difference from the plan:** no plan",
              "> *I had no idea where $188 went.*"
            ]
          },
          after: {
            title: "December",
            text: [
              "- **Net worth:** −$7,700\n- **Savings rate:** 16%\n- **DTI:** 40%\n- **Months of safety:** 0.9\n- **Difference from the plan:** +6%",
              "> *The card has been paid off since October, and I get the full match now. Groceries were 12% over because of the holidays, only this once.*\n>\n> *One change for January: a cheaper phone plan.*"
            ]
          },
          notes: [
            "Net worth is still negative, but it rose by $5,200. The direction is what counts.",
            "The cushion is still small. That's why the money that used to go to the card goes there now.",
            "One change per month is twelve a year. That's enough to change a life."
          ]
        },
        practice: {
          text: "Read these reports.",
          steps: [
            { task: "Planned for gas: $120. Real: $126. What do you do?", answer: "`6 ÷ 120 = 5%`. **Nothing.** That's within normal limits." },
            { task: "Eating out: planned $120, and for three months $210, $195 and $220.", answer: "That's about **+74%**, three times in a row. Decide honestly: is it worth $210 to you? Then raise the plan and take it from somewhere else. If not, change the habit, for example with a fixed amount per week." },
            { task: "Your net worth fell by $900 this month, although you saved $400. How can that be?", answer: "Maybe your investments lost value, or your car was worth less. If it's the market, that's no reason to act. If a new debt appeared, it is." },
            { task: "Your list says $1,204, and the bank says $1,164. What now?", answer: "Look for $40. Often it's a payment you forgot, a charge that hasn't gone through yet or a number typed wrong. And sometimes it's a charge that isn't yours." },
            { task: "A friend has a savings rate of 30% and a DTI of 48%. What do you notice?", answer: "Good discipline, but a lot is tied up in fixed payments. If the income falls, it gets tight fast. Paying off a debt completely would help more than saving more." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "Close the month for Noah: he takes home **$3,500** and saved **$525**. His gross pay is **$4,500**. He pays **$1,200** rent and **$540** for debts. His emergency fund is **$7,200**, and he needs **$2,400** a month.",
            "Groceries were planned at **$400** and cost **$460**."
          ],
          fields: [
            { label: "Savings rate", unit: "percent", answer: 15, help: "Saved ÷ take-home pay × 100." },
            { label: "Debt-to-income with rent, one decimal", unit: "percent", answer: 38.7, margin: 0.1, help: "(Rent + debts) ÷ gross pay × 100." },
            { label: "Months of safety", unit: "months", answer: 3, help: "Emergency fund ÷ needs per month." },
            { label: "Groceries: difference from the plan", unit: "percent", answer: 15, help: "(Real − plan) ÷ plan × 100." }
          ],
          hints: [
            "For the savings rate, use the net pay, for the DTI the gross pay.",
            "1,200 + 540 = 1,740 dollars.",
            "He spent 60 dollars more on groceries. Divide by the plan."
          ],
          solution: "1. 525 ÷ 3,500 × 100 = **15%**\n2. 1,740 ÷ 4,500 × 100 = **38.7%**\n3. 7,200 ÷ 2,400 = **3 months**\n4. 60 ÷ 400 × 100 = **15%**\n\nNoah saves well and has a cushion. His weak point is the DTI of 38.7%, a little above 36%. His next step is to finish one of the debts."
        },
        quiz: [
          {
            ask: "Which number tells you if you could survive losing your job?",
            options: [
              { text: "Savings rate", why: "It shows how fast you're building, not how much is there." },
              { text: "Months of safety", right: true, why: "Emergency fund divided by what you need in a month." },
              { text: "Net worth", why: "It can be high while everything is tied up in a house." }
            ]
          },
          {
            ask: "One group is 40% over the plan. What's the first question?",
            options: [
              { text: "Who's to blame?", why: "That starts a fight and changes nothing." },
              { text: "How do I hide it?", why: "Then the report is worthless." },
              { text: "Was it once, or will it happen again?", right: true, why: "Once: move on. Again: change the plan or the habit." }
            ]
          },
          {
            ask: "How many changes should you plan per month?",
            options: [
              { text: "One", right: true, why: "One change that lasts beats ten that are forgotten after a week." },
              { text: "As many as possible", why: "After two weeks you'd go back to your old habits." },
              { text: "None, the plan should stay as it is", why: "Life changes. A plan that never changes soon stops fitting." }
            ]
          }
        ],
        project: {
          title: "Your first monthly close",
          brief: ["Build your one-page report and close last month with it. No own numbers? Do it for Maya with the numbers from this course."],
          steps: [
            "Make a table with one column per month and one row for each of the five numbers.",
            "Compare your list with the bank until both match.",
            "Calculate the difference from the plan for every group.",
            "Mark each number: good, watch, act.",
            "Write one sentence about the month and one change for the next.",
            "Put the date for the next three closes in your calendar.",
            "After three closes, draw a chart of your net worth."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 8.3
      {
        id: "stress-test",
        title: "Stress-test your plan",
        goal: "Find out how long your money lasts in a crisis, and prepare the steps before you need them.",
        minutes: 35,
        words: ["stress test", "crisis", "job loss", "runway", "unemployment", "recession", "windfall", "bonus", "inheritance", "backup plan", "211"],
        explain: [
          "Banks have to show every year that they'd survive a deep crisis. Do the same with your plan. It's much easier to think clearly today than in the week after a layoff.",
          "**Runway** is the number of months until your money is gone:",
          "`runway = savings ÷ (needs per month − money that still comes in)`",
          "### Four tests",
          "1. **Your income stops.** How long is your runway?\n2. **A bill of $2,000 comes tomorrow.** What do you pay it with?\n3. **Everything costs 10% more.** Is there still something left at the end of the month?\n4. **You can't work for six months.** Who pays, and does your insurance help?",
          "Every test you fail shows you the next goal. That's not bad news. It's a to-do list.",
          "### The first week after a job loss",
          "1. **On the same day:** apply for **unemployment benefits** in your state. They're for people who lost their job without their own fault, and they often don't pay for the time before you applied.\n2. Stop everything automatic that isn't a need: subscriptions, extra payments, investing.\n3. Keep up insurance and minimum payments. For health insurance, compare **COBRA** (your old plan, but you pay everything) with healthcare.gov.\n4. Call landlords and lenders *before* you miss a payment. Ask for a hardship plan.\n5. Sign nothing in the first shock. Ask for time before you accept a severance agreement.\n6. **211** connects you with help for food, rent and power. It's there for exactly this.",
          "**What comes first when the money isn't enough?** Food and medicine, housing, power and water, the way to work. Then the other bills. A credit card company calls loudly, but it can't take your bed.",
          "### Good surprises are a test too",
          "A bonus, an inheritance or a big refund disappears surprisingly fast. Put it into savings for **30 days** and tell few people. Then follow the order you know: expensive debt, emergency fund, retirement, goals. And set aside 5 to 10% to enjoy, on purpose. For very large amounts, get advice on taxes first."
        ],
        why: "A crisis comes for almost everyone at some point. People with a plan lose a few hard months. People without one can lose their home, their credit and years.",
        demo: {
          text: "How long does your money last? See what cutting costs does, compared with having more savings.",
          explorer: {
            sliders: [
              m.cash("savings", "Emergency savings", 0, 30000, 500, 6000),
              m.cash("needs", "Needs per month", 800, 6000, 50, 2100),
              m.cash("income", "Money that still comes in", 0, 4000, 50, 1300),
              m.cash("cut", "Costs you can cut", 0, 1500, 25, 0)
            ],
            chart: ({ savings, needs, income, cut }) => {
              const gap = Math.max(0, needs - income - cut);
              return { x: { label: "Months", max: 24 }, y: { label: "Savings left", unit: "$", max: m.top(Math.max(1000, savings)) }, lines: [{ name: "Your plan", points: Array.from({ length: 25 }, (_, i) => [i, Math.max(0, savings - gap * i)]) }, { name: "Without cuts or benefits", points: Array.from({ length: 25 }, (_, i) => [i, Math.max(0, savings - needs * i)]), color: "quiet" }] };
            },
            reads: ({ savings, needs, income, cut }) => { const gap = needs - income - cut; return [["Missing per month", usd(Math.max(0, gap))], ["Runway", gap > 0 ? `${(savings / gap).toFixed(1)} months` : "no end"], ["Runway without help", `${(savings / needs).toFixed(1)} months`]]; },
            say: ({ savings, needs, income, cut }) => { const gap = needs - income - cut; return gap <= 0 ? "What comes in covers your needs. You can look for a good job in peace." : savings / gap < 3 ? "**Less than three months.** Where could you cut, and what could bring in a little money soon?" : "That gives you time to look for a good job and not just any job."; }
          },
          notes: [
            "Cutting $300 a month often helps more than thousands in extra savings.",
            "Unemployment benefits are different in every state, and usually end after some months.",
            "A small job helps twice: money comes in, and it's easier to find the next one."
          ]
        },
        practice: {
          text: "Run the tests for Maya. A year and a half into her plan, she has $4,400 saved and needs $2,115 a month.",
          steps: [
            { task: "How long is her runway without any income?", answer: "`4,400 ÷ 2,115 = 2.1`, so about **two months**." },
            { task: "Her state would pay about $1,400 a month in benefits. What's the runway now?", answer: "She's missing $2,115 − $1,400 = $715. `4,400 ÷ 715 = 6.2`, so about **six months**." },
            { task: "Tomorrow her transmission breaks: $1,900. What does she do?", answer: "She pays from the emergency fund and has $2,500 left. No card, no interest. Then she stops other goals and fills the fund up again." },
            { task: "Which three costs could she cut on the first day?", answer: "Eating out, subscriptions and shopping. And she'd pause extra debt payments. She keeps rent, insurance, minimum payments and phone." },
            { task: "Her grandmother leaves her $8,000. She still owes $3,800 on the car at 8%. What's a good plan?", answer: "First 30 days in savings. Then for example $3,800 for the car loan, which frees $240 a month, $3,500 for the emergency fund and $700 for something that reminds her of her grandmother." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "Eli loses his job. He has **$6,000** saved and needs **$2,100** a month. Unemployment pays **$1,300** a month.",
            "Then he cuts his costs by **$300** a month. He also thinks about last year, when he kept **$2,600** on a card at **24%** while the $6,000 were already there."
          ],
          fields: [
            { label: "Runway without benefits, one decimal", unit: "months", answer: 2.9, margin: 0.05, help: "$6,000 ÷ $2,100." },
            { label: "Runway with benefits, one decimal", unit: "months", answer: 7.5, help: "Savings ÷ what's missing each month." },
            { label: "Runway with benefits and cuts", unit: "months", answer: 12, help: "Now $300 less is missing." },
            { label: "Interest per year on the card", unit: "dollars", answer: 624, help: "$2,600 × 24%." }
          ],
          hints: [
            "With benefits, 2,100 − 1,300 = 800 dollars are missing each month.",
            "With the cuts, only 500 dollars are missing.",
            "2,600 × 0.24 gives a year of interest."
          ],
          solution: "1. 6,000 ÷ 2,100 = **2.9 months**\n2. 6,000 ÷ 800 = **7.5 months**\n3. 6,000 ÷ 500 = **12 months**\n4. $2,600 × 0.24 = **$624**\n\nCutting $300 gave him 4.5 more months. That's worth as much as $3,600 of extra savings."
        },
        quiz: [
          {
            ask: "You lost your job this morning. What do you do today?",
            options: [
              { text: "Apply for unemployment benefits", right: true, why: "Waiting costs money, because the time before the application often isn't paid." },
              { text: "Take a vacation to think", why: "First secure the money. Then you can breathe more easily." },
              { text: "Cancel your health insurance", why: "Now an accident would be the worst thing of all. Compare COBRA and healthcare.gov." }
            ]
          },
          {
            ask: "The money isn't enough for all bills. Which one comes first?",
            options: [
              { text: "The credit card, because they call every day", why: "Loud isn't the same as important. A call and a hardship plan come first." },
              { text: "Rent and food", right: true, why: "A roof, food, power and the way to work keep you able to act." },
              { text: "All of them a little", why: "Then the rent could be late, and that's the most dangerous one." }
            ]
          },
          {
            ask: "You unexpectedly get $20,000. What's the best first step?",
            options: [
              { text: "Buy a car, a chance like this won't come again", why: "In a month, you might decide differently." },
              { text: "Invest everything today", why: "Maybe later. First look at debts, the emergency fund and taxes." },
              { text: "Let it sit in savings for 30 days", right: true, why: "Big feelings make bad decisions. After 30 days, follow your order." }
            ]
          }
        ],
        project: {
          title: "Your crisis plan",
          brief: ["Run the four tests on your own plan, and write the page you'd pull out on a bad day."],
          steps: [
            "Calculate your runway without income, with benefits, and with cuts.",
            "Look up how to apply for unemployment benefits in your state, and note the address.",
            "Write a list of costs you'd stop on the first day, with the amounts.",
            "Write down whom you'd call: landlord, lenders, 211, two people who know about jobs.",
            "Run the other three tests, and mark where you fail.",
            "Turn the weakest point into your next goal, with an amount and a date.",
            "Write your rule for unexpected money, in percent."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 8.4
      {
        id: "future-and-advisors",
        title: "The far future and good advice",
        goal: "Estimate what you'll need one day, put your papers in order, and know whom to ask for help.",
        minutes: 45,
        words: ["retirement", "4% rule", "social security", "will", "beneficiary", "power of attorney", "adviser", "fiduciary", "cfp", "cpa", "estate", "financial independence", "yearly review"],
        explain: [
          "You've learned how to run your months. Now look 40 years ahead, and then back to today. Three questions are left: *How much is enough? What happens if something happens to me? And who helps me when I can't go on alone?*",
          "### How much is enough?",
          "A common rule of thumb: in the first year of retirement, you can take out about **4%** of your investments and then raise it with inflation. In the past, that lasted 30 years in most cases. Turned around, it means:",
          "`what you need = yearly gap × 25`",
          "The gap is what you want to spend minus what comes in anyway, such as Social Security. Someone who wants to spend $40,000 and gets $18,000 has a gap of $22,000 and needs about **$550,000**, in today's money.",
          "You need 40 credits, about ten years of work, to get **Social Security** for your own work. Your account at **ssa.gov** shows what you can expect. Check once a year that your income is recorded correctly.",
          "### Your papers, also at 25",
          "| Paper | What it does |\n|---|---|\n| **Beneficiaries** on accounts and insurance | They count *more than your will*. Check them after every marriage, divorce or birth |\n| **Will** | Says who gets what and, with children, who raises them |\n| **Power of attorney** for money | Someone you trust can act if you can't |\n| **Health care directive** | Who decides, and what you want |",
          "Put them in a **money binder**, with a list of accounts, insurance, contacts and where the passwords are. Not the passwords themselves. Tell one person where it is.",
          "### When you need a professional",
          "You can do most of it yourself now. Get help for: your own business, an inheritance, a divorce, stock from your employer, taxes in several states, a child with special needs, and the years before retirement.",
          "- A **CPA** or **enrolled agent** for taxes\n- A **CFP** (certified financial planner) for the whole plan\n- An **attorney** for wills and contracts",
          "Ask every adviser five questions, and get the answers in writing:",
          "1. *Are you a fiduciary at all times?* That means they have to act in your interest.\n2. *How are you paid?* Best is *fee-only*: by the hour or a fixed price, without commission.\n3. *What does it cost me per year in dollars?*\n4. *What are your qualifications?* Check them at **adviserinfo.sec.gov** and **brokercheck.finra.org**.\n5. *What would you advise against?*",
          "An adviser who takes 1% of $300,000 costs **$3,000 a year**, every year. That can be worth it for a complicated situation. For one index fund, it isn't.",
          "### Every year in January",
          "One afternoon for the big picture: net worth, goals, insurance, credit reports, retirement percentage, beneficiaries, prices of all contracts. And one question no table can answer: *Is my money doing what matters to me?*"
        ],
        why: "The goal was never the biggest number. It's that money stops deciding for you, and that you can take care of the people and things that matter to you.",
        demo: {
          text: "Your way to *enough*, in today's money. The rate is the growth after inflation.",
          explorer: {
            sliders: [
              m.cash("spend", "Spending per year in retirement", 20000, 100000, 1000, 40000),
              m.cash("comes", "Social Security and pensions", 0, 50000, 1000, 18000),
              m.cash("monthly", "Invested per month", 0, 2000, 25, 400),
              m.years("years", "Years until then", 5, 50, 1, 40),
              m.percent("rate", "Growth after inflation", 0, 8, 0.5, 5)
            ],
            chart: ({ spend, comes, monthly, years, rate }) => {
              const goal = Math.max(0, spend - comes) * 25, points = m.grow({ monthly, rate, years });
              return { x: { label: "Years", max: years }, y: { label: "Investments", unit: "$", max: m.top(Math.max(1000, goal * 1.05, m.last(points))) }, lines: [{ name: "Your investments", points }], marks: [{ y: goal, name: "Enough" }] };
            },
            reads: ({ spend, comes, monthly, years, rate }) => { const goal = Math.max(0, spend - comes) * 25; return [["Gap per year", usd(Math.max(0, spend - comes))], ["What you need", usd(goal)], ["What you'd have", usd(m.last(m.grow({ monthly, rate, years })))]]; },
            say: ({ spend, comes, monthly, years, rate }) => {
              const goal = Math.max(0, spend - comes) * 25, end = m.last(m.grow({ monthly, rate, years })), one = m.last(m.grow({ monthly: 1, rate, years }));
              return end >= goal ? "**You'd reach it.** Check again every year, because life and markets change." : `You'd need about **${usd(goal / one)}** a month. More years or lower spending help too.`;
            }
          },
          notes: [
            "The 4% rule comes from US history. Many planners calculate more carefully for early retirement.",
            "Ten more years do more than twice the money. Try it.",
            "These are estimates. The value is in checking them once a year."
          ]
        },
        practice: {
          text: "Look ahead.",
          steps: [
            { task: "You'd like to spend $36,000 a year and expect $16,000 from Social Security. How much do you need?", answer: "Gap: $20,000. `20,000 × 25 = 500,000`, so about **$500,000** in today's money." },
            { task: "How does it change if you can live on $32,000?", answer: "Gap: $16,000, so **$400,000**. Every $1,000 less per year lowers the goal by $25,000." },
            { task: "A man divorced and wrote a new will. His old life insurance still names his ex-wife. Who usually gets the money?", answer: "Usually the **ex-wife**, because the beneficiary form counts more than the will. Some states have other rules, so don't rely on them. Changing the form takes five minutes." },
            { task: "An adviser says: *My advice is free.* What do you ask?", answer: "*Then how do you earn your money?* Usually by commission from what they sell you. That doesn't make it wrong, but you're not getting neutral advice." },
            { task: "Which three papers would you prepare first, at 24, single and without children?", answer: "Beneficiaries on all accounts, a health care directive, and a power of attorney for money. A simple will makes sense once you own more or have children." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "Grace wants to spend **$40,000** a year in retirement and expects **$18,000** from Social Security.",
            "Later she has **$300,000** invested and talks to an adviser who takes **1%** a year. Another one charges **$250** an hour and needs **6 hours**."
          ],
          fields: [
            { label: "Gap per year", unit: "dollars", answer: 22000, help: "Spending − Social Security." },
            { label: "What she needs, with the 25 times rule", unit: "dollars", answer: 550000, help: "Gap × 25." },
            { label: "Cost of the 1% adviser per year", unit: "dollars", answer: 3000, help: "$300,000 × 0.01." },
            { label: "How much cheaper the hourly adviser is in the first year", unit: "dollars", answer: 1500, help: "$3,000 − 6 hours × $250." }
          ],
          hints: [
            "40,000 − 18,000 = 22,000 dollars.",
            "Taking out 4% a year is the same as having 25 times the yearly amount.",
            "6 × 250 = 1,500 dollars."
          ],
          solution: "1. $40,000 − $18,000 = **$22,000**\n2. $22,000 × 25 = **$550,000**\n3. $300,000 × 0.01 = **$3,000**\n4. 6 × $250 = $1,500, and $3,000 − $1,500 = **$1,500**\n\nAnd the 1% comes again every year, while she only pays for the hourly adviser when she has a question."
        },
        quiz: [
          {
            ask: "What does it mean when an adviser is a *fiduciary*?",
            options: [
              { text: "They have to act in your best interest", right: true, why: "Ask for it in writing and *at all times*, because some are only a fiduciary for part of their work." },
              { text: "They guarantee a profit", why: "Nobody is allowed to do that." },
              { text: "They work for a bank", why: "That says nothing about their duty to you." }
            ]
          },
          {
            ask: "Your will says everything goes to your sister. Your retirement account names your brother. Who gets the account?",
            options: [
              { text: "Your sister, because of the will", why: "The will doesn't cover accounts with a named beneficiary." },
              { text: "Your brother", right: true, why: "The beneficiary form counts. That's why you check it after every big change in life." },
              { text: "Both get half", why: "Only if you named both." }
            ]
          },
          {
            ask: "You've finished this course. When should you still ask a professional?",
            options: [
              { text: "Never again", why: "Knowing your limits is part of being professional." },
              { text: "For every budget", why: "You can do that yourself now, and better than anybody else, because you know your life." },
              { text: "When the situation is complicated, or a mistake would be very expensive", right: true, why: "An inheritance, a business, a divorce, unclear taxes: here, a few hundred dollars for advice are well spent." }
            ]
          }
        ],
        project: {
          title: "Yearly review and money binder",
          brief: [
            "Do your first yearly review and build the binder that holds everything together. After this, you have all the parts for the [final project](#/final/financial-literacy) of the course: your complete financial plan."
          ],
          steps: [
            "Update your net worth, and compare it with [the first one from level 1](#/lesson/financial-literacy/net-worth/6).",
            "Go through your goals: reached, on the way, changed or dropped.",
            "Check insurance, credit reports, and the price of every contract.",
            "Create an account at ssa.gov, if you've worked, and check the recorded income.",
            "Check the beneficiaries on every account and policy.",
            "Estimate your own *enough* number with the sliders.",
            "Build the binder: list of accounts, insurance, debts, contacts, papers, and where things are. No passwords and no full account numbers.",
            "Tell one person you trust where the binder is.",
            "Put next January's review in your calendar."
          ]
        }
      }
    ]
  });
})();
