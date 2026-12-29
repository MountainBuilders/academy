// level-7.js = Financial Literacy, level 7: Big decisions.
(() => {
  const { money: m } = MB;
  const usd = m.dollars;

  // What's still owed on a loan after some years
  const owed = ({ amount, rate, years, after }) => {
    const pay = m.payment({ amount, rate, years });
    let balance = amount;
    for (let month = 0; month < after * 12; month++) balance = Math.max(0, balance * (1 + rate / 1200) - pay);
    return balance;
  };
  // A new car loses about 20% of its price in the first year and about 15% of what's left in every later year
  const carValue = (price, year) => (year === 0 ? price : price * 0.8 * 0.85 ** (year - 1));

  // Rent or buy? What each way has cost after some years. The guesses are named in the notes of the lesson
  const buyCost = ({ price, rate }, year) => {
    const loan = price * 0.9, value = price * 1.03 ** year;
    const paid = price * 0.13 + m.payment({ amount: loan, rate, years: 30 }) * 12 * year + price * 0.026 * year; // 10% down, 3% closing, 2.6% a year for taxes, insurance and repairs
    return paid - (value * 0.94 - owed({ amount: loan, rate, years: 30, after: year })); // selling costs 6%
  };
  const rentCost = ({ price, rent }, year) => {
    let paid = 0;
    for (let i = 0; i < year; i++) paid += rent * 12 * 1.03 ** i;
    return paid - price * 0.13 * (1.05 ** year - 1); // the money for the down payment stays invested and earns 5%
  };

  MB.addLevel("financial-literacy", {
    title: "Big decisions",
    text: "A car, a home, an education, a life together: a few decisions move more money than a thousand small ones. Here you calculate them before you sign.",
    skills: ["Calculating the full cost of a car", "Comparing renting and buying", "Choosing and paying for education", "Talking about money and sharing it fairly"],
    project: "money-together",
    lessons: [
      // ------------------------------------------------------------ LESSON 7.1
      {
        id: "car",
        title: "What a car really costs",
        goal: "Calculate the full cost of a car per month, and buy one without losing the negotiation.",
        minutes: 35,
        words: ["car", "depreciation", "auto loan", "dealer", "used car", "lease", "upside down", "gas", "insurance", "mechanic"],
        explain: [
          "The price on the windshield is only part of what a car costs you. The biggest cost is often one that never sends a bill: **depreciation**, the value the car loses while you own it. A new car typically loses about 20% in the first year.",
          "The full cost has five parts:",
          "- **Depreciation:** price − what you'll get for it later\n- **Interest** on the loan\n- **Insurance**\n- **Gas or electricity**\n- **Repairs, tires, registration, parking**",
          "### An example",
          "You buy a used car for $14,000, drive it for five years and sell it for $6,000. The loan costs $1,400 in interest. Insurance, gas and repairs add up to $3,840 a year.",
          "| | Five years |\n|---|---|\n| Depreciation | $8,000 |\n| Interest | $1,400 |\n| Running costs, 5 × $3,840 | $19,200 |\n| **Total** | **$28,600** |",
          "That's **$477 a month**, for a *cheap* car. For the average new one, AAA calculated about $1,070 a month in 2026.",
          "### How much car can you afford?",
          "A careful rule for loans is **20/4/10**: at least 20% down, at most 4 years, and at most 10% of your gross income for all car costs together. Many people can't keep the 10%. Then buy the cheapest car that's *reliable*, and move up later with cash.",
          "If you put little down and stretch the loan over six or seven years, the car loses value faster than the debt falls. Then you're **upside down**: you owe more than the car is worth. After an accident, you'd pay for a car that no longer exists.",
          "### How professionals buy",
          "1. Get the loan offer from a bank or credit union **before** you visit a dealer.\n2. Look for cars three to six years old. Someone else has paid for the steepest part of the loss.\n3. Check the history report, and let **your own mechanic** look at it for $100 to $200.\n4. Ask for the insurance price before you buy.\n5. Negotiate only the **out-the-door price**: everything included, with taxes and fees. Never the monthly payment.\n6. Say no to extras in the finance office, or decide on them the next day.\n7. Be ready to leave. There's always another car.",
          "**Leasing** means you pay for the most expensive years of a car and own nothing at the end. It can fit a business. For building wealth, it's usually the worst way."
        ],
        why: "For most people, a car is the second-biggest cost after housing. $250 less a month, invested for 30 years at 7%, is about $305,000. That's the price of a nicer logo.",
        demo: {
          text: "What the car is worth against what you still owe. Where the orange line is higher, you're upside down.",
          explorer: {
            sliders: [m.cash("price", "Price", 5000, 60000, 1000, 30000), m.percent("down", "Down payment", 0, 50, 5, 5), m.percent("rate", "APR", 0, 20, 0.5, 9), m.years("years", "Loan term", 2, 8, 1, 7)],
            chart: ({ price, down, rate, years }) => {
              const amount = price * (1 - down / 100), places = Array.from({ length: 17 }, (_, i) => i / 2);
              return { x: { label: "Years", max: 8 }, y: { label: "Dollars", unit: "$", max: m.top(price) }, lines: [{ name: "Value of the car", points: Array.from({ length: 9 }, (_, i) => [i, carValue(price, i)]) }, { name: "Still owed", points: places.map((one) => [one, one >= years ? 0 : owed({ amount, rate, years, after: one })]) }] };
            },
            reads: ({ price, down, rate, years }) => { const amount = price * (1 - down / 100), pay = m.payment({ amount, rate, years }); return [["Payment per month", usd(pay)], ["Interest in total", usd(pay * years * 12 - amount)], ["Car after 5 years", usd(carValue(price, 5))]]; },
            say: ({ price, down, rate, years }) => { const amount = price * (1 - down / 100); const under = [1, 2, 3, 4, 5, 6, 7].filter((one) => one < years && owed({ amount, rate, years, after: one }) > carValue(price, one)); return under.length ? `**Upside down** for about ${m.span(under.pop() * 12)}. If you had to sell or lost the car, you'd still pay.` : "You always owe less than the car is worth. Good."; }
          },
          notes: [
            "The value follows a typical curve for a new car: −20% in the first year, then −15% a year. Used cars lose more slowly.",
            "Try 20% down and 4 years, the first two parts of the 20/4/10 rule.",
            "The payment gets higher, but the interest falls sharply."
          ]
        },
        practice: {
          text: "Prepare for the dealer.",
          steps: [
            { task: "A new car costs $36,000 and is worth $28,800 after a year. What did it lose, per month?", answer: "$7,200 in a year, so **$600 a month**, before gas or insurance." },
            { task: "The dealer asks: *What monthly payment are you looking for?*", answer: "*Let's talk about the out-the-door price first. I already have a loan offer from my bank.* Then they can beat its APR if they want." },
            { task: "Your car needs a repair for $1,400 and is worth $4,000. Repair it or buy a new one with $480 a month?", answer: "$1,400 is about **three** monthly payments. If the car is otherwise fine, repair it. Don't compare the repair with the value of the car, but with the cost of the alternative." },
            { task: "In the finance office, they offer you a $2,400 extended warranty for *only $40 a month*.", answer: "Say no or *I'll think about it.* Read what it covers, compare prices, and remember that you'd pay interest on it too. Your sinking fund for repairs does the same job." },
            { task: "Maya's car costs $240 for the loan, $130 insurance and $110 gas a month. She earns $3,700 gross. What part is that?", answer: "`480 ÷ 3,700 = 13%`, above the 10% rule. In about three years, the loan is paid off. If she then keeps the car, she wins $240 a month." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "You buy a car for **$14,000**, drive it for **5 years** and **60,000 miles**, and sell it for **$6,000**. The loan costs **$1,400** in interest. Insurance, gas and repairs cost **$3,840 a year**."
          ],
          fields: [
            { label: "Depreciation", unit: "dollars", answer: 8000, help: "What you paid − what you got back." },
            { label: "Full cost of the five years", unit: "dollars", answer: 28600, help: "Depreciation + interest + five years of running costs." },
            { label: "Cost per month", unit: "dollars", answer: 476.67, margin: 0.01, help: "Divide by 60 months." },
            { label: "Cost per mile, in cents, one decimal", unit: "cents", answer: 47.7, margin: 0.1, help: "Full cost ÷ miles × 100." }
          ],
          hints: [
            "The running costs are 5 × 3,840 = 19,200 dollars.",
            "8,000 + 1,400 + 19,200 gives the full cost.",
            "28,600 ÷ 60,000 = 0.4767 dollars."
          ],
          solution: "1. $14,000 − $6,000 = **$8,000**\n2. $8,000 + $1,400 + 5 × $3,840 = **$28,600**\n3. $28,600 ÷ 60 = **$476.67**\n4. 28,600 ÷ 60,000 × 100 = **47.7 cents**\n\nA trip of 40 miles really costs about $19, not only the $5 for gas."
        },
        quiz: [
          {
            ask: "What's usually the biggest cost of a new car in the first years?",
            options: [
              { text: "Gas", why: "You feel it at every stop, but it's usually less." },
              { text: "The value it loses", right: true, why: "You only see it when you sell. That's why many people forget it." },
              { text: "Oil changes", why: "They're cheap compared with everything else." }
            ]
          },
          {
            ask: "What do you negotiate about?",
            options: [
              { text: "The price with everything included", right: true, why: "The *out-the-door price*. Then no fee can appear at the end." },
              { text: "The monthly payment", why: "Every price can be made to fit by adding months." },
              { text: "The value of your old car only", why: "What they give you there, they can take back in the price. Treat both as separate deals." }
            ]
          },
          {
            ask: "You owe $18,000 on a car worth $13,000. What's the danger?",
            options: [
              { text: "None, as long as you pay", why: "Until there's an accident, a move or a job loss." },
              { text: "The bank will take $5,000 from your account", why: "Not as long as you pay on time." },
              { text: "If the car is destroyed or you have to sell, you still owe $5,000", right: true, why: "The insurance pays what the car is worth, not what you owe. *Gap insurance* covers this, but a down payment is better." }
            ]
          }
        ],
        project: {
          title: "The true cost of your car",
          brief: ["Calculate a real car completely: yours, your family's, or one you'd like to have."],
          steps: [
            "Look up what the car costs today and what the same model costs when it's five years older.",
            "Get a real insurance price for your age and address, if you can.",
            "Calculate gas from your miles per month and the car's consumption.",
            "Add repairs, tires, registration and parking.",
            "Calculate the full cost per month and per mile.",
            "Do the same for a cheaper car and compare over ten years.",
            "Write your own rules for the next purchase, with a highest out-the-door price."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 7.2
      {
        id: "home",
        title: "Rent or buy a home?",
        goal: "Calculate what a home costs every month, what you need up front, and when buying beats renting.",
        minutes: 45,
        words: ["home", "house", "rent", "mortgage", "down payment", "closing costs", "pmi", "property tax", "escrow", "28/36", "lease", "equity"],
        explain: [
          "*Rent is thrown away money.* You'll hear this often, and it's only half true. Owners also pay money that never comes back: interest, taxes, insurance and repairs. Buying can be a great decision or an expensive mistake. It depends on the numbers and on how long you stay.",
          "### If you rent",
          "- Many landlords want an income of about three times the rent.\n- You need the first month, a deposit and often fees. Take **photos and video** of every room on the first day, and send them by email. They protect your deposit.\n- Read the lease: length, notice, who repairs what, rent increases, guests, pets.\n- Get renters insurance.",
          "### What you need to buy",
          "- **Down payment.** Some loans start at 3 to 3.5%. Below 20%, you usually pay **PMI**, an insurance for the lender, not for you.\n- **Closing costs:** 2 to 5% of the price.\n- **And still an emergency fund afterwards**, because now you're the landlord.",
          "### What it costs per month",
          "| Home for $280,000, 10% down, 6.5% for 30 years | Per month |\n|---|---|\n| Principal and interest | $1,593 |\n| Property tax | $290 |\n| Homeowners insurance | $140 |\n| PMI | $120 |\n| Repairs, 1% of the price per year | $233 |\n| **Together** | **$2,376** |",
          "The bank advertises $1,593. The real number is almost $800 higher. In the first year, about $1,365 of each payment of $1,593 is interest, so in the beginning you own very little more every month.",
          "Lenders often use the **28/36 rule**: housing at most 28% of your gross income, and all debts together at most 36%. The bank tells you the *most* you can get. That's not the same as what's good for you.",
          "### When does buying win?",
          "Buying and selling costs a lot, together around 8 to 10% of the price. You need years until that's paid back. A rough rule: buy only if you'll stay **at least five years**, have a stable income, no expensive debt and enough savings. If one of these is missing, renting is the smart choice, not the poor one.",
          "### The way to a home",
          "1. Raise your credit score and pay off expensive debt.\n2. Save in a separate bucket. Look for **first-time buyer programs** in your state.\n3. Get a **preapproval** from at least three lenders within two weeks, and compare the *Loan Estimate* page by page.\n4. Pay for your own **inspection**. It costs a few hundred dollars and can save you tens of thousands.\n5. Never skip reading. Check the *Closing Disclosure* you get three days before the signature.\n6. Wire instructions by email are a favorite of scammers. Call a number you already know before you send a cent."
        ],
        why: "It's the biggest contract most people ever sign. Half a percent less interest saves tens of thousands of dollars, and a home bought too early can keep a family short of money for years.",
        demo: {
          text: "What have you spent after some years, once you count what you'd get for the house? The lower line wins.",
          explorer: {
            sliders: [m.cash("price", "Price of the home", 100000, 800000, 10000, 280000), m.percent("rate", "Mortgage rate", 3, 9, 0.25, 6.5), m.cash("rent", "Rent for something similar", 600, 5000, 50, 1900)],
            chart: (values) => {
              const [buy, rent] = [buyCost, rentCost].map((cost) => Array.from({ length: 16 }, (_, year) => [year, cost(values, year)]));
              return { x: { label: "Years you stay", max: 15 }, y: { label: "Cost so far", unit: "$", max: m.top(Math.max(...buy.concat(rent).map((one) => one[1]))) }, lines: [{ name: "Buying", points: buy }, { name: "Renting", points: rent }] };
            },
            reads: (values) => { const { price, rate } = values; const even = Array.from({ length: 15 }, (_, i) => i + 1).find((year) => buyCost(values, year) <= rentCost(values, year)); return [["Payment, interest and principal", usd(m.payment({ amount: price * 0.9, rate, years: 30 }))], ["With taxes, insurance, repairs", usd(m.payment({ amount: price * 0.9, rate, years: 30 }) + price * 0.026 / 12)], ["Buying wins after", even ? `about ${MB.plural(even, "year")}` : "more than 15 years"]]; },
            say: (values) => { const gap = buyCost(values, 5) - rentCost(values, 5); return `If you move out after 5 years, ${gap > 0 ? "renting" : "buying"} is about **${usd(Math.abs(gap))}** cheaper.`; }
          },
          notes: [
            "The guesses behind it: 10% down, 3% closing costs, 2.6% of the price per year for taxes, insurance and repairs, 6% to sell. PMI isn't included.",
            "The home and the rent rise by 3% a year. The renter keeps the down payment invested at 5%.",
            "Change the rent. The ratio between price and rent in your city decides more than any opinion."
          ]
        },
        practice: {
          text: "Work with the numbers.",
          steps: [
            { task: "You earn $4,500 gross a month. How much housing does the 28% rule allow?", answer: "`4,500 × 0.28 = 1,260`, so **$1,260** with taxes and insurance." },
            { task: "You also pay $300 for a car and $200 for a student loan. How much housing does the 36% rule allow?", answer: "`4,500 × 0.36 = 1,620`, minus $500 of debts is **$1,120**. The smaller number counts." },
            { task: "You'll probably change cities in two years. Buy or rent?", answer: "**Rent.** Closing and selling costs would eat far more than you'd build up in two years." },
            { task: "Loan A: 6.5%, no points. Loan B: 6.25%, but $4,000 more at closing and $41 less a month. When does B pay off?", answer: "`4,000 ÷ 41 = 97.6`, so after about **98 months**, a little over 8 years. Only if you stay longer and don't refinance." },
            { task: "Your landlord wants to keep the $1,200 deposit for *scratches*. You sent a video on the first day. What do you do?", answer: "Write a letter with the video, the law of your state and a date for the refund. If nothing happens, small claims court is made for this, and you don't need a lawyer." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "A home costs **$280,000**. You pay **10%** down and **3%** closing costs. Principal and interest are **$1,593** a month, property tax **$290**, insurance **$140** and PMI **$120**. For repairs, plan **1% of the price per year**."
          ],
          fields: [
            { label: "Cash you need at the start", unit: "dollars", answer: 36400, help: "Down payment + closing costs." },
            { label: "Repairs per month", unit: "dollars", answer: 233.33, margin: 0.01, help: "1% of the price ÷ 12." },
            { label: "Full cost per month", unit: "dollars", answer: 2376.33, margin: 0.01, help: "All five parts together." },
            { label: "Gross income per month for the 28% rule", unit: "dollars", answer: 7653.57, margin: 0.05, help: "Lenders count everything except repairs. Divide it by 0.28." }
          ],
          hints: [
            "10% are 28,000 dollars, 3% are 8,400 dollars.",
            "1% of the price is 2,800 dollars a year.",
            "Without repairs it's 1,593 + 290 + 140 + 120 = 2,143 dollars."
          ],
          solution: "1. $28,000 + $8,400 = **$36,400**\n2. $2,800 ÷ 12 = **$233.33**\n3. $1,593 + $290 + $140 + $120 + $233.33 = **$2,376.33**\n4. $2,143 ÷ 0.28 = **$7,653.57**\n\nThat's an income of almost $92,000 a year. For Maya, this home is far too expensive on her own today, and it's good to know that before a seller tells her otherwise."
        },
        quiz: [
          {
            ask: "Which part of a mortgage payment builds your own wealth?",
            options: [
              { text: "The principal", right: true, why: "It lowers your debt. At the beginning, it's a small part. It grows every month." },
              { text: "The interest", why: "It goes to the bank." },
              { text: "PMI", why: "It protects the lender. Ask to have it removed once you owe less than 80%." }
            ]
          },
          {
            ask: "The bank approves you for $400,000. What does that tell you?",
            options: [
              { text: "You should look for homes around $400,000", why: "The bank doesn't know your goals, your children or your repairs." },
              { text: "It's the most the bank would risk, not what fits your budget", right: true, why: "Work out your own limit first, with the full monthly cost." },
              { text: "Home prices will rise", why: "It says nothing about prices." }
            ]
          },
          {
            ask: "When is renting the better choice?",
            options: [
              { text: "Never, it's wasted money", why: "Owners also pay interest, taxes and repairs that never come back." },
              { text: "Only when you're poor", why: "Many wealthy people rent, because it's cheaper where they live." },
              { text: "When you may move within a few years", right: true, why: "Then the costs of buying and selling don't have time to pay off." }
            ]
          }
        ],
        project: {
          title: "Rent or buy in your city",
          brief: ["Calculate the question for a real place, with real ads. If your own home is far away, do it for the city you'd like to live in."],
          steps: [
            "Find three homes for sale and three similar ones for rent.",
            "Look up property tax, insurance prices and today's mortgage rates.",
            "Calculate the full monthly cost for one of the homes, like in the exercise.",
            "Put price, rate and rent into the sliders above. After how many years does buying win?",
            "Work out how long you'd need to save the cash for the start.",
            "Look up one program for first-time buyers in the state.",
            "Write a decision in five sentences: rent or buy, when, and what would change your mind."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 7.3
      {
        id: "education",
        title: "Education that pays off",
        goal: "Compare schools by their net price, borrow the least you can, and check what the training is worth.",
        minutes: 40,
        words: ["college", "student loan", "student loans", "fafsa", "scholarship", "grant", "net price", "trade school", "apprenticeship", "tuition", "degree", "pell"],
        explain: [
          "Learning is one of the best investments there is, but not every degree at every price. Two people with the same job can have $10,000 of debt or $120,000. Nobody at work asks which one.",
          "### The price that counts",
          "Colleges show a high **sticker price**. What you'll really pay is the **net price**:",
          "`net price = cost for a year − grants − scholarships`",
          "Grants and scholarships are gifts. Loans and work-study aren't, even if they stand in the same letter under *financial aid*. Every college has a **net price calculator** on its website. An expensive school with a lot of aid can be cheaper than a public one.",
          "### Pay in this order",
          "1. **Free money:** fill in the **FAFSA** as early as possible, usually from October 1. It opens the door to Pell Grants, state aid and most college aid. Then apply for scholarships, above all the small local ones, because few people do.\n2. **Lower the price:** two years at a community college and then transfer, credits from high school, living at home, a job that pays tuition.\n3. **Income:** work-study, summer jobs, paid internships.\n4. **Federal student loans.**\n5. **Private loans** only at the very end. They have no protection if your income falls, and often need a co-signer.",
          "### How much debt is okay?",
          "A useful limit: all your student debt together should be **less than the pay you can expect in your first year**. Then you can pay it off in about ten years. The federal website collegescorecard.ed.gov shows what graduates of each program really earn and owe.",
          "Since July 1, 2026, new federal loans have new rules: two repayment plans to choose from (a standard plan with fixed payments and the *Repayment Assistance Plan*, which depends on your income), and lower limits for graduate school and for parents. A first-year student who depends on their parents can borrow $5,500. The rules changed a lot, so check **studentaid.gov** before you decide.",
          "### It doesn't have to be college",
          "| Way | Time | Cost |\n|---|---|---|\n| **Apprenticeship** | 1 to 5 years | You *earn* money while you learn |\n| **Trade school**: electrician, welder, medical assistant | 6 months to 2 years | Often far below a degree |\n| **Certificates**: IT, bookkeeping, project management | Weeks to months | Free to a few thousand dollars |\n| **Associate degree** at a community college | 2 years | Low, sometimes free |\n| **Bachelor's degree** | 4 years or more | From almost nothing to very expensive |",
          "On average, people with a bachelor's degree earn clearly more over their lives. But an average doesn't tell you anything about *your* program. And a degree that's started but not finished is the worst case: the debt without the advantage."
        ],
        why: "This decision often comes at 17 or 18, before anybody has explained interest to you. One evening with the numbers can save you ten years of payments.",
        demo: {
          text: "Work now or train first? See what you've earned after the costs of the training.",
          explorer: {
            sliders: [
              m.cash("now", "Yearly pay without training", 15000, 60000, 1000, 34000),
              m.cash("later", "Yearly pay after training", 20000, 120000, 1000, 58000),
              m.cash("cost", "Cost of the whole training", 0, 200000, 1000, 48000),
              m.years("years", "Training takes", 1, 6, 1, 4)
            ],
            chart: ({ now, later, cost, years }) => {
              const train = Array.from({ length: 26 }, (_, i) => [i, i <= years ? -cost * i / years : -cost + later * (i - years)]);
              return { x: { label: "Years from today", max: 25 }, y: { label: "Earned minus costs", unit: "$", min: -Math.max(1000, cost), max: m.top(Math.max(now * 25, m.last(train))) }, lines: [{ name: "Train first", points: train }, { name: "Work now", points: [[0, 0], [25, now * 25]] }] };
            },
            reads: ({ now, later, cost, years }) => { const even = later > now ? (cost + later * years) / (later - now) : Infinity; return [["Full cost with lost pay", usd(cost + now * years)], ["Ahead after", even <= 45 ? `about ${even.toFixed(0)} years` : "never, or after 45 years"], ["Difference after 25 years", usd(-cost + later * (25 - years) - now * 25)]]; },
            say: ({ later, cost }) => (cost > later ? "**The cost is higher than a year's pay.** If you borrowed all of it, it would be hard to pay back." : "The cost is below one year's pay. That's a limit many people manage.")
          },
          notes: [
            "Taxes, raises and interest are left out to keep it simple.",
            "The four years without pay are often the biggest cost, bigger than tuition.",
            "Money isn't everything. But you should know the price of your choice."
          ]
        },
        practice: {
          text: "Compare the letters.",
          steps: [
            { task: "A letter says: *Your aid: $24,000.* It's $9,000 in grants, $5,500 in federal loans and $9,500 in a private loan. How much is a gift?", answer: "Only the **$9,000**. The other $15,000 have to be paid back with interest." },
            { task: "A program costs $11,000 a year for two years. Graduates earn about $52,000. Is the debt okay if you borrow everything?", answer: "$22,000 is less than half of the first year's pay. **Yes**, it's within the limit. A scholarship would still make it better." },
            { task: "A degree costs $32,000 a year for four years, and typical pay after it is $41,000.", answer: "$128,000 is more than **three times** the first year's pay. Look for a cheaper way to the same degree: community college first, a state school, more aid." },
            { task: "What can you say to a college whose aid isn't enough?", answer: "Write a friendly **appeal**: *You're my first choice. School B offers $4,000 more, and my mother's hours were cut. Can you review my aid?* Attach proof. It works more often than people think." },
            { task: "A school calls every day and says the place is only free until Friday.", answer: "A bad sign. Good schools don't sell like that. Check the graduation rate, the pay and the debt at collegescorecard.ed.gov." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "**College A** costs $52,000 a year and gives you $35,000 in grants. **College B** costs $28,000 a year and gives you $6,000 in grants. Both take 4 years.",
            "Someone borrows **$28,000** in total and pays it back with **$311** a month for **10 years**. The first job pays **$45,000** a year."
          ],
          fields: [
            { label: "Net price of A per year", unit: "dollars", answer: 17000, help: "Cost − grants." },
            { label: "How much cheaper A is over 4 years", unit: "dollars", answer: 20000, help: "Compare both net prices, then × 4." },
            { label: "Everything paid back on the loan", unit: "dollars", answer: 37320, help: "$311 × 120 months." },
            { label: "Interest", unit: "dollars", answer: 9320, help: "What you paid back − what you borrowed." },
            { label: "Payment as part of the gross pay, one decimal", unit: "percent", answer: 8.3, margin: 0.1, help: "$311 ÷ the pay per month × 100." }
          ],
          hints: [
            "The net price of B is 28,000 − 6,000 = 22,000 dollars.",
            "10 years are 120 months.",
            "45,000 ÷ 12 = 3,750 dollars a month."
          ],
          solution: "1. $52,000 − $35,000 = **$17,000**\n2. B costs $28,000 − $6,000 = $22,000. Then ($22,000 − $17,000) × 4 = **$20,000**\n3. $311 × 120 = **$37,320**\n4. $37,320 − $28,000 = **$9,320**\n5. $45,000 ÷ 12 = $3,750, and 311 ÷ 3,750 × 100 = **8.3%**\n\nThe school with the higher sticker price is $20,000 cheaper."
        },
        quiz: [
          {
            ask: "Which price do you compare between colleges?",
            options: [
              { text: "The sticker price", why: "Many students pay much less. The expensive one can be the cheaper one." },
              { text: "The size of the aid package", why: "Loans are often included in it, and those aren't a gift." },
              { text: "The net price after grants and scholarships", right: true, why: "That's what you, your family, your work or your loans have to pay." }
            ]
          },
          {
            ask: "Which money for school should come last?",
            options: [
              { text: "Private loans", right: true, why: "They have the fewest protections, and often someone has to co-sign." },
              { text: "Federal student loans", why: "They come before private ones: fixed rates and plans that fit your income." },
              { text: "Small local scholarships", why: "They come first. Few people apply, and it's free money." }
            ]
          },
          {
            ask: "How can you check if a program is worth its price?",
            options: [
              { text: "The campus is beautiful", why: "Nice for four years, but it doesn't pay anything back." },
              { text: "Look up the pay and debt of its graduates and the graduation rate", right: true, why: "The College Scorecard shows it for thousands of programs." },
              { text: "The school says 95% of graduates have a job", why: "Which job, and at what pay? Ask how that number was counted." }
            ]
          }
        ],
        project: {
          title: "Compare three ways to your job",
          brief: ["Take the job from your [income plan](#/lesson/financial-literacy/job-offers), or a job you're curious about, and compare three ways to get there."],
          steps: [
            "Look up the job in the *Occupational Outlook Handbook* at bls.gov: pay, training, future.",
            "Choose three ways, for example a university, community college plus transfer, and an apprenticeship or certificate.",
            "Work out the net price and the time for each.",
            "Add the pay you'd miss while you train.",
            "Look up what graduates earn, and check the debt limit of one year's pay.",
            "List five scholarships or grants with their deadlines, and apply for one.",
            "Talk to someone who does the job. Ask which way they'd choose today."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 7.4
      {
        id: "money-together",
        title: "Money with other people",
        goal: "Talk about money without a fight, share costs fairly, and give and lend with clear rules.",
        minutes: 35,
        words: ["couple", "marriage", "family", "roommates", "sharing", "fair", "joint account", "giving", "charity", "tithe", "lending", "generosity", "kids", "allowance"],
        explain: [
          "Money is one of the things couples and families argue about most. Usually it isn't about the numbers. One person hears *safety* when they think of money, the other hears *freedom*. Both are right, and both need a place in the plan.",
          "### The money meeting",
          "Half an hour, once a month, with something good to eat:",
          "1. What went well?\n2. Numbers: income, spending, savings, debts\n3. What's coming next month?\n4. One decision\n5. Something to look forward to",
          "Three rules: no blame, everybody sees all the numbers, and purchases above an amount you agree on, such as $150, are discussed first. Hiding debts or accounts does more damage than the debts themselves.",
          "### Three ways to share",
          "| Way | How it works | Watch out for |\n|---|---|---|\n| **Everything together** | One pot for all income and costs | Each person still needs some free money |\n| **Yours, mine, ours** | Both pay into a joint account for shared costs | Decide what counts as shared |\n| **Everything separate** | Each pays certain bills | Often unfair when incomes are different |",
          "With different incomes, splitting **by income** is often fairer than half and half. If you earn $3,600 and your partner $2,400, you earn 60%, so you pay 60% of the shared costs.",
          "### Before you move in together or marry",
          "Show each other your net worth, debts and credit reports. In a joint account, *each* of you can take out everything, and on a joint loan, *each* of you owes everything. Talk about children, work and helping parents before it's urgent. A prenuptial agreement isn't distrust. It's a contract written while you like each other.",
          "### Giving",
          "Generosity belongs in a good plan. It keeps money a tool and stops it from becoming the goal. Many people of faith give a fixed part, often a tenth (the *tithe*). Others choose a percentage or a cause. Three things help: plan it like a bill, start small if there's debt, and check organizations at irs.gov (*Tax Exempt Organization Search*) or charitynavigator.org.",
          "### Lending to family and friends",
          "Lend only what you could give away. Write down the amount and the dates, even among siblings. Or give a smaller amount as a gift. *I don't lend money, but I'll help you with a plan* is also love.",
          "### Children",
          "Three jars, *give, save, spend*, teach more than any lecture. Let them make small mistakes with $5, so they don't make them with $5,000."
        ],
        why: "The best budget fails if two people pull in different directions. And help without limits can take two families down instead of one.",
        demo: {
          text: "The same subject, two conversations.",
          before: {
            title: "A fight",
            text: [
              "> **A:** You spent $240 on shoes again!\n>\n> **B:** You bought a drill last week, and I said nothing!\n>\n> **A:** At least I earn more.",
              "Now it's about who's right. The rent, the vacation and the plan weren't mentioned once."
            ]
          },
          after: {
            title: "A money meeting",
            text: [
              "> **A:** We wanted to save $500 and saved $180. I'd like to understand why. How do you see it?\n>\n> **B:** The shoes, and your drill. I think each of us needs money that nobody asks about.\n>\n> **A:** $100 each? Then we take $50 out of eating out, and $400 goes to savings on the 2nd.\n>\n> **B:** Deal. And in June we go to the lake.",
              "One number, one question, one decision, and something to look forward to."
            ]
          },
          notes: [
            "*I'd like to understand* opens a conversation. *You always* closes it.",
            "Free money for each person ends most small arguments.",
            "They changed the system, not the other person."
          ]
        },
        practice: {
          text: "Find good words and fair numbers.",
          steps: [
            { task: "Two roommates share a flat for $1,500. One room is twice as big as the other. How could they split it?", answer: "For example, half of the rent for the shared rooms, so $375 each, and the other $750 by room size: $500 and $250. That makes **$875 and $625**. What counts is that both agree *before* they move in." },
            { task: "Your brother asks for $800 for his car. You have $1,500 in your emergency fund. What do you say?", answer: "For example: *I can't lend you $800 without risking my own rent. I can give you $100, and on Saturday we'll look for the cheapest solution together.*" },
            { task: "Friends want to go to a restaurant that doesn't fit your budget.", answer: "*I'm saving for something right now. How about cooking at my place, or I'll join you for dessert.* You don't owe anyone an excuse." },
            { task: "Your partner tells you about $9,000 of card debt. What's a good first sentence?", answer: "*Thank you for telling me. Let's make a list together.* Then [the debt plan from level 4](#/lesson/financial-literacy/debt-plan). If honesty gets punished, the next debt stays secret." },
            { task: "Someone wants to give $200 a month and has $4,000 of debt at 25%. What could a middle way look like?", answer: "Give a smaller amount or time for now, and write down that it goes up to $200 when the debt is gone. That's a personal decision. The plan makes sure the bills aren't forgotten." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "Lea takes home **$3,600** a month, Tim **$2,400**. Their shared costs are **$2,500**. They split them **by income**.",
            "Lea also wants to give **10%** of a bonus of $3,000."
          ],
          fields: [
            { label: "Lea's part of the income", unit: "percent", answer: 60, help: "Her pay ÷ both together × 100." },
            { label: "Lea pays", unit: "dollars", answer: 1500, help: "Her part of the $2,500." },
            { label: "Tim pays", unit: "dollars", answer: 1000, help: "The rest." },
            { label: "Tim has left for himself", unit: "dollars", answer: 1400, help: "His pay − his part." },
            { label: "Lea gives from her bonus", unit: "dollars", answer: 300, help: "10% of $3,000." }
          ],
          hints: [
            "Together they take home 6,000 dollars.",
            "60% of 2,500 is 2,500 × 0.6.",
            "Split in half, each would pay 1,250. Tim would then have only 1,150 left."
          ],
          solution: "1. 3,600 ÷ 6,000 × 100 = **60%**\n2. $2,500 × 0.6 = **$1,500**\n3. $2,500 − $1,500 = **$1,000**\n4. $2,400 − $1,000 = **$1,400**\n5. $3,000 × 0.1 = **$300**\n\nLea has $2,100 left. Both keep the same part of their pay: about 58%."
        },
        quiz: [
          {
            ask: "You take a joint loan with your partner, and you separate. Who owes the money?",
            options: [
              { text: "Each of you, the full amount", right: true, why: "The lender can ask either of you for everything, no matter what you agreed on." },
              { text: "Each of you half", why: "You can agree on that between yourselves. The lender isn't bound by it." },
              { text: "Whoever uses the car", why: "The contract doesn't ask who's driving." }
            ]
          },
          {
            ask: "What's the best rule for lending to friends?",
            options: [
              { text: "Always help, that's what friends do", why: "Help can also mean time, or a smaller gift. Losing your own rent helps nobody." },
              { text: "Ask for high interest", why: "That makes you a lender, and it won't save the friendship." },
              { text: "Only lend what you could give away, and write it down", right: true, why: "Then neither your rent nor the friendship depends on getting it back." }
            ]
          },
          {
            ask: "How often should a couple talk about money?",
            options: [
              { text: "When there's a problem", why: "Then everybody is already tense." },
              { text: "Once a month, short and with a fixed plan", right: true, why: "It becomes normal, and problems are small when you find them." },
              { text: "Once, before the wedding", why: "Important, but life and numbers change." }
            ]
          }
        ],
        project: {
          title: "One big decision, fully calculated",
          brief: [
            "Choose the biggest money decision that's coming in the next years: a car, a first apartment, a home, an education, or moving in together. Prepare it so well that you could sign tomorrow, or say no with good reasons.",
            "You need this file again for your final plan."
          ],
          steps: [
            "Describe the decision in one sentence, with a date.",
            "Collect real numbers for three options. One of them is *change nothing*.",
            "Calculate the full cost of each: at the start, per month, and over five years.",
            "Test the plan: what happens if your income falls by a third, or the costs are 20% higher?",
            "Look at your budget, your debt plan and your emergency fund. What has to happen first?",
            "Talk about it with everyone it affects, like in a money meeting.",
            "Ask one person who's already done it what they'd do differently.",
            "Write your decision on one page: what, why, by when, and what would make you stop."
          ]
        }
      }
    ]
  });
})();
