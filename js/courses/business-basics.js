// business-basics.js = a course about finding a problem worth solving and checking the numbers.
// What every part of a lesson means is explained in README.md, under "Add a course".
// The two calculators are small web pages. Open "See the code behind this" to read them.
(() => {
  const { code, webPage: page } = MB;

  // Both calculators look the same, so they share this style
  const calculatorStyle = code`
    body { margin: 18px 20px; font-family: system-ui, sans-serif; }
    .controls { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px 28px; margin-bottom: 22px; }
    label { display: grid; grid-template-columns: 1fr auto; gap: 2px 10px; font-size: 15px; }
    label b { font-variant-numeric: tabular-nums; }
    input { grid-column: 1 / -1; width: 100%; height: 26px; margin: 0; accent-color: #0a0a0a; }
    .result { margin: 0 0 14px; font-size: 24px; font-weight: 700; line-height: 1.25; }
  `;

  MB.addCourse({
    id: "business-basics",
    category: "business",
    title: "Business Basics",
    summary: "Find a problem people would pay to have solved, talk to them about it, and check the numbers before you spend your savings.",
    level: "Beginner",
    objectives: [
      "Describe a problem with a person, a situation and a cost",
      "Ask customers questions that bring honest answers",
      "Work out money in, costs and profit",
      "Find out how many sales you need to earn your costs back",
      "Explain your idea in under a minute"
    ],
    modules: [
      {
        title: "Find something people need",
        lessons: [
          // ------------------------------------------------------------ LESSON 1
          {
            id: "problem",
            title: "Start with a problem",
            goal: "Find a problem that people already try to solve.",
            minutes: 25,
            words: ["problem", "idea", "customer", "product", "need", "business", "competition", "start"],
            explain: [
              "A business solves a problem for people who are willing to pay for it. Many ideas fail because they start with a product and then look for somebody who might want it.",
              "Turn it around and start with a problem. A useful description has three parts:",
              "- **Who** has it? A person you could meet, such as *parents of the younger players in our club*.\n- **When** does it happen? A real situation, such as *every Saturday before an away game*.\n- **What does it cost them?** Time, money or trouble.",
              "Then look at what these people do today. Maybe they ask a neighbor, use a spreadsheet or simply live with it. That is your real competition. Your solution has to be clearly better than that.",
              "Start small. *Walking dogs for people in my building who work late* is easier to test than *a service for all pet owners*. If it works in one building, you can always grow."
            ],
            demo: {
              before: {
                title: "Starts with a product",
                text: [
                  "> I want to sell water bottles with my logo on them. Everybody drinks water, so everybody is a customer.",
                  "Who is missing a bottle? Most people already have one. *Everybody* is a warning sign: it means that we don't know the customer yet."
                ]
              },
              after: {
                title: "Starts with a problem",
                text: [
                  "> At our school, the bottles of the first-graders all look alike. Twice a week, a teacher spends ten minutes finding out which one belongs to whom, and parents buy a new one every few months.",
                  "Now we know who has the problem, when it happens and what it costs. A bottle could be the answer. So could a set of waterproof name stickers, which would be much cheaper to try."
                ]
              },
              notes: [
                "The problem leads to several solutions. The product allowed only one.",
                "\"Twice a week\" and \"ten minutes\" are things you can check by asking.",
                "The cheapest solution is often the best one to test first."
              ]
            },
            practice: {
              text: "Take the idea *I want to print T-shirts* and find out whether there is a problem behind it.",
              steps: [
                { task: "Who already needs T-shirts for a reason? Think of groups.", answer: "For example: school teams, bands, clubs, a class before its final trip, helpers at a festival." },
                { task: "Choose one group. When do they need them, and what goes wrong?", answer: "For example: our volleyball team needs shirts for a tournament in five weeks. Most printers want an order of at least 25, and we are nine people." },
                { task: "What does this cost them today?", answer: "They pay for 16 shirts nobody needs, or they play in shirts of different colors. Both are annoying, and the first one is expensive." },
                { task: "What do they do about it now?", answer: "One mother irons letters onto shirts, and they come off after three washes. That's your competition." },
                { task: "Write the problem in one sentence with who, when and what it costs.", answer: "For example: *Small teams pay for shirts they don't need before every tournament, because printers only take large orders.*" }
              ]
            },
            exercise: {
              kind: "written",
              task: [
                "Describe three problems that you noticed in the last two weeks. They can be small. Write one or two sentences for each: who has it, when it happens, and what it costs them.",
                "Then choose the best one and add what people do about it today, and why that isn't good enough."
              ],
              minWords: 80,
              checklist: [
                "Every problem has a person or a group I could really talk to",
                "I say when it happens",
                "I say what it costs: time, money or trouble",
                "For the best one, I know what people do today",
                "I don't mention my own product yet"
              ],
              hints: [
                "Think of the last two weeks at home, at school and on the way there. When did somebody say *That's annoying*?",
                "Is a product already in your sentence? Cross it out and write down what goes wrong without it."
              ],
              sample: [
                "1. Our neighbor is 78 and can't carry drinks up to the fourth floor. Every week he waits until his son has time.\n2. In our school choir, somebody always forgets the sheet music, so two people share one page and nobody sees anything.\n3. People with a food allergy can't tell what is in the cakes at the school festival. They ask at every stand, and in the end they often eat nothing.",
                "I choose number 3. It happens at every festival, five times a year. Today, some parents write a note, but it often gets lost or says only *nuts?*. That isn't good enough, because a wrong answer can be dangerous."
              ]
            },
            quiz: [
              {
                ask: "Which description would help you most to start?",
                options: [
                  { text: "Everybody wants to save time", why: "That is true and too general. Who loses time, and with what?" },
                  { text: "Our school magazine loses half a day every month because articles arrive in ten different formats", right: true, why: "You know who has the problem, how often it happens and what it costs. You can ask them about it tomorrow." },
                  { text: "I have a great idea for an app", why: "That is a solution. We don't know yet what it solves." }
                ]
              },
              {
                ask: "What is the real competition for a new homework planner?",
                options: [
                  { text: "Only other planners", why: "They are part of it. But most students use something else." },
                  { text: "Nothing, because the idea is new", why: "People already get by somehow, or they would have stopped doing homework." },
                  { text: "Whatever students use now: their memory, a note on their hand, a group chat", right: true, why: "Your planner has to be better than what they already do, and that is free." }
                ]
              },
              {
                ask: "Why start with a small group of customers?",
                options: [
                  { text: "You can talk to them, and you see quickly whether it works", right: true, why: "You can ask all of them within a week, and you hear at once what is wrong." },
                  { text: "Small groups pay more", why: "Sometimes, but that isn't the reason." },
                  { text: "Because big ideas are bad", why: "They aren't. They are just easier to reach in small steps." }
                ]
              }
            ],
            project: {
              title: "A problem diary",
              brief: ["For one week, collect problems the way a photographer collects pictures. At the end you'll have a list to choose from, and you'll look at everyday things differently."],
              steps: [
                "Carry a small notebook or use the notes on your phone.",
                "Write down at least three problems a day. Listen for sentences such as *That's annoying* or *Every time I have to...*",
                "Note who, when and what it costs them.",
                "At the end of the week, mark the problems that came up more than once.",
                "Choose three and find out what people do about them today.",
                "Pick the one you'd most like to solve, and write it in one sentence."
              ]
            }
          },
          // ------------------------------------------------------------ LESSON 2
          {
            id: "customers",
            title: "Talk to customers",
            goal: "Ask questions that bring honest answers.",
            minutes: 30,
            words: ["customer", "customers", "interview", "question", "questions", "ask", "listen", "feedback", "research"],
            explain: [
              "People are polite. If you ask *Would you buy this?*, many say yes to be nice, and later they don't buy anything.",
              "Ask about the past, because nobody has to guess there: *When did this last happen? What did you do then? What did it cost you?*",
              "Don't tell them your idea at the beginning. As soon as they know it, they talk about your idea and stop talking about their life.",
              "Ask open questions, and wait. After a pause, the interesting part often comes. You should talk much less than the other person.",
              "Write down their exact words. After about five conversations, some things have usually come up more than once. Those are the ones that matter.",
              "Watch for real signs of interest. *Great idea!* costs nothing. *Can you do it for me on Friday?* does.",
              "Talk to people you know, or take an adult with you. Never go alone into the home of somebody you don't know."
            ],
            demo: {
              text: "Nora wants to offer bicycle cleaning. She talks to a neighbor.",
              before: {
                title: "Asks for a compliment",
                text: [
                  "> **Nora:** I'm starting a bicycle cleaning service! Would you use it?\n> **Neighbor:** Oh, what a lovely idea. Sure.\n> **Nora:** And would you pay 15 dollars?\n> **Neighbor:** Why not!",
                  "Nora is happy, and she knows nothing. The neighbor was being nice."
                ]
              },
              after: {
                title: "Asks about real life",
                text: [
                  "> **Nora:** When did you last clean your bicycle?\n> **Neighbor:** Hm. In spring, I think.\n> **Nora:** And how did that go?\n> **Neighbor:** The cleaning was fine. But afterwards the brakes squeaked, and I've been riding like that ever since.\n> **Nora:** What have you done about it?\n> **Neighbor:** Nothing. The shop has a three-week waiting list.",
                  "The dirt was never the problem. The brakes are."
                ]
              },
              notes: [
                "In the second conversation, Nora never mentions her idea.",
                "Her questions are short and open. None of them can be answered with only yes or no.",
                "She learned something she wasn't looking for: people wait three weeks for small repairs."
              ]
            },
            practice: {
              text: "These questions sound friendly but bring useless answers. Repair them.",
              steps: [
                { task: "*Would you buy a healthy snack box for 5 dollars?*", answer: "Better: *What did you eat in the last break? How did you decide on that?* You find out what people really do and what matters to them." },
                { task: "*Don't you think the bus is always too late?*", answer: "Better: *How did you get to school yesterday? How was it?* The first version puts the answer into their mouth." },
                { task: "*Do you like our website?*", answer: "Better: *Please find out when we open on Saturday. Tell me what you're thinking while you look.* Watching brings more than asking for an opinion." },
                { task: "*How much would you pay for tutoring?*", answer: "Better: *Have you ever paid for tutoring? What did it cost, and was it worth it?* A price somebody has paid is a fact." },
                { task: "Somebody says: *That's a great idea, you should do it!* What do you ask next?", answer: "For example: *Thank you! When did you last need something like this?* If they can't think of anything, it was a compliment." }
              ]
            },
            exercise: {
              kind: "written",
              task: [
                "Take the problem you chose in [lesson 1](#/lesson/business-basics/problem). Write five questions for the people who have it.",
                "Then talk to one of them for ten minutes. It can be somebody in your family or a friend. Write down what you heard, in their words, and what surprised you."
              ],
              minWords: 80,
              checklist: [
                "None of my questions starts with *Would you*",
                "At least one question asks about the last time it happened",
                "I didn't mention my idea before the end",
                "I wrote down at least one exact sentence they said",
                "I noted something I had expected and that turned out to be different"
              ],
              hints: [
                "Start your questions with *when*, *what* or *how*, and ask about something that has already happened.",
                "Write down before the conversation what you expect to hear. Then it's easy to see afterwards what surprised you."
              ],
              sample: [
                "**Questions:** When were you last at a school festival? What did you eat there? How did you find out what was in it? Has it ever gone wrong? What do you do when nobody knows?",
                "**I talked to** my cousin, who is allergic to nuts. She said: *I don't even ask anymore, I bring my own sandwich.* Two years ago she had a rash because the knife had been used for another cake.",
                "**Surprise:** I had thought that people wanted a list of ingredients. She doesn't trust lists, because of the knives. She would like one stand where there are no nuts at all."
              ]
            },
            quiz: [
              {
                ask: "Which question brings the most honest answer?",
                options: [
                  { text: "Would you use an app for this?", why: "It asks about the future, and people are polite. Almost everybody says yes." },
                  { text: "How did you solve this the last time?", right: true, why: "It is about something that really happened, so nobody has to guess." },
                  { text: "Isn't this problem terrible?", why: "It already contains the answer you want to hear." }
                ]
              },
              {
                ask: "Somebody is excited about your idea. What is the strongest sign that they mean it?",
                options: [
                  { text: "They say it's brilliant", why: "Compliments are nice and cost nothing." },
                  { text: "They share it with a heart", why: "That takes one second. It's friendly, but it doesn't show a need." },
                  { text: "They ask when they can have it and give you their number", right: true, why: "They give you something of value: their time and their contact." }
                ]
              },
              {
                ask: "Four of five people tell you that your problem doesn't bother them. What now?",
                options: [
                  { text: "Look for another problem, perhaps one they mentioned", right: true, why: "It hurts a little, but it saved you weeks of work and your money." },
                  { text: "Explain the problem to them better", why: "If you have to convince people that they have a problem, they won't pay for the solution." },
                  { text: "Build it anyway and hope", why: "Then you find out the same thing later, and it costs more." }
                ]
              }
            ],
            project: {
              title: "Five conversations",
              brief: ["Talk to five people who have the problem you want to solve. Then decide: go on, change the idea, or choose another problem."],
              steps: [
                "Write down what you believe about the problem. You'll check these points.",
                "Prepare five open questions about the past.",
                "Talk to five people for about ten minutes each. Write down exact words, and ask before you record anybody.",
                "Put the notes side by side. What did at least three people say?",
                "Compare it with what you believed at the beginning. What was wrong?",
                "Decide, and write down your reasons in three sentences.",
                "Thank all five and tell them what you decided."
              ]
            }
          }
        ]
      },
      {
        title: "Check the numbers",
        lessons: [
          // ------------------------------------------------------------ LESSON 3
          {
            id: "profit",
            title: "Price, costs and profit",
            goal: "Work out what is left at the end of the day.",
            minutes: 35,
            words: ["price", "cost", "costs", "profit", "revenue", "fixed", "variable", "margin", "money", "loss", "calculate"],
            explain: [
              "Money that comes in is not the same as money you've earned. First you have to subtract your costs.",
              "**Revenue** is everything your customers pay you: price × number sold.",
              "**Variable costs** grow with every piece you sell, such as material and packaging. **Fixed costs** stay the same whether you sell one piece or a hundred, such as the fee for a stand.",
              "**Profit** is what is left: revenue − fixed costs − variable costs. If the result is below zero, it is a **loss**.",
              "Write down your hours too. If you earn 20 dollars in 10 hours, you should know that before you decide to go on.",
              "Count things you've already bought as well. Ten candles that nobody wanted cost you just as much as ten candles you sold."
            ],
            demo: {
              kind: "web",
              hideCode: true,
              text: "A stand with homemade lemonade. Move the sliders and watch what is left.",
              files: {
                "index.html": page("Profit calculator", code`
                  <div class="controls">
                    <label>Price per cup <b></b><input type="range" id="price" min="0.5" max="6" step="0.5" value="2.5"></label>
                    <label>Costs per cup <b></b><input type="range" id="cost" min="0" max="4" step="0.25" value="0.75"></label>
                    <label>Cups sold <b></b><input type="range" id="sold" min="0" max="80" value="30"></label>
                    <label>Fee for the stand <b></b><input type="range" id="fee" min="0" max="80" step="5" value="25"></label>
                  </div>
                  <p class="result" id="result" role="status"></p>
                  <div class="bars">
                    <span>Money in</span><div><i id="bar-in"></i></div><b id="in"></b>
                    <span>Stand</span><div><i id="bar-fee"></i></div><b id="out-fee"></b>
                    <span>Cups</span><div><i id="bar-cups"></i></div><b id="out-cups"></b>
                  </div>
                `, "phone", "style", "script"),
                "style.css": calculatorStyle + code`
                  .bars { display: grid; grid-template-columns: auto 1fr auto; gap: 8px 14px; align-items: center; font-size: 15px; }
                  .bars div { height: 20px; background: #ededf0; }
                  .bars i { display: block; height: 100%; background: #6b6b75; }
                  #bar-in { background: #0a0a0a; }
                  .bars b { text-align: right; font-variant-numeric: tabular-nums; }
                `,
                "script.js": code`
                  const find = (id) => document.getElementById(id);
                  const dollars = (amount) => (amount < 0 ? "−" : "") + "$" + Math.abs(amount).toFixed(2);

                  const update = () => {
                    const [price, cost, sold, fee] = ["price", "cost", "sold", "fee"].map((id) => Number(find(id).value));

                    // The calculation from this lesson
                    const revenue = price * sold;
                    const cups = cost * sold;
                    const profit = revenue - fee - cups;

                    find("result").textContent = profit > 0 ? "Profit: " + dollars(profit)
                      : profit < 0 ? "Loss: " + dollars(-profit)
                      : "Exactly zero. All costs are paid, and nothing is left.";

                    // Every bar uses the same scale, so you can compare their lengths
                    const longest = Math.max(revenue, fee, cups, 1);
                    for (const [name, amount] of [["in", revenue], ["fee", fee], ["cups", cups]]) {
                      find("bar-" + name).style.width = (100 * amount) / longest + "%";
                    }
                    find("in").textContent = dollars(revenue);
                    find("out-fee").textContent = "−" + dollars(fee);
                    find("out-cups").textContent = "−" + dollars(cups);

                    // Show the value beside each slider
                    for (const slider of document.querySelectorAll("input")) {
                      slider.previousElementSibling.textContent = slider.id === "sold" ? slider.value : dollars(Number(slider.value));
                    }
                  };
                  document.addEventListener("input", update);
                  update();
                `
              },
              notes: [
                "Move only *Cups sold*. The fee for the stand stays the same. That is what *fixed* means.",
                "Set the cups to 10. The stand now makes a loss, although money comes in.",
                "Raise the costs per cup until they are higher than the price. What happens if you sell more now?"
              ]
            },
            practice: {
              text: "Work it out together: you sell handmade candles at a market. Take paper and a pencil.",
              steps: [
                { task: "For one candle you need wax for $2.00, a wick for $0.30 and a jar for $0.70. What are the variable costs of one candle?", answer: "$2.00 + $0.30 + $0.70 = $3.00" },
                { task: "The table costs $20 for the day, and you spend $5 on a sign. What are your fixed costs?", answer: "$25. You pay them even if nobody buys anything." },
                { task: "You sell 15 candles for $7 each. What is your revenue?", answer: "15 × $7 = $105. It feels like a lot, but it isn't your profit yet." },
                { task: "What is your profit?", answer: "All costs: $25 + 15 × $3 = $70. Profit: $105 − $70 = $35." },
                { task: "The next time it rains, and you sell 5 of the 15 candles you made. Calculate again.", answer: "Revenue: 5 × $7 = $35. Costs: $25 + 15 × $3 = $70, because you made 15 candles. That is a loss of $35 on this day. The ten candles that are left can still be sold at the next market." }
              ]
            },
            exercise: {
              kind: "numbers",
              task: [
                "You sell key rings at a school fair. The material for one costs $1.50, and the packaging costs $0.50. Your stand costs $30.",
                "You sell 25 key rings for $6 each, and none are left over."
              ],
              fields: [
                { label: "Variable costs of one key ring", unit: "dollars", answer: 2, help: "Add up everything you need for one piece. The stand doesn't belong here." },
                { label: "Revenue", unit: "dollars", answer: 150, help: "Price × number sold." },
                { label: "All costs together", unit: "dollars", answer: 80, help: "The stand, plus the variable costs of all 25 key rings." },
                { label: "Profit", unit: "dollars", answer: 70, help: "Revenue − all costs." },
                { label: "You worked 10 hours in total. Profit per hour", unit: "dollars", answer: 7, help: "Divide the profit by the hours." }
              ],
              hints: [
                "Make two lists: costs you have once, and costs you have for every key ring.",
                "The variable costs of 25 key rings are 25 × $2.",
                "Go step by step: revenue first, then all costs, then subtract."
              ],
              solution: "1. $1.50 + $0.50 = **$2.00** for one key ring\n2. 25 × $6 = **$150** revenue\n3. $30 + 25 × $2 = **$80** costs\n4. $150 − $80 = **$70** profit\n5. $70 ÷ 10 hours = **$7** per hour"
            },
            quiz: [
              {
                ask: "You sold cakes for $90. The ingredients cost $35 and the stand $20. What is your profit?",
                options: [
                  { text: "$90", why: "That is the revenue. The costs still have to be subtracted." },
                  { text: "$55", why: "You subtracted only the ingredients. The stand is missing." },
                  { text: "$35", right: true, why: "$90 − $35 − $20 = $35." }
                ]
              },
              {
                ask: "Which of these is a fixed cost for a stand that sells waffles?",
                options: [
                  { text: "Flour and eggs", why: "The more waffles you sell, the more you need. That's variable." },
                  { text: "Renting the waffle iron for the day", right: true, why: "It costs the same for 5 waffles as for 100." },
                  { text: "Paper plates", why: "You need one for every waffle, so they are variable." }
                ]
              },
              {
                ask: "Each bracelet costs you $4 to make, and you sell it for $3. What happens if you sell a lot of them?",
                options: [
                  { text: "Your loss grows with every bracelet", right: true, why: "Each sale loses you $1. Selling more makes it worse." },
                  { text: "At some point you make a profit", why: "Only if every sale brings in more than it costs. Here it is the other way round." },
                  { text: "It evens out", why: "There is nothing that could even it out. The price has to go up, or the costs have to go down." }
                ]
              }
            ],
            project: {
              title: "Your cost sheet",
              brief: ["Make a cost sheet for something you could really sell: bracelets, baked goods, car washing, tutoring. In the end you'll know which price you need."],
              steps: [
                "Write down everything you need for one piece or one job, with real prices from a shop.",
                "Write down everything you pay only once.",
                "Measure how long one piece takes. Do it once with a stopwatch.",
                "Find out what others charge for something similar.",
                "Calculate the profit for 5, 20 and 50 sales at your price.",
                "Try a price that is 20% higher and one that is 20% lower. What changes?",
                "Show the sheet to somebody who has run a business or a stand, and ask what you forgot."
              ]
            }
          },
          // ------------------------------------------------------------ LESSON 4
          {
            id: "break-even",
            title: "Break even and pitch",
            goal: "Find out how many sales you need, and explain your idea.",
            minutes: 40,
            words: ["break-even", "break even", "pitch", "margin", "sales", "fixed costs", "invest", "explain", "idea"],
            explain: [
              "Before you spend money, ask one question: how many do I have to sell until my costs are paid? This number is called the **break-even point**.",
              "Each sale first pays for itself. What is left is the **margin**: price − variable costs. If you sell something for $6 that costs you $2, the margin is $4.",
              "The margins together have to pay the fixed costs. Break-even point = fixed costs ÷ margin. With a stand for $30 and a margin of $4, that is 7.5. You can't sell half a piece, so you need 8 sales.",
              "Then compare the number with real life. Eight sales on a day with 200 visitors sounds possible. Eighty doesn't. If the number is too high, change the price, the costs or the plan while it is still free.",
              "With these numbers you can explain your idea in under a minute. That is called a **pitch**. It says what the problem is, who has it, how you solve it, why the numbers work, and what you need from the listener."
            ],
            demo: {
              kind: "web",
              hideCode: true,
              text: "Each dot is one sale. Below the line, you're still paying for your costs. Move the sliders and see when you cross it.",
              files: {
                "index.html": page("Break-even calculator", code`
                  <div class="controls">
                    <label>Price <b></b><input type="range" id="price" min="1" max="12" step="0.5" value="6"></label>
                    <label>Costs per piece <b></b><input type="range" id="cost" min="0" max="8" step="0.5" value="2"></label>
                    <label>Fixed costs <b></b><input type="range" id="fixed" min="5" max="120" step="5" value="30"></label>
                  </div>
                  <p class="result" id="result" role="status"></p>
                  <svg id="chart" viewBox="0 0 680 210" role="img" aria-label="Profit after each sale. The text above says at which sale the costs are paid."></svg>
                `, "phone", "style", "script"),
                "style.css": calculatorStyle + code`
                  svg { display: block; width: 100%; }
                  line { stroke: #0a0a0a; stroke-width: 1.5; }
                  text { font-size: 14px; fill: #3c3c44; }
                  @media (max-width: 480px) { text { font-size: 28px; } } /* the picture shrinks on phones, the words must not */
                  .paying { fill: #ffffff; stroke: #6b6b75; stroke-width: 1.5; }
                  .earning { fill: #0a0a0a; }
                  .first { fill: #ffffff; stroke: #0a0a0a; stroke-width: 4; }
                `,
                "script.js": code`
                  const find = (id) => document.getElementById(id);
                  const dollars = (amount) => (amount < 0 ? "−" : "") + "$" + Math.abs(amount).toFixed(2).replace(".00", "");
                  const sales = 40; // how many sales the picture shows

                  const update = () => {
                    const [price, cost, fixed] = ["price", "cost", "fixed"].map((id) => Number(find(id).value));
                    for (const slider of document.querySelectorAll("input")) slider.previousElementSibling.textContent = dollars(Number(slider.value));

                    // The calculation from this lesson. Math.ceil rounds up to a whole sale.
                    const margin = price - cost;
                    const needed = Math.ceil(fixed / margin);
                    const profitAfter = (n) => n * margin - fixed;

                    find("result").textContent = margin <= 0
                      ? "You lose money or earn nothing with every sale, so the costs are never paid."
                      : "Sale number " + needed + " pays the last of your costs." + (needed > sales ? " That is more than this picture can show." : "");

                    // Turn numbers into places in the picture
                    const best = Math.max(profitAfter(sales), 20);
                    const worst = Math.min(profitAfter(sales), -fixed);
                    const x = (n) => 60 + (n / sales) * 600;
                    const y = (profit) => 18 + ((best - profit) / (best - worst)) * 160;

                    let picture = '<line x1="60" x2="670" y1="' + y(0) + '" y2="' + y(0) + '"/>';
                    picture += '<text x="0" y="' + (y(0) + 5) + '">$0</text>';
                    for (let n = 1; n <= sales; n++) {
                      const kind = n === needed ? "first" : profitAfter(n) < 0 ? "paying" : "earning";
                      picture += '<circle class="' + kind + '" cx="' + x(n) + '" cy="' + y(profitAfter(n)) + '" r="' + (n === needed ? 7 : 5) + '"/>';
                      if (n % 10 === 0) picture += '<text x="' + x(n) + '" y="206" text-anchor="middle">' + n + (n === 10 ? " sales" : "") + "</text>";
                    }
                    find("chart").innerHTML = picture;
                  };
                  document.addEventListener("input", update);
                  update();
                `
              },
              notes: [
                "With the first settings, the eighth sale pays the last of the costs. From then on, every sale brings $4 of profit.",
                "Raise the price from $6 to $7. How many sales do you save?",
                "Now lower the fixed costs to $15. Which change helps more?",
                "The picture assumes that people buy just as much at a higher price. In real life, a higher price can cost you customers."
              ]
            },
            practice: {
              text: "Check an idea together: a sandwich stand at a football tournament.",
              steps: [
                { task: "The stand costs $40 for the day. A sandwich costs $1.50 to make and sells for $4. What is the margin?", answer: "$4 − $1.50 = $2.50" },
                { task: "How many sandwiches do you have to sell until the $40 are paid?", answer: "$40 ÷ $2.50 = 16 sandwiches." },
                { task: "Last year, about 60 people came. Is 16 realistic?", answer: "It's about every fourth person. That is possible, but find out first: what did people eat last year, and did they bring their own food?" },
                { task: "You also want to earn $50 for your team. How many sandwiches now?", answer: "($40 + $50) ÷ $2.50 = 36 sandwiches. More than half of all visitors would have to buy one, and that is a lot." },
                { task: "What could you change?", answer: "You could charge $4.50, find a table for free, or sell drinks as well. Without the $40, you need only 20 sandwiches for the team's $50." },
                { task: "Put it into a pitch of four or five sentences. Say it aloud.", answer: "For example: *At the tournament, 60 people stand beside the field all day, and the next shop is two kilometers away. We sell fresh sandwiches for $4, right at the field. If the club lends us a table, we need 20 sales to earn $50 for new balls. Can we have the table from the club room on Saturday?*" }
              ]
            },
            exercise: {
              kind: "numbers",
              task: [
                "You want to repair bicycles in your neighborhood. A good set of tools costs $120. For each repair you need small parts for $4, and you charge $16.",
                "Always round up to whole repairs and whole weekends."
              ],
              fields: [
                { label: "What is the margin of one repair?", unit: "dollars", answer: 12, help: "Price − variable costs. The tools don't belong here, because you buy them once." },
                { label: "How many repairs until the tools are paid?", unit: "repairs", answer: 10, help: "Fixed costs ÷ margin." },
                { label: "A friend says: charge only $14. How many repairs do you need then?", unit: "repairs", answer: 12, help: "Work out the new margin first." },
                { label: "You stay with $16 and do 3 repairs per weekend. After how many weekends are the tools paid?", unit: "weekends", answer: 4, help: "Divide the repairs you need by 3, and round up." },
                { label: "What is your total profit after 24 repairs at $16?", unit: "dollars", answer: 168, help: "24 margins, minus the tools." }
              ],
              hints: [
                "The tools are your fixed costs. The small parts are the variable costs.",
                "With a price of $14, the margin is only $10.",
                "After 3 weekends you have done 9 repairs. Is that enough?"
              ],
              solution: "1. $16 − $4 = **$12**\n2. $120 ÷ $12 = **10** repairs\n3. $14 − $4 = $10, and $120 ÷ $10 = **12** repairs\n4. 10 ÷ 3 = 3.33, rounded up: **4** weekends\n5. 24 × $12 = $288, and $288 − $120 = **$168**"
            },
            quiz: [
              {
                ask: "Your break-even point is 7.5 sales. How many do you have to sell?",
                options: [
                  { text: "7", why: "After 7 sales, a small part of your costs is still unpaid." },
                  { text: "8", right: true, why: "You can't sell half a piece, so you always round up." },
                  { text: "7.5", why: "Nobody buys half a key ring." }
                ]
              },
              {
                ask: "You'd have to sell 300 cups, but only 100 people come. What do you do?",
                options: [
                  { text: "Change the price, the costs or the plan before you start", right: true, why: "On paper, every change is free. After you've paid for the stand, it isn't." },
                  { text: "Start and hope for good weather", why: "Even if every person bought two cups, it wouldn't be enough." },
                  { text: "Stop calculating, because it only discourages you", why: "The numbers don't cause the problem. They show it while you can still do something." }
                ]
              },
              {
                ask: "What makes a pitch strong?",
                options: [
                  { text: "Many technical words", why: "They make it harder to follow. Use words your listener uses." },
                  { text: "A clear problem, your solution, one number that shows it works, and a request", right: true, why: "The listener understands why it matters and what you want from them." },
                  { text: "Everything you know about the topic", why: "You have less than a minute. If they want to know more, they'll ask." }
                ]
              }
            ],
            project: {
              title: "Pitch your idea",
              brief: ["Put everything from this course on one page and present it in under a minute. If you'd like to start for real afterwards, ask first which rules apply where you live. Selling food, for example, often needs a permit, and if you're under 18, talk to your parents before you begin."],
              steps: [
                "Write one sentence for each part: the problem, who has it, your solution, the numbers, your request.",
                "Put the proof from your conversations next to it, with one real quote.",
                "Calculate the break-even point and compare it with the number of people you can reach.",
                "Say the pitch aloud and measure the time. Cut it until it's under 60 seconds.",
                "Present it to somebody who doesn't know the idea.",
                "Ask them to explain it back to you. What was missing or wrong?",
                "Improve the page, and decide on the smallest test you could do next week."
              ]
            }
          }
        ]
      }
    ]
  });
})();
