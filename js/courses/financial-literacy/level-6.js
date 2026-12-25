// level-6.js = Financial Literacy, level 6: Invest for the long run.
// Limits such as the most you can put into a 401(k) come from money-facts.js.
(() => {
  const { money: m, moneyFacts: f, lessonChart: chart } = MB;
  const usd = m.dollars;

  // Money that grows by a steady rate, with one crash in the year you choose
  const withCrash = ({ start = 0, monthly, rate, years, crash, when }) => {
    const points = [[0, start]];
    for (let year = 1; year <= years; year++) {
      let balance = points[year - 1][1];
      for (let month = 0; month < 12; month++) balance = balance * (1 + rate / 1200) + monthly;
      points.push([year, year === when ? balance * (1 - crash / 100) : balance]);
    }
    return points;
  };

  MB.addLevel("financial-literacy", {
    title: "Invest for the long run",
    text: "What stocks, bonds and funds really are, why low costs win, how to use retirement accounts and free money from your employer, and how to stay calm when prices fall.",
    skills: ["Explaining risk and return", "Choosing low-cost index funds", "Using a 401(k), an IRA and employer matches", "Telling investing from gambling", "Writing an investing policy"],
    project: "investing-plan",
    lessons: [
      // ------------------------------------------------------------ LESSON 6.1
      {
        id: "investing-basics",
        title: "What investing really is",
        goal: "Explain stocks, bonds, risk and time in your own words, and know when you're ready to invest.",
        minutes: 40,
        words: ["investing", "invest", "stock", "stocks", "bond", "bonds", "risk", "return", "crash", "dividend", "diversification", "market"],
        explain: [
          "Investing means you own something that can earn money, and you give it time. It isn't a trick, and it isn't only for the rich. You can start with $10.",
          "| What | What you own | Where the money comes from | Risk |\n|---|---|---|---|\n| **Stock** | A small piece of a company | The company grows, and some pay out profit (*dividends*) | High in the short run |\n| **Bond** | A loan to a government or company | Interest, and your money back at the end | Lower |\n| **Fund** | Hundreds or thousands of stocks or bonds at once | All of them together | Depends on what's inside |\n| **Cash** | Savings account | Interest | Safe, but inflation eats it |",
          "### Return and risk belong together",
          "Over about a hundred years, US stocks have returned around **10% a year** on average, or about 7% after inflation. But almost no single year looks like the average. Between 2007 and 2009, stock prices fell by more than half. Later they passed their old high. Nobody can promise that the future will look the same.",
          "**Risk** means two things: prices swing, and a single company can disappear forever. Time helps against the first one, because you can wait. **Diversification**, owning very many companies, helps against the second.",
          "### Losses weigh more",
          "If $100 falls by 50%, you have $50. To get back to $100, you need **+100%**, not +50%.",
          chart({
            title: "Gain needed after a loss",
            x: { label: "Loss", unit: "%", max: 60 }, y: { label: "Gain needed to get back", unit: "%", max: 150 },
            lines: [{ name: "Gain needed", of: (loss) => loss / (100 - loss) * 100 }]
          }),
          "So don't invest money that you may have to take out at a bad moment.",
          "### Are you ready?",
          "1. You have a starter fund, better three months of needs.\n2. Debts with a high rate are gone.\n3. You won't need the money for **at least five years**, better ten.",
          "One exception: if your employer adds money to your retirement account, take that first. Lesson 3 of this level explains it."
        ],
        why: "Saving protects you, investing builds wealth. $200 a month under the mattress is $96,000 after 40 years. At 7%, it's about $525,000. Without knowing why prices fall, though, many people sell at the worst moment and lose exactly this advantage.",
        safety: "All investments can lose value, and past returns don't guarantee future ones. This course teaches how things work. It doesn't recommend a certain investment to you.",
        demo: {
          text: "A crash comes for sure, only nobody knows when. Move it to an early and to a late year.",
          explorer: {
            sliders: [
              m.cash("monthly", "Invested per month", 25, 1000, 25, 200),
              m.percent("rate", "Growth in normal years", 3, 10, 0.5, 7),
              m.percent("crash", "Size of the crash", 0, 60, 5, 50),
              m.count("when", "Year of the crash", 1, 30, 1, 5)
            ],
            chart: ({ monthly, rate, crash, when }) => {
              const calm = m.grow({ monthly, rate, years: 30 });
              return { x: { label: "Years", max: 30 }, y: { label: "Value", unit: "$", max: m.top(m.last(calm)) }, lines: [{ name: "With the crash", points: withCrash({ monthly, rate, years: 30, crash, when }) }, { name: "Without a crash", points: calm, color: "quiet" }, { name: "Paid in", points: [[0, 0], [30, monthly * 360]] }] };
            },
            reads: ({ monthly, rate, crash, when }) => [["Paid in", usd(monthly * 360)], ["With the crash", usd(m.last(withCrash({ monthly, rate, years: 30, crash, when })))], ["Without a crash", usd(m.last(m.grow({ monthly, rate, years: 30 })))]],
            say: ({ when }) => (when <= 10 ? "An early crash does little damage: not much was invested yet, and you keep buying at low prices." : when >= 25 ? "A late crash hurts. That's why people move part of their money to safer places a few years before they need it." : "In the middle, you still have time to recover, if you don't sell.")
          },
          notes: [
            "Here, prices never bounce back faster after the crash. In the past, they often did.",
            "The person in the chart kept paying in. That's the hard part, and it's what makes the difference.",
            "Real markets don't grow evenly. Good and bad years come in no order at all."
          ]
        },
        practice: {
          text: "Think like an investor.",
          steps: [
            { task: "You need the money for a house in two years. Stocks or savings?", answer: "**Savings.** Two years are too short to wait out a crash." },
            { task: "$1,000 falls by 20% and then rises by 20%. Where are you?", answer: "`1,000 × 0.8 = 800`, then `800 × 1.2 = 960`, so **$960**. The same percentage up isn't enough." },
            { task: "What's safer: $5,000 in the stock of one famous company, or in a fund with 3,000 companies?", answer: "The **fund**. Famous companies have gone bankrupt before. If one of 3,000 does, you hardly notice." },
            { task: "Prices have fallen by 25%, and the news says it'll get worse. You need the money in 25 years. What do you do?", answer: "**Nothing**, and keep paying in. If you sell, the loss becomes final. If you buy now, you get more shares for the same money." },
            { task: "Maya has $2,600 on a card at 24%. Should she invest $200 a month?", answer: "Paying off the card is like a **certain gain of 24%**. No investment offers that. The only thing before it is the match from her employer." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "**Part 1:** You have $10,000 in stocks. They fall by **40%**. How much is left, and what gain do you need to get back to $10,000?",
            "**Part 2:** You have $5,000. In the first year it rises by 20%, in the second it falls by 10%."
          ],
          fields: [
            { label: "Part 1: what's left", unit: "dollars", answer: 6000, help: "60% of $10,000." },
            { label: "Part 1: gain you need, in dollars", unit: "dollars", answer: 4000, help: "$10,000 − what's left." },
            { label: "Part 1: gain you need, one decimal", unit: "percent", answer: 66.7, margin: 0.1, help: "Gain in dollars ÷ what's left × 100." },
            { label: "Part 2: value after two years", unit: "dollars", answer: 5400, help: "First × 1.2, then × 0.9." }
          ],
          hints: [
            "After the fall, everything is calculated from the smaller amount.",
            "4,000 ÷ 6,000 × 100 gives the percentage.",
            "After the first year of part 2, you have 6,000 dollars."
          ],
          solution: "1. $10,000 × 0.6 = **$6,000**\n2. $10,000 − $6,000 = **$4,000**\n3. 4,000 ÷ 6,000 × 100 = **66.7%**\n4. $5,000 × 1.2 = $6,000, and $6,000 × 0.9 = **$5,400**"
        },
        quiz: [
          {
            ask: "What do you own when you buy a stock?",
            options: [
              { text: "A loan to the company", why: "That's a bond." },
              { text: "A small piece of the company", right: true, why: "You take part in its success and in its failure." },
              { text: "A ticket that wins if the price rises", why: "It can feel like that. But behind the price is a real company that earns money or doesn't." }
            ]
          },
          {
            ask: "Which risk does a fund with thousands of companies take away?",
            options: [
              { text: "That one bankrupt company ruins you", right: true, why: "Each single company is only a tiny part. The swings of the whole market stay." },
              { text: "That prices fall", why: "If the whole market falls, the fund falls too." },
              { text: "Inflation", why: "Stocks have often beaten inflation over long times, but no fund makes it disappear." }
            ]
          },
          {
            ask: "When should you start investing in stocks?",
            options: [
              { text: "When prices have stopped falling", why: "Nobody can see that moment while it's happening." },
              { text: "When you have $10,000", why: "Many funds accept small amounts. Time counts more than size." },
              { text: "When you have a cushion, no expensive debt, and more than five years", right: true, why: "Then no emergency forces you to sell at a bad moment." }
            ]
          }
        ],
        project: {
          title: "Ten years of history",
          brief: ["Look at what the market did in the past, so that the next crash doesn't surprise you."],
          steps: [
            "Find a chart of a broad US stock index for the last 30 years.",
            "Mark the three biggest falls. Write down how deep they were and how long it took to get back.",
            "Imagine you'd invested $10,000 right before the worst one. What would the lowest value have been?",
            "Write down honestly what you would have done.",
            "Do the same for one single company that no longer exists.",
            "Finish the sentence: *When prices fall by 30%, I will …*"
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 6.2
      {
        id: "index-funds",
        title: "Index funds: own everything, pay little",
        goal: "Understand what's in an index fund, read its costs, and see what fees do in 40 years.",
        minutes: 35,
        words: ["index fund", "index", "etf", "mutual fund", "expense ratio", "fees", "s&p 500", "target-date fund", "broker", "diversified", "passive"],
        explain: [
          "Which company will do best in the next 30 years? Nobody knows. An **index fund** doesn't try to find out. It buys all of them, or the 500 biggest, and copies the market. If a company gets big, you own more of it. If it fails, it drops out.",
          "That sounds like giving up. But over 15 years, about **nine out of ten** professional US stock funds that try to beat the big index do worse than it. The main reason is cost.",
          "### The number to look for",
          "The **expense ratio** is what the fund takes every year from *everything* you have in it. You never get a bill. It just grows a little less.",
          "| Fund | Expense ratio | Cost per year on $20,000 |\n|---|---|---|\n| Broad index fund | 0.05% | $10 |\n| Many managed funds | 1% | $200 |",
          "$190 difference sounds harmless. Over a lifetime it isn't, because the money that's gone can't grow. $300 a month for 40 years at 7% becomes about **$787,000**. With 1% less a year, it's about **$597,000**. One percent costs you almost a quarter.",
          "### Words you'll see",
          "- **Mutual fund:** bought directly from a fund company, priced once a day.\n- **ETF:** the same idea, but traded like a stock. Many brokers sell parts of a share, so you can start with a few dollars.\n- **Total market fund:** thousands of US companies. **International fund:** companies in the rest of the world. **Bond index fund:** thousands of bonds.\n- **Target-date fund:** you choose the year you'll retire, such as 2070. It holds stocks and bonds and gets more careful as the year comes closer. One fund, and you're done. Check its expense ratio too.",
          "### How do you buy one?",
          "1. Open an account at a big, well-known broker. Check it at brokercheck.finra.org.\n2. Choose the kind of account. For retirement, the next lesson shows the best ones.\n3. Move money in and buy the fund. Money that only lies in the account isn't invested yet. Many beginners miss this step.\n4. Set up an automatic purchase every month, and look at it rarely.",
          "Brokers are usually members of SIPC, which protects you if the *broker* fails. Nobody protects you against falling prices."
        ],
        why: "You can't control what the market does. You can control what you pay, how widely you spread your money and how long you stay. Index funds get all three right.",
        demo: {
          text: "The same payments, the same market, different fees.",
          explorer: {
            sliders: [m.cash("monthly", "Invested per month", 25, 1000, 25, 300), m.years("years", "Time", 5, 45, 1, 40), m.percent("fee", "Yearly fee of the expensive fund", 0.1, 2.5, 0.1, 1)],
            chart: ({ monthly, years, fee }) => {
              const cheap = m.grow({ monthly, rate: 7 - 0.05, years });
              return { x: { label: "Years", max: years }, y: { label: "Value", unit: "$", max: m.top(m.last(cheap)) }, lines: [{ name: "Fee 0.05%", points: cheap }, { name: `Fee ${fee}%`, points: m.grow({ monthly, rate: 7 - fee, years }) }, { name: "Paid in", points: [[0, 0], [years, monthly * 12 * years]], color: "quiet" }] };
            },
            reads: ({ monthly, years, fee }) => { const [a, b] = [0.05, fee].map((one) => m.last(m.grow({ monthly, rate: 7 - one, years }))); return [["With 0.05%", usd(a)], [`With ${fee}%`, usd(b)], ["Gone to fees", usd(a - b)]]; },
            say: ({ monthly, years, fee }) => { const [a, b] = [0.05, fee].map((one) => m.last(m.grow({ monthly, rate: 7 - one, years }))); return `The expensive fund costs you **${Math.round((a - b) / a * 100)}%** of what you could have had.`; }
          },
          notes: [
            "Both funds earn 7% before fees here. Real markets go up and down.",
            "The lines stay close for ten years. That's why hardly anybody notices.",
            "An adviser who takes 1% a year costs the same again, on top of the fund."
          ]
        },
        practice: {
          text: "Read fund data like a professional.",
          steps: [
            { task: "A fund has an expense ratio of 0.75%. What does it cost a year on $8,000?", answer: "`8,000 × 0.0075 = 60`, so **$60** a year. It grows with your balance." },
            { task: "Fund A was up 41% last year, fund B 12%. Which one do you buy?", answer: "Not enough information. Last year's winner is often not next year's. Ask instead: *What's inside, how widely is it spread, and what does it cost?*" },
            { task: "Someone owns five different funds that all copy the 500 biggest US companies. Is that well spread?", answer: "No. It's the **same 500 companies five times**. One total market fund and one international fund would be spread more widely." },
            { task: "You moved $500 to your broker a year ago, and it's still $500. What happened?", answer: "It was probably never invested. After the transfer, you still have to **buy the fund**, or set up an automatic purchase." },
            { task: "What does a target-date fund 2070 do in 2065?", answer: "It has moved a large part from stocks to bonds, because the money is needed soon." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "You have **$20,000** in a fund. Compare an expense ratio of **0.05%** with **1%**.",
            "Then look at spreading: you have **$10,000** in an index fund with 500 companies. Assume all have the same weight. One goes bankrupt and is worth nothing."
          ],
          fields: [
            { label: "Yearly cost at 0.05%", unit: "dollars", answer: 10, help: "$20,000 × 0.0005." },
            { label: "Yearly cost at 1%", unit: "dollars", answer: 200, help: "$20,000 × 0.01." },
            { label: "How many times more expensive", unit: "times", answer: 20, help: "Divide one by the other." },
            { label: "What the bankruptcy costs you", unit: "dollars", answer: 20, help: "$10,000 ÷ 500." }
          ],
          hints: [
            "0.05% is 0.05 ÷ 100 = 0.0005.",
            "200 ÷ 10 tells you how many times more.",
            "Each company is 1/500 of your money."
          ],
          solution: "1. $20,000 × 0.0005 = **$10**\n2. $20,000 × 0.01 = **$200**\n3. 200 ÷ 10 = **20 times**\n4. $10,000 ÷ 500 = **$20**\n\nIn a real index, big companies weigh more than small ones, so one of the biggest would cost you more than $20."
        },
        quiz: [
          {
            ask: "Why do most managed funds do worse than the index over a long time?",
            options: [
              { text: "The managers don't try", why: "They're smart and work hard. But they mostly trade against each other." },
              { text: "Their higher costs eat the difference", right: true, why: "Before costs, the average fund is about as good as the market. After costs, it has to be worse." },
              { text: "They aren't allowed to buy good stocks", why: "They are. But nobody knows for sure which ones will be good." }
            ]
          },
          {
            ask: "What does an expense ratio of 0.05% mean?",
            options: [
              { text: "You pay $5 when you buy", why: "It isn't a fee for buying. It's taken every year." },
              { text: "The fund grows by 0.05%", why: "It's what the fund costs, not what it earns." },
              { text: "Each year, 50 cents of every $1,000 go to the fund company", right: true, why: "`1,000 × 0.0005 = 0.50`." }
            ]
          },
          {
            ask: "You want one simple investment for retirement and don't want to think about it. What fits?",
            options: [
              { text: "A low-cost target-date fund", right: true, why: "It's spread widely and gets more careful by itself as the date comes closer." },
              { text: "The three stocks everybody is talking about", why: "That's three companies instead of thousands." },
              { text: "A savings account", why: "Safe, but over 40 years it hardly beats inflation." }
            ]
          }
        ],
        project: {
          title: "Compare three real funds",
          brief: ["Look at three funds the way a professional does. You don't have to buy anything."],
          steps: [
            "Find a total US market index fund, an international index fund and a target-date fund for the year you turn 65.",
            "Write down for each: expense ratio, number of companies or bonds, the ten biggest, the smallest amount to start.",
            "Calculate the yearly cost on $10,000.",
            "Find a managed stock fund and compare its cost.",
            "Read the page about risks in one *prospectus*. Write down two sentences in your own words.",
            "Explain to someone in one minute why cheap can be better here."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 6.3
      {
        id: "retirement-accounts",
        title: "Retirement accounts and free money",
        goal: "Use a 401(k), an IRA and every match you can get, in the right order.",
        minutes: 45,
        words: ["401(k)", "401k", "ira", "roth", "traditional", "match", "retirement", "vesting", "rollover", "saver's match", "contribution", "403(b)"],
        explain: [
          "A 401(k) or an IRA isn't an investment. It's a **box with tax advantages**, and you put investments such as index funds *into* it. Many people think they're invested because they have the box.",
          `| | 401(k), 403(b) | IRA |\n|---|---|---|\n| Where | Through your employer | You open it yourself at a broker |\n| Most you can put in, ${f.year}, under 50 | ${usd(f.limit401k)} | ${usd(f.limitIra)} |\n| Match from the employer | Often | No |\n| Choice of funds | What the plan offers | Almost everything |`,
          "### The match: take it all",
          "Many employers add money when you do. A typical offer is: *100% of what you put in, up to 4% of your pay.* Put in $100, and $100 more appears. No investment in the world gives you that. If you put in less than the full amount, you give away part of your pay.",
          "Ask about **vesting**: how long you have to stay until the match really belongs to you. Your own payments always belong to you.",
          "### Traditional or Roth?",
          "- **Traditional:** no income tax today, but tax when you take the money out.\n- **Roth:** you pay tax today, and in retirement everything comes out tax-free, the growth too.",
          `Do you expect a higher tax rate later than now? Then Roth is usually better. That's true for many people at the start of their career. If your rate is very high today, traditional often wins. Not sure? Use both. With a high income (from ${usd(f.rothFrom)} for a single person in ${f.year}) you can put less or nothing directly into a Roth IRA.`,
          "To put money into an IRA, you need income from work, but a summer job is enough. Parents can open one for a working teenager.",
          `### New in ${f.year}: the Saver's Match`,
          `The government now adds **50% of up to $2,000** that you save for retirement, so up to **$1,000 a year**. A single person gets the full match up to an income of ${usd(f.matchFull)}, and part of it below ${usd(f.matchNone)}. You have to be 18 or older, not a full-time student, and nobody may claim you as a dependent. You ask for it with your tax return on Form 8880-A. Check irs.gov for the current rules and for which accounts count.`,
          "### Don't touch it",
          "If you take money out before 59½, you usually pay income tax **and a 10% penalty**. There are exceptions, and what you *paid into* a Roth IRA can come out at any time. When you change jobs, move the old account to the new plan or an IRA with a **direct rollover**. Never have the check sent to you to spend.",
          "### The order",
          "1. 401(k) up to the full match\n2. Pay off expensive debt, build the emergency fund\n3. HSA, if you have one, and a Roth or traditional IRA\n4. More into the 401(k)\n5. A normal broker account for everything beyond that",
          "A good long-term target is **15%** of your pay, including the match. Start with what works, and go up by 1% with every raise."
        ],
        why: "Maya's 4% and the match are $296 a month together. At 7% a year on average, that could be around $830,000 when she's 65. And after the tax she saves, less than half of the $296 comes out of her paycheck. The best time to understand these boxes is your first real job.",
        demo: {
          text: "What the match does over a working life. The salary stays the same here to keep it simple.",
          explorer: {
            sliders: [
              m.cash("salary", "Salary per year", 20000, 120000, 1000, 44000),
              m.percent("own", "You put in", 0, 15, 1, 4),
              m.percent("match", "Employer matches up to", 0, 8, 1, 4),
              m.years("years", "Time", 5, 45, 1, 40)
            ],
            chart: ({ salary, own, match, years }) => {
              const [mine, both] = [own, own + Math.min(own, match)].map((part) => m.grow({ monthly: salary * part / 1200, rate: 7, years }));
              return { x: { label: "Years", max: years }, y: { label: "Value", unit: "$", max: m.top(Math.max(1000, m.last(both))) }, lines: [{ name: "With the match", points: both }, { name: "Only your part", points: mine }] };
            },
            reads: ({ salary, own, match, years }) => [["You, per month", usd(salary * own / 1200)], ["Employer, per month", usd(salary * Math.min(own, match) / 1200)], ["Value at the end", usd(m.last(m.grow({ monthly: salary * (own + Math.min(own, match)) / 1200, rate: 7, years })))]],
            say: ({ salary, own, match }) => (own < match ? `**You're giving away ${usd(salary * (match - own) / 100)} a year.** Raise your part to ${match}%.` : match ? "You're getting the full match. Everything above it still helps." : "No match here. Then an IRA with cheap funds is a good first place.")
          },
          notes: [
            "Calculated with 7% a year on average and a match of 100%.",
            "Real employers have different rules, such as 50% up to 6%. Ask for the *plan summary*.",
            "The value is in future dollars. In today's money, it's much less."
          ]
        },
        practice: {
          text: "Choose the box.",
          steps: [
            { task: "Maya's employer matches 100% up to 4%. She puts in 0%. What's the first thing she should change in her finances?", answer: "Raise it to **4%**. That's $148 a month from her and $148 from the employer. It even comes before the credit card, because +100% beats 24%." },
            { task: "You're 17 and earned $3,000 in the summer. Can you put money into a Roth IRA?", answer: "Yes, up to what you earned, so **$3,000**. An adult opens it with you as a *custodial Roth IRA*. In 50 years at 7%, $1,000 becomes about $29,000." },
            { task: "You leave a job with $6,200 in the 401(k). A letter offers to pay it out. What do you do?", answer: "**Direct rollover** to an IRA or the new plan. Paid out, you'd lose the 10% penalty, income tax and decades of growth." },
            { task: "Employer: *We match 50% of what you put in, up to 6% of your pay.* You earn $50,000. How much must you put in to get everything, and what do you get?", answer: "6% of $50,000 = **$3,000** from you. The employer adds half: **$1,500**." },
            { task: `Sofia is 22, works full-time, earns $19,000 and puts $1,000 into retirement. What could the Saver's Match add in ${f.year}?`, answer: `Her income is below ${usd(f.matchFull)}, so she gets the full 50%: **$500**, if she meets the other rules.` }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "Maya earns **$44,400** a year. Her employer matches **100% up to 4%** of her pay. She chooses a traditional 401(k), so her payment lowers her taxable income. Her marginal rate is **12%**."
          ],
          fields: [
            { label: "Maya puts in 4%, per year", unit: "dollars", answer: 1776, help: "$44,400 × 0.04." },
            { label: "Her payment + the match, per year", unit: "dollars", answer: 3552, help: "The match is as high as her own 4%." },
            { label: "Match she'd lose with only 2%", unit: "dollars", answer: 888, help: "The missing 2% of her pay." },
            { label: "Federal income tax she saves with 4%", unit: "dollars", answer: 213.12, margin: 0.01, help: "Her payment × 12%." },
            { label: "How much less she takes home per year", unit: "dollars", answer: 1562.88, margin: 0.01, help: "Her payment − the tax she saves." }
          ],
          hints: [
            "44,400 × 0.04 = 1,776 dollars.",
            "With 2% she puts in 888 and gets 888. With 4%, she'd get 1,776.",
            "1,776 × 0.12 = 213.12 dollars."
          ],
          solution: "1. $44,400 × 0.04 = **$1,776**\n2. $1,776 + $1,776 = **$3,552**\n3. $1,776 − $44,400 × 0.02 = **$888**\n4. $1,776 × 0.12 = **$213.12**\n5. $1,776 − $213.12 = **$1,562.88**\n\nShe gives up about $130 a month, and $296 a month goes into her account."
        },
        quiz: [
          {
            ask: "What's the difference between a Roth IRA and an index fund?",
            options: [
              { text: "The Roth IRA pays more interest", why: "An IRA pays nothing by itself. It depends on what's inside." },
              { text: "None, both are investments", why: "Many people think so, and then their money lies in the account without being invested." },
              { text: "The IRA is the box with tax rules, the fund is what you put into it", right: true, why: "First open the box, then buy the fund inside it." }
            ]
          },
          {
            ask: "You're 21, earn $32,000 and expect to earn much more later. What often fits better?",
            options: [
              { text: "Roth, because your tax rate is low today", right: true, why: "You pay little tax now, and everything that grows comes out tax-free." },
              { text: "Traditional, because it lowers tax now", why: "It saves 12% today, but later you may pay a higher rate on a much bigger amount." },
              { text: "Neither, you're too young", why: "The early years are the most valuable ones." }
            ]
          },
          {
            ask: "Which money comes first?",
            options: [
              { text: "An extra payment on a car loan at 6%", why: "Good, but 6% is far less than 100%." },
              { text: "The full match from your employer", right: true, why: "It doubles your payment on the same day." },
              { text: "A broker account for stocks", why: "It has no tax advantage and no match. It comes last in the order." }
            ]
          }
        ],
        project: {
          title: "Open the right box",
          brief: ["Find out which retirement accounts you can use, and prepare or make the first payment. If you're too young or don't work yet, prepare the plan for your first job."],
          steps: [
            "Ask your employer for the plan summary: match, vesting, funds and their expense ratios.",
            "Calculate the percentage that gets you the full match, and what it changes in your take-home pay.",
            "Decide between Roth and traditional, and write down your reason in two sentences.",
            "Find the cheapest broad index fund or target-date fund in the plan.",
            "Set the percentage, and check your next pay stub.",
            "Look up on irs.gov if you can get the Saver's Match.",
            "Plan the next step: plus 1% on a certain date."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 6.4
      {
        id: "speculation",
        title: "Investing or gambling?",
        goal: "Test every hot tip with numbers, and understand leverage before it empties an account.",
        minutes: 35,
        words: ["speculation", "crypto", "bitcoin", "day trading", "options", "leverage", "margin", "gambling", "sports betting", "guru", "ponzi", "meme stock"],
        explain: [
          "Someone in a video shows a sports car and says: *I made $40,000 this month, and you can too.* What he doesn't show is how many people lost, and that his income comes from selling the course.",
          "**Investing** means owning something that earns money, for many years. **Speculating** means betting that someone will pay more for it soon. **Gambling** has odds that are set against you from the start. The apps look alike on purpose.",
          "| Question | Investing | Speculating |\n|---|---|---|\n| Where does the gain come from? | Companies earn profit, bonds pay interest | The next buyer pays more |\n| How long? | Many years | Hours to months |\n| What do you need? | Patience | To be right again and again, faster than professionals |",
          "### What the data says",
          "Researchers followed people in Brazil who day-traded for more than 300 days. **97% of them lost money.** Only about 1 in 100 earned more than the minimum wage. The others didn't lose because they were stupid. They traded against computers and professionals, and they paid costs on every trade.",
          "### Leverage: betting with borrowed money",
          "You have $1,000 and borrow $4,000. Now you control $5,000. If the price rises by 10%, you win $500, which is 50%. But if it falls by **20%**, your $1,000 is **completely gone**. With some products, you can lose even more than you put in.",
          "### Crypto, honestly",
          "Some people made a lot of money, and many lost a lot. Bitcoin has fallen by more than 70% several times. A coin doesn't earn profit, so its price depends only on what others will pay. It isn't insured by the FDIC, transfers can't be undone, and the field is full of scams. If you want to own some, treat it like a lottery ticket and not like a pension.",
          "### Two tests for every promise",
          "1. **Multiply it out.** *2% a week* sounds modest. In a year it's **180%**. If that were possible, the richest people on earth would be doing it.\n2. **Ask why they're telling you.** A person with a safe way to double money doesn't need your $299.",
          "A **Ponzi scheme** pays old investors with the money of new ones. The signs: steady high returns without bad months, a secret method, a reward for bringing friends, and trouble when you want your money back.",
          "### If you want to try it anyway",
          "Use at most **5%** of your investments, never borrowed money, and only after the match, the expensive debt and the emergency fund. Write down the amount that's allowed to disappear. When it's gone, stop. If betting or trading stops being fun or becomes a secret, call or text **1-800-MY-RESET** (1-800-697-3738). It's free and confidential."
        ],
        why: "One year of gambling can destroy ten years of saving. You'll see these offers every day for the rest of your life, so it pays to have an answer ready.",
        demo: {
          text: "You own $1,000. Set the leverage and see what a change in the price does to you.",
          explorer: {
            sliders: [m.count("times", "Leverage, times your own money", 1, 10, 1, 5), m.percent("change", "Price changes by", -50, 50, 1, -10)],
            chart: ({ times, change }) => {
              const own = (percent, by) => Math.max(0, 1000 * (1 + by * percent / 100));
              const places = Array.from({ length: 101 }, (_, i) => i - 50);
              return { x: { label: "Change of the price", unit: "%", min: -50, max: 50 }, y: { label: "What's left of your $1,000", unit: "$", max: m.top(1000 * (1 + times / 2)) }, lines: [{ name: `${times} times leverage`, points: places.map((one) => [one, own(one, times)]) }, { name: "Without leverage", points: places.map((one) => [one, own(one, 1)]), color: "quiet" }], marks: [{ x: change, name: "Now" }] };
            },
            reads: ({ times, change }) => [["You control", usd(1000 * times)], ["Borrowed", usd(1000 * (times - 1))], ["You have left", usd(Math.max(0, 1000 * (1 + times * change / 100)))]],
            say: ({ times }) => (times === 1 ? "Without leverage, you only lose everything if the price goes to zero." : `A fall of only **${(100 / times).toFixed(0)}%** wipes you out.`)
          },
          notes: [
            "Interest and fees for the borrowed money aren't included. They make it worse.",
            "Usually the broker sells everything automatically before zero, exactly at the lowest moment. Then you can't wait for a recovery.",
            "At 10 times, an ordinary bad day is enough."
          ]
        },
        practice: {
          text: "Test the offers.",
          steps: [
            { task: "*My trading robot makes 1% every day.* What would $1,000 be after 250 trading days?", answer: "`1,000 × 1.01^250` is about **$12,000**. After four years, it would be more than $20 million. So it's a lie." },
            { task: "A friend earns 8% every month with a private fund, without one bad month. You get $100 for each new member.", answer: "Looks like a **Ponzi scheme**: high and perfectly steady returns, and a reward for new members. Your friend may honestly believe in it. Check the seller at investor.gov, and don't pay in." },
            { task: "You own a broad index fund, and it fell by 12%. Is that gambling, since you're losing?", answer: "No. You own thousands of companies that keep earning money, and you have years to wait. A loss doesn't turn investing into gambling. A short horizon and borrowed money do." },
            { task: "You lost $200 on a sports bet and want to win it back tonight. What's happening?", answer: "It's called **chasing losses**, and it's how small losses become big ones. Close the app, tell someone, and block it for a while." },
            { task: "A 19-year-old has $4,000 in savings, no debt and wants to buy crypto. What would you say?", answer: "First the emergency fund and an index fund for the long run. If you still want to, at most 5% of your *investments*, so a small amount you could laugh about losing." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "**Part 1:** Someone promises 2% a week, 52 weeks a year. You put in $1,000. What would you have after a year? Use `1,000 × 1.02^52`.",
            "**Part 2:** You have $1,000 of your own and borrow $4,000, so you buy for $5,000. Calculate what's left of your own money after the loan is paid back."
          ],
          fields: [
            { label: "Part 1: promised value after a year", unit: "dollars", answer: 2800.33, margin: 0.005, help: "On most calculators: 1.02, then x^y, then 52, then × 1,000." },
            { label: "Part 1: promised gain in a year, whole number", unit: "percent", answer: 180, margin: 0.01, help: "Gain ÷ 1,000 × 100." },
            { label: "Part 2: left after a fall of 20%", unit: "dollars", answer: 0, help: "80% of $5,000, minus the loan." },
            { label: "Part 2: left after a fall of 10%", unit: "dollars", answer: 500, help: "90% of $5,000, minus the loan." }
          ],
          hints: [
            "1.02 multiplied by itself 52 times is about 2.80.",
            "80% of 5,000 is 4,000 dollars, exactly what you borrowed.",
            "90% of 5,000 is 4,500 dollars. Then pay back 4,000."
          ],
          solution: "1. $1,000 × 1.02^52 = **$2,800.33**\n2. ($2,800.33 − $1,000) ÷ $1,000 × 100 = **180%**\n3. $5,000 × 0.8 − $4,000 = **$0**\n4. $5,000 × 0.9 − $4,000 = **$500**\n\nThe price fell by 10%, and you lost half. Stocks have brought around 10% a year on average, so 180% isn't a good offer. It's a warning."
        },
        quiz: [
          {
            ask: "What's the clearest sign of an investment scam?",
            options: [
              { text: "A high return that's guaranteed", right: true, why: "High returns always come with risk. Whoever guarantees them is lying." },
              { text: "The price goes up and down", why: "That's normal for real investments. Perfectly steady gains are suspicious." },
              { text: "There's a fee", why: "Fees are normal, only they should be low and clear." }
            ]
          },
          {
            ask: "You bet $1,000 with 10 times leverage. How far must the price fall until your money is gone?",
            options: [
              { text: "100%", why: "That would be without leverage." },
              { text: "10%", right: true, why: "`100 ÷ 10 = 10`. Many investments move that much in a few weeks or days." },
              { text: "50%", why: "That's true for 2 times leverage." }
            ]
          },
          {
            ask: "Why do you see so many winners online?",
            options: [
              { text: "Because most people win", why: "Among people who day-traded for a long time, 97% lost in the Brazilian study." },
              { text: "Because it's easy now", why: "The app is easy. Winning isn't." },
              { text: "Because the losers don't make videos", right: true, why: "It's called *survivorship bias*. And many winners earn their money with courses and ads." }
            ]
          }
        ],
        project: {
          title: "The hot tip test",
          brief: ["Test three real offers from ads or videos, without paying a cent or typing in your data."],
          steps: [
            "Collect three posts that promise fast money.",
            "Write down for each: what's promised, by when, and what you should pay or do.",
            "Multiply the promise out to one year and to five years.",
            "Find out how the person earns money: course, link, app, new members?",
            "Look the name up at investor.gov and brokercheck.finra.org.",
            "Write your own rule for speculation: the highest amount, from which money, and when you stop.",
            "Compare on paper: $100 a month in a broad index fund for 30 years. That's your standard for every tip."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 6.5
      {
        id: "investing-plan",
        title: "Your one-page investing policy",
        goal: "Decide your mix, automate it, rebalance it, and write rules for bad days before they come.",
        minutes: 40,
        words: ["asset allocation", "rebalancing", "policy", "risk tolerance", "dollar-cost averaging", "panic", "portfolio", "bonds", "automatic"],
        explain: [
          "Professional investors write down their rules before they invest. It's called an *investment policy statement*. Yours fits on one page, and you write it on a calm day for the version of you that will be scared one day.",
          "### 1. The mix",
          "**Asset allocation**, how you split between stocks and bonds, decides more about your ups and downs than any single fund. Two questions lead you there:",
          "- *How long until I need the money?* The longer, the more stocks.\n- *How much could I lose without selling?* If a fall of 40% would make you sell, you have too many stocks, even if you're young.",
          "An old rule of thumb is `110 − your age = percent in stocks`. It's a starting point, not a law. Someone who's 25 gets 85% stocks and 15% bonds. A target-date fund does this for you.",
          "### 2. Automatic, every month",
          "Buy for the same amount on the same day, whether the news is good or bad. When prices are low, you automatically get more shares. This is called **dollar-cost averaging**. It isn't magic, but it takes your feelings out of it.",
          "### 3. Rebalance once a year",
          "If stocks rise a lot, your 80/20 becomes 88/12, and you carry more risk than you wanted. Once a year, or when you're more than 5 points off, sell a little of what's too big and buy what's too small. Better: point your new payments at what's missing. In a 401(k) or IRA this costs no tax.",
          "### 4. Rules for bad days",
          "> When the market falls by 20%, I do nothing. I read this page, check that my emergency fund is full, and keep buying on the 2nd of the month.",
          "People who sell in a crash usually miss the best days, because the best days often come right after the worst ones.",
          "### 5. Taxes in a normal account",
          "Outside of retirement accounts, you pay tax on dividends and on gains when you sell. If you hold something for **more than a year**, the rate on the gain is lower. For many people with a low income, it's even 0%. One more reason not to trade back and forth.",
          "### 6. When you'll need it",
          "About five years before a goal, move the money for it step by step into bonds and savings. What you need in the next two or three years shouldn't be in stocks at all."
        ],
        why: "The biggest danger for your investments isn't the market. It's what people do when they're afraid or greedy. A page with your own signature is a simple protection from yourself.",
        demo: {
          text: "How much could you bear? Choose your part of stocks and look at a bad crash, in which stocks halve and bonds fall by 5%.",
          explorer: {
            sliders: [m.cash("amount", "Your investments", 1000, 200000, 1000, 20000), m.percent("stocks", "Part in stocks", 0, 100, 5, 80), m.cash("monthly", "Added per month", 0, 1500, 50, 200)],
            chart: ({ amount, stocks, monthly }) => {
              const rate = (stocks * 7 + (100 - stocks) * 3) / 100, crash = (stocks * 50 + (100 - stocks) * 5) / 100;
              const calm = m.grow({ start: amount, monthly, rate, years: 30 });
              return { x: { label: "Years", max: 30 }, y: { label: "Value", unit: "$", max: m.top(m.last(calm)) }, lines: [{ name: "Crash in year 3", points: withCrash({ start: amount, monthly, rate, years: 30, crash, when: 3 }) }, { name: "Without a crash", points: calm, color: "quiet" }] };
            },
            reads: ({ amount, stocks, monthly }) => { const loss = amount * (stocks * 50 + (100 - stocks) * 5) / 10000; return [["A crash today would cost", usd(loss)], ["Left", usd(amount - loss)], ["After 30 years, about", usd(m.last(m.grow({ start: amount, monthly, rate: (stocks * 7 + (100 - stocks) * 3) / 100, years: 30 })))]]; },
            say: ({ amount, stocks }) => `Imagine reading **−${usd(amount * (stocks * 50 + (100 - stocks) * 5) / 10000)}** in your app tomorrow. Would you keep buying? If not, choose fewer stocks.`
          },
          notes: [
            "Calculated with 7% a year for stocks and 3% for bonds. These are guesses for planning, not promises.",
            "0% stocks also has a risk: over 30 years, inflation can eat most of the gain.",
            "The right mix is the one you can keep for 30 years."
          ]
        },
        practice: {
          text: "Apply the rules.",
          steps: [
            { task: "You're 30. What does the rule of thumb say?", answer: "`110 − 30 = 80`, so **80% stocks, 20% bonds**. Then adjust it to what you can bear." },
            { task: "Your target is 80/20. After a strong year, you have $17,600 in stocks and $2,400 in bonds. What's the mix now?", answer: "Together $20,000. `17,600 ÷ 20,000 = 88%`, so **88/12**. Time to rebalance." },
            { task: "How do you get back to 80/20 in this case?", answer: "The target for stocks is $16,000. Move **$1,600** from stocks to bonds, or point your next payments at bonds." },
            { task: "The market fell by 22%. A colleague says: *I'm selling everything and coming back when it's calm.* What's the problem?", answer: "They have to be right twice: when to leave and when to come back. When it feels calm again, prices have usually already risen." },
            { task: "Maya's plan: 4% + match into a target-date fund. Does she still need an investing policy?", answer: "A very short one: what she buys, when she raises the percentage, and what she does in a crash, which is nothing. Three sentences are enough." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "Your policy says **80% stocks, 20% bonds**. You have **$20,000**, exactly in this mix. Then stocks fall by **30%**, and bonds don't change.",
            "Rebalance back to 80/20 without adding new money."
          ],
          fields: [
            { label: "Stocks after the fall", unit: "dollars", answer: 11200, help: "80% of $20,000, then −30%." },
            { label: "Everything together after the fall", unit: "dollars", answer: 15200, help: "Stocks + bonds." },
            { label: "Part of stocks now, one decimal", unit: "percent", answer: 73.7, margin: 0.1, help: "Stocks ÷ everything × 100." },
            { label: "Stocks you have to buy", unit: "dollars", answer: 960, help: "80% of the new total − what you have in stocks." }
          ],
          hints: [
            "You start with 16,000 in stocks and 4,000 in bonds.",
            "16,000 × 0.7 = 11,200 dollars.",
            "The new target for stocks is 15,200 × 0.8 = 12,160 dollars."
          ],
          solution: "1. $20,000 × 0.8 = $16,000, and $16,000 × 0.7 = **$11,200**\n2. $11,200 + $4,000 = **$15,200**\n3. 11,200 ÷ 15,200 × 100 = **73.7%**\n4. $15,200 × 0.8 = $12,160, and $12,160 − $11,200 = **$960**\n\nSo you sell $960 of bonds and buy stocks while they're cheap. It feels wrong, and that's exactly why you need a rule."
        },
        quiz: [
          {
            ask: "What decides most about how much your investments swing?",
            options: [
              { text: "Which day of the month you buy", why: "Over many years, that hardly matters." },
              { text: "How you split between stocks and bonds", right: true, why: "More stocks mean more ups and downs, and so far also more growth over long times." },
              { text: "How often you look", why: "The value doesn't change by looking. Only your nerves do." }
            ]
          },
          {
            ask: "Why rebalance?",
            options: [
              { text: "To bring the risk back to what you decided", right: true, why: "On the way, you sell what got expensive and buy what got cheap, without any prediction." },
              { text: "To always have the best fund", why: "It isn't about finding winners. It's about keeping your mix." },
              { text: "Because the law requires it", why: "Nobody checks. It's your own rule." }
            ]
          },
          {
            ask: "The market falls by 25%. You need the money in 20 years. What does a good policy say?",
            options: [
              { text: "Sell and wait for better news", why: "Then the loss is real, and you'll probably miss the recovery." },
              { text: "Put everything on one stock that fell a lot", why: "That's gambling with one company." },
              { text: "Keep buying as always", right: true, why: "The same payment now buys more shares. Time does the rest." }
            ]
          }
        ],
        project: {
          title: "One-page investing policy",
          brief: ["Write the page that will guide you for decades. It works for you even if you start in a few years. You need it again for your final plan."],
          steps: [
            "**Goal and time:** what's the money for, and when do you need it?",
            "**Order:** match, expensive debt, emergency fund, IRA. Where are you today?",
            "**Mix:** percent in stocks and bonds, with one sentence why.",
            "**Funds:** one to three funds with their names and expense ratios.",
            "**Payment:** amount, day of the month, and how it grows with every raise.",
            "**Rebalancing:** on which date every year, and at which difference.",
            "**Rules for bad days:** what you do at −20% and at −40%.",
            "**Speculation:** the most you allow, or none.",
            "Sign it, date it, and give a copy to someone who may remind you of it."
          ]
        }
      }
    ]
  });
})();
