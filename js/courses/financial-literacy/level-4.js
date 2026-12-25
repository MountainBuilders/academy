// level-4.js = Financial Literacy, level 4: Use credit without paying for it.
(() => {
  const { money: m } = MB;
  const usd = m.dollars;

  // The balance of a loan after every month, for the chart
  const loanPoints = ({ amount, rate, years }) => {
    const pay = m.payment({ amount, rate, years }), points = [[0, amount]];
    for (let month = 1; month <= years * 12; month++) points.push([month / 12, Math.max(0, points[month - 1][1] * (1 + rate / 1200) - pay)]);
    return points;
  };

  // Three debts for the demo of lesson 4.4
  const debts = [{ balance: 900, rate: 18, pay: 35 }, { balance: 2400, rate: 27, pay: 80 }, { balance: 5000, rate: 7, pay: 100 }];

  MB.addLevel("financial-literacy", {
    title: "Use credit without paying for it",
    text: "Build a credit score that opens doors, use cards without a cent of interest, compare loans by their full cost, and get out of debt with a plan.",
    skills: ["Building and checking credit", "Using credit cards without interest", "Comparing loans", "Making a debt payoff plan"],
    project: "debt-plan",
    lessons: [
      // ------------------------------------------------------------ LESSON 4.1
      {
        id: "credit-score",
        title: "Your credit score",
        goal: "Know what the score is made of, check your reports for free and raise your number.",
        minutes: 35,
        words: ["credit score", "fico", "credit report", "utilization", "credit history", "freeze", "bureau", "experian", "equifax", "transunion"],
        explain: [
          "A **credit score** is a number that says how likely you are to pay back borrowed money. FICO scores, the ones most lenders use, go from 300 to 850. Lenders, landlords, many insurers and some phone companies look at your credit before they say yes and name a price.",
          "It's calculated from your **credit reports**. Three companies keep them: Equifax, Experian and TransUnion. Your income, your savings and your job aren't part of the score.",
          "| Part of a FICO score | Weight | What helps |\n|---|---|---|\n| Payment history | 35% | Pay everything on time, always |\n| Amounts owed | 30% | Use only a small part of your card limits |\n| Length of history | 15% | Keep old accounts open |\n| New credit | 10% | Don't apply for several things in a row |\n| Credit mix | 10% | Comes by itself over time. Never borrow just for this |",
          "Two things make up almost two thirds: pay on time and owe little.",
          "**Utilization** is the part of your card limits you're using: `balances ÷ limits × 100`. Under 30% is fine, under 10% is best. It counts for all cards together and also for each single card. The good news: it has little memory. Pay the card down, and the score usually follows within a month or two.",
          "A payment that's 30 days late is different. It can stay on your report for **seven years**.",
          "### Starting from zero",
          "- A **secured card**: you deposit, say, $200, and that's your limit.\n- Become an **authorized user** on the card of someone who always pays on time.\n- A student card, or a **credit-builder loan** from a credit union.\n- One small bill a month on the card, paid in full automatically. That's enough. You never have to pay interest to build credit.",
          "### Check and protect it",
          "At **AnnualCreditReport.com** you get all three reports for free, every week. It's the official site. Look for accounts you don't know, wrong late payments and wrong balances. Dispute mistakes in writing with the bureau and with the company that reported them. They usually have 30 days to investigate.",
          "A **credit freeze** stops anyone from opening credit in your name. It's free at all three bureaus, doesn't change your score, and you can lift it in minutes. Checking your own credit never hurts your score either."
        ],
        why: "On a car or home loan, a good score instead of a weak one can save thousands or even tens of thousands of dollars. You build it over years with habits that cost nothing.",
        safety: "Nobody can remove correct information from your report for a fee. Companies that promise a quick *credit repair* take your money for things you can do yourself for free, or for things that are illegal.",
        demo: {
          text: "See how utilization reacts. It's calculated from the balances your cards report, usually on the statement day.",
          explorer: {
            sliders: [m.cash("limit", "All card limits together", 500, 20000, 500, 5000), m.cash("balance", "Balance on the statement", 0, 10000, 50, 1200)],
            chart: ({ limit, balance }) => ({
              x: { label: "Balance", unit: "$", max: limit }, y: { label: "Utilization", unit: "%", max: 100 },
              lines: [{ name: "Utilization", points: [[0, 0], [limit, 100]] }],
              marks: [{ y: 30, name: "30%" }, { y: 10, name: "10%" }, { x: Math.min(balance, limit), name: "You" }]
            }),
            reads: ({ limit, balance }) => [["Utilization", `${Math.round(balance / limit * 100)}%`], ["Balance for 30%", usd(limit * 0.3)], ["Balance for 10%", usd(limit * 0.1)]],
            say: ({ limit, balance }) => { const use = balance / limit; return use > 1 ? "**Over the limit.** That hurts the score, and the card may be declined." : use > 0.3 ? `Pay **${usd(balance - limit * 0.3)}** to get to 30%.` : use > 0.1 ? `Good. Pay **${usd(balance - limit * 0.1)}** more to get to 10%.` : "Excellent. The score can't ask for much more here."; }
          },
          notes: [
            "You can pay before the statement day, and then a lower balance is reported.",
            "A higher limit lowers utilization, but only if you don't spend more.",
            "Closing a card takes its limit away, so utilization jumps."
          ]
        },
        practice: {
          text: "What does it do to the score: help, hurt or nothing?",
          steps: [
            { task: "You check your own score in your bank's app.", answer: "**Nothing.** Looking at your own credit is a *soft inquiry*." },
            { task: "You apply for four store cards in one week to get the discounts.", answer: "**Hurts.** Each application is a *hard inquiry*, and new accounts make your history shorter." },
            { task: "You pay your phone bill 45 days late.", answer: "It can **hurt a lot** if the company reports it. A payment more than 30 days late is the most expensive mistake for a score." },
            { task: "You get a raise of $10,000.", answer: "**Nothing.** Income isn't part of the score. Lenders ask for it separately." },
            { task: "You compare auto loans at three lenders within two weeks.", answer: "**Very little.** Scores usually count several inquiries for the same kind of loan in a short time as one. So compare within two weeks." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "Tara has two cards. **Card A** has a limit of $2,000 and a balance of $900. **Card B** has a limit of $3,000 and a balance of $300.",
            "She'd like to be at 10% in total. Then she thinks about something else: paying off card B and closing it, with $900 still on card A."
          ],
          fields: [
            { label: "Utilization of both cards together", unit: "percent", answer: 24, help: "Both balances ÷ both limits × 100." },
            { label: "Utilization of card A", unit: "percent", answer: 45, help: "900 ÷ 2,000 × 100." },
            { label: "What she has to pay for 10% in total", unit: "dollars", answer: 700, help: "10% of all limits is what may be left." },
            { label: "Total utilization if she closes card B", unit: "percent", answer: 45, help: "Only card A's limit is left." }
          ],
          hints: [
            "Together, she owes 1,200 dollars and has limits of 5,000 dollars.",
            "10% of 5,000 is 500 dollars. She owes 1,200.",
            "Without card B, there's $900 on a limit of $2,000."
          ],
          solution: "1. $900 + $300 = $1,200 and $2,000 + $3,000 = $5,000. Then 1,200 ÷ 5,000 × 100 = **24%**\n2. 900 ÷ 2,000 × 100 = **45%**\n3. $5,000 × 0.10 = $500, and $1,200 − $500 = **$700**\n4. 900 ÷ 2,000 × 100 = **45%**\n\nShe'd owe less and still have a higher utilization. So she pays card B off, keeps it open and uses it once in a while."
        },
        quiz: [
          {
            ask: "What has the biggest influence on a FICO score?",
            options: [
              { text: "How much you earn", why: "Income isn't in it at all." },
              { text: "How many cards you have", why: "That plays a small part. What you do with them counts more." },
              { text: "Whether you pay on time", right: true, why: "35%, the biggest single part. Set up automatic payments for everything." }
            ]
          },
          {
            ask: "A friend says: *Leave a small balance on your card every month. It builds credit.* Is that right?",
            options: [
              { text: "No, it only costs interest", right: true, why: "The statement already reports that you use the card. Pay it in full, and you build credit for free." },
              { text: "Yes, otherwise the bank earns nothing", why: "The bank also earns when you pay in shops. You owe it no extra gift." },
              { text: "Yes, but only $20", why: "Even $20 can cost you the interest-free time on new purchases." }
            ]
          },
          {
            ask: "What's a good reason to freeze your credit?",
            options: [
              { text: "To raise the score", why: "A freeze doesn't change the score." },
              { text: "Nobody can open an account in your name while it's on", right: true, why: "It's free, and you lift it for a day when you apply for something yourself." },
              { text: "To stop paying your debts", why: "Your debts and payments go on as before." }
            ]
          }
        ],
        project: {
          title: "Credit checkup",
          brief: ["Read your own credit reports line by line. If you're under 18 or have no credit yet, plan your first year of building it."],
          steps: [
            "Get your three reports at AnnualCreditReport.com. Type the address yourself.",
            "Check name, addresses, accounts, balances and late payments. Mark everything you don't recognize.",
            "Dispute mistakes in writing and keep a copy.",
            "Find a free score, for example in your bank's app, and write down the number with today's date.",
            "Calculate your utilization, in total and for each card.",
            "Freeze your credit at all three bureaus and store the access data safely.",
            "Set up automatic payment for every bill that can be late."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 4.2
      {
        id: "credit-cards",
        title: "Credit cards: free tool or expensive trap",
        goal: "Use a card without ever paying interest, and see what the minimum payment does.",
        minutes: 35,
        words: ["credit card", "apr", "minimum payment", "statement", "grace period", "interest", "rewards", "cash back", "balance", "due date", "cash advance"],
        explain: [
          "A credit card is two things in one. Paid in full every month, it's a free loan for a few weeks with good protection against fraud. With a balance left over, it's one of the most expensive loans there are.",
          "### How the month works",
          "- The **statement closes**, for example on the 5th. It shows the *statement balance*.\n- The **due date** comes at least 21 days later.\n- Pay the full statement balance by then, and your purchases cost **no interest**. This time is called the *grace period*.\n- Pay less, and interest runs. On most cards, new purchases then also cost interest from the first day.",
          "The rate is given as **APR**, the interest per year. At 24% APR it's about **2% every month**. The average in late 2026 is around 22%, and store cards are often near 30%.",
          "### The minimum payment",
          "The bank asks for a small minimum, such as $90 on a balance of $3,000. It sounds friendly. But at 24%, the first $60 are interest, and the debt falls by only $30. The minimum keeps your account in good order. It isn't a plan to get out.",
          "| What costs extra | How to avoid it |\n|---|---|\n| Late payment | Automatic payment of the full statement balance |\n| **Cash advance**, cash from the machine | Never. There's a fee, a higher rate and no grace period |\n| Paying abroad, up to 3% | A card without a foreign transaction fee |\n| Yearly fee | Only if you use benefits worth more than the fee |",
          "### Rewards",
          "2% cash back on $500 is $10. Interest of 24% on $500 is $10 *a month*, every month. Rewards are only a gift for people who pay in full. And studies show that people spend more with cards than with cash, so check your budget and not the points.",
          "**The professional rule:** use the card like a debit card. Only buy what's already in your budget and in your account. Pay the full statement automatically. If that doesn't work for you, use a debit card. That isn't a weakness. It's a good decision."
        ],
        why: "Two people buy the same things with the same card. One pays $0 for it, the other $720 a year on a balance of $3,000. The only difference is one setting: *pay in full*.",
        demo: {
          text: "How long does a card debt live? Nothing new is bought here. Find the point where it never ends.",
          explorer: {
            sliders: [m.cash("balance", "Balance", 200, 15000, 100, 3000), m.percent("rate", "APR", 0, 36, 1, 24), m.cash("pay", "Payment per month", 25, 1000, 5, 90)],
            chart: ({ balance, rate, pay }) => {
              const plan = m.payOff([{ balance, rate, pay }]);
              const months = plan.never ? 120 : Math.max(6, plan.months);
              return { x: { label: "Months", max: months }, y: { label: "Balance", unit: "$", max: m.top(Math.max(...plan.points.slice(0, months + 1).map((one) => one[1]))) }, lines: [{ name: "Still owed", points: plan.points.slice(0, months + 1) }] };
            },
            reads: ({ balance, rate, pay }) => {
              const plan = m.payOff([{ balance, rate, pay }]);
              return [["Interest in the first month", usd(balance * rate / 1200)], ["Debt-free in", plan.never ? "never" : m.span(plan.months)], ["Interest in total", plan.never ? "no end" : usd(plan.interest)]];
            },
            say: ({ balance, rate, pay }) => (m.payOff([{ balance, rate, pay }]).never ? "**The payment is too small.** Interest eats all of it, or almost all of it." : `Of your first ${usd(pay)}, **${usd(Math.min(balance, pay - balance * rate / 1200))}** goes toward the debt.`)
          },
          notes: [
            "Set $90, then $135. A little more every month saves years.",
            "Real minimum payments get smaller as the balance falls, so it takes even longer than shown here.",
            "Your statement has to show how long the minimum takes. Look for the box *Minimum Payment Warning*."
          ]
        },
        practice: {
          text: "Work with dates and interest.",
          steps: [
            { task: "The statement closes on May 5 with $420. The due date is May 30. You pay $420 on May 28. How much interest?", answer: "**$0.** You paid the full statement balance in time." },
            { task: "Same card, but you pay only $400. Is interest charged on $20?", answer: "Usually on more than that. Most cards charge interest on the balance of each day, and new purchases lose their grace period too. That's why *almost everything* isn't good enough." },
            { task: "A store offers 15% off today if you open its card. You're buying for $80. Good deal?", answer: "You save $12 once. In return, you get a hard inquiry, one more bill to watch, and a rate near 30%. For most people it isn't worth it." },
            { task: "Maya pays the minimum of $75 on $2,600 at 24%. How much of the first payment is interest?", answer: "`2,600 × 0.02 = 52`. **$52** is interest, and only $23 lowers the debt. At this speed it takes five years and costs almost $1,900 in interest." },
            { task: "There's a charge of $89 on your statement that you don't know. What do you do?", answer: "Call the number on the back of the card right away and dispute it, then follow up in writing. By law you have 60 days after the statement, and for fraud you're responsible for at most $50." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "A card has a balance of **$3,000** at **24% APR**. For this exercise, use one twelfth of the rate per month, so 2%. Nothing new is bought."
          ],
          fields: [
            { label: "Interest in the first month", unit: "dollars", answer: 60, help: "$3,000 × 2%." },
            { label: "New balance after paying $90", unit: "dollars", answer: 2970, help: "Balance + interest − payment." },
            { label: "New balance after paying $300 instead", unit: "dollars", answer: 2760, help: "Balance + interest − payment." },
            { label: "Interest per year if the balance stays at $3,000", unit: "dollars", answer: 720, help: "12 months of interest." }
          ],
          hints: [
            "2% of 3,000 is 3,000 × 0.02.",
            "3,000 + 60 = 3,060. Then take the payment away.",
            "60 × 12 gives the year."
          ],
          solution: "1. $3,000 × 0.02 = **$60**\n2. $3,000 + $60 − $90 = **$2,970**\n3. $3,000 + $60 − $300 = **$2,760**\n4. $60 × 12 = **$720**\n\nWith $90 the debt falls by $30, with $300 by $240. That's 8 times as fast for a little more than 3 times the money."
        },
        quiz: [
          {
            ask: "How do you use a credit card without paying any interest?",
            options: [
              { text: "Pay the full statement balance by the due date", right: true, why: "Best with an automatic payment. Then it can't be forgotten." },
              { text: "Pay the minimum on time", why: "That avoids the late fee, not the interest." },
              { text: "Pay as much as you can", why: "Better than the minimum. But if anything is left, interest runs." }
            ]
          },
          {
            ask: "A card pays 3% cash back and costs 26% APR. Who wins with it?",
            options: [
              { text: "Everybody, 3% is a lot", why: "If you carry a balance, interest eats the 3% in less than two months." },
              { text: "Someone who carries a balance and collects points", why: "They pay about 2.2% every month to get 3% once." },
              { text: "Someone who only buys what's planned and pays in full", right: true, why: "Then the rewards are really extra." }
            ]
          },
          {
            ask: "You need $200 in cash. What does a cash advance with your credit card mean?",
            options: [
              { text: "It's the same as a purchase", why: "A purchase has a grace period. A cash advance doesn't." },
              { text: "A fee, a higher rate, and interest from the first day", right: true, why: "One of the most expensive ways to get $200." },
              { text: "It's free if you pay it back this month", why: "The fee is charged at once, and interest starts the same day." }
            ]
          }
        ],
        project: {
          title: "Card rules that protect you",
          brief: ["Check your cards, or choose your first one, and set them up so that mistakes can't happen."],
          steps: [
            "Write down for each card: limit, balance, APR, statement day, due date, yearly fee.",
            "Find the *Minimum Payment Warning* on a statement and note the years and the total.",
            "Set up automatic payment of the full statement balance. If you can't do that yet, pay a fixed amount well above the minimum.",
            "Turn on alerts for every purchase.",
            "Delete saved cards from shops where you buy without thinking.",
            "Write your three personal card rules and put them in your wallet."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 4.3
      {
        id: "loans",
        title: "Loans: what does it cost in total?",
        goal: "Compare loans by their full cost and spot the ones you should never sign.",
        minutes: 35,
        words: ["loan", "loans", "principal", "apr", "term", "monthly payment", "secured", "co-sign", "payday loan", "amortization", "borrow", "buy now pay later"],
        explain: [
          "Sellers love one question: *What monthly payment works for you?* Almost any price can be made to fit by stretching the time. Ask a different question: **What do I pay in total?**",
          "Four numbers describe every loan:",
          "- **Principal:** what you borrow\n- **APR:** the yearly cost, with most fees included. Always compare the APR, not only the interest rate\n- **Term:** how long you pay\n- **Total of payments:** `monthly payment × number of months`, plus any fee you pay up front",
          "In every payment, interest comes first, and only the rest lowers the debt. At the start, you owe the most, so the interest part is the biggest. That's why extra payments *early* save the most. Tell the lender in writing that extra money goes to the principal, and ask if there's a penalty for paying early.",
          "### Two loans for the same $12,000",
          "| | 4 years at 8% | 6 years at 8.5% |\n|---|---|---|\n| Monthly payment | $293 | $213 |\n| Total | $14,064 | $15,336 |\n| Interest | $2,064 | $3,336 |",
          "The second one looks $80 cheaper, and it costs **$1,272 more**. After four years, the first person is free. The second one pays for two more years.",
          "### Words in the contract",
          "- **Secured:** something stands behind the loan, such as a car or a house. If you don't pay, they take it. The rate is lower.\n- **Fixed or variable:** a fixed rate stays. A variable rate can rise.\n- **Co-signing:** you promise to pay if the other person doesn't. It counts as your debt. Only sign if you could and would pay all of it.",
          "### Loans to stay away from",
          "| Loan | Why it's dangerous |\n|---|---|\n| **Payday loan** | $15 per $100 for two weeks is about **390% APR** |\n| **Title loan** | Similar cost, and they can take your car |\n| **Rent-to-own** | You often pay double the price |\n| **Buy now, pay later** | Often without interest, but five plans at once are easy to lose track of, and late fees come fast |",
          "In trouble, try these first: ask the company for a payment plan, ask your employer for an advance, a small *payday alternative loan* from a credit union (limited to 28%), or call **211** for local help."
        ],
        why: "Over a lifetime, most people pay more interest than they'll ever earn on a savings account. Ten minutes with these four numbers can save you thousands on a single signature.",
        demo: {
          text: "Stretch the term and watch both numbers: the payment falls, the total climbs.",
          explorer: {
            sliders: [m.cash("amount", "Amount", 1000, 50000, 500, 12000), m.percent("rate", "APR", 0, 30, 0.5, 8), m.years("years", "Term", 1, 10, 1, 4)],
            chart: ({ amount, rate, years }) => ({
              x: { label: "Years", max: 10 }, y: { label: "Still owed", unit: "$", max: m.top(amount) },
              lines: [{ name: "Your loan", points: loanPoints({ amount, rate, years }) }, { name: "The same loan over 3 years", points: loanPoints({ amount, rate, years: 3 }), color: "quiet" }]
            }),
            reads: ({ amount, rate, years }) => { const pay = m.payment({ amount, rate, years }); return [["Per month", usd(pay)], ["Total", usd(pay * years * 12)], ["Interest", usd(pay * years * 12 - amount)]]; },
            say: ({ amount, rate, years }) => { const pay = m.payment({ amount, rate, years }); return `For every $100 you borrow, you pay back **$${(pay * years * 12 / amount * 100).toFixed(0)}**.`; }
          },
          notes: [
            "The curve bends: at the start, less of each payment goes to the debt.",
            "Set 24% and 6 years, and compare the interest with the amount you borrowed.",
            "The best loan is often a smaller one, because you saved for part of it."
          ]
        },
        practice: {
          text: "Look behind the offer.",
          steps: [
            { task: "A loan costs $150 a month for 36 months. You get $4,500. What's the interest?", answer: "`150 × 36 = 5,400`, and `5,400 − 4,500 = 900`, so **$900**." },
            { task: "Loan A: 9% interest without fees. Loan B: 8% interest, but $300 of fees on $3,000 for one year. Which is cheaper?", answer: "**A.** The fee of B is 10% of the loan, on top of the interest. Its APR is far above 9%. That's why you compare the APR." },
            { task: "You borrow $300 from a payday lender for two weeks at $15 per $100. You can't pay and extend it five times. What did it cost?", answer: "$45 for the first two weeks and $45 for each of the five extensions: `6 × 45 = 270`, so **$270**. And you still owe the $300." },
            { task: "Your cousin asks you to co-sign a $10,000 car loan. What do you check?", answer: "Could you pay $10,000 without trouble, and would the relationship survive it? A bank that asks for a co-signer has already decided that the risk is too high alone. A kind *no* is allowed." },
            { task: "A dealer says: *I can get you down to $299 a month.* What do you ask?", answer: "*What's the price of the car, what's the APR, how many months, and what's the total?* If you don't get four clear numbers, leave." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "You borrow **$12,000**. Offer 1: **48** payments of **$293** at 8%. Offer 2: **72** payments of **$213** at 8.5%.",
            "Calculate the full cost. Then look into the first payment of offer 1: how much of it lowers the debt? Use one twelfth of 8% for the month."
          ],
          fields: [
            { label: "Offer 1: total of payments", unit: "dollars", answer: 14064, help: "48 × $293." },
            { label: "Offer 1: interest", unit: "dollars", answer: 2064, help: "Total − $12,000." },
            { label: "Offer 2: interest", unit: "dollars", answer: 3336, help: "72 × $213 − $12,000." },
            { label: "How much more offer 2 costs", unit: "dollars", answer: 1272, help: "Compare the two amounts of interest." },
            { label: "Part of the first payment that lowers the debt", unit: "dollars", answer: 213, help: "Payment − interest of the first month." }
          ],
          hints: [
            "72 × 213 = 15,336 dollars.",
            "The first month's interest is 12,000 × 0.08 ÷ 12 = 80 dollars.",
            "293 − 80 gives the part for the debt."
          ],
          solution: "1. 48 × $293 = **$14,064**\n2. $14,064 − $12,000 = **$2,064**\n3. 72 × $213 = $15,336, and $15,336 − $12,000 = **$3,336**\n4. $3,336 − $2,064 = **$1,272**\n5. $12,000 × 0.08 ÷ 12 = $80, and $293 − $80 = **$213**"
        },
        quiz: [
          {
            ask: "Which number should you compare between two loans of the same length?",
            options: [
              { text: "The monthly payment only", why: "It hides fees and, with different lengths, the time." },
              { text: "The APR", right: true, why: "It puts interest and most fees into one yearly number. Then look at the total too." },
              { text: "The name of the bank", why: "A big name can be expensive. Credit unions are often cheaper." }
            ]
          },
          {
            ask: "You have a loan at 9% and get $500 extra. When does it save the most?",
            options: [
              { text: "Now, if it goes to the principal", right: true, why: "Every dollar you don't owe costs no interest for the whole rest of the time." },
              { text: "In the last month", why: "Then almost all interest is already paid." },
              { text: "It's always the same", why: "The earlier, the more months without interest on those $500." }
            ]
          },
          {
            ask: "What does it mean to co-sign?",
            options: [
              { text: "You confirm that you know the person", why: "That would be a reference." },
              { text: "You pay half", why: "The lender can ask you for everything." },
              { text: "You owe the full amount if the other person doesn't pay", right: true, why: "It's also on your credit report, and late payments hurt your score." }
            ]
          }
        ],
        project: {
          title: "Compare three real loans",
          brief: ["Choose something people often borrow for, such as a used car for $10,000, and find out what the money really costs. You don't have to apply for anything."],
          steps: [
            "Look up rates at one bank, one credit union and one online lender.",
            "Write down APR, term, fees, and whether paying early costs anything.",
            "Calculate the monthly payment and the total for 3 and for 5 years. The sliders above help.",
            "Add a fourth row: saving the same monthly amount first and paying cash. How long would it take?",
            "Look for *prequalification*, which shows a rate without a hard inquiry.",
            "Write two sentences on which way you'd choose and why."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 4.4
      {
        id: "debt-plan",
        title: "Get out of debt with a plan",
        goal: "Put every debt in order, choose a method and know the month when you'll be free.",
        minutes: 40,
        words: ["debt", "avalanche", "snowball", "debt-free", "payoff", "consolidation", "collector", "balance transfer", "credit counseling", "bankruptcy"],
        explain: [
          "Debt feels like fog. The first step is to turn on the light: one table with every debt. After that, it's arithmetic and patience.",
          "| Debt | Balance | Rate | Minimum | Interest per month |\n|---|---|---|---|---|\n| Store card | $900 | 18% | $35 | $13.50 |\n| Credit card | $2,400 | 27% | $80 | $54.00 |\n| Car loan | $5,000 | 7% | $100 | $29.17 |",
          "`interest per month = balance × rate ÷ 12`",
          "### The plan",
          "1. **Stop adding.** Put the cards away while you pay them off.\n2. **Pay every minimum** automatically. Late fees and bad marks help nobody.\n3. **Keep a small starter fund**, so a flat tire doesn't go on the card.\n4. **Send everything extra to one debt.** Not a bit to each.\n5. **When it's gone, roll its payment** into the next one. The amount you pay stays the same, but it hits harder every time.",
          "### Which one first?",
          "- **Avalanche:** the highest *rate* first. It always costs the least.\n- **Snowball:** the smallest *balance* first. You get an early win, and studies show that this keeps many people going.",
          "The best method is the one you finish. When the difference is small, take the one that motivates you.",
          "### Tools that can help",
          "- **Ask for a lower rate.** Call the card company. A good payment history often works.\n- **Balance transfer:** move the debt to a card with 0% for 12 to 21 months. It costs 3 to 5% once, and it only helps if you're done before the time ends.\n- **Consolidation loan:** one loan with a lower rate for all cards. It's dangerous if you fill the empty cards again.\n- **Nonprofit credit counseling**, for example through nfcc.org. They can arrange lower rates.",
          "### When it's serious",
          "If you can't pay the minimums, call *before* you miss a payment, and ask for hardship help. First come food, housing, power and the way to work. Federal student loans have plans that depend on your income.",
          "Debt collectors have to follow the law. They may not threaten you, lie, or call at night. Ask for the debt **in writing** before you pay anything, because old and wrong debts are common. Be careful with *debt settlement* companies that want money first and tell you to stop paying. **Bankruptcy** is a legal way out when nothing else works. It has hard consequences, so talk to a lawyer or legal aid."
        ],
        why: "Every dollar of interest is a dollar that pays for your past. After the last payment, the whole monthly amount is suddenly yours, and you already know how to live without it.",
        demo: {
          text: "The three debts from the table. The minimums add up to $215. How much can you add?",
          explorer: {
            sliders: [m.cash("extra", "Extra per month", 0, 600, 10, 150)],
            chart: ({ extra }) => {
              const order = (by) => m.payOff([...debts].sort(by), extra);
              const [avalanche, snowball, slow] = [order((a, b) => b.rate - a.rate), order((a, b) => a.balance - b.balance), m.payOff([...debts].sort((a, b) => b.rate - a.rate))];
              return {
                x: { label: "Months", max: slow.months }, y: { label: "All debts together", unit: "$", max: 10000 },
                lines: [{ name: "Avalanche", points: [...avalanche.points, [slow.months, 0]] }, { name: "Snowball", points: [...snowball.points, [slow.months, 0]] }, { name: "Nothing extra", points: slow.points, color: "quiet" }]
              };
            },
            reads: ({ extra }) => {
              const [avalanche, snowball] = [m.payOff([...debts].sort((a, b) => b.rate - a.rate), extra), m.payOff([...debts].sort((a, b) => a.balance - b.balance), extra)];
              return [["Debt-free, avalanche", m.span(avalanche.months)], ["Interest, avalanche", usd(avalanche.interest)], ["Debt-free, snowball", m.span(snowball.months)], ["Interest, snowball", usd(snowball.interest)]];
            },
            say: ({ extra }) => { const [none, now] = [0, extra].map((one) => m.payOff([...debts].sort((a, b) => b.rate - a.rate), one)); return extra ? `${usd(extra)} extra makes you free **${none.months - now.months} months earlier** and saves **${usd(none.interest - now.interest)}** of interest.` : "Even without extra money, rolling the payments helps. Now add something."; }
          },
          notes: [
            "The two methods are close here. The extra amount matters much more than the order.",
            "In all lines, the payment of a finished debt rolls into the next one.",
            "$50 extra is already worth a lot. Look for it in your budget."
          ]
        },
        practice: {
          text: "Make Maya's plan. She owes $2,600 at 24% (minimum $75), $7,400 at 8% ($240) and $14,000 at 5.5% ($150).",
          steps: [
            { task: "How much interest does each debt cost her this month?", answer: "Card: `2,600 × 0.24 ÷ 12 = 52`. Car: `7,400 × 0.08 ÷ 12 = 49.33`. Student loan: `14,000 × 0.055 ÷ 12 = 64.17`. Together **$165.50**." },
            { task: "Which debt comes first with the avalanche, and which with the snowball?", answer: "Both times the **card**: it has the highest rate *and* the smallest balance. Then there's nothing to argue about." },
            { task: "After the cuts in her [budget](#/lesson/financial-literacy/budget), she has $400 extra. How much goes to the card every month?", answer: "$75 + $400 = **$475**. The card is gone after **6 months**, and she pays about $182 in interest." },
            { task: "What does she do with the $475 after that?", answer: "First the emergency fund, up to three months. Then she decides between extra payments on the car loan at 8% and investing. The habit stays, only the target changes." },
            { task: "She could move the $2,600 to a card with 0% for 15 months, with a fee of 3%. Is it worth it?", answer: "The fee is `2,600 × 0.03 = 78` dollars, and she'd save about $182 in interest. So **yes, about $100 better**, if she really pays it off and leaves the old card empty." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "Use the three debts from the table: **$900 at 18%**, **$2,400 at 27%** and **$5,000 at 7%**. Round to cents."
          ],
          fields: [
            { label: "Interest per month on the $900", unit: "dollars", answer: 13.5, help: "Balance × rate ÷ 12." },
            { label: "Interest per month on the $2,400", unit: "dollars", answer: 54, help: "Balance × rate ÷ 12." },
            { label: "Interest per month on the $5,000", unit: "dollars", answer: 29.17, margin: 0.01, help: "Balance × rate ÷ 12." },
            { label: "Avalanche: balance of the debt that comes first", unit: "dollars", answer: 2400, help: "Look at the rate, not at the balance." },
            { label: "Interest per year if the $2,400 is never paid down", unit: "dollars", answer: 648, help: "12 months of interest." }
          ],
          hints: [
            "18% is 0.18. So 900 × 0.18 ÷ 12.",
            "27% is the highest of the three rates.",
            "54 × 12 gives the year."
          ],
          solution: "1. $900 × 0.18 ÷ 12 = **$13.50**\n2. $2,400 × 0.27 ÷ 12 = **$54**\n3. $5,000 × 0.07 ÷ 12 = **$29.17**\n4. The highest rate is 27%, so the **$2,400** come first\n5. $54 × 12 = **$648**"
        },
        quiz: [
          {
            ask: "You have $200 extra a month and four debts. What do you do with it?",
            options: [
              { text: "$50 to each, that's fair", why: "Fair, but slow. No debt disappears soon, and no payment gets free." },
              { text: "All of it to one debt, minimums on the others", right: true, why: "The first one is gone quickly, and then its payment joins in." },
              { text: "All of it to the biggest debt", why: "The biggest isn't always the most expensive. Look at the rate, or take the smallest for a quick win." }
            ]
          },
          {
            ask: "A company says: *Stop paying your cards, pay us $400 a month, we'll cut your debt in half.* What do you do?",
            options: [
              { text: "Sign, half is a lot", why: "Meanwhile late fees and interest pile up, your score falls, and you may be sued. Nobody can guarantee a result." },
              { text: "Send the money and see what happens", why: "Many people paid for months and got nothing." },
              { text: "Say no and call a nonprofit credit counselor", right: true, why: "They look at your whole situation, and the first talk is usually free." }
            ]
          },
          {
            ask: "A collector calls about a debt you don't remember. What's the first step?",
            options: [
              { text: "Ask for proof in writing and pay nothing yet", right: true, why: "The debt can be wrong, already paid or too old. Even a small payment can start the clock again in some states." },
              { text: "Pay a little to show good will", why: "That can make an old debt collectible again." },
              { text: "Give them your bank account number", why: "Never on the phone. It could also be a scam." }
            ]
          }
        ],
        project: {
          title: "Debt and credit plan",
          brief: [
            "Make a plan with a date on which you'll be free. If you have no debt, great: make Maya's plan and write down the rules that keep you there.",
            "You need this page again for the final plan."
          ],
          steps: [
            "List every debt with balance, rate, minimum and due date.",
            "Calculate the interest per month for each one and mark the most expensive.",
            "Decide how much extra you can pay. Take it from your budget.",
            "Choose avalanche or snowball, and write one sentence why.",
            "Work out the month you'll be done with each debt, in a spreadsheet or with the sliders.",
            "Call one card company and ask for a lower rate. Write down what they say.",
            "Draw a chart of the total and hang it up. Color in every $100 you pay off.",
            "Write down your rules for credit from now on: when you use it, and when never."
          ]
        }
      }
    ]
  });
})();
