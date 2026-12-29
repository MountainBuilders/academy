// english-12.js = High School English, class 4. How to write a class: see the top of js/courses/high-school.js
(() => {
  MB.schoolClass("high-school-english", {
    id: "english-12", title: "English 12: British literature and writing for life", project: "e12-media",
    text: "From Beowulf to Orwell, plus the texts you need after school: application essays, emails, résumés and a critical eye for media.",
    skills: ["Reading older and longer literature", "Writing a personal essay", "Writing clear emails and a résumé", "Judging news, media and AI texts"],
    resources: [["OpenStax Writing Guide with Handbook", "https://openstax.org/details/books/writing-guide", "a complete free textbook"], ["Project Gutenberg", "https://www.gutenberg.org/", "free classics, from Beowulf to Jane Austen"]]
  }, [
    {
      id: "e12-british", title: "British literature", goal: "Follow the big steps of British literature and read a classic with a question.", words: "british literature, beowulf, chaucer, shakespeare, romanticism, victorian, satire, swift, austen, dickens, shelley, orwell",
      explain: [
        "Literature in English is more than 1,000 years old. Each time has its own question.",
        "| Time | Works | Question |\n|---|---|---|\n| Old English | *Beowulf* | What makes a hero? |\n| Middle Ages | Chaucer, *The Canterbury Tales* | What are people really like? |\n| Renaissance | Shakespeare, *Hamlet*, *Macbeth* | What drives us, and what stops us? |\n| 1600s | John Milton, *Paradise Lost*; John Bunyan, *The Pilgrim's Progress* | How does a person fall, and find the way back? |\n| 1700s | Jonathan Swift, *Gulliver's Travels* | How foolish is society? |\n| Romantics | Wordsworth, Keats; Mary Shelley, *Frankenstein* | What do nature and feeling tell us? How far may science go? |\n| 1800s | Jane Austen, Charles Dickens, the Brontës | What do money and class do to people? |\n| 1900s | George Orwell and others | What does power do to the truth? |",
        "**Satire** makes fun of something to criticize it. In *A Modest Proposal* (1729), Swift calmly suggests that poor families in Ireland should sell their babies as food. He's not serious. He's furious about how the rich treat the poor, and the calm tone is the weapon.",
        "**How to finish a long classic:** read 15 pages a day, keep a list of the characters, write one sentence per chapter, and read with **one question** in mind."
      ],
      why: "These books are the source of a thousand films, sayings and jokes. And reading a long text to the end trains something that short videos don't.",
      example: ["**The first sentence of Jane Austen's** *Pride and Prejudice* **(1813):**", "> *It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.*", "It sounds like a law of nature. In fact, it's the wish of mothers with unmarried daughters.", "That's **irony**: she says one thing and lets us hear the opposite. The whole book is in this sentence: money, marriage, and what \"everybody knows\"."],
      notes: ["If a calm text says something monstrous, think of satire."],
      practice: [["Who made the monster in Mary Shelley's novel?", "Victor Frankenstein. The monster itself has no name."], ["What does Hamlet struggle with?", "He should take revenge for his father, but he doubts and hesitates."], ["What is satire for?", "To criticize something by making it look ridiculous."]],
      write: { task: ["In *Frankenstein* (1818), the creature says to its maker:", "> *I was benevolent and good; misery made me a fiend. Make me happy, and I shall again be virtuous.*", "Does being treated badly excuse doing bad things? Answer in at least 100 words, with the quote and with an example from life or history."], min: 100,
        check: ["I take a clear position", "I quote the text and explain it", "I separate *explaining* from *excusing*", "I use an example", "I consider the other side"], hints: ["Who is responsible: the maker, the creature, or both?"],
        sample: "Being treated badly can explain what a person does, but it doesn't excuse it. The creature says that it \"was benevolent and good\" and that \"misery made me a fiend\". I believe the first part. Everybody ran away from it, even the man who made it, and nobody taught it love. So Frankenstein carries a part of the guilt. But the creature also makes a deal: \"Make me happy, and I shall again be virtuous.\" That means it could be good and decides not to be until it gets something. Many people in history suffered terribly and still didn't become cruel. Corrie ten Boom survived a concentration camp and later forgave one of the guards. Her pain was real, and so was her choice. We should prevent misery because it breaks people. But we still have to expect something from one another." },
      quiz: [
        ["What did Swift really want with *A Modest Proposal*?", "To shake up the rich about poverty in Ireland || It's satire.", "To solve hunger with a cruel plan || He meant the opposite.", "To write a cookbook || Some readers did take it seriously, though."],
        ["What is *Beowulf*?", "An old heroic poem about a fighter against monsters || Written in Old English.", "A play by Shakespeare || It's about 600 years older or more.", "A novel by Dickens || He wrote about London in the 1800s."],
        ["What is typical of Jane Austen?", "Irony about money, marriage and manners || Quiet, but sharp.", "Battles at sea || Not in her books.", "Ghosts and monsters || She even made fun of ghost stories."]
      ],
      exam: [
        ["Who wrote *The Canterbury Tales*?", "Geoffrey Chaucer", ["John Milton", "Charles Dickens", "Jane Austen"], "Around 1400, about pilgrims who tell stories."],
        ["What is satire?", "Criticism through humor and exaggeration", ["A sad ending", "A poem of 14 lines", "A true report"], "It wants to change something."],
        ["What does *Paradise Lost* tell?", "The fall of Adam and Eve", ["A trip to the Moon", "The life of King Arthur", "The plague in London"], "John Milton, 1667."]
      ],
      build: ["Read one whole classic", "Finish one book from this list.", ["Choose a book and write down your question", "Make a plan with pages per day, and stick to it", "Write one sentence and one good quote per chapter", "Answer your question on one page", "Film a two-minute recommendation: who should read it, and who shouldn't?"]]
    },
    {
      id: "e12-personal", title: "The personal essay", goal: "Write an application essay that sounds like you.", words: "college essay, personal statement, application, show don't tell, voice, reflection, scholarship",
      explain: [
        "Colleges, scholarships and some jobs ask for a **personal essay**. They already know your grades. They want to know how you think.",
        "**Small beats big.** You don't need a tragedy or a trophy. A good essay can be about folding laundry, if it shows how you see the world.",
        "**Show, don't tell.** *I'm responsible* is a claim. *Every morning at 5:40, I turned on the oven of my uncle's bakery* is a picture, and the reader draws the conclusion.",
        "**Structure that works:** a moment → what happened → what it did to you → what you do with it now. About a third should be **reflection**, not events.",
        "**Avoid:** listing your successes, quotes from famous people, words you'd never say, and the lesson that everybody writes (*I learned to never give up*).",
        "**Be honest.** Don't invent anything, and don't let an AI or an adult write it. It would lose the only thing it has: your voice. Feedback is fine. You also decide what stays private. You don't have to share your deepest pain to be interesting."
      ],
      why: "You'll have to tell people who you are again and again: in interviews, on websites, in a new group. This is the training for it.",
      example: ["**Before:** *Volunteering at the food bank taught me the value of helping others and working hard.*", "**After:** *Mr. Ellis always took the dented cans. \"Somebody has to,\" he said. By my third Saturday I had started putting them on top, so that he wouldn't have to dig for them.*", "Nothing is claimed, and still we know a lot about both of them."],
      notes: ["Test: cover your name. Would a friend know that it's from you?", "Always check the word limit and the question."],
      practice: [["Make it visible: \"My grandmother was generous.\"", "For example: \"My grandmother never owned two coats for more than a week.\""], ["What's missing in an essay that only tells events?", "Reflection: what did it do to you?"], ["Is it okay to correct commas with a tool?", "Usually yes. Check the rules of the school. The thoughts and sentences have to be yours."]],
      write: { task: "Write the beginning of a personal essay, at least 110 words: one small moment that shows something about you, and the first thoughts about it. Leave out anything you don't want strangers to know.", min: 110,
        check: ["It begins in the middle of a moment", "There are things to see, hear or smell", "I never claim a quality directly", "At least two sentences are reflection", "Everything is true", "It sounds like me when I read it out loud"], hints: ["What do you do that others find strange?", "Which object in your room has a story?"],
        sample: "The clock in our kitchen is eleven minutes fast, and nobody is allowed to fix it. My father set it that way when I was six, because we were always late for church. Of course it didn't help. We all know about the eleven minutes, so we subtract them. My sister does it out loud. When my father was in the hospital last winter, I stood in front of that clock at night and did the math, as always. I noticed that I didn't want the right time. I wanted his. I think a lot about things that are wrong on purpose. A family is full of them: names that aren't in any passport, a chair nobody sits on, a clock that lies. From the outside they look like mistakes. I'd like to become somebody who asks before he repairs things." },
      quiz: [
        ["What do readers of application essays want to find out?", "How you think || Grades are in the rest of the application.", "How many prizes you have || That's in the list of activities.", "Whether you know hard words || They notice when words don't fit you."],
        ["Which sentence *shows*?", "I read the manual twice before I touched the machine. || You see a careful person.", "I'm a very careful person. || That's telling.", "Being careful is important. || That's a general statement."],
        ["Why shouldn't an AI write your essay?", "It wouldn't be honest, and your voice would be missing || Many schools also forbid it.", "It makes too many spelling mistakes || It makes few. That's not the problem.", "It's too slow || It's fast. That's why it's tempting."]
      ],
      exam: [
        ["What does \"show, don't tell\" mean?", "Let scenes prove a quality", ["Add photos", "Write longer sentences", "Never use I"], "The reader draws the conclusion."],
        ["What is reflection in an essay?", "What the experience means to you", ["A summary of your grades", "A mirror as a symbol", "The title"], "Without it, it's only a report."],
        ["Which topic is best?", "One small, true moment", ["Your whole life", "The history of your town", "A list of your successes"], "Small topics leave room for thoughts."]
      ],
      build: ["The finished essay", "Write a complete personal essay of 500 to 650 words.", ["Collect ten small moments, and choose the one you'd tell a friend", "Write the first draft without looking at the word count", "Cut the first paragraph and see whether it's better without it. It often is", "Ask two people: what did you learn about me? Compare it with what you wanted", "Read it out loud, and shorten every sentence you stumble over"]]
    },
    {
      id: "e12-work", title: "Writing for work", goal: "Write an email, a résumé and a cover letter that get an answer.", words: "email, resume, cover letter, professional writing, subject line, job application, instructions, tone",
      explain: [
        "At work, nobody reads for fun. Good writing saves the reader time.",
        "**An email that gets an answer:**",
        "1. A **subject** that says what it's about: *Question about the Saturday shift, May 9*.\n2. A greeting with a name.\n3. **What you want in the first two sentences.**\n4. Only the details they need.\n5. What should happen next, and by when.\n6. Thanks and your full name.",
        "**A résumé** is one page: contact, education, experience, skills. Describe what you did with a verb and, if possible, a number: *Served about 80 customers per shift* says more than *worked with customers*. Babysitting, church work and helping in a family business count too. Leave out your age, religion and photo in the US. And never lie: it's a reason to be fired even years later.",
        "**A cover letter** answers one question: *Why you, for this job?* Take one requirement from the ad and prove it with one story.",
        "**Safety:** a real employer never asks you to pay money to get a job. Give your social security number and bank details only after you've been hired, and never by email."
      ],
      why: "Your first message often arrives before you do. It decides whether you get to shake a hand at all.",
      example: ["**Before:** *hey i saw u need people im interested let me know*", "**After:**", "> **Subject:** Application for the weekend position in the bakery\n>\n> Dear Ms. Patel,\n>\n> I'd like to apply for the weekend position on your window. I'm free on Saturdays and Sundays from 5 a.m., and I've helped in our church kitchen for two years, cooking for up to 60 people.\n>\n> May I come by this week to introduce myself? You can reach me by phone after 3 p.m.\n>\n> Thank you for your time,\n> Jordan Miller"],
      notes: ["Read it once as the receiver: do you know what to do now?", "Check the name three times. It's the mistake people notice first."],
      practice: [["Improve the subject \"Hi\" for a sick note to a teacher.", "\"Sick today: Alex Kim, English, 2nd period\""], ["Improve: \"Responsible for social media.\"", "For example: \"Wrote three posts a week and grew the page from 200 to 900 followers.\" Only if it's true."], ["A company wants $50 from you for \"training\" before you start. What is it?", "Very likely a scam. Leave."]],
      write: { task: "Write an email of at least 80 words to a real or invented business in your area. Ask for a job, an internship or a day to look around. Don't use private data here: invent names and numbers.", min: 80,
        check: ["The subject says exactly what I want", "My wish is in the first two sentences", "I give one proof that I'd be useful", "There is a clear next step", "Polite, without slang and without begging", "Shorter than one screen"], hints: ["What does the business get out of it?"],
        sample: "Subject: Could I spend one day in your workshop in March?\n\nDear Mr. Okafor,\n\nI'm a senior at Lincoln High School, and I'd like to spend one day in your workshop to see what the work of a carpenter is really like. I've built two bookshelves and a rabbit hutch, and I know how much I still have to learn.\n\nMy spring break is from March 9 to 13, so any of those days would work. I'm happy to sweep and carry, and I'll bring my own safety glasses.\n\nMay I call you next week to ask if it's possible? Thank you for thinking about it.\n\nKind regards,\nTaylor Reed" },
      quiz: [
        ["Where does your wish belong in an email?", "In the first two sentences || Then the reader knows what it's about.", "At the end, after the whole story || Many won't get that far.", "Only in the attachment || Maybe nobody opens it."],
        ["Which line is best on a résumé?", "Trained four new volunteers || A verb, a number, a result.", "Good with people || Everybody writes that.", "Did various tasks || Which ones?"],
        ["What is a warning sign in a job offer?", "You have to pay first || Real jobs pay you.", "They want an interview || That's normal.", "They ask for a résumé || Normal, too."]
      ],
      exam: [
        ["How long should the résumé of a student be?", "One page", ["Three pages", "Five lines", "As long as possible"], "It's read in seconds."],
        ["Which subject line is best?", "Question about the invoice of May 3", ["Hello", "URGENT!!!", "Question"], "It says exactly what it's about."],
        ["What does a cover letter show?", "Why you fit this job", ["Your whole life", "How much you want to earn", "A copy of the résumé"], "One requirement, one proof."]
      ],
      build: ["Your application kit", "Make a complete application you could send tomorrow.", ["Find a real ad for a job you'd like in the next two years", "Write a résumé of one page", "Write a cover letter that takes up one requirement of the ad", "Practice three interview questions out loud", "Let an adult who hires people, or works, look at everything", "Save it where you can update it every half year"]]
    },
    {
      id: "e12-media", title: "Media, truth and your own voice", goal: "Judge news, images and AI texts, and publish responsibly.", words: "media literacy, news, opinion, bias, misinformation, deepfake, algorithm, propaganda, headline, fact-check",
      explain: [
        "You see more texts in a day than your great-grandparents saw in a month. So the most important question isn't *Is it interesting?* It's *Is it true, and who wants me to believe it?*",
        "**Know what you're looking at:** *news* (what happened), *opinion* (what someone thinks), *advertising* (someone wants to sell), *satire* (a joke). On a phone, they all look the same.",
        "**Stop when you feel something strongly.** Anger and fear make people share without checking. That's what misinformation is built for.",
        "**Four moves:**",
        "1. **Stop.**\n2. **Look up the source:** who is it?\n3. **Find better coverage:** do independent media report it?\n4. **Trace it back** to the original quote, study or video.",
        "**Bias** isn't always a lie. It can sit in what is left out, in the picture, or in one word: *protesters* or *mob*, *tax relief* or *tax cut for the rich*. Your own bias counts too: we believe faster what fits our opinion (**confirmation bias**).",
        "**Algorithms** show you what keeps you watching, not what's true. **Deepfakes** can put words into anyone's mouth. A look at details helps less and less. Checking the source works better.",
        "**When you publish,** you're the media. Name your sources, correct mistakes openly, ask before you show people, and don't post anything about someone that you wouldn't say to them in person."
      ],
      why: "A lie you share hurts people you know, because they trust you. Your name is your most valuable channel.",
      example: ["**Three headlines about the same event:**", "- *City council raises bus fare by 10 cents*\n- *Council makes life harder for the poor again*\n- *Council saves bus lines from being closed*", "None of them has to be a lie. The first reports, the second and third judge, and each leaves out what the other one says.", "To know more, you'd need the budget, the vote, and somebody who takes the bus."],
      notes: ["Doubting everything is as lazy as believing everything. The goal is to trust the right sources for good reasons."],
      practice: [["News or opinion: \"The mayor's plan is a disaster\"?", "Opinion."], ["You see a shocking video of a politician. What's your first step?", "Stop, then look whether several reliable media report it."], ["You shared something false. What now?", "Correct it where you shared it, clearly and without excuses."]],
      write: { task: "Take one piece of news from this week. Write at least 110 words: what does it say, who says it, how did you check it, and what is still open? Quote only short pieces, and name your sources.", min: 110,
        check: ["I separate facts from opinions", "I name at least two independent sources that I really opened", "I describe how I checked them", "I found at least one word that judges", "I say what I still don't know", "I say what my own bias could be"], hints: ["Look for the original: the law, the study, the full speech."],
        sample: "(An invented example.) This week a page called TownBuzz wrote that our library will close \"for good\". The post had 900 angry comments. I was angry too, because I love the place, so I stopped before I shared it. TownBuzz doesn't name an author. The website of the library says that it will close for eight weeks because of a new roof. Our local newspaper reports the same and quotes the director. So the fact is a closing of eight weeks. \"For good\" is false, and \"abandoned by the city\", as the post says, is a judgment. What I still don't know is whether the money for the roof is really there. The minutes of the city council could show that. My bias: I wanted to believe it, because I'm often annoyed by the city council." },
      quiz: [
        ["What do you do first when a post makes you furious?", "Stop || Strong feelings are what false news is made for.", "Share it so others are warned || Then you may spread a lie.", "Comment || That makes the algorithm show it to more people."],
        ["What is confirmation bias?", "We believe faster what fits our opinion || Everybody has it, clever people too.", "The bias of journalists || It's about all of us.", "A checked fact || It's nearly the opposite."],
        ["How do you best recognize a deepfake?", "Check where it comes from and who else reports it || Details give less and less away.", "Count the fingers || That used to help. Don't rely on it.", "Trust your feeling || That's what it aims at."]
      ],
      exam: [
        ["Which headline is neutral?", "Council votes 5 to 4 for new parking fees", ["Council robs drivers", "Finally: brave step against traffic", "Parking madness at city hall"], "It judges with no word."],
        ["What does an algorithm on social media mainly optimize for?", "How long you stay", ["The truth", "Your education", "Balance"], "Attention is what gets sold."],
        ["Which one is an opinion piece?", "A text that argues for a new law", ["A report about yesterday's vote", "A weather forecast", "A list of results"], "It wants to convince you."]
      ],
      build: ["Say something that matters", "This is the class project. Research, write and publish a piece about a question in your community.", ["Choose a question that really matters to people around you", "Use at least four sources, one of them a talk with a person who's affected. Ask for permission to quote them", "Decide on the form: article, speech, video script or podcast", "Write it with a thesis, evidence, the other side and a personal moment", "Check it like the news in this lesson: could someone catch you with a mistake?", "Let two people edit it, one who agrees with you and one who doesn't", "Publish it where it's allowed, or read it out loud to a group, and answer the reactions politely", "Finish with one page: how has your writing changed since the first lesson?"]]
    }
  ]);
})();
