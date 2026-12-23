// prompt-library.js = everything inside the AI Prompt Toolkit: the groups, the prompts and the tips.
// To add a prompt, copy one block in MB.promptLibrary, give it a new id and change the words.
//
//   id      small letters, numbers and dashes. It is also the address: #/toolkit/personal-tutor
//   group   one of the ids in MB.promptGroups
//   level   "Easy", "Medium" or "Advanced"
//   does    what the prompt gets you            when   the right moment for it
//   prompt  the text. Words in [CAPITALS] become boxes that students fill in.
//   blanks  an example for each box, shown in grey until the student types
//   why     pairs: [a piece of the prompt, why that piece works]
//   change  ways to adapt it                    tips   what to watch out for
//   words   extra words the search should find
window.MB = window.MB || {};

MB.promptGroups = [
  { id: "learning", title: "Learning and education", icon: "book-open" },
  { id: "programming", title: "Programming and development", icon: "braces" },
  { id: "creativity", title: "Creativity and ideas", icon: "lightbulb" },
  { id: "business", title: "Business and entrepreneurship", icon: "briefcase" },
  { id: "productivity", title: "Productivity and organization", icon: "list-checks" },
  { id: "writing", title: "Writing and communication", icon: "pencil" },
  { id: "research", title: "Research and analysis", icon: "search" },
  { id: "thinking", title: "Questions and feedback", icon: "brain-circuit" }
];

