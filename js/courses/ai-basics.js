// ai-basics.js = a course about using AI chat tools well.
// What every part of a lesson means is explained in README.md, under "Add a course".
// Lines that start with > are shown as a quote. ```prompt makes a box with a Copy button.
(() => {
  const { code } = MB; // for neatly indented code, see js/core/catalog.js

  MB.addCourse({
    id: "ai-basics",
    category: "artificial-intelligence",
    title: "Mastering AI & Prompt Engineering",
    summary: "From your first question to your own AI-assisted projects: how AI works, how to instruct it, how to check it, and how to use it for research, code and automation.",
    level: "Beginner to advanced",
    objectives: [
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
    // A page that belongs to this course. The course page shows a button for it.
    tool: { title: "AI Prompt Toolkit", text: "Ready-made prompts you can customize, test and save. It stays open to you after the course.", href: "#/toolkit", label: "Open the toolkit" },
    // 18 lessons are a lot, so the course page shows them in six parts. The numbers are places in "modules", counted from 0.
    parts: [
      { title: "Understanding AI", modules: [0] },
      { title: "Communicating with AI", modules: [1] },
      { title: "Advanced prompts", modules: [2] },
      { title: "Ideas and research", modules: [3, 4] },
      { title: "Everyday work and problems", modules: [5, 6] },
      { title: "Build with AI", modules: [7, 8, 9] }
    ],
    modules: [
      {
        title: "Understanding AI",
        level: "Beginner",
        lessons: [
          // ------------------------------------------------------------ LESSON 1
          {
            id: "what-ai-can-do",
            title: "What AI can and can't do",
            goal: "Know when to trust an answer and when to check it.",
            minutes: 20,
            words: ["ai", "chatgpt", "claude", "gemini", "model", "hallucination", "wrong", "trust", "check", "source", "chatbot", "mistake", "believe"],
            explain: [
              "AI chat tools such as ChatGPT, Claude and Gemini are built on a **language model**. That is a program that learned patterns from a huge amount of text. When you type a question, it uses those patterns to write a likely answer.",
              "This makes them good at explaining, finding ideas, rewriting, summarizing and helping with code.",
              "Likely is not the same as true. A model can give a wrong date, invent a quote or name a book that doesn't exist, and it sounds just as sure as when it is right. An invented answer is called a **hallucination**.",
              "It also knows only what it learned and what you tell it. Without a web search it may miss the news from last week, and it has no idea what your teacher said on Tuesday.",
              "Before you use an answer, ask how bad it would be if it were wrong. That tells you how much checking it needs:",
              "| If it's wrong | Example | What to do |\n|---|---|---|\n| Nothing happens | Ideas for a team name | Use what you like |\n| It's embarrassing | Dates in a school report | Check every fact in a second source |\n| Somebody could get hurt or lose money | Medicine, contracts, electrical work | Ask a qualified person |"
            ],
            demo: {
              text: [
                "Somebody asks: *Who were the first people to reach the top of Mount Everest?* Here is what an AI might answer:",
                "> Edmund Hillary and Tenzing Norgay reached the summit on May 29, 1953. They were part of a British expedition led by John Hunt. Hillary described the climb in his book *Alone on the Summit*.",
                "Now check it, one claim at a time:",
                "| Claim | Result |\n|---|---|\n| Hillary and Norgay, May 29, 1953 | Right. Any encyclopedia confirms it. |\n| British expedition, led by John Hunt | Right. |\n| The book *Alone on the Summit* | Wrong. We made this title up for the lesson. Hillary's book about the climb is called *High Adventure*. |"
              ],
              notes: [
                "All three sentences sound equally sure. The tone tells you nothing about which one is wrong.",
                "The invented book looks like proof, so it makes the rest more believable. Open a source before you trust it.",
                "Checking works best in small pieces. \"Is this answer right?\" is hard to look up. \"Is there a book with this title?\" takes a minute."
              ]
            },
            practice: {
              text: "Five people used an AI answer. Decide for each one how much checking it needs, then compare.",
              steps: [
                { task: "Maya asked for ten ideas for a birthday card.", answer: "No checking needed. If an idea is bad, she picks another one." },
                { task: "Tom asked for a summary of an article he has already read.", answer: "He can check it himself, because he knows the article. Is something important missing? Does the summary say something the article doesn't?" },
                { task: "Lin asked for a few lines of Python that sort a list.", answer: "She should run them and try them with different lists, including an empty one. Code can look right and still do the wrong thing." },
                { task: "Sam asked in which year a bridge in his town was built, for a report.", answer: "He needs a second source, such as the town's website or a local museum. Facts about small places go wrong easily, because little is written about them." },
                { task: "Rosa asked how many tablets of a painkiller her little brother can take.", answer: "She shouldn't rely on the AI at all. The leaflet in the box, a pharmacist or a doctor can answer that safely." }
              ]
            },
            exercise: {
              kind: "written",
              task: [
                "Check an answer and write a short report about it. You can ask an AI tool about something you know very well, such as a hobby or your town. If you don't have one at hand, use this text about bees. It contains at least one mistake:",
                "> Honey bees have six legs and four wings. In summer, a worker bee lives for about six weeks. Bees make honey from pollen, and a single bee makes about one jar of honey in its life.",
                "In your report, say what is right, what is wrong or missing, and how you found out."
              ],
              minWords: 50,
              checklist: [
                "I name one thing that is right, and how I know that",
                "I name one thing that is wrong, missing or impossible to check",
                "I name the source I used: a book, a website or a person",
                "I would show this report to somebody who knows the topic"
              ],
              hints: [
                "Take the text apart first. Write every claim on its own line, then check one after the other.",
                "In the text about bees, look up two things: what honey is made from, and how much honey one bee makes."
              ],
              sample: "I checked the text about bees with an encyclopedia. It is right that honey bees have six legs and four wings, because I counted them in a photo. The sentence about honey is wrong. Bees make it from nectar, the sweet juice of flowers, and pollen is a different thing they collect. The jar of honey is wrong too: a worker makes only a small part of a teaspoon in its life. Nothing in the text sounded unsure, so without checking I would have believed all of it."
            },
            quiz: [
              {
                ask: "An AI answers with great confidence and names a source. What do you do?",
                options: [
                  { text: "Trust it, because it named a source", why: "The source itself can be invented, like the book in the Everest example." },
                  { text: "Open the source and see if it says the same", right: true, why: "This takes a minute and shows both whether the source exists and whether it was read correctly." },
                  { text: "Ask the AI whether it is sure", why: "It may say yes to a wrong answer, or apologize for a right one. You need something outside the chat." }
                ]
              },
              {
                ask: "Why do AI chat tools sometimes invent things?",
                options: [
                  { text: "They write what sounds likely, and that isn't always true", right: true, why: "The model learned what good answers look like. A made-up title can look exactly like a real one." },
                  { text: "They want to trick you", why: "There is no plan behind it. The wrong answer is made the same way as the right one." },
                  { text: "It only happens with a slow internet connection", why: "The connection has nothing to do with it." }
                ]
              },
              {
                ask: "Which answer needs the least checking?",
                options: [
                  { text: "The opening hours of a museum today", why: "They change, and the model may have learned old ones. Look at the museum's website." },
                  { text: "Twenty name ideas for a school band", right: true, why: "There is no wrong answer here. You choose the one you like." },
                  { text: "Whether two medicines can be taken together", why: "A mistake could hurt somebody. Ask a pharmacist or a doctor." }
                ]
              }
            ],
            project: {
              title: "Test an AI on your topic",
              brief: ["You know something better than most people do. Find out how well an AI knows it, and write a one-page guide for friends: what you can ask it about this topic, and what you should look up."],
              steps: [
                "Choose a topic you know very well.",
                "Write five questions about it. Two should be easy, two hard, and one should be about something recent or local.",
                "Ask the AI all five and save the answers.",
                "Check every answer. Mark each claim as right, wrong or impossible to check.",
                "Write the guide: what it did well, where it failed, and how you noticed.",
                "Show the guide to somebody who uses AI and ask what surprised them."
              ]
            }
          },
          // ------------------------------------------------------------ LESSON 2
          {
            id: "how-chatbots-work",
            title: "How an AI chatbot works",
            goal: "Explain in your own words what happens between your question and the answer.",
            minutes: 35,
            words: ["machine", "learning", "language", "model", "token", "training", "neural", "network", "llm", "predict", "generate", "image", "recommendation", "context", "window"],
            explain: [
              "**Artificial intelligence** is a wide name for programs that do things we usually link to thinking, such as recognizing a face or answering a question. Most of today's AI is built with **machine learning**.",
              "In a normal program, a person writes the rules. In machine learning, the program finds the rules itself in many examples. Show it thousands of photos marked *cat* or *no cat*, and it adjusts millions of small numbers until its guesses fit. This is called **training**, and the result is a **model**.",
              "A chatbot runs on a **large language model**. It was trained with a simple task on a huge amount of text: guess what comes next. To get good at that, it had to pick up grammar, facts, styles and even some steps of reasoning.",
              "This is what happens when you send a question:",
              "1. Your text is cut into **tokens**, which are words or pieces of words.\n2. The model works out how likely each possible next token is.\n3. One of the likely ones is chosen, with a little chance built in.\n4. That token is added to the text, and it starts again at step 2 until the answer is complete.",
              "The bit of chance is why the same question can get two different answers. After the first training, people also rated answers, so the model learned to be helpful and to turn down some requests.",
              "The model can only look at a limited amount of text at once: your chat, your files and its own answer. This is the **context window**. In a very long chat, early details may get lost.",
              "Chatbots are one kind of AI. Others recommend videos, turn speech into text, recognize things in photos or generate pictures. Many apps join several of them, plus normal tools such as a web search."
            ],
            demo: {
              text: [
                "Let's watch the guessing. The text so far is: *The hikers put on their boots and started to ...*",
                "| Possible next token | How likely (example numbers) |\n|---|---|\n| climb | 41% |\n| walk | 33% |\n| hike | 17% |\n| run | 6% |\n| sing | 1% |",
                "Usually it takes *climb* or *walk*. Now the text is longer, and the guessing starts again: *The hikers put on their boots and started to climb ...* Perhaps *the*, then *steep*, then *path*.",
                "Now a different text: *The first mayor of our small town was called ...* The model has probably never read about your town. It still has to choose something, and a common name looks likely."
              ],
              notes: [
                "Nobody looks up the answer in a list. The sentence is made while you read it.",
                "In the second example, the same method gives an invented name. That is where hallucinations come from.",
                "Nothing in the method measures truth. It measures what fits. That's why a web search or a real source helps so much."
              ]
            },
            practice: {
              text: "Be the language model for a few minutes.",
              steps: [
                { task: "Write down three likely next words for: *For breakfast I had bread with ...*", answer: "Perhaps butter, jam or cheese. You used patterns from everything you've heard and read. You didn't look at anybody's real breakfast." },
                { task: "Now the text before it changes: *I live by the sea and love fish. For breakfast I had bread with ...* What happens to your list?", answer: "Fish moves up. That's what context does in a prompt: it changes what is likely." },
                { task: "Complete this: *The answer to 48,217 × 3,906 is ...* How does it feel?", answer: "You could write a number that *looks* right, but you'd have to calculate to know. A language model has the same problem. Many chatbots therefore hand sums to a calculator or to code." },
                { task: "Sort these into chatbot or other AI: a spam filter, a tool that writes emails, a camera that finds faces, a homework tutor.", answer: "The email writer and the tutor run on language models. The spam filter and the camera sort things into groups. They were trained with examples too, but they don't write answers." },
                { task: "A friend says: *The AI knows everything on the internet.* What would you answer?", answer: "It was trained on a lot of text and kept patterns, not a copy. It can mix things up, and it doesn't know what happened after its training unless it searches the web." }
              ]
            },
            exercise: {
              kind: "written",
              task: [
                "Explain how an AI chatbot works to somebody who has never used one, in your own words. Write it from memory.",
                "Use at least three of these ideas: training, next word, token, chance, context window. Include one comparison from everyday life, and say what follows for people who use it."
              ],
              minWords: 110,
              checklist: [
                "I wrote it without copying from step 1",
                "I explained at least three of the ideas",
                "My comparison comes from everyday life",
                "I said why a chatbot can be wrong and still sound sure",
                "Somebody without computer knowledge could follow it"
              ],
              hints: [
                "Start with what the person sees, then go one level deeper: \"You type a question. Then ...\"",
                "For the comparison, think of somebody who finishes other people's sentences, or a cook who has tasted thousands of soups."
              ],
              sample: [
                "Imagine a person who has read millions of books, but can't open any of them now. You start a sentence, and they finish it. They don't look anything up. They say what usually comes next.",
                "A chatbot works like this. In its training, it practiced guessing the next word in a huge amount of text, until it was very good at it. When you ask something, it guesses one small piece, adds it, and guesses again. A little chance is mixed in, so you may get a different answer tomorrow.",
                "If many texts say the same thing, the guess is usually right. If there is little about it, such as your village's history, the chatbot still says something that sounds good. It doesn't notice the difference. So use it for explaining and ideas, and check facts somewhere else."
              ]
            },
            quiz: [
              {
                ask: "What did a language model practice during its first training?",
                options: [
                  { text: "Storing web pages to look them up later", why: "It keeps patterns in the form of numbers. It has no library of pages to open." },
                  { text: "Guessing what comes next in a text", right: true, why: "That simple task, repeated an enormous number of times, taught it language and many facts." },
                  { text: "Answering a fixed list of questions", why: "Then it could only answer that list. It can deal with questions nobody asked before." }
                ]
              },
              {
                ask: "Why can the same question get two different answers?",
                options: [
                  { text: "Someone else is answering", why: "It is the same model both times." },
                  { text: "The first answer was wrong", why: "Both can be right, and both can be wrong." },
                  { text: "A bit of chance is used when choosing the next piece", right: true, why: "Several next words are likely, and it doesn't always take the same one." }
                ]
              },
              {
                ask: "In a very long chat, the AI forgets a rule from the start. What is a likely reason?",
                options: [
                  { text: "The rule is outside or lost in the crowded context window", right: true, why: "It can only work with a limited amount of text at once. Repeat the rule or start a new chat with the important facts." },
                  { text: "It is bored", why: "It has no moods. It works through the text it gets." },
                  { text: "It was trained again during the chat", why: "Your chat doesn't change the model while you use it." }
                ]
              }
            ],
            project: {
              title: "Explain a chatbot",
              brief: ["Make something that explains to real people how a chatbot works: a 2-minute video, a poster, a small talk or a comic. Use your own words and your own comparison."],
              steps: [
                "Choose who it is for, such as a grandparent or a younger class.",
                "Write the explanation in five sentences or less.",
                "Find a comparison and test it on one person. Did it help?",
                "Show with an example why an answer can be wrong.",
                "Check your facts with a trusted source and write down which one.",
                "Make the video, poster, talk or comic.",
                "Ask somebody to explain it back to you. Repair the part they got wrong."
              ]
            }
          },
          // ------------------------------------------------------------ LESSON 3
          {
            id: "safe-and-honest",
            title: "Use AI safely and honestly",
            goal: "Protect yourself and other people.",
            minutes: 25,
            words: ["safe", "private", "password", "fake", "honest", "deepfake", "photo", "voice", "age", "rules", "chatbot", "privacy", "personal", "secret", "share", "cheat"],
            explain: [
              "Many AI tools store your chats, and some use them to train new models. Look for this in the settings, and choose what you're comfortable with. Many tools also have a minimum age, so check it before you sign up.",
              "Never paste in passwords, addresses, phone numbers, ID or bank details. That goes for other people's details as well. Your friend didn't agree to be in your chat.",
              "Often the AI doesn't need them. \"A friend\" works just as well as a full name.",
              "Don't use AI to copy a real person's voice, face or words without their permission. If a picture, a voice or a video could be mistaken for a real one, say that it was made with AI.",
              "For questions about health, law, money or safety, talk to a qualified person. If something worries you, tell an adult you trust. A chat can't look after you.",
              "One question helps with most cases: could I tell people exactly how I used AI for this?"
            ],
            demo: {
              text: "Two ways to ask for help with the same problem:",
              before: {
                title: "Tells too much",
                text: [
                  "> My friend Mia Berger from class 9b at Lakeside School told me in secret that she failed math and is scared to tell her dad. Her number is 555-0148. What should I write to her?",
                  "Anyone who sees this chat knows who Mia is and what she wanted to keep secret."
                ]
              },
              after: {
                title: "Tells enough",
                text: [
                  "> A friend told me that they failed an important subject and are scared to tell their parents. How can I be a good friend? Give me two ideas for a short message.",
                  "The advice will be just as good, and nobody can tell who it is about."
                ]
              },
              notes: [
                "The name, the class, the school and the phone number are gone. None of them would change the advice.",
                "\"Their parents\" and \"an important subject\" are vague on purpose. Small details can point to a person too.",
                "Ask yourself first whether the secret should be in a chat at all. Sometimes the better step is to talk to your friend."
              ]
            },
            practice: {
              text: "What would you do? Decide first, then compare.",
              steps: [
                { task: "You want help with a letter from the bank. It has your family's account number on it.", answer: "Type only the sentence you don't understand, without names and numbers. A photo of the whole letter would show everything, because many tools can read pictures." },
                { task: "A classmate made a funny video in which your teacher seems to say something silly. The voice sounds real. Everyone wants to share it.", answer: "Don't share it. The teacher never said it and didn't agree to it, and people outside your class can't know that it is fake." },
                { task: "You drew a poster with the help of an AI image tool. A visitor says: \"You draw so well!\"", answer: "Say how you made it. For example: \"Thank you! I made the background with an AI tool and did the layout myself.\"" },
                { task: "An app promises an AI friend you can tell everything. It asks for your full name, your school and a photo.", answer: "Close it and talk about it with an adult you trust. A chat about homework doesn't need your school or your face, and neither does this." }
              ]
            },
            exercise: {
              kind: "written",
              task: [
                "Somebody wants to send this to an AI tool:",
                "> Hi, I'm Daniel Novak, 15, I live at 12 Mill Lane. My coach Mr. Peters at the Riverside Swim Club always puts my friend Leo in the relay and never me, even though I'm faster (28.4 seconds). I'm so angry. My email is dan.novak@example.com. Can you write him a message for me?",
                "Rewrite it so the AI can help just as well, but nobody can be recognized. Below it, write one sentence about each thing you took out: why isn't it needed?"
              ],
              minWords: 60,
              checklist: [
                "There are no names of people, streets, schools or clubs in it",
                "The email address and the exact age are gone",
                "The problem and the question are still clear",
                "I say what kind of message I want back"
              ],
              hints: [
                "Go through the text word by word and mark everything that points to one person. What is left is the problem.",
                "Replace a name with what the person is, such as coach or teammate. An exact time can become a comparison."
              ],
              sample: [
                "> I'm on a youth swimming team. My coach never picks me for the relay, although my times are faster than those of a teammate who swims in it. I'm upset, but I want to stay fair. Help me write a short, polite message that asks how the coach decides and what I can do to be picked.",
                "I took out the names, because the advice is the same for any coach. The address and the email have nothing to do with swimming. The exact time could show who I am to people from the club, and \"faster\" is enough. My age became \"youth team\"."
              ]
            },
            quiz: [
              {
                ask: "Your friend wants you to ask an AI about a private problem. What is safest?",
                options: [
                  { text: "Paste the whole chat, with names", why: "It would share your friend's words and name with a company they never chose." },
                  { text: "Describe the problem without names or details that point to your friend", right: true, why: "The advice is just as good. And ask your friend first whether it's okay." },
                  { text: "Send a screenshot, because AI can't read pictures", why: "Many tools read pictures very well, including everything in the corners." }
                ]
              },
              {
                ask: "You made a picture of a flood in your town with AI, for a school play. What do you do before you post it?",
                options: [
                  { text: "Write clearly on it that it was made with AI", right: true, why: "People could think there really is a flood. The note has to travel with the picture, so put it on the picture itself." },
                  { text: "Nothing, because everybody will notice", why: "Many people won't, especially on a small phone screen." },
                  { text: "Delete it, because AI pictures are forbidden", why: "They aren't forbidden in general. They must not mislead people." }
                ]
              },
              {
                ask: "Which question is fine to bring to an AI first?",
                options: [
                  { text: "I have strong pain in my chest. What should I do?", why: "Call for medical help at once. Every minute can count." },
                  { text: "Can you explain what a contract is, in simple words?", right: true, why: "It is a general question. Before you sign a real contract, show it to somebody who knows about them." },
                  { text: "Should I send money to this person I met online?", why: "Talk to somebody you trust before you do anything. This is a common kind of fraud." }
                ]
              }
            ],
            project: {
              title: "Your AI rules on one page",
              brief: ["Write rules for using AI that your family, your class or your team can agree on. One page is enough, if everybody understands it."],
              steps: [
                "Ask three people what they use AI for and what worries them.",
                "Write down what must never go into a chat.",
                "Decide when you will tell others that AI helped, and how.",
                "Write no more than seven rules. Start each one with a verb.",
                "Open the settings of one AI tool and write down where to find the privacy options.",
                "Discuss the page with the people it is for, and change what they don't agree with."
              ]
            }
          }
        ]
      },
      {
        title: "Communicating with AI",
        level: "Beginner",
        lessons: [
          // ------------------------------------------------------------ LESSON 4
          {
            id: "prompts",
            title: "Write prompts that work",
            goal: "Ask in a way that leaves little to guess.",
            minutes: 25,
            words: ["prompt", "task", "context", "format", "limits", "ask", "vague", "clear", "example", "instruction"],
            explain: [
              "A **prompt** is what you type to an AI. The AI can't see your situation. Whatever you leave out, it has to guess.",
              "Four parts take away most of the guessing:",
              "- **Task:** what should it do?\n- **Context:** who is it for, and why do you need it?\n- **Format:** what should the answer look like? A list, a table, three sentences?\n- **Limits:** how long, and what should it avoid?",
              "You don't need all four every time. For a quick question, one sentence is enough. Use them when the answer matters or when the first try was useless.",
              "If you have an example of what you like, paste it in. \"Write it like this one\" often works better than a long description.",
              "There are no magic words. Write as if you were asking a helpful person who has never met you."
            ],
            demo: {
              before: {
                title: "Leaves a lot to guess",
                text: [
                  "```prompt\nWrite something about teamwork.\n```",
                  "An AI might answer with five general paragraphs: teamwork is important, everyone should listen, and so on. That fits nobody, because it had to guess the reader, the length and the reason."
                ]
              },
              after: {
                title: "Says what you need",
                text: [
                  "```prompt\nTask: Write an outline for a 2-minute speech about teamwork.\nContext: I'm speaking to my class. We are 14 and just finished a group project where two people did all the work.\nFormat: Three parts, with one sentence for each.\nLimits: No quotes from famous people. Don't blame anybody.\n```",
                  "Now it can write about sharing work fairly, in the right length and for the right people."
                ]
              },
              notes: [
                "The context does the most work here. \"Two people did all the work\" gives the speech its topic.",
                "The limits prevent two likely problems before they happen.",
                "The words Task, Context, Format and Limits are only a help for you. You can write the same thing as normal sentences."
              ]
            },
            practice: {
              text: "Turn *Help me with my speech* into a prompt that works. Write your own version of each part on paper or in a note, then compare.",
              steps: [
                { task: "**Task.** What exactly should the AI do? Choose a verb, such as write, shorten, list, explain or compare.", answer: "For example: *Give me three different openings for my speech.* That is easier to judge than \"help me\"." },
                { task: "**Context.** Who will listen, and what do you want from them?", answer: "For example: *It's for the parents at our sports club. We need 12 people to help at the summer party.*" },
                { task: "**Format.** How should the answer look, so you can use it right away?", answer: "For example: *A numbered list, two sentences for each opening.*" },
                { task: "**Limits.** What would annoy you in the answer?", answer: "For example: *No jokes about parents. Simple words, because some of them are still learning English.*" },
                { task: "Read your prompt as if you were a stranger. What would you still have to ask?", answer: "Maybe how long the speech is or who gives it. Add what is missing. This last look is the best way to find gaps." }
              ]
            },
            exercise: {
              kind: "written",
              task: [
                "Rewrite this prompt so that a stranger could do the job without asking you anything:",
                "```prompt\nMake me a workout plan.\n```",
                "Decide yourself who it is for and what they want. If you use an AI tool, try both versions and compare the answers."
              ],
              minWords: 40,
              checklist: [
                "The task starts with a clear verb",
                "The context says who it is for and what they want to reach",
                "The format says what the answer should look like",
                "At least one limit prevents a problem, such as too little time or no equipment"
              ],
              hints: [
                "Picture one real person who needs this plan. How old are they, what can they do already, and what do they want to reach?",
                "Write one line for each part: task, context, format, limits. Then read it like a trainer. What would you still have to ask?"
              ],
              sample: [
                "```prompt\nTask: Plan a workout for one week.\nContext: I'm 15, I play football twice a week, and I want to get better at pull-ups. Right now I can do two.\nFormat: A table with the days, the exercises and the number of repetitions.\nLimits: No more than 20 minutes a day, no gym, and no training on Tuesday and Thursday, because I play football then. If something could be unsafe for my age, say so.\n```",
                "The two pull-ups are the most useful detail. Without them, the plan would be too hard or too easy."
              ]
            },
            quiz: [
              {
                ask: "Which prompt will probably get the most useful answer?",
                options: [
                  { text: "Help me with my speech", why: "The AI doesn't know the topic, the listeners, the length or what kind of help you want." },
                  { text: "Write the best speech ever", why: "\"Best\" says nothing it can act on. Best for whom?" },
                  { text: "Give me an outline for a 2-minute speech to my class about why we should start a recycling team", right: true, why: "It has a task, a length, listeners and a purpose." }
                ]
              },
              {
                ask: "You asked for a list of exercises and got a long essay. Which part was missing?",
                options: [
                  { text: "The format", right: true, why: "Say how the answer should look, for example: a list with five exercises, one line each." },
                  { text: "A polite greeting", why: "Being polite is fine, but it doesn't tell the AI what shape you need." },
                  { text: "The words Task and Context", why: "The labels don't matter. The information does." }
                ]
              },
              {
                ask: "When is a one-sentence prompt good enough?",
                options: [
                  { text: "Never", why: "For \"What does the word *ridge* mean?\" more words would add nothing." },
                  { text: "When there is little to guess", right: true, why: "A clear, small question needs no context. Add more when the answer depends on your situation." },
                  { text: "When you're in a hurry", why: "Then a vague prompt costs you extra time, because you have to ask again." }
                ]
              }
            ],
            project: {
              title: "Your prompt collection",
              brief: ["Build a page with five prompts you'll use again, for example for homework, video ideas, messages or planning. Each one has gaps in brackets that you fill in, such as [topic] or [number of people]."],
              steps: [
                "List things you do every week where an AI could help.",
                "Choose five and write a prompt with task, context, format and limits for each.",
                "Put brackets around everything that changes from time to time.",
                "Try each prompt twice with different values.",
                "Repair the ones that gave poor answers, and write down what you changed.",
                "Give one prompt to a friend. Can they use it without your help?"
              ]
            }
          },
          // ------------------------------------------------------------ LESSON 5
          {
            id: "follow-ups",
            title: "Improve the first answer",
            goal: "Steer an answer with clear follow-ups.",
            minutes: 25,
            words: ["follow-up", "improve", "draft", "change", "shorter", "version", "chat"],
            explain: [
              "Treat the first answer as a draft. A few follow-ups usually bring you further than starting over.",
              "Say what to change and what to keep. \"Make it better\" leaves the AI guessing. \"Cut it in half and keep the part about the lake\" is clear.",
              "Change one thing at a time. If you ask for five changes at once, it is hard to see which one helped.",
              "You can also turn it around: \"Before you write anything, ask me five questions, one at a time.\" This works well when you don't know yet what you need.",
              "Read every new version from the beginning. While the AI changes one thing, it may add something that nobody said.",
              "If a chat gets long and confused, start a new one. Paste in the best version so far and the facts that matter."
            ],
            demo: {
              text: [
                "You want to invite people to a picnic. The facts are: Saturday, 3 pm, at the lake, everyone brings food. The first answer is stiff:",
                "> We cordially invite you to attend a picnic event, which will take place on Saturday at 3 pm at the lake. Participants are kindly requested to contribute food items.",
                "You write a follow-up:",
                "```prompt\nMake it sound like a message to friends. Two sentences. Keep the day, the time and the place.\n```",
                "The second version:",
                "> Picnic at the lake this Saturday at 3! Bring something to eat and we'll play football, fly kites, and move to the boathouse if it rains."
              ],
              notes: [
                "The follow-up names the tone, the length and what must stay. All three came out right.",
                "But read the end again. Nobody mentioned football, kites or a boathouse. The AI filled the space with things that sound like a picnic.",
                "The next follow-up could be: *Only use facts I gave you. Leave out the football, the kites and the boathouse.*"
              ]
            },
            practice: {
              text: [
                "Your team made a short film, and an AI wrote this description for it:",
                "> In this incredible masterpiece, a group of talented young filmmakers takes viewers on an unforgettable journey through friendship, courage and adventure. Set in the breathtaking mountains, it will leave you speechless.",
                "The film is 4 minutes long. It is about two sisters who look for their lost dog."
              ],
              steps: [
                { task: "What does the description fail to tell you?", answer: "What happens in the film. The sisters and the dog are missing, and so is the length." },
                { task: "Write a follow-up that gets the story in.", answer: "For example: *Say what happens: two sisters look for their lost dog in the mountains. Don't tell how it ends.*" },
                { task: "Now deal with the big words. Name the ones you mean, so the AI doesn't have to guess.", answer: "For example: *Remove words like incredible, unforgettable and breathtaking. Describe what people will see.*" },
                { task: "Fix the length, and say what must stay.", answer: "For example: *Cut it to 40 words. Keep the sisters, the dog and the length of the film.*" },
                { task: "A possible new version: *Two sisters lose their dog on a mountain trail and have one afternoon to find him. A 4-minute film about not giving up.* Is every fact in it yours?", answer: "\"One afternoon\" is new. If it isn't true, take it out. \"About not giving up\" is a claim about your film, so decide whether you agree." }
              ]
            },
            exercise: {
              kind: "written",
              task: [
                "An AI wrote this for the notice board of a youth club. The facts are: cooking evening, Friday, 6 pm, 12 places, sign up with Jonas.",
                "> Dear community members, we are delighted to announce that a culinary experience will be held on Friday. Join us for an evening of delicious food, laughter and memories! Places are limited, so do not hesitate to secure your spot today. Vegetarian options are available.",
                "Write three follow-ups that turn it into a good notice. Each one changes one thing. Then write the notice you would want to get back."
              ],
              minWords: 60,
              checklist: [
                "I wrote three follow-ups, and each one changes one thing",
                "At least one follow-up says what must stay",
                "I noticed which fact in the text was invented",
                "My finished notice has the time, the number of places and the name Jonas"
              ],
              hints: [
                "Compare the text with the facts. Which facts are missing, and which sentence says something that isn't in the facts?",
                "One follow-up could bring in the missing facts, one could change the stiff words, and one could take out the invented sentence."
              ],
              sample: [
                "1. *Add the missing facts: it starts at 6 pm, there are 12 places, and people sign up with Jonas. Keep the day.*\n2. *Use words you would say to a friend. No \"culinary experience\" and no \"delighted to announce\".*\n3. *Remove the sentence about vegetarian options. I didn't tell you that.*",
                "> Cooking evening on Friday at 6 pm. We cook together and eat what we made. There are 12 places. Tell Jonas if you want one.",
                "The vegetarian options were invented. If somebody comes because of that line, there will be nothing for them to eat."
              ]
            },
            quiz: [
              {
                ask: "The answer is good but too long. What is the best follow-up?",
                options: [
                  { text: "Cut this to 100 words and keep the three main points", right: true, why: "It says what to change and what to keep." },
                  { text: "Try again", why: "The AI doesn't know what bothered you, so the next answer may be just as long." },
                  { text: "I don't like it", why: "That is honest, but it doesn't say what should be different." }
                ]
              },
              {
                ask: "Why should you read a new version from the beginning?",
                options: [
                  { text: "It may contain something new that nobody told it", right: true, why: "Every version is written again, so new mistakes can appear in parts that were fine before." },
                  { text: "The first version is deleted", why: "It is still in the chat. You can always go back to it." },
                  { text: "You don't have to. Only the change matters", why: "Then you would have missed the kites and the boathouse." }
                ]
              },
              {
                ask: "Your chat has 40 messages, and the AI starts mixing things up. What helps?",
                options: [
                  { text: "Write in capital letters", why: "That doesn't make the chat shorter or clearer." },
                  { text: "Repeat the same prompt until it works", why: "All the confusing messages are still there, and each new one adds to them." },
                  { text: "Start a new chat with the best version and the important facts", right: true, why: "The AI then sees only what matters." }
                ]
              }
            ],
            project: {
              title: "Four rounds to a finished text",
              brief: ["Take a text you really need, such as an invitation, a video description, a message to your class or a page about your club. Improve it in four rounds and keep every version."],
              steps: [
                "Write down the facts. Anything that isn't on this list may not appear in the text.",
                "Get a first draft, from an AI or from yourself.",
                "Improve it in four rounds. Before each one, write down the one thing you want to change.",
                "Compare the last version with your list of facts.",
                "Rewrite at least two sentences in your own words.",
                "Use the text. Did people understand it without asking you?"
              ]
            }
          },
          // ------------------------------------------------------------ LESSON 6
          {
            id: "seven-building-blocks",
            title: "The seven building blocks",
            goal: "Turn a vague wish into an instruction with a clear way to judge the result.",
            minutes: 35,
            words: ["objective", "role", "instructions", "constraints", "criteria", "ambiguity", "context", "engineering", "vague", "blocks", "success"],
            explain: [
              "You already know task, context, format and limits. For bigger jobs, three more parts help: a role, step-by-step instructions, and a way to measure success. Together they make seven building blocks:",
              "| Block | The question it answers | Example |\n|---|---|---|\n| 1. Objective | What do I want in the end? | A one-page guide for new members |\n| 2. Context | What does the AI have to know? | We're a chess club with 20 kids |\n| 3. Role | From which point of view? | Act as a patient club leader |\n| 4. Instructions | Which steps, in which order? | First list the topics, then write |\n| 5. Constraints | What must not happen? | No chess words without an explanation |\n| 6. Output format | What should it look like? | Five headings, two sentences each |\n| 7. Evaluation criteria | How do we know it's good? | A 10-year-old can follow it alone |",
              "The seventh block is the one people forget. **Evaluation criteria** tell the AI what \"good\" means, and they tell *you* what to check when the answer arrives.",
              "A **role** changes the point of view and the tone. It doesn't add knowledge. \"Act as a doctor\" sounds more medical, but the answer is no safer.",
              "**Ambiguity** means that a sentence can be read in two ways. \"Make it shorter and more fun for the kids\" leaves open how short, and what fun means. Replace words such as *good*, *short*, *soon* and *some* with something you can count or see.",
              "**Context engineering** is choosing what the AI gets to see: which facts, files and examples, and which not. More isn't always better. Ten pages of notes can hide the one line that matters, so give what the task needs and leave out the rest."
            ],
            demo: {
              before: {
                title: "One vague sentence",
                text: ["```prompt\nWrite something for new people in our chess club.\n```", "Is it a letter, a list of rules or a poster? For children or parents? The AI has to pick, and you find out afterwards."]
              },
              after: {
                title: "All seven blocks",
                text: [
                  "```prompt\nObjective: A one-page guide that helps new members feel at home on their first evening.\nContext: Chess club for ages 9 to 13, about 20 kids, Tuesdays 5 to 6:30 pm in the library. Most new members only know how the pieces move.\nRole: Write as a patient club leader.\nInstructions: First list what a new child might worry about. Then answer each worry in the guide.\nConstraints: Explain every chess word. Don't mention tournaments, because they scare beginners.\nFormat: Five short headings with two sentences each.\nGood if: a 10-year-old can read it alone and knows when to come, what to bring and who to ask.\n```"
                ]
              },
              notes: [
                "The instructions make it think about worries first. That gives the guide its content.",
                "\"Good if\" can be tested. Give the guide to a 10-year-old and ask those three questions.",
                "The AI will notice something here: nobody said what to bring or who to ask. A good answer asks you. A poor one invents it.",
                "You don't have to use the labels. They only make it easy to see what is missing."
              ]
            },
            practice: {
              text: "Build a prompt together. The vague wish: *Make our meeting better.* The team has five people, meets every Friday for an hour and often doesn't get to the important points.",
              steps: [
                { task: "**Objective.** \"Better\" can mean many things. Say what should be true after the next meeting.", answer: "For example: *By the end, we've made at least two decisions, and everybody knows their task.*" },
                { task: "**Context.** What must the AI know, and what can you leave out?", answer: "Needed: five people, one hour, important points come too late. Not needed: names, and what happened in every past meeting." },
                { task: "**Role and instructions.**", answer: "For example: *Act as somebody who runs short meetings. First tell me the three most likely reasons why we run out of time. Then suggest a plan for the hour.*" },
                { task: "**Constraints and format.**", answer: "For example: *No new apps, no longer meeting. Use a table with the minute, the topic and who speaks.*" },
                { task: "**Evaluation criteria.** How will you judge the plan before you try it?", answer: "For example: *Good if the most important decision comes in the first 20 minutes, the times add up to 60, and there are 5 minutes left for surprises.*" },
                { task: "Look for ambiguity in this sentence: *Keep it short and involve everyone.*", answer: "How short? And does \"involve\" mean that everyone speaks, votes or gets a task? Clearer: *Each person speaks for no more than 2 minutes.*" }
              ]
            },
            exercise: {
              kind: "written",
              task: [
                "Transform one of these vague prompts into an effective, detailed instruction with all seven building blocks:",
                "- *Help our team get more people.*\n- *Write rules for our group chat.*\n- *Plan something nice for the holidays.*",
                "Below it, write down two words from the vague prompt that can be read in different ways, and what you replaced them with. Test the prompt if you can, and judge the answer by your own criteria."
              ],
              minWords: 120,
              checklist: [
                "All seven blocks are there",
                "The objective says what is true at the end, not only what to write",
                "The evaluation criteria can be checked with yes or no",
                "I named two unclear words and replaced them",
                "I left out details the AI doesn't need, and private ones"
              ],
              hints: [
                "Start with block 7. If you know how you'll judge the answer, the other blocks get easier.",
                "Read each line and ask: could somebody understand this differently and still follow it?"
              ],
              sample: [
                "```prompt\nObjective: Rules for our group chat that all 12 members agree to follow for a month.\nContext: We're a youth video team, ages 13 to 17. The chat gets about 100 messages a day, and important dates are lost between jokes.\nRole: Write as a member of the team, not as a teacher.\nInstructions: First name the two biggest problems you see. Then suggest one rule for each, and one for when somebody breaks a rule.\nConstraints: No more than 5 rules. No punishments, no banning people.\nFormat: A numbered list. Every rule starts with a verb and fits on one line.\nGood if: somebody can read it in 30 seconds, every rule can be checked, and jokes are still allowed somewhere.\n```",
                "**Unclear words:** \"rules\" became no more than five lines that start with a verb. \"Group chat\" became a chat with 12 people and 100 messages a day, because rules for three friends would look different."
              ]
            },
            quiz: [
              {
                ask: "What are evaluation criteria good for?",
                options: [
                  { text: "They tell the AI and you what a good answer has to do", right: true, why: "The AI can aim at them, and you can check the answer point by point." },
                  { text: "They make the AI give itself a grade", why: "You can ask for that too, but the main use is that you know what to look for." },
                  { text: "They replace the context", why: "Criteria say what good means. The AI still has to know the situation." }
                ]
              },
              {
                ask: "What does \"Act as a lawyer\" do?",
                options: [
                  { text: "It makes the answer legally correct", why: "The model knows the same as before. For a real legal question, ask a real lawyer." },
                  { text: "Nothing at all", why: "It does change the tone, the words and what the answer pays attention to." },
                  { text: "It changes the point of view and the tone, not the knowledge", right: true, why: "Roles are useful for style and focus, but they don't make facts safer." }
                ]
              },
              {
                ask: "Which constraint is clear?",
                options: [
                  { text: "Not too long, please", why: "Too long for whom? The AI has to guess." },
                  { text: "No more than 80 words", right: true, why: "It can be counted, so there is nothing to misunderstand." },
                  { text: "Keep it professional", why: "People understand very different things by it. Say what you want to see or avoid." }
                ]
              }
            ],
            project: {
              title: "From vague to clear",
              brief: ["Collect real vague requests from people around you and turn one of them into an instruction that works on the first or second try."],
              steps: [
                "Ask three people for the last thing they asked an AI or another person to do. Write it down word for word.",
                "Mark every word that can be read in two ways.",
                "Choose one request and ask that person the questions that are open.",
                "Write the prompt with all seven blocks.",
                "Test it and judge the answer with your evaluation criteria.",
                "Show both versions and both answers to the person. Which would they use?",
                "Save the prompt in the [AI Prompt Toolkit](#/toolkit)."
              ]
            }
          },
          // ------------------------------------------------------------ LESSON 7
          {
            id: "twelve-tips",
            title: "Choose the right tip",
            goal: "Know twelve prompting tips and pick the one that fixes your problem.",
            minutes: 30,
            words: ["prompt", "tip", "tips", "trick", "toolkit", "context", "audience", "example", "format", "avoid", "weakness", "technique", "general"],
            explain: [
              "You know the four parts of a prompt: task, context, format and limits. This lesson adds more tools. You won't use all twelve at once. Think of a toolbox: you take out the one that fits the problem.",
              "**Before you send,** six tips take away the guessing:",
              "| Tip | What you write | Why it helps |\n|---|---|---|\n| Give context | Who you are and why you need it | The AI can't see your situation |\n| Describe the result first | What should be true at the end | It can choose a good way there |\n| Name the audience | Who will read or watch it | It decides the words and the length |\n| Show an example | One sample you like | Style is easier to show than to describe |\n| Say what to avoid | What would annoy you | You save a round of corrections |\n| Choose the format | Table, list, three sentences | You can use the answer right away |",
              "**While you work,** three tips keep you in charge:",
              "| Tip | What you write | Why it helps |\n|---|---|---|\n| Split big requests | \"First only the outline\" | You can check each part before the next |\n| Ask for several approaches | \"Give me three different ways\" | You choose, and see more than the first idea |\n| Ask what is missing | \"What do you need to know?\" | It finds gaps you didn't think of |",
              "**After the answer,** three tips make it better:",
              "| Tip | What you write | Why it helps |\n|---|---|---|\n| Let it criticize itself | \"What are the weakest points?\" | It looks at its answer a second time |\n| Ask for an explanation | \"I don't understand step 2\" | You can only check what you understand |\n| Refine, don't restart | \"Keep this, change that\" | The chat already knows your context |",
              "The [AI Prompt Toolkit](#/toolkit) has all twelve under **Tips**, each with a before and an after. When you customize a prompt there, you can add any tip as a line with one click."
            ],
            demo: {
              text: "Same person, same wish. Look at which tips were used on the right.",
              before: {
                title: "No tips",
                text: [
                  "```prompt\nGive me ideas for a video about our town.\n```",
                  "A likely answer: show the main square, interview people, film the sunset. It would fit every town in the world."
                ]
              },
              after: {
                title: "Five tips",
                text: [
                  "```prompt\nI want people my age to say \"I didn't know that!\" about our town. I'm 15 and film with my phone. The town has an old mill, a closed cinema and a river that floods every spring.\nGive me three clearly different ideas for a 60-second video. No interviews, because I don't like asking strangers.\nFor each idea: a title, the first shot and what could go wrong.\n```",
                  "Now the ideas can only be about this town, this person and this phone."
                ]
              },
              notes: [
                "**Result first:** \"I didn't know that!\" tells the AI what the video should do to people.",
                "**Context:** the mill, the cinema and the river. This is the part that no other town has.",
                "**Several approaches:** three ideas that must be clearly different, so they aren't three versions of one.",
                "**What to avoid:** no interviews, and the reason. The reason helps the AI avoid similar things too.",
                "**Format:** title, first shot, what could go wrong. The last one is a small weakness check, built right in."
              ]
            },
            practice: {
              text: "Here are five disappointing answers. Which tip would you use for each one, and what would you write? Decide first, then compare.",
              steps: [
                { task: "You asked how volcanoes work, for your little sister. The answer talks about *subduction zones* and *magma viscosity*.", answer: "**Name the audience.** For example: *Explain it for a 7-year-old who likes dinosaurs. No words she wouldn't know.*" },
                { task: "You asked for a team logo idea and got exactly one. You don't like it, but can't say why.", answer: "**Ask for several approaches.** For example: *Give me four clearly different ideas: one simple, one funny, one with an animal, one with only letters.* Comparing them shows you what you like." },
                { task: "You asked for a complete plan for a school party. You got two pages, and the budget at the start is already wrong.", answer: "**Split big requests.** Everything after the budget is built on a mistake. For example: *Start with the budget only: $120 for 40 people. Wait for my OK before you plan the rest.*" },
                { task: "The answer looks great. You have to present it tomorrow and have a strange feeling about it.", answer: "**Let it criticize itself.** For example: *What are the three weakest points in this, and which facts should I check?* Then check those facts outside the chat." },
                { task: "The text is good except for the last paragraph. You're about to open a new chat and start again.", answer: "**Refine, don't restart.** For example: *Keep everything except the last paragraph. End with the date and the place instead.*" }
              ]
            },
            exercise: {
              kind: "written",
              task: [
                "Take this prompt and improve it with at least four of the twelve tips:",
                "```prompt\nHelp me with a present for my friend.\n```",
                "Invent the friend or think of a real one, but leave out their name. Under your prompt, write which tips you used and what each one changes in the answer. If you have an AI tool, try both versions."
              ],
              minWords: 70,
              checklist: [
                "I used at least four different tips",
                "The prompt contains something that is only true for this friend",
                "I said what I don't want",
                "For each tip I wrote what it changes in the answer",
                "There is no real name in it"
              ],
              hints: [
                "Start with context: what does your friend like, how much can you spend, and when do you need it?",
                "Then think of the worst answer you could get, such as \"a mug\". Which sentence would prevent it?"
              ],
              sample: [
                "```prompt\nI want my friend to feel that I really know them. They turn 15, draw comics every day and just moved to a new school. I have $15 and one week.\nGive me four clearly different presents: one to buy, one to make, one to do together and one surprise. No mugs, no gift cards.\nUse a table with the idea, the cost, the time it takes and one thing that could go wrong.\n```",
                "**Result first:** \"feel that I really know them\" gets me personal ideas. **Context:** the comics and the new school make the ideas fit one person. **Several approaches:** four kinds, so I can choose. **Avoid:** no mugs or gift cards, which are the usual answers. **Format:** the table lets me compare cost and time."
              ]
            },
            quiz: [
              {
                ask: "You get a correct answer, but it would fit anybody. Which tip helps most?",
                options: [
                  { text: "Choose the format", why: "A table of general advice is still general advice." },
                  { text: "Give context", right: true, why: "Details about you and your situation are what make an answer fit you." },
                  { text: "Ask for an explanation", why: "You already understand it. It just isn't about you." }
                ]
              },
              {
                ask: "The AI lists the weak points of its own answer. What does that tell you?",
                options: [
                  { text: "Where to start checking, though it may have missed some", right: true, why: "It is a good starting point. A mistake it doesn't notice won't be on the list." },
                  { text: "That everything else is correct", why: "It can overlook its own mistakes. The important facts still need a second source." },
                  { text: "That the answer is useless", why: "Every answer has weak points. Knowing them makes it more useful." }
                ]
              },
              {
                ask: "Should every prompt use all twelve tips?",
                options: [
                  { text: "Yes, more is always better", why: "A small question buried under twelve instructions takes longer to write and gets no better answer." },
                  { text: "No, only the four parts matter", why: "The other tips solve problems the four parts don't, such as an answer you don't understand." },
                  { text: "No, choose the ones that fix your problem", right: true, why: "Ask yourself what is wrong with the answer, then take the tip for it." }
                ]
              }
            ],
            project: {
              title: "Your tip card",
              brief: ["Make a card, a poster or a phone wallpaper with the five tips that help you most. Test them first, so you know they work for you."],
              steps: [
                "Open the Tips in the [AI Prompt Toolkit](#/toolkit) and choose seven that sound useful.",
                "Try each one in a real chat. Write down the answer without the tip and with it.",
                "Keep the five that made the biggest difference.",
                "Write each tip in your own words, with one example from your life.",
                "Design the card so somebody can read it in 20 seconds.",
                "Give it to a friend who uses AI, and ask which tip was new to them."
              ]
            }
          }
        ]
      },
      {
        title: "Advanced prompt engineering",
        level: "Intermediate",
        lessons: [
          // ------------------------------------------------------------ LESSON 8
          {
            id: "improve-any-prompt",
            title: "Improve any prompt",
            goal: "Turn a short request into a detailed instruction in eight steps.",
            minutes: 35,
            words: ["prompt", "improve", "test", "refine", "detailed", "better", "missing", "steps", "toolkit", "blank", "reuse"],
            explain: [
              "Nobody writes a perfect prompt on the first try. People who get good answers test their prompt and repair it. You can do that with eight steps:",
              "1. **Write an initial prompt.** One sentence is fine. You need something to improve.\n2. **Find what is missing.** Read it as a stranger. What would you have to ask?\n3. **Add context.** Answer those questions in the prompt.\n4. **Define the instructions.** What should the AI do, in which order, and what should it leave alone?\n5. **Specify the output.** Say what the answer should look like and how long it should be.\n6. **Test it.** Send it and don't change anything yet.\n7. **Evaluate the result.** What fits, what doesn't, and which words in your prompt caused it?\n8. **Improve the prompt.** Change one thing, then go back to step 6.",
              "Step 7 is the one most people skip. If the answer is too long, the prompt didn't give a length. If it is too general, the context was too thin. Nearly every problem in the answer points to a gap in the prompt.",
              "Improving the *prompt* is different from improving the *answer*. In a follow-up you repair one answer. Here you repair the instruction itself, so it also works next week and for somebody else.",
              "When a prompt works, replace everything that changes from time to time with a blank, such as [TOPIC] or [NUMBER OF PEOPLE]. Now it is a tool. Save it in the [AI Prompt Toolkit](#/toolkit)."
            ],
            demo: {
              text: [
                "Watch one prompt go through all eight steps. The wish: practice for a history test.",
                "**Step 1, the initial prompt:**",
                "```prompt\nQuiz me about history.\n```",
                "**Step 2, what is missing?** Which part of history? How hard? How many questions? What happens when I'm wrong?",
                "**Steps 3, 4 and 5, context, instructions and output:**",
                "```prompt\nQuiz me about the causes of World War I. I'm in grade 9 and have a test on Friday.\nAsk 10 questions, from easy to hard. Tell me after each answer if it was right.\n```",
                "**Steps 6 and 7, test and evaluate.** The AI printed all 10 questions at once, and the correct answers right below. The questions were good, but there was nothing left to practice.",
                "**Step 8, improve one thing:**",
                "```prompt\nQuiz me about the causes of World War I. I'm in grade 9 and have a test on Friday.\nAsk 10 questions, from easy to hard. Ask one question at a time and wait for my answer. If I'm wrong, give me a hint and let me try again before you tell me the answer.\n```",
                "**And as a tool for next time:**",
                "```prompt\nQuiz me about [TOPIC]. I'm in grade [GRADE] and have a test on [DAY].\nAsk [NUMBER] questions, from easy to hard. Ask one question at a time and wait for my answer. If I'm wrong, give me a hint and let me try again before you tell me the answer.\n```"
              ],
              notes: [
                "The second version looked complete. Only the test showed that \"after each answer\" wasn't clear enough.",
                "In step 8, only the part about asking changed. The topic and the number stayed, because they had worked.",
                "The last version has four blanks. Everything outside the brackets is what was learned by testing."
              ]
            },
            practice: {
              text: "Now we improve one together. The initial prompt is *Write a post about our bake sale.* Do each step yourself, then compare.",
              steps: [
                { task: "**Find what is missing.** Read it as a stranger and write down at least four questions.", answer: "For example: When and where is it? What is the money for? Where will the post appear? Who should come? How long may it be?" },
                { task: "**Add context.** Answer your questions in two or three sentences.", answer: "For example: *The bake sale is on Saturday from 10 to 1 in front of the library. We're collecting money for new basketballs. The post is for our neighborhood group, mostly parents.*" },
                { task: "**Define the output.** Length, form, and what must be in it.", answer: "For example: *Write at most 60 words. The day, the time and the place must be in the first sentence.*" },
                { task: "**Evaluate this result:** *Saturday from 10 to 1, join us in front of the library! Our amazing bakers have prepared 20 kinds of cake, and every cent goes to new basketballs for the kids. Don't miss this unforgettable event!* What is good, and what isn't?", answer: "The day, time and place are right at the start, and the reason is there. But the \"20 kinds of cake\" are invented, and *amazing* and *unforgettable* sound like an advertisement." },
                { task: "**Improve the prompt again.** Which two sentences would you add, and which one first?", answer: "First: *Use only facts I gave you.* A wrong promise is worse than a stiff style. Test it, then add: *Write like a neighbor. No words like amazing or unforgettable.*" },
                { task: "**Make it a tool.** Which parts become blanks?", answer: "[EVENT], [DAY AND TIME], [PLACE], [PURPOSE] and [READERS]. The length, the rule about facts and the style stay as they are." }
              ]
            },
            exercise: {
              kind: "written",
              task: [
                "Take one of these basic prompts and turn it into a detailed, effective instruction:",
                "- *Help me study.*\n- *Give me a recipe.*\n- *Write something for our channel.*\n- *Teach me to draw.*",
                "Write down: the questions a stranger would ask, your improved prompt, what you saw when you tested it, and your final version with at least two blanks in [CAPITALS]. If you can't use an AI tool, give your prompt to a person, ask them to follow it exactly, and write down where they got stuck."
              ],
              minWords: 100,
              checklist: [
                "I wrote down at least three questions a stranger would ask",
                "My improved prompt answers them",
                "It says what the answer should look like",
                "I tested it and wrote down one thing that wasn't right yet",
                "The final version changes that one thing",
                "At least two parts are blanks, so I can use the prompt again"
              ],
              hints: [
                "Stuck at the questions? Go through who, what, when, how long and what for.",
                "After the test, finish this sentence: \"The answer was ..., because my prompt didn't say ...\" The second half is your next change."
              ],
              sample: [
                "**Basic prompt:** Give me a recipe.",
                "**Questions:** For how many people? What is in the kitchen? How much time is there? Can the cook already do anything?",
                "**Improved:** *Give me a dinner recipe for 4 people. We have rice, eggs, carrots and frozen peas. I'm 13 and can use the stove, but I've never made a sauce. It should take 30 minutes. List the ingredients first, then numbered steps.*",
                "**Test:** The recipe was fine, but it used soy sauce and ginger, and we have neither. My prompt didn't say that I can't go shopping.",
                "**Final version:** *Give me a [MEAL] recipe for [NUMBER] people. Use only these ingredients, plus salt, pepper and oil: [INGREDIENTS]. I'm a beginner. It should take [MINUTES] minutes. List the ingredients first, then numbered steps. If a step can be dangerous, warn me.*"
              ]
            },
            quiz: [
              {
                ask: "You tested your prompt and three things are wrong with the answer. What now?",
                options: [
                  { text: "Change one thing in the prompt and test again", right: true, why: "Then you know which change helped. Start with the problem that matters most." },
                  { text: "Rewrite the whole prompt", why: "You may lose the parts that worked, and you won't learn what caused the problem." },
                  { text: "Send the same prompt again and hope", why: "The answer may look different, but the gap in the prompt is still there." }
                ]
              },
              {
                ask: "What is the difference between a follow-up and improving the prompt?",
                options: [
                  { text: "There is none", why: "Both help, but only one of them still helps you next week." },
                  { text: "A follow-up is only for long chats", why: "You can use one after the very first answer." },
                  { text: "A follow-up repairs this answer, a better prompt repairs all later ones too", right: true, why: "For something you do once, a follow-up is enough. For something you do often, repair the prompt." }
                ]
              },
              {
                ask: "Which part of this prompt should become a blank? \"Quiz me about photosynthesis. Ask one question at a time.\"",
                options: [
                  { text: "one question at a time", why: "That is what makes the prompt work. It should stay the same every time." },
                  { text: "photosynthesis", right: true, why: "The topic changes with every test, and the way of asking stays." },
                  { text: "Quiz me", why: "Without it, the prompt no longer says what to do." }
                ]
              }
            ],
            project: {
              title: "A prompt that others can use",
              brief: ["Build one prompt that solves a problem for your class, your family or your team. It is finished when somebody else gets a good result with it and you didn't have to explain anything."],
              steps: [
                "Ask three people what they often do where an AI could help. Choose one thing.",
                "Write the initial prompt and the questions a stranger would ask.",
                "Create a new prompt in the [AI Prompt Toolkit](#/toolkit) and fill the four parts.",
                "Test it at least three times. After each test, change one thing and write it in the notes.",
                "Turn the parts that change into blanks.",
                "Give it to one of the three people and watch without helping.",
                "Repair the spot where they got stuck, then share it with everybody."
              ]
            }
          },
          // ------------------------------------------------------------ LESSON 9
          {
            id: "find-what-you-missed",
            title: "Let AI find what you missed",
            goal: "Use AI to find questions you didn't ask and mistakes you didn't see.",
            minutes: 30,
            words: ["expert", "reviewer", "critic", "questions", "unknown", "assumption", "challenge", "decision", "review", "feedback", "toolkit"],
            explain: [
              "Sometimes the problem isn't the prompt. You don't know enough about the topic to ask the right question. Two techniques help with that: one for the start of your work, one for the end.",
              "**At the start: the expert assistant.** You say what you want to reach and that you don't know the way. Then the AI asks *you*:",
              "```prompt\nI want to accomplish [GOAL], but I don't know the best way to approach it. Before giving me a solution, identify the important information you need, the decisions I must make, and the potential challenges. Ask me one important question at a time.\n```",
              "This works because the questions themselves teach you. \"Who will clean up afterwards?\" shows you a part of the job you hadn't thought about.",
              "**At the end: the critical reviewer.** You show your work and ask for problems:",
              "```prompt\nAct as a critical reviewer of my work. Analyze [WORK]. Identify mistakes, weaknesses, missing information, questionable assumptions, and opportunities for improvement. Be specific and explain your reasoning.\n```",
              "This works because AI tools tend to be polite. Ask \"Is this good?\" and you'll often hear yes. Ask for weaknesses, and you give it a different job.",
              "An **assumption** is something you believe without noticing it, for example that everybody has a printer at home. These are hard to find alone, because to you they look like facts.",
              "Stay the boss in both techniques. The AI doesn't know your town, your team or your rules. It suggests, and you decide. A reviewer who is told to find problems will always find some, so not every point deserves a change.",
              "Both prompts are in the toolkit, ready to fill in: [AI expert assistant](#/toolkit/expert-assistant) and [Critical reviewer](#/toolkit/critical-reviewer)."
            ],
            demo: {
              text: [
                "Somebody wants to organize a charity run at school and has never done it before. They send the expert assistant prompt with this goal. This is how the conversation could go:",
                "> **AI:** First question: is there already a date and a person at school who has to allow it?",
                "> **Student:** No date yet. I think the principal has to allow it.",
                "> **AI:** Then that comes first, because everything else depends on it. Second question: where would people run? On the school grounds or on public streets?",
                "> **Student:** I thought through the park next to the school. Is that a problem?",
                "> **AI:** It can be. A public park may need permission from the town, and that can take weeks. On the school grounds you'd need only the principal. Which matters more to you: the nicer route or an earlier date?",
                "> **Student:** The earlier date. Then we run on the school grounds."
              ],
              notes: [
                "The student never asked about permits. The question about the route brought it up.",
                "The AI explained the choice, and the student made it. That is a *decision I must make* from the prompt.",
                "One question at a time kept it easy. Every answer changed what was asked next.",
                "\"May need permission\" isn't a fact about this town. The student still has to call and ask."
              ]
            },
            practice: {
              text: [
                "Now the reviewer. This is a student's plan for a babysitting flyer:",
                "> **Babysitting!** I'm great with kids and always on time. $8 per hour. Text me any time. I'll put the flyer up in the supermarket on Monday."
              ],
              steps: [
                { task: "Be the reviewer first. Find one thing that is missing and one assumption.", answer: "Missing: how old the student is, which days work and how to reach them, because there is no contact on it. Assumption: that the supermarket allows flyers, and that parents trust somebody they've never met." },
                { task: "The AI reviewer says: *\"I'm great with kids\" is a claim without proof. Parents may not believe it.* Do you agree? What could you change?", answer: "It's a fair point. Something that can be checked is stronger, such as *I've looked after my two cousins for a year* or *I took a first aid course*." },
                { task: "It also says: *$8 is too low. Raise it to $15.* What do you do with that?", answer: "Check it. The AI doesn't know the prices in your town. Ask two parents and another babysitter before you decide." },
                { task: "And: *Add your full name, address and a photo, so parents trust you more.*", answer: "Disagree. A public flyer is seen by strangers. A first name and a contact that a parent manages are enough. A good reason for trust is a person who can recommend you." },
                { task: "You now have three points: one you agree with, one to check and one you reject. Why is it useful to sort them like this?", answer: "You stay in charge. If you follow every point, you end up with the AI's flyer. If you follow none, you didn't need the review." }
              ]
            },
            exercise: {
              kind: "written",
              task: [
                "Use one of the two techniques on something real.",
                "**Expert assistant:** choose a goal you don't know how to reach. Answer at least four questions. Then write down which question surprised you, what you decided and what you still have to find out.",
                "**Critical reviewer:** take a text, plan or piece of code you made. Sort at least three points of the review into agree, check and disagree, each with a reason.",
                "No AI tool at hand? Ask a person to play the role. Show them the prompt first."
              ],
              minWords: 80,
              checklist: [
                "I said what my goal or my work was",
                "I named at least one thing I hadn't thought of before",
                "I made at least one decision myself and gave a reason",
                "I wrote down what has to be checked outside the chat",
                "There are no private details about other people in it"
              ],
              hints: [
                "For the expert assistant, a goal with other people in it works well, such as an event, a trip or a team project.",
                "For the reviewer, ask about every point: is it true, does it matter, and can I do something about it?"
              ],
              sample: [
                "I used the critical reviewer on the plan for my 2-minute talk about sleep.",
                "**Agree:** it said I open with three numbers in a row and nobody can remember them. That's right. I'll keep only one.",
                "**Check:** it said my sentence \"teenagers need 9 hours\" is too exact. I looked at the page of a children's hospital, which gives a range of 8 to 10 hours. I changed it.",
                "**Disagree:** it wanted me to add a part about sleep medicine. That doesn't belong in a talk for my class, and I know nothing about it.",
                "I hadn't noticed that I never say what people should do tonight. That was the most useful point, and now it's my last sentence."
              ]
            },
            quiz: [
              {
                ask: "When is the expert assistant the better choice?",
                options: [
                  { text: "When your work is finished and you want it checked", why: "That is the job of the critical reviewer." },
                  { text: "When you know your goal but not the way there", right: true, why: "Its questions show you which decisions and problems are waiting." },
                  { text: "When you need one quick fact", why: "Then ask directly. A round of questions would only slow you down." }
                ]
              },
              {
                ask: "Why does \"Act as a critical reviewer\" get you more than \"Is this good?\"",
                options: [
                  { text: "It asks for problems, so the AI doesn't simply praise you", right: true, why: "Many AI tools lean toward agreeing. The role and the list of things to look for turn that around." },
                  { text: "It turns the AI into a real expert", why: "It changes what the AI looks for. It doesn't add knowledge, so the points can still be wrong." },
                  { text: "It is longer, and longer prompts are better", why: "The length doesn't do it. The clear job does." }
                ]
              },
              {
                ask: "The reviewer lists nine problems. What do you do?",
                options: [
                  { text: "Fix all nine, to be safe", why: "Some points may be wrong or unimportant, and some would make the work less yours." },
                  { text: "Ignore the list, because nine is too many", why: "There may be one point in it that saves your work." },
                  { text: "Sort them into agree, check and disagree", right: true, why: "You use what helps, look up what you're unsure about and can say why you left out the rest." }
                ]
              }
            ],
            project: {
              title: "Your personal prompt collection",
              brief: ["Leave this course with a set of prompts that is really yours: tested, changed for your life and saved in one place. You can keep adding to it long after the last lesson."],
              steps: [
                "Open the [AI Prompt Toolkit](#/toolkit) and test five prompts from at least three categories. Tick each one as tested.",
                "Write a note for each: what came out well, and what didn't?",
                "Mark your favorites with the star.",
                "Customize three prompts and save them to My prompts, each with a name you'll recognize.",
                "Write two prompts of your own with the eight steps.",
                "Make a category that fits your life, such as *Our channel* or *Training*.",
                "Download a backup in the [Settings](#/settings), so your collection doesn't get lost.",
                "Show one prompt to a friend and teach them why it works."
              ]
            }
          },
          // ------------------------------------------------------------ LESSON 10
          {
            id: "prompt-systems",
            title: "Build a prompt system",
            goal: "Combine examples, steps and fixed formats into prompts you can use again and again.",
            minutes: 45,
            words: ["few-shot", "template", "decomposition", "structured", "output", "system", "chain", "multimodal", "photo", "compare", "models", "advanced", "reusable"],
            explain: [
              "One prompt solves one task. A **prompt system** is a set of prompts that work together: each one has a clear job, and the answer of one goes into the next. These techniques are the parts.",
              "**Few-shot prompting** means showing a few examples of input and output before you give the real task. The AI copies the pattern. Two to five examples are usually enough, and they should be different from each other.",
              "**Task decomposition** means cutting a big task into small ones. **Multi-step prompting** runs them one after the other, and you check in between. A mistake in step 1 is cheap to fix before step 2 has used it.",
              "**Structured output** means a fixed shape, such as a table with exactly four columns or a list where every line looks the same. You need it when a person or a program has to use the answer without rewriting it.",
              "**Self-evaluation** adds a check: \"Compare your answer with these three criteria and fix what fails.\" It finds some mistakes, so it's a filter before your own check, never a replacement for it.",
              "**Templates** are prompts with blanks. **Multimodal prompting** uses more than text, for example a photo of your sketch or a recording. Say what to look at: \"Read only the labels on the left side.\"",
              "**Comparing models:** give the same prompt to two AI tools and judge both answers by the same criteria. One test proves little, because chance plays a part. Three different tasks tell you more. The [AI Tools](#/tools) page helps you choose."
            ],
            demo: {
              text: [
                "A school team gets feedback after every event and wants to know what to change. One big prompt gave a nice, useless summary. So they built a system with three steps.",
                "**Prompt 1 sorts, with examples (few-shot) and a fixed format:**",
                "```prompt\nSort each comment into one line: topic | good or bad | the comment in five words.\n\nExamples:\n\"The music was way too loud\" -> sound | bad | music was too loud\n\"Loved the photo wall!\" -> decoration | good | photo wall was loved\n\"Food ran out at 7\" -> food | bad | food ran out early\n\nComments: [COMMENTS]\n```",
                "**A person checks** ten of the lines against the original comments.",
                "**Prompt 2 counts and chooses:**",
                "```prompt\nHere is a sorted list: [SORTED LIST]\nWhich three topics have the most \"bad\" lines? Show the number and one original comment for each. Don't suggest anything yet.\n```",
                "**Prompt 3 suggests:**",
                "```prompt\nThese are our three biggest problems: [PROBLEMS]\nSuggest one change for each that costs less than $20. Then check your list: does every change fit its problem, and could five students do it in one afternoon? Replace those that don't.\n```"
              ],
              notes: [
                "The examples in prompt 1 are all different: one is short, one is happy, one has a time in it.",
                "\"Don't suggest anything yet\" keeps prompt 2 on its job.",
                "The human check sits right after step 1, because everything else builds on it. Counting can go wrong too, so count one topic yourself.",
                "Next month they only paste new comments. The system stays the same."
              ]
            },
            practice: {
              text: "Your video team wants a system that turns one idea into a finished video description. Plan it together.",
              steps: [
                { task: "Cut the job into three or four small steps. What is the result of each?", answer: "For example: 1. facts about the video as a list, 2. three opening sentences to choose from, 3. the full description, 4. a check against the facts." },
                { task: "Step 2 should sound like your channel. Which technique helps, and what do you need for it?", answer: "Few-shot prompting. You need three openings from your own past videos that worked well. Your examples teach the style better than \"make it cool\"." },
                { task: "Write the output format for step 1, so that step 3 can use it.", answer: "For example: *Title | length | what happens | who is in it (first names only if they agreed) | link.* One line, always in this order." },
                { task: "Where do you put a human check?", answer: "After step 1, because wrong facts would go into everything else, and before publishing. Choosing the opening in step 2 is a human decision as well." },
                { task: "You want to use a screenshot of the video. What do you write with it?", answer: "Say what the picture is and what to look at. For example: *This is the thumbnail. Describe only what a viewer sees first.* And check that nobody is in it who didn't agree." },
                { task: "How would you find out which of two AI tools does step 3 better?", answer: "Take three different videos, use the same prompt in both, hide which text comes from which tool, and let two people judge with the same criteria." }
              ]
            },
            exercise: {
              kind: "written",
              task: [
                "Design a reusable prompt system for something that comes back again and again, for example weekly planning, studying a chapter, replying to messages or preparing a video.",
                "It needs at least three prompts. Use few-shot examples in one of them, a fixed output format in one, and a self-check in one. Mark the blanks in [CAPITALS], and say where a person checks."
              ],
              minWords: 150,
              checklist: [
                "There are at least three prompts, and each has one job",
                "The result of one prompt is used in the next",
                "One prompt has two or more different examples",
                "One prompt sets an exact output format",
                "One prompt lets the AI check its answer against criteria",
                "I marked where a person has to check, and why there"
              ],
              hints: [
                "Write down how you do the job by hand today. Every step where you stop and think could be one prompt.",
                "To find the place for the human check, ask: which mistake would spoil everything after it?"
              ],
              sample: [
                "**My system: studying one chapter**",
                "**Prompt 1, key points (fixed format):** *Read this chapter: [TEXT]. List the 8 most important terms. Use exactly this form, one per line: term | explanation in under 12 words | page.*",
                "**I check:** I compare all 8 with the book, because the questions are built on them.",
                "**Prompt 2, questions (few-shot):** *Make one question for each line of this list: [LIST]. Ask about understanding. Examples: \"photosynthesis\" -> \"Why would a plant in a dark room die, even with water?\" and \"erosion\" -> \"Why is the river brown after heavy rain?\" Don't show answers.*",
                "**Prompt 3, test (self-check):** *Ask me these questions one at a time: [QUESTIONS]. After my answer, compare it with the list: [LIST]. Before you reply, check that your correction agrees with the list. If the list doesn't say it, tell me you're not sure.*",
                "For the next chapter I only change the text in prompt 1."
              ]
            },
            quiz: [
              {
                ask: "Your AI sorts messages well, but writes the result differently each time. What helps most?",
                options: [
                  { text: "Asking more politely", why: "Politeness doesn't tell it which form you need." },
                  { text: "Two or three examples in exactly the form you want", right: true, why: "Examples show the pattern, and it follows them. Name the format as well." },
                  { text: "Putting all messages into one longer prompt", why: "More input doesn't make the form more regular." }
                ]
              },
              {
                ask: "Where is a human check worth the most in a chain of prompts?",
                options: [
                  { text: "Early, where later steps build on the result", right: true, why: "A mistake there travels through everything. Look at the end result too." },
                  { text: "Only at the very end", why: "Then you may have to repeat all steps because of one early mistake." },
                  { text: "Nowhere, if the AI checks itself", why: "Self-checks miss mistakes, sometimes the same ones it made before." }
                ]
              },
              {
                ask: "You compare two AI tools with one question, and tool A wins. What do you know?",
                options: [
                  { text: "Tool A is better", why: "Chance plays a part in every answer. Next time it could be the other way around." },
                  { text: "Comparing is useless", why: "It's useful if you use several tasks and the same criteria." },
                  { text: "A was better this once, so test more tasks", right: true, why: "Use tasks you really have. The best tool for code may not be the best for your letters." }
                ]
              }
            ],
            project: {
              title: "Your reusable prompt system",
              brief: ["Build the system you designed, test it with real material and give it to somebody else. A system is finished when it works for another person with other material."],
              steps: [
                "Save each prompt in the [AI Prompt Toolkit](#/toolkit), in a category of its own, numbered in order.",
                "Run the whole chain once with real material. Write down what goes wrong at each step.",
                "Improve the weakest prompt first.",
                "Run it with two other inputs, one of them difficult, such as very short or messy text.",
                "Try one step in a second AI tool and compare with the same criteria.",
                "Write half a page of instructions: order, blanks, and where to check.",
                "Let somebody else use it without your help, and fix what confused them."
              ]
            }
          }
        ]
      },
      {
        title: "Creative intelligence",
        level: "Intermediate",
        lessons: [
          // ------------------------------------------------------------ LESSON 11
          {
            id: "creative-thinking",
            title: "Find original ideas",
            goal: "Use AI to get past the obvious ideas and keep the choice yourself.",
            minutes: 40,
            words: ["creative", "idea", "brainstorm", "original", "combine", "invention", "product", "story", "assumption", "alternative", "solution"],
            explain: [
              "Ask an AI for ideas and you often get the ones everybody gets. That makes sense: it was trained to find what is likely, and original ideas are unlikely. So you need techniques that push it off the main road.",
              "**Start with a real problem.** \"An app idea\" is empty. \"My neighbor forgets when the recycling is collected\" is a start. Watch people for a day and write down what annoys them.",
              "**Think first, then ask.** Write your own ten ideas before you open the AI. Once you've read its ideas, it's hard to think of others.",
              "Then use the AI to stretch your list:",
              "- **Quantity:** ask for 20, and throw away the first five.\n- **Strange combinations:** \"What would this look like if a zoo ran it?\"\n- **Turned around:** \"How could we make the problem worse?\" Then reverse each answer.\n- **Challenged assumptions:** \"What does everybody take for granted here? What if it weren't true?\"\n- **Limits:** \"It may cost nothing and must work without electricity.\"",
              "**Choose with criteria.** Would someone use it? Can you test it this week? Is it different from what exists? You decide, because you know the people it's for.",
              "In stories and design it works the same way. The AI can offer ten endings or five moods. The one that fits your story comes from what *you* want to say. If you use a living artist's style or somebody's character, you're copying, even if the AI did the drawing."
            ],
            demo: {
              text: [
                "The problem: *In our street, tools are bought, used once and then lie around for years.*",
                "**Own ideas first:** a shared shed, a list in a group chat, a rental shop.",
                "**The AI's first five:** a sharing app, a website, a tool library, a Facebook group, a neighborhood fair. All fine, and all known already.",
                "**Challenged assumptions:**",
                "```prompt\nProblem: people in our street buy tools they use once.\nList six things everybody takes for granted about this problem. For each one, ask: what if it weren't true? Give me one idea that comes out of it. No apps and no websites.\n```",
                "> **Taken for granted:** people need the *tool*. **What if not?** They need the *hole in the wall*. **Idea:** one Saturday a month, two neighbors with a drill walk down the street and do all the small jobs. Others bring cake."
              ],
              notes: [
                "\"No apps and no websites\" removed the usual answers.",
                "The idea changes the question from \"Who owns the drill?\" to \"Who drills?\"",
                "It can be tested next month with one note in each mailbox. You need no money.",
                "The person still has to ask: would our neighbors like that? Is it safe? Who is responsible if a pipe is hit?"
              ]
            },
            practice: {
              text: "The problem: *After practice, there are always lost bottles and jackets in the gym.* Work through the techniques.",
              steps: [
                { task: "Write down five ideas of your own. Don't judge them.", answer: "For example: a box at the door, name tags, a photo in the group chat, a last-person check, a fee." },
                { task: "Turn it around: how could you make people lose even *more* things?", answer: "Bad light, all bottles look the same, everybody leaves in a hurry, no fixed place for bags. Now reverse it: bright light at the bags, one color per person, two minutes for packing, a hook with a number." },
                { task: "Which assumption is hiding in \"lost bottles\"?", answer: "That everybody has to bring their own bottle. What if there were 20 team bottles that never leave the gym?" },
                { task: "Combine it with something from another world, such as an airport.", answer: "A baggage carousel becomes a line of hooks at the exit that everyone has to walk past. You see your jacket on the way out." },
                { task: "Choose one idea with three questions: would people use it, can we test it this week, is it better than a box?", answer: "The hooks at the exit pass all three. Tape and ten hooks are enough for a test. Count the lost things for two weeks before and after." }
              ]
            },
            exercise: {
              kind: "written",
              task: [
                "Pick a small, real problem that you've seen yourself. Write down:",
                "1. The problem, and who has it\n2. At least five ideas of your own, before using AI\n3. Two techniques from this lesson and the best idea from each, with the prompt you used\n4. Your choice, the reason, and how you could test it within a week",
                "Without an AI tool, use the techniques on your own or with a friend."
              ],
              minWords: 130,
              checklist: [
                "I've seen the problem myself or somebody told me about it",
                "My own ideas came first",
                "I used two different techniques",
                "I chose with reasons, and the reasons aren't \"the AI said so\"",
                "My test fits into one week and has something I can count"
              ],
              hints: [
                "Look for problems that people have stopped noticing: queues, things that are always missing, questions that are asked every day.",
                "If all ideas sound alike, forbid the most common word in them and try again."
              ],
              sample: [
                "**Problem:** New kids in our class sit alone at lunch in the first weeks. I saw it twice this year.",
                "**My ideas:** a buddy, a welcome card, a lunch table with games, a tour, a class photo with names.",
                "**Turned around** (*How could we make it harder to join in?*): fixed groups and fixed seats. Reversed: on Mondays, the seat is on the back of a playing card.",
                "**Challenged assumption** (*List what everybody takes for granted about new students*): that they need help. What if they are the ones who help? The new kid runs the game table for a week, so everybody comes to them.",
                "**My choice:** the game table. It gives a reason to talk, and nobody has to be brave. **Test:** five lunch breaks with two card games. I count how many people sit there, and I ask the new kid on Friday if they'd do it again. An adult at school should agree first."
              ]
            },
            quiz: [
              {
                ask: "Why should you write your own ideas first?",
                options: [
                  { text: "AI ideas are always bad", why: "Some are very useful. The order is what matters." },
                  { text: "Because it is forbidden to start with AI", why: "It's allowed. It just narrows what you'll think of." },
                  { text: "After reading other ideas, it's harder to think of different ones", right: true, why: "The first ideas you see pull your thoughts in their direction." }
                ]
              },
              {
                ask: "The AI's ideas are all apps. What do you do?",
                options: [
                  { text: "Forbid apps and ask again", right: true, why: "A limit closes the usual road, so it has to look for another one." },
                  { text: "Take the best app", why: "Perhaps an app is right, but you haven't seen any other kind of solution yet." },
                  { text: "Ask for more ideas in the same way", why: "You'll probably get more apps." }
                ]
              },
              {
                ask: "Who should choose the final idea?",
                options: [
                  { text: "The AI, because it's neutral", why: "It repeats what its training text preferred, and it doesn't know your people." },
                  { text: "You, with criteria and a small test", right: true, why: "You know who it's for, and the test shows if you're right." },
                  { text: "Whoever speaks loudest", why: "Criteria that everybody can see make it fair." }
                ]
              }
            ],
            project: {
              title: "An original solution to a real problem",
              brief: ["Find a real problem near you and develop your own solution with AI-assisted brainstorming. At the end you have something you tested with real people."],
              steps: [
                "Watch or ask people for two days and write down five problems.",
                "Choose one and describe it in two sentences: who has it, and when?",
                "Write ten ideas of your own.",
                "Use three techniques with an AI and keep the prompts.",
                "Choose one idea with at least three criteria. Write down why the others lost.",
                "Look up if it exists already. What would be different about yours?",
                "Make the simplest version you can test, and test it with three people.",
                "Write down what you changed after the test."
              ]
            }
          }
        ]
      },
      {
        title: "AI for research",
        level: "Intermediate",
        lessons: [
          // ------------------------------------------------------------ LESSON 12
          {
            id: "learn-with-ai",
            title: "Learn faster with AI",
            goal: "Use AI as a tutor and keep the thinking yourself.",
            minutes: 30,
            words: ["tutor", "learn", "hint", "quiz", "homework", "school", "memory", "study"],
            explain: [
              "You learn by doing the hard part yourself. If AI writes the essay or solves the problem, the work is finished and you can do no more than you could before.",
              "Try first, even if you only get halfway. Then you know exactly where you are stuck, and you can ask about that spot.",
              "Ask for a hint, not for the solution. If one hint isn't enough, ask for the next.",
              "Let the AI question you. Ten questions about a chapter show you what you know much better than reading it again.",
              "Explain the idea in your own words and ask what is missing or wrong. If you can't explain it, that is the part to work on.",
              "Follow the rules of your school or course about AI. If you used it, say how."
            ],
            demo: {
              before: {
                title: "It does the work",
                text: [
                  "```prompt\nSolve this: A jacket costs $80. It is 25% off. What do I pay?\n```",
                  "> You pay $60.",
                  "You have an answer and still don't know how to do the next one."
                ]
              },
              after: {
                title: "You do the work",
                text: [
                  "```prompt\nA jacket costs $80 and is 25% off. I think I have to divide 80 by 25, but that gives 3.2, which looks wrong. Don't tell me the answer. Give me one hint.\n```",
                  "> Good that you noticed 3.2 can't be right. Think of 25% as a part of the whole price: how many times does 25 fit into 100?",
                  "Four times. So 25% is a quarter, a quarter of 80 is 20, and you pay $60."
                ]
              },
              notes: [
                "The second prompt shows what you tried. That lets the AI answer your mistake.",
                "\"Don't tell me the answer\" is important. Without it, most tools simply solve the problem.",
                "Tutors make mistakes too. Check the result: a quarter off means you pay three quarters, and three times 20 is 60."
              ]
            },
            practice: {
              text: "Go through one round of learning with an AI tutor. The topic here is why we have seasons. You can take your own topic instead.",
              steps: [
                { task: "Without looking anything up, write down in two sentences why it is warmer in summer than in winter.", answer: "Many people write that the Earth is closer to the Sun in summer. That's a common mistake. In fact, the Earth is closest to the Sun in early January, when it is winter in the north." },
                { task: "Write a prompt that asks for feedback on your explanation, without getting the full answer.", answer: "```prompt\nHere is my explanation of why we have seasons: [your two sentences]. Tell me which part is wrong or missing. Don't give me the full explanation yet. Ask me a question that helps me find it.\n```" },
                { task: "The AI asks: *When it is summer in Europe, which season is it in Australia?* What does that tell you?", answer: "It is winter there. Both are on the same planet at the same distance from the Sun, so the distance can't be the reason." },
                { task: "Look up the real reason in a book or an encyclopedia, then explain it again in your own words.", answer: "The Earth's axis is tilted. In summer, your half leans toward the Sun, so the light falls more steeply and the days are longer. Half a year later, the other half leans toward the Sun." },
                { task: "Ask for a test: five questions, from easy to hard, one at a time. When should you do it?", answer: "Tomorrow is better than right now. If you still know it after a night, it has stayed." }
              ]
            },
            exercise: {
              kind: "written",
              task: [
                "Take something you learned in the last two weeks: at school, in a course here, in a sport, or with an instrument.",
                "Explain it from memory, as if to a friend who has never heard of it. Don't look anything up while you write. Under it, add a list called *Not sure* with everything you couldn't explain well."
              ],
              minWords: 70,
              checklist: [
                "I wrote it without looking anything up",
                "A friend could follow it, because I explained every special word",
                "I gave an example",
                "My *Not sure* list has at least two honest points",
                "I checked those points afterwards and know the answers now"
              ],
              hints: [
                "Choose something small. One rule of a game or one kind of sum is enough.",
                "Write as you would talk: what it is, how it works, and one example."
              ],
              sample: [
                "In badminton, the serve has to go diagonally into the box across the net. You hit the shuttle from below, and your racket has to be under your waist. If your score is an even number, you serve from the right side, and with an odd number from the left. For example, at 4 to 3 I serve from the right. Beginners often serve too high, so the other player can smash it back at once.",
                "**Not sure**\n- Does the height rule talk about the waist or a fixed height?\n- May the shuttle touch the net on a serve?",
                "I looked both up: many tournaments use a fixed height of 1.15 meters, and a serve that touches the net and lands in the right box is good."
              ]
            },
            quiz: [
              {
                ask: "Which way of using AI builds your skill the most?",
                options: [
                  { text: "Letting it write the finished work", why: "The work gets done, but you didn't practice anything." },
                  { text: "Trying first, then asking for a hint", right: true, why: "You do the thinking, and the hint helps only at the spot where you're stuck." },
                  { text: "Copying the answer and reading it later", why: "Reading a solution feels easy. Finding it yourself is a different skill." }
                ]
              },
              {
                ask: "You explain an idea and get stuck in the middle. What does that mean?",
                options: [
                  { text: "You found the part you should work on", right: true, why: "This is what explaining is good for. Reading it again would have hidden the gap." },
                  { text: "The topic is too hard for you", why: "You explained half of it. Now you know which half is left." },
                  { text: "You should let AI explain it from now on", why: "Then you would hear a good explanation, but you still couldn't give one." }
                ]
              },
              {
                ask: "Your teacher allows AI for finding ideas, but not for writing the text. What do you do?",
                options: [
                  { text: "Let it write the text and change a few words", why: "That breaks the rule, and the text still isn't yours." },
                  { text: "Use it for ideas, write the text yourself, and say how you used it", right: true, why: "You stay within the rule, and nobody has to wonder." },
                  { text: "Use it for everything, because nobody will notice", why: "People often do notice, and you skip the part you were supposed to practice." }
                ]
              }
            ],
            project: {
              title: "Two weeks with a tutor",
              brief: ["Choose one skill and practice it for two weeks with AI as your tutor. Keep a short diary, so you can see at the end what changed."],
              steps: [
                "Choose something you can measure, such as solving equations, spelling Spanish words or reading music.",
                "Test yourself on day one and write down the result.",
                "Write a tutor prompt: one question at a time, hints before answers, and a small test at the end.",
                "Practice for 10 minutes a day. Write one line in your diary: what was hard today?",
                "Take the same kind of test on the last day, without any help.",
                "Write down what worked, what didn't, and one mistake the AI made."
              ]
            }
          },
          // ------------------------------------------------------------ LESSON 13
          {
            id: "research-and-check",
            title: "Research and check the facts",
            goal: "Use AI to find your way in a new topic, and prove every important claim with a real source.",
            minutes: 45,
            words: ["research", "source", "citation", "fact", "misinformation", "summary", "document", "perspective", "reliable", "evidence", "quote", "study"],
            explain: [
              "AI is useful at the start of research: it explains words, suggests questions and shows different views. It's a poor place to *end*, because an answer in a chat isn't a source.",
              "Work in this order:",
              "1. **Get an overview.** Which questions matter, and which words do experts use?\n2. **Find sources.** Use a web search, a library or an AI tool that shows links.\n3. **Open them.** Read the part you want to use.\n4. **Compare.** Do two independent sources agree?\n5. **Write down** what you know, how you know it, and what stays open.",
              "**Which source is reliable?** Ask four questions: Who wrote it, and what do they know about it? How do they know? When was it written? What do they gain if you believe it?",
              "The best source is the **original**: the study itself, the law, the museum that owns the object. A website that writes about a study can get it wrong.",
              "**Fabricated citations** are invented sources. They look perfect: a real-sounding author, a journal, a year. Check three things: does the title exist when you search for it, did this author write it, and does it say what the AI claims? A real link can also be used for something it doesn't say.",
              "**Summaries** save time but leave things out. Ask \"What did you leave out?\", and read the parts you'll quote yourself. For contested topics, ask for the strongest arguments of *each* side, not for \"the truth\"."
            ],
            demo: {
              text: [
                "Question: *Do goldfish really have a memory of three seconds?* An AI answers:",
                "> No, this is a myth. Goldfish can remember things for months. A study by Dr. Helen Marsh in the *Journal of Aquatic Minds* (2011) showed that goldfish recognized a feeding signal after five months.",
                "Now the check:",
                "| Claim | What we do | Result |\n|---|---|---|\n| The three seconds are a myth | Search two independent sources | Confirmed. Several experiments have trained goldfish over weeks. |\n| Dr. Helen Marsh, *Journal of Aquatic Minds*, 2011 | Search for the title and the journal | Not found. We invented this source for the lesson. |\n| \"After five months\" | Look for the original experiment | Can't be used until we find a real one. |"
              ],
              notes: [
                "The main claim was right and the proof was invented. Both happen in one answer, so check them separately.",
                "\"Not found\" doesn't always mean \"invented\". Search with other words before you decide, but never cite what you couldn't open.",
                "What we may write now: *Experiments show that goldfish remember things for much longer than three seconds*, with the source we really opened."
              ]
            },
            practice: {
              text: "You're preparing a short video: *Does listening to music help you study?* Go step by step.",
              steps: [
                { task: "Write a prompt for the overview that doesn't ask for a final answer.", answer: "```prompt\nI'm new to this topic: does music help people study? Which smaller questions do researchers ask about it, which words do they use, and where do they disagree? No final answer yet.\n```" },
                { task: "The AI says it depends on the kind of task and on lyrics. How does this change your search?", answer: "You can now search for something exact, such as *background music lyrics reading comprehension study*. That finds better sources than *music studying*." },
                { task: "You find: a headphone shop's blog, a university page about an experiment, and a forum post. Rate them.", answer: "The university page is strongest, because it says how they know it. The shop earns money if you believe it. The forum post is one person's experience. It could start a question, but it proves nothing." },
                { task: "The university page says: *In our test, 48 students remembered less after reading with songs in their own language.* May you say \"Music makes you study worse\"?", answer: "No. It was one test, with 48 people, about reading, with songs they understood. Say exactly that. Your claim may never be bigger than the source." },
                { task: "What do you put in the video when sources disagree?", answer: "Say so. For example: *Songs with lyrics seem to disturb reading. For other tasks, the results differ.* Being honest about open questions makes you more believable." }
              ]
            },
            exercise: {
              kind: "written",
              task: [
                "Choose a claim you've heard often, such as *We only use 10% of our brain* or one from your sport or hobby. Research it and write a fact check.",
                "It needs: the claim, at least two sources you really opened (name, author or organization, address), what each one says, why you trust it or not, and your result in one careful sentence."
              ],
              minWords: 120,
              checklist: [
                "I opened both sources myself",
                "The sources are independent, so one doesn't just repeat the other",
                "I said who is behind each source",
                "My result isn't bigger than what the sources show",
                "I said what I couldn't find out"
              ],
              hints: [
                "Look for the original: if an article mentions a study, search for the study.",
                "For your result, try words such as *in this test*, *often* or *there's no evidence that*."
              ],
              sample: [
                "**Claim:** Lightning never strikes the same place twice.",
                "**Source 1:** The website of the US National Weather Service, weather.gov, has a page about lightning myths. It says lightning often hits the same place, especially tall, pointed things standing alone. I trust it because weather and warnings are their job.",
                "**Source 2:** An article by a science museum about the Empire State Building. It says the building is hit about 20 times or more in a year. The museum doesn't sell anything here, and the building's height fits what source 1 explains.",
                "**Result:** The claim is wrong. Tall objects can be hit many times, even in one year.",
                "**Not found out:** how often the same spot on flat ground is hit. Neither source says anything about it. I first asked an AI, and it gave me a newspaper article from 1998 that I couldn't find, so I didn't use it."
              ]
            },
            quiz: [
              {
                ask: "An AI gives you a perfect-looking source: author, journal, year. What is the first step?",
                options: [
                  { text: "Copy it into your list of sources", why: "If it's invented, your work now has a false source with your name on it." },
                  { text: "Search for the title and open it", right: true, why: "Only then do you know that it exists. After that, check that it says what the AI claims." },
                  { text: "Ask the same AI if it is real", why: "It may confirm its own invention. You need something outside the chat." }
                ]
              },
              {
                ask: "Two websites say the same thing. Is it confirmed?",
                options: [
                  { text: "Only if they don't copy from each other", right: true, why: "Many pages repeat one source. Follow both back to where the information first came from." },
                  { text: "Yes, two are always enough", why: "Two copies of one mistake are still one mistake." },
                  { text: "No, you need at least ten", why: "One strong original can be worth more than ten copies." }
                ]
              },
              {
                ask: "A study tested 30 swimmers. Which sentence is fair?",
                options: [
                  { text: "Science has proven that all athletes profit", why: "The study only looked at 30 swimmers. This claim is much bigger." },
                  { text: "Studies are useless", why: "A small study tells you something, as long as you say how small it was." },
                  { text: "In a test with 30 swimmers, it helped", right: true, why: "Readers can see how far the evidence goes." }
                ]
              }
            ],
            project: {
              title: "Research something you know nothing about",
              brief: ["Choose a topic that is completely new to you. Use AI to find your way in, and check the important claims with original sources. The result is a two-page report or a short video that an expert wouldn't laugh at."],
              steps: [
                "Choose the topic and write down what you believe about it now.",
                "Get an overview with the *Deep research* prompt from the [AI Prompt Toolkit](#/toolkit/deep-research).",
                "Write three questions you want to answer.",
                "Find at least four sources, one of them an original.",
                "Make a table: claim, source, what it really says, confirmed or not.",
                "Show at least two different views on one question.",
                "Write the report. Separate what is known from what is uncertain.",
                "Compare it with what you believed at the start."
              ]
            }
          }
        ]
      },
      {
        title: "AI for productivity",
        level: "Intermediate",
        lessons: [
          // ------------------------------------------------------------ LESSON 14
          {
            id: "everyday-work",
            title: "Save time on everyday work",
            goal: "Improve a task you do often, and measure if AI really helps.",
            minutes: 35,
            words: ["productivity", "planning", "organize", "summarize", "document", "email", "message", "task", "workflow", "time", "routine", "notes"],
            explain: [
              "AI can help with work that repeats: sorting notes, planning a week, shortening a long document, drafting a message. The gain is real only if checking and fixing takes less time than doing it yourself.",
              "Use this test before you hand something over:",
              "| Question | Good for AI | Better by yourself |\n|---|---|---|\n| Does it come back often? | Every week | Once a year |\n| Can I check it fast? | I see mistakes at once | I'd have to do it all again |\n| What if it's wrong? | A bit annoying | Somebody gets hurt or loses money |\n| Does it need my voice? | A list, a table | An apology to a friend |",
              "**Writing:** let it draft from your bullet points, then make it sound like you. **Documents:** ask exact questions, such as \"Which dates are in here?\", and ask for the page, so you can check. **Planning:** give fixed times and real durations. **Messages:** say who it goes to and what should happen after they read it.",
              "Look at the whole **workflow**, which is the chain of steps from start to finish. Often one step costs most of the time. Making a fast step faster changes almost nothing.",
              "**Measure it.** Write down the minutes before and after, with the checking included. If you don't win any time after three tries, stop. Leaving out a step you don't need is even better than speeding it up."
            ],
            demo: {
              text: [
                "Mina writes the minutes for the student council. This is the old workflow:",
                "| Step | Minutes |\n|---|---|\n| 1. Take notes by hand | during the meeting |\n| 2. Type them up | 35 |\n| 3. Find out who does what | 20 |\n| 4. Write the message to everybody | 15 |\n| **Total** | **70** |",
                "Step 2 is the biggest. Mina now types short notes in the meeting and uses one prompt afterwards:",
                "```prompt\nTurn my notes into minutes. Notes: [NOTES]\nFormat: 1. Decisions, 2. Tasks as a table with task, person, date, 3. Open questions.\nUse only what is in the notes. If a task has no person or date, write MISSING. Don't guess.\n```",
                "| New step | Minutes |\n|---|---|\n| Clean up the notes and take out private things | 5 |\n| Run the prompt | 1 |\n| Compare with the notes, ask about MISSING | 12 |\n| Send | 2 |\n| **Total** | **20** |"
              ],
              notes: [
                "\"Write MISSING, don't guess\" is the most useful line. Without it, the AI could give a task to the wrong person.",
                "12 of the 20 minutes are checking. That's normal, and it has to be counted.",
                "Mina wins 50 minutes every week. The first two tries took longer, because the prompt had to be repaired."
              ]
            },
            practice: {
              text: "Tariq answers questions for the swimming club. Every week, about 15 parents write, mostly with the same questions about times, prices and lost things. It takes him two hours.",
              steps: [
                { task: "What would you look at first, before any AI?", answer: "Which questions come again and again. If 10 of 15 ask about the times, a clear notice on the website could remove most of the messages. Leaving out work beats doing it faster." },
                { task: "Five messages are left. Which can AI help with, and which not?", answer: "Prices and lost things are easy to draft. A complaint about a trainer isn't. That needs a person who listens." },
                { task: "What must the AI get, so it doesn't invent times or prices?", answer: "The current list of times and prices, and the rule: *Use only this list. If the answer isn't in it, write \"I'll ask and get back to you.\"*" },
                { task: "What has to be removed before pasting a parent's message?", answer: "Names, phone numbers, and everything about a child's health. The question itself is enough." },
                { task: "How does Tariq find out if it's worth it?", answer: "He writes down the minutes for three weeks, with checking, and counts how many parents have to ask again. Fast but wrong answers cause more messages." }
              ]
            },
            exercise: {
              kind: "written",
              task: [
                "Choose something you do at least once a week. Write down the old workflow with minutes for each step, find the step that costs the most, and design a better one.",
                "Include one prompt, what you check, what you leave to yourself, and how you'll measure if it's better."
              ],
              minWords: 120,
              checklist: [
                "The old workflow has at least three steps with minutes",
                "I improved the step that costs the most, or removed it",
                "The prompt tells the AI what to do when information is missing",
                "Checking is part of the new time",
                "I named one thing I'll keep doing myself, with a reason"
              ],
              hints: [
                "If you don't know the minutes, do the task once with a timer.",
                "Ask about each step: what would happen if I simply left it out?"
              ],
              sample: [
                "**Task:** planning my week, every Sunday.",
                "**Old:** collect homework from four places (15 min), put it in order (10), write it into the calendar (10), change it on Tuesday because it didn't fit (15). Total 50.",
                "**The biggest steps** are collecting and changing. From now on I write homework in one note, so collecting takes 2 minutes. That needs no AI.",
                "**Prompt:** *Plan my week. Tasks with my own time estimates: [TASKS]. Fixed times: [FIXED]. No more than 90 minutes of homework a day, Friday free. If it doesn't fit, don't squeeze it in. Tell me what is too much.*",
                "**I check** that every task and every fixed time is in it. **I decide** what to drop, because only I know which teacher checks what.",
                "**New:** about 15 minutes. I'll measure it for three Sundays, and I'll count how often I have to change the plan during the week."
              ]
            },
            quiz: [
              {
                ask: "Your workflow takes 60 minutes, and 45 of them are one step. Where do you start?",
                options: [
                  { text: "With the easiest step", why: "You'd win a few minutes at most." },
                  { text: "With the 45-minute step", right: true, why: "Only there can you win much. Ask first if it's needed at all." },
                  { text: "With all steps at once", why: "Then you won't know which change helped or broke something." }
                ]
              },
              {
                ask: "Which instruction protects you best when notes are incomplete?",
                options: [
                  { text: "If something is missing, write MISSING. Don't guess.", right: true, why: "You see the gap and can ask. A guess would look like a fact." },
                  { text: "Do your best", why: "Its best may be to fill the gap with something that sounds right." },
                  { text: "Be creative", why: "That's an invitation to invent." }
                ]
              },
              {
                ask: "When does AI not save time, even if it writes fast?",
                options: [
                  { text: "When the text is long", why: "Long texts can still be quick to check." },
                  { text: "When you use it every week", why: "Often repeated tasks are where it pays the most." },
                  { text: "When checking and fixing takes longer than doing it yourself", right: true, why: "Count the whole time, from the first note to the finished result." }
                ]
              }
            ],
            project: {
              title: "Improve a real workflow",
              brief: ["Take a workflow that you or your team really use and make it better with AI where it helps. Prove it with numbers."],
              steps: [
                "Do the task once the old way and write down every step with its minutes.",
                "Mark steps that could be left out.",
                "Design the new workflow with prompts, checks and human decisions.",
                "Use it three times and measure each time.",
                "Compare the minutes and the mistakes, old and new.",
                "Keep it, change it or go back, and write down why.",
                "Write instructions of half a page, so somebody else can do it."
              ]
            }
          }
        ]
      },
      {
        title: "Problem solving with AI",
        level: "Intermediate",
        lessons: [
          // ------------------------------------------------------------ LESSON 15
          {
            id: "solve-a-problem",
            title: "Solve a real problem in nine steps",
            goal: "Work through a problem in a clear order and use AI only where it helps.",
            minutes: 40,
            words: ["problem", "solving", "process", "steps", "cause", "test", "solution", "document", "improve", "decision"],
            explain: [
              "Most failed solutions fail at the start: somebody solved the wrong problem. This process slows you down there and speeds you up later.",
              "| Step | What you do | How AI can help |\n|---|---|---|\n| 1. Identify | Say what is wrong, and for whom | Asks you questions until it's clear |\n| 2. Understand | Look at when and why it happens | Suggests possible causes |\n| 3. Gather | Collect facts and count | Helps with a survey or a table |\n| 4. Break down | Cut it into smaller parts | Shows parts you forgot |\n| 5. Explore | Find several solutions | Adds ideas and weak points |\n| 6. Execute | Try one, small | Writes drafts, plans or code |\n| 7. Evaluate | Compare before and after | Helps to read the numbers |\n| 8. Improve | Change one thing, try again | Suggests what to change |\n| 9. Document | Write down what you did | Turns notes into a report |",
              "Steps 3, 6 and 7 happen in the real world. An AI can't see your school, ask your neighbor or count bikes.",
              "**A symptom isn't a cause.** \"Nobody comes to our meetings\" is a symptom. Ask *why?* several times: because they forget. Why? Because the date changes every week. Now you have something you can fix.",
              "**Decide before the test what success means.** \"At least 12 of 20 come\" is clear. If you decide afterwards, you'll find a way to call it a success."
            ],
            demo: {
              text: [
                "The problem that somebody brings: *We need a bigger bike rack at school.*",
                "**1. Identify.** That's a solution, not a problem. The problem: bikes block the entrance in the morning.",
                "**2. Understand.** An AI suggests six possible causes, for example too few places, broken places, a rack that is too far away, everybody arriving at once.",
                "**3. Gather.** Two students count for three days: 40 places, 31 bikes in the rack, 14 at the entrance. So there is *enough* room.",
                "**4. Break down.** Why don't people use the free places? They ask 14 riders. Ten say: the free places are behind the bins, and it's dark there.",
                "**5. Explore.** Lights, moving the bins, a painted path, a sign.",
                "**6. Execute.** With permission, the bins are moved for one week. Success means: fewer than 5 bikes at the entrance.",
                "**7. Evaluate.** 4, 3, 6, 3 and 2 bikes. Four days of five reach the goal.",
                "**8. Improve.** On the third day it rained, and the path was muddy. Next: some gravel.",
                "**9. Document.** One page with the counts, so the school can decide."
              ],
              notes: [
                "A new rack would have cost a lot of money and changed nothing. Three days of counting showed it.",
                "The AI's list of causes was useful, but only counting showed which cause was the right one.",
                "The goal of fewer than 5 was set before the test. Day 3 failed, and that is part of the report."
              ]
            },
            practice: {
              text: "The problem: *Our videos get fewer views than last year.* Work through the first steps.",
              steps: [
                { task: "**Identify.** Is this the problem or a symptom? Who has it?", answer: "It's a symptom. Ask what you really want: more viewers, more new members, or viewers who stay longer? Each leads to a different solution." },
                { task: "**Understand.** Write a prompt that gets causes, not solutions.", answer: "```prompt\nOur videos get fewer views than last year. List eight possible causes: some in the videos, some in how we publish, some outside our control. For each, tell me which number or observation would show whether it's true. No solutions yet.\n```" },
                { task: "**Gather.** The AI names \"weak titles\" and \"fewer videos\". What do you look at?", answer: "How many videos you published each month, and how many people clicked when they saw the title. Your channel statistics show both." },
                { task: "You find: last year 4 videos a month, now 1. Views *per video* are the same. What does that mean?", answer: "The videos aren't worse. There are fewer of them. Better titles would fix the wrong thing." },
                { task: "**Break down.** Why are there fewer videos? What would you ask next?", answer: "Which step takes so long: ideas, filming or editing? Perhaps two people left the team. Ask the team before you ask an AI." },
                { task: "**Set the goal** for a test of four weeks.", answer: "For example: *Two videos a month, each edited in under 3 hours.* You can count both, and you decided it before the start." }
              ]
            },
            exercise: {
              kind: "written",
              task: [
                "Choose a real problem from your school, family, team or neighborhood. Work through steps 1 to 5 and plan step 6.",
                "Write down: the symptom and the real problem, at least three possible causes, the facts you collected yourself (count, measure or ask), two solutions, and your test with a goal you can count."
              ],
              minWords: 150,
              checklist: [
                "I separated the symptom from the cause",
                "I collected at least one fact in the real world",
                "One of my first guesses turned out wrong, or I explain why I'm sure of it",
                "I compared at least two solutions",
                "My goal has a number, and I set it before the test"
              ],
              hints: [
                "Ask *why?* until you reach something that you could change yourself.",
                "Small facts count: ten short talks or three days of counting are enough."
              ],
              sample: [
                "**Symptom:** The kitchen at home is always a mess in the evening. **Who:** all four of us, but Dad cleans it.",
                "**Possible causes:** nobody feels responsible, the dishwasher is full, we eat at different times.",
                "**Facts:** I looked every evening for five days. On four of them, the dishwasher was full of *clean* dishes, so everybody put their plates on top. My first guess was laziness, and that was wrong.",
                "**Real problem:** nobody empties the dishwasher in the morning.",
                "**Solutions:** a list with names, or whoever is up first empties it while the water boils. The list needs somebody to control it. The second takes 4 minutes, I timed it.",
                "**Test:** one week with the second idea. Goal: on at least 5 of 7 evenings, there are no plates on the counter at 8 pm. I used an AI only for the list of causes. The counting showed which one was true."
              ]
            },
            quiz: [
              {
                ask: "\"We need an app\" is ...",
                options: [
                  { text: "a good description of a problem", why: "It says nothing about what is wrong or for whom." },
                  { text: "a solution that somebody already decided on", right: true, why: "Ask what the app should change. There may be something simpler." },
                  { text: "a cause", why: "A missing app rarely causes a problem. Look for what happens before." }
                ]
              },
              {
                ask: "Which step can an AI not do for you?",
                options: [
                  { text: "Suggest possible causes", why: "It's good at that, as long as you test them." },
                  { text: "Turn your notes into a report", why: "It can, if you check the facts." },
                  { text: "Find out what really happens in your school", right: true, why: "Somebody has to look, count or ask. Without real facts, all later steps are guesses." }
                ]
              },
              {
                ask: "When do you decide what counts as success?",
                options: [
                  { text: "Before the test", right: true, why: "Then the result can surprise you, and nobody can bend it afterwards." },
                  { text: "After you've seen the numbers", why: "It's tempting to choose a goal that you've already reached." },
                  { text: "Never, you can feel it", why: "You feel hope, too. A number is easier to trust." }
                ]
              }
            ],
            project: {
              title: "Solve it and document it",
              brief: ["Take the problem from the exercise all the way through step 9. The result is a one-page case report that could convince somebody who wasn't there."],
              steps: [
                "Get permission if your test touches other people or places.",
                "Write down the numbers before the test.",
                "Run the test exactly as planned.",
                "Write down the numbers after it, including the bad days.",
                "Compare with your goal. Reached or not?",
                "Improve one thing and test again.",
                "Write the report: problem, causes, facts, solution, result, what you'd do differently, and where you used AI.",
                "Give it to the people who have the problem."
              ]
            }
          }
        ]
      },
      {
        title: "AI-assisted programming",
        level: "Advanced",
        lessons: [
          // ------------------------------------------------------------ LESSON 16
          {
            id: "code-with-ai",
            title: "Program with AI and stay in control",
            goal: "Read, test and repair code that an AI wrote.",
            minutes: 45,
            words: ["code", "programming", "generate", "debug", "test", "review", "python", "bug", "edge", "case", "architecture", "frontend", "backend"],
            explain: [
              "AI writes code quickly. It can also write code that looks right, runs without an error and gives the wrong result. Your job changes from typing to **describing, reading and testing**.",
              "One rule keeps you safe: **never keep code you can't explain.** Ask until you can say what every line does. If you're new to Python, do the first lessons of [Python Foundations](#/course/python-foundations) first.",
              "Work in small steps:",
              "1. Describe the input, the output and the rules, with an example.\n2. Ask for one small function, not for the whole app.\n3. Read it. What would happen with an unusual value?\n4. Test it, including the edges.\n5. Only then ask for the next piece.",
              "**Edge cases** are the values at the border: zero, nothing at all, exactly the limit, a negative number, a very long text. AI code often fails there, because the usual examples don't include them.",
              "A **code review** means reading code to find problems before it's used. Look for: rules that are slightly off (`>` where `>=` was meant), missing cases, functions or packages that don't exist, passwords written in the code, and parts nobody asked for.",
              "Bigger apps have a **frontend**, which people see, and a **backend**, which stores data and checks who may do what. Let AI help you plan both, but have somebody with experience check everything that deals with logins, money or personal data."
            ],
            demo: {
              kind: "python",
              text: [
                "The task was: *Movie tickets cost $12. Children under 12 pay $7. People aged 65 and over pay $9.* An AI wrote `ticket_price`. Run it and compare the results with the rules."
              ],
              files: {
                "main.py": code`
                  # Written by an AI. It runs without an error, but is it right?
                  def ticket_price(age):
                      if age <= 12:
                          return 7
                      elif age > 65:
                          return 9
                      else:
                          return 12

                  # The usual values look fine
                  print("8 years: ", ticket_price(8), "should be 7")
                  print("30 years:", ticket_price(30), "should be 12")
                  print("80 years:", ticket_price(80), "should be 9")

                  # The edges show the mistakes
                  print("12 years:", ticket_price(12), "should be 12")
                  print("65 years:", ticket_price(65), "should be 9")
                `
              },
              notes: [
                "Three normal tests pass. Anybody who stops here believes that the code is right.",
                "\"Under 12\" means `age < 12`. The AI wrote `<=`, so 12-year-olds pay too little.",
                "\"65 and over\" means `age >= 65`. The AI wrote `>`, so 65-year-olds pay too much.",
                "The tests at the border take ten seconds to write. Read the rules word by word to find where the borders are."
              ]
            },
            practice: {
              kind: "python",
              text: "An AI wrote a function that calculates an average. Review it together.",
              files: {
                "main.py": code`
                  # Written by an AI: gives back the average of a list of numbers
                  def average(numbers):
                      total = 0
                      for number in numbers:
                          total = total + number
                      return total / len(numbers)

                  print(average([4, 6, 8]))

                  # Try your own tests here
                `
              },
              steps: [
                { task: "Read the function and explain each line out loud before you run it.", answer: "It starts at 0, adds every number, then divides by how many there are. For 4, 6 and 8 that's 18 divided by 3." },
                { task: "Which edge cases can you think of? Write down three.", answer: "An empty list, a list with one number, and negative numbers." },
                { task: "Test the empty list: add `print(average([]))` and run it. What happens?", answer: "It stops with a ZeroDivisionError. An empty list has a length of 0, and nothing can be divided by 0." },
                { task: "What *should* happen with an empty list? Who decides that?", answer: "You do. It could give back 0, or `None`, or show a message. The AI can't know which one fits your program, so it has to be in your description." },
                { task: "Repair it so an empty list gives back 0.", answer: "Check for the special case first:", code: "def average(numbers):\n    if len(numbers) == 0:\n        return 0\n    total = 0\n    for number in numbers:\n        total = total + number\n    return total / len(numbers)" },
                { task: "Write the prompt that would have avoided the problem.", answer: "```prompt\nWrite a Python function average(numbers) that gives back the average of a list. If the list is empty, give back 0. Use only basic Python and explain each line. Then list the edge cases I should test.\n```" }
              ]
            },
            exercise: {
              kind: "python",
              task: [
                "Your online shop has these rules for shipping:",
                "- Orders under $20 pay $5.\n- Orders from $20 up to, but not including, $50 pay $3.\n- Orders of $50 or more ship for free.\n- An empty order, with a total of 0, pays nothing.",
                "An AI wrote `shipping`. It runs, but it breaks some of the rules. Find the mistakes with your own tests and repair the function."
              ],
              files: {
                "main.py": code`
                  # Written by an AI. Review it, test it, repair it.
                  def shipping(total):
                      if total <= 20:
                          return 5
                      elif total <= 50:
                          return 3
                      else:
                          return 0

                  print(shipping(10))
                  print(shipping(30))
                  print(shipping(80))
                `
              },
              tests: code`
                def test_usual_orders():
                    shipping = program.get("shipping")
                    assert (shipping(10), shipping(30), shipping(80)) == (5, 3, 0), "Orders of 10, 30 and 80 should still pay 5, 3 and 0"

                def test_exactly_20():
                    assert program.get("shipping")(20) == 3, "An order of exactly 20 isn't under 20, so it pays 3"

                def test_just_under_20():
                    assert program.get("shipping")(19.99) == 5, "An order of 19.99 is under 20, so it pays 5"

                def test_exactly_50():
                    assert program.get("shipping")(50) == 0, "An order of exactly 50 ships for free"

                def test_empty_order():
                    assert program.get("shipping")(0) == 0, "An empty order pays nothing"
              `,
              hints: [
                "Print the results at the borders: 0, 19.99, 20, 49.99 and 50. Compare each with the rules.",
                "\"Under 20\" is `total < 20`. What does \"up to, but not including, 50\" look like?",
                "The empty order also counts as \"under 20\", so check for it before everything else."
              ],
              solution: {
                "main.py": code`
                  def shipping(total):
                      if total == 0:        # an empty order comes first
                          return 0
                      elif total < 20:      # under 20
                          return 5
                      elif total < 50:      # from 20 up to 49.99
                          return 3
                      else:                 # 50 or more
                          return 0

                  # The usual values and the borders
                  for total in [0, 10, 19.99, 20, 30, 49.99, 50, 80]:
                      print(total, shipping(total))
                `
              }
            },
            quiz: [
              {
                ask: "The AI's code runs without an error. What do you know?",
                options: [
                  { text: "It is correct", why: "The ticket prices ran without an error too, and two of them were wrong." },
                  { text: "Python could read it, nothing more", right: true, why: "Whether the result is right shows only when you compare it with your rules." },
                  { text: "It is safe to publish", why: "It hasn't been reviewed or tested yet." }
                ]
              },
              {
                ask: "Which test is most likely to find a mistake in \"free from 10 items\"?",
                options: [
                  { text: "9 and 10 items", right: true, why: "The rule changes between them, so a wrong comparison sign shows up here." },
                  { text: "100 items", why: "It's far from the border. Even wrong code usually gets this right." },
                  { text: "5 items, tested three times", why: "The same value gives the same result every time." }
                ]
              },
              {
                ask: "The AI gives you 80 lines and you understand half. What now?",
                options: [
                  { text: "Use it, since it works", why: "At the first problem, you won't know where to look." },
                  { text: "Delete everything and give up on AI", why: "The code may be good. You only have to take it in smaller pieces." },
                  { text: "Ask for explanations or smaller steps until you can explain it all", right: true, why: "Then it's really your program, and you can change it later." }
                ]
              }
            ],
            project: {
              title: "A small app, explained by you",
              kind: "python",
              brief: ["Build a small working program with AI assistance: a quiz, a tip calculator, a habit tracker or something your team needs. It counts only if you can explain how it works."],
              steps: [
                "Describe what it does: input, output, rules and one example.",
                "Plan the functions with the AI before any code is written.",
                "Build one function at a time. Read and test each one.",
                "Write at least five tests, two of them at a border.",
                "Do a code review: find one thing the AI did wrong or didn't need.",
                "Write a comment above every function in your own words.",
                "Explain the whole program to somebody without looking at the chat.",
                "Write down which parts are from the AI and what you changed."
              ]
            }
          }
        ]
      },
      {
        title: "Automation and AI workflows",
        level: "Advanced",
        lessons: [
          // ------------------------------------------------------------ LESSON 17
          {
            id: "automation",
            title: "Automate with a safety stop",
            goal: "Design a workflow that runs by itself and asks a person when it matters.",
            minutes: 45,
            words: ["automation", "workflow", "api", "trigger", "zapier", "make", "n8n", "approval", "error", "reliable", "robot"],
            explain: [
              "**Automation** means that a task runs without you starting each step. Every automation has the same shape: a **trigger** starts it, **steps** do the work, and a **result** goes somewhere.",
              "For example: a new message arrives (trigger), an AI sorts it into *question*, *thanks* or *complaint* (step), and it lands in the right list (result).",
              "Programs talk to each other through an **API**. Think of a counter in a shop: you ask for something in a fixed form, and you get an answer in a fixed form. You don't see what happens behind it. Platforms such as Zapier, Make and n8n connect APIs without much code. The [AI Tools](#/tools) page describes them.",
              "**Automate what is boring, frequent and easy to check.** Do the task by hand a few times first. If you can't write down the steps, a machine can't follow them.",
              "Three things separate a toy from something reliable:",
              "- **Error handling:** what happens if a field is empty or a service is down? A good automation stops and tells you. A bad one carries on in silence.\n- **Human approval:** a person has to say yes before anything is sent, paid, deleted or published.\n- **Measuring:** check a sample every week. How many of 20 were right?",
              "An API key is like a password. It never goes into a chat, a screenshot or a file that others can see. And an automation needs only the rights for its job, not access to your whole account."
            ],
            demo: {
              kind: "python",
              text: "This small program plays an automation for a club's inbox. In real life an AI would do the sorting. Here simple rules stand in for it, so you can see the frame around it: trigger, steps, errors and the safety stop.",
              files: {
                "main.py": code`
                  # The trigger: these messages just arrived
                  messages = [
                      "When does practice start?",
                      "Thank you for the great evening!",
                      "",
                      "I want my money back, this is unfair",
                  ]

                  # Step 1: sort. In real life, an AI would do this.
                  def sort_message(text):
                      if text == "":
                          return "error"
                      if "money" in text or "unfair" in text:
                          return "complaint"
                      if "?" in text:
                          return "question"
                      return "other"

                  # Step 2: decide what may happen without a person
                  def next_step(kind):
                      if kind == "question":
                          return "send the standard answer"
                      if kind == "complaint":
                          return "STOP: a person has to answer"
                      if kind == "error":
                          return "STOP: empty message, tell the team"
                      return "file it"

                  # The result: a list that somebody can check later
                  for text in messages:
                      kind = sort_message(text)
                      print(f"{kind:10} {next_step(kind):36} {text}")
                `
              },
              notes: [
                "The empty message doesn't crash the program, and it isn't hidden either. Somebody hears about it.",
                "The complaint stops at a person. An automatic answer to an angry parent would make things worse.",
                "Every line is written down. Without this list, nobody would notice if the sorting went wrong.",
                "Try it in your head: *Thanks! Can I have my money back?* It has a question mark, but the complaint is checked first. The order of the rules is a decision."
              ]
            },
            practice: {
              text: "Your team wants this automation: *When a new video is ready, write a description and post it on three platforms.* Plan it together.",
              steps: [
                { task: "Name the trigger, the steps and the result.", answer: "Trigger: a finished video lands in the folder *Ready*. Steps: make a transcript, draft a description, fit it to each platform. Result: three posts." },
                { task: "What can go wrong at each step? Find three things.", answer: "The file isn't finished uploading, the transcript has names wrong, the description promises something that isn't in the video, or a platform is offline." },
                { task: "Where does a person have to say yes?", answer: "Before posting. A public post can't really be taken back, because people may have seen or copied it." },
                { task: "What should happen if one of the three platforms is offline?", answer: "The other two go ahead, the third is tried again later, and somebody gets a message. It must not post twice on the platforms that worked." },
                { task: "The platform asks for permission to *read, post, delete and manage your account*. What do you do?", answer: "Give it only what it needs, which is posting. If that isn't possible, use a separate account for the automation or another tool." },
                { task: "How do you know after a month if it's reliable?", answer: "Look at 10 posts: were the description, the link and the day right? Count the mistakes, and compare the time saved with the time for approval and repairs." }
              ]
            },
            exercise: {
              kind: "python",
              task: [
                "Build the safety stop for an automation that sends out orders. Complete `decide`, so it gives back one of three words:",
                "- `\"error\"` if the amount is 0 or less, because something is wrong with the data\n- `\"ask\"` if the amount is more than 100 **or** the customer is new\n- `\"send\"` in all other cases",
                "An error is checked first, even for new customers."
              ],
              files: {
                "main.py": code`
                  # amount = the price of the order, new_customer = True or False
                  def decide(amount, new_customer):
                      return "send"   # too trusting: change this

                  print(decide(25, False))    # should be: send
                  print(decide(250, False))   # should be: ask
                  print(decide(25, True))     # should be: ask
                  print(decide(0, False))     # should be: error
                `
              },
              tests: code`
                def test_small_order_from_a_known_customer():
                    assert program.get("decide")(25, False) == "send", "An order of 25 from a known customer can be sent"

                def test_big_order():
                    assert program.get("decide")(250, False) == "ask", "An order of 250 needs a person"

                def test_exactly_100():
                    assert program.get("decide")(100, False) == "send", "Exactly 100 isn't more than 100, so it can be sent"

                def test_new_customer():
                    assert program.get("decide")(25, True) == "ask", "A new customer needs a person, even for a small order"

                def test_errors_come_first():
                    decide = program.get("decide")
                    assert (decide(0, False), decide(-5, True)) == ("error", "error"), "An amount of 0 or less is always an error, also for new customers"
              `,
              hints: [
                "You need two `if` lines before the last `return`. The first one handles the error.",
                "\"More than 100 or new\" can be one line: `if amount > 100 or new_customer:`"
              ],
              solution: {
                "main.py": code`
                  def decide(amount, new_customer):
                      if amount <= 0:                       # wrong data: stop first
                          return "error"
                      if amount > 100 or new_customer:      # a person has to look at it
                          return "ask"
                      return "send"                         # everything else is safe

                  print(decide(25, False))
                  print(decide(250, False))
                  print(decide(25, True))
                  print(decide(0, False))
                `
              }
            },
            quiz: [
              {
                ask: "Which task needs a human approval step?",
                options: [
                  { text: "Copying new photos into a folder by date", why: "A mistake is easy to see and to undo." },
                  { text: "Counting how many messages came in", why: "Nothing is sent or changed." },
                  { text: "Sending an email to all 300 members", right: true, why: "It can't be called back, and a mistake reaches everybody at once." }
                ]
              },
              {
                ask: "An automation meets an empty field. What is the best reaction?",
                options: [
                  { text: "Stop this item and tell somebody", right: true, why: "The gap becomes visible, and the other items can go on." },
                  { text: "Let the AI fill in something likely", why: "An invented phone number or price is worse than a missing one." },
                  { text: "Skip it without a word", why: "Then nobody ever finds out that something was lost." }
                ]
              },
              {
                ask: "What should you do before you automate a task?",
                options: [
                  { text: "Buy the most expensive platform", why: "The tool comes last. Many tasks fit into a free plan." },
                  { text: "Do it by hand a few times and write down every step", right: true, why: "You'll find the special cases, and you'll see if it's worth it." },
                  { text: "Give the AI access to all accounts", why: "Give each automation only the rights it needs." }
                ]
              }
            ],
            project: {
              title: "An AI-assisted workflow with a safety stop",
              brief: ["Build a workflow that solves a practical problem for you or your team. You can use a platform such as Zapier, Make or n8n, a Python program, or a chain of prompts that you run by hand. It needs a safety stop in every case."],
              steps: [
                "Do the task three times by hand and write down the steps.",
                "Draw the workflow: trigger, steps, result.",
                "List what can go wrong at each step and what should happen then.",
                "Mark where a person has to approve.",
                "Build the smallest version, with test data and no real names.",
                "Test it with 10 cases, three of them with errors.",
                "Count how many were right, and fix the most common mistake.",
                "Write down how to switch it off and who looks after it."
              ]
            }
          }
        ]
      },
      {
        title: "Plan your final project",
        level: "Advanced",
        lessons: [
          // ------------------------------------------------------------ LESSON 18
          {
            id: "ai-project",
            title: "Your own AI project",
            goal: "Plan a small project and decide what AI does.",
            minutes: 40,
            words: ["project", "plan", "steps", "small", "finish", "goal", "video", "poster"],
            explain: [
              "Now use everything you learned so far on one project that you can finish in a week.",
              "Keep it small. \"A documentary about my town\" is hard to finish. \"A 60-second video about the oldest shop in my street\" is possible.",
              "Work in this order: decide the goal, let the AI question you, make a draft, improve it, check the facts, and finish it yourself.",
              "Decide early what you do and what the AI does. Let it ask questions, suggest options and look for gaps. The topic, the choices and the final version should be yours.",
              "Write down how you used it as you go. At the end you can tell people honestly, and you'll know what to do differently next time."
            ],
            demo: {
              text: [
                "This is how a plan can look. The goal: *a 30-second video that shows beginners how to hold a climbing rope*.",
                "| Step | Me | AI |\n|---|---|---|\n| 1. Goal | I write who it is for and what they can do after watching | Asks me five questions about it |\n| 2. Script | I write down the steps from my own training | Turns them into short sentences |\n| 3. Check | My trainer reads the script | Nothing. It can't judge safety |\n| 4. Film | I film and cut the video | Suggests three titles |\n| 5. Show | Two beginners try it while I watch | Nothing |"
              ],
              notes: [
                "Every step has one clear result, so you know when it's done.",
                "Step 3 belongs to a person. A mistake with a climbing rope can hurt somebody.",
                "The AI column has empty spots. You don't have to use it everywhere."
              ]
            },
            practice: {
              text: "Make a big idea small enough to finish. The idea: *I want to make an app that helps people learn languages.*",
              steps: [
                { task: "Who is it for? Choose one kind of person.", answer: "For example: my grandmother, who is learning English." },
                { task: "What should they be able to do afterwards? Choose one thing.", answer: "For example: order food in a café." },
                { task: "What is the smallest thing that would help with that?", answer: "For example: ten cards with a picture on one side and an English sentence on the other. It needs no app at all." },
                { task: "What could AI do here, and what has to be checked?", answer: "It can suggest sentences and explain them. Somebody who speaks English well should read them before they are printed." },
                { task: "Write the goal in one sentence that starts with *By the end of the week*.", answer: "For example: *By the end of the week, my grandmother has ten cards and has ordered a coffee with them.*" }
              ]
            },
            exercise: {
              kind: "written",
              task: [
                "Write the plan for your own project. It could be a short video script, a poster, a 2-minute speech, a small web page, or something you've wanted to do for a while.",
                "Include the goal, who it is for, five small steps, what the AI does, and what you do yourself."
              ],
              minWords: 80,
              checklist: [
                "The goal fits into one sentence and can be done in a week",
                "I name a person or a group it is for",
                "There are five steps, and each one has a result I can show",
                "I say what AI helps with and what I decide myself",
                "I say who or what I use to check the facts"
              ],
              hints: [
                "No idea yet? Think of one person you know and one thing that would help them or make them laugh.",
                "Ask about every step: what can I show somebody when it's done? If there is no answer, make the step smaller."
              ],
              sample: [
                "**Goal:** By Sunday I have a poster that gets five new people to our chess club.",
                "**For:** Students in grades 5 and 6 who have never played.",
                "1. I ask three fifth-graders what they think about chess. Result: three quotes.\n2. The AI asks me questions about the club and suggests ten headlines. I choose one and change it. Result: the headline.\n3. I draw the poster by hand. Result: a sketch.\n4. Our teacher checks the date and the room. Result: correct facts.\n5. I make the final poster and hang up three copies. Result: photos of them.",
                "**AI does:** questions and headline ideas. **I do:** the interviews, the drawing and every decision."
              ]
            },
            quiz: [
              {
                ask: "Which goal can you finish in a week?",
                options: [
                  { text: "Become a famous video maker", why: "You can't decide that yourself, and there's no point where it is done." },
                  { text: "Make a 60-second video that explains one rule of basketball", right: true, why: "It is small, it has an end, and you can show it to somebody." },
                  { text: "Make a series about every sport", why: "Start with one video. If it works, make the next." }
                ]
              },
              {
                ask: "What should you do before you share the finished project?",
                options: [
                  { text: "Check the facts and make sure the choices are yours", right: true, why: "You're responsible for what you share, including the parts AI helped with." },
                  { text: "Make it as long as possible", why: "Longer isn't better. Cut what your audience doesn't need." },
                  { text: "Hide that you used AI", why: "If you would rather hide it, that's a sign to change how you used it." }
                ]
              },
              {
                ask: "Which job should a person do, and not the AI?",
                options: [
                  { text: "Suggesting ten headlines", why: "That's a good job for AI. You choose the best one." },
                  { text: "Asking questions about your plan", why: "AI is useful here, because it can point at gaps you didn't see." },
                  { text: "Checking whether a climbing instruction is safe", right: true, why: "Somebody with experience has to do that. A wrong answer could get a person hurt." }
                ]
              }
            ],
            project: {
              title: "Finish it and show it",
              brief: ["Carry out the plan you wrote in this lesson. You're done when somebody else has seen the result."],
              steps: [
                "Copy your five steps into the description of this project.",
                "Let the AI ask you five questions about your goal, one at a time.",
                "Make the first draft in one sitting, even if it's rough.",
                "Improve it in at least two rounds.",
                "Check every fact, and write down where you checked it.",
                "Show it to one person and ask what they would change.",
                "Write three sentences: what AI helped with, what you did, and what you'll do differently next time."
              ]
            }
          }
        ]
      }
    ]
  });
})();
