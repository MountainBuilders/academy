// level-5.js = Financial Literacy, level 5: Protect what you have.
(() => {
  const { money: m, moneyFacts: f } = MB;
  const usd = m.dollars;

  // Two health plans for lesson 5.1. What a year costs = 12 premiums + your part of the medical bills
  const plans = { a: { premium: 110, deductible: 3000, max: 6000 }, b: { premium: 260, deductible: 500, max: 3000 } };
  const yearCost = ({ premium, deductible, max }, bill) => premium * 12 + Math.min(max, bill <= deductible ? bill : deductible + 0.2 * (bill - deductible));

  MB.addLevel("financial-literacy", {
    title: "Protect what you have",
    text: "Insure what could ruin you and skip what couldn't, recognize scams before they cost you, and buy without being played.",
    skills: ["Comparing insurance plans", "Choosing the right coverage", "Recognizing scams and identity theft", "Buying smart"],
    project: "smart-buying",
    lessons: [
      // ------------------------------------------------------------ LESSON 5.1
      {
        id: "insurance-basics",
        title: "How insurance works",
        goal: "Understand premium, deductible and maximum, and compare two health plans with numbers.",
        minutes: 40,
        words: ["insurance", "premium", "deductible", "copay", "coinsurance", "out-of-pocket", "health insurance", "hsa", "risk", "network"],
        explain: [
          "Insurance is a trade: you take a small, certain loss (the premium) so that a huge, unlikely loss can't destroy you. On average, you'll pay in more than you get back. That's fine, because you aren't buying a profit. You're buying protection from disaster.",
          "This gives you the most important rule: **insure what you couldn't pay yourself.** A car accident with injured people can cost $300,000. A broken phone costs $300. The first one needs insurance, the second one needs an emergency fund.",
          "| Word | Meaning |\n|---|---|\n| **Premium** | What you pay every month, whether something happens or not |\n| **Deductible** | What you pay yourself before the insurance starts |\n| **Copay** | A fixed amount, such as $30 for a doctor's visit |\n| **Coinsurance** | Your share after the deductible, such as 20% |\n| **Out-of-pocket maximum** | The most you pay in a year for covered care. After that, the plan pays everything |\n| **Network** | The doctors and hospitals your plan works with. Others cost much more |",
          "### One bill, step by step",
          "Your plan has a $3,000 deductible, 20% coinsurance and a maximum of $6,000. The hospital bill is $8,000.",
          "1. You pay the first **$3,000**.\n2. Of the other $5,000 you pay 20%: **$1,000**.\n3. Together that's **$4,000**, below the maximum. The plan pays the other $4,000.",
          "### Which plan is better?",
          "A low premium usually comes with a high deductible. So compare a *whole year*: `12 × premium + your part of the bills`. Calculate it for a healthy year and for a bad year. If you're healthy **and** have savings for the deductible, the cheap plan often wins. If you see doctors a lot or have no cushion, the other one does.",
          `**HSA:** some plans with a high deductible let you use a Health Savings Account. In ${f.year} one person can put in up to ${usd(f.hsaSelf)}, a family ${usd(f.hsaFamily)}. The money isn't taxed on the way in, not while it grows, and not on the way out if you use it for medical costs. No other account does all three.`,
          "### Where do you get health insurance?",
          "Through an employer, through your parents' plan until you turn 26, through Medicaid with a low income, or at **healthcare.gov**, where many people get help with the premium. Enrollment is usually only open in the fall, but a big change such as a new job, a marriage or a move opens it for a short time."
        ],
        why: "One night in a hospital can cost more than a car. Medical bills are among the most common reasons why people in the US fall into debt, and the right plan puts a limit on them.",
        demo: {
          text: "Two plans, one year. Move the medical bills and find the point where the expensive plan becomes the cheaper one.",
          explorer: {
            sliders: [m.cash("bill", "Medical bills in the year", 0, 40000, 200, 8000)],
            chart: ({ bill }) => {
              const places = Array.from({ length: 101 }, (_, i) => i * 400);
              return {
                x: { label: "Medical bills in the year", unit: "$", max: 40000 }, y: { label: "What the year costs you", unit: "$", max: 8000 },
                lines: [{ name: "Plan A, $110 a month", points: places.map((one) => [one, yearCost(plans.a, one)]) }, { name: "Plan B, $260 a month", points: places.map((one) => [one, yearCost(plans.b, one)]) }],
                marks: [{ x: bill, name: "Your year" }]
              };
            },
            reads: ({ bill }) => [["Plan A, whole year", usd(yearCost(plans.a, bill))], ["Plan B, whole year", usd(yearCost(plans.b, bill))], ["Without insurance", usd(bill)]],
            say: ({ bill }) => { const gap = yearCost(plans.a, bill) - yearCost(plans.b, bill); return gap === 0 ? "Both cost the same." : `Plan **${gap < 0 ? "A" : "B"}** is ${usd(Math.abs(gap))} cheaper in this year.`; }
          },
          notes: [
            "Plan A: deductible $3,000, maximum $6,000. Plan B: deductible $500, maximum $3,000. Both have 20% coinsurance.",
            "Both lines end flat. That's the out-of-pocket maximum, and it's what you really pay for.",
            "In a healthy year, going without looks cheap. One accident at $40,000 shows why it isn't."
          ]
        },
        practice: {
          text: "Calculate your part.",
          steps: [
            { task: "Deductible $1,000, coinsurance 20%, maximum $4,000. The bill is $700. What do you pay?", answer: "**$700.** The bill is below the deductible." },
            { task: "Same plan, bill of $6,000.", answer: "$1,000 + 20% of $5,000 = $1,000 + $1,000 = **$2,000**." },
            { task: "Same plan, bill of $90,000.", answer: "$1,000 + 20% of $89,000 would be $18,800. But the maximum is $4,000, so you pay **$4,000**." },
            { task: "Phone insurance costs $14 a month with a $150 deductible. A used replacement costs $300. Worth it?", answer: "In two years you pay $336, and if it breaks, $150 more. **No.** You can carry this risk yourself." },
            { task: "Your friend is 23 and healthy and wants to skip health insurance. Name two cheaper options than going without.", answer: "Stay on the parents' plan until 26, or check healthcare.gov and Medicaid. With a low income, the premium can be very small or zero." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "**Plan A:** $110 a month, deductible $3,000. **Plan B:** $260 a month, deductible $500. Both have 20% coinsurance after the deductible. The maximums aren't reached here.",
            "What does a whole year cost, with premiums, in a year with one bill of **$8,000** and in a healthy year with bills of **$400**?"
          ],
          fields: [
            { label: "Plan A with $8,000 of bills", unit: "dollars", answer: 5320, help: "12 premiums + deductible + 20% of the rest." },
            { label: "Plan B with $8,000 of bills", unit: "dollars", answer: 5120, help: "12 premiums + deductible + 20% of the rest." },
            { label: "Plan A with $400 of bills", unit: "dollars", answer: 1720, help: "$400 is below the deductible, so you pay all of it." },
            { label: "Plan B with $400 of bills", unit: "dollars", answer: 3520, help: "Also below the deductible." }
          ],
          hints: [
            "Premiums for the year: A 12 × 110 = 1,320, B 12 × 260 = 3,120.",
            "A: 20% of (8,000 − 3,000). B: 20% of (8,000 − 500).",
            "A: 1,320 + 3,000 + 1,000."
          ],
          solution: "1. 12 × $110 = $1,320. Then $1,320 + $3,000 + $5,000 × 0.2 = **$5,320**\n2. 12 × $260 = $3,120. Then $3,120 + $500 + $7,500 × 0.2 = **$5,120**\n3. $1,320 + $400 = **$1,720**\n4. $3,120 + $400 = **$3,520**\n\nIn the bad year, B is $200 better. In the healthy year, A is $1,800 better. So A wins for most healthy people, if they have $3,000 in the bank."
        },
        quiz: [
          {
            ask: "What should you insure first?",
            options: [
              { text: "Things that break often", why: "Small, frequent costs are what your budget and your savings are for." },
              { text: "Losses you could never pay yourself", right: true, why: "Injured people, a long illness, a fire. These are rare and ruin people." },
              { text: "Everything, to be safe", why: "Then the premiums eat the money that should build your cushion." }
            ]
          },
          {
            ask: "What does the out-of-pocket maximum mean?",
            options: [
              { text: "The most the insurance pays", why: "It's the other way round." },
              { text: "The premium for a whole year", why: "Premiums come on top. They don't count toward the maximum." },
              { text: "The most you pay in a year for covered care", right: true, why: "It turns an unlimited risk into a number you can plan for. It covers care in the network." }
            ]
          },
          {
            ask: "Who is a plan with a high deductible good for?",
            options: [
              { text: "Healthy people who have the deductible in savings", right: true, why: "They save premiums every month and can carry one bad year. An HSA makes it even better." },
              { text: "People without savings, because the premium is low", why: "One accident, and they owe thousands they don't have." },
              { text: "People who need expensive medicine every month", why: "They'd pay the full deductible every single year." }
            ]
          }
        ],
        project: {
          title: "Read your own health plan",
          brief: ["Find out what a bad year would really cost you or your family. Every plan has a short *Summary of Benefits and Coverage*. Ask for it, or take one from healthcare.gov."],
          steps: [
            "Write down premium, deductible, coinsurance and out-of-pocket maximum.",
            "Calculate the cost of a healthy year and of a very bad year.",
            "Compare the bad year with your emergency fund. Is there a gap?",
            "Check if your doctor and the nearest hospital are in the network.",
            "Write down which preventive visits cost nothing. Most plans cover a yearly checkup completely.",
            "If your plan allows an HSA, look up how to open one."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 5.2
      {
        id: "insurance-plan",
        title: "Which insurance do you need?",
        goal: "Decide for your own life what to insure, with how much, and what to skip.",
        minutes: 35,
        words: ["renters insurance", "car insurance", "liability", "collision", "comprehensive", "life insurance", "term", "disability", "umbrella", "coverage"],
        explain: [
          "The right insurance depends on your life: what you own, what you could cause, and who depends on your income. Go through this list once a year.",
          "| Insurance | Who needs it | Good to know |\n|---|---|---|\n| **Health** | Everybody | See the lesson before |\n| **Car liability** | Everybody who drives | Pays for people and cars you damage. State minimums are often far too low |\n| **Collision and comprehensive** | If you couldn't replace the car yourself, or a lender requires it | Pays for your own car |\n| **Renters** | Everybody who rents | Often $10 to $25 a month. Covers your things *and* damage you cause |\n| **Homeowners** | Everybody who owns a home | Usually doesn't cover floods or earthquakes |\n| **Disability** | Everybody who lives on their income | Pays part of your pay if you can't work for a long time. Often cheap through work |\n| **Life, as term** | If someone depends on your income | No children, no spouse, no shared debt? Usually not yet |",
          "### Liability is the big one",
          "If you cause an accident, you're responsible for the injuries, and that can take years of your income. A policy that says **100/300/100** pays up to $100,000 per injured person, $300,000 per accident, and $100,000 for damage to things. Going from the state minimum to 100/300/100 often costs less than people think. Ask for the price.",
          "Save money in another place: a **deductible** of $1,000 instead of $250 lowers the premium. That's a good trade once your emergency fund can pay it.",
          "### Life insurance in three sentences",
          "**Term life** pays if you die within, for example, 20 years, and it's cheap when you're young and healthy. A common starting point is 10 times the yearly income, more with small children. **Whole life** mixes insurance with saving, costs many times more, and pays the seller well, so for most people term plus a normal investment account is the better way.",
          "### What you can usually skip",
          "Extended warranties, phone insurance, credit card payment protection, flight accident insurance, and life insurance for children. They cover small or very rare losses at a high price.",
          "### Pay less for the same protection",
          "1. Get three quotes every one or two years, with exactly the same coverage.\n2. Ask for discounts: bundling, good grades, few miles, safe driving.\n3. Answer every question truthfully. A wrong answer can cost you the payment when you need it.\n4. After a loss: take photos, report it fast, keep notes of every call. If they refuse to pay, ask for the reason in writing and appeal."
        ],
        why: "Most people are insured in the wrong places: they pay for their phone and drive with the lowest liability. Sorting this out once can cost less than before and protect you far better.",
        demo: {
          before: {
            title: "Insured by accident",
            text: [
              "Jada, 26, rents and drives.",
              "- Phone insurance: $15\n- Extended warranty for the laptop: $9\n- Life insurance someone sold her: $48\n- Car with the state minimum: $96\n- **No** renters insurance",
              "**$168 a month.** If she causes a serious accident or her kitchen burns, she's ruined."
            ]
          },
          after: {
            title: "Insured on purpose",
            text: [
              "- Car with 100/300/100 and a $1,000 deductible: $118\n- Renters with $100,000 liability: $16\n- Disability through work: $12",
              "**$146 a month.** The big risks are covered. The $22 she saves goes to her emergency fund, which pays for a phone if it breaks."
            ]
          },
          notes: [
            "The amounts are examples. Real prices depend on the state, your age, the car and your record.",
            "Nobody depends on Jada's income yet, so she doesn't need life insurance today. With a child, that changes.",
            "She raised the deductible only because she already has $1,000 saved."
          ]
        },
        practice: {
          text: "What would you advise?",
          steps: [
            { task: "Ben, 19, lives in a shared apartment. He says the landlord's insurance covers his things.", answer: "It doesn't. The landlord's policy covers the building. If a pipe breaks over Ben's laptop, only his own **renters insurance** pays." },
            { task: "A car is worth $2,000. Collision and comprehensive cost $600 a year, with a $500 deductible.", answer: "At best, they'd pay $1,500 once. If the owner could replace the car from savings, **drop both** and keep high liability." },
            { task: "Two parents, two small children, one income of $60,000. No life insurance.", answer: "**Term life first**, for about $600,000 or more, for 20 years. Also think about cover for the parent at home, because childcare would cost a lot." },
            { task: "A seller says: *Whole life is an investment that can never fall.* What do you ask?", answer: "*What are the fees and your commission? What's left if I stop after five years? What would the same coverage cost as term?* In the first years, often almost nothing is left." },
            { task: "The insurance company refuses to pay for a covered repair. What now?", answer: "Ask for the reason in writing, compare it with the policy, and appeal with photos and invoices. If that fails, complain to your state's insurance department. It's free." }
          ]
        },
        exercise: {
          kind: "written",
          task: [
            "Write an insurance plan for Maya. She's 24 and single, has no children, rents a shared apartment, and drives a car worth $9,000 with a loan of $7,400. She has health insurance through work and $1,200 in savings. Today her car insurance has only the state minimum for liability, and she has no renters insurance.",
            "Say what she needs, what she doesn't need yet, which deductible fits her savings, and what you'd do first."
          ],
          minWords: 90,
          checklist: [
            "I explained why higher car liability matters",
            "I decided about collision coverage and thought of the loan",
            "I decided about renters insurance",
            "I chose a deductible that fits savings of $1,200",
            "I named at least one insurance she doesn't need yet, with a reason",
            "I said what comes first"
          ],
          hints: [
            "Who decides about collision while there's a loan on the car? Read the table again.",
            "A deductible is only good if she can pay it tomorrow.",
            "Who would have a money problem if Maya died? And who if she couldn't work for a year?"
          ],
          sample: [
            "First, Maya should raise the liability of her car insurance to 100/300/100. One serious accident could cost far more than she'll earn in years, and the state minimum pays only a small part. That's the biggest risk in her life.",
            "She has to keep collision and comprehensive, because the lender requires it, and she couldn't replace a $9,000 car. With only $1,200 saved, I'd choose a $500 deductible now and change to $1,000 when her emergency fund is bigger. Then the premium falls.",
            "Second, she gets renters insurance for about $15 a month. It covers her things and damage she causes in the building. Third, she asks at work about disability insurance, because she lives completely on her income.",
            "She doesn't need life insurance yet, since nobody depends on her money. She should also say no to phone insurance. Before she signs, she gets three quotes with the same coverage."
          ]
        },
        quiz: [
          {
            ask: "What does *liability* in your car insurance pay for?",
            options: [
              { text: "Damage and injuries you cause to others", right: true, why: "That's the risk without an upper limit, so it needs the highest coverage." },
              { text: "Repairs of your own car", why: "That's collision or comprehensive." },
              { text: "A rental car on vacation", why: "Sometimes there's an extra for this, but it isn't liability." }
            ]
          },
          {
            ask: "Who needs life insurance the most?",
            options: [
              { text: "A single student without debt", why: "Nobody would lose an income. It can wait." },
              { text: "A retired couple with enough savings", why: "They live on their savings, not on a salary." },
              { text: "A parent whose income feeds the family", right: true, why: "Term life replaces the income until the children stand on their own feet." }
            ]
          },
          {
            ask: "When does a higher deductible make sense?",
            options: [
              { text: "Always, because the premium is lower", why: "Without savings, you couldn't pay your part after an accident." },
              { text: "When your emergency fund can pay it", right: true, why: "Then you carry small losses yourself and pay less every month." },
              { text: "Never", why: "With enough savings, a low deductible means paying the insurer for risks you could carry." }
            ]
          }
        ],
        project: {
          title: "Your insurance map",
          brief: ["Look at everything you or your family are insured for, close one gap and cancel one thing you don't need."],
          steps: [
            "List every insurance with its yearly price, coverage and deductible. Also look in card and phone contracts.",
            "Write down the three losses that would hurt you the most.",
            "Check for each: is it covered, and is the amount high enough?",
            "Get three quotes for the most important one, with the same coverage.",
            "Find one insurance you can drop, and calculate what you save.",
            "Take a video of every room as proof of what you own, and store it online.",
            "Put the yearly check in your calendar."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 5.3
      {
        id: "scams",
        title: "Scams and identity theft",
        goal: "Recognize a scam in seconds, protect your identity and react right if it happens.",
        minutes: 35,
        words: ["scam", "scams", "fraud", "phishing", "identity theft", "password", "gift cards", "freeze", "two-factor", "crypto scam", "fake check"],
        explain: [
          "Smart people fall for scams every day. Scammers don't beat your brain, they beat your *timing*: they reach you when you're scared, in love, lonely, greedy or in a hurry. So learn the pattern, not the single tricks.",
          "### Four signs",
          "1. **They contact you**, out of nowhere: a call, a text, a message.\n2. **There's pressure:** *your account will be closed today*, *only three places left*, *don't tell anyone.*\n3. **They want a strange payment:** gift cards, crypto, a wire, a payment app, or cash in the mail.\n4. **It's too good or too terrible to be true:** a prize, a dream job, guaranteed profit, or arrest.",
          "Two of these signs together: stop. Real banks, courts and tax offices never ask for gift cards.",
          "### The one habit that beats almost all of them",
          "**Hang up and contact them yourself.** Use the number on the back of your card or an address you type in. Never use the number, link or app they gave you. A real bank won't mind.",
          "| Scam | How it works |\n|---|---|\n| **Fake bank or tax office** | *There's a problem. Confirm your code.* The code is the key to your account |\n| **Fake check** | You deposit a check and send part of it on. The check bounces days later, and your money is gone |\n| **Fake job** | They hire you without an interview, and you have to buy equipment first |\n| **Romance and investment** | Weeks of friendly messages, then a crypto site where you seem to earn a lot. You can't take anything out |\n| **Cloned voice** | Your child or boss calls and needs money now. AI can copy a voice from a few seconds of video |\n| **Recovery** | *We'll get your lost money back for a fee.* The second scam after the first one |",
          "Agree on a **family code word** for emergencies. And remember: money sent through a payment app is like cash. It's usually gone.",
          "### Protect your identity",
          "- A **password manager** and a different password for every account.\n- **Two-factor login** for email, bank and phone provider. Your email is the most important, because every password can be reset with it.\n- **Freeze your credit** at the three bureaus. It's free.\n- Give out your Social Security number only when it's really needed, and ask why.\n- Alerts for every payment on your phone.",
          "### If it happened",
          "Act within the hour, without shame:",
          "1. Call the bank or card company and ask them to stop or reverse the payment.\n2. Change your passwords, starting with your email.\n3. Freeze your credit.\n4. Report it: **ReportFraud.ftc.gov** for scams, **IdentityTheft.gov** for a stolen identity. That site makes you a personal recovery plan.\n5. Tell someone you trust. Silence is what scammers count on."
        ],
        why: "People in the US report losing many billions of dollars to fraud every year, and most cases are never reported. A budget takes months to build. One phone call can empty the account.",
        demo: {
          text: "The same text message, read in two ways.",
          before: {
            title: "Read in a hurry",
            text: [
              "> **First National Bank:** Unusual payment of $749.00. If this was NOT you, confirm now or your account will be locked: first-national.secure-login.example/verify",
              "*$749? That wasn't me!* Tap, log in, enter the code from the text message. Four minutes later, the account is empty."
            ]
          },
          after: {
            title: "Read with the four signs",
            text: [
              "- They contacted me: **yes**\n- Pressure: *now*, *locked*: **yes**\n- The address isn't my bank's: *secure-login.example*",
              "Don't tap. Open the bank's app yourself or call the number on the card. There's no payment of $749. Report the text, delete it, done."
            ]
          },
          notes: [
            "The number on the screen proves nothing. Caller names and numbers can be faked.",
            "A code from a text message is never for someone on the phone, not even for the *security department*.",
            "Being called back by the real bank takes ten minutes. Getting money back can take months or never happen."
          ]
        },
        practice: {
          text: "Real or scam? Say what gives it away.",
          steps: [
            { task: "*Hi Mom, my phone broke, this is my new number. Can you send $400 for the repair? I'll explain later.*", answer: "**Scam** until proven otherwise. New number, pressure, money. Call the old number or ask for the code word." },
            { task: "A buyer sends you a check for $900 for your $600 bike and asks you to send back the extra $300.", answer: "**Scam.** The check will bounce after days, and then the bike and the $300 are gone." },
            { task: "A letter from the IRS says you owe $214 and explains how to answer.", answer: "**Could be real.** The IRS does write letters. Check it by typing irs.gov yourself, and look into your account there." },
            { task: "An online friend shows you a trading app. Your $200 became $560 in a week, and you even got $50 paid out.", answer: "**Scam.** The numbers are invented, and the small payout is bait so that you put in thousands." },
            { task: "Your bank's app asks you to confirm a login you're just doing yourself.", answer: "**Normal.** You started it. If you *didn't* log in, decline and change your password." }
          ]
        },
        exercise: {
          kind: "written",
          task: [
            "Judge these three messages. For each one, say if you'd trust it, name the signs you see, and describe exactly what you'd do.",
            "**1.** *Amazon: Your order of an iPhone 17 for $1,099 was confirmed. Not you? Call 1-888-555-0142 immediately.*",
            "**2.** *Congratulations! You're hired as a remote assistant, $38 an hour. We'll send you a check for $2,400 to buy your equipment from our supplier.*",
            "**3.** An email from your landlord: *The rent goes up by $45 on March 1. You'll find the new contract attached. Call me if you have questions.*"
          ],
          minWords: 90,
          checklist: [
            "I decided for each message if I'd trust it",
            "I named at least two signs for message 1",
            "I explained what happens with the check in message 2",
            "I described how I'd check message 3, even though it looks normal",
            "I only used ways of contact that I looked up myself"
          ],
          hints: [
            "Where would you look first if you wanted to know whether an order exists?",
            "When does a bank notice that a check is worthless? And who has paid the supplier by then?",
            "A normal message can also be faked. What costs you one minute and gives you certainty?"
          ],
          sample: [
            "Message 1 is a scam. They contacted me, there's pressure (immediately), and the number isn't from the official site. I don't call it. I open the Amazon app myself and look at my orders. There's nothing there, so I report the message and delete it.",
            "Message 2 is a fake job with a fake check. Nobody hires without an interview at $38 an hour. I'd deposit the check and send $2,400 to the supplier, who belongs to the scammers. A week later the check bounces, and the bank takes the money back from me. I don't answer, and I report it at ReportFraud.ftc.gov.",
            "Message 3 looks normal: no pressure, no strange payment, a small amount. But I don't open the attachment right away. I call my landlord on the number from my old contract and ask. I also check whether my current contract allows the raise at that date."
          ]
        },
        quiz: [
          {
            ask: "Someone from *your bank* calls and asks for the code you just received. What do you do?",
            options: [
              { text: "Read it out, they already know my name", why: "Names and addresses are easy to buy. With the code, they're in your account." },
              { text: "Hang up and call the number on the back of the card", right: true, why: "No bank ever needs your code on the phone." },
              { text: "Ask for their name and then give the code", why: "They'll have a name ready, and probably a badge number too." }
            ]
          },
          {
            ask: "Which way of paying is a clear sign of a scam?",
            options: [
              { text: "Gift cards", right: true, why: "No company or office takes bills in gift cards. Once you read out the number, the money is gone." },
              { text: "A credit card", why: "It has the best protection of all. You can dispute a charge." },
              { text: "A bill by mail", why: "That can be normal. Check who sent it." }
            ]
          },
          {
            ask: "You sent $600 to a scammer an hour ago. What's first?",
            options: [
              { text: "Wait and see if they answer", why: "Every minute counts. Some payments can still be stopped." },
              { text: "Pay a company that promises to get it back", why: "That's usually the next scam." },
              { text: "Call the bank or app right away and try to stop the payment", right: true, why: "Then change passwords, freeze your credit and report it." }
            ]
          }
        ],
        project: {
          title: "Your security hour",
          brief: ["Take one hour and make yourself a hard target. Then help someone who needs it more than you do."],
          steps: [
            "Install a password manager and give your email account a new, long password.",
            "Turn on two-factor login for email, bank and phone provider.",
            "Freeze your credit at Equifax, Experian and TransUnion.",
            "Turn on alerts for every payment.",
            "Agree on a code word with your family.",
            "Write the bank's phone number from the back of your card into your contacts.",
            "Show a grandparent or neighbor the four signs, and practice hanging up."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 5.4
      {
        id: "smart-buying",
        title: "Buy without being played",
        goal: "Compare what things really cost, see through sales tricks and know your rights.",
        minutes: 35,
        words: ["buying", "unit price", "cost per use", "sale", "subscription", "contract", "warranty", "rent-to-own", "negotiate", "shopping", "anchor"],
        explain: [
          "Shops employ experts who know exactly how you decide. That isn't illegal, and you don't have to be angry about it. You only need three questions of your own: *Would I buy it at this price without the sign? What does it cost per use? What does it cost in total?*",
          "### Three ways to compare",
          "- **Unit price:** `price ÷ amount`. The bigger package isn't always cheaper. In many stores, the unit price is on the shelf label in small print.\n- **Cost per use:** `price ÷ number of uses`. Good boots for $160 that last four years cost $40 a year. Cheap ones for $55 that last one year cost $55.\n- **Total cost:** everything until the end. A printer for $60 with ink for $45 every two months isn't a $60 printer.",
          "### Tricks to know",
          "| Trick | What it does | Your answer |\n|---|---|---|\n| *Was $199, now $99!* | The high number makes $99 look small | Was it ever sold for $199? Check the price history |\n| *Only 2 left!* | Creates a hurry | If it's right, it'll be right tomorrow |\n| Free trial | Counts on you forgetting | Cancel on the first day. It usually keeps running until the end |\n| Spend $20 more for free shipping | You buy $20 to save $6 | Pay the $6 |\n| Three sizes, the big one just $1 more | Leads you to the most expensive | Decide on the size *before* you look |\n| *Just $1.60 a day* | Makes $584 a year sound small | Always calculate the year |",
          "Two rules catch most mistakes. The **24-hour rule**: everything over $50 that isn't planned waits a day, and over $300 a week. And the **list**: never shop for groceries hungry or without one.",
          "### Before you sign",
          "1. Read how it *ends* first: length, renewal, cancellation, fees.\n2. If someone promises something, have it written into the contract.\n3. Never sign on the same day under pressure. *This offer is only good today* is a reason to leave.\n4. Keep the contract, the receipt and all messages.",
          "### Your rights",
          "Pay for bigger things online with a credit card, because you can **dispute** the charge if nothing comes or it's broken. If a shop refuses to help, write a short letter with the facts, what you want and a date. Then turn to your state's consumer protection office or attorney general.",
          "You can also **ask for a better price** more often than you think: internet, phone, insurance, rent, furniture, medical bills. *I've been a customer for three years and saw this for $20 less. What can you do for me?*"
        ],
        why: "You make thousands of small buying decisions a year. If you're a little better at each one, you save hundreds of dollars without giving up anything you care about.",
        demo: {
          text: "Cheap or good? See what you've spent after ten years when things have to be replaced.",
          explorer: {
            sliders: [
              m.cash("cheap", "Price of the cheap one", 10, 200, 5, 55),
              m.years("cheapYears", "The cheap one lasts", 1, 5, 1, 1),
              m.cash("good", "Price of the good one", 20, 600, 10, 160),
              m.years("goodYears", "The good one lasts", 1, 10, 1, 4)
            ],
            chart: ({ cheap, cheapYears, good, goodYears }) => {
              const spent = (price, lasts) => Array.from({ length: 11 }, (_, year) => [year, price * (Math.floor(Math.min(year, 9.9) / lasts) + 1)]);
              const [a, b] = [spent(cheap, cheapYears), spent(good, goodYears)];
              return { x: { label: "Years", max: 10 }, y: { label: "Spent so far", unit: "$", max: m.top(Math.max(m.last(a), m.last(b))) }, lines: [{ name: "Cheap one", points: a, steps: true }, { name: "Good one", points: b, steps: true }] };
            },
            reads: ({ cheap, cheapYears, good, goodYears }) => [["Cheap one per year", usd(cheap / cheapYears, true)], ["Good one per year", usd(good / goodYears, true)]],
            say: ({ cheap, cheapYears, good, goodYears }) => (cheap / cheapYears > good / goodYears ? "The **good one** is cheaper in the long run, if it really lasts that long." : cheap / cheapYears < good / goodYears ? "The **cheap one** wins here. Expensive isn't automatically better." : "Per year, both cost the same.")
          },
          notes: [
            "Reviews from people who've used it for a year tell you more than stars from the first day.",
            "For things you rarely use, buy cheap, buy used or borrow.",
            "This only works with cash. With interest of 24%, the good one gets expensive too."
          ]
        },
        practice: {
          text: "Calculate before you buy.",
          steps: [
            { task: "Rice: 2 pounds for $3.60 or 5 pounds for $8. Which is cheaper per pound?", answer: "$1.80 or **$1.60** per pound. The big bag is cheaper, if you really eat it." },
            { task: "A gym costs $49 a month. You go four times a month. What does a visit cost?", answer: "`49 ÷ 4 = 12.25`, so **$12.25**. A day pass for $10 would be cheaper. Or go more often." },
            { task: "*Buy 2, get 1 free!* You need one for $18.", answer: "The offer costs you $36. If you need one, buy one for **$18**." },
            { task: "Your internet costs $80, and a competitor offers $55. What do you say on the phone?", answer: "*I'd like to stay, but I can get the same speed for $55. Can you match that? Otherwise I'd like to cancel.* Often you're then passed to someone who's allowed to give discounts." },
            { task: "You got a medical bill of $1,400. What do you ask before you pay?", answer: "Ask for an **itemized bill** and check it against your insurance's statement. Then ask about financial assistance, a discount for paying at once, or a payment plan without interest." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "**Peanut butter:** 16 ounces for $4.80 or 40 ounces for $10.00.",
            "**Boots:** $160, and they last 4 years. **Streaming:** $14.99 a month.",
            "**TV:** $600 in the store, or rent-to-own for $24 a week for 32 weeks."
          ],
          fields: [
            { label: "Small jar, per ounce", unit: "dollars", answer: 0.3, help: "$4.80 ÷ 16." },
            { label: "Big jar, per ounce", unit: "dollars", answer: 0.25, help: "$10.00 ÷ 40." },
            { label: "Boots, per year", unit: "dollars", answer: 40, help: "$160 ÷ 4." },
            { label: "Streaming, per year", unit: "dollars", answer: 179.88, help: "$14.99 × 12." },
            { label: "Extra cost of renting the TV", unit: "dollars", answer: 168, help: "All weekly payments − the store price." }
          ],
          hints: [
            "Divide the price by the amount, not the other way round.",
            "32 × 24 = 768 dollars for the rented TV.",
            "768 − 600 gives the extra cost."
          ],
          solution: "1. $4.80 ÷ 16 = **$0.30**\n2. $10.00 ÷ 40 = **$0.25**\n3. $160 ÷ 4 = **$40**\n4. $14.99 × 12 = **$179.88**\n5. 32 × $24 = $768, and $768 − $600 = **$168**\n\nSaving $24 a week yourself, you'd have the TV after 25 weeks, without the extra $168."
        },
        quiz: [
          {
            ask: "A jacket is marked down from $240 to $120. How much do you save if you buy it?",
            options: [
              { text: "$120", why: "Only if you would have paid $240. The first number is there to make the second look small." },
              { text: "Nothing. You spend $120", right: true, why: "It can still be a good buy, if you need a jacket and it's worth $120 to you." },
              { text: "50%", why: "That's how it's advertised. Your account still shows −$120." }
            ]
          },
          {
            ask: "Which part of a contract do you read first?",
            options: [
              { text: "The welcome page", why: "It's written by the marketing team." },
              { text: "The price per month", why: "Important, but it doesn't tell you how long you're tied." },
              { text: "How long it runs, how it renews and how you get out", right: true, why: "That's where the expensive surprises are." }
            ]
          },
          {
            ask: "You order a $300 item online and it never arrives. The shop doesn't answer. Which payment helps you most?",
            options: [
              { text: "Credit card, because you can dispute the charge", right: true, why: "Report it in writing within 60 days of the statement. The card company then has to investigate." },
              { text: "Payment app, sent to a friend's account", why: "That's like cash. There's usually no protection." },
              { text: "Wire transfer", why: "Almost impossible to get back." }
            ]
          }
        ],
        project: {
          title: "Protection file and one better deal",
          brief: ["Finish this level with everything in one place, and use what you learned to lower a real bill. You need the file again for your final plan."],
          steps: [
            "Make a folder with your insurance policies, contracts, warranties and important phone numbers.",
            "Write a one-page overview: what's covered, with which deductible, and what's missing.",
            "List every contract with its price per year, end date and how to cancel.",
            "Choose the most expensive one you could change, and find two competitors.",
            "Call and ask for a better price. Prepare your sentence first.",
            "Write down what happened and what you save in a year, and put that amount into your budget.",
            "Add your list of what to do after a scam, so you don't have to think when it counts."
          ]
        }
      }
    ]
  });
})();