MB.promptLibrary = [
  // ============================================================ LEARNING
  {
    id: "personal-tutor", group: "learning", level: "Easy", title: "Personal tutor",
    does: "Teaches you a subject step by step and lets you practice after each step.",
    when: "You're new to something and want to really learn it, not only read about it.",
    prompt: "Act as a tutor teaching me [SUBJECT]. Assume I am a beginner. Explain one concept at a time using simple examples. After each explanation, give me a practical exercise. Let me attempt it before showing me the solution. Correct my mistakes and explain why they happened.",
    blanks: { SUBJECT: "fractions, guitar chords or Python loops" },
    why: [
      ["Assume I am a beginner", "Sets the starting point. Without it, the AI guesses your level and may use words you don't know yet."],
      ["one concept at a time", "Stops a wall of text. You can ask a question before the next idea builds on this one."],
      ["Let me attempt it before showing me the solution", "Keeps the thinking with you. Most tools give the solution right away if you don't say this."],
      ["explain why they happened", "Knowing the cause of a mistake helps you avoid the next one. \"Wrong, it's 12\" doesn't."]
    ],
    change: [
      "Say what you know already: \"I can add fractions but not divide them.\"",
      "Name something you like, so the examples fit: \"Use examples from football.\"",
      "Add an end: \"After five concepts, give me a short test.\""
    ],
    tips: ["Answer the exercises for real, even if you're unsure. The AI can only correct what you write.", "If it moves on too fast, write: \"Stop. Explain the last part again with a different example.\""],
    words: "teacher school homework study practice beginner"
  },
  {
    id: "learning-roadmap", group: "learning", level: "Easy", title: "Learn anything faster",
    does: "Gives you a plan for a new skill, from the first step to advanced projects.",
    when: "You want to learn something bigger and don't know where to start or what comes next.",
    prompt: "Create a structured learning roadmap for [SKILL]. Divide it into beginner, intermediate, and advanced stages. Include concepts, practical exercises, projects, and ways to test my understanding.",
    blanks: { SKILL: "video editing, drawing or public speaking" },
    why: [
      ["beginner, intermediate, and advanced stages", "Puts things in order, so you can see what to skip for now."],
      ["practical exercises, projects", "Asks for things to do. Without it, you often get only a list of topics to read."],
      ["ways to test my understanding", "Gives you a clear sign for when to move on to the next stage."]
    ],
    change: [
      "Add your time: \"I have 30 minutes a day for 6 weeks.\" The plan becomes realistic.",
      "Add your goal: \"I want to edit a 3-minute video for my club.\" Then it can leave out what you don't need.",
      "Say what you own: \"I only have a phone and free apps.\""
    ],
    tips: ["Start with the first stage only, and ask for a new plan when you finish it. By then you'll know more about what you want.", "Books, videos and links in the plan may not exist. Look each one up before you count on it."],
    words: "plan roadmap skill course curriculum"
  },
  {
    id: "simple-explanation", group: "learning", level: "Easy", title: "Understand complicated information",
    does: "Breaks a hard topic into small parts and shows how they fit together.",
    when: "You read or heard something and didn't get it, such as a news story or a chapter in a book.",
    prompt: "Explain [TOPIC] in simple language. Break it into smaller concepts, use real-world examples, explain difficult terminology, and show how everything connects.",
    blanks: { TOPIC: "inflation, black holes or how vaccines work" },
    why: [
      ["Break it into smaller concepts", "You can find the exact part you don't understand instead of being lost in the whole thing."],
      ["real-world examples", "Ties a new idea to something you've already seen."],
      ["explain difficult terminology", "You'll meet the special words again elsewhere, so you should learn them and not only avoid them."],
      ["show how everything connects", "Turns separate facts into one picture you can remember."]
    ],
    change: [
      "Choose the reader: \"Explain it to a 12-year-old\" or \"to somebody who knows basic chemistry.\"",
      "Paste the text you're stuck on: \"Explain this paragraph: ...\"",
      "Ask for one comparison: \"Compare it to something in a kitchen.\""
    ],
    tips: ["Afterwards, explain it back in your own words and ask what you got wrong.", "Simple explanations leave things out. Ask: \"What did you simplify, and what is more complicated in reality?\""],
    words: "simple explain hard difficult understand summary"
  },

  // ============================================================ PROGRAMMING
  {
    id: "code-explainer", group: "programming", level: "Medium", title: "Code explainer",
    does: "Walks you through code you didn't write, or don't understand anymore.",
    when: "You found an example online, joined a project, or got code from an AI.",
    prompt: "Analyze this code: [CODE]. Explain what each section does, how the logic flows, what information enters and leaves each function, and how the different components interact. Assume I am still learning programming.",
    blanks: { CODE: "Paste your code here" },
    why: [
      ["what each section does", "Goes through the code in pieces, so nothing is skipped."],
      ["what information enters and leaves each function", "Input and output are the quickest way to understand a function, even before you read what's inside it."],
      ["how the different components interact", "Explains why the parts exist, not only what each line does."],
      ["Assume I am still learning programming", "Asks for everyday words instead of expert shorthand."]
    ],
    change: [
      "Ask about one part: \"Focus on the loop in the middle.\"",
      "Follow one value: \"Show me what happens step by step if the input is 5.\"",
      "Turn it into a test: \"Ask me what each section does before you explain it.\""
    ],
    tips: ["Take out passwords and keys before you paste code.", "Change one line and run it. If the result is what you expected, you've understood it."],
    words: "read understand function logic program"
  },
  {
    id: "debugging-assistant", group: "programming", level: "Medium", title: "Debugging assistant",
    does: "Helps you find the cause of an error and fix it yourself.",
    when: "Your program stops with an error, and you've already read the message once.",
    prompt: "Help me debug this problem. Here is my code: [CODE]. Here is the error: [ERROR]. Identify the likely cause, explain why it happens, and guide me through fixing it. Do not rewrite the entire application unless necessary.",
    blanks: { CODE: "Paste the part of your code that fails", ERROR: "Paste the whole error message, with the line number" },
    why: [
      ["Here is the error", "The exact message often names the line and the kind of mistake. \"It doesn't work\" gives nothing to go on."],
      ["explain why it happens", "Next time you'll recognize the same mistake on your own."],
      ["guide me through fixing it", "You make the change yourself, so you still know your own code afterwards."],
      ["Do not rewrite the entire application", "A complete rewrite can hide the cause and bring in new mistakes."]
    ],
    change: [
      "No error, but a wrong result? Write what you expected and what you got instead.",
      "Say what you tried: \"I already checked the spelling.\" It saves you a round.",
      "Ask for less help: \"Only tell me which line to look at.\""
    ],
    tips: ["Try the smallest fix first and run the code after every change.", "The Coding Workspace here also explains many error messages without any AI."],
    words: "bug error fix problem crash broken"
  },
  {
    id: "software-architect", group: "programming", level: "Advanced", title: "Software architect",
    does: "Plans the parts of an app and how they work together before any code is written.",
    when: "You have an app idea that is bigger than one file.",
    prompt: "Help me plan an application that accomplishes [GOAL]. Identify its main features, frontend requirements, backend requirements, database structure, and major components. Explain how they should communicate before recommending an implementation.",
    blanks: { GOAL: "letting our club sign up for events" },
    why: [
      ["accomplishes [GOAL]", "Starts with what the app is for. The technical choices follow from that."],
      ["frontend requirements, backend requirements, database structure", "Names the areas a beginner easily forgets: what people see, what the server does and what is stored."],
      ["before recommending an implementation", "Gets you a plan you can still discuss. Changing a plan is much easier than changing finished code."]
    ],
    change: [
      "Add who uses it and how many: \"About 40 people, mostly on phones.\"",
      "Add what you can do: \"I know Python basics and some HTML.\"",
      "Ask for a small start: \"What is the smallest version that is already useful?\""
    ],
    tips: ["Ask \"Do I need this part at all?\" about everything in the plan. AI plans tend to be too big for a first version.", "If the app stores people's data, ask somebody with experience to look at that part."],
    words: "app plan design frontend backend database architecture"
  },

  // ============================================================ CREATIVITY
  {
    id: "idea-generator", group: "creativity", level: "Easy", title: "Idea generator",
    does: "Gives you a long list of ideas, together with what speaks for and against each one.",
    when: "You know the subject but not what to make.",
    prompt: "I want to create something related to [SUBJECT]. Generate 15 different ideas, including unusual approaches. Explain the potential value, difficulty, and possible limitations of each.",
    blanks: { SUBJECT: "space, our town or saving water" },
    why: [
      ["15 different ideas", "The first ideas are usually the ones everybody has. A longer list gets past them."],
      ["including unusual approaches", "Without it, you mostly get safe, average ideas."],
      ["value, difficulty, and possible limitations", "Lets you compare the ideas instead of picking the one that sounds best."]
    ],
    change: [
      "Say what you're making: \"ideas for a 60-second video\" or \"for a school project\".",
      "Add limits: \"One weekend, no money, two people.\" Limits often lead to better ideas.",
      "Go further: \"Give me 10 more like number 7.\""
    ],
    tips: ["Mark your three favorites before you read what the AI thinks about them.", "Check if an idea already exists. The AI may give the same ones to other people."],
    words: "ideas brainstorm inspiration video project"
  },
  {
    id: "improve-an-idea", group: "creativity", level: "Easy", title: "Improve an idea",
    does: "Shows what is good and weak about your idea, and three directions it could take.",
    when: "You already have an idea and want to make it stronger before you put work into it.",
    prompt: "Here is my idea: [IDEA]. Identify its strengths, weaknesses, potential improvements, and overlooked opportunities. Give me three different ways to develop it further.",
    blanks: { IDEA: "A weekly video in which one of us learns a new skill in 24 hours" },
    why: [
      ["strengths, weaknesses", "Asks for both sides. If you only ask \"Is this good?\", many tools simply say yes."],
      ["overlooked opportunities", "Looks for what isn't there yet, which is the hardest thing to see in your own work."],
      ["three different ways", "You choose between directions, so the idea stays yours."]
    ],
    change: [
      "Say what worries you: \"I'm afraid nobody will watch to the end.\"",
      "Say what must stay: \"It has to work without showing faces.\"",
      "Ask for a test: \"How could I try this in one day?\""
    ],
    tips: ["Describe the idea in three or four sentences. One sentence gets you general advice.", "Ask two real people as well. They can tell you if they would use or watch it."],
    words: "feedback better develop strengths weaknesses"
  },
  {
    id: "creative-combination", group: "creativity", level: "Medium", title: "Creative combination",
    does: "Mixes two things that don't seem to belong together into new concepts.",
    when: "Your ideas all look alike, or you have two interests and want to use both.",
    prompt: "Combine [IDEA A] and [IDEA B] into several original product or project concepts. Explain how each concept would work and what problem it could solve.",
    blanks: { "IDEA A": "hiking", "IDEA B": "learning to code" },
    why: [
      ["Combine [IDEA A] and [IDEA B]", "Many new things are two known things put together. Two fixed points also keep the AI from drifting into general ideas."],
      ["how each concept would work", "Forces a real description. A clever name alone doesn't help you."],
      ["what problem it could solve", "Filters out mixes that are only funny."]
    ],
    change: [
      "Pick two things that are far apart. \"Chess and cooking\" gives more surprises than \"chess and checkers\".",
      "Decide what comes out: \"board game concepts\" or \"short film concepts\".",
      "Add a third part: who it is for."
    ],
    tips: ["Run it twice with the same two ideas and compare the lists.", "Take one good detail from each concept and build your own version."],
    words: "mix combine original invention product"
  },

  // ============================================================ BUSINESS
  {
    id: "business-planner", group: "business", level: "Medium", title: "Business planner",
    does: "Turns a business idea into a first plan: customers, income, costs, risks and tests.",
    when: "You have an idea for earning money and want to think it through before you spend any.",
    prompt: "Help me develop a business around [IDEA]. Identify the target audience, problem being solved, possible revenue models, startup requirements, risks, and ways to test demand.",
    blanks: { IDEA: "repairing bikes for people in my neighborhood" },
    why: [
      ["target audience, problem being solved", "A business works when certain people have a certain problem. These two come first on purpose."],
      ["possible revenue models", "Shows several ways to earn money with the same idea, such as a price per repair or a yearly plan."],
      ["ways to test demand", "Helps you find out if people want it before you buy anything."]
    ],
    change: [
      "Add your limits: \"I have $50 and Saturday afternoons.\"",
      "Add the place: \"A town with 8,000 people.\"",
      "Ask for one part in depth: \"Only the risks, sorted from most to least likely.\""
    ],
    tips: ["Numbers in the answer are guesses. Work them out with real prices, as in the [Business Basics](#/course/business-basics) course.", "Rules about permits and taxes depend on where you live. Ask an adult or a local office."],
    words: "company startup money sell customers plan"
  },
  {
    id: "market-research", group: "business", level: "Advanced", title: "Market research",
    does: "Collects what is known about competitors, customers and trends, with sources.",
    when: "You want to know who already offers something similar and what customers miss.",
    prompt: "Research the market for [PRODUCT OR SERVICE]. Identify competitors, customer needs, market trends, and opportunities. Distinguish verified findings from assumptions and provide sources.",
    blanks: { "PRODUCT OR SERVICE": "handmade phone cases" },
    why: [
      ["competitors, customer needs, market trends", "Covers three different questions. Most people only think of the first."],
      ["Distinguish verified findings from assumptions", "Makes the AI mark what it is guessing, so you know what to check first."],
      ["provide sources", "A claim with a source can be checked. Without one you have to believe it."]
    ],
    change: [
      "Add the area: \"in my city\" or \"in online shops in Canada\".",
      "Ask for a table: name, price, what customers like, what they complain about.",
      "Turn it into questions: \"What should I ask 10 possible customers?\""
    ],
    tips: ["Use a tool with web search switched on. Without it, the AI can't see today's prices and may invent sources.", "Open every source you want to use. Check that it exists and says what the AI claims."],
    words: "competitors customers trends market product sources"
  },
  {
    id: "business-improvement", group: "business", level: "Medium", title: "Business improvement",
    does: "Finds slow or repeated steps in how a business works and suggests fixes.",
    when: "Something works, but takes too long or goes wrong too often.",
    prompt: "Analyze this business process: [PROCESS]. Identify inefficiencies, repetitive tasks, and opportunities for improvement. Suggest practical solutions.",
    blanks: { PROCESS: "1. Orders come in by message. 2. I copy them into a notebook. 3. I write back with the price." },
    why: [
      ["this business process", "One process is small enough to look at closely. \"Improve my business\" is not."],
      ["repetitive tasks", "Things you do again and again are where a small fix saves the most time."],
      ["practical solutions", "Asks for things you can really do, not for general advice."]
    ],
    change: [
      "Write how long each step takes. The AI can then start with the slowest one.",
      "Say what you can spend: \"Free tools only.\"",
      "Ask for an order: \"Which change should I make first, and why?\""
    ],
    tips: ["Number the steps. It makes the answer much more exact.", "Change one thing, measure for a week, then decide about the next.", "Leave out customers' names and numbers."],
    words: "process efficient faster improve workflow orders"
  },

  // ============================================================ PRODUCTIVITY
  {
    id: "daily-planner", group: "productivity", level: "Easy", title: "Daily planner",
    does: "Sorts your tasks and turns them into a schedule with breaks.",
    when: "There is too much to do and you don't know what to start with.",
    prompt: "Help me organize my day around these responsibilities: [TASKS]. Prioritize them by importance, estimate reasonable time requirements, and create a realistic schedule with breaks.",
    blanks: { TASKS: "math homework, football at 5 pm, edit the video, help with dinner" },
    why: [
      ["Prioritize them by importance", "If the day gets short, the important things are already done."],
      ["estimate reasonable time requirements", "Shows early that eight tasks won't fit into three hours."],
      ["realistic schedule with breaks", "Without this, plans are often packed so full that they fail by noon."]
    ],
    change: [
      "Add fixed times: \"School until 3 pm, dinner at 6:30.\"",
      "Say when you work best: \"I concentrate best before lunch.\"",
      "Ask what to drop: \"If only three things fit, which ones?\""
    ],
    tips: ["Correct the time estimates. You know better than the AI how long your homework takes.", "In the evening, write what really happened and use it for tomorrow's plan."],
    words: "schedule day time homework tasks plan calendar"
  },
  {
    id: "workflow-improvement", group: "productivity", level: "Medium", title: "Workflow improvement",
    does: "Finds steps you can skip or automate in something you do often.",
    when: "You do the same thing every week and it feels slower than it should.",
    prompt: "Analyze how I currently complete [TASK]. Identify unnecessary steps and suggest ways to make the process more efficient using AI or automation.",
    blanks: { TASK: "making subtitles: I listen, pause, type, then fix the timing by hand" },
    why: [
      ["how I currently complete", "Starts from what you do now, so the ideas fit you."],
      ["unnecessary steps", "Leaving a step out is better than making it faster, so this comes first."],
      ["using AI or automation", "Shows uses of AI you may not know about yet."]
    ],
    change: [
      "List your steps and your tools, one per line. The prompt needs them to work well.",
      "Protect what you enjoy: \"I want to keep choosing the music myself.\"",
      "Ask for proof: \"How much time would each change save?\""
    ],
    tips: ["Automating takes time too. For something you do twice a year, it isn't worth it.", "Test a new way with a copy of your files first."],
    words: "automate automation faster steps efficient routine"
  },
  {
    id: "project-manager", group: "productivity", level: "Medium", title: "Project manager",
    does: "Splits a project into milestones and tasks, with an order and clear end points.",
    when: "A project takes longer than a week, or several people work on it.",
    prompt: "Help me manage this project: [PROJECT]. Break it into milestones, tasks, dependencies, deadlines, and measurable completion requirements.",
    blanks: { PROJECT: "a 5-minute team film, three people, finished by March 14" },
    why: [
      ["milestones, tasks", "Milestones show if you're on track. Tasks tell you what to do today."],
      ["dependencies", "Shows what has to wait for something else. You can't cut a film before it is shot."],
      ["measurable completion requirements", "\"Script finished\" can be argued about. \"Script read aloud by all three\" can't."]
    ],
    change: [
      "Add who does what: \"Ana films, Ben edits.\"",
      "Add a table format: task, person, deadline, done when.",
      "Ask for the weak spot: \"Which delay would hurt us most?\""
    ],
    tips: ["Add some spare time before the deadline. AI plans often leave none.", "Copy the tasks into [My Projects](#/projects), so you can tick them off."],
    words: "milestones deadline team tasks organize"
  },

  // ============================================================ WRITING
  {
    id: "writing-improvement", group: "writing", level: "Easy", title: "Writing improvement",
    does: "Makes your text clearer without making it sound like somebody else.",
    when: "You finished a draft and want it to read better.",
    prompt: "Review this writing: [TEXT]. Improve clarity, sentence structure, organization, and readability while preserving my original meaning and voice. Explain the most important changes.",
    blanks: { TEXT: "Paste your own draft here" },
    why: [
      ["clarity, sentence structure, organization", "Says what \"better\" means. Otherwise the AI decides, and often adds big words."],
      ["preserving my original meaning and voice", "Protects what makes the text yours."],
      ["Explain the most important changes", "Turns the correction into a lesson, so your next draft starts out better."]
    ],
    change: [
      "Ask for comments only: \"Don't rewrite it. List what I should change.\" This teaches you the most.",
      "Say who reads it: \"It's for the parents of our team.\"",
      "Add a length: \"Cut it to 150 words.\""
    ],
    tips: ["Compare both versions line by line and keep only the changes you agree with.", "For school work, check the rules about AI first and say how you used it."],
    words: "text edit essay grammar draft correct rewrite"
  },
  {
    id: "communication-practice", group: "writing", level: "Medium", title: "Communication practice",
    does: "Lets you rehearse a conversation and tells you how you came across.",
    when: "A hard talk is coming up, such as an interview, an apology or a request.",
    prompt: "Help me practice communicating about [SUBJECT]. Give me realistic conversation scenarios, evaluate my responses, and suggest ways to communicate more clearly and confidently.",
    blanks: { SUBJECT: "asking my coach for more playing time" },
    why: [
      ["realistic conversation scenarios", "You practice with the kind of answers real people give, not with perfect ones."],
      ["evaluate my responses", "You do the talking and get feedback. Reading a finished script wouldn't train you."],
      ["more clearly and confidently", "Names the two things to look at, so the feedback has a direction."]
    ],
    change: [
      "Give the other person a character: \"Play a coach who is friendly but in a hurry.\"",
      "Set the rules: \"One message at a time. Wait for my answer. Feedback at the end.\"",
      "Make it harder: \"This time, say no at first.\""
    ],
    tips: ["Say your answers out loud before you type them.", "Then practice with a real person. The [Speak So People Listen](#/course/speak-so-people-listen) course helps with your voice."],
    words: "conversation interview talk speaking roleplay confident"
  },

  // ============================================================ RESEARCH
  {
    id: "deep-research", group: "research", level: "Advanced", title: "Deep research",
    does: "Gives you an organized overview of a topic, with different views and open questions.",
    when: "You're preparing a report, a video or a decision, and need more than a quick answer.",
    prompt: "Research [TOPIC]. Identify important questions, credible sources, competing perspectives, and major findings. Organize the information into a structured report and distinguish established facts from uncertainty.",
    blanks: { TOPIC: "how screen time affects sleep" },
    why: [
      ["important questions", "Good research starts with questions. They also show you which parts of the topic you didn't know about."],
      ["competing perspectives", "Keeps you from hearing only one side."],
      ["distinguish established facts from uncertainty", "Makes the AI say where experts disagree or where little is known."]
    ],
    change: [
      "Narrow it down: \"for teenagers, studies from the last five years\".",
      "Say what it's for: \"a 3-minute video for my class\".",
      "Ask for the way there: \"Which three sources should I read myself?\""
    ],
    tips: ["Use a tool with web search. Without it, titles and links are often invented.", "Read the main sources yourself before you quote them. The report is a map, and the sources are the place."],
    words: "report sources study facts information school"
  },
  {
    id: "compare-options", group: "research", level: "Easy", title: "Compare options",
    does: "Puts up to three options side by side in a table, judged by your goal.",
    when: "You have to choose and each option has something good about it.",
    prompt: "Compare [OPTION A], [OPTION B], and [OPTION C]. Evaluate their strengths, weaknesses, costs, limitations, and suitability for [GOAL]. Present the comparison in a table.",
    blanks: { "OPTION A": "a used laptop", "OPTION B": "a tablet with a keyboard", "OPTION C": "a new budget laptop", GOAL: "editing short videos at home" },
    why: [
      ["suitability for [GOAL]", "The best option depends on what you need. This is the most important blank in the prompt."],
      ["strengths, weaknesses, costs, limitations", "Every option is judged by the same points, so the comparison is fair."],
      ["Present the comparison in a table", "You see the differences at a glance instead of searching through paragraphs."]
    ],
    change: [
      "Say what matters most: \"Price counts twice as much as looks.\"",
      "Add a column: \"What would make this the wrong choice?\"",
      "Only two options? Delete the third one in the wording."
    ],
    tips: ["Look up prices and technical details yourself. They change, and the AI may know old ones.", "If the table doesn't settle it, ask: \"Which question should I answer first to decide?\""],
    words: "choose decision table versus difference buy"
  },

  // ============================================================ QUESTIONS AND FEEDBACK
  {
    id: "expert-assistant", group: "thinking", level: "Medium", title: "AI expert assistant",
    does: "Finds out what you don't know yet by asking you questions first.",
    when: "You know what you want to reach, but not how, or even what to ask.",
    prompt: "I want to accomplish [GOAL], but I don't know the best way to approach it. Before giving me a solution, identify the important information you need, the decisions I must make, and the potential challenges. Ask me one important question at a time.",
    blanks: { GOAL: "organizing a charity run at my school" },
    why: [
      ["I don't know the best way to approach it", "Being open about it helps. The AI starts with the basics and doesn't assume you have a plan."],
      ["Before giving me a solution", "Holds back the quick, general answer until it knows your situation."],
      ["the decisions I must make", "Shows you which choices are yours, so the AI doesn't quietly make them for you."],
      ["one important question at a time", "Ten questions at once are tiring, and you'd answer half of them badly."]
    ],
    change: [
      "Set an end: \"After seven questions, sum up my answers and suggest two plans.\"",
      "Say what's fixed: \"The date is May 9, and there is no budget.\"",
      "Ask for reasons: \"Tell me why each question matters.\""
    ],
    tips: ["\"I don't know\" is a good answer. Ask what the usual choices are and what speaks for each.", "The lesson [Let AI find what you missed](#/lesson/ai-basics/find-what-you-missed) shows a whole conversation."],
    words: "questions start unsure plan help goal expert"
  },
  {
    id: "critical-reviewer", group: "thinking", level: "Medium", title: "Critical reviewer",
    does: "Looks for mistakes and gaps in your work before other people see it.",
    when: "Your work is nearly finished and there is still time to change it.",
    prompt: "Act as a critical reviewer of my work. Analyze [WORK]. Identify mistakes, weaknesses, missing information, questionable assumptions, and opportunities for improvement. Be specific and explain your reasoning.",
    blanks: { WORK: "Paste your text, plan, script or code here" },
    why: [
      ["critical reviewer", "Many AI tools are polite and praise too much. This gives permission to criticize."],
      ["questionable assumptions", "Finds things you take for granted, such as \"everybody knows our club\"."],
      ["Be specific", "\"The middle is weak\" doesn't help. \"Part 3 repeats part 1\" does."],
      ["explain your reasoning", "You can judge whether the criticism is right before you change anything."]
    ],
    change: [
      "Choose a reviewer: \"Review it as a customer with little time\" or \"as my teacher\".",
      "Ask for an order: \"Start with the problem that matters most.\"",
      "Limit it: \"No more than five points.\""
    ],
    tips: ["Don't fix everything. For each point decide: agree, disagree or check.", "A reviewer who is told to find mistakes will find some, even in good work. Ask: \"Which of these really matter?\""],
    words: "review feedback mistakes check criticism improve"
  }
];

