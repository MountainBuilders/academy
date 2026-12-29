// biology.js = High School Science, class 1. How to write a class: see the top of js/courses/high-school.js
(() => {
  const round = (value, places = 2) => Number(value.toFixed(places));

  MB.schoolClass("high-school-science", {
    id: "biology", title: "Biology", project: "bio-ecology",
    text: "Life from the cell to the ecosystem: how cells work, how traits are passed on, how populations change, and how your body stays in balance.",
    skills: ["Explaining what the parts of a cell do", "Predicting traits with Punnett squares", "Reading evidence for evolution", "Following energy and matter through an ecosystem"],
    resources: [["OpenStax Biology 2e", "https://openstax.org/details/books/biology-2e", "a complete free textbook"], ["Khan Academy: High school biology", "https://www.khanacademy.org/science/hs-bio", "free videos and exercises"]]
  }, [
    {
      id: "bio-science", title: "Thinking like a scientist, and the molecules of life", goal: "Plan a fair experiment and name the four big molecules of life.", words: "scientific method, hypothesis, variable, control, protein, carbohydrate, lipid, nucleic acid, enzyme",
      explain: [
        "Science tests ideas against the world. A **hypothesis** is an answer you could prove wrong: *\"If plants get more light, they grow taller.\"*",
        "In a fair experiment, you change **one** thing, the **independent variable**. You measure another, the **dependent variable**. Everything else stays the same: the **controlled variables**. A **control group** gets the normal treatment, so you have something to compare with.",
        "A **theory** in science is not a guess. It's an explanation that has passed many tests, such as the theory of cells or of gravity.",
        "Living things are built from four kinds of large molecules:",
        "| Molecule | Made of | Job |\n|---|---|---|\n| Carbohydrates | sugars | quick energy, plant walls |\n| Lipids | often fatty acids | stored energy, membranes |\n| Proteins | amino acids | enzymes, muscles, transport |\n| Nucleic acids | nucleotides | DNA and RNA: information |",
        "An **enzyme** is a protein that speeds up a reaction without being used up. Its shape fits its partner molecule. Too much heat or the wrong pH changes the shape (it **denatures**), and the enzyme stops working."
      ],
      why: "A fair test is the difference between \"it seemed to work\" and \"it works\". You need it for a medicine, a recipe and a video thumbnail.",
      example: ["**Question: Does salt water change how beans sprout?**", "- Independent variable: salt in the water\n- Dependent variable: number of sprouts after 5 days\n- Controlled: kind of bean, amount of water, light, temperature\n- Control group: beans with plain water", "Use 20 beans per group, not one. A single bean could just be a bad bean."],
      notes: ["If two things change at once, you'll never know which one did it."],
      practice: [["You test if music makes plants grow. What is the independent variable?", "The music. You decide who gets it."], ["Which molecule stores the information for building a protein?", "DNA, a nucleic acid."], ["Why does a high fever harm the body?", "Enzymes work worse when it's too hot."]],
      write: { task: "Plan a fair experiment about something in your home that you can finish in a week. Write at least 80 words. Choose something harmless: no medicine, no animals, no chemicals.", min: 80,
        check: ["My hypothesis could turn out to be wrong", "I change only one thing", "I say exactly what I measure and in which unit", "I name at least three things that stay the same", "There is a control group and more than one try"], hints: ["Bread, plants, ice and paper planes are good subjects.", "Write it so that a stranger could repeat it."],
        sample: "Hypothesis: If bread is kept in the dark, then mold appears sooner than on bread in the light. I cut six slices from the same loaf. Three go into closed clear bags on a shelf, three into closed clear bags inside a box next to them. So the independent variable is light. Every evening I count the squares with mold through the bag, with a grid of one centimeter drawn on it. That's my dependent variable. The bread, the bags, the temperature and the time stay the same. The slices on the shelf are my control group. I use three slices each, because one slice could be special. The bags stay closed, and after a week they go into the trash unopened." },
      quiz: [
        ["Why does an experiment need a control group?", "To have something to compare with || Without it, you can't tell if the change came from your treatment.", "To control the people || It has nothing to do with giving orders.", "To make the sample larger || That's a different improvement."],
        ["What does \"theory\" mean in science?", "A well-tested explanation || It has survived many attempts to prove it wrong.", "A first guess || That's closer to a hypothesis.", "An opinion || Opinions don't have to pass tests."],
        ["An enzyme gets very hot. What happens?", "It loses its shape and stops working || It denatures.", "It works faster and faster || Only up to a point.", "It turns into sugar || Proteins are made of amino acids."]
      ],
      exam: [
        ["What are proteins made of?", "Amino acids", ["Fatty acids", "Simple sugars", "Nucleotides"], "Twenty kinds of amino acids build all of them."],
        ["You water three groups of plants with different amounts and measure their height. What is the dependent variable?", "The height", ["The water", "The kind of soil", "The number of groups"], "It depends on what you changed."],
        ["Which molecule is the best long-term energy store in animals?", "Fat, a lipid", ["Protein", "DNA", "Starch"], "It holds about twice as much energy per gram as sugar."]
      ],
      build: ["Run your experiment", "Carry out the experiment you planned and report it honestly.", ["Write down the plan before you start", "Measure at the same time every day and keep a table", "Take a photo of both groups each day", "Draw one graph", "Write whether your hypothesis held, and what you would change next time"]]
    },
    {
      id: "bio-cells", title: "Cells and transport", goal: "Explain what the parts of a cell do and how things get in and out.", words: "cell, organelle, nucleus, mitochondria, ribosome, membrane, osmosis, diffusion, active transport, prokaryote",
      explain: [
        "Every living thing is made of cells, and every cell comes from another cell. **Prokaryotes** (bacteria) are small and have no nucleus. **Eukaryotes** (plants, animals, fungi) keep their DNA in one.",
        "| Part | Job |\n|---|---|\n| Nucleus | holds the DNA |\n| Ribosome | builds proteins |\n| Mitochondrion | releases energy from food as ATP |\n| Endoplasmic reticulum | makes and moves proteins and lipids |\n| Golgi apparatus | packs and ships them |\n| Cell membrane | decides what gets in and out |\n| Cell wall, chloroplasts | only in plants (walls also in fungi and bacteria): support, photosynthesis |",
        "**Diffusion** is the movement from crowded to less crowded, with no energy needed. **Osmosis** is the diffusion of water through a membrane, toward the side with more dissolved stuff.",
        "**Active transport** pumps things the other way, from less to more crowded. That costs energy (ATP).",
        "Why are cells small? The surface has to feed the volume. When a cube gets twice as wide, its surface grows 4 times, but its volume 8 times."
      ],
      why: "Drinking seawater makes you thirstier, salt keeps meat from spoiling, and your nerves work with ion pumps. All of it is transport through membranes.",
      example: ["**You put a slice of cucumber in salt water. What happens?**", "Outside there is more salt, so there is less water per spoonful than inside.", "Water moves out of the cells by osmosis. The slice gets soft.", "In pure water the opposite happens: water moves in, and the slice gets crisp. Plant cells don't burst, because they have a wall. An animal cell might."],
      notes: ["Water follows the salt."],
      practice: [["Which part would a muscle cell have a lot of?", "Mitochondria, because it needs a lot of energy."], ["Do bacteria have ribosomes?", "Yes. Every cell builds proteins."], ["Oxygen moves from your lungs into your blood. Which kind of transport is it?", "Diffusion."]],
      numbers: { task: "Compare two cube-shaped cells: A has edges of 2 units, B has edges of 6 units.", fields: [["Surface of A", "square units", 24, "6 · 2²"], ["Volume of A", "cubic units", 8, "2³"], ["Surface divided by volume, A", "", 3, "24 / 8"], ["Surface divided by volume, B", "", 1, "216 / 216"]], hints: ["A cube has 6 faces."], solution: "A: `24 / 8 = 3`. B: `216 / 216 = 1`. The small cell has three times more surface for each bit of volume, so it can feed itself more easily." },
      quiz: [
        ["What do mitochondria do?", "They release energy from food as ATP || That's why they're called the power plants of the cell.", "They store the DNA || That's the nucleus, although mitochondria have a little DNA too.", "They build proteins || Ribosomes do."],
        ["A red blood cell lands in pure water. What happens?", "It swells and may burst || Water moves in, and it has no wall.", "It shrinks || That happens in very salty water.", "Nothing || Water always moves by osmosis."],
        ["What makes active transport different?", "It needs energy || It works against the natural direction.", "It only moves water || That's osmosis.", "It happens only in plants || Your nerves do it all the time."]
      ],
      exam: [
        ["Which cell has no nucleus?", "A bacterium", ["A plant cell", "A mushroom cell", "A human skin cell"], "Bacteria are prokaryotes."],
        (r, num) => { const e = r.int(2, 10); return num(`A cube-shaped cell has edges of ${e} units. What is its surface divided by its volume?`, 6 / e, [6 * e, e / 6 + 7, e], `6 · ${e * e} divided by ${e ** 3} is ${round(6 / e)}.`); },
        ["Where are proteins built?", "At the ribosomes", ["In the cell wall", "In the chloroplasts only", "On the outside of the cell"], "They follow the message copied from DNA."]
      ],
      build: ["The potato and the salt", "See osmosis with your own eyes.", ["Cut six equal potato sticks. Ask for help with the knife if you're young", "Measure their length and, if possible, their weight", "Put three into plain water and three into salty water for some hours", "Measure again and calculate the change in percent", "Explain the result with a drawing of the cells. Don't eat the potatoes"]]
    },
    {
      id: "bio-energy", title: "Energy: photosynthesis and respiration", goal: "Follow energy from sunlight to your muscles.", words: "photosynthesis, cellular respiration, atp, glucose, chlorophyll, fermentation, aerobic, anaerobic",
      explain: [
        "Cells run on **ATP**, a small molecule that works like a rechargeable battery. Two processes keep it going.",
        "**Photosynthesis**, in chloroplasts: `6 CO₂ + 6 H₂O + light → C₆H₁₂O₆ + 6 O₂`",
        "**Cellular respiration**, mostly in mitochondria: `C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + energy (ATP)`",
        "Look closely: one is the other in reverse. Plants do **both**. They make sugar in the light and use it day and night.",
        "Photosynthesis has two parts. The **light reactions** split water, release oxygen and charge ATP. The **Calvin cycle** uses that ATP to build sugar from carbon dioxide.",
        "Without enough oxygen, cells can still get a little energy by **fermentation**. Yeast makes alcohol and carbon dioxide this way, and your muscles make lactate. Respiration yields roughly 30 ATP from one glucose, fermentation only 2."
      ],
      why: "Nearly all food and nearly all the oxygen you breathe come from photosynthesis. Bread rises because of fermentation.",
      example: ["**Where does the wood of a tree come from?**", "Most people say from the soil. In the 1600s, Jan van Helmont planted a small willow in a weighed pot. After five years, the tree had gained about 74 kg, and the soil had lost only about 60 g.", "The mass comes mainly from **carbon dioxide in the air** and from water. A tree is, in a way, air made solid."],
      notes: ["Plants breathe too. At night they take in oxygen and give off carbon dioxide."],
      practice: [["Which gas do plants need for photosynthesis?", "Carbon dioxide."], ["Why do leaves look green?", "Chlorophyll absorbs mostly red and blue light and reflects green."], ["What is the purpose of respiration?", "To charge ATP with the energy of food."]],
      numbers: { task: "Use the equation of photosynthesis, and 30 ATP for each glucose in respiration and 2 in fermentation.", fields: [["CO₂ molecules for 4 glucose", "molecules", 24, "6 for each"], ["O₂ molecules released with 4 glucose", "molecules", 24, "6 for each"], ["ATP from 5 glucose with oxygen", "ATP", 150, "5 · 30"], ["ATP from 5 glucose by fermentation", "ATP", 10, "5 · 2"], ["Glucose needed by fermentation for 150 ATP", "molecules", 75, "150 / 2"]], hints: ["Every number in the equation counts molecules."], solution: "`4 · 6 = 24` twice. `150`. `10`. `75`: fermentation needs 15 times as much sugar for the same energy." },
      quiz: [
        ["When do plants do cellular respiration?", "All the time || Their cells need ATP day and night.", "Only at night || It never stops.", "Never || They have mitochondria, just like you."],
        ["Where does the oxygen from photosynthesis come from?", "From water || The light reactions split it.", "From carbon dioxide || That was believed for a long time. Tests with marked oxygen atoms showed otherwise.", "From the soil || Roots take up water and minerals."],
        ["What does yeast do in bread dough?", "It ferments sugar and makes carbon dioxide || The gas lifts the dough.", "It does photosynthesis || It's a fungus without chlorophyll.", "It makes oxygen || It gives off carbon dioxide."]
      ],
      exam: [
        (r, num) => { const g = r.int(2, 9); return num(`How many CO₂ molecules does a plant need to build ${g} glucose molecules?`, 6 * g, [g, 12 * g, 3 * g], `6 for each: 6 · ${g} = ${6 * g}.`); },
        ["What are the products of cellular respiration?", "Carbon dioxide, water and ATP", ["Glucose and oxygen", "Oxygen and light", "Starch and nitrogen"], "It's photosynthesis in reverse."],
        ["Which molecule is the direct energy source of cells?", "ATP", ["DNA", "Chlorophyll", "Oxygen"], "Food energy is first turned into ATP."]
      ],
      build: ["Yeast at work", "Measure how temperature changes fermentation.", ["Mix yeast, sugar and water in three small bottles with a balloon on top", "Put one in the fridge, one on the table, one in hand-warm water (not above 45 °C)", "Measure the size of the balloons every 10 minutes for an hour", "Draw all three lines into one graph", "Explain the differences with enzymes. Let the gas out slowly, and never use a glass bottle with a tight lid"]]
    },
    {
      id: "bio-dna", title: "DNA, proteins and cell division", goal: "Explain how a code of four letters builds a body.", words: "dna, rna, transcription, translation, codon, mutation, mitosis, meiosis, chromosome, gene",
      explain: [
        "DNA is a twisted ladder. Its rungs are pairs of bases: **A with T** and **G with C**. A **gene** is a stretch of DNA with the instructions for a product, usually a protein.",
        "**From gene to protein:**",
        "1. **Transcription** (in the nucleus): the gene is copied into messenger RNA. RNA uses **U** instead of T.\n2. **Translation** (at a ribosome): the RNA is read in groups of three, the **codons**. Each codon stands for one amino acid.",
        "A **mutation** is a change in the DNA. It can be harmful, helpful, or make no difference at all.",
        "| | Mitosis | Meiosis |\n|---|---|---|\n| For | growth and repair | egg and sperm cells |\n| Result | 2 identical cells | 4 different cells |\n| Chromosomes in humans | 46 | 23 |",
        "In meiosis, chromosomes swap pieces (**crossing over**) and are shared out by chance. That's why brothers and sisters differ. Cancer is cell division that no longer listens to its stop signals."
      ],
      why: "The same code works in a bacterium, an oak and you. That's why bacteria can make human insulin for people with diabetes.",
      example: ["**Read this piece of DNA: `TAC GGA CTT`**", "Messenger RNA: `AUG CCU GAA`", "Each group of three is a codon: AUG means *start* and the amino acid methionine, CCU means proline, GAA means glutamic acid.", "If one letter changes, GAA might become GUA, and valine is built in. A change like this in one place of the hemoglobin gene causes sickle cell disease."],
      notes: ["A in the DNA becomes U in the RNA. T becomes A."],
      practice: [["What is the other strand of `ATTGC`?", "`TAACG`"], ["How many codons are in 12 RNA letters?", "4"], ["Skin heals after a cut. Mitosis or meiosis?", "Mitosis."]],
      numbers: { task: "A piece of double-stranded DNA has 200 bases. 30% of them are A.", fields: [["Percent of T", "%", 30, "A pairs with T."], ["Percent of G", "%", 20, "G and C share the rest: 40%."], ["Number of C bases", "bases", 40, "20% of 200"], ["Codons in a messenger RNA of 300 letters", "codons", 100, "Three letters each"], ["Chromosomes in a human sperm cell", "", 23, "Half of 46"]], hints: ["A = T and G = C, and all four make 100%."], solution: "T 30%, G 20%, `0.2 · 200 = 40`, `300 / 3 = 100`, `46 / 2 = 23`." },
      quiz: [
        ["What happens in transcription?", "A gene is copied into RNA || The DNA stays safe in the nucleus.", "A protein is built || That's translation.", "The cell divides || That's mitosis."],
        ["Is every mutation harmful?", "No, many make no difference and a few help || It depends on where it is and what it changes.", "Yes || Most people carry new ones without noticing.", "Only in animals || All living things have them."],
        ["Why do egg and sperm cells have half the chromosomes?", "So the number is right again after they join || 23 + 23 = 46.", "Because they are small || Size isn't the reason.", "Because half of them are broken || They hold one full set."]
      ],
      exam: [
        ["Which RNA is copied from the DNA strand `TAC`?", "AUG", ["ATG", "UAC", "GCA"], "T to A, A to U, C to G."],
        (r, num) => { const a = r.int(11, 39); return num(`In a double-stranded DNA, ${a}% of the bases are A. How many percent are G?`, 50 - a, [a, 100 - a, 100 - 2 * a], `A and T make ${2 * a}%. G is half of the remaining ${100 - 2 * a}%.`, { unit: "%" }); },
        ["How many cells come out of one meiosis?", "4 different ones", ["2 identical ones", "4 identical ones", "8 different ones"], "It divides twice."]
      ],
      build: ["Get DNA out of a strawberry", "Make real DNA visible in your kitchen.", ["Mash a strawberry in a bag with a little water, salt and dish soap", "Pour it through a coffee filter into a glass", "With an adult, slowly add ice-cold rubbing alcohol. Keep it away from flames and never drink it", "Lift out the white threads with a wooden stick", "Explain what the soap, the salt and the alcohol each did"]]
    },
    {
      id: "bio-genetics", title: "Heredity", goal: "Predict traits with a Punnett square.", words: "mendel, punnett square, dominant, recessive, genotype, phenotype, allele, heterozygous, sex-linked",
      explain: [
        "You have two copies of most genes, one from each parent. The versions of a gene are called **alleles**.",
        "- A **dominant** allele (`B`) shows even with one copy.\n- A **recessive** allele (`b`) shows only with two copies.\n- **Genotype:** the letters, such as Bb. **Phenotype:** what you see.\n- **Homozygous:** BB or bb. **Heterozygous:** Bb, also called a **carrier** if b causes a disease.",
        "A **Punnett square** lists what each parent can pass on. For `Bb × Bb`:",
        "| | B | b |\n|---|---|---|\n| **B** | BB | Bb |\n| **b** | Bb | bb |",
        "That gives 1 BB : 2 Bb : 1 bb, so 3/4 show the dominant trait and 1/4 the recessive one. These are chances for *each* child, not a promise for four children.",
        "Nature is often less simple. **Incomplete dominance** mixes (red and white make pink), **codominance** shows both (blood type AB), and height or skin color depend on many genes and on the environment. Genes on the X chromosome are **sex-linked**: males have only one X, so one recessive allele is enough, as in red-green color blindness."
      ],
      why: "Families use this to understand the risk of a disease, and farmers have used it for a century to breed better plants.",
      example: ["**Two healthy parents both carry the allele for cystic fibrosis (Cc). How likely is it that a child has it?**", "`Cc × Cc` gives CC, Cc, Cc, cc.", "The disease needs **cc**: 1 of 4, so 25% for each child.", "Healthy but a carrier: 2 of 4, so 50%. If their first child is sick, the chance for the second one is still 25%."],
      notes: ["Dominant doesn't mean common or better. Having six fingers can be caused by a dominant allele."],
      practice: [["`BB × bb`: what do the children look like?", "All Bb, so all show the dominant trait."], ["Can two brown-eyed parents have a blue-eyed child?", "Yes, if both carry the allele. Eye color depends on several genes, but this is a common case."], ["Someone is blood type O. What is the genotype?", "OO, because O is recessive."]],
      numbers: { task: "In pea plants, tall (T) is dominant over short (t). Answer in percent, or in plants where it says so.", fields: [["Tt × tt: short plants", "%", 50, "Half get t from both."], ["Tt × Tt: tall plants", "%", 75, "TT and Tt"], ["Tt × Tt: heterozygous plants", "%", 50, "2 of 4"], ["Tt × Tt with 200 seeds: short plants you expect", "plants", 50, "A quarter"], ["Two traits, both parents Aa and Bb: both recessive", "%", 6.25, "1/4 · 1/4", 0.01]], hints: ["Draw the square for each cross."], solution: "50%, 75%, 50%, `200 / 4 = 50`, `1/16 = 6.25%`." },
      quiz: [
        ["What does heterozygous mean?", "Two different alleles || Such as Bb.", "Two equal alleles || That's homozygous.", "No alleles || Everybody has them."],
        ["A couple has three girls. How likely is a boy next?", "About 50% || Every birth starts from zero.", "Almost sure || Chance has no memory.", "12.5% || That's the chance of three girls in a row."],
        ["Why are more men than women color-blind?", "The gene is on the X chromosome, and men have only one || Women usually have a second, working copy.", "Men look less carefully || It's about genes, not attention.", "The allele is dominant in men || It's recessive. There's just no second X."]
      ],
      exam: [
        ["`Aa × Aa`: how many percent of the children show the recessive trait?", "25%", ["50%", "75%", "0%"], "Only aa does: 1 of 4."],
        (r, num) => { const s = r.int(5, 40) * 4; return num(`Two heterozygous plants (Tt) have ${s} offspring. How many with the dominant trait do you expect?`, s * 3 / 4, [s / 4, s / 2, s], `Three quarters of ${s} are ${s * 3 / 4}.`); },
        ["A red and a white flower have pink offspring. What is it?", "Incomplete dominance", ["Codominance", "A sex-linked trait", "A mutation"], "The colors mix. In codominance you'd see both, such as red and white spots."]
      ],
      build: ["Coin genetics", "Test Mendel's numbers with two coins.", ["Heads is B, tails is b. Two coins are the two parents, both Bb", "Toss both coins 100 times and count BB, Bb and bb", "Compare with 25, 50 and 25", "Repeat with only 8 tosses. What changes?", "Explain why real families rarely match the square exactly"]]
    },
    {
      id: "bio-evolution", title: "Evolution and natural selection", goal: "Explain how populations change and what the evidence is.", words: "evolution, natural selection, adaptation, darwin, fossil, common ancestor, speciation, antibiotic resistance",
      explain: [
        "In biology, **evolution** is the change of a population's inherited traits over generations. It's the explanation that ties modern biology together, and biology classes and exams expect you to know it.",
        "**Natural selection** follows from four observations:",
        "1. Individuals in a population differ.\n2. Some of these differences are inherited.\n3. More are born than can survive.\n4. Those whose traits fit the environment better leave more offspring.",
        "So helpful traits become more common. Individuals don't evolve, **populations** do. And nothing happens because an animal *wants* it: the variation comes first, by chance, and selection sorts it.",
        "**The main evidence:**",
        "- **Fossils** show an order over time.\n- **Anatomy:** a human arm, a bat wing and a whale flipper have the same bones.\n- **DNA:** related species share more of it.\n- **Direct observation:** bacteria become resistant to antibiotics within years.",
        "Science describes *how* living things change. Questions about God and the meaning of life go beyond what an experiment can test. Christians hold different views on how both fit together, and that's a good thing to talk about with your family or your church."
      ],
      why: "Doctors need this to fight resistant germs, and farmers to keep ahead of pests. You'll also meet it in every biology exam.",
      example: ["**Why do antibiotics stop working?**", "In a huge population of bacteria, a few happen to have a mutation that protects them.", "The antibiotic kills the others. The survivors multiply, and their offspring inherit the protection.", "After some time, most are resistant. No single bacterium learned anything. The population changed.", "That's why you should take antibiotics only when prescribed, and exactly as prescribed."],
      notes: ["\"Survival of the fittest\" doesn't mean the strongest. It means the best fit for that place at that time."],
      practice: [["A giraffe stretches its neck its whole life. Will its young have longer necks because of it?", "No. Changes from use aren't inherited like that."], ["What is an adaptation?", "An inherited trait that helps to survive and reproduce in an environment."], ["When are two groups separate species?", "Usually when they can no longer have fertile offspring with each other."]],
      write: { task: "On an island, most beetles are green and some are brown. A fire turns the ground dark brown, and birds hunt by sight. Explain in at least 80 words what happens to the beetles over many generations. Use the four observations of natural selection.", min: 80,
        check: ["I used variation, inheritance, too many offspring and different survival", "The brown color exists before the fire", "I talk about the population, not about a single beetle that changes", "Nothing happens because a beetle wants it", "I said what could happen if the grass grows back"], hints: ["Who gets eaten first on brown ground?", "Start with \"Before the fire...\""],
        sample: "Before the fire, the population already has green and brown beetles, and the color is inherited. More beetles hatch than can survive, because birds eat many of them. On the dark ground, birds see green beetles more easily, so more of the brown ones live long enough to have young. Their young are often brown too. In every generation the share of brown beetles grows a little. After many generations most beetles are brown. No beetle changed its color, and none of them tried to. The population changed. If the grass grows back, green beetles are hidden better again, and the share could move the other way." },
      quiz: [
        ["What evolves?", "Populations, over generations || An individual keeps the genes it was born with.", "Individuals, during their life || They can train and learn, but that isn't evolution.", "Only animals || Plants, fungi and bacteria do too."],
        ["Where do new variations come from?", "Mutations and the mixing of genes || By chance, not on demand.", "The wish to adapt || Needs don't create genes.", "The food || Food affects the body, not the inherited code."],
        ["Whale flippers and human arms have the same bones. What do biologists conclude?", "Both come from a common ancestor || The same plan was changed for different jobs.", "Whales used to have hands || They come from land animals with four legs, not from humans.", "It's a coincidence || The bones match one by one."]
      ],
      exam: [
        ["Which one is an example of natural selection?", "Mosquitoes become resistant to a spray", ["A person gets a tan", "A dog learns a trick", "A plant bends toward the light"], "Those with resistance survive and have more offspring."],
        ["What does \"fitness\" mean in biology?", "How many offspring survive", ["How strong an animal is", "How long it lives", "How fast it runs"], "Passing on genes is what counts."],
        ["Two groups of birds are separated by a mountain range for a very long time. What can happen?", "They become two species", ["They become the same as before", "Their genes stop changing", "They stop mutating"], "Different conditions and chance change each group differently."]
      ],
      build: ["Be the bird", "Simulate natural selection with paper beetles.", ["Cut 50 paper beetles each in two colors. One matches your carpet or lawn", "Scatter them and let a friend pick up as many as possible in 20 seconds", "The survivors each get one child of the same color", "Repeat for five generations and write down the numbers", "Draw a graph and explain it with the four observations"]]
    },
    {
      id: "bio-ecology", title: "Your body and ecosystems", goal: "Explain balance in a body and in nature, and follow energy through a food web.", words: "homeostasis, immune system, organ system, food web, trophic level, carbon cycle, nitrogen cycle, biodiversity, carrying capacity",
      explain: [
        "Bodies and ecosystems have something in common: many parts keep each other in balance.",
        "**Homeostasis** is the steady state inside your body. It works with **negative feedback**: a change starts something that undoes it. After a meal, blood sugar rises, the pancreas releases **insulin**, cells take up sugar, and the level falls again.",
        "Organ systems share the work: circulation moves things, lungs exchange gases, nerves send fast signals, hormones slow ones, and the **immune system** fights germs. A **vaccine** shows it a harmless piece or version of a germ, so that memory cells are ready.",
        "In an **ecosystem**, energy flows one way: producers → primary consumers → secondary consumers → top predators. Only about **10%** reaches the next level. The rest is used for living and lost as heat. That's why there are many mice and few owls.",
        "**Matter** goes in circles. Carbon moves between air, living things, oceans and rocks. Nitrogen from the air becomes usable through bacteria. Decomposers return nutrients to the soil.",
        "A population grows until it reaches the **carrying capacity**, the number the place can support."
      ],
      why: "You decide what you eat, what you throw away and how you treat your body. Both kinds of balance start there.",
      example: ["**A meadow's grass holds 50,000 kJ of energy. How much reaches a hawk?**", "Grass 50,000 → grasshoppers 5,000 → mice 500 → **hawk 50 kJ**", "Each level gets a tenth. That's also why growing beans feeds more people per field than growing cattle feed."],
      notes: ["Energy flows, matter cycles.", "If one species disappears, look for everyone who ate it and everyone it ate."],
      practice: [["You are hot and sweat. Is that negative feedback?", "Yes. The sweat cools you down, against the change."], ["What do decomposers do?", "They break down dead things and return the nutrients."], ["What happens to the deer if all wolves disappear?", "First they increase, then they eat too much, and many starve."]],
      numbers: { task: "Use the 10% rule. The algae in a lake hold 80,000 kJ. Food chain: algae, small shrimp, small fish, big fish.", fields: [["Energy in the shrimp", "kJ", 8000, "A tenth"], ["Energy in the small fish", "kJ", 800, "A tenth again"], ["Energy in the big fish", "kJ", 80, "Three steps"], ["Algae needed for 200 kJ of big fish", "kJ", 200000, "Go back three steps: times 1,000"], ["60 deer in a forest with a carrying capacity of 45: how many too many?", "deer", 15, "60 − 45"]], hints: ["Down the chain divide by 10, up the chain multiply by 10."], solution: "8,000, 800, 80, `200 · 1000 = 200,000`, 15." },
      quiz: [
        ["What does insulin do?", "It lowers blood sugar || Cells take up more of it.", "It raises blood sugar || That's glucagon.", "It digests fat || Enzymes such as lipase do."],
        ["Why are there so few top predators?", "Little energy reaches their level || About 90% is lost at every step.", "They fight each other || Some do, but that's not the main reason.", "They were all hunted || That made it worse in some places. The pattern is the same without people."],
        ["How does a vaccine protect you?", "It trains the immune system before the real germ comes || Memory cells react faster next time.", "It kills germs like an antibiotic || It works through your own defense.", "It stops germs from entering || It prepares the body for when they do."]
      ],
      exam: [
        (r, num) => { const p = r.int(2, 9) * 10000; return num(`The plants in a meadow hold ${p.toLocaleString("en-US")} kJ. How much reaches the secondary consumers with the 10% rule?`, p / 100, [p / 10, p / 1000, p / 2], "Two steps: divide by 10 twice.", { unit: "kJ" }); },
        ["Who makes nitrogen from the air usable for plants?", "Certain bacteria", ["Fungi in the bread", "Animals that breathe", "The leaves of the plants"], "Some live in the roots of beans and clover."],
        ["Which one is an example of negative feedback?", "You shiver when you are cold", ["A snowball that grows as it rolls", "A rumor that spreads faster and faster", "A forest fire that dries out more wood"], "Shivering makes heat and works against the change."]
      ],
      build: ["The biology of one place", "This is the class project. Study a small piece of nature like a field biologist.", ["Choose one square meter outdoors that you may visit for two weeks", "List and photograph everything alive. Look, but don't touch unknown plants, mushrooms or animals", "Draw a food web with at least eight members", "Measure something at every visit, such as temperature, light or the number of ants", "Ask one question and test it with a fair experiment", "Explain one adaptation you found and what it's good for", "Write a report of two pages with your graph, your food web and what you're still unsure about"]]
    }
  ]);
})();
