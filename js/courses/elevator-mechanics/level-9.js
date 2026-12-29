// level-9.js = Elevator Mechanics, level 9: aptitude tests, application, readiness (modules 34 to 36 of the curriculum).
// The facts about the apprenticeship come from neiep.org, iuec.org and bls.gov (December 2026). Check them once a year.
(() => {
  const { q, n, p, sites } = MB.write;
  const { lessonTrade: trade } = MB;

  MB.addLevel("elevator-mechanics", {
    title: "Aptitude test and application",
    text: "The last stretch: tests against the clock, the application, the interview, and an honest answer to the question whether you're ready.",
    skills: ["Test strategy for math and mechanics", "Reading and spatial questions", "Application and interview", "Knowing your own strengths and gaps"],
    project: "application",
    lessons: [
      // ------------------------------------------------------------ 9.1
      {
        id: "aptitude-math-mechanical", stage: "Advanced", title: "Test training: math and mechanics",
        goal: "Work fast and safely under time pressure in the math and mechanical parts.", minutes: 50,
        words: ["aptitude test", "eiat", "test strategy", "mental math", "time management", "practice test", "exam"],
        objectives: ["Know how the EIAT is built", "Plan your time", "Use shortcuts and estimates", "Learn from your mistakes in a structured way"],
        explain: [
          "The entrance test of the program from NEIEP and IUEC is called **EIAT** (Elevator Industry Aptitude Test). According to its official study guide it's taken on paper and has 100 multiple choice questions in three parts.",
          "| Part | Questions | What about |\n|---|---|---|\n| Reading comprehension | 35 | texts, also with gaps to fill |\n| Mechanical aptitude | 35 | simple machines, levers, gears, pulleys, hydraulics |\n| Math | 30 | fractions, decimals, percent, order of operations, algebra |",
          "You need **70%**. Knowledge of the trade isn't required. The study guide is free, and you find it below. The official pages don't name a time limit, so ask your local about it. Our practice test gives you 90 minutes. That's our own choice. You find it on your [performance page](#/performance/elevator-mechanics): scroll down to **Aptitude practice**, it's the last one in the list.",
          "### Three rounds",
          "1. **Round one:** everything you can do at once. Skip the rest and mark it.\n2. **Round two:** the ones that need calculation.\n3. **Round three:** the hard ones. Cross out what's impossible, then decide.",
          "In a test where wrong answers cost nothing, an empty answer is a present that you turn down. Find out whether that's the case.",
          "### Shortcuts",
          "- **Percent backward:** 16% of 25 is the same as 25% of 16. That's 4.\n- **× 5** is half of × 10. **÷ 5** is × 2, then ÷ 10.\n- **× 25** is × 100 ÷ 4.\n- **Compare fractions** crosswise: 5/8 or 7/11? `5 × 11 = 55`, `7 × 8 = 56`. 7/11 is bigger.\n- **Put the answers in:** in an equation, just try the given answers, the middle one first.\n- **\"No answer\"** can be a choice in the official test. So estimate isn't always enough. Calculate to the end.",
          "### A diary of mistakes",
          "After each practice test, sort your mistakes: **didn't know**, **calculated wrong**, **read wrong**, **no time**. Each kind needs different medicine. Whoever only counts points doesn't get better."
        ],
        why: "Many people fail not for lack of knowledge, but because of time and nerves. Both can be trained, and this is the place.",
        terms: [["EIAT", "Elevator Industry Aptitude Test"], ["Multiple choice", "Choose one of several answers"], ["Elimination", "Crossing out what can't be right"], ["Study guide", "The official booklet with examples"]],
        worked: [
          { title: "with elimination", text: "`3/8 + 5/12 = ?`  A: 8/20, B: 19/24, C: 15/96, D: 1 1/24", steps: ["Estimate: 3/8 is a bit less than half, 5/12 too. The sum is **a bit less than 1**.", "D is more than 1: out. A is 0.4 and C is 0.16: out.", "**B** remains. Check: `9/24 + 10/24 = 19/24`. Ten seconds."] },
          { title: "put the answers in", text: "`7x − 12 = 3x + 20`.  A: 6, B: 7, C: 8, D: 9", steps: ["Try B: `49 − 12 = 37` and `21 + 20 = 41`. Left too small, so x is bigger.", "Try C: `56 − 12 = 44` and `24 + 20 = 44`. **C.**"] }
        ],
        demo: { before: { title: "From front to back", text: ["Question 7 is hard. Six minutes of struggle.", "At the end, 14 questions are still empty, and eight of them would have been easy."] }, after: { title: "In rounds", text: ["Question 7 gets a mark and is skipped.", "After 50 minutes, 80 are done. For the 20 hard ones, 40 minutes are left, that's 2 minutes each."] },
          notes: ["An easy question counts as much as a hard one.", "Look at the clock at fixed points: after 25, 50 and 75 questions."] },
        practice: { text: "In your head, 30 seconds each.", steps: [
          p("32% of 25", "25% of 32 = **8**."), p("`48 × 25`", "`4,800 ÷ 4 =` **1,200**."), p("Which is bigger, 4/7 or 5/9?", "`4 × 9 = 36`, `5 × 7 = 35`. **4/7**."),
          p("Nine gears in a row, the first turns left. The ninth?", "Odd number: **left**."), p("240 lb hang on 3 ropes, and the force has to be pulled by 2 people. How much does each pull?", "`240 ÷ 3 ÷ 2 =` **40 lb**.") ] },
        exercise: { kind: "numbers", task: ["Set a timer to **8 minutes**. No calculator. Then type in your answers."],
          fields: [n("5/6 − 1/4, as a decimal with three digits", "", 0.583, "7/12", 0.001), n("15 is 37.5% of which number?", "", 40, "37.5% = 3/8"), n("18 − 2 × (3² − 5)", "", 10, "Bracket: 4. Then multiply."), n("Solve 6(x − 2) = 4x + 10", "", 11, "6x − 12 = 4x + 10"), n("A lever: 240 lb, 2 ft from the fulcrum. Force at 8 ft", "lb", 60, "480 ÷ 8"), n("A piston with 4 sq in gets 80 lb. Force at a piston with 30 sq in", "lb", 600, "20 psi × 30"), n("Gear with 18 teeth at 200 rpm drives one with 45 teeth. Speed", "rpm", 80, "3,600 ÷ 45")],
          hints: ["If you got stuck: which rule was missing? Write it into your diary.", "3/8 of a number is 15, so 1/8 is 5.", "Teeth × speed is the same on both sides."],
          solution: "1. 10/12 − 3/12 = 7/12 = **0.583**\n2. 15 ÷ 3 × 8 = **40**\n3. 18 − 2 × 4 = **10**\n4. 2x = 22, x = **11**\n5. **60 lb**\n6. 80 ÷ 4 = 20 psi, × 30 = **600 lb**\n7. 3,600 ÷ 45 = **80 rpm**" },
        quiz: [
          q("What do you do with a question that you don't understand after 40 seconds?", 2, ["Stay until it's solved", "It costs you easy points elsewhere."], ["Leave the room", "No."], ["Mark it and come back later", "In round three."]),
          q("How many of the 100 questions in the official test are math?", 0, ["30", "35 reading, 35 mechanical, 30 math."], ["50", "Less than many people think."], ["100", "Two thirds aren't about math at all."]),
          q("24% of 50 = ?", 1, ["1.2", "One zero is missing."], ["12", "50% of 24."], ["26", "That's subtraction."]),
          q("Most of your mistakes are \"read wrong\". What helps?", 2, ["Learn more formulas", "You know them."], ["Calculate faster", "Then you read even worse."], ["Underline what's asked, and compare at the end", "Two seconds per question."])
        ],
        project: { title: "Four weeks to the test", brief: ["Follow a plan with real practice tests, and keep a diary of mistakes."], steps: ["Week 1: open your [performance page](#/performance/elevator-mechanics) and scroll down to **Aptitude practice**. Take \"Math, beginner\" and \"Mechanical, beginner\". Sort all mistakes into the four kinds.", "Each day, 20 minutes in your two weakest lessons. Your [performance page](#/performance/elevator-mechanics) names them under **What to do next**. In the lesson, go to step 4 and scroll down to **More exercises**.", "Week 2: the intermediate tests from the same list. Week 3: the advanced ones.", "Week 4: the full practice test, the last one in that list, at a table, on time, without a phone. Then once more after five days.", "Goal: 80% or more twice in a row. The real test asks for 70%, and nerves cost a few points."] },
        summary: ["35 reading, 35 mechanical, 30 math, 70% to pass.", "Three rounds: easy, calculate, hard.", "Estimate and eliminate, then calculate to the end.", "Sort mistakes by kind."],
        resources: [["Official study guide for the EIAT (PDF)", "https://www.neiep.org/wp-content/uploads/2024/08/study-guide-eiat-2024.pdf", "from NEIEP, free"], sites.khan("math/arithmetic", "Arithmetic")]
      },
      // ------------------------------------------------------------ 9.2
      {
        id: "aptitude-reading-space", stage: "Advanced", title: "Test training: reading, patterns, space",
        goal: "Answer questions about texts exactly, continue patterns, and turn shapes in your head.", minutes: 45,
        words: ["reading comprehension", "cloze", "spatial reasoning", "pattern", "sequence", "rotation", "mirror", "blocks"],
        objectives: ["Find answers in the text instead of in your memory", "Fill gaps by meaning and grammar", "Recognize number patterns", "Turn and count shapes"],
        explain: [
          "### Reading",
          "One rule beats all others: **the answer is in the text.** Not in your knowledge, not in your opinion. If an option sounds true but isn't in the text, it's wrong.",
          "1. Read the questions first, then the text.\n2. Underline names, numbers and small words: *only, unless, before, except, all, some*.\n3. For each answer, put your finger on the sentence that proves it.\n4. Options with *always* or *never* are often wrong. The text rarely goes that far.",
          "Four kinds of questions come again and again: main idea, detail, meaning of a word in context, and what follows from the text.",
          "### Texts with gaps",
          "Read the whole sentence, also the one after it. Which kind of word is missing: a thing, an action, a link? Connecting words show the direction: **however** turns, **therefore** concludes, **because** gives a reason. Say the finished sentence in your head.",
          "### Number patterns",
          "Write the differences between the numbers. `4, 7, 12, 19, 28`: differences 3, 5, 7, 9. Next is 11, so 39. If the differences don't help, try times, squares, or two patterns that take turns.",
          "### Shapes in space",
          "**Turned or mirrored?** Pick one special corner. Go clockwise from it and name what follows. In a turned shape the order stays, in a mirrored one it's reversed.",
          trade`
            size 440 170
            fill 50,30 80,30 80,90 110,90 110,120 50,120 soft blue
            fill 200,60 290,60 290,90 230,90 230,120 200,120 soft blue
            fill 390,30 360,30 360,90 330,90 330,120 390,120 soft orange
            text 80 150 "shape"
            text 245 150 "turned"
            text 360 150 "mirrored"
          `,
          "**Stacks of blocks:** seen from above, each square gets a number: how high is the stack? Add them all up, and no hidden block gets forgotten. From the front, you see the highest stack in each column."
        ],
        why: "Reading and mechanics count more than math in the official test: 35 questions each. The space and pattern questions here go beyond the official guide. They train your eye for drawings, and other companies test them.",
        terms: [["Main idea", "What the whole text is about, in one sentence"], ["Context", "The words around a word"], ["Inference", "What must be true if the text is true"], ["Rotation", "Turning a shape"], ["Mirror image", "The shape as in a mirror"]],
        worked: [
          { title: "exactly what the text says", text: "\"Apprentices may use the hoist only after the mechanic has checked it. The check is repeated after every break.\" Question: when may an apprentice use the hoist after lunch?", steps: ["Find the place: \"repeated after every break\". Lunch is a break.", "So: only after the mechanic has checked it **again**.", "The option \"at once, because it was checked in the morning\" sounds normal, but goes against the text."] },
          { title: "two patterns that take turns", text: "`5, 20, 8, 17, 11, 14, ?`", steps: ["The differences jump: +15, −12, +9. That smells like two rows.", "1st, 3rd, 5th: `5, 8, 11`, always + 3.", "2nd, 4th, 6th: `20, 17, 14`, always − 3.", "Next is from the first row: **14**."] }
        ],
        demo: { before: { title: "Answer from memory", text: ["Text: \"Most cars in this building hold 12 people.\"", "Question: do all cars hold 12?", "\"Yes, that's what it said.\""] }, after: { title: "Answer from the text", text: ["\"**Most** cars\". So at least one may be different.", "The answer: no, that doesn't follow from the text."] },
          notes: ["Small words decide.", "Two seconds with your finger on the line are worth a point."] },
        practice: { text: "Exactly, not quickly.", steps: [
          p("`2, 6, 18, 54, ?`", "Times 3: **162**."), p("`1, 4, 9, 16, 25, ?`", "Squares: **36**."), p("\"The gate stays closed unless the light is green.\" The light is red. Is it open?", "**No**, it stays closed."),
          p("Fill in: \"The rope looked new. ______, the inspector found a broken strand inside.\"", "**However**. The second sentence turns against the first."), p("Stacks from above: 3, 1, 2 in the back row, 1, 0, 1 in the front row. How many blocks?", "`3 + 1 + 2 + 1 + 0 + 1 =` **8**.") ] },
        exercise: { kind: "numbers",
          task: ["**Read:**", "> *The night crew has four members. Two of them are mechanics, the others are apprentices. Every apprentice works with a mechanic. Each pair checks six elevators per shift, except on Fridays, when one pair stays in the shop and the other checks eight. The shift lasts from 10 p.m. to 6 a.m., with one break of 30 minutes.*", "Answer with numbers. Then continue the patterns and count the blocks."],
          fields: [n("Elevators checked on a normal shift, both pairs together", "", 12, "2 pairs × 6"), n("Elevators checked on a Friday", "", 8, "Only one pair is out."), n("Hours of work without the break", "h", 7.5, "10 p.m. to 6 a.m. is 8 hours."), n("3, 5, 9, 17, 33, ...", "", 65, "The differences double: 2, 4, 8, 16, 32"), n("50, 48, 44, 38, 30, ...", "", 20, "Differences: −2, −4, −6, −8, −10"), n("Blocks from above: 2, 3, 1 behind, 2, 1, 1 in the middle, 1, 0, 1 in front. How many in total?", "", 12, "Add all numbers.")],
          hints: ["\"except on Fridays\" changes one answer.", "Write the differences under the numbers.", "Behind: 6. Middle: 4. In front: 2."],
          solution: "1. **12**\n2. **8**\n3. **7.5**\n4. 33 + 32 = **65**\n5. 30 − 10 = **20**\n6. **12**" },
        quiz: [
          q("An option is true in real life, but the text says nothing about it. What do you do?", 1, ["Choose it, it's true", "The question is about the text."], ["Don't choose it", "The answer has to be provable with the text."], ["Choose it if nothing else fits", "Then you've missed a line."]),
          q("Which word fits? \"The pit was wet, ______ nobody was allowed to go down.\"", 0, ["so", "The second part is the result."], ["although", "That would be a contrast."], ["before", "That's about time."]),
          q("`7, 10, 16, 25, 37, ?`", 2, ["49", "The differences are 3, 6, 9, 12, then 15."], ["50", "Look at the differences."], ["52", "37 + 15."]),
          q("How do you tell a mirrored shape from a turned one?", 0, ["The order of its corners goes the other way around", "Clockwise becomes counterclockwise."], ["It's bigger", "The size stays."], ["It has more corners", "The number stays."])
        ],
        project: { title: "Read like a tester", brief: ["If you can write test questions, you see through them."], steps: ["Choose a technical article of about one page.", "Write five questions: main idea, two details, a word in context, a conclusion.", "Write three wrong options for each. Make them sound true.", "Let somebody solve them. Where did they fall into the trap?", "Take the tests \"Reading, advanced\" and \"Patterns and space\"."] },
        summary: ["The answer is in the text. Put your finger on it.", "Look out for only, unless, except, most.", "Write the differences in number patterns.", "Turned keeps the order, mirrored reverses it."],
        resources: [["Official study guide for the EIAT (PDF)", "https://www.neiep.org/wp-content/uploads/2024/08/study-guide-eiat-2024.pdf", "with sample texts"]]
      },
      // ------------------------------------------------------------ 9.3
      {
        id: "application", stage: "Intermediate", title: "The application and the interview",
        goal: "Know how recruitment works, and prepare a resume and honest interview answers.", minutes: 60,
        words: ["apprenticeship", "application", "interview", "resume", "neiep", "iuec", "recruitment", "ranking", "career", "salary"],
        objectives: ["Explain the way into the apprenticeship step by step", "Check whether you meet the conditions", "Write a resume that shows technical ability", "Prepare five interview answers with real examples"],
        explain: [
          "Most elevator mechanics in the US learn in an apprenticeship. The best-known one is run by **NEIEP** (National Elevator Industry Educational Program) together with the union **IUEC** (International Union of Elevator Constructors) and the employers. There are other ways too, such as registered programs of companies without the union. This lesson follows the NEIEP way. The facts come from the official pages, as of December 2026. Check them again before you apply.",
          "### What's asked",
          "- High school diploma or GED at the time you're hired\n- At least 17 years old to apply, and 18 to be registered as an apprentice\n- Permission to work in the US\n- Physically able: lift up to 100 pounds, work at heights and in tight spaces, travel a lot",
          "### The way in",
          "1. **Find an open recruitment.** Each local union recruits for its own area, about every two years. The page of NEIEP lists what's open, and you can leave your email address to be told.\n2. **Apply** in the time window, and pay the testing fee of $25.\n3. **EIAT**, 70% to pass.\n4. **Interview**, 15 to 20 minutes, with one person from the union and one from the employers. You need 70% again.\n5. **Ranked list.** Companies hire in the order of the list. It's valid for two years.",
          "So a pass isn't a job yet. A high rank is. If it doesn't work out, you may apply again at the next recruitment.",
          "### What comes then",
          "Four to five years, paid from the first day: about 2,000 hours of work a year with a mechanic, and 144 hours of class. First-year pay is about half of a mechanic's wage and rises each year. The training costs you nothing. At the end stands the mechanic exam. The median pay of elevator installers and repairers was $109,910 a year in May 2025.",
          "### The resume",
          "One page. Show that you **do** things: jobs with your hands, repairs, projects, sports teams, punctuality. Numbers are better than adjectives: \"rebuilt 3 bicycles\", \"2 years without a missed shift\". Name this course honestly: \"Online course in elevator mechanics basics, 45 lessons, final assessment 86%\". It isn't a license, and don't write it as one.",
          "### The interview",
          "They want to know: are you reliable, safe, teachable, and do you know what you're getting into? Answer with a true story in four parts, called **STAR**: **S**ituation, **T**ask, **A**ction, **R**esult.",
          "Ask something at the end, too: \"What makes a good first-year apprentice in your eyes?\""
        ],
        why: "The interview decides your place on the list. Most people walk in unprepared. An hour of preparation can mean the difference between being hired this year and not at all.",
        terms: [["NEIEP", "National Elevator Industry Educational Program"], ["IUEC", "International Union of Elevator Constructors"], ["Local", "The regional group of the union"], ["Ranked list", "Applicants in order of their interview result"], ["Probation", "The first months, in which both sides look whether it fits"], ["STAR", "Situation, task, action, result"]],
        worked: [
          { title: "\"Tell us about a mistake you made.\"", text: "A true example in STAR form.", steps: ["**Situation:** \"In my job at a warehouse, I loaded a pallet too high.\"", "**Task:** \"It was my responsibility that it arrives safely.\"", "**Action:** \"It tipped. Nobody was hurt. I closed off the area, told my boss at once and helped to clean up.\"", "**Result:** \"Since then I check the height mark, and I made a sign for the others. It hasn't happened again.\"", "What it shows: honest, safe, learns."] },
          { title: "\"Why elevators?\"", text: "Weak: \"I heard the pay is good.\" Better:", steps: ["Say what draws you: \"It joins mechanics and electronics.\"", "Show that you've done something: \"I built a relay latch on a battery and read the safety code pages of our state.\"", "Show that you know the hard side: heights, on-call nights, dirt, travel. \"I know that. I worked outside through two winters.\""] }
        ],
        demo: { before: { title: "A line in a resume", text: ["\"Hard-working, motivated team player with technical understanding.\"", "Everybody writes that. Nobody can check it."] }, after: { title: "The same person", text: ["\"Repaired 6 lawn mowers for neighbors, 2025–2026.\"", "\"Warehouse, 18 months, never late. Forklift training completed.\"", "\"Read wiring diagrams, simple circuits built and measured (9 V).\""] },
          notes: ["Every line answers: how do you know?", "Only write what's true. In a small trade, people know each other."] },
        practice: { text: "Answer out loud, then compare.", steps: [
          p("You're 17 and still at school. Can you apply?", "**Yes**, from 17. To be registered you have to be 18, and you need the diploma or GED when you're hired."), p("You passed the EIAT with 92%. Are you in?", "**Not yet.** The interview decides the rank."), p("\"The mechanic tells you to skip a safety step because it's late. What do you do?\"", "Something like: \"I'd ask them to do it the safe way, and I wouldn't do the unsafe step. If needed, I'd stop and call the supervisor.\""),
          p("What do you bring to the interview?", "ID and the papers they asked for, two copies of the resume, a pen, your questions. And be there **15 minutes early**."), p("There's no open recruitment near you now. What do you do?", "Leave your **email address** with NEIEP, ask your local, look at others nearby, and use the time: work in a trade, a class in electricity, tests here.") ] },
        exercise: { kind: "written", minWords: 130,
          task: ["Write your answer to the interview question: **\"Tell us about a time when you solved a technical or practical problem.\"**", "Use a **true** story from your life and the four parts of STAR. It can be small: a bicycle, a shelf, a computer, a job."],
          checklist: ["It's a true story of my own.", "Situation and task take no more than three sentences.", "I say what I did myself, step by step.", "There's a result, if possible with a number.", "It shows how I thought about safety, or when I got help."],
          hints: ["Think of the last time somebody asked you to fix something.", "Say \"I\", not \"we\", for your own part.", "Read it out loud. 90 seconds are ideal."],
          sample: ["**Situation:** Last winter, the chain of my brother's bicycle kept jumping off. He rides it to school every day, and a shop wanted $60.", "**Task:** I wanted to find the cause and fix it before Monday.", "**Action:** First I watched when it happens: only in the smallest gear, and only uphill. So I had three ideas: a worn chain, a bent hanger, or a wrong limit screw. I measured the chain with a ruler: 12 links were 12 1/16 inches long, so it was still fine. The hanger looked straight. Then I turned the pedals by hand and saw that the derailleur went too far. I turned the limit screw by a quarter turn and tested after each turn. For the brake, which was also loose, I asked my uncle, because he used to work in a shop and I didn't want to guess with a brake.", "**Result:** The chain has stayed on for four months, about 300 miles, and it cost nothing. What I learned is to look for the pattern first, and to change only one thing at a time."] },
        quiz: [
          q("What does the ranked list decide?", 0, ["In which order companies hire", "The better your interview, the earlier your turn."], ["Who gets which wage", "The wage follows the year of training."], ["Who has to repeat the test", "No."]),
          q("How do you present this course in an application?", 1, ["As a license as an elevator mechanic", "That would be false, and they'd notice."], ["As an online course on the basics, with your result", "Honest, and still a plus."], ["Not at all", "It shows initiative."]),
          q("What does the training in the NEIEP program cost you?", 2, ["About $20,000 a year", "That's what some colleges cost."], ["Half of your pay", "No, you're paid."], ["Nothing out of pocket for the classes", "You earn while you learn."]),
          q("\"What's your biggest weakness?\" Which answer is best?", 2, ["\"I have none.\"", "Nobody believes that."], ["\"I'm too perfect.\"", "They've heard it a thousand times."], ["A real one, and what you're doing about it", "It shows that you know yourself."])
        ],
        project: { title: "Your application folder", brief: ["Put together everything you'd need if the recruitment opened tomorrow."], steps: ["Look at the recruitment page of NEIEP: which local is yours, and is anything open? Leave your email address if you want to be told.", "Make a checklist of all conditions with \"have\" and \"missing\".", "Write a resume of one page, only with true facts.", "Write STAR answers to: a problem solved, a mistake, a conflict in a team, a time you stood up for safety, why elevators.", "Practice with somebody who asks the questions in another order. Record yourself once.", "Prepare two questions of your own.", "Put everything in one folder, with a date."], safety: "Give your personal data only to the official pages. Nobody honest sells places on the list." },
        summary: ["Recruitment, $25, EIAT, interview, ranked list.", "17 to apply, 18 to register, diploma or GED when hired.", "Facts instead of adjectives, and only true ones.", "STAR: situation, task, action, result."],
        resources: [["NEIEP: open recruitments", "https://www.neiep.org/elevator-apprenticeship-recruitment-opportunities/", "where and when"], ["NEIEP: questions and answers", "https://www.neiep.org/iuec-apprenticeship-faq/", "conditions, test, interview"], ["IUEC", "https://www.iuec.org/", "the union and its locals"], ["Apprenticeship.gov", "https://www.apprenticeship.gov/", "registered programs of all trades, by the US Department of Labor"], ["BLS: elevator installers and repairers", "https://www.bls.gov/ooh/construction-and-extraction/elevator-installers-and-repairers.htm", "pay, outlook, licenses"]]
      },
      // ------------------------------------------------------------ 9.4
      {
        id: "readiness", stage: "Advanced", title: "Are you ready?",
        goal: "Take the final assessment, read your report honestly, and make a plan for the next three months.", minutes: 45,
        words: ["readiness", "final assessment", "performance report", "study plan", "strengths", "weaknesses"],
        objectives: ["Know what the final assessment checks", "Read your performance report", "Turn weak subjects into a plan", "Say what this course can't give you"],
        explain: [
          "You've come a long way: from `4 + 3 × 2` to safety chains and PLCs. Now it's about an honest look at what's solid and what isn't.",
          "### The Apprenticeship Readiness Assessment",
          "80 questions in 120 minutes from all areas: math, mechanical reasoning, electricity, electronics, physics, technical reading, elevator systems and safety. You need **80% in total** and at least **60% in each area**. That's stricter than the official entrance test, on purpose. You find it on your [performance page](#/performance/elevator-mechanics): scroll down to **Level tests**, it's the last one in the list.",
          "Afterwards you get a report: each subject with your result, your strengths, your weak spots, and the lessons that help.",
          "### Reading the report",
          "- **Below 60%:** do the lesson again, from step 1.\n- **60 to 80%:** ten questions a day. Open the lesson, go to step 4 and scroll down to **More exercises**.\n- **Above 80%:** repeat once a week, so that it stays.",
          "One test is a snapshot. Two weeks later you know more.",
          "### What you can do now",
          "You can pass an aptitude test, follow a conversation about elevators, read a schematic, and explain why a safety contact is never bridged. With that you start further ahead than most first-year apprentices.",
          "### What you can't do yet",
          "You **can't** work on an elevator. Nobody can after an online course. You haven't smelled a hot motor, carried rails, stood on a car top or been responsible for a repair. That needs four to five years with a mechanic at your side, and in most states a license. Whoever says otherwise is dangerous.",
          "Say exactly this in the interview: \"I've prepared, and I know that the real learning starts with you.\" There's hardly a better sentence."
        ],
        why: "People who overestimate themselves get hurt in this trade. People who know their gaps close them.",
        safety: "The certificate of this course proves that you've learned the basics. It's not a license and no permission to work on elevators, not even on small things.",
        terms: [["Assessment", "A test that shows where you stand"], ["Performance report", "The overview of your results by subject"], ["License", "The state's permission to work in a trade"], ["Study plan", "What you learn when, and how you'll know that it worked"]],
        worked: [
          { title: "from the report to a plan", text: "Math 90%, mechanics 85%, electricity 55%, electronics 65%, reading 75%.", steps: ["Electricity is below 60%: it has priority. Two weeks, lessons 3.1 to 3.4 again.", "Electronics builds on it, so it comes **after** that.", "Reading: one text a day, 10 minutes.", "Math and mechanics: ten mixed questions on Sundays.", "After four weeks: take the assessment again and compare."] }
        ],
        demo: { before: { title: "A wish", text: ["\"I need to get better at electricity.\""] }, after: { title: "A plan", text: ["\"Monday, Wednesday, Friday, 7:00 to 7:40 p.m.: lesson 3.3 and 3.4, then 10 exercises. Goal: 80% in the level 3 test on January 24. If I miss a day, I use Saturday.\""] },
          notes: ["When, where, what, and how you'll measure it.", "A plan with a backup day survives real life."] },
        practice: { text: "Be honest. Nobody reads this but you.", steps: [
          p("Explain to a ten-year-old why an elevator doesn't fall.", "Compare: several ropes, the brake that closes by itself, the governor with the safeties, the buffers. If you got three, very good."), p("Without looking: in which order does a ride go?", "Call, direction, doors, safety chain, start, run, slow down, level, brake and doors."), p("Which lesson would you least like to be tested on today?", "That's the one for **tomorrow**."),
          p("Somebody offers you $200 to \"take a quick look\" at the elevator in their building, because you've done a course.", "**No.** You're not trained or licensed. Give them the number of an elevator company."), p("What have you already built or repaired that you can show?", "The projects of this course count: drawings, circuits, the application folder.") ] },
        exercise: { kind: "written", minWords: 120,
          task: ["Take the **Apprenticeship Readiness Assessment** first. Open your [performance page](#/performance/elevator-mechanics) and scroll down to **Level tests**, it's the last one in the list. Then write your plan for the next three months."],
          checklist: ["I name my result and my two strongest subjects.", "I name my weakest subjects and what I'll do about each one.", "There are fixed days and times, and a date for the next test.", "I name the next step of my application, with a date.", "I name something practical outside of this course."],
          hints: ["Open your [performance page](#/performance/elevator-mechanics) and look at **Your subjects**: the weakest one comes first.", "Practical: a job on a site, a class at a community college, helping in a workshop."],
          sample: ["**Where I stand:** 82% in total. Strongest: mechanics 92% and math 89%. Weakest: electronics 63% and technical reading 70%.", "**Electronics:** Tuesdays and Thursdays from 7:00 to 7:45 p.m. I repeat lessons 4.1 to 4.4, one per week, with ten exercises each time. I'll build the LED circuit and the fault search with a real battery.", "**Reading:** every day on the bus, one page of a manual, and I say in one sentence what it was about.", "**Repetition:** Sundays 20 mixed questions, so that math and mechanics stay fresh.", "**Next test:** on February 14 I'll take the assessment again. Goal: 85%, and no area below 75%.", "**Application:** by January 10 I'll finish my resume and leave my email address on the recruitment page. By January 31 I'll practice the interview with my uncle twice.", "**Outside of this course:** I'll ask two construction companies for a job as a helper on Saturdays, so that I learn how a site works and have something real to tell."] },
        quiz: [
          q("You have 84% in total, but 55% in electricity. Did you pass the assessment?", 1, ["Yes, 84 is more than 80", "There's a second condition."], ["No, each area needs at least 60%", "A big gap can be dangerous."], ["Only with a retest in math", "Math isn't the problem."]),
          q("What does the certificate of this course prove?", 0, ["That you've learned the basics and passed the tests", "And it's a good start for an application."], ["That you may repair elevators", "Never."], ["That you're a certified elevator mechanic", "That takes an apprenticeship and an exam."]),
          q("When is a study plan good?", 2, ["If it's as long as possible", "Long plans fail after a week."], ["If it says \"study more\"", "Nobody can check that."], ["If it has days, times, contents and a date to measure", "Then you know whether it works."]),
          q("What's the best thing to do with a weak subject?", 0, ["Begin with it, while you're fresh", "The gap closes fastest there."], ["Skip it and hope", "The test finds it."], ["Do it last", "Then there's never enough time."])
        ],
        project: { title: "The day of the test", brief: ["Play it through completely, so that the real day feels familiar."], steps: ["Choose a date and get up as if it were real.", "Open your [performance page](#/performance/elevator-mechanics) and scroll down to **Aptitude practice**. Take the full practice test, the last one in the list, at a table, with paper and pencil, without a phone.", "Break of an hour, then a practice interview in the clothes you'd wear.", "Write down in the evening: what went well, what was unpleasant, what you'll change.", "Tell somebody who supports you when you're going to apply. A date that somebody knows is a real date."] },
        summary: ["80% in total, 60% in each area.", "Weak subjects first, with days, times and a date.", "You're prepared for the way in, not for work on an elevator.", "The real learning starts with a mechanic at your side."],
        resources: [sites.neiep, ["Apprenticeship.gov", "https://www.apprenticeship.gov/", "find registered programs"]]
      }
    ]
  });
})();