// ============================================================ THE 12 TIPS
// line = a sentence students can add to any prompt with one click
MB.promptTips = [
  {
    title: "Give context", why: "The AI can't see your situation. It doesn't know your age, your class or what happened before, so it guesses.",
    before: "How do I get better at running?", after: "I'm 14, I run twice a week and I get out of breath after 1 km. How do I get to 3 km?",
    line: "Here is my situation: [WHO I AM AND WHY I NEED THIS]."
  },
  {
    title: "Describe the result first", why: "If the AI knows where you want to end up, it can choose the way there. You may even get a better way than the one you had in mind.",
    before: "Give me tips for my video.", after: "I want people to watch my 60-second video to the end. What should happen in the first 5 seconds?",
    line: "The result I want is [RESULT]."
  },
  {
    title: "Split big requests", why: "One huge request gets a little of everything. With small steps you can check each part before the next one builds on it.",
    before: "Make me a complete website for our club.", after: "First, list the pages our club website needs. Wait for my OK before you go on.",
    line: "Do this in small steps. Stop after each step and wait for my OK."
  },
  {
    title: "Name the audience", why: "The same facts need different words for a six-year-old and for a teacher. The audience decides the words, the length and the examples.",
    before: "Explain how recycling works.", after: "Explain how recycling works to children in grade 2 who can't read long sentences yet.",
    line: "This is for [AUDIENCE], so choose words and examples that fit them."
  },
  {
    title: "Show an example", why: "Style is hard to describe and easy to show. One sample often does more than a long explanation.",
    before: "Write funny titles.", after: "Write 5 titles in this style: \"I built a boat out of bottles. It sank.\"",
    line: "Here is an example of what I like: [EXAMPLE]. Match its style, but don't copy it."
  },
  {
    title: "Say what to avoid", why: "You already know what would annoy you. If you say it now, you save a round of corrections.",
    before: "Write a text about our team.", after: "Write a text about our team. No slogans, no exclamation marks, and don't call us passionate.",
    line: "Avoid [WHAT I DON'T WANT]."
  },
  {
    title: "Ask for several approaches", why: "The first answer is only one of many. With three in front of you, you can choose, or mix the best parts.",
    before: "Write an opening for my talk.", after: "Give me three openings for my talk: a question, a short story and a surprising fact.",
    line: "Give me three clearly different approaches, with one advantage and one disadvantage each. I'll choose."
  },
  {
    title: "Let it criticize itself", why: "Asking for weaknesses makes the AI look at its answer a second time. It often finds real gaps, but not all of them, so still check yourself.",
    before: "Is this good?", after: "What are the three weakest points of your answer? Which facts should I check?",
    line: "At the end, list the weakest points of your answer and the facts I should check."
  },
  {
    title: "Ask for an explanation", why: "An answer you don't understand is hard to check and hard to use again. Asking costs you nothing.",
    before: "OK, thanks.", after: "I don't understand step 2. Explain it with an example from everyday life.",
    line: "Explain every step so a beginner can follow it, and say why it is needed."
  },
  {
    title: "Refine, don't restart", why: "The chat already knows your context. A short follow-up keeps what works and changes the rest.",
    before: "(starting a new chat and typing everything again)", after: "Good. Keep the first two points, and make the third one shorter.",
    line: "This is a first draft. After it, I'll tell you what to keep and what to change."
  },
  {
    title: "Ask what is missing", why: "The AI can tell you which information would change its answer. That is often something you didn't think of.",
    before: "Plan a trip for us.", after: "Plan a trip for us. Before you start, ask me what you need to know.",
    line: "Before you answer, ask me for any information you're missing."
  },
  {
    title: "Choose the format", why: "A table, a checklist and an essay can hold the same facts, but only one of them fits what you do next.",
    before: "Compare these three phones.", after: "Compare these three phones in a table with price, battery and camera.",
    line: "Give me the answer as [FORMAT, SUCH AS A TABLE OR 5 SHORT POINTS]."
  }
];
