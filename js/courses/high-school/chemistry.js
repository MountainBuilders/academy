// chemistry.js = High School Science, class 2. How to write a class: see the top of js/courses/high-school.js
(() => {
  const round = (value, places = 2) => Number(value.toFixed(places));
  const kitchen = "Use only the kitchen things named here, wear glasses if something can splash, and work with an adult if you're under 18. **Never mix cleaning products:** bleach with ammonia or acids makes poisonous gas.";

  MB.schoolClass("high-school-science", {
    id: "chemistry", title: "Chemistry", project: "chem-acids",
    text: "What everything is made of and how it changes: atoms, bonds, reactions, amounts, gases, energy and acids.",
    skills: ["Reading the periodic table", "Balancing equations and calculating with moles", "Using the gas laws", "Explaining acids, energy and reaction speed"],
    resources: [["OpenStax Chemistry 2e", "https://openstax.org/details/books/chemistry-2e", "a complete free textbook"], ["PhET simulations", "https://phet.colorado.edu/en/simulations/filter?subjects=chemistry", "free experiments on the screen, without any danger"]]
  }, [
    {
      id: "chem-atoms", title: "Atoms and the periodic table", goal: "Read an element's box and predict how it behaves.", words: "atom, proton, neutron, electron, isotope, periodic table, valence electrons, atomic number, group, period",
      explain: [
        "Everything you can touch is made of atoms. In the tiny **nucleus** are **protons** (+) and **neutrons** (no charge). Around it are **electrons** (−).",
        "- The **atomic number** is the number of protons. It decides which element it is.\n- The **mass number** is protons plus neutrons.\n- In a neutral atom, electrons = protons.\n- **Isotopes** are atoms of one element with different numbers of neutrons, such as carbon-12 and carbon-14.\n- An **ion** has lost or gained electrons, so it has a charge.",
        "In the **periodic table**, a column is a **group** and a row is a **period**. Elements in one group behave alike, because they have the same number of **valence electrons**, the ones on the outside.",
        "| Group | Name | Behavior |\n|---|---|---|\n| 1 | Alkali metals | react strongly, lose 1 electron |\n| 2 | Alkaline earth metals | lose 2 |\n| 17 | Halogens | gain 1 |\n| 18 | Noble gases | full outside, hardly react |",
        "Two trends: atoms get **larger** going down and **smaller** going right. **Electronegativity**, the pull on shared electrons, does the opposite and is highest at fluorine."
      ],
      why: "The table is a map. If you know where an element sits, you can guess what it does without ever having seen it.",
      example: ["**What does ²³₁₁Na⁺ tell you?**", "11 protons, so it's sodium.", "`23 − 11 = 12` neutrons.", "The + means one electron is missing: 10 electrons. That's the same as the noble gas neon, so the ion is stable.", "Sodium metal reacts wildly with water. The sodium *ion* is in your table salt."],
      notes: ["Change the protons and it's another element. Change the neutrons and it's another isotope. Change the electrons and it's an ion."],
      practice: [["How many valence electrons does oxygen (group 16) have?", "6"], ["Which atom is larger, lithium or potassium?", "Potassium. It's further down."], ["Which ion does chlorine form?", "Cl⁻, because it gains one electron."]],
      numbers: { task: "Work with ³⁷₁₇Cl⁻ in the first three, then with copper: 69% of its atoms have a mass of 63 and 31% have 65.", fields: [["Protons", "", 17, "The lower number"], ["Neutrons", "", 20, "37 − 17"], ["Electrons in the ion", "", 18, "One more than protons"], ["Average mass of copper, one decimal", "", 63.6, "0.69 · 63 + 0.31 · 65", 0.05]], hints: ["The average leans toward the more common isotope."], solution: "17. `37 − 17 = 20`. `17 + 1 = 18`. `43.47 + 20.15 = 63.6`." },
      quiz: [
        ["What decides which element an atom is?", "The number of protons || Six protons is always carbon.", "The number of neutrons || That makes isotopes.", "The number of electrons || That makes ions."],
        ["Why do elements of one group behave alike?", "They have the same number of valence electrons || The outside does the chemistry.", "They have the same mass || The mass grows downward.", "They were discovered together || Often centuries apart."],
        ["Why do noble gases hardly react?", "Their outer shell is full || There is nothing to gain or lose.", "They are too light || Radon is very heavy.", "They have no electrons || All atoms have some."]
      ],
      exam: [
        (r, num) => { const [name, p, m] = r.pick([["sodium", 11, 23], ["aluminum", 13, 27], ["phosphorus", 15, 31], ["iron", 26, 56], ["copper", 29, 63], ["silver", 47, 107], ["gold", 79, 197]]); return num(`An atom of ${name} has ${p} protons and the mass number ${m}. How many neutrons does it have?`, m - p, [p, m, m + p], `${m} − ${p} = ${m - p}.`); },
        ["An atom has 12 protons and 10 electrons. What is its charge?", "2+", ["2−", "22+", "0"], "Two electrons are missing."],
        ["Which element pulls hardest on shared electrons?", "Fluorine", ["Sodium", "Helium", "Iron"], "It has the highest electronegativity."]
      ],
      build: ["The elements in your home", "Make your own small periodic table of real things.", ["Find 12 elements at home, for example on labels or as metals", "For each one note number, group and what it's used for", "Arrange them like the real table", "Predict one property from the place in the table and check it", "Take a photo. Don't open batteries or lamps"]]
    },
    {
      id: "chem-bonds", title: "Bonds, names and shapes", goal: "Tell ionic from covalent bonds and write formulas.", words: "ionic bond, covalent bond, metallic bond, molecule, formula, polar, lewis structure, vsepr, hydrogen bond",
      explain: [
        "Atoms bond because it lowers their energy. Most of them end up with eight electrons on the outside, like a noble gas.",
        "| | Ionic | Covalent |\n|---|---|---|\n| Who | metal + nonmetal | nonmetals |\n| How | electrons move over, ions attract | electrons are shared |\n| Example | NaCl | H₂O, CO₂ |\n| Typical | hard crystals, high melting point, conduct when dissolved | gases, liquids or soft solids, mostly don't conduct |",
        "In a **metal**, the outer electrons move freely. That's why metals conduct and can be bent.",
        "**Ionic formulas:** the charges have to add up to 0. Mg²⁺ and Cl⁻ make MgCl₂. The name is *magnesium chloride*.",
        "**Covalent names** use counting words: CO is carbon monoxide (mono: one), CO₂ carbon dioxide (di: two), N₂O₄ dinitrogen tetroxide (tetra: four).",
        "**Shape:** electron pairs push each other apart. CO₂ is straight, CH₄ is a tetrahedron, H₂O is bent. Because water is bent and oxygen pulls harder, water is **polar**: a bit negative at one end, a bit positive at the other. Between water molecules, this makes **hydrogen bonds**."
      ],
      why: "Water should be a gas at room temperature, judging by its size. Hydrogen bonds keep it liquid, and without them there'd be no life here.",
      example: ["**Write the formula of aluminum oxide.**", "Aluminum forms Al³⁺, oxygen forms O²⁻.", "Find a total of zero: 2 · (+3) = +6 and 3 · (−2) = −6.", "The formula is **Al₂O₃**."],
      notes: ["\"Like dissolves like\": polar things mix with water, oil doesn't."],
      practice: [["Ionic or covalent: KBr?", "Ionic: a metal and a nonmetal."], ["What's the formula of calcium fluoride?", "CaF₂"], ["Name P₂O₅.", "Diphosphorus pentoxide"]],
      numbers: { task: "Count atoms and charges.", fields: [["Chloride ions for one Al³⁺", "", 3, "Each has −1."], ["Atoms in one Ca(NO₃)₂", "atoms", 9, "1 + 2 · (1 + 3)"], ["Shared electrons in the double bond O=O", "electrons", 4, "Two pairs"], ["Charge of iron in Fe₂O₃", "", 3, "3 · (−2) = −6, shared by two"]], hints: ["The small number after a bracket counts for everything inside it."], solution: "3. `1 + 2 · 4 = 9`. 4. `6 / 2 = 3`." },
      quiz: [
        ["Why does salt water conduct electricity?", "It has ions that can move || Dissolving sets them free.", "Water always conducts well || Pure water hardly does.", "Salt is a metal || Sodium is, but table salt isn't."],
        ["Why don't oil and water mix?", "Water is polar and oil isn't || Water molecules hold on to each other.", "Oil is heavier || It floats, so it's lighter.", "Oil has no molecules || It has large ones."],
        ["What is N₂O₄ called?", "Dinitrogen tetroxide || Two and four.", "Nitrogen oxide || The counting words are missing.", "Tetranitrogen dioxide || The numbers are swapped."]
      ],
      exam: [
        ["What is the formula of magnesium nitride (Mg²⁺ and N³⁻)?", "Mg₃N₂", ["MgN", "Mg₂N₃", "MgN₂"], "3 · 2 = 2 · 3 = 6."],
        ["Which molecule is polar?", "H₂O", ["CO₂", "O₂", "CH₄"], "Its bent shape doesn't cancel the pulls."],
        ["Which one has covalent bonds?", "NH₃", ["NaCl", "CaO", "KBr"], "Nitrogen and hydrogen are both nonmetals."]
      ],
      build: ["Molecules you can hold", "Build models and explain what their shape does.", ["Build H₂O, CO₂, CH₄, NH₃ and O₂ from clay and toothpicks", "Use the right angles: 104.5° for water, 180° for carbon dioxide, 109.5° for methane", "Mark the slightly negative end of water", "Show with three water models how they attract each other", "Explain with your models why ice floats"]]
    },
    {
      id: "chem-reactions", title: "Chemical reactions", goal: "Balance equations and recognize the types of reactions.", words: "balance equation, reactant, product, combustion, synthesis, decomposition, redox, oxidation, precipitate",
      explain: [
        "In a chemical reaction, atoms are rearranged. None appear and none disappear: that's the **law of conservation of mass**. So both sides of an equation need the same number of each atom.",
        "**How to balance:**",
        "1. Write the correct formulas.\n2. Count the atoms on both sides.\n3. Put numbers **in front** of the formulas. Never change the small numbers inside, because that would be another substance.\n4. Leave H and O for the end.\n5. Count again.",
        "| Type | Pattern |\n|---|---|\n| Synthesis | A + B → AB |\n| Decomposition | AB → A + B |\n| Single replacement | A + BC → AC + B |\n| Double replacement | AB + CD → AD + CB |\n| Combustion | fuel + O₂ → CO₂ + H₂O |",
        "**Redox:** one substance loses electrons (**oxidation**), another gains them (**reduction**). *OIL RIG: Oxidation Is Loss, Reduction Is Gain.* Rust, batteries and fire are all redox.",
        "Signs of a reaction: a new color, gas, light or heat, or a solid that falls out of a solution (a **precipitate**)."
      ],
      why: "A balanced equation is a recipe. It tells you how much of everything you need and how much comes out.",
      example: ["**Balance** `C₃H₈ + O₂ → CO₂ + H₂O` (propane in a grill)", "3 carbon: `3 CO₂`. 8 hydrogen: `4 H₂O`.", "Oxygen on the right: `3 · 2 + 4 = 10`, so `5 O₂`.", "**`C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O`**", "With too little oxygen, poisonous carbon monoxide forms. That's why you never use a grill indoors."],
      notes: ["Do carbon first, then hydrogen, then oxygen."],
      practice: [["Balance `H₂ + O₂ → H₂O`.", "`2 H₂ + O₂ → 2 H₂O`"], ["Which type is `2 H₂O₂ → 2 H₂O + O₂`?", "Decomposition."], ["Zinc turns into Zn²⁺. Oxidized or reduced?", "Oxidized. It lost two electrons."]],
      numbers: { task: "Balance with the smallest whole numbers and type the missing ones. Type 1 if nothing has to be there.", fields: [["CH₄ + _ O₂ → CO₂ + 2 H₂O", "", 2, "4 O on the right"], ["_ Al + 3 O₂ → 2 Al₂O₃", "", 4, "2 · 2 Al"], ["N₂ + _ H₂ → 2 NH₃", "", 3, "6 H on the right"], ["_ Fe + 3 O₂ → 2 Fe₂O₃", "", 4, "2 · 2 Fe"], ["2 C₂H₆ + _ O₂ → 4 CO₂ + 6 H₂O", "", 7, "8 + 6 = 14 O"]], hints: ["Count the atoms on the side that is already complete."], solution: "`4/2 = 2`. 4. `6/2 = 3`. 4. `14/2 = 7`." },
      quiz: [
        ["Why may you not change H₂O to H₂O₂ when you balance?", "It would be a different substance || Hydrogen peroxide is not water.", "It looks wrong || The substance itself changes.", "You may || Only numbers in front can change."],
        ["Wood burns and leaves a little ash. Where is the rest of the mass?", "In the gases that left || Carbon dioxide and water vapor.", "It turned into heat || Mass doesn't disappear in a fire.", "It was destroyed || Atoms aren't destroyed in chemistry."],
        ["What does oxidation mean?", "Losing electrons || Oxygen is often involved, but it doesn't have to be.", "Gaining electrons || That's reduction.", "Dissolving in water || That's a physical change."]
      ],
      exam: [
        ["Which equation is balanced?", "2 Mg + O₂ → 2 MgO", ["Mg + O₂ → MgO", "Mg + O₂ → 2 MgO", "2 Mg + 2 O₂ → 2 MgO"], "2 Mg and 2 O on each side."],
        ["Which type is `Zn + CuSO₄ → ZnSO₄ + Cu`?", "Single replacement", ["Synthesis", "Double replacement", "Decomposition"], "Zinc takes the place of copper."],
        (r, num) => { const n = r.int(1, 8); return num(`One molecule of an alkane with ${n} carbon atom${n > 1 ? "s" : ""} and ${2 * n + 2} hydrogen atoms burns completely. How many water molecules form?`, n + 1, [2 * n + 2, n, 2 * n + 1], `${2 * n + 2} hydrogen atoms make ${n + 1} water molecules.`); }
      ],
      build: ["Mass doesn't vanish", "Show conservation of mass in a bag.", ["Put baking soda into one corner of a strong zip bag, and a small cup of vinegar beside it", "Close it, weigh everything, then tip the cup over inside the bag. Use little enough that the bag doesn't burst", "Weigh again and compare", "Repeat with an open bag and explain the difference", kitchen]]
    },
    {
      id: "chem-moles", title: "Moles and stoichiometry", goal: "Calculate how much you need and how much you get.", words: "mole, molar mass, avogadro, stoichiometry, limiting reactant, percent yield, molarity, concentration",
      explain: [
        "Atoms are too small to count, so chemists weigh them. A **mole** is `6.022 × 10²³` particles, just as a dozen is 12.",
        "The **molar mass** is the mass of one mole in grams. You read it off the periodic table and add: H₂O has `2 · 1 + 16 = 18 g/mol`.",
        "`moles = mass / molar mass`",
        "**From grams to grams in three steps:**",
        "1. Grams of A → moles of A (divide by the molar mass).\n2. Moles of A → moles of B (use the numbers of the balanced equation).\n3. Moles of B → grams of B (multiply by the molar mass).",
        "The **limiting reactant** runs out first and decides how much you get, like the buns when you have ten sausages and six buns. The **percent yield** is `real amount / calculated amount · 100`.",
        "**Molarity** measures how concentrated a solution is: `M = moles / liters`. To dilute: `M₁V₁ = M₂V₂`."
      ],
      why: "Medicine, fertilizer and battery factories live on this calculation. A mistake means waste at best, and danger at worst.",
      example: ["**How much water forms when 8 g of hydrogen burn?** `2 H₂ + O₂ → 2 H₂O`", "1. `8 / 2 = 4 mol H₂`", "2. 2 to 2, so `4 mol H₂O`", "3. `4 · 18 = 72 g`", "Check: 8 g hydrogen plus 64 g oxygen are 72 g."],
      notes: ["Never use the numbers of the equation with grams. They count moles."],
      practice: [["What is the molar mass of CO₂ (C 12, O 16)?", "`12 + 32 = 44 g/mol`"], ["How many moles are 88 g of CO₂?", "2"], ["2 mol of salt in 4 L of water. What is the molarity?", "0.5 M"]],
      numbers: { task: "Use H 1, C 12, N 14, O 16. First methane: `CH₄ + 2 O₂ → CO₂ + 2 H₂O`.", fields: [["Molar mass of CH₄", "g/mol", 16, "12 + 4"], ["Moles in 48 g of CH₄", "mol", 3, "48 / 16"], ["Grams of CO₂ from 48 g of CH₄", "g", 132, "3 · 44"], ["You really get 99 g. Percent yield", "%", 75, "99 / 132"], ["Liters of 6 M acid for 3 L of 2 M acid", "L", 1, "M₁V₁ = M₂V₂"]], hints: ["One CH₄ gives one CO₂."], solution: "16. 3. `3 · 44 = 132`. `99 / 132 = 75%`. `2 · 3 / 6 = 1`." },
      quiz: [
        ["What do the numbers in front in an equation compare?", "Moles || Or single particles.", "Grams || 2 g of hydrogen don't react with 1 g of oxygen.", "Liters of any liquid || Only for gases under the same conditions."],
        ["What is the limiting reactant?", "The one that runs out first || Then the reaction stops.", "The one with the smaller mass || It depends on moles and on the equation.", "The one that is left over || That's the excess."],
        ["Can the percent yield be 120%?", "No. The product is probably wet or impure || You can't get more than all atoms.", "Yes, with good work || Atoms don't appear from nowhere.", "Yes, if you heat it || Heat makes no atoms."]
      ],
      exam: [
        (r, num) => { const [f, m] = r.pick([["H₂O", 18], ["CO₂", 44], ["NH₃", 17], ["CH₄", 16], ["NaOH", 40], ["CaCO₃", 100]]), n = r.int(2, 9); return num(`How many moles are ${m * n} g of ${f} (molar mass ${m} g/mol)?`, n, [m * n, m / n, n * 10], `${m * n} / ${m} = ${n}.`, { unit: "mol" }); },
        (r, num) => { const n = r.int(1, 12), l = r.pick([0.5, 2, 4, 5]); return num(`${n} mol of sugar are dissolved in ${l} L of solution. What is the molarity?`, n / l, [n * l, l / n, n + l], `${n} / ${l} = ${round(n / l)}.`, { unit: "M" }); },
        ["`N₂ + 3 H₂ → 2 NH₃`: how many moles of NH₃ come from 6 mol of H₂ with enough N₂?", "4", ["6", "2", "9"], "3 give 2, so 6 give 4."]
      ],
      build: ["Kitchen stoichiometry", "Predict how much gas baking soda makes, then test it.", ["Baking soda is NaHCO₃, 84 g/mol, and one mole gives one mole of CO₂. About 24 L of gas per mole at room temperature", "Calculate how many grams you need for 1 L of gas", "Do it with plenty of vinegar and a balloon over the bottle", "Estimate the volume of the balloon and calculate your percent yield", "List where gas was lost. " + kitchen]]
    },
    {
      id: "chem-gases", title: "Gases, liquids and solutions", goal: "Predict how a gas reacts to pressure and temperature.", words: "gas laws, boyle, charles, ideal gas law, kelvin, pressure, phase change, solubility, vapor pressure",
      explain: [
        "In a **solid**, particles vibrate in place. In a **liquid**, they slide past each other. In a **gas**, they fly around and bump into the walls. Those bumps are the **pressure**. Temperature measures how fast they move on average.",
        "Gas calculations need **kelvin**: `K = °C + 273`. At 0 K, the particles have the least possible motion.",
        "| Law | Constant | Formula |\n|---|---|---|\n| Boyle | temperature | `P₁V₁ = P₂V₂` |\n| Charles | pressure | `V₁/T₁ = V₂/T₂` |\n| Gay-Lussac | volume | `P₁/T₁ = P₂/T₂` |\n| Ideal gas law | none | `PV = nRT` |",
        "With P in atmospheres and V in liters, `R = 0.0821`. At 0 °C and 1 atm, one mole of any gas fills **22.4 L**.",
        "When something melts or boils, its temperature **stays the same** until it's done. The energy goes into separating the particles.",
        "Solids usually dissolve better in hot water, gases worse. That's why a warm soda goes flat."
      ],
      why: "A spray can in a hot car, a bag of chips on an airplane, the bends of a diver: all of it is in this one table.",
      example: ["**A balloon has 3.0 L at 27 °C. You put it in a freezer at −18 °C. What is its volume?**", "Kelvin: `300 K` and `255 K`", "Charles: `V₂ = 3.0 · 255 / 300 = 2.55 L`", "With Celsius you'd get a negative volume. That can't be right."],
      notes: ["Ask first: does it get larger or smaller? Then check that your result agrees."],
      practice: [["You press a gas to half its volume. What happens to the pressure?", "It doubles."], ["What is 25 °C in kelvin?", "298 K"], ["Why does a pot with a lid boil over more easily?", "The steam can't escape, so pressure and foam rise."]],
      numbers: { task: "Watch the units. Use `K = °C + 273` and `R = 0.0821`.", fields: [["6 L at 2 atm are pressed to 3 L. New pressure", "atm", 4, "P₁V₁ = P₂V₂"], ["A tire has 2.0 atm at 300 K. Pressure at 330 K", "atm", 2.2, "2.0 · 330 / 300"], ["4 L at 200 K are heated to 500 K at the same pressure. New volume", "L", 10, "4 · 500 / 200"], ["Volume of 2 mol of gas at 0 °C and 1 atm", "L", 44.8, "2 · 22.4", 0.1], ["Moles in 24.63 L at 1 atm and 300 K", "mol", 1, "n = PV / RT", 0.02]], hints: ["In the last one: 0.0821 · 300 = 24.63."], solution: "`12/3 = 4`. `2.2`. `10`. `44.8`. `24.63 / 24.63 = 1`." },
      quiz: [
        ["Why do you have to use kelvin in the gas laws?", "The scale starts at zero motion || Only then does twice the number mean twice the energy.", "It gives larger numbers || That isn't the point.", "Celsius is only for liquids || It works everywhere, but not in these ratios."],
        ["Water boils in an open pot. You turn up the stove. What happens?", "It boils faster, but doesn't get hotter || The energy goes into making steam.", "The water gets hotter than 100 °C || Not in an open pot at sea level.", "It stops boiling || More heat makes more steam."],
        ["Why does warm soda go flat quickly?", "Gases dissolve worse in warm liquids || The carbon dioxide leaves.", "The sugar evaporates || Sugar stays.", "The water gets thicker || It doesn't."]
      ],
      exam: [
        (r, num) => { const p = r.int(1, 4), v = r.int(2, 9) * 2; return num(`A gas has ${v} L at ${p} atm. It's pressed to ${v / 2} L at the same temperature. What is the new pressure?`, 2 * p, [p / 2, p, 4 * p], "Half the volume, double the pressure.", { unit: "atm" }); },
        (r, num) => { const v = r.int(2, 9), f = r.pick([1.5, 2, 3]); return num(`A gas has ${v} L at 200 K. What is its volume at ${200 * f} K and the same pressure?`, v * f, [v / f, v, v + f + 100], `${v} · ${200 * f} / 200 = ${round(v * f)}.`, { unit: "L" }); },
        ["What does temperature measure?", "How fast the particles move on average", ["How many particles there are", "How large the particles are", "How heavy the gas is"], "More precisely, their average energy of motion."]
      ],
      build: ["A balloon in the cold", "Test the law of Charles.", ["Blow up a balloon at room temperature and measure around it", "Calculate the size you expect in the fridge and in the freezer, in kelvin", "Leave it for an hour each and measure quickly", "Compare in percent", "Explain what makes your result differ"]]
    },
    {
      id: "chem-energy", title: "Energy, speed and equilibrium", goal: "Explain why reactions give off heat, how fast they go and where they stop.", words: "exothermic, endothermic, enthalpy, activation energy, catalyst, reaction rate, equilibrium, le chatelier, specific heat",
      explain: [
        "Breaking bonds costs energy, making bonds releases it. The difference decides whether a reaction gives off heat or takes it in.",
        "- **Exothermic:** more is released than used. It gets warm. `ΔH` is negative.\n- **Endothermic:** more is used than released. It gets cold, or you have to heat it. `ΔH` is positive.",
        "Heating things: `q = m · c · ΔT`. Water has `c = 4.18 J/(g·°C)`, which is very high. That's why lakes keep the weather mild.",
        "Even a reaction that releases energy needs a push at the start, the **activation energy**. A match gives it to a candle.",
        "**What makes a reaction faster?** Higher temperature, higher concentration, smaller pieces, or a **catalyst**, which offers an easier way and isn't used up. Particles have to hit each other hard enough and in the right position.",
        "Many reactions run in both directions. At **equilibrium**, both are equally fast, so nothing seems to change. **Le Chatelier's principle:** if you disturb it, it shifts so that it works against the change. Add more of a substance on the left, and more product forms on the right."
      ],
      why: "A fridge slows down the reactions that spoil food. A car's catalytic converter cleans exhaust. Fertilizer for billions of people comes from one clever equilibrium.",
      example: ["**How much energy do you need to heat 250 g of water for tea from 20 °C to 100 °C?**", "`q = 250 · 4.18 · 80 = 83,600 J`, about 84 kJ", "A kettle with 2,000 watts gives 2,000 J per second: `83,600 / 2000 ≈ 42 s`. In reality a bit longer, because some heat is lost."],
      notes: ["A catalyst doesn't change how much you get, only how fast."],
      practice: [["An ice pack gets cold when you squeeze it. Exothermic or endothermic?", "Endothermic. It takes heat from its surroundings."], ["Why does sawdust burn faster than a log?", "Much more surface touches the oxygen."], ["At equilibrium, has the reaction stopped?", "No. Both directions run equally fast."]],
      numbers: { task: "Use `c = 4.18 J/(g·°C)` for water.", fields: [["Heat for 100 g of water, 25 °C to 45 °C", "J", 8360, "100 · 4.18 · 20", 1], ["Warming of 200 g of water by 8,360 J", "°C", 10, "q / (m · c)", 0.05], ["Bonds broken cost 700 kJ, new ones release 950 kJ. ΔH", "kJ", -250, "700 − 950"], ["The speed doubles every 10 °C. How many times faster is it 30 °C hotter?", "times", 8, "2 · 2 · 2"]], hints: ["A negative ΔH means that heat is released."], solution: "`8,360 J`. `8360 / 836 = 10`. `−250`. `2³ = 8`." },
      quiz: [
        ["What does a catalyst do?", "It lowers the activation energy || The reaction finds an easier way.", "It adds energy || It only opens another path.", "It gets used up || It's there again at the end."],
        ["ΔH is negative. What do you feel?", "It gets warm || Energy leaves to the surroundings.", "It gets cold || That's a positive ΔH.", "Nothing || Energy has to go somewhere."],
        ["You remove product from an equilibrium. What happens?", "More product forms || The system works against the change.", "Everything turns back || It shifts toward what is missing.", "Nothing || The balance is disturbed."]
      ],
      exam: [
        (r, num) => { const m = r.int(1, 9) * 100, t = r.int(2, 9) * 5; return num(`How much heat do ${m} g of water need to get ${t} °C warmer (c = 4.18 J/(g·°C))?`, m * 4.18 * t, [m * t, m * 4.18, 4.18 * t], `${m} · 4.18 · ${t} = ${(m * 4.18 * t).toLocaleString("en-US")}.`, { unit: "J", places: 0 }); },
        ["Which change does NOT make a reaction faster?", "Larger pieces", ["More heat", "A catalyst", "A higher concentration"], "Larger pieces have less surface."],
        ["What is true at equilibrium?", "Both directions are equally fast", ["All reactants are used up", "The reaction has stopped", "There is equally much of everything"], "The amounts stay constant, but don't have to be equal."]
      ],
      build: ["The tablet race", "Find out what makes a reaction faster.", ["Use effervescent tablets (fizzy vitamin tablets) and a stopwatch", "Test three temperatures of water, from cold to warm", "Test a whole, a broken and a crushed tablet", "Repeat everything three times and take the average", "Draw two graphs and explain them with collisions. " + kitchen]]
    },
    {
      id: "chem-acids", title: "Acids, bases and chemistry in your life", goal: "Calculate with pH and use chemistry safely.", words: "acid, base, ph, neutralization, buffer, indicator, titration, organic chemistry, nuclear, half-life",
      explain: [
        "An **acid** gives away H⁺, a **base** takes it. Lemon juice, vinegar and stomach acid are acids. Soap, baking soda and drain cleaner are bases.",
        "The **pH** scale: `pH = −log[H⁺]`. 7 is neutral, below is acidic, above is basic. **Each step is a factor of 10.** pH 3 has 100 times more H⁺ than pH 5.",
        "**Neutralization:** acid + base → salt + water, for example `HCl + NaOH → NaCl + H₂O`. In a **titration**, you add a base of known strength until an **indicator** changes its color. Then you can calculate the acid: `M₁V₁ = M₂V₂` if they react one to one.",
        "A **strong** acid splits completely, a **weak** one only partly. That's not the same as concentrated and diluted. A **buffer** keeps the pH steady. Your blood stays at about 7.4 that way.",
        "Two more fields. **Organic chemistry** is about carbon: with its four bonds it forms chains and rings, from fuel to medicine to plastic. **Nuclear chemistry** is about the nucleus: unstable atoms decay with a fixed **half-life**. After each half-life, half is left."
      ],
      why: "Shampoo, pools, garden soil, batteries and your stomach: pH is everywhere. Knowing what not to mix keeps you and your family safe.",
      example: ["**25 mL of acid need 50 mL of a 0.10 M base to be neutralized (one to one). How strong is the acid?**", "`M₁ · 25 = 0.10 · 50`", "`M₁ = 5 / 25 = 0.20 M`"],
      notes: ["If something burns in your eyes or on your skin: rinse with lots of water right away, and get help.", "Low pH means acidic. The scale runs backward."],
      safety: kitchen,
      practice: [["Which is more acidic, pH 2 or pH 4, and how many times?", "pH 2, by a factor of 100."], ["What do you get from vinegar and baking soda?", "Carbon dioxide, water and a salt."], ["A substance has a half-life of 5 years. How much is left after 15 years?", "`1/2 · 1/2 · 1/2 = 1/8`"]],
      numbers: { task: "Calculate step by step.", fields: [["pH if [H⁺] = 0.001 M", "", 3, "0.001 = 10⁻³"], ["How many times more H⁺ has pH 4 than pH 7?", "times", 1000, "Three steps"], ["20 mL of acid need 30 mL of 0.20 M base (one to one). Molarity of the acid", "M", 0.3, "0.20 · 30 / 20"], ["80 g of a substance with a half-life of 6 hours. Left after 18 hours", "g", 10, "Three half-lives"]], hints: ["80, 40, 20, ..."], solution: "3. `10³ = 1000`. `6 / 20 = 0.3`. `80 / 8 = 10`." },
      quiz: [
        ["Why should you never mix bleach with other cleaners?", "Poisonous gases can form || Chlorine or chloramine gas can injure or kill.", "They'd clean less || That would be the smaller problem.", "They'd stain || The danger is in the air."],
        ["Lemon juice has pH 2, tomato juice about pH 4. How do they compare?", "Lemon juice has 100 times more H⁺ || Two steps are 10 · 10.", "It's twice as acidic || The scale isn't linear.", "Tomato juice is more acidic || Lower means more acidic."],
        ["What does a buffer do?", "It keeps the pH nearly constant || It catches added acid or base.", "It makes every solution neutral || It holds its own pH, not always 7.", "It speeds up reactions || That's a catalyst."]
      ],
      exam: [
        (r, num) => { const a = r.int(1, 4), d = r.int(1, 3); return num(`How many times more H⁺ does a solution with pH ${a} have than one with pH ${a + d}?`, 10 ** d, [d, 10 * d + 5, 2 ** d], `${d} step${d > 1 ? "s" : ""} of 10: ${(10 ** d).toLocaleString("en-US")}.`, { unit: "times" }); },
        (r, num) => { const k = r.int(2, 5), t = r.int(2, 9), m = r.int(1, 5) * 32; return num(`A substance has a half-life of ${t} days. How much of ${m} g is left after ${t * k} days?`, m / 2 ** k, [m / k, m / 2, 0], `${k} half-lives: ${m} divided by ${2 ** k}.`, { unit: "g" }); },
        ["What are the products of a neutralization?", "A salt and water", ["Two acids", "Only a gas", "A metal and oxygen"], "H⁺ and OH⁻ make water."]
      ],
      build: ["The red cabbage lab", "This is the class project. Make your own pH indicator and test your kitchen.", ["Let an adult help you pour hot water over chopped red cabbage. Let it cool and keep the purple juice", "Make a color scale with lemon juice, vinegar, water, baking soda and soapy water", "Predict the pH of eight foods or drinks, then test them", "Titrate: count the drops of vinegar that turn a spoon of baking soda water back to purple", "Write the neutralization as a balanced equation", "Calculate how much baking soda would neutralize 100 mL of vinegar with 5% acetic acid (60 g/mol)", "Write a report with your table, photos, one calculation and a section about safety. " + kitchen]]
    }
  ]);
})();
