// english-10.js = High School English, class 2. How to write a class: see the top of js/courses/high-school.js
(() => {
  MB.schoolClass("high-school-english", {
    id: "english-10", title: "English 10: World literature and the essay", project: "e10-argument",
    text: "Write a full essay with a thesis, read poems and texts from many countries, and argue fairly.",
    skills: ["Writing a thesis and a five-part essay", "Explaining a poem's images and sound", "Comparing two texts", "Arguing fairly and spotting false logic"],
    resources: [["OpenStax Writing Guide with Handbook", "https://openstax.org/details/books/writing-guide", "a complete free textbook"], ["Poetry Foundation", "https://www.poetryfoundation.org/", "thousands of poems to read for free"]]
  }, [
    {
      id: "e10-thesis", title: "The thesis and the essay", goal: "Plan and write an essay that proves one idea.", words: "thesis, essay, introduction, conclusion, outline, body paragraph, revision, structure",
      explain: [
        "The **thesis** is your whole essay in one sentence. It says *what* you claim and *why*.",
        "| Weak | Why | Strong |\n|---|---|---|\n| This essay is about social media. | only a topic | Teenagers should have one phone-free day a week, because it improves sleep and brings back real conversation. |\n| Social media is bad. | too broad | |\n| Many teenagers use social media. | a fact, nobody disagrees | |",
        "**The plan:**",
        "1. **Introduction:** something that catches the reader, a bit of background, the thesis.\n2. **Body:** one paragraph per reason, each with claim, evidence and explanation.\n3. **The other side:** its best argument and your answer.\n4. **Conclusion:** what follows from it. Don't just copy the introduction.",
        "Five paragraphs are a good training shape, not a law. Use as many as your reasons need.",
        "**Writing is rewriting.** First **revise**: is the thesis clear, is the order right, is something missing? Only then **edit** the spelling and the commas. Whoever polishes too early polishes sentences that will be cut."
      ],
      why: "Applications, reports, speeches and court decisions all follow this pattern: claim, reasons, other side, conclusion.",
      example: ["**Topic:** homework. **Question:** does it help? **Answer:** yes, but only a little of it.", "**Thesis:** *Schools should limit homework to one hour a night, because practice helps in small portions, but too much of it costs the sleep that learning needs.*", "The outline writes itself: paragraph 1 is small portions, 2 is sleep, 3 answers \"more homework means more discipline\"."],
      notes: ["Test: could a sensible person say the opposite? If not, it isn't a thesis yet."],
      practice: [["Improve: \"Sports are important.\"", "For example: \"Every school should offer a sport without competition, because many students quit when only winning counts.\""], ["Where does the thesis usually go?", "At the end of the introduction."], ["What do you fix first, commas or the order of your reasons?", "The order."]],
      write: { task: "Choose a question you care about. Write the introduction with a thesis, and an outline with two reasons and one argument of the other side with your answer. At least 100 words in total.", min: 100,
        check: ["The first sentence makes me want to read on", "The thesis says what and why", "Someone could disagree with it", "Each reason in the outline proves the thesis", "I chose the best argument of the other side, not a silly one"], hints: ["Write the thesis first and the first sentence last."],
        sample: "On the first day of my summer job, I had to count out change for a customer, and I couldn't do it. The line behind her got longer, and so did my ears. I had passed algebra with an A. Every high school should teach one semester of everyday money, because students need it from their first paycheck on, and because mistakes with credit follow them for years.\n\nReason 1: The need comes early. Many students have a job, a bank account or a phone contract before they turn eighteen.\n\nReason 2: The mistakes are expensive. Example with numbers: 1,000 dollars on a credit card with 24 percent interest.\n\nOther side: \"That's the job of the parents.\" My answer: Many parents never learned it either, and school is the one place that reaches everybody." },
      quiz: [
        ["Which one is the best thesis?", "Our town should build bike lanes, because they make the way to school safer and cheaper. || What and why.", "Bikes have two wheels. || A fact.", "In this essay I'll talk about bikes. || An announcement, not a claim."],
        ["What belongs in the conclusion?", "What follows from what you proved || Give the reader something to take along.", "A completely new argument || There's no room left to prove it.", "The introduction, word for word || The reader knows it already."],
        ["What does revising mean?", "Looking at the ideas and their order again || Re-vision: seeing again.", "Correcting spelling || That's editing, and it comes later.", "Making the text longer || It often gets shorter."]
      ],
      exam: [
        ["What is the problem with the thesis \"Pollution is bad\"?", "It's too broad and nobody disagrees", ["It's too long", "It has no question mark", "It's too personal"], "Whose pollution, and what should happen?"],
        ["What does a body paragraph do?", "It proves one reason for the thesis", ["It repeats the thesis", "It lists all reasons", "It introduces the author"], "One paragraph, one reason."],
        ["What comes first when you improve a draft?", "Ideas and order", ["Spelling", "Font", "Commas"], "Why polish a sentence that will be cut?"]
      ],
      build: ["The whole essay", "Turn your outline into a finished essay.", ["Write the draft in one sitting, without correcting", "Leave it alone for a day", "Revise: underline the thesis and check every paragraph against it", "Edit: read it out loud, backward, sentence by sentence", "Give it to a reader who disagrees with you, and improve what they could easily attack"]]
    },
    {
      id: "e10-poetry", title: "Reading poetry", goal: "Explain what a poem says and how its form helps.", words: "poem, metaphor, simile, personification, symbol, rhyme, meter, sonnet, haiku, alliteration, imagery, tone",
      explain: [
        "A poem says much with few words. Read it three times: once to listen, once to understand, once to ask *how does it do that?*",
        "| Tool | What it is | Example |\n|---|---|---|\n| Simile | comparison with *like* or *as* | quiet as snow |\n| Metaphor | one thing *is* another | her voice was a warm blanket |\n| Personification | a thing acts like a person | the wind knocked at the door |\n| Symbol | a thing that stands for more | a road for a choice |\n| Alliteration | same sound at the start | wild, wet wind |",
        "**Form:** a **stanza** is a group of lines. **Meter** is the pattern of strong and weak beats: *shall I comPARE thee TO a SUMmer's DAY* is **iambic pentameter**, five times weak-strong. A **sonnet** has 14 lines. A **haiku** is a very short form from Japan. **Free verse** has no fixed pattern.",
        "**Tone** is the attitude of the speaker, **mood** is what you feel. And the **speaker** isn't automatically the poet.",
        "Don't just list the tools. Say what each one *does*."
      ],
      why: "Songs, rap, psalms and good slogans use the same tools. Whoever sees them can also use them.",
      example: ["**Emily Dickinson** (published 1891):", "> *\"Hope\" is the thing with feathers*\n> *That perches in the soul*\n> *And sings the tune without the words*\n> *And never stops at all*", "**What does it say?** Hope is always there, even when we can't explain it.", "**How?** With one metaphor through the whole stanza: hope is a bird. It *perches*, so it's light and could be scared away. But it *never stops* singing. *Without the words* means that hope needs no reasons.", "Compare the plain version: \"Hope is important and lasts long.\" It says the same, and nobody remembers it."],
      notes: ["If you write \"The poet uses a metaphor\", go on with \"which shows that...\"."],
      practice: [["Simile or metaphor: \"Life is a broken-winged bird\"?", "A metaphor. There's no *like* or *as*."], ["What could a sunrise be a symbol for?", "A new beginning or hope."], ["How many lines does a sonnet have?", "14"]],
      write: { task: ["Read the end of Robert Frost's \"The Road Not Taken\" (1916):", "> *I shall be telling this with a sigh*\n> *Somewhere ages and ages hence:*\n> *Two roads diverged in a wood, and I—*\n> *I took the one less traveled by,*\n> *And that has made all the difference.*", "What do the roads stand for, and what is the tone? At least 80 words with two quotes. A hint for experts: earlier in the poem, he says that both roads were worn *really about the same*."], min: 80,
        check: ["I say what the roads symbolize", "I quote at least twice, with quotation marks", "I explain what the quotes show", "I name the tone and prove it", "I don't only retell the poem"], hints: ["Is the sigh happy or sad? Could it be both?", "He says what he *will* tell one day. Is it true?"],
        sample: "The two roads stand for a decision in life that you can't take back. When you choose one way, you'll never know the other. The speaker imagines that he will talk about it \"ages and ages hence\", as an old man. The tone is thoughtful, and a bit sad, because he says it \"with a sigh\". Many people read the last line as proud: he was brave and went his own way. But earlier both roads were worn \"really about the same\". So maybe the difference wasn't real. I think Frost shows how we make up stories about our choices later, so that they seem to have a meaning. That makes the poem less heroic, but more honest." },
      quiz: [
        ["\"The sun smiled at us.\" What is it?", "Personification || Only people smile.", "A simile || There's no *like*.", "Alliteration || It's about sounds."],
        ["What is the difference between tone and mood?", "Tone is the speaker's attitude, mood is the reader's feeling || A cheerful tone can create an uneasy mood.", "There is none || They often fit together, but they're not the same.", "Tone is the rhyme || Rhyme is part of the sound."],
        ["Who says *I* in a poem?", "The speaker, who may be somebody the poet made up || Like a character in a story.", "Always the poet || Poets can speak as a king, a child or a tree.", "The reader || The reader is *you*."]
      ],
      exam: [
        ["Which one is a simile?", "He ran like the wind.", ["He was the wind.", "The wind ran after him.", "The wild wind was wet."], "It compares with *like*."],
        ["What is iambic pentameter?", "Five pairs of weak and strong beats per line", ["Fourteen lines", "Five lines per stanza", "A poem without rhyme"], "Shakespeare used it in most of his plays."],
        ["\"Peter Piper picked a peck\" is an example of what?", "Alliteration", ["Metaphor", "Irony", "Free verse"], "The same sound at the beginning."]
      ],
      build: ["Three poems", "Write one feeling in three forms.", ["Choose a feeling or a moment", "Write it as a haiku, in free verse and with rhymes", "Use one metaphor that nobody has heard before. Avoid hearts, storms and roses", "Read all three out loud and count the beats", "Write three sentences about which form fits best and why"]]
    },
    {
      id: "e10-world", title: "World literature and comparing texts", goal: "Compare two texts from different times or places.", words: "world literature, epic, myth, tragedy, compare, contrast, context, hero, archetype, sophocles, homer",
      explain: [
        "People everywhere tell stories about the same questions: What makes a hero? What do we owe our family? Why do good people suffer? But the answers differ with time and place. That's the **context**.",
        "Some milestones you can read for free:",
        "- **Gilgamesh** (Mesopotamia): a king looks for eternal life.\n- **The Odyssey** (Homer, Greece): ten years on the way home.\n- **Antigone** (Sophocles, Greece): the law against conscience.\n- **The Book of Job** (the Bible): suffering without an answer that explains everything.\n- **One Thousand and One Nights** (Middle East): stories that save a life.\n- **Les Misérables** (Victor Hugo, France): law and mercy.\n- **The Death of Ivan Ilyich** (Leo Tolstoy, Russia): what counts at the end.",
        "**Greek tragedy:** a great person falls through a mistake (**hamartia**), often because of pride (**hubris**). An **archetype** is a figure that shows up everywhere: the mentor, the trickster, the hero on a journey.",
        "**To compare:** choose two or three points that matter, and look at both texts for each point. Say not only *that* they differ, but *what it shows*. Words that help: *both, while, in contrast, likewise*."
      ],
      why: "Reading how others thought 2,500 years ago shows you which of your own ideas are universal and which are just your time.",
      example: ["**Heroes compared: Achilles and the Good Samaritan**", "Achilles, in Homer's *Iliad*, is a hero because he's the strongest. He fights for honor and wants to be remembered.", "The Samaritan, in Luke 10, isn't strong or famous. He's a hero because he stops for a stranger who belongs to another people. We never learn his name.", "**What does it show?** One text measures greatness by glory, the other by mercy. Both ask: what should people say about you?"],
      notes: ["Point by point is easier to read than first all of text A, then all of text B."],
      practice: [["What is hubris?", "Dangerous pride."], ["Antigone buries her brother, although the king forbids it. What is the conflict?", "Law against conscience, or person against society."], ["What is an archetype?", "A kind of figure or story that shows up in many cultures."]],
      write: { task: "Compare two stories you know well in at least 100 words. They should come from different times or places. A Bible story, a fairy tale, a book or a film all count. Use two points of comparison.", min: 100,
        check: ["I name both texts and where they come from", "I use two clear points of comparison", "I talk about both texts for each point", "I name one thing they share and one that differs", "I say what the difference shows"], hints: ["What does the hero want, and what does it cost?", "Who has power at the end?"],
        sample: "David and Goliath from the Bible and the fairy tale of Jack and the Beanstalk are both about a small person who defeats a giant. The first point is how they win. David uses a skill he learned as a shepherd, and he trusts God. Jack uses luck, magic and speed. The second point is why they fight. David fights in the open to protect his people. Jack steals from the giant, first because he is hungry and later because he wants more. Both stories give hope to people who feel small. But they measure goodness differently: David is a model to follow, while Jack is only a boy who gets away with it. That shows me that a story can cheer for somebody without saying that he is right." },
      quiz: [
        ["What does context mean?", "The time, place and culture of a text || It helps you understand why people act as they do.", "The content || That's what happens.", "The last chapter || That's the ending."],
        ["What is a good comparison?", "Both texts for each point, and what the difference shows || So the reader sees a result.", "A list of all differences || Lists don't explain.", "Two separate summaries || Then the reader has to do the comparing."],
        ["Why does a hero in a Greek tragedy usually fall?", "Because of his own mistake, often pride || That's what makes it tragic.", "Because of bad luck only || Chance alone isn't a tragedy in this sense.", "Because he is evil || He's usually great, but not perfect."]
      ],
      exam: [
        ["Who wrote *Antigone*?", "Sophocles", ["Homer", "Shakespeare", "Tolstoy"], "In Athens, in the 5th century BC."],
        ["What is the *Odyssey* about?", "A hero's long way home", ["The fall of a proud king of Thebes", "A ship that hunts a whale", "The creation of the world"], "Odysseus needs ten years after the Trojan War."],
        ["Which word shows a contrast?", "Whereas", ["Likewise", "Both", "Furthermore"], "The others show likeness or add something."]
      ],
      build: ["A story from another place", "Read and present a story from a culture that isn't yours.", ["Find a myth or folk tale, for example in the library or on Project Gutenberg", "Retell it in one minute, out loud", "Find out two facts about the time or place that help to understand it", "Compare it with a story you grew up with", "Say what surprised you, with respect for the people who tell it"]]
    },
    {
      id: "e10-argument", title: "Fair arguments and false logic", goal: "Build an honest argument and recognize tricks.", words: "argument, logical fallacy, straw man, ad hominem, counterargument, ethos, pathos, logos, slippery slope, false dilemma",
      explain: [
        "The Greek thinker Aristotle described three ways to convince people.",
        "- **Logos:** reasons and facts\n- **Ethos:** trust in the person who speaks\n- **Pathos:** feelings",
        "All three are allowed. It gets dishonest when a feeling replaces the reason.",
        "**Common fallacies, arguments that only look right:**",
        "| Name | Trick |\n|---|---|\n| Ad hominem | attacks the person, not the argument |\n| Straw man | twists what the other said, then attacks that |\n| False dilemma | pretends there are only two choices |\n| Slippery slope | one small step leads to disaster, without proof |\n| Bandwagon | everybody does it, so it's right |\n| Hasty generalization | two cases, and a rule for everyone |\n| Circular reasoning | it's true because it's true |",
        "**The strongest move is fairness.** Describe the other side so well that they would say \"Yes, exactly\". Then answer. Admit it where they're right: that builds ethos.",
        "**Know your reader.** What do they already believe, what do they fear, which proof do they accept?"
      ],
      why: "Ads, politics, comment sections and even friends use these tricks, often without noticing. So do you and I. Knowing the names helps to stop.",
      example: ["**A:** \"I think we should eat less fast food.\"", "**B:** \"So you want to forbid people to enjoy anything!\"", "That's a **straw man**. A spoke about less, not about forbidding everything.", "**Fair:** \"You're worried about health. I share that. But for families with two jobs it's often the only quick meal. What could they do instead?\""],
      notes: ["A fallacy in the argument doesn't prove that the conclusion is wrong. It only isn't proven yet."],
      practice: [["\"You can't trust her opinion on taxes, look at her clothes.\"", "Ad hominem."], ["\"Either you support this plan or you hate our town.\"", "False dilemma."], ["\"My uncle smoked and lived to be 95, so smoking isn't harmful.\"", "Hasty generalization."]],
      write: { task: "Write a letter of at least 110 words to somebody with power: a principal, a mayor, a coach. Ask for one concrete change. Use logos, ethos and pathos, and answer one argument against it.", min: 110,
        check: ["I ask for exactly one concrete thing", "There is a reason with a fact or number", "I show that I can be trusted", "I use a feeling without exaggerating", "I describe the other side fairly and answer it", "No fallacy, and a polite tone"], hints: ["What does the reader lose if they say yes? Start there."],
        sample: "Dear Coach Rivera,\n\nI have played on this team for three years, and I haven't missed a practice since January. So I hope you'll believe me that I don't ask this out of laziness. I would like us to have Wednesdays off.\n\nLast month five of our eighteen players were hurt, more than in the whole last season. Bodies need days to recover, and right now we train six days in a row. On Wednesday mornings, half of us can hardly climb the stairs.\n\nI know the finals are close, and you worry that we'll lose time. That's a fair point. But five players on the bench cost us more time than one free day. Could we try it for three weeks and count the injuries? If I'm wrong, I'll be the first one on the field that Wednesday.\n\nThank you for reading this,\nSam" },
      quiz: [
        ["What is a straw man?", "Attacking a twisted version of what the other said || It's easier to knock down.", "Attacking the person || That's ad hominem.", "Offering only two choices || That's a false dilemma."],
        ["\"As a nurse for 20 years, I see this every day.\" What is it mainly?", "Ethos || It builds trust.", "Pathos || That would aim at your feelings.", "A fallacy || Experience is a fair point, though not a proof by itself."],
        ["Is pathos dishonest?", "Only if it replaces the reasons || Feelings and facts can go together.", "Always || A true story may touch people.", "Never || Fear can be abused."]
      ],
      exam: [
        ["\"Everybody is buying it, so it must be good.\" Which fallacy is it?", "Bandwagon", ["Straw man", "Ad hominem", "Slippery slope"], "Popular doesn't mean good."],
        ["\"If we allow one snack in class, soon nobody will learn anything.\" Which fallacy is it?", "Slippery slope", ["False dilemma", "Circular reasoning", "Straw man"], "The steps in between are missing."],
        ["Which appeal uses numbers and reasons?", "Logos", ["Pathos", "Ethos", "Hamartia"], "From the Greek word for reason."]
      ],
      build: ["Both sides", "This is the class project. Write two essays about the same question, for and against.", ["Choose a question on which sensible people disagree", "Collect three reasons and one source for each side", "Write a full essay for the side you believe in", "Then write one for the other side, just as strong and without irony", "Let a reader guess which one is your real opinion", "Check both for fallacies", "Finish with half a page: what do you see differently now?"]]
    }
  ]);
})();
