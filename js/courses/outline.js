// outline.js = the short version of all courses. Don't change it by hand: open index.html#/check and press "Download outline.js".
// What it's for is explained in js/services/course-loader.js.
MB.useOutline({
 "courses": [
  {
   "id": "python-foundations",
   "category": "programming",
   "title": "Python Foundations",
   "summary": "Learn to write your own programs, even if you've never seen code before. You start with one line and finish with a tracker your team can use.",
   "level": "Beginner",
   "objectives": [
    "Store values and use them in calculations and text",
    "Ask questions and react to the answers",
    "Repeat work with loops instead of copying lines",
    "Keep many values in lists and dictionaries",
    "Split a program into functions you can test",
    "Read an error message and find the line that caused it"
   ],
   "modules": [
    {
     "title": "First steps",
     "lessons": [
      {
       "id": "variables",
       "title": "Names for values",
       "goal": "Store values in variables and print them.",
       "minutes": 25
      },
      {
       "id": "input-and-types",
       "title": "Ask a question",
       "goal": "Read answers with input() and turn them into numbers.",
       "minutes": 30
      }
     ]
    },
    {
     "title": "Choices and repetition",
     "lessons": [
      {
       "id": "decisions",
       "title": "Decisions with if",
       "goal": "Let a program choose between different lines.",
       "minutes": 35
      },
      {
       "id": "loops",
       "title": "Repeat with loops",
       "goal": "Repeat lines with for and while, and add things up.",
       "minutes": 40
      }
     ]
    },
    {
     "title": "Bigger programs",
     "lessons": [
      {
       "id": "lists-and-dictionaries",
       "title": "Lists and dictionaries",
       "goal": "Keep many values together and go through them.",
       "minutes": 40
      },
      {
       "id": "functions",
       "title": "Functions",
       "goal": "Give a block of code a name, and use it again.",
       "minutes": 45
      }
     ]
    }
   ]
  },
  {
   "id": "ai-basics",
   "category": "artificial-intelligence",
   "title": "Mastering AI & Prompt Engineering",
   "summary": "From your first question to your own AI-assisted projects: how AI works, how to instruct it, how to check it, and how to use it for research, code and automation.",
   "level": "Beginner to advanced",
   "objectives": [
    "Explain how an AI chat tool makes an answer, and why it can be wrong",
    "Write detailed prompts with a goal, context, limits and a way to judge the result",
    "Repair a weak prompt in eight steps",
    "Build prompt systems that work again and again",
    "Use AI to find ideas nobody handed to you, and choose with your own criteria",
    "Check claims and sources before you use them",
    "Save time on everyday work, and measure it",
    "Solve a real problem in nine steps",
    "Review, test and repair code that an AI wrote",
    "Design an automation that stops for a person when it matters"
   ],
   "tool": {
    "title": "AI Prompt Toolkit",
    "text": "Ready-made prompts you can customize, test and save. It stays open to you after the course.",
    "href": "#/toolkit",
    "label": "Open the toolkit"
   },
   "parts": [
    {
     "title": "Understanding AI",
     "modules": [
      0
     ]
    },
    {
     "title": "Communicating with AI",
     "modules": [
      1
     ]
    },
    {
     "title": "Advanced prompts",
     "modules": [
      2
     ]
    },
    {
     "title": "Ideas and research",
     "modules": [
      3,
      4
     ]
    },
    {
     "title": "Everyday work and problems",
     "modules": [
      5,
      6
     ]
    },
    {
     "title": "Build with AI",
     "modules": [
      7,
      8,
      9
     ]
    }
   ],
   "modules": [
    {
     "title": "Understanding AI",
     "level": "Beginner",
     "lessons": [
      {
       "id": "what-ai-can-do",
       "title": "What AI can and can't do",
       "goal": "Know when to trust an answer and when to check it.",
       "minutes": 20
      },
      {
       "id": "how-chatbots-work",
       "title": "How an AI chatbot works",
       "goal": "Explain in your own words what happens between your question and the answer.",
       "minutes": 35
      },
      {
       "id": "safe-and-honest",
       "title": "Use AI safely and honestly",
       "goal": "Protect yourself and other people.",
       "minutes": 25
      }
     ]
    },
    {
     "title": "Communicating with AI",
     "level": "Beginner",
     "lessons": [
      {
       "id": "prompts",
       "title": "Write prompts that work",
       "goal": "Ask in a way that leaves little to guess.",
       "minutes": 25
      },
      {
       "id": "follow-ups",
       "title": "Improve the first answer",
       "goal": "Steer an answer with clear follow-ups.",
       "minutes": 25
      },
      {
       "id": "seven-building-blocks",
       "title": "The seven building blocks",
       "goal": "Turn a vague wish into an instruction with a clear way to judge the result.",
       "minutes": 35
      },
      {
       "id": "twelve-tips",
       "title": "Choose the right tip",
       "goal": "Know twelve prompting tips and pick the one that fixes your problem.",
       "minutes": 30
      }
     ]
    },
    {
     "title": "Advanced prompt engineering",
     "level": "Intermediate",
     "lessons": [
      {
       "id": "improve-any-prompt",
       "title": "Improve any prompt",
       "goal": "Turn a short request into a detailed instruction in eight steps.",
       "minutes": 35
      },
      {
       "id": "find-what-you-missed",
       "title": "Let AI find what you missed",
       "goal": "Use AI to find questions you didn't ask and mistakes you didn't see.",
       "minutes": 30
      },
      {
       "id": "prompt-systems",
       "title": "Build a prompt system",
       "goal": "Combine examples, steps and fixed formats into prompts you can use again and again.",
       "minutes": 45
      }
     ]
    },
    {
     "title": "Creative intelligence",
     "level": "Intermediate",
     "lessons": [
      {
       "id": "creative-thinking",
       "title": "Find original ideas",
       "goal": "Use AI to get past the obvious ideas and keep the choice yourself.",
       "minutes": 40
      }
     ]
    },
    {
     "title": "AI for research",
     "level": "Intermediate",
     "lessons": [
      {
       "id": "learn-with-ai",
       "title": "Learn faster with AI",
       "goal": "Use AI as a tutor and keep the thinking yourself.",
       "minutes": 30
      },
      {
       "id": "research-and-check",
       "title": "Research and check the facts",
       "goal": "Use AI to find your way in a new topic, and prove every important claim with a real source.",
       "minutes": 45
      }
     ]
    },
    {
     "title": "AI for productivity",
     "level": "Intermediate",
     "lessons": [
      {
       "id": "everyday-work",
       "title": "Save time on everyday work",
       "goal": "Improve a task you do often, and measure if AI really helps.",
       "minutes": 35
      }
     ]
    },
    {
     "title": "Problem solving with AI",
     "level": "Intermediate",
     "lessons": [
      {
       "id": "solve-a-problem",
       "title": "Solve a real problem in nine steps",
       "goal": "Work through a problem in a clear order and use AI only where it helps.",
       "minutes": 40
      }
     ]
    },
    {
     "title": "AI-assisted programming",
     "level": "Advanced",
     "lessons": [
      {
       "id": "code-with-ai",
       "title": "Program with AI and stay in control",
       "goal": "Read, test and repair code that an AI wrote.",
       "minutes": 45
      }
     ]
    },
    {
     "title": "Automation and AI workflows",
     "level": "Advanced",
     "lessons": [
      {
       "id": "automation",
       "title": "Automate with a safety stop",
       "goal": "Design a workflow that runs by itself and asks a person when it matters.",
       "minutes": 45
      }
     ]
    },
    {
     "title": "Plan your final project",
     "level": "Advanced",
     "lessons": [
      {
       "id": "ai-project",
       "title": "Your own AI project",
       "goal": "Plan a small project and decide what AI does.",
       "minutes": 40
      }
     ]
    }
   ]
  },
  {
   "id": "first-web-page",
   "category": "web-development",
   "title": "Your First Web Page",
   "summary": "Build a page from an empty file: first the structure, then the style, then something that reacts to a click.",
   "level": "Beginner",
   "objectives": [
    "Structure a page with headings, lists, links and pictures",
    "Change colors, sizes and spacing with CSS",
    "Check that text is easy to read",
    "Arrange a page so it works on phones and big screens",
    "Make a page react to clicks with JavaScript"
   ],
   "modules": [
    {
     "title": "Structure and style",
     "lessons": [
      {
       "id": "html",
       "title": "What a page is made of",
       "goal": "Write a page with headings, a list and a link.",
       "minutes": 30
      },
      {
       "id": "css",
       "title": "Style it with CSS",
       "goal": "Change colors, sizes and spacing.",
       "minutes": 40
      }
     ]
    },
    {
     "title": "Pages that work everywhere",
     "lessons": [
      {
       "id": "layout",
       "title": "Layout for every screen",
       "goal": "Arrange a page in columns that adapt to phones.",
       "minutes": 40
      },
      {
       "id": "javascript",
       "title": "React to a click",
       "goal": "Change a page while somebody uses it.",
       "minutes": 45
      }
     ]
    }
   ]
  },
  {
   "id": "animation-basics",
   "category": "animation",
   "title": "Animation Basics",
   "summary": "Find out why some movement looks alive and some looks like a machine. You work out frames, shape speed, and plan a short scene of your own.",
   "level": "Beginner",
   "objectives": [
    "Work out how many frames and drawings a movement needs",
    "Choose an easing that fits the movement",
    "Give movement weight with anticipation and follow-through",
    "Plan a short scene as a storyboard with times and sounds"
   ],
   "modules": [
    {
     "title": "Time and speed",
     "lessons": [
      {
       "id": "timing",
       "title": "Timing and spacing",
       "goal": "Work out how many frames a movement needs.",
       "minutes": 30
      },
      {
       "id": "easing",
       "title": "Speed up, slow down",
       "goal": "Give a movement the right easing.",
       "minutes": 35
      }
     ]
    },
    {
     "title": "Weight and story",
     "lessons": [
      {
       "id": "anticipation",
       "title": "Prepare and settle",
       "goal": "Give a jump weight with extra poses.",
       "minutes": 40
      },
      {
       "id": "storyboard",
       "title": "Plan a scene",
       "goal": "Draw a storyboard with shots, sounds and times.",
       "minutes": 40
      }
     ]
    }
   ]
  },
  {
   "id": "design-fundamentals",
   "category": "graphic-design",
   "title": "Design Fundamentals",
   "summary": "Make posters, slides and thumbnails that people understand at a glance. You learn by repairing layouts that don't work yet.",
   "level": "Beginner",
   "objectives": [
    "Decide what people see first, second and third",
    "Choose colors that are easy to read together",
    "Use alignment and space to show what belongs together",
    "Set text so that people enjoy reading it"
   ],
   "modules": [
    {
     "title": "Get noticed",
     "lessons": [
      {
       "id": "hierarchy",
       "title": "What people see first",
       "goal": "Guide the eye with size, weight and space.",
       "minutes": 30
      },
      {
       "id": "contrast",
       "title": "Color and contrast",
       "goal": "Choose colors that are easy to read together.",
       "minutes": 35
      }
     ]
    },
    {
     "title": "Make it clear",
     "lessons": [
      {
       "id": "alignment",
       "title": "Line up and group",
       "goal": "Show what belongs together with edges and space.",
       "minutes": 35
      },
      {
       "id": "type",
       "title": "Text that is good to read",
       "goal": "Choose typefaces, line length and line spacing.",
       "minutes": 35
      }
     ]
    }
   ]
  },
  {
   "id": "speak-so-people-listen",
   "category": "public-communication",
   "title": "Speak So People Listen",
   "summary": "Prepare a short talk or video that people remember. You find your message, write a strong opening, control your pace and practice with real listeners.",
   "level": "Beginner",
   "objectives": [
    "Put your message into one clear sentence",
    "Open with something people want to follow, and end on purpose",
    "Work out how many words fit into your time",
    "Use pauses, and slow down when you're nervous",
    "Answer questions, including those you can't answer"
   ],
   "modules": [
    {
     "title": "Prepare",
     "lessons": [
      {
       "id": "one-message",
       "title": "One message",
       "goal": "Say in one sentence what people should remember.",
       "minutes": 25
      },
      {
       "id": "openings",
       "title": "Open and close well",
       "goal": "Win attention in the first seconds and end on purpose.",
       "minutes": 30
      }
     ]
    },
    {
     "title": "Deliver",
     "lessons": [
      {
       "id": "pace",
       "title": "Pace and pauses",
       "goal": "Work out how many words fit, and leave room to breathe.",
       "minutes": 30
      },
      {
       "id": "nerves",
       "title": "Nerves and questions",
       "goal": "Stay steady, and answer honestly.",
       "minutes": 30
      }
     ]
    }
   ]
  },
  {
   "id": "business-basics",
   "category": "business",
   "title": "Business Basics",
   "summary": "Find a problem people would pay to have solved, talk to them about it, and check the numbers before you spend your savings.",
   "level": "Beginner",
   "objectives": [
    "Describe a problem with a person, a situation and a cost",
    "Ask customers questions that bring honest answers",
    "Work out money in, costs and profit",
    "Find out how many sales you need to earn your costs back",
    "Explain your idea in under a minute"
   ],
   "modules": [
    {
     "title": "Find something people need",
     "lessons": [
      {
       "id": "problem",
       "title": "Start with a problem",
       "goal": "Find a problem that people already try to solve.",
       "minutes": 25
      },
      {
       "id": "customers",
       "title": "Talk to customers",
       "goal": "Ask questions that bring honest answers.",
       "minutes": 30
      }
     ]
    },
    {
     "title": "Check the numbers",
     "lessons": [
      {
       "id": "profit",
       "title": "Price, costs and profit",
       "goal": "Work out what is left at the end of the day.",
       "minutes": 35
      },
      {
       "id": "break-even",
       "title": "Break even and pitch",
       "goal": "Find out how many sales you need, and explain your idea.",
       "minutes": 40
      }
     ]
    }
   ]
  },
  {
   "id": "content-production",
   "category": "content-production",
   "title": "Editing and Digital Content Production",
   "summary": "Turn raw video, pictures, sound and text into something people watch to the end. You learn the decisions behind editing, so they work in every program.",
   "level": "Beginner to intermediate",
   "objectives": [
    "Cut a video so that every second has a reason",
    "Balance speech, music and captions, and export in the right size",
    "Edit pictures without destroying the original",
    "Clean up a recording without making it sound strange",
    "Edit a text in three rounds, from big to small"
   ],
   "tool": {
    "title": "Find an editing tool",
    "text": "CapCut, Descript, Runway, Canva and others, with what they're good at and what they may read on your device.",
    "href": "#/tools/directory",
    "label": "Open the tools directory"
   },
   "parts": [
    {
     "title": "Video",
     "modules": [
      0
     ]
    },
    {
     "title": "Pictures, sound and words",
     "modules": [
      1,
      2,
      3
     ]
    }
   ],
   "modules": [
    {
     "title": "Video",
     "level": "Beginner",
     "lessons": [
      {
       "id": "cut-with-a-reason",
       "title": "Cut with a reason",
       "goal": "Decide what stays, what goes and how fast it moves.",
       "minutes": 35
      },
      {
       "id": "sound-captions-export",
       "title": "Sound, captions and export",
       "goal": "Finish a video so it can be heard, read and uploaded.",
       "minutes": 40
      }
     ]
    },
    {
     "title": "Images",
     "level": "Beginner",
     "lessons": [
      {
       "id": "edit-images",
       "title": "Edit a picture and keep the original",
       "goal": "Improve a photo in the right order, with layers and masks.",
       "minutes": 40
      }
     ]
    },
    {
     "title": "Sound",
     "level": "Intermediate",
     "lessons": [
      {
       "id": "clean-audio",
       "title": "Record and clean up sound",
       "goal": "Get a clear voice, first with the microphone and then with the editor.",
       "minutes": 35
      }
     ]
    },
    {
     "title": "Writing",
     "level": "Intermediate",
     "lessons": [
      {
       "id": "edit-text",
       "title": "Edit a text in three rounds",
       "goal": "Improve structure, sentences and spelling, one after the other.",
       "minutes": 35
      }
     ]
    }
   ]
  },
  {
   "id": "financial-literacy",
   "category": "personal-finance",
   "title": "Financial Literacy",
   "summary": "From your first budget to a complete financial plan. In eight levels you learn to earn, save, borrow, protect and invest money, and to run your own finances the way a professional would.",
   "level": "From zero to advanced",
   "levels": true,
   "objectives": [
    "Know at any time what you own, owe, earn and spend",
    "Read a paycheck and understand your taxes",
    "Build savings that carry you through bad months",
    "Use credit without paying more than you have to, and get out of debt with a plan",
    "Protect yourself with the right insurance and recognize scams",
    "Invest for the long run in a simple way with low costs",
    "Calculate big decisions such as a car, a home or a degree before you sign"
   ],
   "modules": [
    {
     "title": "Know where you stand",
     "text": "What you own, what you owe, where your money goes, and a budget that survives real life. Everything else in this course is built on these numbers.",
     "skills": [
      "Setting money goals with an amount and a date",
      "Calculating net worth",
      "Tracking cash flow",
      "Building and running a budget"
     ],
     "project": "budget",
     "lessons": [
      {
       "id": "money-purpose",
       "title": "What is your money for?",
       "goal": "Turn a wish into a goal with an amount, a date and a monthly step.",
       "minutes": 30
      },
      {
       "id": "net-worth",
       "title": "Net worth: one honest number",
       "goal": "Work out what would be left if you sold everything and paid every debt.",
       "minutes": 30
      },
      {
       "id": "cash-flow",
       "title": "Where does it all go?",
       "goal": "Track what comes in and goes out, including the costs that surprise people.",
       "minutes": 35
      },
      {
       "id": "budget",
       "title": "A budget that survives real life",
       "goal": "Give every dollar a job before the month begins, and adjust without giving up.",
       "minutes": 40
      }
     ]
    },
    {
     "title": "Earn and understand your pay",
     "text": "Read every line of a paycheck, understand how taxes really work, file a return, and compare job offers by what they're worth.",
     "skills": [
      "Reading a pay stub",
      "Calculating income tax with brackets",
      "Preparing a tax return",
      "Comparing job offers and asking for more"
     ],
     "project": "job-offers",
     "lessons": [
      {
       "id": "paycheck",
       "title": "Read your paycheck",
       "goal": "Explain every line between what you earn and what arrives in your account.",
       "minutes": 35
      },
      {
       "id": "tax-brackets",
       "title": "How income tax really works",
       "goal": "Calculate a federal income tax with brackets, and stop fearing a raise.",
       "minutes": 40
      },
      {
       "id": "tax-return",
       "title": "File a tax return without fear",
       "goal": "Know what a return does, what you need for it, and how side income is taxed.",
       "minutes": 40
      },
      {
       "id": "job-offers",
       "title": "Compare offers and earn more",
       "goal": "Work out what a job is really worth per hour, and ask for more with good reasons.",
       "minutes": 40
      }
     ]
    },
    {
     "title": "Bank and save",
     "text": "Choose accounts that don't cost you money, let interest work for you, and build a safety net that catches you before a credit card has to.",
     "skills": [
      "Comparing bank accounts",
      "Calculating compound interest",
      "Building an emergency fund",
      "Saving for goals and beating inflation"
     ],
     "project": "saving-goals",
     "lessons": [
      {
       "id": "bank-accounts",
       "title": "Pick the right accounts",
       "goal": "Set up accounts that are safe, cost nothing and pay you interest.",
       "minutes": 30
      },
      {
       "id": "compound-interest",
       "title": "Compound interest: time does the work",
       "goal": "Calculate how money grows on its own, and why starting early beats starting big.",
       "minutes": 35
      },
      {
       "id": "emergency-fund",
       "title": "The emergency fund",
       "goal": "Build a cushion of the right size, in the right order.",
       "minutes": 30
      },
      {
       "id": "saving-goals",
       "title": "Save for several things at once",
       "goal": "Split your savings between goals, automate them, and keep up with inflation.",
       "minutes": 30
      }
     ]
    },
    {
     "title": "Use credit without paying for it",
     "text": "Build a credit score that opens doors, use cards without a cent of interest, compare loans by their full cost, and get out of debt with a plan.",
     "skills": [
      "Building and checking credit",
      "Using credit cards without interest",
      "Comparing loans",
      "Making a debt payoff plan"
     ],
     "project": "debt-plan",
     "lessons": [
      {
       "id": "credit-score",
       "title": "Your credit score",
       "goal": "Know what the score is made of, check your reports for free and raise your number.",
       "minutes": 35
      },
      {
       "id": "credit-cards",
       "title": "Credit cards: free tool or expensive trap",
       "goal": "Use a card without ever paying interest, and see what the minimum payment does.",
       "minutes": 35
      },
      {
       "id": "loans",
       "title": "Loans: what does it cost in total?",
       "goal": "Compare loans by their full cost and spot the ones you should never sign.",
       "minutes": 35
      },
      {
       "id": "debt-plan",
       "title": "Get out of debt with a plan",
       "goal": "Put every debt in order, choose a method and know the month when you'll be free.",
       "minutes": 40
      }
     ]
    },
    {
     "title": "Protect what you have",
     "text": "Insure what could ruin you and skip what couldn't, recognize scams before they cost you, and buy without being played.",
     "skills": [
      "Comparing insurance plans",
      "Choosing the right coverage",
      "Recognizing scams and identity theft",
      "Buying smart"
     ],
     "project": "smart-buying",
     "lessons": [
      {
       "id": "insurance-basics",
       "title": "How insurance works",
       "goal": "Understand premium, deductible and maximum, and compare two health plans with numbers.",
       "minutes": 40
      },
      {
       "id": "insurance-plan",
       "title": "Which insurance do you need?",
       "goal": "Decide for your own life what to insure, with how much, and what to skip.",
       "minutes": 35
      },
      {
       "id": "scams",
       "title": "Scams and identity theft",
       "goal": "Recognize a scam in seconds, protect your identity and react right if it happens.",
       "minutes": 35
      },
      {
       "id": "smart-buying",
       "title": "Buy without being played",
       "goal": "Compare what things really cost, see through sales tricks and know your rights.",
       "minutes": 35
      }
     ]
    },
    {
     "title": "Invest for the long run",
     "text": "What stocks, bonds and funds really are, why low costs win, how to use retirement accounts and free money from your employer, and how to stay calm when prices fall.",
     "skills": [
      "Explaining risk and return",
      "Choosing low-cost index funds",
      "Using a 401(k), an IRA and employer matches",
      "Telling investing from gambling",
      "Writing an investing policy"
     ],
     "project": "investing-plan",
     "lessons": [
      {
       "id": "investing-basics",
       "title": "What investing really is",
       "goal": "Explain stocks, bonds, risk and time in your own words, and know when you're ready to invest.",
       "minutes": 40
      },
      {
       "id": "index-funds",
       "title": "Index funds: own everything, pay little",
       "goal": "Understand what's in an index fund, read its costs, and see what fees do in 40 years.",
       "minutes": 35
      },
      {
       "id": "retirement-accounts",
       "title": "Retirement accounts and free money",
       "goal": "Use a 401(k), an IRA and every match you can get, in the right order.",
       "minutes": 45
      },
      {
       "id": "speculation",
       "title": "Investing or gambling?",
       "goal": "Test every hot tip with numbers, and understand leverage before it empties an account.",
       "minutes": 35
      },
      {
       "id": "investing-plan",
       "title": "Your one-page investing policy",
       "goal": "Decide your mix, automate it, rebalance it, and write rules for bad days before they come.",
       "minutes": 40
      }
     ]
    },
    {
     "title": "Big decisions",
     "text": "A car, a home, an education, a life together: a few decisions move more money than a thousand small ones. Here you calculate them before you sign.",
     "skills": [
      "Calculating the full cost of a car",
      "Comparing renting and buying",
      "Choosing and paying for education",
      "Talking about money and sharing it fairly"
     ],
     "project": "money-together",
     "lessons": [
      {
       "id": "car",
       "title": "What a car really costs",
       "goal": "Calculate the full cost of a car per month, and buy one without losing the negotiation.",
       "minutes": 35
      },
      {
       "id": "home",
       "title": "Rent or buy a home?",
       "goal": "Calculate what a home costs every month, what you need up front, and when buying beats renting.",
       "minutes": 45
      },
      {
       "id": "education",
       "title": "Education that pays off",
       "goal": "Compare schools by their net price, borrow the least you can, and check what the training is worth.",
       "minutes": 40
      },
      {
       "id": "money-together",
       "title": "Money with other people",
       "goal": "Talk about money without a fight, share costs fairly, and give and lend with clear rules.",
       "minutes": 35
      }
     ]
    },
    {
     "title": "Run your money like a professional",
     "text": "Companies have a system, a monthly report, a plan for bad times and good advisers. In this level, you build all four for yourself.",
     "skills": [
      "Automating your finances",
      "Closing the month with key numbers",
      "Stress-testing a plan",
      "Planning the far future and choosing advisers"
     ],
     "project": "future-and-advisors",
     "lessons": [
      {
       "id": "money-system",
       "title": "A system that runs by itself",
       "goal": "Set up accounts and transfers so that the right things happen without willpower.",
       "minutes": 35
      },
      {
       "id": "monthly-close",
       "title": "The monthly close",
       "goal": "Finish every month with a one-page report and five key numbers.",
       "minutes": 35
      },
      {
       "id": "stress-test",
       "title": "Stress-test your plan",
       "goal": "Find out how long your money lasts in a crisis, and prepare the steps before you need them.",
       "minutes": 35
      },
      {
       "id": "future-and-advisors",
       "title": "The far future and good advice",
       "goal": "Estimate what you'll need one day, put your papers in order, and know whom to ask for help.",
       "minutes": 45
      }
     ]
    }
   ]
  },
  {
   "id": "electronics",
   "category": "electronics",
   "title": "Electronics & Hardware Engineering",
   "summary": "From your first LED to a device you designed yourself, completely on your screen. In seven levels you learn to calculate, simulate, program, measure and find faults.",
   "level": "From zero to advanced",
   "levels": true,
   "objectives": [
    "Read circuit diagrams and datasheets, and work out what a circuit needs",
    "Design circuits with sensors, transistors, chips and power supplies",
    "Program microcontrollers in C++ (Arduino) and Python (Raspberry Pi Pico)",
    "Build a circuit in the simulator, test it step by step and find the fault when it doesn't work",
    "Turn your own idea into a safe, tested and documented design"
   ],
   "modules": [
    {
     "title": "Foundations of Electronics",
     "text": "What electricity is, how voltage, current and resistance belong together, and how to read the drawings engineers use. You start from zero.",
     "skills": [
      "Explaining voltage, current, resistance and power",
      "Calculating with Ohm's law",
      "Reading circuit diagrams",
      "Knowing the dangers of electricity"
     ],
     "project": "engineering-loop",
     "lessons": [
      {
       "id": "circuit",
       "title": "Electricity needs a loop",
       "goal": "Explain what moves in a wire, and why a lamp only shines in a closed circuit.",
       "minutes": 35
      },
      {
       "id": "volts-amps-ohms",
       "title": "Volts, amps and ohms",
       "goal": "Use Ohm's law to predict what a circuit will do before you build it.",
       "minutes": 45
      },
      {
       "id": "power-ac-dc",
       "title": "Power, heat, AC and DC",
       "goal": "Work out how hot a part gets, how long a battery lasts, and what comes out of a socket.",
       "minutes": 45
      },
      {
       "id": "read-schematics",
       "title": "Reading circuit diagrams",
       "goal": "Turn the symbols on paper into a circuit in your head.",
       "minutes": 45
      },
      {
       "id": "parts-and-bench",
       "title": "Your parts, your lab, your rules",
       "goal": "Know what each family of parts does, and work with a method that prevents faults.",
       "minutes": 45
      },
      {
       "id": "engineering-loop",
       "title": "Think like an engineer",
       "goal": "Use one method for every project: define, plan, calculate, build, test, improve.",
       "minutes": 60
      }
     ]
    },
    {
     "title": "Electronic Components",
     "text": "Meet the parts one family at a time: what each one does, how to choose it, and what kills it. At the end you read a datasheet and design a light that switches itself on in the dark. All of it happens on your screen.",
     "skills": [
      "Choosing resistors, capacitors, diodes and transistors",
      "Switching bigger loads with a transistor",
      "Reading sensors with a voltage divider",
      "Reading datasheets"
     ],
     "project": "ics-datasheets",
     "lessons": [
      {
       "id": "resistors",
       "title": "Resistors: the part you'll use most",
       "goal": "Read, choose and combine resistors, and divide a voltage with two of them.",
       "minutes": 50
      },
      {
       "id": "diodes-leds",
       "title": "Diodes and LEDs: one-way streets",
       "goal": "Choose the right resistor for any LED, and use diodes to protect a circuit.",
       "minutes": 45
      },
      {
       "id": "capacitors",
       "title": "Capacitors: small and fast energy stores",
       "goal": "Predict how fast a capacitor fills, and know what it does in nearly every circuit.",
       "minutes": 45
      },
      {
       "id": "switches-coils-relays",
       "title": "Switches, coils and relays",
       "goal": "Choose the right switch, and keep coils from destroying your circuit.",
       "minutes": 45
      },
      {
       "id": "transistors",
       "title": "Transistors: switches moved by electricity",
       "goal": "Switch something big with a small signal, and work out the resistor for it.",
       "minutes": 55
      },
      {
       "id": "sensors",
       "title": "Sensors: eyes and ears for a circuit",
       "goal": "Turn light or heat into a voltage, and choose the resistor that makes the sensor useful.",
       "minutes": 50
      },
      {
       "id": "ics-datasheets",
       "title": "Chips and their datasheets",
       "goal": "Find what you need in a datasheet within ten minutes, and stay inside the limits.",
       "minutes": 65
      }
     ]
    },
    {
     "title": "Circuit Design",
     "text": "Now you put parts together on purpose. You learn the rules that every circuit obeys, plan a breadboard, measure like a professional, simulate, and design a reading light from a list of requirements.",
     "skills": [
      "Calculating any circuit with Ohm and Kirchhoff",
      "Planning a breadboard from a diagram",
      "Measuring and finding faults with a multimeter",
      "Simulating like an engineer",
      "Designing for the worst case"
     ],
     "project": "design-a-circuit",
     "lessons": [
      {
       "id": "series-parallel",
       "title": "Series and parallel",
       "goal": "See how parts are connected, and work out what that does to current, voltage and resistance.",
       "minutes": 45
      },
      {
       "id": "kirchhoff",
       "title": "Kirchhoff's two rules",
       "goal": "Find unknown currents and voltages, and notice when a measurement can't be right.",
       "minutes": 50
      },
      {
       "id": "circuit-analysis",
       "title": "Take any circuit apart",
       "goal": "Analyze an unknown circuit step by step, and predict what happens when you connect something to it.",
       "minutes": 55
      },
      {
       "id": "breadboard",
       "title": "From the diagram to the breadboard",
       "goal": "Move any diagram onto a breadboard without guessing, and read a breadboard backward.",
       "minutes": 55
      },
      {
       "id": "multimeter",
       "title": "Measure like a professional",
       "goal": "Measure volts, ohms and amperes without damaging the meter, and use the numbers to find a fault.",
       "minutes": 55
      },
      {
       "id": "simulation",
       "title": "Simulate like an engineer",
       "goal": "Use a simulator the right way, and know what it can't tell you.",
       "minutes": 60
      },
      {
       "id": "design-a-circuit",
       "title": "Design a circuit from requirements",
       "goal": "Go from a wish to a finished design that works even when every part is at the edge of its tolerance.",
       "minutes": 75
      }
     ]
    },
    {
     "title": "Microcontrollers",
     "text": "Your circuits learn to think. You program two boards, a Raspberry Pi Pico in Python and an Arduino Uno in C++. They read buttons, knobs and sensors and switch lights and motors. Everything runs on pretend boards on this page. You don't need a real one.",
     "skills": [
      "Programming a Raspberry Pi Pico in Python",
      "Programming an Arduino in C++",
      "Reading buttons, knobs and sensors",
      "Switching motors and other strong loads",
      "Doing several things at the same time"
     ],
     "project": "no-delay",
     "lessons": [
      {
       "id": "first-microcontroller",
       "title": "A tiny computer that follows orders",
       "goal": "Understand what a microcontroller is, and make its pins do what you want.",
       "minutes": 50
      },
      {
       "id": "arduino-cpp",
       "title": "Arduino and C++",
       "goal": "Write, read and repair small programs in C++, the language most devices are programmed in.",
       "minutes": 60
      },
      {
       "id": "digital-inputs",
       "title": "Buttons: harder than they look",
       "goal": "Read a button reliably, so that one press counts as exactly one press.",
       "minutes": 55
      },
      {
       "id": "analog-pwm",
       "title": "Between on and off",
       "goal": "Read a voltage as a number, and dim a light or slow down a motor with PWM.",
       "minutes": 55
      },
      {
       "id": "read-sensors",
       "title": "From a sensor to a number you can trust",
       "goal": "Turn raw values into degrees, calm the noise, and notice when a sensor is broken.",
       "minutes": 60
      },
      {
       "id": "drive-loads",
       "title": "Weak pins, strong loads",
       "goal": "Control motors, pumps and light strips with a pin that can hardly light an LED.",
       "minutes": 60
      },
      {
       "id": "no-delay",
       "title": "Do several things at once",
       "goal": "Let one program blink, measure and react to a button at the same time.",
       "minutes": 75
      }
     ]
    },
    {
     "title": "Advanced Electronics",
     "text": "This is where simple circuits turn into devices. You design steady power supplies, clean up signals, let chips talk to each other, protect a circuit from people, find out how soldering works, track faults like a professional, and plan a circuit board.",
     "skills": [
      "Designing a power supply",
      "Filtering signals",
      "Connecting chips with UART, I2C and SPI",
      "Protecting circuits",
      "Recognizing good solder joints",
      "Planning a circuit board",
      "Finding faults systematically"
     ],
     "project": "pcb-design",
     "lessons": [
      {
       "id": "power-regulation",
       "title": "A steady voltage from anything",
       "goal": "Choose and calculate a voltage regulator that doesn't overheat.",
       "minutes": 55
      },
      {
       "id": "signals-filters",
       "title": "Signals: finding the useful part",
       "goal": "Separate a signal from its noise, with two parts or with one line of code.",
       "minutes": 60
      },
      {
       "id": "uart",
       "title": "UART: two devices talk",
       "goal": "Connect two devices with two wires, and design messages that can't be misunderstood.",
       "minutes": 55
      },
      {
       "id": "i2c-spi",
       "title": "I2C and SPI: many chips on a few wires",
       "goal": "Read a sensor chip with the help of its datasheet, and put its bytes together into a number.",
       "minutes": 60
      },
      {
       "id": "protection",
       "title": "Circuits that survive people",
       "goal": "Protect a device against swapped wires, short circuits, spikes and static electricity.",
       "minutes": 50
      },
      {
       "id": "soldering",
       "title": "How soldering works: joints that last",
       "goal": "Understand how a good solder joint is made, recognize bad ones in pictures, and plan a board.",
       "minutes": 60
      },
      {
       "id": "hardware-debugging",
       "title": "Find the fault like a professional",
       "goal": "Find any fault with a method, in hardware and in software, without guessing.",
       "minutes": 60
      },
      {
       "id": "pcb-design",
       "title": "Design your own circuit board",
       "goal": "Turn a circuit diagram into a board that a factory can make, and check it like a professional.",
       "minutes": 80
      }
     ]
    },
    {
     "title": "Robotics and Automation",
     "text": "Now things start to move. You drive motors, give machines senses, teach them to correct themselves, and write programs that keep their head when something goes wrong. At the end, a robot drives through a room on your screen.",
     "skills": [
      "Choosing and driving motors",
      "Reading robot sensors",
      "Control loops",
      "State machines",
      "Fail-safe automation",
      "Bringing hardware and software together"
     ],
     "project": "integrate-robot",
     "lessons": [
      {
       "id": "motors-drivers",
       "title": "Motors and the chips that drive them",
       "goal": "Choose a motor for a job, and drive it forward and backward at any speed.",
       "minutes": 60
      },
      {
       "id": "robot-sensors",
       "title": "What a robot knows about the world",
       "goal": "Measure distance and movement, and get a reliable answer out of unreliable measurements.",
       "minutes": 60
      },
      {
       "id": "control-loops",
       "title": "Machines that correct themselves",
       "goal": "Program a control loop that reaches its goal and holds it, even when something disturbs it.",
       "minutes": 70
      },
      {
       "id": "embedded-programming",
       "title": "State machines: programs that keep their head",
       "goal": "Program a machine with clear states, time limits and an emergency stop.",
       "minutes": 65
      },
      {
       "id": "automation",
       "title": "The plant that waters itself",
       "goal": "Build an automatic system that works for weeks without you, and does no harm when something breaks.",
       "minutes": 65
      },
      {
       "id": "integrate-robot",
       "title": "Your first robot",
       "goal": "Bring mechanics, electronics and software together, one block at a time.",
       "minutes": 75
      }
     ]
    },
    {
     "title": "Advanced Engineering",
     "text": "The last step from maker to engineer. You plan whole systems, stretch a battery to years, send data by radio, design boards that stay calm, and find out how a device can fail before its users do.",
     "skills": [
      "System architecture",
      "Embedded systems",
      "Battery-powered design",
      "Wireless and IoT",
      "Board architecture",
      "Product prototyping",
      "Reliability testing"
     ],
     "project": "reliability-testing",
     "lessons": [
      {
       "id": "system-architecture",
       "title": "From an idea to a system",
       "goal": "Turn a vague idea into requirements, blocks and decisions that you can explain.",
       "minutes": 60
      },
      {
       "id": "embedded-systems",
       "title": "Inside very small computers",
       "goal": "Choose the right controller, and handle its memory and its bits with care.",
       "minutes": 65
      },
      {
       "id": "battery-devices",
       "title": "A year on one battery",
       "goal": "Calculate how long a battery lasts, and stretch it from days to years.",
       "minutes": 60
      },
      {
       "id": "wireless",
       "title": "Radio: information without wires",
       "goal": "Choose the right radio for a job, and make sure that no message gets lost.",
       "minutes": 60
      },
      {
       "id": "iot-systems",
       "title": "Devices on the internet",
       "goal": "Connect a device to the internet so that it survives a lost connection and stays closed to strangers.",
       "minutes": 60
      },
      {
       "id": "pcb-architecture",
       "title": "Boards that stay calm",
       "goal": "Plan a board so that power, sensors and radio don't disturb each other.",
       "minutes": 60
      },
      {
       "id": "prototyping",
       "title": "From a prototype to a product",
       "goal": "Take a device from your desk into other people's hands, with a case, a price and a plan.",
       "minutes": 60
      },
      {
       "id": "reliability-testing",
       "title": "Will it still work in five years?",
       "goal": "Find out how your device can fail, before somebody else does.",
       "minutes": 75
      }
     ]
    }
   ]
  },
  {
   "id": "elevator-mechanics",
   "category": "skilled-trades",
   "title": "Elevator Mechanics: Electrical, Mechanical & Industrial Systems",
   "summary": "From fractions to PLCs and safety chains. Nine levels prepare you for the aptitude test, the interview and the first months of an elevator apprenticeship in the United States. It prepares you to apply. It does not make you a certified elevator mechanic.",
   "level": "From zero to apprentice-ready",
   "levels": true,
   "gate": true,
   "objectives": [
    "Solve the math of the trade on paper, without a calculator",
    "Explain and calculate levers, pulleys, gears, hydraulics and motors",
    "Calculate circuits and read electrical drawings",
    "Understand sensors, control boards, ladder logic and PLCs",
    "Explain how traction and hydraulic elevators work, and what keeps people safe",
    "Read blueprints and manuals, and find faults step by step",
    "Pass timed aptitude tests, and apply for an apprenticeship with confidence"
   ],
   "modules": [
    {
     "title": "Mathematics for the trade",
     "text": "All the math of the trade, from adding fractions to angles. Work on paper and without a calculator, because the real aptitude test is written that way too.",
     "skills": [
      "Arithmetic, fractions and percent without a calculator",
      "Solving equations and rearranging formulas",
      "Geometry and trigonometry",
      "Technical calculations with units"
     ],
     "project": "applied-math",
     "lessons": [
      {
       "id": "numbers",
       "title": "Whole numbers, order and minus",
       "goal": "Calculate safely on paper, in the right order, also below zero.",
       "minutes": 35
      },
      {
       "id": "fractions-decimals",
       "title": "Fractions and decimals",
       "goal": "Add, multiply and divide fractions of an inch, and change them into decimals and back.",
       "minutes": 45
      },
      {
       "id": "percent-ratio",
       "title": "Percent, ratios and units",
       "goal": "Calculate with percentages and ratios, and change units without mistakes.",
       "minutes": 40
      },
      {
       "id": "equations",
       "title": "Equations: find the unknown",
       "goal": "Solve equations with one unknown, step by step, and check them.",
       "minutes": 40
      },
      {
       "id": "formulas",
       "title": "Formulas, limits and word problems",
       "goal": "Rearrange a formula for any letter, use inequalities, and turn words into equations.",
       "minutes": 40
      },
      {
       "id": "powers",
       "title": "Powers, roots and very big numbers",
       "goal": "Calculate with exponents and square roots, and write any number in scientific notation.",
       "minutes": 35
      },
      {
       "id": "systems-functions",
       "title": "Two unknowns, curves and graphs",
       "goal": "Solve systems of equations and quadratic equations, and read a graph.",
       "minutes": 45
      },
      {
       "id": "geometry",
       "title": "Geometry: areas, volumes, right angles",
       "goal": "Calculate areas, circles, volumes and the sides of a right triangle.",
       "minutes": 45
      },
      {
       "id": "trigonometry",
       "title": "Trigonometry: sides from angles",
       "goal": "Find unknown lengths and angles with sine, cosine and tangent.",
       "minutes": 40
      },
      {
       "id": "applied-math",
       "title": "Applied math: measuring and estimating",
       "goal": "Read scales, judge accuracy, and solve technical problems with several steps.",
       "minutes": 45
      }
     ]
    },
    {
     "title": "Physics and mechanics",
     "text": "Why things move, and how machines make small forces big. A third of the real aptitude test is about levers, gears, pulleys and hydraulics.",
     "skills": [
      "Force, work, energy and power",
      "Levers, pulleys and hydraulics",
      "Gears, torque, bearings and shafts",
      "Electric motors",
      "Mechanical reasoning with drawings",
      "Hand tools and measuring tools"
     ],
     "project": "gears-torque",
     "lessons": [
      {
       "id": "physics",
       "title": "Force, motion, energy and power",
       "goal": "Explain and calculate the forces and the energy in a moving elevator.",
       "minutes": 45
      },
      {
       "id": "levers-pulleys",
       "title": "Levers, pulleys and hydraulics",
       "goal": "Work out how much force a lever, a pulley system or a hydraulic press saves.",
       "minutes": 50
      },
      {
       "id": "gears-torque",
       "title": "Gears, torque, bearings and shafts",
       "goal": "Follow turning force from the motor to the load, and calculate its speed and torque.",
       "minutes": 50
      },
      {
       "id": "motors",
       "title": "Electric motors",
       "goal": "Explain how a motor turns, and choose between types by speed, torque and control.",
       "minutes": 40
      },
      {
       "id": "mechanical-reasoning",
       "title": "Mechanical reasoning: predict the motion",
       "goal": "Look at a drawing and say what moves, which way, and where the force is biggest.",
       "minutes": 45
      },
      {
       "id": "tools-measuring",
       "title": "Tools and measuring instruments",
       "goal": "Name the common tools, choose the right one, and read calipers, micrometers and torque wrenches.",
       "minutes": 40
      }
     ]
    },
    {
     "title": "Electricity",
     "text": "From the first volt to a control circuit with contactors. A modern elevator mechanic spends more hours with a meter and a schematic than with a wrench.",
     "skills": [
      "Voltage, current, resistance and power",
      "Ohm's law without a calculator",
      "Series, parallel and mixed circuits",
      "Relays, contactors, fuses, transformers and grounding",
      "Reading schematics and ladder diagrams"
     ],
     "project": "electrical-drawings",
     "lessons": [
      {
       "id": "electricity",
       "title": "What electricity is",
       "goal": "Explain voltage, current, resistance and power, and what makes electricity dangerous.",
       "minutes": 40
      },
      {
       "id": "ohms-law",
       "title": "Ohm's law and electrical math",
       "goal": "Calculate voltage, current, resistance and power, and read a multimeter.",
       "minutes": 45
      },
      {
       "id": "series-parallel",
       "title": "Series and parallel circuits",
       "goal": "Calculate both kinds of circuits and predict what happens when a part fails.",
       "minutes": 45
      },
      {
       "id": "combination-circuits",
       "title": "Combination circuits",
       "goal": "Take a mixed circuit apart step by step, and find every voltage and current.",
       "minutes": 45
      },
      {
       "id": "electrical-components",
       "title": "Relays, fuses, transformers and grounding",
       "goal": "Explain what each part in a control cabinet does, and what protects people and cables.",
       "minutes": 50
      },
      {
       "id": "electrical-drawings",
       "title": "Reading electrical drawings",
       "goal": "Read schematics and ladder diagrams, and follow a control circuit on paper.",
       "minutes": 50
      }
     ]
    },
    {
     "title": "Electronics",
     "text": "The nervous system of a machine: parts that shape signals, sensors that notice, boards that decide, and a method to find what's broken.",
     "skills": [
      "Resistors, capacitors, diodes, transistors and chips",
      "Sensors and their signals",
      "Inputs, outputs and logic gates",
      "Finding faults with measurements"
     ],
     "project": "electronic-troubleshooting",
     "lessons": [
      {
       "id": "electronics-basics",
       "title": "The parts of electronics",
       "goal": "Say what a resistor, a capacitor, a diode, a transistor and a chip do in a circuit.",
       "minutes": 45
      },
      {
       "id": "sensors",
       "title": "Sensors: how a machine notices",
       "goal": "Choose the right sensor for a job, and read digital, analog and 4 to 20 mA signals.",
       "minutes": 45
      },
      {
       "id": "control-electronics",
       "title": "Control electronics and logic gates",
       "goal": "Follow a signal from the input through logic to the output, and read truth tables.",
       "minutes": 45
      },
      {
       "id": "electronic-troubleshooting",
       "title": "Troubleshooting with a meter",
       "goal": "Find a broken part by measuring step by step, on simulated and low-voltage circuits.",
       "minutes": 50
      }
     ]
    },
    {
     "title": "Automation and PLCs",
     "text": "How a machine makes decisions. You write real ladder logic, with timers, counters and interlocks, and a small door controller in Python.",
     "skills": [
      "Open and closed control loops",
      "Ladder logic with timers and counters",
      "Interlocks and states",
      "First steps in programming"
     ],
     "project": "control-logic",
     "lessons": [
      {
       "id": "automation",
       "title": "Industrial automation",
       "goal": "Break any automatic machine into inputs, control and outputs, and tell open from closed loops.",
       "minutes": 35
      },
      {
       "id": "plc",
       "title": "PLCs and ladder logic",
       "goal": "Read and write simple ladder programs with latches, timers and counters.",
       "minutes": 55
      },
      {
       "id": "control-logic",
       "title": "Control logic: interlocks and states",
       "goal": "Design logic with interlocks and states, so that a machine can't do two dangerous things at once.",
       "minutes": 50
      },
      {
       "id": "programming",
       "title": "Programming: a door controller in Python",
       "goal": "Read simple code, and program the decisions of an elevator door.",
       "minutes": 50
      }
     ]
    },
    {
     "title": "Elevator systems",
     "text": "Everything you've learned comes together: how traction and hydraulic elevators work, what every part is called, how the control thinks, and why an elevator is one of the safest ways to travel.",
     "skills": [
      "Traction and hydraulic elevators",
      "The parts and their names",
      "Door systems",
      "Elevator control and dispatching",
      "Safety devices and the safety chain",
      "Codes and safe work"
     ],
     "project": "elevator-control",
     "lessons": [
      {
       "id": "elevator-types",
       "title": "History and types of elevators",
       "goal": "Tell the main types apart and say which one fits a building.",
       "minutes": 40
      },
      {
       "id": "hoistway-car",
       "title": "The parts: hoistway, car and machine",
       "goal": "Name the main parts, say what each one does, and calculate with ropes and counterweight.",
       "minutes": 50
      },
      {
       "id": "doors-signals",
       "title": "Doors, signals and communication",
       "goal": "Explain how the doors work together, and what buttons, displays and sensors tell people and the controller.",
       "minutes": 45
      },
      {
       "id": "elevator-control",
       "title": "How the control thinks",
       "goal": "Follow a ride through all its steps, and explain how calls are collected and shared between cars.",
       "minutes": 50
      },
      {
       "id": "elevator-safety",
       "title": "Safety systems",
       "goal": "Explain the layers of safety in an elevator, and what they do in an emergency.",
       "minutes": 45
      },
      {
       "id": "codes-safety",
       "title": "Codes, inspections and safety at work",
       "goal": "Explain which rules apply, who inspects, and how people protect themselves at work.",
       "minutes": 50
      }
     ]
    },
    {
     "title": "Drawings and documents",
     "text": "Read a building before it exists, and a machine before you open it. And write so that the next person understands you.",
     "skills": [
      "Reading blueprints: scale, sections, dimensions",
      "Reading manuals and specifications",
      "Writing clear work records"
     ],
     "project": "blueprints",
     "lessons": [
      {
       "id": "blueprints",
       "title": "Reading blueprints",
       "goal": "Read plans, sections and elevations, use the scale, and find the measurements you need.",
       "minutes": 50
      },
      {
       "id": "documentation",
       "title": "Manuals, procedures and records",
       "goal": "Find an answer in a manual quickly, follow a written procedure, and write a record that others can use.",
       "minutes": 45
      }
     ]
    },
    {
     "title": "Troubleshooting",
     "text": "A method for problems you've never seen before. All cases are simulated, and part of every solution is to know when to stop and call somebody.",
     "skills": [
      "Telling symptoms from causes",
      "Recognizing typical faults",
      "Solving problems with several steps",
      "Knowing when to stop"
     ],
     "project": "technical-problem-solving",
     "lessons": [
      {
       "id": "diagnostic-thinking",
       "title": "Diagnostic thinking",
       "goal": "Find the cause of a problem with a fixed method instead of guessing.",
       "minutes": 45
      },
      {
       "id": "fault-recognition",
       "title": "Recognizing typical faults",
       "goal": "Recognize common fault patterns of motors, sensors, circuits, doors, controls and mechanical parts in simulated examples.",
       "minutes": 50
      },
      {
       "id": "technical-problem-solving",
       "title": "Solving technical problems with several steps",
       "goal": "Combine drawings, measurements and calculations, notice contradictions, and hand over a problem at the right moment.",
       "minutes": 55
      }
     ]
    },
    {
     "title": "Aptitude test and application",
     "text": "The last stretch: tests against the clock, the application, the interview, and an honest answer to the question whether you're ready.",
     "skills": [
      "Test strategy for math and mechanics",
      "Reading and spatial questions",
      "Application and interview",
      "Knowing your own strengths and gaps"
     ],
     "project": "application",
     "lessons": [
      {
       "id": "aptitude-math-mechanical",
       "title": "Test training: math and mechanics",
       "goal": "Work fast and safely under time pressure in the math and mechanical parts.",
       "minutes": 50
      },
      {
       "id": "aptitude-reading-space",
       "title": "Test training: reading, patterns, space",
       "goal": "Answer questions about texts exactly, continue patterns, and turn shapes in your head.",
       "minutes": 45
      },
      {
       "id": "application",
       "title": "The application and the interview",
       "goal": "Know how recruitment works, and prepare a resume and honest interview answers.",
       "minutes": 60
      },
      {
       "id": "readiness",
       "title": "Are you ready?",
       "goal": "Take the final assessment, read your report honestly, and make a plan for the next three months.",
       "minutes": 45
      }
     ]
    }
   ],
   "safety": [
    "**You learn with your head here, not on a machine.** All tasks work on this page, on paper or with pictures. No task needs you to go to an elevator.",
    "In real life, use elevators only as a normal passenger. Never open a panel, a hoistway door or a machine room, never pry or hold a door, and never climb out of a car. People die doing this.",
    "If you're stuck in an elevator: press the alarm button, stay in the car, stay calm and wait for trained people.",
    "This course is not a license and not a training for work on real equipment. That happens in an apprenticeship, next to a qualified mechanic."
   ]
  },
  {
   "id": "high-school-math",
   "category": "high-school",
   "title": "High School Math",
   "summary": "Algebra 1, Geometry, Algebra 2, Precalculus, Statistics and Calculus. Start with the class you need: every class has its own test and certificate. Free help for school and for learning on your own. It gives no school credit.",
   "objectives": [
    "Solve equations, inequalities and systems",
    "Prove and calculate things about triangles, circles and solids",
    "Work with quadratic, exponential and logarithmic functions",
    "Use sine, cosine, vectors and identities",
    "Read data and tell chance from a real effect",
    "Understand limits, derivatives and integrals"
   ],
   "level": "Grades 9 to 12",
   "levels": true,
   "classes": true,
   "modules": [
    {
     "title": "Algebra 1",
     "text": "Letters for numbers you don't know yet. You solve equations, draw lines and meet your first curves. Every later math class uses this one.",
     "skills": [
      "Solving equations and inequalities",
      "Writing and graphing linear functions",
      "Solving systems of equations",
      "Factoring and solving quadratic equations"
     ],
     "project": "a1-quadratics",
     "lessons": [
      {
       "id": "a1-equations",
       "title": "Solving equations",
       "goal": "Find the number that makes an equation true, and prove that it's right.",
       "minutes": 35
      },
      {
       "id": "a1-inequalities",
       "title": "Inequalities and absolute value",
       "goal": "Solve questions with \"at least\" and \"at most\", and show the answer on a number line.",
       "minutes": 35
      },
      {
       "id": "a1-lines",
       "title": "Lines and slope",
       "goal": "Read the slope and starting value of a line, and write its equation.",
       "minutes": 35
      },
      {
       "id": "a1-systems",
       "title": "Systems of equations",
       "goal": "Find the one pair of numbers that makes two equations true.",
       "minutes": 35
      },
      {
       "id": "a1-exponents",
       "title": "Exponents and polynomials",
       "goal": "Use the exponent rules, and add and multiply polynomials.",
       "minutes": 35
      },
      {
       "id": "a1-quadratics",
       "title": "Factoring and quadratic equations",
       "goal": "Factor a trinomial and solve quadratic equations.",
       "minutes": 35
      }
     ]
    },
    {
     "title": "Geometry",
     "text": "Angles, triangles, circles and solids. You learn to calculate them, and also to prove why something must be true.",
     "skills": [
      "Finding angles and proving statements",
      "Using congruence and similarity",
      "Solving right triangles",
      "Calculating circles, areas and volumes"
     ],
     "project": "geo-solids",
     "lessons": [
      {
       "id": "geo-angles",
       "title": "Angles and parallel lines",
       "goal": "Find missing angles without measuring them.",
       "minutes": 35
      },
      {
       "id": "geo-congruence",
       "title": "Congruent triangles and proof",
       "goal": "Show with a proof that two triangles are exactly the same.",
       "minutes": 35
      },
      {
       "id": "geo-similarity",
       "title": "Similar figures and scale",
       "goal": "Calculate lengths you can't reach with a ruler.",
       "minutes": 35
      },
      {
       "id": "geo-right-triangles",
       "title": "Right triangles: Pythagoras and trigonometry",
       "goal": "Find every side and angle of a right triangle.",
       "minutes": 35
      },
      {
       "id": "geo-circles",
       "title": "Circles",
       "goal": "Calculate arcs, sectors and angles in circles, and write a circle's equation.",
       "minutes": 35
      },
      {
       "id": "geo-solids",
       "title": "Area and volume",
       "goal": "Calculate areas and volumes of real objects made of simple shapes.",
       "minutes": 35
      }
     ]
    },
    {
     "title": "Algebra 2",
     "text": "Functions in all their forms: parabolas, polynomials, roots, growth and logarithms. You learn which kind of curve fits which kind of change.",
     "skills": [
      "Moving and combining functions",
      "Using the quadratic formula and complex numbers",
      "Working with polynomials, roots and fractions",
      "Modeling growth with exponentials and logarithms"
     ],
     "project": "a2-sequences",
     "lessons": [
      {
       "id": "a2-functions",
       "title": "Functions and how to move them",
       "goal": "Read function notation, and shift, flip and stretch a graph.",
       "minutes": 35
      },
      {
       "id": "a2-quadratic-formula",
       "title": "The quadratic formula and complex numbers",
       "goal": "Solve every quadratic equation, even those without real solutions.",
       "minutes": 35
      },
      {
       "id": "a2-polynomials",
       "title": "Polynomials",
       "goal": "Divide polynomials, find their zeros and sketch the graph.",
       "minutes": 35
      },
      {
       "id": "a2-rational-radical",
       "title": "Fractions with x, and roots",
       "goal": "Simplify rational expressions and solve equations with roots.",
       "minutes": 35
      },
      {
       "id": "a2-exponential-log",
       "title": "Exponential functions and logarithms",
       "goal": "Describe growth and decay, and use logarithms to find the time.",
       "minutes": 35
      },
      {
       "id": "a2-sequences",
       "title": "Sequences and series",
       "goal": "Find any term of a pattern, and add up long lists without adding.",
       "minutes": 35
      }
     ]
    },
    {
     "title": "Precalculus and Trigonometry",
     "text": "Trigonometry beyond the triangle: waves, identities, vectors and curves. It's the bridge to calculus, physics and engineering.",
     "skills": [
      "Using the unit circle and radians",
      "Describing waves with sine and cosine",
      "Solving any triangle",
      "Calculating with vectors, polar coordinates and conic sections"
     ],
     "project": "pc-conics",
     "lessons": [
      {
       "id": "pc-unit-circle",
       "title": "Radians and the unit circle",
       "goal": "Find sine and cosine of any angle, also beyond 90°.",
       "minutes": 35
      },
      {
       "id": "pc-waves",
       "title": "Waves: graphs of sine and cosine",
       "goal": "Read and write the equation of a wave.",
       "minutes": 35
      },
      {
       "id": "pc-identities",
       "title": "Identities and trig equations",
       "goal": "Rewrite trig expressions and find all solutions of a trig equation.",
       "minutes": 35
      },
      {
       "id": "pc-triangles-vectors",
       "title": "Any triangle, and vectors",
       "goal": "Solve triangles without a right angle, and add forces and speeds.",
       "minutes": 35
      },
      {
       "id": "pc-conics",
       "title": "Conic sections and polar coordinates",
       "goal": "Recognize circles, ellipses, parabolas and hyperbolas, and describe points by distance and angle.",
       "minutes": 35
      }
     ]
    },
    {
     "title": "Statistics and Probability",
     "text": "Read data, measure chance and find out what a study really shows. It may be the math you'll use most often as an adult.",
     "skills": [
      "Describing data with the right numbers",
      "Calculating probabilities",
      "Planning fair samples and experiments",
      "Judging results with intervals, tests and regression"
     ],
     "project": "st-regression",
     "lessons": [
      {
       "id": "st-describe",
       "title": "Describing data",
       "goal": "Sum up a list of numbers with a center, a spread and a picture.",
       "minutes": 35
      },
      {
       "id": "st-normal",
       "title": "The normal distribution",
       "goal": "Use z-scores to say how unusual a value is.",
       "minutes": 35
      },
      {
       "id": "st-probability",
       "title": "Probability",
       "goal": "Calculate chances with \"and\", \"or\" and \"if\".",
       "minutes": 35
      },
      {
       "id": "st-sampling",
       "title": "Samples, surveys and experiments",
       "goal": "Tell a trustworthy study from a weak one.",
       "minutes": 35
      },
      {
       "id": "st-inference",
       "title": "How sure can we be?",
       "goal": "Calculate a margin of error and understand what a p-value says.",
       "minutes": 35
      },
      {
       "id": "st-regression",
       "title": "Scatter plots and regression",
       "goal": "Describe a relationship with a line, and know when not to trust it.",
       "minutes": 35
      }
     ]
    },
    {
     "title": "Calculus",
     "text": "The math of change. Derivatives tell you how fast something changes right now, integrals add up what has changed. It covers the core of a first calculus class.",
     "skills": [
      "Finding limits",
      "Calculating derivatives with all basic rules",
      "Solving optimization and motion problems",
      "Calculating integrals, areas and volumes"
     ],
     "project": "ca-applications",
     "lessons": [
      {
       "id": "ca-limits",
       "title": "Limits and continuity",
       "goal": "Find out which value a function heads for, even where it isn't defined.",
       "minutes": 35
      },
      {
       "id": "ca-derivative",
       "title": "What a derivative is",
       "goal": "Find the slope of a curve at one point.",
       "minutes": 35
      },
      {
       "id": "ca-rules",
       "title": "Derivative rules",
       "goal": "Find derivatives fast with the power, product, quotient and chain rules.",
       "minutes": 35
      },
      {
       "id": "ca-using-derivatives",
       "title": "Using derivatives",
       "goal": "Find the largest, smallest and best values.",
       "minutes": 35
      },
      {
       "id": "ca-integrals",
       "title": "Integrals",
       "goal": "Undo derivatives and calculate the area under a curve.",
       "minutes": 35
      },
      {
       "id": "ca-applications",
       "title": "Areas, volumes and growth",
       "goal": "Use integrals for areas between curves, solids and differential equations.",
       "minutes": 35
      }
     ]
    }
   ]
  },
  {
   "id": "high-school-science",
   "category": "high-school",
   "title": "High School Science",
   "summary": "Biology, Chemistry, Physics, and Earth and Environmental Science, with calculations, safe experiments at home and a test for every class. Free help for school and for learning on your own. It gives no school credit.",
   "objectives": [
    "Explain how cells, genes and ecosystems work",
    "Read the periodic table and balance reactions",
    "Calculate motion, forces, energy and circuits",
    "Explain the Earth, its climate and the stars",
    "Plan a fair experiment and judge its result"
   ],
   "level": "Grades 9 to 12",
   "levels": true,
   "classes": true,
   "modules": [
    {
     "title": "Biology",
     "text": "Life from the cell to the ecosystem: how cells work, how traits are passed on, how populations change, and how your body stays in balance.",
     "skills": [
      "Explaining what the parts of a cell do",
      "Predicting traits with Punnett squares",
      "Reading evidence for evolution",
      "Following energy and matter through an ecosystem"
     ],
     "project": "bio-ecology",
     "lessons": [
      {
       "id": "bio-science",
       "title": "Thinking like a scientist, and the molecules of life",
       "goal": "Plan a fair experiment and name the four big molecules of life.",
       "minutes": 35
      },
      {
       "id": "bio-cells",
       "title": "Cells and transport",
       "goal": "Explain what the parts of a cell do and how things get in and out.",
       "minutes": 35
      },
      {
       "id": "bio-energy",
       "title": "Energy: photosynthesis and respiration",
       "goal": "Follow energy from sunlight to your muscles.",
       "minutes": 35
      },
      {
       "id": "bio-dna",
       "title": "DNA, proteins and cell division",
       "goal": "Explain how a code of four letters builds a body.",
       "minutes": 35
      },
      {
       "id": "bio-genetics",
       "title": "Heredity",
       "goal": "Predict traits with a Punnett square.",
       "minutes": 35
      },
      {
       "id": "bio-evolution",
       "title": "Evolution and natural selection",
       "goal": "Explain how populations change and what the evidence is.",
       "minutes": 35
      },
      {
       "id": "bio-ecology",
       "title": "Your body and ecosystems",
       "goal": "Explain balance in a body and in nature, and follow energy through a food web.",
       "minutes": 35
      }
     ]
    },
    {
     "title": "Chemistry",
     "text": "What everything is made of and how it changes: atoms, bonds, reactions, amounts, gases, energy and acids.",
     "skills": [
      "Reading the periodic table",
      "Balancing equations and calculating with moles",
      "Using the gas laws",
      "Explaining acids, energy and reaction speed"
     ],
     "project": "chem-acids",
     "lessons": [
      {
       "id": "chem-atoms",
       "title": "Atoms and the periodic table",
       "goal": "Read an element's box and predict how it behaves.",
       "minutes": 35
      },
      {
       "id": "chem-bonds",
       "title": "Bonds, names and shapes",
       "goal": "Tell ionic from covalent bonds and write formulas.",
       "minutes": 35
      },
      {
       "id": "chem-reactions",
       "title": "Chemical reactions",
       "goal": "Balance equations and recognize the types of reactions.",
       "minutes": 35
      },
      {
       "id": "chem-moles",
       "title": "Moles and stoichiometry",
       "goal": "Calculate how much you need and how much you get.",
       "minutes": 35
      },
      {
       "id": "chem-gases",
       "title": "Gases, liquids and solutions",
       "goal": "Predict how a gas reacts to pressure and temperature.",
       "minutes": 35
      },
      {
       "id": "chem-energy",
       "title": "Energy, speed and equilibrium",
       "goal": "Explain why reactions give off heat, how fast they go and where they stop.",
       "minutes": 35
      },
      {
       "id": "chem-acids",
       "title": "Acids, bases and chemistry in your life",
       "goal": "Calculate with pH and use chemistry safely.",
       "minutes": 35
      }
     ]
    },
    {
     "title": "Physics",
     "text": "The rules behind motion, forces, energy, electricity, waves and light. You need Algebra 1 and a little trigonometry.",
     "skills": [
      "Calculating motion and forces",
      "Using the conservation of energy and momentum",
      "Working out circuits with Ohm's law",
      "Explaining waves, light and the atom"
     ],
     "project": "phys-light-modern",
     "lessons": [
      {
       "id": "phys-motion",
       "title": "Motion",
       "goal": "Describe and predict motion with velocity and acceleration.",
       "minutes": 35
      },
      {
       "id": "phys-forces",
       "title": "Forces and Newton's laws",
       "goal": "Find all forces on an object and calculate what it does.",
       "minutes": 35
      },
      {
       "id": "phys-energy",
       "title": "Energy and momentum",
       "goal": "Solve problems with what stays the same.",
       "minutes": 35
      },
      {
       "id": "phys-electricity",
       "title": "Electricity and magnetism",
       "goal": "Calculate voltage, current and power in circuits.",
       "minutes": 35
      },
      {
       "id": "phys-waves",
       "title": "Waves, sound and heat",
       "goal": "Calculate with waves and explain what you hear and feel.",
       "minutes": 35
      },
      {
       "id": "phys-light-modern",
       "title": "Light and modern physics",
       "goal": "Explain mirrors, lenses and colors, and what changed around 1900.",
       "minutes": 35
      }
     ]
    },
    {
     "title": "Earth and Environmental Science",
     "text": "Rocks, earthquakes, weather, climate, oceans, resources and space, and how people change the planet.",
     "skills": [
      "Explaining earthquakes, volcanoes and rocks with plate tectonics",
      "Reading weather and climate data",
      "Explaining the seasons, the Moon and the stars",
      "Judging how we use resources"
     ],
     "project": "earth-environment",
     "lessons": [
      {
       "id": "earth-rocks",
       "title": "Inside the Earth: rocks and plates",
       "goal": "Explain earthquakes, volcanoes and mountains with moving plates.",
       "minutes": 35
      },
      {
       "id": "earth-weather",
       "title": "Air, water and weather",
       "goal": "Explain what makes the weather and read a weather map.",
       "minutes": 35
      },
      {
       "id": "earth-climate",
       "title": "Climate and how it changes",
       "goal": "Explain the greenhouse effect and read climate data.",
       "minutes": 35
      },
      {
       "id": "earth-space",
       "title": "The Earth in space",
       "goal": "Explain the seasons, the Moon, the planets and the life of a star.",
       "minutes": 35
      },
      {
       "id": "earth-environment",
       "title": "Resources and the environment",
       "goal": "Weigh up how we use energy, water, soil and nature.",
       "minutes": 35
      }
     ]
    }
   ]
  },
  {
   "id": "high-school-english",
   "category": "high-school",
   "title": "High School English",
   "summary": "Grammar, essays, literature, research and rhetoric for grades 9 to 12. You write in every lesson and check your text against a list. Free help for school and for learning on your own. It gives no school credit.",
   "objectives": [
    "Write correct and clear sentences",
    "Plan and write essays that prove a point",
    "Read stories, poems and plays closely",
    "Find, judge and cite sources",
    "Recognize how a text tries to convince you"
   ],
   "level": "Grades 9 to 12",
   "levels": true,
   "classes": true,
   "modules": [
    {
     "title": "English 9: Sentences, stories and first essays",
     "text": "The base for everything else: correct sentences, strong paragraphs, reading stories closely, and speaking in front of people.",
     "skills": [
      "Writing complete, correct sentences",
      "Building a paragraph with a point and proof",
      "Explaining how a story works",
      "Giving a short speech"
     ],
     "project": "e9-speaking",
     "lessons": [
      {
       "id": "e9-sentences",
       "title": "Complete sentences and punctuation",
       "goal": "Find and repair fragments, run-ons and comma mistakes.",
       "minutes": 35
      },
      {
       "id": "e9-paragraphs",
       "title": "Paragraphs that prove a point",
       "goal": "Write a paragraph with a claim, proof and an explanation.",
       "minutes": 35
      },
      {
       "id": "e9-stories",
       "title": "How stories work",
       "goal": "Explain plot, character, setting and theme with proof from the text.",
       "minutes": 35
      },
      {
       "id": "e9-speaking",
       "title": "Reading a play and speaking up",
       "goal": "Understand Shakespeare's language and give a short speech.",
       "minutes": 35
      }
     ]
    },
    {
     "title": "English 10: World literature and the essay",
     "text": "Write a full essay with a thesis, read poems and texts from many countries, and argue fairly.",
     "skills": [
      "Writing a thesis and a five-part essay",
      "Explaining a poem's images and sound",
      "Comparing two texts",
      "Arguing fairly and spotting false logic"
     ],
     "project": "e10-argument",
     "lessons": [
      {
       "id": "e10-thesis",
       "title": "The thesis and the essay",
       "goal": "Plan and write an essay that proves one idea.",
       "minutes": 35
      },
      {
       "id": "e10-poetry",
       "title": "Reading poetry",
       "goal": "Explain what a poem says and how its form helps.",
       "minutes": 35
      },
      {
       "id": "e10-world",
       "title": "World literature and comparing texts",
       "goal": "Compare two texts from different times or places.",
       "minutes": 35
      },
      {
       "id": "e10-argument",
       "title": "Fair arguments and false logic",
       "goal": "Build an honest argument and recognize tricks.",
       "minutes": 35
      }
     ]
    },
    {
     "title": "English 11: American literature and rhetoric",
     "text": "Read the voices that shaped America, explain how a speech convinces, and do honest research with sources.",
     "skills": [
      "Placing American writers in their time",
      "Analyzing how a text convinces",
      "Finding, checking and citing sources",
      "Combining several sources in one essay"
     ],
     "project": "e11-synthesis",
     "lessons": [
      {
       "id": "e11-american",
       "title": "Voices of America",
       "goal": "Connect American writers with their time.",
       "minutes": 35
      },
      {
       "id": "e11-rhetoric",
       "title": "Rhetoric: how a text convinces",
       "goal": "Write a rhetorical analysis of a speech.",
       "minutes": 35
      },
      {
       "id": "e11-research",
       "title": "Research and honest sources",
       "goal": "Find good sources, use them fairly and cite them.",
       "minutes": 35
      },
      {
       "id": "e11-synthesis",
       "title": "Bringing sources together",
       "goal": "Write an essay in which several sources talk to each other.",
       "minutes": 35
      }
     ]
    },
    {
     "title": "English 12: British literature and writing for life",
     "text": "From Beowulf to Orwell, plus the texts you need after school: application essays, emails, résumés and a critical eye for media.",
     "skills": [
      "Reading older and longer literature",
      "Writing a personal essay",
      "Writing clear emails and a résumé",
      "Judging news, media and AI texts"
     ],
     "project": "e12-media",
     "lessons": [
      {
       "id": "e12-british",
       "title": "British literature",
       "goal": "Follow the big steps of British literature and read a classic with a question.",
       "minutes": 35
      },
      {
       "id": "e12-personal",
       "title": "The personal essay",
       "goal": "Write an application essay that sounds like you.",
       "minutes": 35
      },
      {
       "id": "e12-work",
       "title": "Writing for work",
       "goal": "Write an email, a résumé and a cover letter that get an answer.",
       "minutes": 35
      },
      {
       "id": "e12-media",
       "title": "Media, truth and your own voice",
       "goal": "Judge news, images and AI texts, and publish responsibly.",
       "minutes": 35
      }
     ]
    }
   ]
  },
  {
   "id": "high-school-social-studies",
   "category": "high-school",
   "title": "High School Social Studies",
   "summary": "World History, US History, Government, Economics and Geography. You learn what happened, why it happened, and how the country works today. Free help for school and for learning on your own. It gives no school credit.",
   "objectives": [
    "Put the big events of world and US history in order and explain their causes",
    "Explain the Constitution, the branches and your rights",
    "Use supply, demand and key numbers of the economy",
    "Read maps and population data",
    "Compare sources and build an argument from evidence"
   ],
   "level": "Grades 9 to 12",
   "levels": true,
   "classes": true,
   "modules": [
    {
     "title": "World History",
     "text": "From the first cities to today: how people lived, believed, traded, fought and changed the world.",
     "skills": [
      "Putting big events in order",
      "Explaining causes and effects",
      "Working with historical sources",
      "Comparing cultures fairly"
     ],
     "project": "wh-cold-war",
     "lessons": [
      {
       "id": "wh-ancient",
       "title": "How historians think, and the first civilizations",
       "goal": "Check a source and explain why the first cities grew.",
       "minutes": 35
      },
      {
       "id": "wh-classical",
       "title": "Greece, Rome, India and China",
       "goal": "Explain what the classical empires left behind, and why they fell.",
       "minutes": 35
      },
      {
       "id": "wh-middle-ages",
       "title": "The world from 500 to 1500",
       "goal": "Describe the great centers of the Middle Ages in Europe, Asia, Africa and the Americas.",
       "minutes": 35
      },
      {
       "id": "wh-early-modern",
       "title": "Renaissance, Reformation and a connected world",
       "goal": "Explain how the continents were joined, and at what price.",
       "minutes": 35
      },
      {
       "id": "wh-revolutions",
       "title": "Revolutions, industry and empires",
       "goal": "Explain how ideas and machines changed power between 1750 and 1914.",
       "minutes": 35
      },
      {
       "id": "wh-world-wars",
       "title": "The World Wars and the Holocaust",
       "goal": "Explain the causes and results of both wars, and how a genocide could happen.",
       "minutes": 35
      },
      {
       "id": "wh-cold-war",
       "title": "Cold War to today",
       "goal": "Explain how the world after 1945 became the one you live in.",
       "minutes": 35
      }
     ]
    },
    {
     "title": "US History",
     "text": "From the first peoples to the present: how the United States came to be, what it promised, and how people fought to make it keep that promise.",
     "skills": [
      "Ordering the main periods of US history",
      "Explaining causes, for example of the Civil War",
      "Reading original documents",
      "Arguing with evidence"
     ],
     "project": "ush-modern",
     "lessons": [
      {
       "id": "ush-colonies",
       "title": "First peoples, colonies and revolution",
       "goal": "Explain why 13 colonies broke away from Britain.",
       "minutes": 35
      },
      {
       "id": "ush-republic",
       "title": "A new nation grows, and who pays for it",
       "goal": "Explain the early republic, westward expansion and slavery before 1860.",
       "minutes": 35
      },
      {
       "id": "ush-civil-war",
       "title": "Civil War and Reconstruction",
       "goal": "Explain why the war came, what it changed and what it left undone.",
       "minutes": 35
      },
      {
       "id": "ush-industry",
       "title": "Industry, immigration and reform",
       "goal": "Explain how the US became an industrial power between 1870 and 1920.",
       "minutes": 35
      },
      {
       "id": "ush-depression-war",
       "title": "Boom, Depression and World War II",
       "goal": "Explain the crash of 1929, the New Deal and America's role in the war.",
       "minutes": 35
      },
      {
       "id": "ush-civil-rights",
       "title": "Cold War and civil rights",
       "goal": "Explain how the civil rights movement won, and what else shook the country.",
       "minutes": 35
      },
      {
       "id": "ush-modern",
       "title": "From 1980 to today",
       "goal": "Explain the last decades fairly, although people disagree about them.",
       "minutes": 35
      }
     ]
    },
    {
     "title": "US Government and Civics",
     "text": "How the Constitution works, what your rights are, how a law is made and how you can take part.",
     "skills": [
      "Explaining checks and balances",
      "Knowing your rights and their limits",
      "Following a bill until it's a law",
      "Taking part in your community"
     ],
     "project": "gov-participate",
     "lessons": [
      {
       "id": "gov-constitution",
       "title": "The Constitution",
       "goal": "Explain why power in the US is divided, and how.",
       "minutes": 35
      },
      {
       "id": "gov-rights",
       "title": "Your rights and their limits",
       "goal": "Apply the Bill of Rights to real cases.",
       "minutes": 35
      },
      {
       "id": "gov-laws",
       "title": "How laws, elections and parties work",
       "goal": "Follow a bill to the end and explain how a president is elected.",
       "minutes": 35
      },
      {
       "id": "gov-participate",
       "title": "Taking part",
       "goal": "Know how you can influence things before you can vote, and how to disagree well.",
       "minutes": 35
      }
     ]
    },
    {
     "title": "Economics",
     "text": "Why things cost what they cost, how companies decide, what inflation and unemployment mean, and why countries trade.",
     "skills": [
      "Thinking in opportunity costs",
      "Using supply and demand",
      "Reading GDP, inflation and unemployment",
      "Explaining what banks, taxes and trade do"
     ],
     "project": "econ-world",
     "lessons": [
      {
       "id": "econ-choices",
       "title": "Scarcity and choices",
       "goal": "Compare choices by what you give up.",
       "minutes": 35
      },
      {
       "id": "econ-markets",
       "title": "Supply, demand and prices",
       "goal": "Predict how prices react to events.",
       "minutes": 35
      },
      {
       "id": "econ-macro",
       "title": "The whole economy: growth, jobs and inflation",
       "goal": "Read the three most important numbers in the news.",
       "minutes": 35
      },
      {
       "id": "econ-world",
       "title": "Trade, money and the world",
       "goal": "Explain why countries trade and why some are poor.",
       "minutes": 35
      }
     ]
    },
    {
     "title": "World Geography",
     "text": "Read maps, understand where and how people live, and why cities, borders and cultures are where they are.",
     "skills": [
      "Reading maps, scales and coordinates",
      "Working with population data",
      "Explaining migration, cities and borders"
     ],
     "project": "geog-cities",
     "lessons": [
      {
       "id": "geog-maps",
       "title": "Maps and places",
       "goal": "Use coordinates, scales and maps, and see how maps can mislead.",
       "minutes": 35
      },
      {
       "id": "geog-people",
       "title": "Population, migration and culture",
       "goal": "Read population data and explain why people move.",
       "minutes": 35
      },
      {
       "id": "geog-cities",
       "title": "Cities, borders and resources",
       "goal": "Explain why places grow, and what people quarrel about.",
       "minutes": 35
      }
     ]
    }
   ]
  }
 ],
 "tests": {
  "high-school-math": [
   {
    "id": "algebra-1",
    "level": 1,
    "title": "Algebra 1: class test",
    "minutes": 40,
    "pass": 70,
    "calculator": true,
    "sections": [
     {
      "subject": "a1-equations",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "a1-inequalities",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "a1-lines",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "a1-systems",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "a1-exponents",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "a1-quadratics",
      "count": 4,
      "levels": [
       1
      ]
     }
    ],
    "text": "Four questions about every lesson, mixed anew every time. You can take it whenever you like, also before you start, to see what you already know."
   },
   {
    "id": "geometry",
    "level": 2,
    "title": "Geometry: class test",
    "minutes": 40,
    "pass": 70,
    "calculator": true,
    "sections": [
     {
      "subject": "geo-angles",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "geo-congruence",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "geo-similarity",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "geo-right-triangles",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "geo-circles",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "geo-solids",
      "count": 4,
      "levels": [
       1
      ]
     }
    ],
    "text": "Four questions about every lesson, mixed anew every time. You can take it whenever you like, also before you start, to see what you already know."
   },
   {
    "id": "algebra-2",
    "level": 3,
    "title": "Algebra 2: class test",
    "minutes": 40,
    "pass": 70,
    "calculator": true,
    "sections": [
     {
      "subject": "a2-functions",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "a2-quadratic-formula",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "a2-polynomials",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "a2-rational-radical",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "a2-exponential-log",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "a2-sequences",
      "count": 4,
      "levels": [
       1
      ]
     }
    ],
    "text": "Four questions about every lesson, mixed anew every time. You can take it whenever you like, also before you start, to see what you already know."
   },
   {
    "id": "precalculus",
    "level": 4,
    "title": "Precalculus and Trigonometry: class test",
    "minutes": 30,
    "pass": 70,
    "calculator": true,
    "sections": [
     {
      "subject": "pc-unit-circle",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "pc-waves",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "pc-identities",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "pc-triangles-vectors",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "pc-conics",
      "count": 4,
      "levels": [
       1
      ]
     }
    ],
    "text": "Four questions about every lesson, mixed anew every time. You can take it whenever you like, also before you start, to see what you already know."
   },
   {
    "id": "statistics",
    "level": 5,
    "title": "Statistics and Probability: class test",
    "minutes": 40,
    "pass": 70,
    "calculator": true,
    "sections": [
     {
      "subject": "st-describe",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "st-normal",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "st-probability",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "st-sampling",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "st-inference",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "st-regression",
      "count": 4,
      "levels": [
       1
      ]
     }
    ],
    "text": "Four questions about every lesson, mixed anew every time. You can take it whenever you like, also before you start, to see what you already know."
   },
   {
    "id": "calculus",
    "level": 6,
    "title": "Calculus: class test",
    "minutes": 40,
    "pass": 70,
    "calculator": true,
    "sections": [
     {
      "subject": "ca-limits",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "ca-derivative",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "ca-rules",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "ca-using-derivatives",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "ca-integrals",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "ca-applications",
      "count": 4,
      "levels": [
       1
      ]
     }
    ],
    "text": "Four questions about every lesson, mixed anew every time. You can take it whenever you like, also before you start, to see what you already know."
   }
  ],
  "high-school-science": [
   {
    "id": "biology",
    "level": 1,
    "title": "Biology: class test",
    "minutes": 45,
    "pass": 70,
    "calculator": true,
    "sections": [
     {
      "subject": "bio-science",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "bio-cells",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "bio-energy",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "bio-dna",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "bio-genetics",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "bio-evolution",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "bio-ecology",
      "count": 4,
      "levels": [
       1
      ]
     }
    ],
    "text": "Four questions about every lesson, mixed anew every time. You can take it whenever you like, also before you start, to see what you already know."
   },
   {
    "id": "chemistry",
    "level": 2,
    "title": "Chemistry: class test",
    "minutes": 45,
    "pass": 70,
    "calculator": true,
    "sections": [
     {
      "subject": "chem-atoms",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "chem-bonds",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "chem-reactions",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "chem-moles",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "chem-gases",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "chem-energy",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "chem-acids",
      "count": 4,
      "levels": [
       1
      ]
     }
    ],
    "text": "Four questions about every lesson, mixed anew every time. You can take it whenever you like, also before you start, to see what you already know."
   },
   {
    "id": "physics",
    "level": 3,
    "title": "Physics: class test",
    "minutes": 40,
    "pass": 70,
    "calculator": true,
    "sections": [
     {
      "subject": "phys-motion",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "phys-forces",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "phys-energy",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "phys-electricity",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "phys-waves",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "phys-light-modern",
      "count": 4,
      "levels": [
       1
      ]
     }
    ],
    "text": "Four questions about every lesson, mixed anew every time. You can take it whenever you like, also before you start, to see what you already know."
   },
   {
    "id": "earth-science",
    "level": 4,
    "title": "Earth and Environmental Science: class test",
    "minutes": 30,
    "pass": 70,
    "calculator": true,
    "sections": [
     {
      "subject": "earth-rocks",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "earth-weather",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "earth-climate",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "earth-space",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "earth-environment",
      "count": 4,
      "levels": [
       1
      ]
     }
    ],
    "text": "Four questions about every lesson, mixed anew every time. You can take it whenever you like, also before you start, to see what you already know."
   }
  ],
  "high-school-english": [
   {
    "id": "english-9",
    "level": 1,
    "title": "English 9: Sentences, stories and first essays: class test",
    "minutes": 25,
    "pass": 70,
    "calculator": true,
    "sections": [
     {
      "subject": "e9-sentences",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "e9-paragraphs",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "e9-stories",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "e9-speaking",
      "count": 4,
      "levels": [
       1
      ]
     }
    ],
    "text": "Four questions about every lesson, mixed anew every time. You can take it whenever you like, also before you start, to see what you already know."
   },
   {
    "id": "english-10",
    "level": 2,
    "title": "English 10: World literature and the essay: class test",
    "minutes": 25,
    "pass": 70,
    "calculator": true,
    "sections": [
     {
      "subject": "e10-thesis",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "e10-poetry",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "e10-world",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "e10-argument",
      "count": 4,
      "levels": [
       1
      ]
     }
    ],
    "text": "Four questions about every lesson, mixed anew every time. You can take it whenever you like, also before you start, to see what you already know."
   },
   {
    "id": "english-11",
    "level": 3,
    "title": "English 11: American literature and rhetoric: class test",
    "minutes": 25,
    "pass": 70,
    "calculator": true,
    "sections": [
     {
      "subject": "e11-american",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "e11-rhetoric",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "e11-research",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "e11-synthesis",
      "count": 4,
      "levels": [
       1
      ]
     }
    ],
    "text": "Four questions about every lesson, mixed anew every time. You can take it whenever you like, also before you start, to see what you already know."
   },
   {
    "id": "english-12",
    "level": 4,
    "title": "English 12: British literature and writing for life: class test",
    "minutes": 25,
    "pass": 70,
    "calculator": true,
    "sections": [
     {
      "subject": "e12-british",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "e12-personal",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "e12-work",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "e12-media",
      "count": 4,
      "levels": [
       1
      ]
     }
    ],
    "text": "Four questions about every lesson, mixed anew every time. You can take it whenever you like, also before you start, to see what you already know."
   }
  ],
  "high-school-social-studies": [
   {
    "id": "world-history",
    "level": 1,
    "title": "World History: class test",
    "minutes": 45,
    "pass": 70,
    "calculator": true,
    "sections": [
     {
      "subject": "wh-ancient",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "wh-classical",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "wh-middle-ages",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "wh-early-modern",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "wh-revolutions",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "wh-world-wars",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "wh-cold-war",
      "count": 4,
      "levels": [
       1
      ]
     }
    ],
    "text": "Four questions about every lesson, mixed anew every time. You can take it whenever you like, also before you start, to see what you already know."
   },
   {
    "id": "us-history",
    "level": 2,
    "title": "US History: class test",
    "minutes": 45,
    "pass": 70,
    "calculator": true,
    "sections": [
     {
      "subject": "ush-colonies",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "ush-republic",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "ush-civil-war",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "ush-industry",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "ush-depression-war",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "ush-civil-rights",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "ush-modern",
      "count": 4,
      "levels": [
       1
      ]
     }
    ],
    "text": "Four questions about every lesson, mixed anew every time. You can take it whenever you like, also before you start, to see what you already know."
   },
   {
    "id": "government",
    "level": 3,
    "title": "US Government and Civics: class test",
    "minutes": 25,
    "pass": 70,
    "calculator": true,
    "sections": [
     {
      "subject": "gov-constitution",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "gov-rights",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "gov-laws",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "gov-participate",
      "count": 4,
      "levels": [
       1
      ]
     }
    ],
    "text": "Four questions about every lesson, mixed anew every time. You can take it whenever you like, also before you start, to see what you already know."
   },
   {
    "id": "economics",
    "level": 4,
    "title": "Economics: class test",
    "minutes": 25,
    "pass": 70,
    "calculator": true,
    "sections": [
     {
      "subject": "econ-choices",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "econ-markets",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "econ-macro",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "econ-world",
      "count": 4,
      "levels": [
       1
      ]
     }
    ],
    "text": "Four questions about every lesson, mixed anew every time. You can take it whenever you like, also before you start, to see what you already know."
   },
   {
    "id": "geography",
    "level": 5,
    "title": "World Geography: class test",
    "minutes": 20,
    "pass": 70,
    "calculator": true,
    "sections": [
     {
      "subject": "geog-maps",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "geog-people",
      "count": 4,
      "levels": [
       1
      ]
     },
     {
      "subject": "geog-cities",
      "count": 4,
      "levels": [
       1
      ]
     }
    ],
    "text": "Four questions about every lesson, mixed anew every time. You can take it whenever you like, also before you start, to see what you already know."
   }
  ]
 }
});
