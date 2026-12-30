// course-extras.js = what belongs to a whole course and not to one lesson:
//   foundations = what you should know before you start
//   skills      = what the certificate lists
//   ai          = the section "AI applications in this field"
//   final       = the final project, with the points it is judged by
// The key of each part is the id of the course in js/courses/.
window.MB = window.MB || {};

(() => {
  // ---------- WHAT A RESULT IS MADE OF ----------
  // The four parts add up to 100. js/services/grading.js does the calculating.
  MB.grading = {
    pass: 80,
    parts: [
      { id: "quiz", title: "Lesson assessments", weight: 20, how: "The questions in step 5. An answer that's right the first time counts fully, a corrected one counts 70%." },
      { id: "exercise", title: "Practical exercises", weight: 25, how: "The exercises in step 4 that you solved." },
      { id: "project", title: "Module projects", weight: 25, how: "At least one completed project from every module. In a course with levels, it's the level project." },
      { id: "final", title: "Final project", weight: 30, how: "The points from your review of the final project." }
    ]
  };

  // The four levels of the final review, from 0 to 3 points
  MB.reviewLevels = ["Missing", "Started", "Good", "Strong"];

  // The way through every course
  MB.stages = [
    ["Understand", "Steps 1 and 2 of a lesson: the idea, and an example you can look at closely."],
    ["Apply", "Steps 3, 4 and 5: practice together, solve an exercise alone, check yourself."],
    ["Create", "Step 6: build something of your own with what you learned."],
    ["Demonstrate", "The final project shows that you can use all of it together."]
  ];

  MB.courseExtras = {
    // ==================== AI ====================
    "ai-basics": {
      foundations: ["None. You need a browser, and an AI chat tool you're old enough to use. Lessons 16 and 17 use a little Python, so the first lessons of [Python Foundations](#/course/python-foundations) help."],
      skills: ["Explaining how AI chat tools work", "Writing and testing prompts", "Building reusable prompt systems", "Checking AI answers against sources", "Reviewing AI-written code", "Planning automations with human approval"],
      ai: {
        used: "People use AI to draft, summarize, translate, search, write code and sort information. The skill employers look for isn't typing a prompt. It is knowing what to ask, how to check the answer and when not to use AI at all.",
        tools: ["ChatGPT", "Claude", "Gemini", "Perplexity"],
        can: ["Give a first draft or many variations", "Explain the same thing in different ways", "Find gaps when you give it criteria"],
        human: ["Deciding what is true and what is fair", "Knowing the people the result is for", "Taking responsibility for the result"],
        prompt: "I want to [GOAL]. Before you start, ask me the three questions whose answers would change your result the most.",
        check: ["Compare facts with an original source", "Test instructions by following them", "Read it once as somebody who disagrees"],
        faster: "Save prompts that worked as templates, and count the time you need for checking.",
        pros: "Teams write down which tasks AI may do, who checks the result, and what may never be typed into a tool."
      },
      final: {
        title: "Solve a real problem with AI",
        brief: "Choose a real problem of a person or group you know and solve it with AI as one of your tools. The solution can be a guide, a small app, a workflow, a campaign or something else that people can use.",
        needs: ["It solves a problem of somebody other than you", "It uses at least four techniques from the course", "A person tested it"],
        steps: ["Write the problem statement: who has the problem, when, and how you know", "Describe your solution and why you chose it over two others", "Collect the prompts and name the techniques you used", "Build it", "Test it with at least two people and write down what happened", "Evaluate it against the goal you set before the test", "Improve one thing and test again", "Write one page about what you learned, including where AI was wrong"],
        hand: ["The finished solution", "The problem statement and your prompts", "Test notes from two people", "One page about what you learned"],
        criteria: [["Problem", "It's clear who has the problem, and there is proof that it exists."], ["Prompts and techniques", "Prompts are complete, tested and saved, and the techniques are named."], ["Working solution", "Somebody else can use it without your help."], ["Checking", "Facts and results were checked outside the AI, and mistakes are written down."], ["Reflection", "It says what AI did, what you did, and what you'd change."]]
      }
    },

    // ==================== PYTHON ====================
    "python-foundations": {
      foundations: ["None. You need a computer or tablet with a keyboard. Python runs right here in the browser."],
      skills: ["Reading and writing Python", "Using variables, decisions and loops", "Organizing code with functions", "Working with lists and dictionaries", "Finding and fixing errors"],
      ai: {
        used: "Many programmers use AI to complete lines, explain unfamiliar code and write tests. They still design the program and answer for what it does.",
        tools: ["GitHub Copilot", "Cursor", "ChatGPT", "Claude"],
        can: ["Explain an error message", "Write a small function from a clear description", "Suggest tests and edge cases"],
        human: ["Deciding what the program should do", "Noticing that a result is wrong although nothing crashed", "Protecting passwords and personal data"],
        prompt: "Explain this Python code line by line for a beginner. Then ask me what happens if [CHANGE]. Don't rewrite the code: [CODE]",
        check: ["Run it with values at the edge, such as 0 or an empty list", "Explain every line out loud", "Look for functions that don't exist"],
        faster: "Ask for one small function at a time and test it before you ask for the next.",
        pros: "In a team, another person reviews code before it is used, no matter who or what wrote it."
      },
      final: {
        title: "A program somebody uses",
        kind: "python",
        brief: "Write a Python program that helps a real person with something they do often: a quiz trainer, a cost splitter, a training log, a menu planner.",
        needs: ["At least three functions", "A list or a dictionary", "A loop and a decision", "It doesn't crash when somebody types something unexpected"],
        steps: ["Ask somebody what they'd like the program to do", "Write down input, output and rules", "Plan the functions on paper", "Write and test one function at a time", "Test wrong and empty input", "Write at least five tests", "Watch the person use it and write down where they stop", "Fix the two biggest problems and add comments"],
        hand: ["The program in your Coding Workspace", "Five tests that pass", "Notes from the test with your user"],
        criteria: [["Works", "It does what the plan says, also with unusual input."], ["Structure", "Functions have one job each and names that say it."], ["Tests", "Five or more tests, two of them at an edge."], ["Readable", "Comments explain why, not only what."], ["Useful", "A real person used it, and you changed something because of it."]]
      }
    },

    // ==================== WEB ====================
    "first-web-page": {
      foundations: ["None. You write HTML, CSS and JavaScript right here in the browser."],
      skills: ["Structuring a page with HTML", "Styling with CSS", "Layouts that fit phones", "Making a page react with JavaScript"],
      ai: {
        used: "Web developers use AI for first drafts of pages, for explaining CSS and for finding out why something doesn't work.",
        tools: ["Claude", "Replit", "GitHub Copilot", "Figma"],
        can: ["Draft the HTML of a page from a list of contents", "Explain why two elements overlap", "Suggest colors and check your code for typos"],
        human: ["Knowing what visitors came for", "Testing on real phones and with a keyboard", "Writing text that is true and yours"],
        prompt: "This is my HTML and CSS: [CODE]. On a phone, [PROBLEM]. Explain the cause in two sentences. Then change as few lines as possible.",
        check: ["Open the page on a phone", "Use it with only the keyboard", "Remove code you can't explain"],
        faster: "Let AI fill a page with example content while you work on the layout. Replace it before you publish.",
        pros: "Professionals treat AI code like code from a new colleague: welcome, and reviewed before it goes online."
      },
      final: {
        title: "A website for a real cause",
        kind: "web",
        brief: "Build a small website for a club, a neighbor's business, an event or your own portfolio.",
        needs: ["At least three sections and a menu", "It works at phone width", "One thing reacts to the visitor", "Pictures have alternative texts"],
        steps: ["Ask what visitors should find within 10 seconds", "Collect texts and pictures you're allowed to use", "Sketch the phone version, then the wide version", "Build the HTML", "Add the CSS", "Add one interaction with JavaScript", "Test it on a phone and with the keyboard", "Let two people look for something on the page and fix what they didn't find"],
        hand: ["The finished page", "Your sketch", "Notes from two test visitors"],
        criteria: [["Structure", "Headings, lists and links are used for what they mean."], ["Layout", "Readable on a phone and on a wide screen."], ["Interaction", "It helps the visitor and works without errors."], ["Accessibility", "Good contrast, alternative texts, usable with the keyboard."], ["Purpose", "Visitors find the most important thing quickly."]]
      }
    },

    // ==================== ANIMATION ====================
    "animation-basics": {
      foundations: ["None. A little HTML and CSS from [Your First Web Page](#/course/first-web-page) helps, because the examples use it."],
      skills: ["Timing and spacing", "Easing", "Anticipation and follow-through", "Telling a story with a storyboard"],
      ai: {
        used: "Animators use AI for story ideas, rough storyboards, clean-up work and short test clips. Timing and acting stay their own craft.",
        tools: ["Runway", "Adobe Firefly", "ChatGPT"],
        can: ["Suggest ways to show a feeling without words", "Create pictures for a mood board", "Write CSS keyframes from a description"],
        human: ["Feeling when a movement is too fast", "Giving a character a personality", "Keeping a style from the first to the last frame"],
        prompt: "My character should show [FEELING] in 3 seconds without speaking. Give me five movements. For each one, say what moves first and where the pause is.",
        check: ["Watch it at half speed", "Look at the silhouette only", "Ask somebody what the character feels"],
        faster: "Test an idea with circles and boxes before you let anything draw details.",
        pros: "Studios plan with storyboards and simple rough versions first, because changes are cheap there."
      },
      final: {
        title: "A 20-second story",
        brief: "Animate a short story of about 20 seconds with a beginning, a change and an end. Use CSS, paper and a phone, or any animation program.",
        needs: ["A storyboard with at least six pictures", "One moment with anticipation", "No spoken words", "Somebody understands the story without an explanation"],
        steps: ["Write the story in three sentences", "Draw the storyboard", "Decide the time for each picture", "Make a rough version with simple shapes", "Show it to two people and ask what happened", "Fix the unclear part", "Add details, easing and sound if you like", "Export it and write down what you changed"],
        hand: ["The animation", "The storyboard with times", "What two viewers understood"],
        criteria: [["Story", "Viewers can retell it."], ["Timing", "Fast and slow parts feel intended."], ["Movement", "Easing and anticipation make it feel natural."], ["Planning", "The storyboard matches the result or explains the changes."], ["Finish", "No jumps or mistakes that pull you out of the story."]]
      }
    },

    // ==================== DESIGN ====================
    "design-fundamentals": {
      foundations: ["None. Paper and a pen are enough for most exercises."],
      skills: ["Visual hierarchy", "Contrast and color", "Alignment and spacing", "Choosing and pairing type"],
      ai: {
        used: "Designers use AI for mood boards, variations, cut-outs and placeholder pictures. They choose, combine and explain.",
        tools: ["Canva", "Adobe Firefly", "Figma"],
        can: ["Create many variations of a background", "Remove objects or extend a picture", "Name possible problems in a layout"],
        human: ["Deciding what people must see first", "Judging if a picture respects the people in it", "Building a style that belongs to one group"],
        prompt: "This poster should make [AUDIENCE] do [ACTION]. Describe what you see first, second and third. Then name the one change that would help most: [DESCRIPTION OR PICTURE]",
        check: ["Squint: does the main thing still stand out?", "Look at hands, letters and logos in AI pictures", "Check that you may use the picture"],
        faster: "Sketch three layouts by hand first. Then use AI only for the parts that take long, such as cut-outs.",
        pros: "Professionals keep a record of where every picture comes from, including AI pictures."
      },
      final: {
        title: "One look for one event",
        brief: "Design everything for a real or planned event: a poster, a social media picture and a small sign. All three must look like they belong together.",
        needs: ["Three sizes with one style", "At most two typefaces", "Text that can be read from the right distance", "Sources for all pictures"],
        steps: ["Write down who should see it and what they should do", "Collect five examples you like and say why", "Sketch three ideas in black and white", "Choose colors and type and write down the rules", "Make the poster", "Adapt it to the two other formats", "Test it: show it for 5 seconds and ask what people remember", "Improve it and explain your decisions"],
        hand: ["The three designs", "A small style sheet with colors and type", "Results of the 5-second test"],
        criteria: [["Hierarchy", "The most important information is seen first."], ["Readability", "Contrast and size fit the distance."], ["Consistency", "The three pieces clearly belong together."], ["Layout", "Edges and spacing follow a system."], ["Reasons", "You can explain each decision with the goal."]]
      }
    },

    // ==================== SPEAKING ====================
    "speak-so-people-listen": {
      foundations: ["None. A phone that records sound is helpful."],
      skills: ["Planning a talk around one message", "Strong openings", "Pace and pauses", "Handling nerves"],
      ai: {
        used: "Speakers use AI to find a structure, collect questions the audience may ask and turn long notes into short cards.",
        tools: ["ChatGPT", "Claude", "Descript"],
        can: ["Play a critical audience", "Shorten notes to key words", "Make a transcript so you can count filler words"],
        human: ["Your own story and your own voice", "Reading the room", "Promising only what you can keep"],
        prompt: "I'm giving a [MINUTES]-minute talk about [TOPIC] to [AUDIENCE]. Ask me five questions a skeptical listener would ask, one at a time. After each answer, tell me what was unclear.",
        check: ["Read it out loud: would you really say that?", "Check every number and quote", "Time it with a clock"],
        faster: "Record one practice run, make a transcript and mark only three things to change.",
        pros: "Good speakers rehearse with people. AI helps them prepare, and the audience notices the practice."
      },
      final: {
        title: "A talk in front of people",
        brief: "Give a talk of four to six minutes to at least three people, live or on video, about something you know well.",
        needs: ["One message that fits into a sentence", "An opening without \"Hello, my name is\"", "At least two planned pauses", "Time for questions"],
        steps: ["Write the message in one sentence", "Find out what your audience already knows", "Plan the opening, three points and the end", "Make cards with key words", "Practice out loud three times and record the last one", "Listen and choose two things to improve", "Give the talk", "Ask everybody what they remember and write it down"],
        hand: ["The recording or a report by a listener", "Your cards", "What three listeners remembered"],
        criteria: [["Message", "Listeners can repeat it."], ["Opening", "It gives a reason to listen within 20 seconds."], ["Structure", "The points build on each other."], ["Voice", "Pace and pauses help understanding."], ["Honesty", "Facts are right, and open questions are answered honestly."]]
      }
    },

    // ==================== BUSINESS ====================
    "business-basics": {
      foundations: ["None. You need adding, subtracting, multiplying and dividing."],
      skills: ["Finding a problem worth solving", "Talking to customers", "Calculating profit", "Finding the break-even point"],
      ai: {
        used: "Founders use AI to look into markets, draft plans and texts and play through what could go wrong.",
        tools: ["Gemini", "ChatGPT", "Perplexity", "Zapier"],
        can: ["List costs you forgot", "Prepare interview questions", "Compare ways to charge money"],
        human: ["Talking to real customers", "Deciding what is fair", "Signing contracts and paying taxes"],
        prompt: "My idea: [IDEA]. Costs per piece: [COSTS]. Price: [PRICE]. Which costs did I forget? Ask me about each one. Don't tell me if the idea is good.",
        check: ["Recalculate every number", "Ask five possible customers", "Look up laws and taxes with an official source"],
        faster: "Let AI turn interview notes into a table, then look for patterns yourself.",
        pros: "Companies use AI for speed in early drafts and make decisions with their own numbers."
      },
      final: {
        title: "Test a small business",
        brief: "Develop a small business idea and test it with real people before you spend much money. Ask an adult before you sell anything if you're under 18.",
        needs: ["Interviews with at least five people", "A full calculation with break-even point", "A test that costs less than $20", "A decision: go on, change or stop"],
        steps: ["Describe the problem and who has it", "Interview five people without selling anything", "Describe your offer in one sentence", "List all costs and set a price", "Calculate profit per piece and the break-even point", "Run a small test", "Compare the result with your goal", "Write down your decision and the reasons"],
        hand: ["Interview notes without names", "The calculation", "The result of the test and your decision"],
        criteria: [["Problem", "The interviews show that people really have it."], ["Offer", "It's clear what customers get and why they'd pay."], ["Numbers", "All costs are included, and the calculation is right."], ["Test", "It had a goal, and the result is reported honestly."], ["Decision", "It follows from the results."]]
      }
    },

    // ==================== EDITING ====================
    "content-production": {
      foundations: ["None. A phone and a free editing program are enough. [Design Fundamentals](#/course/design-fundamentals) helps with captions and pictures."],
      skills: ["Cutting and pacing video", "Balancing speech, music and captions", "Editing images without losing the original", "Cleaning up audio", "Editing and proofreading text"],
      ai: {
        used: "Editors use AI for transcripts, captions, noise removal, rough cuts and cut-outs. That leaves more time for the decisions an audience notices.",
        tools: ["CapCut", "Descript", "Runway", "Adobe Firefly", "Grammarly"],
        can: ["Write captions you only have to correct", "Remove steady noise or a background", "Find long pauses and repeated words"],
        human: ["Choosing the moment that matters", "Keeping what a person said true after the cut", "Knowing when a flaw belongs to the piece"],
        prompt: "Here is the transcript of my recording with times: [TRANSCRIPT]. The viewers are [VIEWERS]. Mark passages that repeat something, with their times. Don't suggest cuts that change what the speaker means.",
        check: ["Compare captions with what is said, above all names and numbers", "Listen to cleaned audio with headphones", "Compare the edited version with the original"],
        faster: "Let AI make the transcript. Then cut on paper first and in the program second.",
        pros: "Studios keep the original files untouched and note which parts were changed or created with AI."
      },
      final: {
        title: "From raw material to finished piece",
        brief: "Take unfinished material and turn it into a polished piece: a raw video, a noisy recording, a set of photos or a rough text. Best of all is a mix, such as a video with captions, a thumbnail and a description.",
        needs: ["The original stays untouched", "Work in at least two of the four areas: video, image, audio, writing", "You have the right to use all material", "Parts made or changed with AI are named"],
        steps: ["Save the original and a working copy", "Write down who it's for and what they should remember", "Look or listen through everything and take notes with times", "Make the rough version: order and length only", "Fine-tune it: transitions, sound, color or style", "Let two people look at it and write down where they lose interest", "Improve it, then export it in the right format", "Explain five of your decisions"],
        hand: ["The original and the result", "Your workflow, step by step, with the tools you used", "Five editing decisions with reasons", "What you improved after feedback"],
        criteria: [["Focus", "Everything left in serves the audience."], ["Flow", "Order and pace hold attention."], ["Craft", "Sound, picture and text are clean and consistent."], ["Honesty", "The meaning of the original wasn't twisted, and AI use is named."], ["Reasons", "Decisions are explained with the audience in mind."]]
      }
    },

    // ==================== FINANCIAL LITERACY ====================
    "financial-literacy": {
      foundations: ["None. You need plus, minus, times, divided by and percent, and every calculation is explained step by step.", "You don't need an income or a bank account. If you have none yet, you work with the numbers of Maya, who comes back in every level.", "Taxes, accounts and laws are those of the United States. In other countries the thinking is the same, but the rules are different."],
      skills: ["Building a budget that lasts", "Reading a paycheck and calculating income tax", "Building an emergency fund", "Using credit without interest and paying off debt", "Choosing insurance and recognizing scams", "Investing with low costs in the right accounts", "Calculating a car, a home and an education", "Closing the month with key numbers"],
      ai: {
        used: "Banks use AI to notice stolen cards within seconds. Advisers use it to sort payments, compare contracts and prepare plans. Scammers use it too, for copied voices and perfect emails.",
        tools: ["Claude", "ChatGPT", "Gemini", "Perplexity"],
        can: ["Explain a contract or a letter in simple words", "Sort a list of payments into groups", "Build a spreadsheet with you", "Collect questions for a bank, a dealer or an adviser"],
        human: ["Deciding what matters to you", "Checking every rate, limit and rule at the official source", "Signing, and living with the result", "Keeping account numbers and passwords private"],
        prompt: "I take home [AMOUNT] a month. My fixed costs are [LIST], my goals are [GOALS with dates]. Don't give me a finished plan. Ask me five questions a good financial coach would ask, then show me two different ways to split the money, with the calculation and the weak point of each.",
        check: ["Recalculate every number yourself", "Look up tax rules at irs.gov and student loans at studentaid.gov", "Ask what year the information is from", "Never buy an investment only because an AI names it"],
        faster: "Copy your payments without names and account numbers into a table, and let AI sort them into groups. Then correct what it got wrong.",
        pros: "Good advisers let AI prepare the numbers, then check them, and talk with the person about what the numbers can't show."
      },
      final: {
        title: "Your complete financial plan",
        brief: "Put everything from the eight levels into one plan, the way a professional planner would hand it over. Make it for yourself, or for Maya if you don't want to use your own numbers. Rounded amounts are enough. Never write down account numbers, card numbers or passwords.",
        needs: ["Net worth, cash flow and a zero-based budget with real numbers", "A tax estimate for the year and a plan for growing the income", "An emergency fund with a goal and a date", "A plan for debt and credit, or your rules for staying out of debt", "An insurance check that names the biggest gap", "A one-page investing policy with accounts, mix, costs and rules for bad days", "One big decision, fully calculated", "A stress test and a calendar for weekly, monthly and yearly checks"],
        steps: ["Collect the results of your eight level projects", "Update every number to today, and write the date on the plan", "Write a first page: where you stand, your three most important goals, and your next three steps", "Add one page for each part: budget, income and taxes, savings, debt, protection, investing, big decision", "Check the order: match, expensive debt, emergency fund, long-term investing. Explain where you do it differently", "Add up everything the plan costs per month. It has to fit into the take-home pay", "Run the stress test: no income, a $2,000 bill, prices up 10%, six months of illness", "Let someone you trust read it and ask you three hard questions. Improve the weakest part", "Set up the first automatic transfer, and put all checks for the next twelve months in the calendar"],
        hand: ["The first page with goals and next steps", "The pages for all parts, with the calculations", "The result of the stress test and what you changed because of it", "The calendar", "What the plan can't answer yet, and whom you'd ask"],
        criteria: [["Complete", "All parts are there and use the same numbers."], ["Right", "The calculations are correct, and the monthly sum fits into the take-home pay."], ["Realistic", "The plan could start next Monday and survives a bad month."], ["Protected", "Emergency fund, insurance and scams are covered, and the biggest gap is named."], ["Reasons", "The order and the big decision are explained with numbers and with what matters to the person."]]
      }
    },

    // ==================== HIGH SCHOOL ====================
    // One entry for each subject. Every class has its own certificate, so the final project is only for people who finish all classes of a subject.
    "high-school-math": {
      foundations: ["For Algebra 1: plus, minus, times, divided by, fractions and negative numbers. The usual order is Algebra 1, Geometry, Algebra 2, Precalculus, Calculus. Statistics fits in anywhere after Algebra 1.", "You don't have to start at the beginning. Take the class test first: if you pass it, go on to the next class.", "It gives no school credit and no diploma, and no teacher has reviewed it yet. If you take the class at school, follow your teacher's way when something is explained differently."],
      skills: ["Solving equations and systems", "Calculating with shapes, triangles and solids", "Working with functions of every kind", "Trigonometry and vectors", "Statistics and probability", "Derivatives and integrals"],
      ai: {
        used: "Engineers, banks and game studios let AI write calculations and look for patterns in data. Researchers use it to search for proofs. All of them check the result, because an AI can make a small mistake in the middle of a perfect-looking solution.",
        tools: ["Claude", "ChatGPT", "Gemini", "Wolfram Alpha (a calculator, not a chat)"],
        can: ["Explain a step in another way", "Make more exercises of one kind", "Find the line in which your mistake happened", "Draw a graph with you"],
        human: ["Understanding why a method works", "Checking the result by putting it in", "Deciding which formula fits a real problem", "Doing your own homework and tests"],
        prompt: "I'm learning [TOPIC]. Here is a task and my own solution, line by line: [TASK AND SOLUTION]. Don't solve it for me. Tell me the number of the first line that's wrong and ask me one question that helps me find the mistake.",
        check: ["Put the answer back into the task", "Estimate the result before you calculate", "Compare with a graph", "Do one similar task without any help"],
        faster: "Photograph or type three of your mistakes and ask which one idea is behind them. Then practice only that idea.",
        pros: "Mathematicians trust a result only when they can follow every step. Do the same."
      },
      final: {
        title: "One real question, six kinds of math",
        brief: "Choose one real thing, such as a skate ramp, a small business, a bridge, a sport or a garden, and answer questions about it with the math of all six classes. In the end, someone without math should understand what you found out.",
        needs: ["At least one calculation from every class: algebra, geometry, functions, trigonometry, statistics and calculus", "At least 20 values that you measured or looked up at a named source", "Three graphs with labeled axes", "Every result has a unit and was checked in a second way", "No private data of other people"],
        steps: ["Choose the thing and write down six questions about it, one for each class", "Collect your data and note how exact it is", "Answer the questions one after the other, with every step", "Use a derivative to find the best size, time or price", "Use statistics to say how sure you are", "Check each result: put it in, estimate, or measure it", "Draw the graphs", "Write two pages for people who don't like math", "Present it and answer three questions"],
        hand: ["The six questions with full solutions", "The table with your data and sources", "The graphs", "The two pages for everybody", "A list of what you're not sure about"],
        criteria: [["Right", "The calculations are correct and were checked in a second way."], ["Wide", "All six classes are used where they really help."], ["Real", "The data is measured or has a source, and the units fit."], ["Clear", "Someone without math understands the two pages."], ["Honest", "Errors and limits are named."]]
      }
    },
    "high-school-science": {
      foundations: ["For biology and earth science: reading and simple calculations. For chemistry and physics: Algebra 1.", "You can take the classes in any order. Many schools begin with biology and end with physics.", "The experiments use harmless things from home. Read the safety notes, and work with an adult if you're under 18.", "It gives no school credit and no diploma, and no teacher has reviewed it yet. If you take the class at school, follow your teacher's way when something is explained differently."],
      skills: ["Planning fair experiments", "Explaining cells, genes and ecosystems", "Balancing reactions and calculating with moles", "Calculating motion, energy and circuits", "Explaining the Earth, its climate and space", "Writing a lab report"],
      ai: {
        used: "AI predicts the shape of proteins, searches for new medicines, reads satellite images and helps with weather forecasts. Scientists then test in the lab whether the prediction is true.",
        tools: ["Claude", "ChatGPT", "Gemini", "NotebookLM"],
        can: ["Explain a diagram or a word", "Ask you test questions", "Look for weak points in the plan of an experiment", "Help with the graph of your data"],
        human: ["Doing the experiment and measuring honestly", "Deciding whether an experiment is safe", "Never inventing or beautifying data", "Judging whether a result makes sense"],
        prompt: "I'm planning this experiment: [PLAN]. Act like a strict but friendly judge at a science fair. Ask me one question at a time about variables, control group, number of tries and safety. Don't give me the solution.",
        check: ["Compare facts with a textbook or an official site", "Ask an adult about safety, not an AI", "Recalculate every number", "Open every source yourself"],
        faster: "Let AI turn your table into a first graph. Then check three points by hand.",
        pros: "In science, a result only counts when others can repeat it. So write down everything, also what went wrong."
      },
      final: {
        title: "Your own research",
        brief: "Answer a question that you couldn't simply look up, with an experiment or careful observation over at least two weeks. Then write a report like a scientist.",
        needs: ["A question that touches at least two of the four classes, for example plants and light, or batteries and temperature", "A hypothesis that could turn out to be wrong", "A control group or a comparison, and at least five tries for each group", "Only harmless materials. No experiments with people's health, with animals, with fire or with household electricity", "The real data, also the values that don't fit"],
        steps: ["Read what is already known, and write down three sources", "Write question, hypothesis and plan", "Let an adult check the plan for safety", "Do a short test run and improve the plan", "Collect the data and note the date and everything unusual", "Calculate averages and draw a graph", "Decide: does the data support the hypothesis? How sure are you?", "Write the report: question, background, method, results, conclusion, errors", "Explain it to somebody in three minutes"],
        hand: ["The report", "The table with all the data", "At least one graph", "Photos or drawings of the setup, without other people", "Your three sources"],
        criteria: [["Fair", "Only one thing was changed, and there is a comparison."], ["Careful", "There are enough tries, and all data is shown."], ["Explained", "The result is explained with ideas from two classes."], ["Safe", "Risks were considered, and an adult checked the plan."], ["Honest", "Errors and doubts are named, also if the hypothesis was wrong."]]
      }
    },
    "high-school-english": {
      foundations: ["None. English 9 begins with the complete sentence.", "The four classes build on each other, but you may begin with the one that fits your grade.", "You check your texts yourself with a list. Ask a teacher, a parent or a friend to read them too.", "It gives no school credit and no diploma, and no teacher has reviewed it yet. If you take the class at school, follow your teacher's way when something is explained differently."],
      skills: ["Writing correct sentences and strong paragraphs", "Writing essays with a thesis", "Explaining stories, poems and speeches", "Researching and citing sources", "Writing applications and emails", "Judging news and media"],
      ai: {
        used: "Many offices let AI write first drafts, summaries and translations. Editors use it to find mistakes. Schools and publishers ask for open rules: who wrote what?",
        tools: ["Claude", "ChatGPT", "Gemini", "Grammarly"],
        can: ["Ask questions about your draft", "Show where a reader could get lost", "Explain a grammar rule with examples", "Play the opponent of your argument"],
        human: ["Having something to say", "Writing in your own voice", "Reading the book yourself", "Checking every quote and every source"],
        prompt: "Here is my draft: [TEXT]. Don't rewrite anything. Tell me in one sentence what you think my main point is. Then name the place where you were least convinced, and ask me two questions about it.",
        check: ["Follow the rules of your school about AI", "Open every source it names. Some don't exist", "Keep your first draft, so you can show that the work is yours", "Read the final text out loud. Does it sound like you?"],
        faster: "Ask for the three mistakes you make most often in this text, with the rule. Correct them yourself.",
        pros: "Good writers use AI as a first reader, not as a writer. The sentence that people remember is seldom the most likely one."
      },
      final: {
        title: "Your book",
        brief: "Put together a small book of your best texts from all four classes, with one new text that holds them together. It should be good enough to give to somebody.",
        needs: ["At least six texts: a story or a poem, an essay with a thesis, an analysis of literature, a rhetorical analysis, a research paper and a personal essay", "At least one new text of 500 words, written for this book", "All quotes checked, and all sources listed", "Your own words. If an AI helped, say where and how", "Nothing private about other people without their permission"],
        steps: ["Read everything you wrote and choose what still moves you", "Improve every text: first ideas and order, then sentences, then mistakes", "Find the thread that connects them, and write the new text about it", "Decide on an order", "Let two people read it and mark where they stopped", "Improve those places", "Write a preface of one page: how did your writing change?", "Design a cover and a table of contents", "Print it or make a PDF, and read one text to an audience"],
        hand: ["The finished book", "One text in its first and its last version", "The list of sources", "The notes of your two readers", "What you decided not to change, and why"],
        criteria: [["Content", "Every text has a clear point."], ["Craft", "The sentences are correct, clear and varied."], ["Reading", "Literature and speeches are explained with quotes."], ["Sources", "Everything borrowed is named."], ["Voice", "It sounds like one real person."]]
      }
    },
    "high-school-social-studies": {
      foundations: ["None. For economics, percent and simple equations help.", "You can take the classes in any order. World History before US History makes many things easier.", "Government and economics are explained for the United States.", "People see many of these topics differently. The lessons try to show the facts first and then the different views. If something seems unfair to you, tell us.", "It gives no school credit and no diploma, and no teacher has reviewed it yet. If you take the class at school, follow your teacher's way when something is explained differently."],
      skills: ["Checking and comparing sources", "Explaining causes and effects", "Knowing the Constitution and your rights", "Using supply, demand and key numbers", "Reading maps and population data", "Arguing fairly"],
      ai: {
        used: "Historians let AI read thousands of old letters and newspapers. Cities use it to plan traffic. Campaigns and foreign states use it for fake pictures and false messages too.",
        tools: ["Claude", "ChatGPT", "Gemini", "Perplexity"],
        can: ["Explain an old text in today's English", "Make a timeline for you to check", "Present the view of the other side", "Ask you questions before a test"],
        human: ["Checking dates and quotes in the original", "Judging what is right and fair", "Talking with people who see it differently", "Voting and taking part"],
        prompt: "I have this opinion about [TOPIC]: [OPINION]. Describe the strongest view against it so that its supporters would say \"Yes, exactly\". Then ask me two questions that I have to answer if I want to convince them.",
        check: ["Look up every quote in the original. Invented quotes are common", "Compare two sources with different interests", "Ask what is missing", "Watch out for words that judge"],
        faster: "Let AI list the people and dates of a long text. Then check five of them yourself.",
        pros: "Good historians and journalists ask of every sentence: how do we know that? Ask an AI the same."
      },
      final: {
        title: "One question about your place",
        brief: "Explain one real question of your town or region with everything you've learned: its history, its rules, its money and its map. Then suggest what should happen.",
        needs: ["History: how did it become like this? At least two primary sources", "Government: who decides, and which rights are affected?", "Economics: who pays, who profits, and one calculation", "Geography: at least one map made by you", "At least two views that contradict each other, both described fairly", "No names or stories of private people without their permission"],
        steps: ["Choose a question, such as a closed factory, a new road, water, rents or a monument", "Collect sources: old newspapers, laws, data, and talks with two people", "Make a timeline and a map", "Find out who decides and when", "Calculate costs and benefits", "Describe the views so that both sides would agree with their part", "Make a suggestion and name its largest weakness", "Write a report of four to six pages or make a video of ten minutes", "Present it to somebody who can decide something, if you want to. Take an adult with you if you're under 18"],
        hand: ["The report or the video", "The timeline and the map", "The calculation", "The list of sources", "What you'd still have to find out"],
        criteria: [["Proven", "Important statements have a source."], ["Connected", "History, government, economics and geography are used together."], ["Fair", "Both sides would recognize themselves."], ["Clear", "The suggestion is concrete, and its weakness is named."], ["Own work", "At least one source, map or number was collected by you."]]
      }
    },

    // ==================== ELECTRONICS ====================
    "electronics": {
      foundations: ["None. You start with a battery and a lamp. You need plus, minus, times and divided by, and the course explains every formula.", "The whole course happens on your screen, in the [Circuit Lab](#/lab) and the [Coding Workspace](#/code). You don't need any parts, and we ask you not to build the circuits for real. A simulation leaves out dangers that real electricity has.", "Level 4 explains the code it uses. If you've never programmed, [Python Foundations](#/course/python-foundations) makes it easier."],
      skills: ["Reading and drawing circuit diagrams", "Calculating voltage, current, resistance and power", "Choosing parts with their datasheets", "Programming microcontrollers in C++ and MicroPython", "Reading sensors and driving motors", "Planning circuit boards", "Finding faults by measuring in a simulator", "Testing and documenting a design"],
      ai: {
        used: "Engineers use AI to get a first overview of a part they don't know, to explain code, and to collect possible causes of a fault. The numbers still come from the datasheet, because AI tools sometimes invent pins and limits.",
        tools: ["Claude", "ChatGPT", "Gemini", "GitHub Copilot"],
        can: ["Explain an unfamiliar part before you read its datasheet", "List possible causes for a symptom", "Write a first version of the code for a sensor", "Find gaps in a test plan"],
        human: ["Checking every pin, voltage and limit in the datasheet", "Deciding what's safe", "Testing what the circuit really does", "Taking responsibility for the device"],
        prompt: "I'm designing [DEVICE] with [PARTS] in a simulator. It should [EXPECTED], but it [SYMPTOM]. I measured [VALUES]. Don't give me one solution. List the five most likely causes, and for each one a measurement that would confirm it or rule it out.",
        check: ["Compare every pin and every limit with the datasheet", "Calculate the current yourself", "Try the code on the pretend board first", "Never trust a circuit only because an AI says it's safe"],
        faster: "Paste the table from the datasheet into the chat instead of asking from memory. Then let it calculate step by step, and check the result with a calculator.",
        pros: "In a company, a second engineer checks the circuit before the board is ordered, no matter who or what drew it."
      },
      final: {
        title: "Your own electronic device",
        kind: "arduino", // the project gets a program for the pretend Uno
        brief: "Design an original electronic device that solves a real problem, and make it work on your screen: the circuit in the Circuit Lab, the program on the pretend board in the Coding Workspace. Nobody gives you the circuit this time. You find the problem, choose the parts, design, test and repair it, and you explain your decisions. Please don't build it with real parts.",
        needs: [
          "It's your own design, and not a copy of a project from this course. Ideas from others are fine if you say where they come from",
          "At least one sensor or input, one decision and one output",
          "The circuit works in the Circuit Lab. If it needs a program, that works on the pretend board",
          "12 V at most, with a fuse or a current limit",
          "If something could hurt a person when it fails, choose another idea"
        ],
        steps: [
          "**Identify a problem.** Write one page: who has it, when, how they manage today, and how you'd notice that it's solved",
          "**Propose a solution.** Write eight requirements with numbers, at least one about safety. Compare three ideas in a table with weights, one of them without electronics, and choose",
          "**Research the parts.** Compare two or three for every important block. Note voltage, current, limits and interface from the datasheet, with the page",
          "**Design the circuit.** Write down the blocks and how they're connected. Calculate the current budget and every resistor",
          "**Build it in the [Circuit Lab](#/lab)**, block by block. Each block passes its own test before the next one joins. Take a screenshot of every stage",
          "**Program it**, if it needs a program: press *Open code* in this project. Write down the states first. What does it do when a sensor fails or the power comes back?",
          "**Test it.** At least ten tests, with the expected result written down first. Three of them are faults that you make on purpose, such as a reversed battery, a missing wire or a sensor with 0 V. One is a long run of the program, 600 seconds or more",
          "**Find and repair the faults.** Keep a diary: symptom, suspicion, measurement, cause, repair. Repeat the tests after every repair",
          "**Document it** so that a stranger could rebuild it in the lab: requirements, circuit, parts list with values, program, screenshots, results, and what it can't do",
          "**Explain it.** Write a page for somebody who knows no electronics: what it does, three decisions, and what you gave up for each"
        ],
        hand: ["Screenshots of the working circuit", "The list from *Everything on the board, in words*", "The program, if there is one", "The test plan with expected and measured results", "The diary of faults", "The engineering report in your project"],
        criteria: [
          ["Functionality", "It does what the requirements say. Measurements in the lab show it, and the page for beginners explains how to use it."],
          ["Safety", "Voltage, current and heat stay within the limits of every part. A short circuit, a reversed battery or a failed sensor leads to a safe state."],
          ["Engineering reasoning", "Important decisions were compared and calculated. It's clear what was given up for what."],
          ["Reliability", "It survived the long run and the faults made on purpose. After each repair, the tests were repeated."],
          ["Documentation", "A stranger could rebuild it in the lab, and the documents say honestly what it can't do."]
        ]
      }
    },
    "elevator-mechanics": {
      foundations: ["None. The first level starts with plus, minus and fractions, and every technical word is explained.", "It's a long course: 45 lessons in 9 levels. Each level opens when you pass the test of the one before. If you already know a level, take its test right away.", "It prepares you for the aptitude test, the interview and the first months of an apprenticeship. It **doesn't make you an elevator mechanic**. That takes four to five years of paid training, and in most states a license."],
      skills: ["Technical math without a calculator", "Forces, levers, gears, pulleys and hydraulics", "Reading schematics and ladder diagrams", "Measuring and finding faults in simulated circuits", "Reading simple PLC programs", "Explaining how elevators work and which safety systems they have", "Reading blueprints, manuals and procedures", "Writing clear work records", "Preparing for an aptitude test and an interview"],
      ai: {
        used: "Elevator companies use software that watches doors, brakes and motors and reports when a value slowly changes. Mechanics use AI tools to search long manuals and to write reports. What's safe is still decided by a trained person at the machine.",
        tools: ["Claude", "ChatGPT", "Gemini"],
        can: ["Explain a math question in a second way", "Write practice questions with solutions", "Ask you interview questions and comment on your answers", "Turn rough notes into a tidy record"],
        human: ["Deciding whether an elevator is safe", "Every job with your hands", "Checking numbers in the original manual", "Telling only true stories in an interview"],
        prompt: "I'm preparing for the aptitude test and the interview of an elevator apprenticeship. My weakest subject is [SUBJECT]. Give me one question at a time without the solution. After my answer, tell me what was right, show the way to the solution, and make the next question a little harder.",
        check: ["Calculate every solution yourself", "Compare facts about the apprenticeship with neiep.org or your local", "Never follow an AI's advice on real equipment", "Leave out names and addresses when you paste notes"],
        faster: "Paste your wrong answers from a practice test and ask for a pattern: which kind of mistake comes again and again? Then practice only that.",
        pros: "Mechanics take limits and procedures only from the manufacturer's documents for exactly this machine. An answer from a chat isn't a document."
      },
      final: {
        title: "Your apprenticeship folder",
        brief: "Put together everything that shows you're ready to start: your test results, your technical work, your application and your plan. You could hand this folder to somebody in an interview tomorrow.",
        needs: [
          "The Apprenticeship Readiness Assessment is passed: 80% in total and at least 60% in each area",
          "Everything in the folder is true and your own work",
          "No sentence says that you're a certified or licensed elevator mechanic",
          "No photos or measurements from inside elevator equipment. You look at elevators only as a passenger",
          "Private data of other people, such as names and phone numbers of customers, is left out"
        ],
        steps: [
          "**Take the assessment.** Open your [performance page](#/performance/elevator-mechanics) and scroll down to **Level tests**. The Apprenticeship Readiness Assessment is the last one in the list. Save the report with your results by subject. If you haven't passed yet, repeat the weak lessons first",
          "**Choose three pieces of technical work** from the level projects, for example a drawing, a circuit from the Circuit Lab with measurements, and a solved case. Improve each one after a second look",
          "**Explain an elevator.** One page or a video of three minutes: how a ride works, and five safety systems with what each one does. Let somebody without technical knowledge tell you what they understood",
          "**Write a case report.** A simulated fault from the first call to the handover: given, wanted, explanations, tests, conclusion, and the point at which you stop and call a qualified person",
          "**Check the conditions** on the official pages of the program you want. Make a table with \"have\", \"missing\" and \"done by\"",
          "**Write your resume.** One page, facts with numbers, and this course named as what it is",
          "**Prepare the interview.** Five true stories in STAR form, two questions of your own, and one practice interview with another person",
          "**Make a plan for three months** with days, times, a date for the next test, and something practical outside of this course",
          "**Let two people read the folder.** One of them should work in a trade, if you can find somebody. Fix what they didn't understand"
        ],
        hand: ["The performance report of the assessment", "Three pieces of technical work", "The explanation of an elevator, as text or video", "The case report", "The table of conditions and the resume", "Five STAR answers", "The plan for three months"],
        criteria: [
          ["Technical understanding", "The explanations are right and in your own words. Calculations have units and a check."],
          ["Safety", "It's always clear where you stop and who takes over. No protective device is ever defeated, not even in a story."],
          ["Reading and writing", "Records contain facts, times and measurements. A stranger understands them without asking."],
          ["Honesty", "Results, gaps and experience are described as they are."],
          ["Preparation", "Conditions, dates and next steps are concrete and checked at the official source."]
        ]
      }
    }
  };

  // ==================== TEAM PROJECTS ====================
  MB.teamProjects = [
    {
      id: "website", title: "Build a website", icon: "globe", kind: "web", category: "web-development",
      fields: ["Programming", "Graphic design", "User experience", "Writing", "Research", "Testing"],
      goal: "Plan, design, build and test a website for a real group.",
      roles: [["Project lead", "Keeps the plan, runs a short weekly meeting, talks to the group you build for."], ["Researcher", "Finds out what visitors need and looks at similar websites."], ["Designer", "Makes sketches, chooses colors and type, checks readability."], ["Writer", "Writes and edits all texts."], ["Developer", "Builds the pages and explains the code to the team."], ["Tester", "Tests on phones and with a keyboard, and collects the problems."]],
      needs: ["At least four pages or sections", "Works on phones", "Tested with three people outside the team"],
      steps: ["Agree on roles, the goal and a date", "Researcher: talk to five possible visitors", "Everyone: decide what the site must do, and what it won't do", "Designer: sketch the pages, the team chooses", "Writer: finish the texts before the building starts", "Developer: build a first version with the real texts", "Tester: test with three people and list problems by importance", "Fix the three most important problems", "Hand the site over and explain how to update it"],
      hand: ["The website", "Research notes", "Sketches and style rules", "The list of problems with what was fixed"],
      criteria: ["Visitors find what they need", "Design, text and code fit together", "Problems were found and fixed", "Every role did its part and can explain it"]
    },
    {
      id: "video", title: "Make an educational video", icon: "clapperboard", kind: "general", category: "content-production",
      fields: ["Research", "Writing", "Communication", "Animation", "Editing"],
      goal: "Explain one difficult thing in under four minutes, so that somebody new to it understands.",
      roles: [["Project lead", "Watches the time and keeps the video on one question."], ["Researcher", "Collects facts with sources."], ["Script writer", "Turns facts into spoken language."], ["Speaker", "Records the voice or stands in front of the camera."], ["Animator", "Makes the pictures and movements that explain."], ["Editor", "Cuts, mixes the sound and adds captions."]],
      needs: ["One question, one answer", "At least three checked sources", "Captions", "Everybody shown has agreed"],
      steps: ["Choose the question and the viewers", "Researcher: write a one-page summary with sources", "Script writer: write the script, then read it out loud together", "Animator: draw a storyboard", "Speaker: record in a quiet room", "Editor: make a rough version with simple pictures", "Test it with three viewers: can they explain it back?", "Finish pictures, sound and captions", "Publish it with a list of sources"],
      hand: ["The video", "The script with sources", "The storyboard", "What the test viewers understood"],
      criteria: ["Viewers can explain it back", "Facts are right and have sources", "Pictures explain and don't distract", "Sound and captions are clean"]
    },
    {
      id: "business", title: "Develop a business concept", icon: "briefcase", kind: "general", category: "business",
      fields: ["Research", "Planning", "Design", "Communication", "AI"],
      goal: "Develop an idea for a real problem and present it to people who may say no.",
      roles: [["Project lead", "Keeps the plan and makes sure that everybody is heard."], ["Researcher", "Interviews possible customers and looks at competitors."], ["Numbers", "Calculates costs, price and break-even point."], ["Designer", "Makes a simple prototype and the slides."], ["Speaker", "Presents and answers questions."], ["AI lead", "Uses AI to find gaps in the plan and checks what it says."]],
      needs: ["Interviews with at least eight people", "A calculation with all costs", "A prototype people can look at", "A five-minute presentation"],
      steps: ["Collect ten problems and choose one together", "Researcher: interview eight people and share the notes without names", "Everyone: write the offer in one sentence", "Numbers: calculate price, profit and break-even point", "Designer: make a prototype from paper or slides", "AI lead: ask an AI for the weakest points and check each one", "Test the prototype with three people", "Present to an audience and answer questions", "Decide together: go on, change or stop"],
      hand: ["Interview summary", "Calculation", "Prototype", "Presentation", "The decision with reasons"],
      criteria: ["The problem is proven", "The numbers are complete", "The prototype taught you something", "Questions were answered honestly"]
    },
    {
      id: "ai-app", title: "Create an AI-assisted application", icon: "bot", kind: "python", category: "programming",
      fields: ["Programming", "Software architecture", "User experience", "Testing", "AI"],
      goal: "Build a small application with AI as a helper, or with an AI feature inside.",
      roles: [["Project lead", "Keeps the list of tasks small and in order."], ["Architect", "Plans the parts and what they exchange."], ["Developer", "Writes the code and reviews AI suggestions."], ["Designer", "Plans the screens and the words on them."], ["AI lead", "Writes and tests the prompts, and keeps a log of AI mistakes."], ["Tester", "Tries to break it, and writes tests."]],
      needs: ["A drawing of all parts", "At least ten tests", "Code reviews by a second person", "No passwords or keys in the code", "Someone can use it without help"],
      steps: ["Describe the user, the problem and one example", "Architect: draw the parts and what goes in and out", "Designer: sketch the screens or the text dialog", "Agree what AI may do and who checks it", "Developer: build the smallest version that works", "AI lead: test every prompt with ten inputs", "Tester: write tests, two for every rule", "Review the code in pairs and remove what nobody can explain", "Test with two users, fix, and write a short manual"],
      hand: ["The application", "The drawing of its parts", "The tests", "The log of AI mistakes", "The manual"],
      criteria: ["It works for a real user", "The parts are clearly separated", "Tests cover the edges", "AI was used openly and checked"]
    }
  ];

  // ==================== SPECIALIZATIONS ====================
  // courses = where to start here. gap = what this site doesn't teach yet, so nobody is misled.
  MB.specializations = [
    { id: "frontend", title: "Frontend development", courses: ["first-web-page", "design-fundamentals"], gap: "larger JavaScript programs and frameworks" },
    { id: "backend", title: "Backend development", courses: ["python-foundations"], gap: "servers, databases and security" },
    { id: "fullstack", title: "Full-stack development", courses: ["first-web-page", "python-foundations"], gap: "servers and databases" },
    { id: "ai", title: "AI and machine learning", courses: ["ai-basics", "python-foundations"], gap: "the math behind it and training your own models" },
    { id: "data", title: "Data analysis", courses: ["python-foundations", "business-basics"], gap: "statistics and data tools" },
    { id: "ux", title: "User experience design", courses: ["design-fundamentals", "first-web-page"], gap: "user studies and prototyping tools" },
    { id: "design", title: "Graphic design", courses: ["design-fundamentals", "content-production"], gap: "professional print production" },
    { id: "animation", title: "Animation", courses: ["animation-basics", "design-fundamentals"], gap: "character animation and 3D" },
    { id: "editing", title: "Video editing", courses: ["content-production", "animation-basics"], gap: "advanced color and effects" },
    { id: "writing", title: "Writing and communication", courses: ["speak-so-people-listen", "content-production"], gap: "longer forms such as articles and books" },
    { id: "research", title: "Research", courses: ["ai-basics", "speak-so-people-listen"], gap: "scientific methods and statistics" },
    { id: "management", title: "Project management", courses: ["business-basics", "speak-so-people-listen"], gap: "planning methods for bigger teams" },
    { id: "business", title: "Business development", courses: ["business-basics", "ai-basics"], gap: "law, taxes and sales" },
    { id: "finance", title: "Personal finance and bookkeeping", courses: ["financial-literacy", "business-basics"], gap: "accounting rules, and an exam such as AFC or CFP if you want to advise others" },
    { id: "testing", title: "Quality assurance and testing", courses: ["python-foundations", "first-web-page"], gap: "test tools and test plans" },
    { id: "electronics", title: "Electronics and robotics", courses: ["electronics", "python-foundations"], gap: "wall power, high-frequency circuits and certified products" },
    { id: "trades", title: "Skilled trades and elevators", courses: ["elevator-mechanics", "electronics"], gap: "everything you do with your hands: supervised hours at work, wall power, and the license that most states ask for" }
  ];
})();
