// reading.js = texts with five questions each, like in the reading part of the aptitude test.
// Two kinds: normal texts, and texts with gaps. [level, title, text, [[question, right, [wrongs], why], ...]]
(() => {
  MB.readingTexts = [];
  const add = (level, title, text, rows) => MB.readingTexts.push({ level, title, text, questions: rows.map(([ask, right, wrongs, why]) => ({ ask, why, options: [{ text: right, right: true }, ...wrongs.map((one) => ({ text: one }))] })) });

  add(1, "The morning check", [
    "Before the crew starts, the lead mechanic holds a short meeting. It takes about ten minutes. Everyone hears what will be done, who does it, and what could go wrong. New apprentices are asked to repeat the plan in their own words.",
    "Some workers used to find the meeting a waste of time. That changed last spring, when an apprentice asked why the main switch was marked with two different names. The question showed that the drawing was out of date. The crew updated the drawing before anybody touched the machine."
  ], [
    ["What is the text mainly about?", "Why a short meeting before work is useful", ["How to draw a plan", "Why apprentices are slow", "How to mark a switch"], "Both paragraphs lead to this point: the meeting found a problem."],
    ["Why do apprentices repeat the plan?", "To show that they understood it", ["To save time", "To practice speaking in public", "To replace the lead mechanic"], "The text says \"in their own words\". You can only do that with something you understood."],
    ["What did the apprentice's question reveal?", "The drawing was old", ["The switch was broken", "The crew was too big", "The meeting was too long"], "\"The question showed that the drawing was out of date.\""],
    ["In the text, \"out of date\" means...", "no longer correct", ["on a certain day", "very expensive", "hard to read"], "Something changed after the drawing was made."],
    ["What can you conclude from the text?", "New people can notice things that others overlook", ["Only the lead mechanic should ask questions", "Meetings should take an hour", "Drawings are never needed"], "The newest person found the mistake. The text doesn't say it directly, but the story shows it."]
  ]);
  add(1, "Wire rope", [
    "A wire rope looks like one solid piece, but it's a machine with many moving parts. Thin wires are twisted into strands, and the strands are twisted around a core. When the rope bends over a wheel, all these wires slide a little against each other.",
    "Because of this movement, a rope wears from the inside as well as from the outside. Lubricant keeps the friction low. A rope that is dry, rusty or has many broken wires must be taken out of service. Broken wires don't mean that the rope will fail at once, but they're an early warning."
  ], [
    ["Why does the author call a rope a machine?", "Its wires move against each other", ["It has a motor", "It's made in a factory", "It's heavy"], "The text explains it with the sliding wires."],
    ["What is the job of the lubricant?", "To lower the friction between the wires", ["To make the rope shine", "To make the rope heavier", "To glue the strands"], "\"Lubricant keeps the friction low.\""],
    ["What surrounds the core?", "The strands", ["The wheel", "The rust", "A second rope"], "\"The strands are twisted around a core.\""],
    ["What does the text say about broken wires?", "They're a warning sign", ["They're harmless", "The rope breaks at that moment", "They can be glued"], "\"They're an early warning.\""],
    ["Which rope has to go, according to the text?", "A rusty rope", ["A new rope", "A rope over a wheel", "A rope with six strands"], "Dry, rusty, or with many broken wires."]
  ]);
  add(2, "Two kinds of maintenance", [
    "Maintenance can wait for a failure or try to prevent it. The first kind, called corrective, looks cheaper on paper, since money is only spent when something breaks. The second kind, called preventive, follows a schedule: parts are inspected, cleaned and replaced before they fail.",
    "In practice, the comparison is less simple. A failure rarely comes at a convenient time, and one worn part often damages its neighbors. On the other hand, replacing good parts too early wastes money as well. Many companies now measure vibration, temperature or door cycles and act when the numbers change. This condition-based approach tries to combine the advantages of both."
  ], [
    ["What is the best title for this text?", "When should parts be replaced?", ["How to measure vibration", "Why machines are expensive", "The history of maintenance"], "The whole text compares moments for acting: after, before, or when the numbers change."],
    ["Why does corrective maintenance only look cheaper?", "A failure can cause more damage at a bad time", ["Inspectors are free", "Parts get cheaper every year", "It follows a schedule"], "Second paragraph: a bad time, and damage to the neighbors."],
    ["What disadvantage of preventive maintenance is named?", "Parts may be replaced although they're still good", ["It causes failures", "It needs no plan", "It's not allowed"], "\"Replacing good parts too early wastes money as well.\""],
    ["\"Condition-based\" means that the company acts when...", "measurements show a change", ["the year ends", "something breaks", "a customer calls"], "\"Act when the numbers change.\""],
    ["The author's view of the third approach is...", "positive but careful", ["angry", "bored", "completely against it"], "\"Tries to combine\" is friendly, and it doesn't promise success."]
  ]);
  add(2, "How a safety gear was sold", [
    "In 1854, at an exhibition in New York, Elisha Otis stood on a platform high above the crowd and had the rope cut. The platform dropped a few inches and stopped. A spring had pushed two metal teeth into notches on the guide rails.",
    "Lifting platforms had existed for a long time. What was missing was trust. The machine hadn't become stronger, but its failure had become harmless. A few years later, the first elevator for passengers ran in a New York store. Architects began to plan taller buildings, and the upper floors, once cheap because of the stairs, became the most expensive ones."
  ], [
    ["What stopped the platform?", "Teeth that caught in the rails", ["A second rope", "A helper", "Water pressure"], "\"A spring had pushed two metal teeth into notches on the guide rails.\""],
    ["What does \"its failure had become harmless\" mean?", "If the rope broke, nobody would fall", ["The rope could never break", "The machine was weak", "Nobody used it"], "The rope can still break. The result is no longer a disaster."],
    ["Why had the upper floors been cheap?", "People had to climb many stairs", ["They were small", "They were dark", "They had no windows"], "\"Once cheap because of the stairs\"."],
    ["What is the main idea?", "Trust in safety made elevators successful", ["Otis was a good actor", "Ropes were too weak", "Stairs are dangerous"], "\"What was missing was trust.\""],
    ["What came first?", "The show with the cut rope", ["The passenger elevator in the store", "The expensive upper floors", "The taller buildings"], "1854 first, then \"a few years later\"."]
  ]);
  add(3, "Reading a gauge honestly", [
    "An instrument doesn't tell the truth. It tells what reaches it. A thermometer whose tip has slipped out of its pocket reports the temperature of the air with perfect accuracy, and a technician who trusts it will look for the fault in the wrong place.",
    "Experienced people therefore ask two questions about every reading. Is it possible? And does it agree with something else? A motor that has been running for hours can't be at room temperature. If the number says so, the number is the finding. The habit costs a few seconds. Skipping it can cost a day, because a wrong reading that looks normal is harder to notice than one that is absurd."
  ], [
    ["What does \"the number is the finding\" mean?", "The impossible reading itself points to the fault", ["The motor is healthy", "The number should be ignored", "The number has to be written down twice"], "The fault is in the measuring, and the strange number tells you."],
    ["In the example, what does the slipped thermometer measure?", "The temperature of the air", ["Nothing", "The motor", "The temperature of the oil"], "It works correctly, only in the wrong place."],
    ["Which reading is the hardest to notice, according to the author?", "A wrong one that looks normal", ["A very high one", "A negative one", "An absurd one"], "Last sentence."],
    ["Which habit does the author recommend?", "Comparing a reading with other facts", ["Buying better instruments", "Measuring only once", "Trusting experience and not numbers"], "\"Does it agree with something else?\""],
    ["The word \"absurd\" is closest to...", "clearly impossible", ["slightly low", "secret", "expensive"], "It's the opposite of \"looks normal\"."]
  ]);
  add(3, "Why the code changes", [
    "Safety codes are often described as written in blood, since many rules follow an accident. That is only partly true. A code also changes because technology does. When controllers became computers, the rules had to describe how software may be trusted with tasks that switches used to do. When buildings became connected, protection against digital attacks became a topic.",
    "A new edition doesn't make older installations illegal overnight. An authority first has to adopt it, and it usually applies to new or changed equipment. A mechanic may therefore meet several editions in one week. Knowing which one applies is not paperwork. It decides what counts as correct."
  ], [
    ["Which reasons for changes does the text name?", "Accidents and new technology", ["Prices and fashion", "Weather and wars", "Only accidents"], "The first paragraph names both and says that accidents are \"only partly\" the reason."],
    ["When does a new edition become binding?", "When an authority adopts it", ["On the day it's printed", "When the mechanic buys it", "Never"], "\"An authority first has to adopt it.\""],
    ["Why might a mechanic meet several editions in one week?", "Different installations follow different editions", ["The code changes every day", "Mechanics write the code", "Editions are lost"], "It depends on the place and on when the equipment was built or changed."],
    ["\"Written in blood\" means that...", "people were hurt before the rule existed", ["the text is red", "the code is old", "doctors wrote it"], "The rules follow accidents."],
    ["What does the author think about knowing the right edition?", "It's essential for doing the job correctly", ["It's boring paperwork", "It's only for lawyers", "It's impossible"], "\"It decides what counts as correct.\""]
  ]);
  add(2, "Instructions for a filter", [
    "Read all steps first. 1. Switch the unit off and wait until the fan stands still. 2. Open the cover. Keep the four screws. 3. Take out the old filter and note its size. 4. Put in the new filter. The arrow on its frame must point toward the fan. 5. Close the cover. If it doesn't close easily, don't force it: the filter isn't in its rail. 6. Switch the unit on and write the date on the label.",
    "Don't wash the paper filters. The metal filters may be washed if they're completely dry before you put them back."
  ], [
    ["What do you do right after switching the unit off?", "Wait until the fan stands still", ["Open the cover", "Take out the filter", "Write the date"], "It's part of step 1."],
    ["The cover doesn't close easily. What does that mean?", "The filter sits wrong", ["The screws are missing", "The fan is broken", "The cover is too small"], "Step 5 explains it."],
    ["Which way must the arrow point?", "Toward the fan", ["Away from the fan", "Up", "Toward the cover"], "Step 4."],
    ["Which filter may be washed?", "Metal ones, if they're dry before use", ["Paper ones", "All of them", "None"], "The last paragraph makes the difference."],
    ["Why should you note the size in step 3?", "To choose or check the new filter", ["To know the weight", "To sell the old filter", "It's not explained and makes no sense"], "The text doesn't say it, but the next step is the new filter, and it has to fit."]
  ]);
  add(3, "Shifts and sleep", [
    "Researchers who study shift work agree on one point: being awake for about 17 hours affects reactions roughly like a small amount of alcohol. They disagree on how long it takes to adapt to nights. Some find that the body follows within a week. Others say that it never does completely, because daylight on the way home sets the inner clock back every morning.",
    "For a crew, the practical question is a different one. Nobody can feel precisely how tired they are. Self-assessment gets worse with every lost hour, at exactly the time when it matters most. For this reason, some companies plan difficult steps for the first half of a night shift, whatever the crew says about its condition."
  ], [
    ["On what do the researchers agree?", "Long waking hours slow down reactions", ["The body adapts in a week", "Night work is impossible", "Daylight is harmless"], "The first sentence names this as the point of agreement."],
    ["Why might the body never adapt completely?", "Morning light resets the inner clock", ["The work is too easy", "Night air is cold", "People eat too much"], "\"Daylight on the way home sets the inner clock back.\""],
    ["What does the text say about judging your own tiredness?", "It gets less reliable the more tired you are", ["It's always right", "It improves with practice", "It's only a problem for beginners"], "\"Self-assessment gets worse with every lost hour.\""],
    ["Why do some companies ignore what the crew says?", "Tired people can't judge it well", ["They don't like the crew", "It's cheaper", "The law demands it"], "It follows from the sentence before: \"For this reason...\""],
    ["When do they plan difficult steps?", "In the first half of the shift", ["At the end of the shift", "During the break", "In the morning light"], "Last sentence."]
  ]);
  const gaps = (level, title, text, rows) => add(level, title, [text], rows.map(([right, wrongs, why], i) => [`Which word fits in gap ${i + 1}?`, right, wrongs, why]));
  gaps(1, "Words for the gaps: a good apprentice", "A good apprentice arrives on **(1)** ____ and brings the right tools. When something is unclear, they ask a **(2)** ____ before they start. They keep their work area **(3)** ____, because loose parts on the floor cause falls. If they make a mistake, they **(4)** ____ it at once. In this way they earn the **(5)** ____ of the crew.", [
    ["time", ["holiday", "purpose", "sale"], "\"On time\" means not late."], ["question", ["price", "favor", "joke"], "Something is unclear, so you ask a question."], ["clean", ["dark", "secret", "loud"], "The reason follows: loose parts cause falls."], ["report", ["hide", "repeat", "forget"], "\"At once\" and \"earn\" show that it's something good."], ["trust", ["tools", "salary", "noise"], "It's what you earn from people when you're reliable."]
  ]);
  gaps(2, "Words for the gaps: heat", "When current flows through a wire, the wire gets **(1)** ____. A thin wire has a higher **(2)** ____ than a thick one, so it heats up more. If the insulation gets too hot, it becomes brittle and may **(3)** ____. For this reason, every circuit has a device that **(4)** ____ the current before the wire is damaged. Replacing it with a larger one would **(5)** ____ this protection.", [
    ["warm", ["shorter", "heavier", "louder"], "The text goes on with heat."], ["resistance", ["price", "voltage rating", "weight"], "A thin wire resists the current more. That's why it heats up."], ["crack", ["shine", "grow", "cool"], "Brittle things crack."], ["interrupts", ["stores", "doubles", "measures"], "A fuse or breaker opens the circuit."], ["remove", ["improve", "explain", "test"], "A larger one lets too much current through, so the protection is gone."]
  ]);
  gaps(3, "Words for the gaps: evidence", "A technician's first idea is often right, and that is exactly what makes it **(1)** ____. After several quick successes, people stop looking for facts that **(2)** ____ their idea and only collect those that support it. A **(3)** ____ approach is to name one observation that would prove the idea wrong and look for it first. If it isn't there, confidence is **(4)** ____. If it is, the wrong path has been **(5)** ____ before it cost much time.", [
    ["dangerous", ["useless", "expensive", "rare"], "The next sentence shows the risk: people stop checking."], ["contradict", ["confirm", "repeat", "decorate"], "It's the opposite of \"support it\"."], ["better", ["slower", "louder", "older"], "The text recommends it."], ["justified", ["lost", "borrowed", "impossible"], "The search found nothing against the idea, so the confidence has a reason."], ["abandoned", ["repaired", "painted", "extended"], "You leave a wrong path."]
  ]);
  gaps(2, "Words for the gaps: teamwork", "Two people lift a long rail. Before they start, they **(1)** ____ who gives the commands. Only one voice counts, because two **(2)** ____ commands lead to accidents. The commands are short and always **(3)** ____, so nobody has to think about their meaning. If one of them can't hold the load, they say so **(4)** ____. Putting the rail down and starting again is not a **(5)** ____, but good work.", [
    ["agree", ["forget", "doubt", "argue"], "They decide it together before they start."], ["different", ["friendly", "quiet", "correct"], "Only different commands cause confusion."], ["the same", ["new", "funny", "loud and long"], "Then nobody has to think about the meaning."], ["immediately", ["tomorrow", "secretly", "politely later"], "A slipping load doesn't wait."], ["failure", ["success", "command", "machine"], "\"Not a ..., but good work\": the opposite is needed."]
  ]);
})();
