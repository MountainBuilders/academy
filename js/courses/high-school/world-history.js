// world-history.js = High School Social Studies, class 1. How to write a class: see the top of js/courses/high-school.js
// Keep all history texts factual and fair: say what is known, name different views, and never copy a view of today into the past.
(() => {
  MB.schoolClass("high-school-social-studies", {
    id: "world-history", title: "World History", project: "wh-cold-war",
    text: "From the first cities to today: how people lived, believed, traded, fought and changed the world.",
    skills: ["Putting big events in order", "Explaining causes and effects", "Working with historical sources", "Comparing cultures fairly"],
    resources: [["OpenStax World History, Volume 1 (to 1500)", "https://openstax.org/details/books/world-history-volume-1", "a complete free textbook"], ["OpenStax World History, Volume 2 (from 1400)", "https://openstax.org/details/books/world-history-volume-2", "the second part"]]
  }, [
    {
      id: "wh-ancient", title: "How historians think, and the first civilizations", goal: "Check a source and explain why the first cities grew.", words: "history, primary source, mesopotamia, egypt, indus valley, china, civilization, agriculture, hammurabi, writing, bce",
      explain: [
        "History isn't a list of dates. It's the attempt to find out what happened, and why, from what is left over.",
        "**Ask every source:** Who made it? When? For whom? What did they want? What do other sources say? A king's victory monument seldom mentions his defeats.",
        "**BCE and CE** are the same years as BC and AD. Before year 1, the numbers count down: 500 BCE is earlier than 300 BCE. The 5th century CE is 401 to 500.",
        "About 12,000 years ago, people in several regions began to **farm**. Food could be stored, so not everybody had to look for it. Some became potters, priests, soldiers and scribes. Villages became cities.",
        "| Civilization | River | Remembered for |\n|---|---|---|\n| Mesopotamia | Tigris, Euphrates | first writing (cuneiform), the laws of Hammurabi |\n| Egypt | Nile | pyramids, hieroglyphs, a united kingdom |\n| Indus Valley | Indus | planned cities with drains; its writing can't be read yet |\n| China | Yellow River | oracle bones, silk, dynasties |",
        "In the Americas, the Olmec and the people of Norte Chico in Peru built early centers on their own.",
        "In the ancient Near East, **Israel** held on to the belief in one God. Judaism, Christianity and Islam all look back to Abraham."
      ],
      why: "Laws, writing, taxes, the week with seven days: a lot of what you use today began here.",
      example: ["**A source: the laws of Hammurabi, Babylon, about 1750 BCE**", "One law says that if a man puts out the eye of another free man, his own eye shall be put out. For the eye of a slave, he paid money.", "**What do we learn?** There were written public laws, so not only the mood of a judge decided. But people were not equal before the law.", "**What don't we learn?** Whether the law was really applied that way. For this, historians look at letters and contracts."],
      notes: ["A source is never simply true or false. It always tells you something, at least about the person who made it."],
      practice: [["Which is earlier: 1200 BCE or 800 BCE?", "1200 BCE."], ["Why did many early cities lie on rivers?", "Water, fertile soil and transport."], ["Is a film about Egypt a primary source for Egypt?", "No. But it's a primary source for the time in which it was made."]],
      write: { task: "Imagine historians in 3,000 years find only your room. Write at least 80 words: which three objects would they notice, what would they conclude correctly, and what would they get wrong?", min: 80,
        check: ["I name three concrete objects", "At least one conclusion is correct", "At least one is wrong, and I explain why", "I say what they can't find out at all", "I draw a lesson for real history"], hints: ["Which objects last 3,000 years? Paper and files often don't."],
        sample: "They would find my guitar strings, a plastic trophy and a dead phone. From the strings they might conclude correctly that I made music. The trophy says \"World's Best Goalie\". They could believe that I was famous in the whole world, but my little brother bought it for three dollars. The phone would be a black stone for them. They'd know that nearly every room had one, so perhaps they'd think it was a religious object. They couldn't find out what I thought or whom I loved, because all of that is on the phone. So I should be careful as well when a museum says that something was \"probably used for rituals\". Sometimes it only means that nobody knows." },
      quiz: [
        ["Why could cities grow after farming began?", "Stored food let some people do other work || Specialists, trade and government followed.", "People had more free time right away || Early farmers worked hard, often more than hunters.", "The climate forced them into walls || Climate played a part, but food was the key."],
        ["Which century is the year 1453 in?", "The 15th || 1401 to 1500.", "The 14th || Add one to the hundreds.", "The 16th || That begins in 1501."],
        ["A pharaoh's temple says he won a battle. His enemy's archive says it was a draw. What do you do?", "Compare both and ask what each one wanted || This really happened with the battle of Kadesh.", "Believe the older one || Age alone doesn't make it true.", "Ignore both || They still tell you a lot."]
      ],
      exam: [
        ["Where was the oldest known writing developed?", "In Mesopotamia", ["In Greece", "In Rome", "In Peru"], "Cuneiform, before 3000 BCE."],
        ["Which one is a primary source for ancient Egypt?", "A letter on papyrus from that time", ["A textbook of 2020", "A documentary film", "A novel about Cleopatra"], "It comes from the time itself."],
        (r, num) => { const a = r.int(2, 9) * 100, b = r.int(2, 9) * 100; return num(`How many years lie between ${a} BCE and ${b} CE? (There was no year 0.)`, a + b - 1, [Math.abs(a - b) + 7, a + b + 1, a * 2 + b], `${a} + ${b} − 1 = ${a + b - 1}.`, { unit: "years" }); }
      ],
      build: ["Interview a source", "Make history from a living source.", ["Ask an older person about one day they'll never forget. Ask first whether you may write it down", "Write down exactly what they say", "Find another source about the same event", "Compare: what fits, and what doesn't?", "Write one page with both, and keep names private if they want that"]]
    },
    {
      id: "wh-classical", title: "Greece, Rome, India and China", goal: "Explain what the classical empires left behind, and why they fell.", words: "athens, sparta, democracy, alexander, roman republic, empire, augustus, han, maurya, ashoka, confucius, silk road, christianity, buddhism",
      explain: [
        "Between about 600 BCE and 500 CE, great empires grew up, and with them ideas that still shape us.",
        "**Greece:** city-states such as Athens and Sparta. In Athens, citizens voted directly on laws: the first well-known **democracy**. But women, slaves and foreigners had no vote. Socrates, Plato and Aristotle asked what is true and good. Alexander carried Greek culture as far as India.",
        "**Rome:** first a **republic** with elected officials, then, from Augustus (27 BCE), an empire. It left law, roads, languages (Spanish, French, Italian) and the calendar.",
        "**India:** the Maurya ruler **Ashoka** turned to Buddhism after a bloody war and had rules for a peaceful life carved into stone. Later, mathematicians in India used the zero as a number.",
        "**China:** **Confucius** taught respect, duty and learning. The **Han** dynasty chose many officials for their learning and invented paper.",
        "The **Silk Road** joined them. Silk, glass, ideas and diseases traveled on it.",
        "**Religions spread:** Buddhism across Asia. **Christianity** began in the Roman province of Judea with the life, death and, as Christians believe, the resurrection of Jesus. For almost 300 years, Christians were at times persecuted. In 313, Constantine allowed their faith, and in 380 it became the religion of the empire.",
        "**Why did western Rome fall (476)?** Not for one reason: civil wars, money troubles, epidemics, pressure at the borders. The eastern part, Byzantium, lived on until 1453."
      ],
      why: "The US Senate, courts, the alphabet, New Year's Day and many of your arguments about right and wrong have roots here.",
      example: ["**Compare: Athens and the United States**", "Athens: a **direct** democracy. A few thousand men voted themselves, on a hill.", "United States: a **representative** one. Voters elect people who decide for them.", "The founders of the US knew both and preferred Rome's model with several powers that check each other. They were afraid that a crowd could be talked into anything."],
      notes: ["If somebody names a single reason for the fall of an empire, be careful."],
      practice: [["Who could vote in Athens?", "Free adult men who were citizens. That was a small part of the people."], ["What traveled on the Silk Road besides goods?", "Ideas, religions, techniques and diseases."], ["What's the difference between a republic and an empire in Rome?", "Elected officials for a limited time, or one ruler for life."]],
      write: { task: "Which of the four (Greece, Rome, India, China) shaped your everyday life the most? Answer in at least 90 words, with three concrete proofs and one argument for another one.", min: 90,
        check: ["My first sentence answers the question", "Three concrete proofs, not only \"culture\"", "I explain at least one connection to today", "I give a fair argument for another civilization", "The facts are right"], hints: ["Think of a normal day: calendar, language, numbers, paper, law."],
        sample: "Rome shapes my everyday life the most. When I look at the date, I see Roman months: July is named after Julius Caesar and August after Augustus. When my cousins speak Spanish, they speak a language that grew out of Latin. And in a court, the idea that the accuser has to prove the guilt was already known in Roman law. You could argue for China, though. I'm writing this in a notebook, and paper was invented under the Han. Without it, I'd have neither school books nor banknotes. India would also have a good case with the number zero. I still choose Rome, because it isn't one invention but a whole system: language, law, calendar and even the form of our government buildings." },
      quiz: [
        ["What was special about Athens?", "Citizens voted on laws themselves || A direct democracy, though only for some.", "Everybody could vote || Women, slaves and foreigners couldn't.", "It was ruled by a pope || There were no popes yet."],
        ["What did Constantine do in 313?", "He allowed Christianity || The persecution ended.", "He founded Rome || It was about a thousand years old by then.", "He forbade all other religions || That came later, under Theodosius."],
        ["What did Confucius teach above all?", "Duty, respect and learning || For families as well as rulers.", "One God || His teaching is mostly about living together.", "Conquest || Quite the opposite."]
      ],
      exam: [
        ["When did the western Roman Empire end, by tradition?", "476 CE", ["27 BCE", "1066 CE", "1453 CE"], "1453 was the end of Byzantium."],
        ["Which ruler gave up conquest and spread Buddhism?", "Ashoka", ["Alexander", "Augustus", "Hammurabi"], "After the war against Kalinga."],
        ["Which connection linked China with the Mediterranean?", "The Silk Road", ["The Panama Canal", "The Appian Way", "The Oregon Trail"], "A network of many routes."]
      ],
      build: ["A letter along the Silk Road", "Tell trade through one person.", ["Choose a person: merchant, monk, camel driver or weaver", "Draw a map with at least five real stops", "Find out which goods were bought and sold there", "Write three letters home from different places", "Mark in color what is proven and what you made up"]]
    },
    {
      id: "wh-middle-ages", title: "The world from 500 to 1500", goal: "Describe the great centers of the Middle Ages in Europe, Asia, Africa and the Americas.", words: "middle ages, feudalism, islam, crusades, black death, magna carta, mongols, mali, mansa musa, aztec, inca, maya, tang, song",
      explain: [
        "While western Europe became poorer after Rome, other regions bloomed.",
        "**The Islamic world:** in 622, Muhammad went from Mecca to Medina. Within a century, Muslim rulers governed from Spain to the borders of India. In Baghdad, scholars translated Greek works and advanced algebra, medicine and astronomy.",
        "**China** under the Tang and Song had printing, gunpowder, the compass, paper money and the largest cities in the world. The **Mongols** under Genghis Khan conquered the largest connected land empire ever. It was brutal, and afterward trade was safe over huge distances.",
        "**Africa:** Ghana, **Mali** and Songhai grew rich from gold and salt. When Mansa Musa made his pilgrimage to Mecca in 1324, he gave away so much gold that its price fell in Cairo. Timbuktu was a city of scholars. Ethiopia had been a Christian kingdom since the 4th century.",
        "**The Americas:** the **Maya** knew zero and exact calendars. The **Aztecs** built Tenochtitlan on a lake. The **Inca** ran an empire in the Andes with roads and knotted strings instead of writing.",
        "**Europe:** in **feudalism**, land was given in return for loyalty and soldiers. The church was the one thing all had in common. In the **Crusades** (from 1095), Christians and Muslims fought over Jerusalem. The **Magna Carta** (1215) put the English king under the law. The **Black Death** (1347–1351) killed perhaps a third to half of all people in Europe. Workers became rare, so they could ask for more."
      ],
      why: "The word \"algebra\" is Arabic, printing comes from China, and the idea that even a king has to obey the law shapes your rights today.",
      example: ["**How can a plague raise wages?**", "Before: many workers, little land. Lords could dictate the terms.", "After: a third or more of the people are dead, the fields are still there.", "Now the lords compete for workers. Whoever offers little is left alone. Kings tried to forbid higher wages by law, mostly without success.", "**A cause can have effects nobody wanted or expected.**"],
      notes: ["\"Middle Ages\" is a European word. In China or Mali, nobody was in the middle of anything."],
      practice: [["What was Timbuktu known for?", "Trade, and as a center of Islamic learning."], ["What did a lord get for his land in feudalism?", "Loyalty, soldiers or work."], ["Name two inventions from China.", "For example printing, gunpowder, the compass or paper."]],
      write: { task: "\"The Middle Ages were a dark time.\" Check this sentence in at least 100 words. Use examples from at least three regions of the world.", min: 100,
        check: ["Examples from at least three regions", "I say where the sentence is partly right", "I say where it's wrong", "I explain where the picture of a dark time comes from", "I reach a clear verdict"], hints: ["Dark for whom, and compared with what?"],
        sample: "The sentence is only true for a few places and for some of the time. In western Europe, cities shrank after the fall of Rome, and fewer people could read. The Black Death was darker than almost anything else in history. But at the same time, scholars in Baghdad developed algebra and wrote medical books that Europe used for centuries. China printed books and paid with paper money, and its cities were larger than any in Europe. In Mali, the city of Timbuktu collected thousands of manuscripts. Even Europe built cathedrals and founded its first universities. The name comes from later Europeans who admired ancient Rome and saw everything in between as a gap. So the word \"dark\" says more about them than about the time. I'd rather say: the light was in other places." },
      quiz: [
        ["Why was the Magna Carta important?", "It put the king under the law || A root of later rights.", "It gave everyone a vote || It mainly protected nobles.", "It ended the plague || It's 130 years older."],
        ["What made Mali rich?", "Trade in gold and salt || Across the Sahara.", "Oil || That's a modern story.", "Silk || It came from China."],
        ["What did scholars in Baghdad do with Greek texts?", "They translated and developed them || Many came back to Europe through Spain and Sicily.", "They burned them || They collected them.", "They never saw them || The House of Wisdom was famous for it."]
      ],
      exam: [
        ["Who led the Mongols when their empire began?", "Genghis Khan", ["Mansa Musa", "Charlemagne", "Saladin"], "From 1206 on."],
        ["Which people built Tenochtitlan?", "The Aztecs", ["The Inca", "The Maya", "The Olmec"], "Mexico City stands there today."],
        ["What was a result of the Black Death in western Europe?", "Workers could ask for better pay", ["Feudal lords got stronger everywhere", "Trade with Asia began", "Cities disappeared forever"], "There were too few workers left."]
      ],
      build: ["The year 1300", "Make a world map of a single year.", ["Choose six places on at least four continents", "Find out for each: who ruled, what people ate, what they were proud of", "Draw the trade routes that connected them", "Mark which places knew of each other, and which didn't", "Write which city you'd have wanted to live in, and as whom"]]
    },
    {
      id: "wh-early-modern", title: "Renaissance, Reformation and a connected world", goal: "Explain how the continents were joined, and at what price.", words: "renaissance, reformation, luther, printing press, columbus, columbian exchange, slave trade, conquistadors, scientific revolution, absolutism, ottoman",
      explain: [
        "Between about 1400 and 1700, the world became connected for the first time.",
        "**Renaissance** (\"rebirth\"): in rich Italian cities, people rediscovered antiquity. Leonardo and Michelangelo put the human being at the center.",
        "**The printing press** (Gutenberg, about 1450) made books cheap. Without it, the next step would hardly have been possible.",
        "**Reformation:** in 1517, **Martin Luther** criticized the sale of indulgences. He taught that people are saved by faith alone and translated the Bible into German. The western church split. The Catholic Church reformed itself too. Wars over faith and power followed, until the Peace of Westphalia in 1648.",
        "**Voyages:** looking for a way to Asia, Columbus reached the Caribbean in 1492. The **Columbian Exchange** began: potatoes, corn and tomatoes went east; horses, wheat and **diseases** went west.",
        "**The price was enormous.** Smallpox and other diseases killed the majority of the native peoples of the Americas, perhaps up to 90% in some regions. Cortés and Pizarro conquered the empires of the Aztecs and the Inca. And in the **Atlantic slave trade**, about 12.5 million Africans were forced onto ships. Almost 2 million died on the way.",
        "**Scientific Revolution:** Copernicus, Galileo and Newton trusted in measuring and mathematics. Many of them, such as Kepler and Newton, saw their work as a way to understand God's creation."
      ],
      why: "What you eat, which languages are spoken in the Americas, and many injustices that people still argue about go back to these 300 years.",
      example: ["**Trace one thing: the potato**", "Farmers in the Andes grew it for thousands of years.", "Spanish ships brought it to Europe in the 1500s. At first, many didn't trust it.", "In the 1700s, it fed millions, because a small field gave more calories than grain. The population grew.", "In Ireland, many poor people lived on almost nothing else. When a disease destroyed the harvest from 1845 on, about a million people died, and at least a million left, many of them for America.", "**One plant connects four centuries and three continents.**"],
      notes: ["\"Discovered\" depends on who is speaking. Millions of people already lived in the Americas."],
      practice: [["Which animals came to the Americas from Europe?", "Horses, cattle, pigs and sheep, among others."], ["Why did the Reformation spread so quickly?", "Printed texts, unhappy believers and princes who saw an advantage."], ["What was new about Galileo's method?", "He tested ideas with observation, experiments and mathematics."]],
      write: { task: ["Two voices from the time:", "**Columbus, in his journal, 1492:** the people he met would make *good servants*.", "**Bartolomé de las Casas,** a Spanish priest who had once owned slaves himself, wrote in the 1500s that the Spanish treated the native people with terrible cruelty, and demanded that it stop.", "What do these two voices show together? Write at least 90 words."], min: 90,
        check: ["I explain both views", "I say what each man wanted", "I use Las Casas to answer: \"Everybody thought that way back then\"", "I name what is missing: the voices of the native people", "I judge fairly and with reasons"], hints: ["What does it prove that a man of the same time said no?"],
        sample: "Columbus looks at people and thinks at once about what they could be used for. He wants to show his king and queen that the expensive trip was worth it. Las Casas sees the same people a few years later and calls their treatment a crime. He had profited himself at first, so he knew what he was talking about. Together the two voices show that it's not true that everybody thought that way back then. People could know that it was wrong, and some did say so. That makes the guilt of the others larger, not smaller. But both are Spaniards who write for Spaniards. We don't hear what the Taíno themselves thought, because hardly any written texts by them exist. So historians also have to use excavations and stories that were passed on." },
      quiz: [
        ["What killed most native people of the Americas after 1492?", "Diseases such as smallpox || They had no immunity. War and forced labor made it worse.", "Cold winters || They knew their climate.", "The voyages || They were at home."],
        ["What did Luther teach?", "People are saved by faith alone || And the Bible stands above the pope.", "The Earth goes around the Sun || That was Copernicus.", "The king is always right || That's absolutism."],
        ["What was the Columbian Exchange?", "The exchange of plants, animals, people and diseases between the continents || With enormous results on both sides.", "A stock exchange || Those began around that time too, but elsewhere.", "A trade treaty || Nobody signed it."]
      ],
      exam: [
        ["Which food came from the Americas?", "Corn", ["Wheat", "Rice", "Coffee"], "So did potatoes, tomatoes and cocoa."],
        ["About how many Africans were forced onto ships in the Atlantic slave trade?", "12.5 million", ["100,000", "1 million", "100 million"], "Nearly 2 million of them died on the way."],
        ["What helped the ideas of the Reformation spread fast?", "The printing press", ["The telegraph", "Radio", "The railroad"], "Gutenberg's invention was about 70 years old."]
      ],
      build: ["The journey of one product", "Trace something from your kitchen through 500 years.", ["Choose one: sugar, cocoa, corn, coffee, pepper or cotton", "Find out where it comes from and how it traveled", "Who earned money with it, and who paid the price?", "Draw a map with dates", "Compare with how it's produced today"]]
    },
    {
      id: "wh-revolutions", title: "Revolutions, industry and empires", goal: "Explain how ideas and machines changed power between 1750 and 1914.", words: "enlightenment, french revolution, haiti, napoleon, industrial revolution, imperialism, nationalism, marx, meiji, suffrage, abolition",
      explain: [
        "Two kinds of revolutions changed everything: political and industrial.",
        "**Enlightenment:** thinkers asked what gives a government its right. **Locke:** people have natural rights. **Montesquieu:** power must be divided. **Rousseau:** power comes from the people.",
        "- **United States, 1776:** independence from Britain.\n- **France, 1789:** \"Liberty, equality, brotherhood\". Then came the Terror with thousands of executions, and Napoleon.\n- **Haiti, 1791–1804:** enslaved people freed themselves and founded a state. It's the only slave revolt that did.\n- **Latin America, about 1810–1825:** independence with Bolívar and San Martín.",
        "**Industrial Revolution:** it began in Britain around 1760, with coal, steam and cotton. Goods became cheap, cities exploded. At first, workers, including children, toiled 12 to 16 hours a day. Unions and laws changed that slowly. **Karl Marx** expected the workers to overthrow the system. Others wanted to reform it.",
        "**Imperialism:** with steamships, machine guns and medicine against malaria, European states divided up nearly all of Africa between about 1880 and 1914. They ruled India and large parts of Asia. They built railroads, mostly to carry away raw materials. In the Congo, millions died under King Leopold II. **Ethiopia** defeated Italy in 1896. **Japan** changed itself after 1868 and became an industrial power.",
        "**Movements for more justice:** Britain ended the slave trade in 1807 and slavery in most colonies in the 1830s, pushed by Christians such as William Wilberforce and by formerly enslaved people such as Olaudah Equiano. Women fought for the right to vote. New Zealand was the first country, in 1893."
      ],
      why: "Your weekend, your rights, the borders of many countries and the climate question all start in this time.",
      example: ["**Cause and effect in a chain: why did it start in Britain?**", "1. Good harvests with fewer workers → people looked for work in cities", "2. Coal and iron close to each other → cheap energy", "3. Colonies and trade → cotton and customers", "4. Stable laws and banks → people dared to invest", "**No single link would have been enough.** Other places had coal too."],
      notes: ["Ask of every progress: who gained first, and who paid?"],
      practice: [["What idea did the US Constitution take from Montesquieu?", "The separation of powers."], ["Why is the revolution in Haiti special?", "Enslaved people freed themselves and founded their own state."], ["Name one good and one bad effect of industry.", "For example cheap clothes, and child labor."]],
      write: { task: "Was the Industrial Revolution good for ordinary people? Answer in at least 100 words. Tell apart the first decades and the long run.", min: 100,
        check: ["I tell the short and the long run apart", "At least two concrete examples on each side", "I say for whom it was good or bad", "I name something that people did to improve it", "A clear verdict"], hints: ["Would you rather have been a worker in 1820 or in 1920?"],
        sample: "In the first decades, it was hard for most workers, and in the long run it made ordinary life far better. In 1820, families in Manchester lived in damp cellars. Children crawled under running machines, and many people died young. A weaver who had worked at home lost his income to a factory. By 1920, workers' grandchildren owned several sets of clothes, could take a train, and most of them could read. But that didn't happen by itself. Workers founded unions, writers such as Charles Dickens showed the misery, and reformers fought for laws against child labor. For people in the colonies, the balance is worse, because they supplied the cotton and had little of the wealth. So my answer is: the machines made a better life possible, but only people who fought for it made it real." },
      quiz: [
        ["Where did the Industrial Revolution begin?", "In Britain || Around 1760.", "In the United States || It followed a few decades later.", "In Japan || After 1868, and then very fast."],
        ["What did Locke say?", "People have natural rights that a government must protect || Jefferson built on this in 1776.", "Kings get their power from God || That's what he argued against.", "Property should be abolished || That's closer to Marx."],
        ["Which African country defeated a European army in 1896?", "Ethiopia || At Adwa, against Italy.", "Egypt || It was under British control.", "Congo || It suffered under Leopold II."]
      ],
      exam: [
        ["When did the French Revolution begin?", "1789", ["1776", "1804", "1848"], "With the storming of the Bastille in July."],
        ["What was a main reason for imperialism?", "Raw materials and new markets", ["Too few people in Asia", "The wish for smaller armies", "The end of trade"], "Together with rivalry between states and a feeling of superiority."],
        ["Which country gave women the right to vote first?", "New Zealand", ["France", "The United States", "Britain"], "In 1893. The US followed nationwide in 1920."]
      ],
      build: ["A trial of history", "Hold a court over one invention.", ["Choose the steam engine, the railroad or the factory", "Write an accusation with three pieces of evidence", "Write a defense with three pieces of evidence", "Call two witnesses from the time and let them speak", "Write the verdict as a judge, with reasons"]]
    },
    {
      id: "wh-world-wars", title: "The World Wars and the Holocaust", goal: "Explain the causes and results of both wars, and how a genocide could happen.", words: "world war i, world war ii, versailles, russian revolution, great depression, hitler, stalin, fascism, holocaust, hiroshima, united nations, genocide",
      explain: [
        "Between 1914 and 1945, more people died in wars than ever before.",
        "**World War I (1914–1918).** Causes: alliances, an arms race, imperialism and nationalism. The spark was the murder of Archduke Franz Ferdinand in Sarajevo. Trenches, machine guns and gas killed about 9 to 10 million soldiers. During the war, up to 1.5 million Armenians were killed in the Ottoman Empire, which most historians call a genocide.",
        "**Afterward:** the Treaty of **Versailles** gave Germany the blame and high payments. In **Russia**, the Bolsheviks took power in 1917. The Great Depression after 1929 took millions of jobs.",
        "**Dictators** promised simple solutions: Mussolini in Italy, **Hitler** in Germany (from 1933), **Stalin** in the Soviet Union, where millions died of hunger, in camps and by execution. In Japan, the military took over.",
        "**World War II (1939–1945).** Germany attacked Poland. Japan had been fighting in China since 1937 and attacked Pearl Harbor in 1941. Turning points: Midway, Stalingrad, D-Day. After atomic bombs on Hiroshima and Nagasaki, Japan surrendered. About 60 to 80 million people died, most of them civilians.",
        "**The Holocaust.** The Nazis murdered **six million Jews**, planned and organized by a state. They also murdered Roma, people with disabilities, Polish and Soviet civilians and prisoners, political opponents and others.",
        "It didn't begin with murder. It began with words, then laws, exclusion, violence, and only then the camps. Many looked away, and some helped: Dietrich Bonhoeffer, Sophie Scholl, Corrie ten Boom, the village of Le Chambon.",
        "**Results:** the United Nations (1945), the Universal Declaration of Human Rights (1948), and the state of Israel (1948)."
      ],
      why: "It happened in an educated, modern country. Whoever knows the first steps can recognize them.",
      example: ["**Compare the two peaces**", "**1919:** Germany is punished, humiliated and left alone. Fourteen years later, Hitler is in power.", "**After 1945:** the leaders are put on trial in Nuremberg. But with the **Marshall Plan**, the US helps western Europe, including West Germany, to rebuild.", "Germany and France fought three wars in 70 years. Since 1945, none.", "Historians argue about how much Versailles was to blame. It surely made it easier for Hitler to find listeners. It didn't force anybody to follow him."],
      notes: ["To explain isn't to excuse. We ask *why* so that we notice it earlier next time."],
      practice: [["What was the spark of World War I?", "The murder of Franz Ferdinand in June 1914."], ["Which steps came before the murder of the Jews?", "Hate speech, laws that took away rights, exclusion, violence and robbery."], ["What was the Marshall Plan?", "American help to rebuild western Europe after 1945."]],
      write: { task: "Martin Niemöller, a German pastor who had first welcomed the Nazis and later spent years in concentration camps, said again and again after the war that he hadn't spoken out when others were arrested, because he wasn't one of them, and that in the end nobody was left to speak for him. What does he confess, and what follows from it for you? At least 100 words.", min: 100,
        check: ["I explain what he blames himself for", "I explain why silence helped the Nazis", "I connect it with a historical step", "I give an example from my own world that fits, without equating it with the Holocaust", "I say what I could do that is realistic"], hints: ["When would it still have been easy to speak up?"],
        sample: "Niemöller confesses that he didn't do wrong with his hands, but with his silence. As long as others were hit, he felt safe. The Nazis relied on exactly that. They didn't attack everybody at once, but one group after another, so that the rest could say: it's not about me. In 1933, a protest would have been dangerous, but still possible. In 1942, it could cost your life. The lesson for me is to speak up early, when it's still cheap. Nothing at my school can be compared with the Holocaust. But the first step, laughing about people until nobody defends them anymore, exists here too. Last year a boy in my class was mocked for his accent. I didn't say anything. Next time I could sit down next to him and say \"That's enough\". It's a small thing, and that's exactly why I have no excuse." },
      quiz: [
        ["Which one was NOT a main cause of World War I?", "The atomic bomb || It didn't exist until 1945.", "Alliances || They pulled one country after another into the war.", "Nationalism || It made many cheer for the war."],
        ["What was the Holocaust?", "The planned murder of six million Jews by Nazi Germany || Millions of others were murdered too.", "Any battle of World War II || It was murder of civilians, not a battle.", "A famine in Russia || That was a different crime of the time."],
        ["What helped Hitler to power?", "Economic misery, bitterness and fear || And politicians who believed they could control him.", "A lost World War II || That came later.", "The United Nations || Founded in 1945."]
      ],
      exam: [
        ["When did World War II begin in Europe?", "1939", ["1914", "1933", "1941"], "With the attack on Poland on September 1."],
        ["Which battle is seen as the turning point in the east?", "Stalingrad", ["Verdun", "Midway", "Waterloo"], "The German army surrendered there in early 1943."],
        ["What was adopted by the United Nations in 1948?", "The Universal Declaration of Human Rights", ["The Treaty of Versailles", "The Magna Carta", "The Marshall Plan"], "An answer to the crimes of the war."]
      ],
      build: ["One name", "Remember one person instead of a number.", ["Choose a person from this time, for example from the website of a Holocaust museum or a war cemetery", "Find out how they lived before, not only how they died", "Check it with a second source", "Write one page in quiet, factual words. Don't invent feelings or quotes", "Share it with someone and say why you chose this person"]]
    },
    {
      id: "wh-cold-war", title: "Cold War to today", goal: "Explain how the world after 1945 became the one you live in.", words: "cold war, communism, capitalism, cuban missile crisis, decolonization, gandhi, mandela, apartheid, berlin wall, globalization, 9/11, european union",
      explain: [
        "After 1945, two superpowers were left: the **United States** (democracy, market economy) and the **Soviet Union** (one-party state, planned economy).",
        "They never fought each other directly, because both had nuclear weapons. That's why it's called the **Cold War**. Elsewhere it was hot:",
        "- **Korea** (1950–1953): the country is divided to this day.\n- **Cuba** (1962): thirteen days on the edge of a nuclear war.\n- **Vietnam** (US troops until 1973): the communist north won in 1975.\n- **Afghanistan** (from 1979): the Soviet Union failed there.",
        "**China** became communist in 1949 under Mao. In the famine of the \"Great Leap Forward\", tens of millions died. From 1978, it opened its economy, but not its politics.",
        "**Decolonization:** India became independent in 1947. **Gandhi** had led a movement without violence. The division into India and Pakistan cost up to a million lives or more. In 1960 alone, 17 African states became independent. In South Africa, **Nelson Mandela** was in prison for 27 years, and in 1994 he became president. That ended **apartheid**.",
        "**The end:** Gorbachev wanted to reform the Soviet Union. People in Poland, Hungary and East Germany demanded freedom. In 1989, the **Berlin Wall** fell, and in 1991 the Soviet Union broke apart.",
        "**Since then:** globalization and the internet, genocide in Rwanda (1994), the attacks of September 11, 2001 and the wars after them, the rise of China, the pandemic of 2020, Russia's attack on Ukraine in 2022, and long conflicts in the Middle East. At the same time, far fewer people live in extreme poverty than in 1990."
      ],
      why: "You read the news every day. Almost every report begins with one of these stories.",
      example: ["**Three ways to end injustice**", "**Gandhi:** peaceful resistance and disobedience.", "**Mandela:** first peaceful, then sabotage, and after prison, reconciliation. A Truth Commission let victims and culprits speak.", "**Vietnam:** a long war against France and then the US.", "What was possible depended on the opponent, the world's attention and the time. Peaceful movements were astonishingly successful in the 20th century, but not everywhere."],
      notes: ["The newest history is the hardest. Many sources are still closed, and we're all part of it."],
      practice: [["Why was it a \"cold\" war?", "The superpowers never fought each other directly."], ["What was apartheid?", "A system in South Africa that separated people by race and took away the rights of the majority."], ["What happened on November 9, 1989?", "The Berlin Wall was opened."]],
      write: { task: "Choose one conflict or problem of today. Explain in at least 110 words how it grew out of history. Go back at least 50 years, and describe the views of at least two sides fairly.", min: 110,
        check: ["I go back at least 50 years", "I name at least three steps in the right order", "Two sides would say: \"Yes, that's how we see it\"", "I separate facts from judgments", "I say what I don't know for sure"], hints: ["Korea, India and Pakistan, Ukraine or Israel and the Palestinians are possible.", "Look up dates in two sources."],
        sample: "Korea is still divided, and it began with the end of World War II. Until 1945, Japan ruled the country. Then Soviet soldiers came from the north and American ones from the south, and they agreed on a border at the 38th parallel. It was meant to be temporary. In 1950, the north attacked the south. The US and other states helped the south, and China helped the north. In 1953, there was a ceasefire, but never a peace treaty. The government in the north says that it needs its weapons because the US has soldiers across the border and bombed the country heavily in the war. The south says that it was attacked before and has to protect its freedom. The south has free elections today, while the north is a dictatorship in which many go hungry. I don't know how many people in the north really believe their government, because hardly anyone can ask them freely." },
      quiz: [
        ["Why didn't the superpowers attack each other?", "Both would have been destroyed by nuclear weapons || This fear kept the peace between them.", "They were friends || They distrusted each other deeply.", "They had no armies || They had the largest in the world."],
        ["What did Gandhi and Mandela have in common?", "They fought against rule by a minority or a foreign power || Their ways were partly different.", "Both became presidents || Gandhi never held that office.", "Both lived in South Africa their whole life || Gandhi lived there for about 20 years."],
        ["What ended in 1991?", "The Soviet Union || It broke into 15 states.", "The United Nations || It still exists.", "Apartheid || That was 1994."]
      ],
      exam: [
        ["What happened in October 1962?", "The Cuban Missile Crisis", ["The fall of the Berlin Wall", "The end of the Vietnam War", "The first Moon landing"], "The world came close to a nuclear war."],
        ["Which country was divided into two states in 1947?", "British India", ["Germany", "Vietnam", "South Africa"], "Into India and Pakistan."],
        ["Put these in order: fall of the Berlin Wall, Korean War, September 11 attacks.", "Korean War, Berlin Wall, September 11", ["Berlin Wall, Korean War, September 11", "Korean War, September 11, Berlin Wall", "September 11, Korean War, Berlin Wall"], "1950, 1989, 2001."]
      ],
      build: ["A museum in ten objects", "This is the class project. Tell the history of the world with ten objects.", ["Choose ten objects from at least five continents and from every lesson of this class", "At least three should have belonged to ordinary people, not rulers", "Write a sign of 80 words for each: what is it, who used it, why does it matter?", "Name a source for every sign", "Arrange them so that a red thread is visible, for example freedom, trade or faith", "Write one page about an object you left out, and why that was hard", "Open your museum as a website, a video or in your living room, and guide somebody through it"]]
    }
  ]);
})();
