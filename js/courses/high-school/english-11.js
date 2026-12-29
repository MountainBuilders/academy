// english-11.js = High School English, class 3. How to write a class: see the top of js/courses/high-school.js
(() => {
  MB.schoolClass("high-school-english", {
    id: "english-11", title: "English 11: American literature and rhetoric", project: "e11-synthesis",
    text: "Read the voices that shaped America, explain how a speech convinces, and do honest research with sources.",
    skills: ["Placing American writers in their time", "Analyzing how a text convinces", "Finding, checking and citing sources", "Combining several sources in one essay"],
    resources: [["OpenStax Writing Guide with Handbook", "https://openstax.org/details/books/writing-guide", "a complete free textbook"], ["Library of Congress: collections", "https://www.loc.gov/collections/", "original letters, photos and newspapers"]]
  }, [
    {
      id: "e11-american", title: "Voices of America", goal: "Connect American writers with their time.", words: "american literature, puritan, transcendentalism, realism, harlem renaissance, modernism, slave narrative, emerson, thoreau, twain, douglass",
      explain: [
        "American literature is a long argument about one question: what does freedom mean, and for whom?",
        "| Time | Movement | Idea | Voices |\n|---|---|---|---|\n| 1600s | Puritans | life before God | Anne Bradstreet |\n| 1700s | Reason and revolution | rights, reason | Jefferson, Paine, Franklin |\n| 1830–1860 | Romantics, Transcendentalists | nature, the self | Emerson, Thoreau, Hawthorne, Poe, Melville |\n| 1845–1865 | Slave narratives | witness against slavery | Frederick Douglass, Harriet Jacobs |\n| 1865–1910 | Realism | life as it is | Mark Twain, Kate Chopin |\n| 1918–1940 | Modernism | broken certainties | Hemingway, Fitzgerald |\n| 1920s | Harlem Renaissance | Black art and pride | Langston Hughes, Zora Neale Hurston |",
        "**Before all of them** were the stories of Native peoples, passed on by word of mouth for many centuries.",
        "A movement is an answer to what came before. The Realists were tired of dreamy heroes. The Modernists had seen a world war and no longer believed in simple stories.",
        "**When you read an old text,** ask: What was normal then that we find wrong today? Who speaks, and who is missing? You don't have to excuse it to understand it."
      ],
      why: "Many of today's arguments in the US, about rights, faith, race and money, are old ones. Whoever knows the first round understands the current one better.",
      example: ["**Frederick Douglass** was enslaved and taught himself to read. In 1845 he wrote:", "> *You have seen how a man was made a slave; you shall see how a slave was made a man.*", "It comes just before he tells how he fought back against a brutal overseer. The sentence turns around in the middle (a **chiasmus**): *man, slave, slave, man*.", "The form shows the idea. Slavery is something that was *made* by people, so people can undo it."],
      notes: ["Remember one sentence from each time. It helps more than ten dates."],
      practice: [["Who lived in a cabin at Walden Pond to live simply?", "Henry David Thoreau."], ["Which movement shows ordinary people and how they really speak?", "Realism, for example Mark Twain."], ["What was the Harlem Renaissance?", "A bloom of Black literature, music and art in New York in the 1920s."]],
      write: { task: ["Thoreau wrote in *Walden* (1854):", "> *I went to the woods because I wished to live deliberately, to front only the essential facts of life, and see if I could not learn what it had to teach, and not, when I came to die, discover that I had not lived.*", "Explain what he means, and answer him: is he right? At least 90 words."], min: 90,
        check: ["I explain \"deliberately\" in my own words", "I quote at least one phrase", "I connect it with his time or with ours", "I say where I agree or disagree, with a reason", "I give an example from life today"], hints: ["Deliberately = on purpose. What is the opposite?", "Who can afford to move to the woods?"],
        sample: "Thoreau doesn't want his life to simply happen to him. \"To live deliberately\" means to choose on purpose, and to throw away what isn't \"essential\". He is afraid of getting old and noticing \"that I had not lived\". In 1854, railroads and factories made life faster, and he wanted to step out of it. I think he's right about the danger. I can lose a whole evening to videos that I didn't even choose. But I don't agree that you need the woods for it. Most people have a family, a job and rent to pay. Thoreau's cabin also stood on a friend's land, close to town. For me, living deliberately means deciding in the morning what matters today, and then protecting one hour for it." },
      quiz: [
        ["What did the Transcendentalists believe in?", "Nature, conscience and the individual || Emerson and Thoreau.", "Strict rules and tradition || They argued against that.", "Science only || They trusted intuition a lot."],
        ["Why were slave narratives so important?", "They were first-hand proof of what slavery was || They changed many minds in the North.", "They were invented to entertain || They were true reports, with names and places.", "They were written by slaveholders || By people who had been enslaved."],
        ["What shaped the Modernists?", "The First World War and fast change || Old certainties were gone.", "The Civil War || That came before Realism.", "The Revolution || Over a hundred years earlier."]
      ],
      exam: [
        ["Who wrote *Adventures of Huckleberry Finn*?", "Mark Twain", ["Nathaniel Hawthorne", "Langston Hughes", "Thomas Paine"], "A classic of Realism, from 1884."],
        ["Which movement does Langston Hughes belong to?", "The Harlem Renaissance", ["The Puritans", "Transcendentalism", "The Revolution"], "In the 1920s."],
        ["Who wrote about his escape from slavery and became a famous speaker?", "Frederick Douglass", ["Henry David Thoreau", "Benjamin Franklin", "Edgar Allan Poe"], "His first book came out in 1845."]
      ],
      build: ["A talk across time", "Let two American writers from different times talk to each other.", ["Choose two writers and read at least five pages of each", "Choose a question for them: freedom, faith, money or nature", "Write a dialogue of two pages that fits what they really thought", "Use three real quotes and mark them", "Perform it with a friend or record both voices"]]
    },
    {
      id: "e11-rhetoric", title: "Rhetoric: how a text convinces", goal: "Write a rhetorical analysis of a speech.", words: "rhetoric, rhetorical analysis, audience, purpose, anaphora, parallelism, antithesis, rhetorical question, diction, gettysburg",
      explain: [
        "A **rhetorical analysis** doesn't ask whether you agree. It asks: **how** does this text work on its readers?",
        "Start with the situation: Who speaks? To whom? When and why? What should the audience think, feel or do afterward?",
        "Then look for the choices:",
        "| Choice | What it is | What it often does |\n|---|---|---|\n| Anaphora | the same beginning again and again | builds up force |\n| Parallelism | the same sentence pattern | rhythm, easy to remember |\n| Antithesis | opposites side by side | makes a choice clear |\n| Rhetorical question | a question without an answer | makes the audience think along |\n| Diction | choice of words | formal, warm, angry |\n| Allusion | hint at a known text | borrows its weight |",
        "**The formula of a good sentence:** *The author does X (quote) in order to Y, which makes the audience Z.*",
        "Don't look for as many devices as possible. Take two or three that carry the text, and explain them well."
      ],
      why: "Once you see how a text pulls at you, you can decide whether you want to be pulled.",
      example: ["**Abraham Lincoln, Gettysburg, 1863.** It was a cemetery for thousands of soldiers, in the middle of the Civil War.", "> *But, in a larger sense, we can not dedicate—we can not consecrate—we can not hallow—this ground. The brave men, living and dead, who struggled here, have consecrated it, far above our poor power to add or detract.*", "**Analysis:** Lincoln repeats *we can not* three times in order to make himself and the ceremony small. That makes the audience look away from the speaker and toward the dead. *Consecrate* and *hallow* are words from church, so the battlefield becomes holy ground.", "Then he turns it around: if the dead did their part, the living must finish the work. The mourners become people with a duty."],
      notes: ["\"Lincoln uses anaphora\" is worth nothing alone. \"...in order to...\" is where the analysis begins."],
      practice: [["\"Ask not what your country can do for you\", said Kennedy, and turned it around in the second half. Which device?", "Antithesis, with a chiasmus."], ["\"We will work. We will wait. We will win.\" Which device?", "Anaphora and parallelism."], ["What does \"in order to\" do in an analysis?", "It connects the device with its purpose."]],
      write: { task: ["Patrick Henry is said to have ended his speech in 1775 like this (the text was written down later):", "> *Is life so dear, or peace so sweet, as to be purchased at the price of chains and slavery? Forbid it, Almighty God! I know not what course others may take; but as for me, give me liberty or give me death!*", "He spoke to politicians in Virginia who hoped for peace with Britain. Analyze two choices in at least 90 words."], min: 90,
        check: ["I name speaker, audience and purpose", "I analyze exactly two or three choices", "Each has a short quote", "Each has \"in order to\" or something like it", "I don't say whether I agree"], hints: ["Which answer does the question allow?", "What about the way between liberty and death?"],
        sample: "Patrick Henry speaks to politicians who still hope for peace, and he wants them to prepare for war. First he asks a rhetorical question: \"Is life so dear, or peace so sweet, as to be purchased at the price of chains\". The only possible answer is no, so the audience has to agree with him before he has even demanded anything. The word \"purchased\" makes peace look like a bad deal. Then he uses antithesis: \"give me liberty or give me death\". He puts two extremes next to each other in order to remove the middle, which is exactly the place where his careful listeners are standing. By saying \"as for me\", he doesn't order them to follow. He makes everyone ask himself whether he would have the same courage." },
      quiz: [
        ["What does a rhetorical analysis ask?", "How the text works on its audience || Not whether it's right.", "Whether you agree || That's a different essay.", "When the author was born || Only if it matters for the situation."],
        ["\"I have a dream\" is repeated at the start of many sentences. What's that called?", "Anaphora || Martin Luther King Jr., 1963.", "Antithesis || That needs opposites.", "Irony || He meant every word."],
        ["Which sentence is real analysis?", "She lists the names of the dead in order to make a number feel like people. || Choice, purpose, effect.", "She uses many devices. || Which ones, and what for?", "The speech is very good. || That's a judgment."]
      ],
      exam: [
        ["What is an allusion?", "A hint at a well-known text or event", ["A wrong argument", "A question without an answer", "A summary"], "For example \"a Goliath of the industry\"."],
        ["\"It was the best of times, it was the worst of times.\" Which device is it mainly?", "Antithesis", ["Simile", "Allusion", "Foreshadowing"], "Opposites next to each other (Charles Dickens)."],
        ["What comes first in a rhetorical analysis?", "The situation: speaker, audience, purpose", ["Your own opinion", "A list of all devices", "The spelling"], "Choices only make sense for a certain audience."]
      ],
      build: ["Take an ad apart", "Analyze a commercial like a speech.", ["Choose an ad of 30 to 60 seconds", "Who should buy, and what should they feel?", "Note pictures, music, words and who speaks", "Write a page about the two strongest choices", "Write the honest version of the ad in three sentences"]]
    },
    {
      id: "e11-research", title: "Research and honest sources", goal: "Find good sources, use them fairly and cite them.", words: "research, source, citation, mla, apa, plagiarism, paraphrase, quote, bias, peer review, works cited, ai",
      explain: [
        "Research starts with a **question**, not with a topic. *Energy drinks* is a topic. *How do energy drinks change the sleep of teenagers?* is a question.",
        "- **Primary sources:** first hand, such as letters, laws, data, interviews.\n- **Secondary sources:** somebody explains them, such as textbooks and articles.",
        "**Check every source:** Who wrote it, and what do they know? What do they earn from it? How old is it? What's the proof? Do other, independent sources say the same? The best trick of professional fact-checkers: **leave the page** and look up what others say about it.",
        "**Three ways to use a source:** *Quote* (exact words with quotation marks), *paraphrase* (your own words and your own sentence structure), *summarize* (only the main idea). **All three need a citation.**",
        "**Plagiarism** is passing off others' words or ideas as your own. That includes a text from an AI, if you hand it in as yours. Ask your teacher what's allowed. An AI can help you find questions and gaps, but it can invent sources, so open every single one yourself.",
        "**MLA** is common in English classes: in the text `(Smith 24)`, and at the end a list called *Works Cited*. **APA** is common in social sciences: `(Smith, 2024, p. 24)`. Look up the exact form for each kind of source, and don't learn it by heart."
      ],
      why: "Anyone can find an answer in three seconds. The skill is to know whether it's true, and to give credit to the people who did the work.",
      example: ["**Original:** \"Teenagers who slept less than seven hours made twice as many mistakes in the driving test.\" (invented for this example)", "**Plagiarism, even with a citation:** Teens who slept under seven hours made two times as many errors in the driving test. *Only words were swapped.*", "**A good paraphrase:** Too little sleep doubled the number of mistakes behind the wheel in one study of young drivers (Lee 12)."],
      notes: ["Read, close the page, write from memory, then compare. That's how a real paraphrase is made.", "Write down the source at once. Later you won't find it again."],
      practice: [["A diary from 1862. Primary or secondary?", "Primary."], ["Do you have to cite that Paris is the capital of France?", "No, that's common knowledge."], ["A company that sells pillows writes about sleep. What do you do?", "Be careful: it earns money with the answer. Look for independent sources."]],
      write: { task: "Choose a question for a research paper. Write at least 100 words: the question, why it matters, which three kinds of sources you'd look for, and how you'd check one of them. Don't name sources that you haven't seen yourself.", min: 100,
        check: ["It's a question that can't be answered with one word", "It's small enough for a few pages", "I name three different kinds of sources", "I describe at least three steps to check one", "I invented nothing"], hints: ["Bad: \"Is music good?\" Better: \"How does music with lyrics change how well students remember a text?\""],
        sample: "My question is: How does a later start of school change the grades and the health of students in small towns? It matters because our school board is discussing it right now, and both sides only repeat their feelings. First, I would look for studies in scientific journals that compare the same school before and after a change. Second, I would use data from the school itself, such as how many students are late. Third, I would interview a bus driver and two parents, because the change is hardest for them. To check a study, I would look at who wrote it and who paid for it, how many students took part, and whether there was a group for comparison. Then I would leave the page and search for what other researchers say about it." },
      quiz: [
        ["You put a source into your own words. Do you need a citation?", "Yes || The idea still belongs to somebody else.", "No || Only the words are yours.", "Only if it's longer than a page || Length doesn't matter."],
        ["How do professional fact-checkers test a website?", "They leave it and look at what others say about it || That's called lateral reading.", "They read its About page and believe it || Anyone can write a nice one.", "They look at the design || Pretty pages can lie."],
        ["An AI gives you a perfect quote with a page number. What do you do?", "Find the original and check it || AIs can invent sources that sound real.", "Use it, the page number proves it || Page numbers can be invented as well.", "Cite the AI as the author of the quote || The quote may not even exist."]
      ],
      exam: [
        ["Which one is a primary source?", "A soldier's letter from 1944", ["A textbook about the war", "A film review", "An encyclopedia article"], "It comes from somebody who was there."],
        ["Which one is plagiarism?", "Copying a paragraph and changing a few words", ["Quoting with quotation marks and a source", "Summarizing with a source", "Using your own survey"], "Swapping words isn't a paraphrase."],
        ["What is the best research question?", "How did the new highway change the shops in our town?", ["What are shops?", "Is our town nice?", "Everything about highways"], "It's open, but small enough."]
      ],
      build: ["Annotated bibliography", "Collect five good sources for your question.", ["Find five sources, at least one of them primary", "Write the citation in MLA form for each. Check the form with a current guide", "Add three sentences to each: what does it say, how reliable is it, what will I use it for?", "Throw out one that failed your check, and say why", "Write a first answer to your question"]]
    },
    {
      id: "e11-synthesis", title: "Bringing sources together", goal: "Write an essay in which several sources talk to each other.", words: "synthesis, integrate quotes, signal phrase, argument, sources, position, transitions, style",
      explain: [
        "A **synthesis** isn't a row of summaries. Your thought leads, and the sources are your witnesses.",
        "**Look for the conversation:** Where do two sources agree? Where do they disagree, and why? What did nobody say?",
        "**Quote sandwich:**",
        "1. **Introduce:** who says it, and why do they count?\n2. **Quote:** short, only the strongest words.\n3. **Explain:** what does it mean for *your* point?",
        "**Signal phrases** say how the source stands: *argues, admits, warns, reports*. *Says* is always fine. *Proves* is only fine if it's true.",
        "**Style:** prefer strong verbs (*decided* rather than *made a decision*). Cut *very*, *really* and *in my opinion*. Mix long and short sentences. Prefer the active voice, unless the doer doesn't matter."
      ],
      why: "Decisions at work and in a church, a club or a town are made this way: listen to several people, weigh, then take a position.",
      example: ["**Without a sandwich:** Phones are a problem. \"Students lost six minutes per hour.\" This is bad.", "**With one:** *Phones cost more than the moment you look at them. Teacher Ana Ruiz, who timed her own classes for a month, reports that students \"lost six minutes per hour\" getting back to work. Over a school year, that's several weeks of lessons that nobody planned to give away.* (invented source)", "The last sentence is yours. That's where the grade is made."],
      notes: ["If you delete all quotes, your argument should still be understandable."],
      practice: [["Improve: \"The committee made a decision to give support to the project.\"", "\"The committee decided to support the project.\""], ["Your source isn't sure about its result. Which verb fits: proves or suggests?", "suggests"], ["What's missing after a quote that ends the paragraph?", "Your explanation."]],
      write: { task: ["Three invented voices about a curfew for teenagers:", "**A, a police officer:** \"After ten, half of our calls involve minors.\"\n**B, a parent:** \"My son works until ten. Should he be fined for having a job?\"\n**C, a researcher:** \"In the towns we studied, crime by minors hardly changed after a curfew.\"", "Take a position in at least 100 words. Use at least two voices with a quote sandwich."], min: 100,
        check: ["My position is clear in the first two sentences", "At least two voices, introduced and explained", "I show where they agree or disagree", "The quotes are short", "My last sentence is my own thought"], hints: ["Does C disprove A? Look closely: they talk about different things."],
        sample: "Our town shouldn't introduce a curfew, but it should do something about the nights. The police have a real reason to worry. One officer reports that \"half of our calls\" after ten involve minors. This doesn't tell us, however, whether a curfew would help. A researcher who studied other towns warns that crime \"hardly changed\" after one. The two don't contradict each other: one describes the problem, the other says that this medicine doesn't work. A parent names the price. Her son \"works until ten\" and would be punished for being responsible. So the rule would hit the wrong people without reaching the right ones. I'd rather spend the money on a gym that stays open until midnight, because a place to go does more than a rule about where not to be." },
      quiz: [
        ["What comes after a quote?", "Your explanation || Say what it means for your point.", "The next quote || Then the sources talk, but you don't.", "A new topic || The quote would hang in the air."],
        ["What is the difference between a synthesis and a summary?", "In a synthesis, your own idea leads || The sources support it or challenge it.", "A synthesis is longer || Length isn't the point.", "There is none || A summary has no position of its own."],
        ["Which sentence is strongest?", "The storm destroyed the bridge. || Short, active, strong verb.", "The bridge was very badly damaged by the storm, really. || Filler words.", "There was destruction of the bridge due to the storm. || A noun hides the verb."]
      ],
      exam: [
        ["What does a signal phrase do?", "It introduces who is speaking", ["It ends the essay", "It replaces the citation", "It hides the source"], "For example: \"Historian Jane Doe argues that...\""],
        ["Which verb fits if a source gives in on a point?", "Admits", ["Insists", "Denies", "Demands"], "The verb shows the attitude."],
        ["Two sources disagree. What do you do in a synthesis?", "Explain why, and take a position", ["Leave one out", "Quote both without a comment", "Take the average"], "The disagreement is often the most interesting part."]
      ],
      build: ["The research paper", "This is the class project. Answer your own question with real sources.", ["Use your question and your five sources from [the last lesson](#/lesson/high-school-english/e11-research)", "Write a thesis that answers the question", "Make an outline in which every paragraph has at least one source and one thought of your own", "Write 1,200 to 1,800 words with quote sandwiches", "Include the best argument against you", "Check every quote with the original and write the Works Cited", "Revise first, then edit", "Present the result in three minutes to someone who knows nothing about it"]]
    }
  ]);
})();
