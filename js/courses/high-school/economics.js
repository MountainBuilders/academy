// economics.js = High School Social Studies, class 4. How to write a class: see the top of js/courses/high-school.js
(() => {
  const { lessonChart: chart } = MB;
  const round = (value, places = 2) => Number(value.toFixed(places));

  MB.schoolClass("high-school-social-studies", {
    id: "economics", title: "Economics", project: "econ-world",
    text: "Why things cost what they cost, how companies decide, what inflation and unemployment mean, and why countries trade.",
    skills: ["Thinking in opportunity costs", "Using supply and demand", "Reading GDP, inflation and unemployment", "Explaining what banks, taxes and trade do"],
    resources: [["OpenStax Principles of Economics 3e", "https://openstax.org/details/books/principles-economics-3e", "a complete free textbook"], ["FRED, the data of the Federal Reserve Bank of St. Louis", "https://fred.stlouisfed.org/", "real numbers and graphs"]]
  }, [
    {
      id: "econ-choices", title: "Scarcity and choices", goal: "Compare choices by what you give up.", words: "scarcity, opportunity cost, marginal, incentive, trade-off, sunk cost, comparative advantage, economic system, market economy",
      explain: [
        "You never have enough time, money or material for everything. That's **scarcity**, and it's why economics exists.",
        "The **opportunity cost** of a choice is the best thing you give up for it. A free concert isn't free if you could have earned $60 in that time.",
        "**Think at the margin:** seldom is it all or nothing. Ask: what does *one more* bring, and what does it cost? The first hour of study brings more than the sixth.",
        "**Sunk costs** are gone, whatever you do. A bad film doesn't get better because the ticket was expensive. Leave.",
        "**Incentives** change what people do, sometimes in a way nobody wanted. A story is often told about colonial Delhi: there was money for every dead cobra, so people bred cobras.",
        "**Comparative advantage:** trade is worth it even if one side is better at everything. Everyone should do what they give up the *least* for.",
        "**Every society has to answer:** what is made, how, and for whom? In a **market economy**, prices and people decide. In a **command economy**, the state does. Nearly all countries are mixed."
      ],
      why: "You decide a hundred times a day. People who see the hidden costs decide better, with money as well as with time.",
      example: ["**Ana and Ben run a small business. In one hour:**", "| | Videos edited | Emails answered |\n|---|---|---|\n| Ana | 2 | 20 |\n| Ben | 1 | 16 |", "Ana is better at both. Still:", "For Ana, one video costs **10 emails**. For Ben, it costs **16**.", "So Ana should edit and Ben should answer emails. Together they get more done than if both did a bit of everything."],
      notes: ["Ask: compared with what?"],
      practice: [["You paid $30 for a game that bores you. Does the $30 matter for whether you keep playing?", "No, it's a sunk cost."], ["You can work ($15) or sleep for an hour. What does sleep cost?", "$15 you don't earn."], ["A teacher gives points for every book read. What could go wrong?", "Students choose very short books."]],
      numbers: { task: "In one hour, Mia bakes 12 cookies or paints 3 cards. Leo bakes 8 cookies or paints 4 cards.", fields: [["Cookies one card costs Mia", "cookies", 4, "12 / 3"], ["Cookies one card costs Leo", "cookies", 2, "8 / 4"], ["You study for 3 hours instead of working for $14 an hour. Opportunity cost", "dollars", 42, "3 · 14"], ["One more hour of studying brings 3 points, each worth $5 to you, and costs $14 of pay. Gain from that hour", "dollars", 1, "15 − 14"]], hints: ["Opportunity cost = what you give up divided by what you get."], solution: "`12/3 = 4`. `8/4 = 2`, so Leo should paint. `42`. `15 − 14 = 1`: just worth it." },
      quiz: [
        ["What is the opportunity cost of going to college?", "Tuition plus the wages you don't earn in that time || The best alternative counts.", "Only the tuition || That forgets the time.", "Nothing, if you get a scholarship || You still give up wages."],
        ["You've waited 40 minutes for a bus. Should you keep waiting?", "It depends only on what comes from now on || The 40 minutes are gone either way.", "Yes, or the time was wasted || That's the sunk cost trap.", "No, never || Maybe it comes in two minutes."],
        ["When is trade between two people useful?", "When their opportunity costs differ || Even if one is better at everything.", "Only when both are equally good || Then there's the least to gain.", "Only when one can do nothing || Everybody has a comparative advantage."]
      ],
      exam: [
        (r, num) => { const b = r.int(2, 6), k = r.int(2, 5); return num(`In a day, a farmer can harvest ${b * k} boxes of apples or ${b} boxes of berries. How many boxes of apples does one box of berries cost?`, k, [b, b * k, k + b], `${b * k} / ${b} = ${k}.`); },
        ["What is a sunk cost?", "Money or time that's gone whatever you do", ["The cost of a ship", "The next best choice", "A tax"], "It shouldn't influence your next decision."],
        ["Who mainly decides what is produced in a command economy?", "The government", ["The customers", "The banks", "The prices"], "As in the Soviet Union."]
      ],
      build: ["A week in opportunity costs", "Find out what your time is really spent on.", ["Write down for one week what you do every half hour", "Add up the five largest groups", "Name the best alternative for each", "Change one hour a day for the next week", "Compare: was it worth it?"]]
    },
    {
      id: "econ-markets", title: "Supply, demand and prices", goal: "Predict how prices react to events.", words: "supply, demand, equilibrium, price, shortage, surplus, elasticity, price ceiling, minimum wage, monopoly, competition, externality",
      explain: [
        "**Demand:** the higher the price, the less people buy. **Supply:** the higher the price, the more is offered. Where both lines meet is the **equilibrium**.",
        chart({ title: "Demand and supply meet at a price of $6 with 60 pieces", x: { label: "Pieces", max: 120 }, y: { label: "Price", unit: "$", max: 12 }, lines: [{ name: "demand", of: (x) => 12 - x / 10 }, { name: "supply", of: (x) => x / 10 }] }),
        "- Price too high → **surplus**: the shelves stay full, and the price falls.\n- Price too low → **shortage**: lines and empty shelves, and the price rises.",
        "**If something changes,** ask three questions: Does it concern buyers or sellers? Do they want more or less at the same price? Where does the price go?",
        "| Event | Shifts | Price | Quantity |\n|---|---|---|---|\n| Frost destroys oranges | supply down | up | down |\n| A star wears a brand | demand up | up | up |\n| Cheaper machines | supply up | down | up |\n| A cheaper rival product | demand down | down | down |",
        "**Elasticity** says how strongly people react to a price. For insulin hardly at all, for one brand of chips a lot.",
        "**Limits on prices:** a **price ceiling** below the equilibrium (such as a rent limit) helps those who get an apartment, but fewer are offered. A **price floor** such as the minimum wage raises pay. How many jobs it costs is disputed, and studies find different results depending on the height.",
        "**Markets fail sometimes:** a **monopoly** can demand too much. With **externalities**, others pay, for example for dirty air. **Public goods** such as streetlights are hard to sell. Then the state often steps in, and it can also make mistakes."
      ],
      why: "It explains concert tickets, rents, gas prices and your future wage. A wage is a price too.",
      example: ["**Demand:** `Q = 120 − 10P`. **Supply:** `Q = 10P`. Find the price.", "`120 − 10P = 10P`, so `P = 6` and `Q = 60`.", "**The city sets a maximum price of $4.**", "Buyers want `120 − 40 = 80`, sellers offer `40`. **40 are missing.**", "Those who get one pay less. The other half goes home with nothing, or pays more on the side."],
      notes: ["A change of the price itself moves you *along* the line. Everything else moves the *line*."],
      practice: [["Coffee gets more expensive. What happens to the demand for tea?", "It rises, because tea is a substitute."], ["A new factory doubles the supply of phones. What happens to the price?", "It falls."], ["Is the demand for gasoline elastic in the short run?", "Not very. People still have to get to work."]],
      numbers: { task: "Demand: `Q = 200 − 20P`. Supply: `Q = 20P`.", fields: [["Equilibrium price", "dollars", 5, "200 = 40P"], ["Quantity at that price", "", 100, "20 · 5"], ["Shortage if the price may be at most $3", "", 80, "140 − 60"], ["Surplus at a price of $7", "", 80, "140 − 60"], ["The price rises by 10%, and people buy 20% less. Elasticity (without the minus)", "", 2, "20 / 10"]], hints: ["Set demand equal to supply."], solution: "`P = 5`, `Q = 100`. At 3: `140 − 60 = 80`. At 7: `140 − 60 = 80`. `20/10 = 2`: elastic." },
      quiz: [
        ["What happens when the price is below the equilibrium?", "A shortage || More want it than there is.", "A surplus || That's above it.", "Nothing || Somebody goes home without."],
        ["A study shows that chocolate is healthy. What happens?", "Demand and price rise || People want more at every price.", "Supply falls || The makers will rather produce more.", "The price falls || Only if supply grew faster than demand."],
        ["What is an externality?", "An effect on people who weren't part of the deal || Such as noise, smoke, or a neighbor's beautiful garden.", "A tax on imports || That's a tariff.", "A job outside the company || That's outsourcing."]
      ],
      exam: [
        (r, num) => { const p = r.int(2, 9), k = r.int(2, 9); return num(`Demand is Q = ${2 * p * k} − ${k}P and supply is Q = ${k}P. What is the equilibrium price?`, p, [2 * p, k, p * k], `${2 * p * k} = ${2 * k}P, so P = ${p}.`, { front: "$" }); },
        ["A drought destroys half of the wheat. What happens to bread?", "The price rises", ["The price falls", "More bread is sold", "The demand for wheat disappears"], "Less supply at the same demand."],
        ["Which good probably has the least elastic demand?", "Insulin", ["Potato chips", "Movie tickets", "A certain brand of shoes"], "People need it at almost any price."]
      ],
      build: ["Price detective", "Explain a real price.", ["Choose a product whose price changes, such as eggs, flights or used game consoles", "Note the price twice a week for three weeks", "Look for news that could move supply or demand", "Draw the two lines before and after", "Predict the price in two weeks and check it"]]
    },
    {
      id: "econ-macro", title: "The whole economy: growth, jobs and inflation", goal: "Read the three most important numbers in the news.", words: "gdp, inflation, unemployment, recession, federal reserve, interest rate, fiscal policy, monetary policy, budget deficit, national debt, cpi, taxes",
      explain: [
        "**GDP** (gross domestic product) is the value of all final goods and services made in a country in a year: `consumption + investment + government + (exports − imports)`. **Real** GDP takes out the rise in prices. It doesn't measure unpaid work, happiness or how fairly things are shared.",
        "**Unemployment rate:** people without a job who are looking for one, divided by the **labor force** (those with a job plus those looking). Whoever has given up isn't counted.",
        "**Inflation:** prices rise in general, so every dollar buys less. It's measured with a basket of goods (**CPI**). Causes: too much money for too few goods, or rising costs. A little, about 2%, is the goal. Very much destroys savings.",
        "**The cycle:** boom, slowdown, **recession** (a clear drop in the whole economy that lasts for months), recovery.",
        "**Who does what?**",
        "| | Monetary policy | Fiscal policy |\n|---|---|---|\n| Who | the Federal Reserve | Congress and the president |\n| Tool | interest rates, amount of money | taxes and spending |\n| In a recession | lower interest rates | lower taxes or more spending |\n| With high inflation | higher interest rates | higher taxes or less spending |",
        "**Deficit** is what's missing in one year. **Debt** is everything that has piled up.",
        "**Keynesians** want the state to jump in during a crisis. **Others**, such as Milton Friedman or Friedrich Hayek, warn that it often makes things worse and want steady money and free markets. Economists still argue about the right mix."
      ],
      why: "These numbers decide on your interest rate, your raise and elections. With 6% inflation, a raise of 4% is a pay cut.",
      example: ["**A basket of goods costs $250 in one year and $260 in the next.**", "Inflation: `10 / 250 = 4%`", "Your wage rose from $15.00 to $15.45. That's 3%.", "**In real terms, you have about 1% less**, although the number on the paycheck is larger."],
      notes: ["Rule of 70: `70 / percent` tells you roughly after how many years something doubles."],
      practice: [["Does a used car count toward this year's GDP?", "No, only new goods. The dealer's service does count."], ["The Fed raises interest rates. What does it want?", "Less borrowing and spending, and therefore less inflation."], ["Deficit or debt: \"The state spent 1 trillion more than it took in this year.\"", "Deficit."]],
      numbers: { task: "A country has 152 million people with a job and 8 million looking for one. Then prices and growth.", fields: [["Labor force", "million", 160, "152 + 8"], ["Unemployment rate", "%", 5, "8 / 160"], ["The basket rises from $400 to $412. Inflation", "%", 3, "12 / 400"], ["Your wage rises 5%, prices rise 3%. Real change, roughly", "%", 2, "5 − 3"], ["Years until prices double at 7% inflation", "years", 10, "Rule of 70"]], hints: ["Divide by the labor force, not by all people."], solution: "`160`. `5%`. `3%`. `2%`. `70/7 = 10`." },
      quiz: [
        ["Someone gave up looking for work. Are they counted as unemployed?", "No || That's why the rate can look better than things are.", "Yes || Only people who are looking count.", "Only men || Everybody is counted by the same rule."],
        ["Who sets the most important short-term interest rate in the US?", "The Federal Reserve || Independent of the president in its daily decisions.", "The Supreme Court || Courts decide on laws.", "The stock market || It reacts to it."],
        ["What does inflation do to someone who hides $10,000 at home?", "The money buys less every year || The number stays, the value shrinks.", "It grows || Without interest, nothing grows.", "Nothing || The bills are all there, but the prices aren't."]
      ],
      exam: [
        (r, num) => { const a = r.pick([200, 250, 400, 500]), p = r.int(1, 9); return num(`A basket of goods costs $${a} and a year later $${a * (100 + p) / 100}. What is the inflation?`, p, [a * p / 100 + 0.5, p + 10, 100 / p], `${a * p / 100} / ${a} = ${p}%.`, { unit: "%" }); },
        (r, num) => { const u = r.int(2, 9), l = r.int(1, 3) * 100; return num(`${u * l / 100} million people are looking for work and ${l - u * l / 100} million have a job. What is the unemployment rate?`, u, [100 - u, u / 2, u + 10], `${u * l / 100} / ${l} = ${u}%.`, { unit: "%" }); },
        ["What would the Fed usually do against high inflation?", "Raise interest rates", ["Lower interest rates", "Cut taxes", "Print more money"], "Taxes are decided by Congress."]
      ],
      build: ["The state of the nation", "Make a one-page report about the economy today.", ["Look up GDP growth, unemployment and inflation from an official source, for example FRED", "Compare them with five years ago in a graph", "Ask two adults what they feel of it", "Explain one difference between the numbers and the feelings", "Write a forecast for next year and what would prove you wrong"]]
    },
    {
      id: "econ-world", title: "Trade, money and the world", goal: "Explain why countries trade and why some are poor.", words: "international trade, tariff, exchange rate, globalization, trade deficit, development, poverty, bank, interest, stock, entrepreneur, sanctions",
      explain: [
        "Countries trade for the same reason as Ana and Ben: comparative advantage. The pie gets larger. But not everybody gets a larger slice.",
        "**Winners:** customers (lower prices), exporters, many workers in poorer countries. **Losers:** people whose factory closes. Good policy has to think of both.",
        "A **tariff** is a tax on imports. It protects companies at home, makes goods more expensive for buyers, and other countries often answer with their own. Reasons people give for tariffs: security, fairness, young industries. Reasons against: higher prices, trade wars.",
        "**Exchange rate:** the price of one currency in another. If the dollar gets stronger, travel abroad is cheaper, but American goods get more expensive for others.",
        "**Banks** pay savers a little interest and lend to others for more. They link people with money to people with ideas. A **stock** is a small part of a company, a **bond** is a loan to one.",
        "**Why are some countries poor?** There's no single reason: war, corruption, missing schools and roads, disease, location, and the long effects of colonial rule. What often helped: stable laws, education above all for girls, trade, and trust.",
        "In 1990, about a third of all people lived in extreme poverty. Today it's around a tenth or less. Most of that progress came in Asia."
      ],
      why: "Your shirt, your phone and your breakfast connect you with people in ten countries. Economics shows how, and faith asks how we should treat them.",
      example: ["**A tariff of 25% on a bike from abroad**", "Without it: the foreign bike costs $400, the one made at home $460.", "With it: `400 · 1.25 = $500`.", "**Home company:** can sell for $460 or even $490. **Its workers:** keep their jobs.", "**Customers:** pay at least $60 more. **Bike shops:** sell fewer. **The state:** collects $100 for each imported bike.", "Is it worth it? That depends on how many jobs are saved, and what each of them costs the customers."],
      notes: ["Trade between countries isn't a game in which one side has to lose."],
      practice: [["1 euro costs $1.10. What do you pay for a hotel for 90 euros?", "$99"], ["Who pays a tariff first?", "The company that imports. It usually passes at least a part on to the buyers."], ["What is the difference between a stock and a bond?", "With a stock you own a part, with a bond you're lending money."]],
      numbers: { task: "Calculate.", fields: [["Price of a $80 import with a tariff of 15%", "dollars", 92, "80 · 1.15"], ["Dollars for 250 euros at $1.12 per euro", "dollars", 280, "250 · 1.12"], ["A country exports for $320 billion and imports for $410 billion. Its trade balance", "billion dollars", -90, "Exports minus imports"], ["A bank pays 2% on $10,000 and lends it for 7%. Its profit per year before costs", "dollars", 500, "700 − 200"], ["1 dollar costs 150 yen. Dollars for a meal of 1,800 yen", "dollars", 12, "1,800 / 150"]], hints: ["From euros to dollars multiply, from yen to dollars divide."], solution: "`92`. `280`. `−90`: a deficit. `700 − 200 = 500`. `12`." },
      quiz: [
        ["What does a tariff do to prices for customers?", "It usually raises them || Imports get more expensive, and rivals at home can follow.", "It lowers them || Sellers would need a reason for that.", "Nothing, the other country pays || The importer pays it to its own state."],
        ["The dollar gets stronger. Who is happy?", "Americans who travel abroad || Their money buys more.", "American exporters || Their goods get more expensive for others.", "Tourists in New York || Everything costs them more."],
        ["Which one helped many countries out of poverty?", "Education, trade and reliable laws || Usually several at once.", "Printing more money || That makes inflation.", "Cutting off all trade || Hardly any country got rich that way."]
      ],
      exam: [
        (r, num) => { const p = r.int(2, 20) * 10, t = r.pick([10, 20, 25, 50]); return num(`An import costs $${p}. There is a tariff of ${t}%. What does it cost with the tariff?`, p * (1 + t / 100), [p * t / 100, p + t + 1, p * (1 - t / 100)], `${p} · ${1 + t / 100} = ${round(p * (1 + t / 100))}.`, { front: "$" }); },
        ["What is a stock?", "A part of a company", ["A loan to the state", "A kind of tax", "A bank account"], "You share profit and risk."],
        ["What is a trade deficit?", "A country imports more than it exports", ["The state spends more than it takes in", "Companies make losses", "Banks run out of money"], "The state's gap is a budget deficit."]
      ],
      build: ["The biography of a product", "This is the class project. Explain the whole economy with one thing you use.", ["Choose a product and find out what it's made of, and where", "Draw its way through the world with at least five stations", "Estimate how the price is shared: material, work, transport, shop, taxes, profit", "Explain the price with supply and demand, and what happened to it in the last five years", "What would a tariff of 20% change, and for whom?", "What are the working conditions? Use at least two independent sources", "Suppose you make a better version: what would you do differently, and what would it cost?", "Present it in ten slides or a video, and name your sources"]]
    }
  ]);
})();
