// english-9.js = High School English, class 1. How to write a class: see the top of js/courses/high-school.js
// All quoted literature in the English classes is old enough to be in the public domain. Keep it that way: don't paste newer texts in here.
(() => {
  MB.schoolClass("high-school-english", {
    id: "english-9", title: "English 9: Sentences, stories and first essays", project: "e9-speaking",
    text: "The base for everything else: correct sentences, strong paragraphs, reading stories closely, and speaking in front of people.",
    skills: ["Writing complete, correct sentences", "Building a paragraph with a point and proof", "Explaining how a story works", "Giving a short speech"],
    resources: [["OpenStax Writing Guide with Handbook", "https://openstax.org/details/books/writing-guide", "a complete free textbook"], ["Project Gutenberg", "https://www.gutenberg.org/", "thousands of free classic books"]]
  }, [
    {
      id: "e9-sentences", title: "Complete sentences and punctuation", goal: "Find and repair fragments, run-ons and comma mistakes.", words: "sentence, fragment, run-on, comma splice, clause, semicolon, apostrophe, subject, verb, agreement",
      explain: [
        "A sentence needs a **subject** (who?) and a **verb** (does what?), and it has to be a complete thought.",
        "- An **independent clause** can stand alone: *The bell rang.*\n- A **dependent clause** can't: *When the bell rang* ... and then what?",
        "**Three common mistakes:**",
        "| Mistake | Example | Repair |\n|---|---|---|\n| Fragment | Because it rained. | We stayed home because it rained. |\n| Run-on | It rained we stayed home. | It rained, so we stayed home. |\n| Comma splice | It rained, we stayed home. | It rained; we stayed home. |",
        "**You can join two full sentences in four ways:** a period, a semicolon, a comma with *for, and, nor, but, or, yet, so*, or a word such as *because* or *although*.",
        "**Commas** go after an introduction (*After lunch, we left.*), between things in a list, and around extra information (*My brother, who lives in Ohio, called.*).",
        "**Apostrophes** show that something belongs to someone (*the dog's bowl*, *the dogs' bowls*) or that letters are missing (*it's = it is*). *Its* without one means *belonging to it*.",
        "**Agreement:** the verb follows the subject, not the nearest word. *The box of nails is heavy.* (It is the box that is heavy.)"
      ],
      why: "Readers trust clean sentences. One missing comma can change a meaning: \"Let's eat, Grandma\" and \"Let's eat Grandma\" are two very different dinners.",
      example: ["**Repair this:** *Running down the street, the bus was missed by Tom he was late again.*", "1. Who was running? Tom, not the bus. An introduction has to fit the subject right after it.", "2. *he was late again* is a second full sentence.", "**Better:** *Running down the street, Tom missed the bus. He was late again.*"],
      notes: ["Read it out loud. Where your voice drops and stops, there's usually a period."],
      practice: [["Fragment or sentence: \"Although she trained every day.\"", "Fragment. We're waiting for the rest."], ["its or it's: \"The team lost ___ captain.\"", "its"], ["is or are: \"Each of the players ___ ready.\"", "is. The subject is *each*."]],
      write: { task: ["Rewrite this text without mistakes. You may split and join sentences.", "*My cousin plays the drums he is really good. Because he practices every day. The bands first concert was in june, everybody came. Each of the songs were loud but nobody left its a small town and there is'nt much to do.*"], min: 40,
        check: ["Every sentence has a subject and a verb and can stand alone", "No two full sentences are joined with only a comma", "band's, June, it's and isn't are right", "\"Each of the songs was\"", "I read it out loud"], hints: ["There are at least seven mistakes.", "Start by finding all the verbs."],
        sample: "My cousin plays the drums, and he is really good because he practices every day. The band's first concert was in June, and everybody came. Each of the songs was loud, but nobody left. It's a small town, and there isn't much to do." },
      quiz: [
        ["Which one is correct?", "She was tired, but she kept going. || A comma and *but* join two full sentences.", "She was tired, she kept going. || That's a comma splice.", "She was tired but. She kept going. || The first part isn't complete."],
        ["Which one is right?", "The list of names is on the desk. || The subject is *list*.", "The list of names are on the desk. || *Names* isn't the subject.", "The list of name's is on the desk. || No apostrophe in a plural."],
        ["What does a semicolon do?", "It joins two full sentences that belong together || On both sides there has to be a full sentence.", "It introduces a list || That's a colon.", "It ends a question || That's a question mark."]
      ],
      exam: [
        ["Which one is a fragment?", "While the others were sleeping.", ["The others were sleeping.", "Go!", "He slept while we worked."], "It starts with *while* and leaves you waiting. \"Go!\" is complete: the subject is *you*."],
        ["Which sentence uses the apostrophe correctly?", "The girls' team won its game.", ["The girl's team won it's game.", "The girls team won its' game.", "The girls' team won it's game."], "Several girls: girls'. Belonging to it: its."],
        ["Where does the comma belong? \"After the long game we went home\"", "After *game*", ["After *long*", "After *we*", "Nowhere"], "It ends the introduction."]
      ],
      build: ["Your personal mistake list", "Find the three mistakes you make most.", ["Collect three texts you wrote, such as messages or schoolwork", "Mark every mistake from this lesson", "Count which kind comes most often", "Write a rule in your own words for your top three, with an example", "Check your next text only for these three"]]
    },
    {
      id: "e9-paragraphs", title: "Paragraphs that prove a point", goal: "Write a paragraph with a claim, proof and an explanation.", words: "paragraph, topic sentence, evidence, transition, claim, coherence, concluding sentence",
      explain: [
        "A good paragraph makes **one** point. It has four parts.",
        "1. **Claim:** a topic sentence that says your point.\n2. **Evidence:** a fact, an example or a quote.\n3. **Explanation:** why the evidence proves the claim. This part is forgotten most often.\n4. **Link:** a last sentence that rounds it off or leads to the next point.",
        "A claim has to be something a person could disagree with. *Our school has a cafeteria* is a fact. *Our school should open the cafeteria in the morning* is a claim.",
        "**Transitions** show how ideas are connected: *for example, however, as a result, in the same way*. Choose the one that is true. *However* needs a real contrast.",
        "**Cut what doesn't belong.** If a sentence is interesting but proves something else, it goes into another paragraph."
      ],
      why: "An essay, an email to a boss and a YouTube script are all chains of paragraphs. If you can build one, you can build them all.",
      example: ["*Learning an instrument teaches patience. When I started guitar, I needed six weeks for one clean chord change, and I wanted to quit in every one of them. There was no trick that made it faster. Only ten minutes a day did. Now, when a math topic feels impossible, I know that the feeling passes if I keep going.*", "**Claim:** teaches patience. **Evidence:** six weeks for one chord change. **Explanation:** no trick, only daily practice. **Link:** the same helps in math."],
      notes: ["Ask after each piece of evidence: *So what?* The answer is your explanation."],
      practice: [["Fact or claim: \"Basketball was invented in 1891.\"", "A fact."], ["Make a claim out of it.", "For example: \"Basketball is the best sport for small towns.\""], ["Which transition fits? \"The plan was cheap. ___, it didn't work.\"", "However"]],
      write: { task: "Write a paragraph of at least 80 words with this claim, or its opposite: *Everybody should learn to cook before leaving home.*", min: 80,
        check: ["My first sentence says the claim", "I give at least one concrete example", "I explain why the example proves the claim", "Every sentence belongs to this one point", "The last sentence rounds it off without only repeating the first"], hints: ["Use something you really saw.", "What happens to somebody who can't cook?"],
        sample: "Everybody should learn to cook before leaving home, because it saves both money and health. When my older brother moved out, he could make toast and nothing else. In his first month he spent over three hundred dollars on delivery food, more than he paid for his car. Then our aunt taught him five simple meals. The next month his food cost less than half, and he stopped feeling tired all day. The five meals weren't fancy, but they gave him a choice he didn't have before. A person who can cook decides what to eat. A person who can't takes what somebody else is selling." },
      quiz: [
        ["What is missing? \"Dogs are good for old people. My grandma has a dog. The end.\"", "The explanation || How does the dog help her?", "The claim || It's the first sentence.", "A longer title || That wouldn't help."],
        ["Which one is a claim?", "Phones should stay out of the classroom. || Somebody could disagree.", "Many students own a phone. || A fact.", "What about phones? || A question."],
        ["You have a funny story that has nothing to do with your point. What do you do?", "Leave it out || Or save it for another text.", "Put it at the end || It would weaken your point.", "Put it into brackets || It still doesn't belong."]
      ],
      exam: [
        ["Which part explains why the evidence matters?", "The explanation", ["The topic sentence", "The title", "The transition"], "It answers: so what?"],
        ["Which word shows a result?", "Therefore", ["However", "Similarly", "For example"], "The others show contrast, likeness and an example."],
        ["How many main points should a paragraph have?", "One", ["Three", "As many as possible", "None"], "A new point gets a new paragraph."]
      ],
      build: ["One point, three ways", "Write the same paragraph for three readers.", ["Choose a claim you care about", "Write it for a friend, for a teacher and for a ten-year-old", "Keep the claim, but change words, examples and length", "Mark claim, evidence and explanation in three colors", "Ask somebody which one convinced them most, and why"]]
    },
    {
      id: "e9-stories", title: "How stories work", goal: "Explain plot, character, setting and theme with proof from the text.", words: "plot, conflict, climax, character, setting, theme, narrator, point of view, foreshadowing, irony, inference",
      explain: [
        "Most stories follow a line: **exposition** (who and where), **rising action** (it gets harder), **climax** (the turning point), **falling action**, **resolution**.",
        "The engine is the **conflict**: a person against another person, nature, society or themselves.",
        "**Characters** are shown by what they say, think and do, and how others react. **Round** characters have several sides, **flat** ones only one. **Dynamic** ones change, **static** ones stay the same.",
        "**Who tells it?** First person (*I*), third person limited (we know one person's thoughts), third person omniscient (we know everybody's). An **unreliable narrator** can't be trusted completely.",
        "The **theme** is what the story says about life, in a full sentence. *Friendship* is a topic. *True friends tell you what you don't want to hear* is a theme.",
        "Authors also use **foreshadowing** (hints of what's coming) and **irony** (the opposite of what you expect).",
        "An **inference** is a conclusion from hints: `what the text says + what you know`."
      ],
      why: "It makes you a better reader, and a better storyteller too. Every good video has a conflict and a turning point.",
      example: ["Edgar Allan Poe begins \"The Tell-Tale Heart\" (1843) like this:", "> *True!—nervous—very, very dreadfully nervous I had been and am; but why will you say that I am mad?*", "**What can you infer?** Nobody asked, and still the narrator defends himself. The short, broken pieces sound nervous.", "**Conclusion:** he's probably an unreliable narrator. Poe never says so. He lets you find out."],
      notes: ["Always point to the words that gave you the idea."],
      practice: [["Name the conflict: a climber fights through a snowstorm.", "Person against nature."], ["Topic or theme: \"Courage\"?", "A topic. A theme would be: \"Courage means acting although you're afraid.\""], ["The thief is robbed on the way home. What's that called?", "Irony."]],
      write: { task: ["Read this short text:", "*Mara set two plates on the table, as she did every evening. She looked at the second one for a while. Then she put it back into the cupboard, very quietly, although nobody was sleeping.*", "What happened to Mara? Explain your inference in at least 70 words and use at least two details from the text."], min: 70,
        check: ["I say clearly what I think happened", "I quote or name at least two details", "I explain what each detail shows", "I say that it's an inference, not a certainty", "I name the mood of the text"], hints: ["Why two plates? Why quietly?", "What is *not* said?"],
        sample: "I think that Mara lost somebody she lived with, probably her husband or a parent, and that it happened not long ago. She sets \"two plates\" on the table \"as she did every evening\". This shows that it's still a habit. Then she remembers and puts one back. She does it \"very quietly, although nobody was sleeping\", as if she didn't want to disturb somebody, or as if a loud noise would make it more real. The text never says that anybody died. The person could also have moved away. But the slow, silent movements make the mood sad, and that fits a loss best." },
      quiz: [
        ["What is a theme?", "A statement about life that the story shows || In a full sentence.", "The place of the story || That's the setting.", "The main event || That's the climax."],
        ["The narrator knows the thoughts of every person. What is that?", "Third person omniscient || Omniscient means knowing everything.", "First person || Then he would say *I*.", "Third person limited || Then he'd know only one."],
        ["What does an inference need?", "Hints from the text and your own knowledge || Without the text it's only a guess.", "Only your opinion || You need proof.", "A sentence that says it directly || Then you wouldn't need to infer."]
      ],
      exam: [
        ["What is the climax?", "The turning point with the most tension", ["The beginning", "The moral", "The last sentence"], "After it, the conflict gets solved."],
        ["A character learns to forgive during the story. What kind of character is it?", "Dynamic", ["Static", "Flat", "Omniscient"], "A dynamic character changes."],
        ["Early in a story, a gun hangs on the wall, and the author describes it at length. What is it probably?", "Foreshadowing", ["Irony", "A flashback", "The resolution"], "It hints that the gun will matter."]
      ],
      build: ["A story in 300 words", "Write a very short story with everything that belongs to one.", ["Choose one person, one place and one conflict", "Decide who tells it", "Start in the middle of the action", "Let something change at the climax", "Never write the theme down. Ask a reader to name it, and see whether it comes across"]]
    },
    {
      id: "e9-speaking", title: "Reading a play and speaking up", goal: "Understand Shakespeare's language and give a short speech.", words: "drama, shakespeare, romeo and juliet, monologue, soliloquy, dialogue, speech, audience, eye contact",
      explain: [
        "A play is made of **dialogue**. There's no narrator, so you find out everything from what people say and do. **Stage directions** tell the actors what to do.",
        "- **Monologue:** a long speech to others.\n- **Soliloquy:** a person alone on stage thinks out loud.\n- **Aside:** a short remark only the audience hears.\n- **Dramatic irony:** we know something the person on stage doesn't.",
        "**Reading Shakespeare:** *thou* and *thee* mean you, *thy* your, *hath* has, *wherefore* why. Look for the verb first, then for who does it. Read to the punctuation, not to the end of the line.",
        "In *Romeo and Juliet*, Juliet says: *O Romeo, Romeo, wherefore art thou Romeo?* She doesn't ask where he is. She asks **why** he has to be Romeo, a member of the family that hates hers.",
        "**A good speech** has a strong first sentence, one message, two or three examples and a clear ending. Speak slower than feels natural, look at one person at a time, and pause after what matters. Notes with keywords beat a text that you read out."
      ],
      why: "You'll speak up in class, in a job interview and maybe in front of a camera. It's a skill, and skills grow with practice.",
      example: ["**From** *Macbeth*, **Act 5:**", "> *Out, out, brief candle!*\n> *Life's but a walking shadow, a poor player*\n> *That struts and frets his hour upon the stage*\n> *And then is heard no more.*", "In plain words: life is short like a candle. It's like an actor who shows off and worries for an hour, and then nobody hears from him again.", "He says this just after he heard that his wife is dead. It's a soliloquy of a man for whom nothing matters anymore."],
      notes: ["Shakespeare wrote for the stage. Listen to a scene, and half of the difficult words explain themselves."],
      practice: [["\"What hast thou done?\" In today's English?", "\"What have you done?\""], ["The audience knows that Juliet is only asleep. Romeo thinks she's dead. What's that called?", "Dramatic irony."], ["What should be on a note card for a speech?", "Keywords, numbers and names. No full sentences, except maybe the first one."]],
      write: { task: "Write a speech of one minute (at least 100 words) for your class or your community: *One thing I wish more people would try.* Then give it out loud once with a timer.", min: 100,
        check: ["My first sentence makes people listen", "There is only one message", "I tell at least one real example", "The sentences are short enough to say out loud", "The end tells people what to do", "I said it out loud once"], hints: ["Don't start with \"My speech is about\".", "Start with a moment: where were you, and what happened?"],
        sample: "Last summer I was awake at five in the morning, and I was angry about it. My dog wanted to go out. So I went, in my pajamas, with my shoes on the wrong feet. And then I saw our street. No cars. No noise. A fox sat on the neighbor's steps as if he had paid for them. I have lived there for nine years, and I had never seen that street before. So here's what I wish more people would try: get up early once a week, and go outside without your phone. You don't have to run. You don't have to be productive. Just walk once around the block. This Saturday, set your alarm for six. If you hate it, blame me. If you see the fox, say hello." },
      quiz: [
        ["What does \"wherefore\" mean?", "Why || \"Wherefore art thou Romeo\" means why are you Romeo.", "Where || The most common mistake about this play.", "Therefore || It asks, it doesn't conclude."],
        ["What is a soliloquy?", "A person alone on stage thinks out loud || We hear the true thoughts.", "A conversation || That's a dialogue.", "A song || Some plays have those as well."],
        ["What helps most in a speech?", "One clear message || People remember one thing, seldom seven.", "As many facts as possible || They blur together.", "Reading every word from the page || You lose the eyes of the people."]
      ],
      exam: [
        ["What does \"thy name\" mean?", "Your name", ["My name", "The name", "Their name"], "Thou = you, thy = your."],
        ["What tells the actors how to move?", "Stage directions", ["The soliloquy", "The theme", "The rhyme"], "They are usually printed in italics."],
        ["What is the best start for a speech?", "A short, concrete moment", ["\"My speech is about...\"", "An apology", "A definition from the dictionary"], "It puts the audience into the middle of things."]
      ],
      build: ["Your first portfolio", "This is the class project. Collect your best work of the year and present it.", ["Choose a paragraph, your short story and your speech", "Improve each one with the check lists of this class, and keep the old version", "Write half a page on each: what did I change, and why?", "Read a short classic story, for example by Poe or O. Henry, and write one page about its theme with three quotes", "Record your speech on video and watch it once without judging yourself", "Show everything to someone you trust and ask for one strength and one next step"]]
    }
  ]);
})();
