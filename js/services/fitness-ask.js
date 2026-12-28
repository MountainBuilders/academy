// fitness-ask.js = the assistant of the Health and Fitness part.
// It reads the question, finds out what it's about, and answers with the person's own plan and the food tables.
// Every number comes from js/services/food.js or js/services/fitness.js. Nothing is made up.
//
// When the site runs with the AI server (see ai-service.js), an adult can also ask the real AI. It gets the same facts to work with.
// Danger signs, eating disorders and people under 18 always get the answers written here.
window.MB = window.MB || {};

(() => {
  const F = MB.fitness, K = MB.food, N = MB.nutrition, D = MB.fitnessData;
  const lower = (id) => K.foods[id].name.replace(/^./, (letter) => letter.toLowerCase());
  const bullets = (lines) => lines.map((line) => `- ${line}`).join("\n");
  const all = [...N.big, ...N.small];
  const nutrientWords = { protein: /protein/, carbs: /carb/, fat: /\bfats?\b|omega/, fiber: /fib(er|re)/, calcium: /calcium/, iron: /\biron\b/, magnesium: /magnesium/, potassium: /potassium/, zinc: /zinc/, vitA: /vitamin a\b/, vitB6: /b ?-?6\b/, vitB12: /b ?-?12\b/, vitC: /vitamin c\b/, vitD: /vitamin d\b/, vitE: /vitamin e\b/, vitK: /vitamin k\b/, folate: /folate|folic/, sodium: /sodium|\bsalt\b/, iodine: /iodine/ };
  const show = (value) => (value >= 20 ? Math.round(value) : Math.round(value * 10) / 10).toLocaleString("en-US");
  const unitOf = (id) => K.daily[id]?.unit || "g";

  // ---------- the answers ----------
  const danger = () => ({ care: true, text: "**Stop exercising and get help now.** Chest pain, fainting, or bad breathlessness can be an emergency. In the United States, call 911. Elsewhere, call your local emergency number." });

  const difference = () => ({ text: `They do different jobs, and you need all three:\n\n${bullets(N.big.slice(0, 3).map((one) => `**${one.name}:** ${one.does}`))}\n\nMost foods are a mix. Beans have protein and carbohydrates, and nuts have fat and protein.`, link: ["#/fitness/learn", "Read more"] });

  const rich = (state, nutrient, cheap) => {
    const info = all.find((one) => one.id === nutrient), numbers = F.mayHaveNumbers(state.answers);
    if (nutrient === "iodine") return { text: `${info.does} ${info.why}` };
    if (nutrient === "sodium") return { text: `${info.does} ${info.why}` };
    const list = nutrient === "protein" && cheap
      ? K.ids.filter((id) => K.eats(state.answers, id) && K.foods[id].kinds.includes("protein") && K.proteinCost(id, state)).sort((x, y) => K.proteinCost(x, state) - K.proteinCost(y, state)).slice(0, 7).map((id) => ({ id }))
      : K.richIn(state, nutrient, { cheap }).filter((one) => !["other"].includes(K.foods[one.id].kinds[0])).slice(0, 7);
    const line = ({ id }) => {
      const [grams, words] = K.foods[id].serving, much = (K.foods[id].per100[K.at[nutrient]] || 0) * grams / 100;
      return `**${K.foods[id].name}**${numbers ? `: ${show(much)} ${unitOf(nutrient)} in ${words}` : ""}, about ${K.money(K.servingCost(id, state))} a serving`;
    };
    return { text: `**${info.name}:** ${info.does}\n\n${cheap ? "These give you the most for your money, and they fit your answers" : "Good sources that fit your answers"}:\n\n${bullets(list.map(line))}\n\nPrices are averages, not from your store. Mix several of them, because each one brings other vitamins and minerals too.`, link: ["#/fitness/foods", "Open the food list"] };
  };

  const instead = (state, id) => {
    const grams = K.foods[id].serving[0], options = K.swapOptions(state, id, grams), numbers = F.mayHaveNumbers(state.answers);
    if (!options.length) return { text: `Our list has no good stand-in for ${lower(id)} that fits your answers.` };
    const protein = (one, much) => K.valuesOf([[one, much]]).protein;
    const price = K.costOf([[id, grams]], state);
    return { text: `Instead of **${lower(id)}** (about ${K.money(price)} for ${K.amount(id, grams)}) you can take:\n\n${bullets(options.slice(0, 6).map((one) => `**${K.foods[one.id].name}**, ${K.amount(one.id, one.grams)}: about ${K.money(price - one.saves)}${numbers ? `, ${show(protein(one.id, one.grams))} g of protein` : ""}`))}\n\n${numbers ? `The usual portion of ${lower(id)} has ${show(protein(id, grams))} g of protein. ` : ""}In your meal plan, "Swap a food" does this for you and works out the meal and the shopping list again.`, link: ["#/fitness/food", "Open my meals"] };
  };

  const inside = (state, meal, found) => {
    const numbers = F.mayHaveNumbers(state.answers), parts = meal ? meal.parts : found.map((id) => [id, K.foods[id].serving[0]]);
    const values = K.valuesOf(parts), title = meal ? meal.name : found.map((id) => `${K.foods[id].name} (${K.amount(id, K.foods[id].serving[0])})`).join(" and ");
    const best = N.small.filter((one) => K.daily[one.id] && one.id !== "sodium").map((one) => [one, values[one.id] / K.needOf(one.id, state.answers)]).filter(([, share]) => share >= 0.15).sort((x, y) => y[1] - x[1]).slice(0, 5);
    const lines = numbers ? [`About ${show(values.kcal)} calories`, `Protein ${show(values.protein)} g, carbohydrates ${show(values.carbs)} g, fat ${show(values.fat)} g, fiber ${show(values.fiber)} g`] : [];
    if (best.length) lines.push(`A good source of ${best.map(([one, share]) => `${one.name.toLowerCase().replace("vitamin a", "vitamin A").replace(/vitamin ([a-z])/, (_, l) => `vitamin ${l.toUpperCase()}`)}${numbers ? ` (${Math.round(share * 100)}% of a day)` : ""}`).join(", ")}`);
    return { text: `**${title}**\n\n${bullets(lines.length ? lines : ["Mostly energy, with few vitamins and minerals"])}\n\nCalculated from USDA values for raw or packaged food. Cooking and brands change it a little.` };
  };

  const plate = (state, found) => {
    const kinds = new Set(found.flatMap((id) => K.foods[id].kinds)), a = state.answers;
    const missing = [["protein", "a protein food"], ["carb", "a whole grain or potatoes"], ["veg", "vegetables or fruit"], ["fat", "a little healthy fat"]].filter(([kind]) => !(kinds.has(kind) || (kind === "veg" && kinds.has("fruit"))));
    if (!missing.length) return { text: `${found.map((id) => K.foods[id].name).join(", ")}: that already has protein, carbohydrates, something from plants and some fat. Well built. Next time, change one of the foods to get other vitamins.` };
    const pick = (kind) => K.ranking(state, kind).filter((one) => !found.includes(one.id)).slice(0, 3).map((one) => lower(one.id)).join(", ");
    return { text: `${found.length ? `With **${found.map(lower).join(", ")}** you have a start. Add:` : "A balanced meal has four parts:"}\n\n${bullets(missing.map(([kind, words]) => `**${words}**, for example ${pick(kind)}`))}\n\nOn the plate that's about half vegetables and fruit, a quarter protein, a quarter grains or potatoes.${a.people > 1 ? " Put everything in the middle of the table, and everybody takes what they like." : ""}` };
  };

  const cook = (state, found) => {
    const list = K.cookWith(state, found).filter((one) => one.hits > 0).slice(0, 5);
    if (!list.length) return { text: `Nothing in our recipes uses ${found.map(lower).join(", ")} and fits your answers. Try another food you have.` };
    return { text: `With ${found.map(lower).join(", ")} you could make:\n\n${bullets(list.map(({ meal, missing }) => `**${meal.name}** (${meal.minutes} min). ${missing.length ? `You also need ${missing.map(lower).join(", ")}.` : "You have everything, apart from oil, onion or spices."}`))}`, meals: list.map(({ meal }) => meal.id) };
  };

  const budget = (state) => {
    const a = state.answers, look = state.menu && K.lookAt(state, state.menu), limit = look && K.budgetFor(a, look.days), cost = look && K.costFor(look);
    const dear = look ? [...look.list].filter((item) => !item.home && !item.off).sort((x, y) => y.price - x.price).slice(0, 3) : [];
    const lines = [];
    if (look && limit) lines.push(cost <= limit ? `Your plan fits: about ${K.money(cost)} of ${K.money(limit)}.` : `Your plan is about ${K.money(cost - limit)} over. The most expensive things on the list are ${dear.map((item) => `${lower(item.id)} (${K.money(item.price)})`).join(", ")}.`);
    for (const item of dear) { const [best] = K.swapOptions(state, item.id, K.foods[item.id].serving[0]); if (best?.saves > 0.15 && lines.length < 4) lines.push(`${K.foods[best.id].name} instead of ${lower(item.id)} saves about ${K.money(best.saves)} a serving.`); }
    lines.push("Tick what you already have at home in the shopping list. Oil, oats and rice last for weeks.", "Beans, lentils, eggs, oats, cabbage, carrots and frozen vegetables give you the most for little money.", "Store brands are usually cheaper than the averages we use.");
    if (a.money && a.money < K.thrifty(a) * 0.75) lines.push(`A careful week costs about $${K.thrifty(a)} for your household, says USDA. Your budget is much lower, so please don't solve that by eating less. In the US, SNAP, WIC, school meals and food banks can help. Call 211 to find them.`);
    return { text: bullets(lines), link: ["#/fitness/shopping", "Open my shopping list"] };
  };

  const howMuch = (state, what) => {
    const a = state.answers, need = K.needs(a);
    if (a.age < 18) return { text: "You're still growing, so we don't give you numbers. Eat regular meals until you're full, with some protein, grains, vegetables or fruit in each, and a snack around training. For your own needs, ask a doctor or dietitian together with a parent." };
    if (!F.mayHaveNumbers(a)) return { text: "With what you told us about your health, a doctor or dietitian should set your amounts. Regular meals with some protein, whole grains and vegetables are a good base." };
    if (what === "water") return { text: `Let thirst guide you, and drink with every meal. As a rough idea, healthy adults get enough with about 9 cups (women) to 13 cups (men) of all drinks a day, and more when it's hot or they sweat. Never drink liters in a short time.`, link: ["#/fitness/learn", "Water and training"] };
    if (!need) return { text: "For your own estimate I need your height and weight. You can add them under \"My answers\". You don't need numbers to eat well: a plate with half vegetables and fruit, a quarter protein and a quarter grains does the job.", link: ["#/fitness/answers", "My answers"] };
    if (need === "ask") return { text: "The usual formula isn't reliable for you. Please ask a doctor or registered dietitian. Until then, eat regular meals and don't skip any." };
    const lines = { protein: `About ${need.protein[0]} to ${need.protein[1]} grams of protein a day when you train. Over ${a.meals} meals that's around ${Math.round(need.protein[0] / a.meals)} to ${Math.round(need.protein[1] / a.meals)} grams each.`, carbs: `About ${need.carbs[0]} to ${need.carbs[1]} grams of carbohydrates a day.`, fat: `About ${need.fat[0]} to ${need.fat[1]} grams of fat a day, mostly from oils, nuts, seeds and fish.`, fiber: `About ${need.fiber} grams of fiber a day.` };
    return { text: `${lines[what] || `To keep going the way you are now, you need about ${show(need.energy[0])} to ${show(need.energy[1])} calories a day.`}\n\nThat's an estimate from a formula with your age, height, weight and activity. Real needs can be a few hundred calories higher or lower, so hunger and energy count more.`, link: ["#/fitness/learn", "See how it's calculated"] };
  };

  const areas = [[/\bcore\b|\babs?\b|plank|stomach muscle|stability/, ["core"], "Core"], [/upper body|chest|\barms?\b|push.?up/, ["push", "pull"], "Upper body"], [/\bback\b|pull.?up|posture/, ["pull", "hinge"], "Back"], [/\blegs?\b|lower body|glute|thigh|squat|calves/, ["squat", "hinge", "single"], "Legs and hips"], [/balance|steady|fall/, ["balance"], "Balance"], [/flexib|stretch|mobil|stiff/, ["mobility"], "Mobility"], [/agil|coordinat|footwork|speed|faster/, ["agility"], "Coordination and agility"]];
  const moves = (state, groups, title) => {
    const a = state.answers, step = a.experience === "new" || F.gentle(a) ? 1 : a.experience === "some" ? 2 : 3;
    const list = F.library().filter((one) => groups.includes(one.group) && one.level <= step && F.allowed(a, one)).sort((x, y) => y.level - x.level).slice(0, 5);
    return { text: `**${title}:** these fit your level, your equipment and what you want to spare:\n\n${bullets(list.map((one) => `**${one.name}:** ${one.how}`))}\n\nTwo or three times a week is plenty, with a day of rest between. Stop when something hurts.`, link: ["#/fitness/exercises", "Open the exercise library"] };
  };
  const endurance = (state) => ({ text: `Go often, and go easy. Most of your minutes should be so easy that you can still talk.\n\n${bullets([`Begin with ${state.answers.experience === "new" ? "10" : "20"} minutes, 2 or 3 times a week, and add a few minutes every week.`, `Choose something you like: ${D.cardio.filter((one) => F.allowed(state.answers, one)).slice(0, 5).map((one) => one.name.toLowerCase()).join(", ")}.`, "After a few good weeks, put in short faster parts: 1 minute faster, 2 minutes easy.", "Keep one or two strength days. Stronger legs make running and climbing easier."])}`, link: ["#/fitness", "My week"] });
  const sleep = (state) => ({ text: `Very. While you sleep, your body repairs muscle and your brain stores the movements you practiced. At your age, ${F.sleepNeed(state.answers.age).join(" to ")} hours a night are recommended.\n\n${bullets(["Go to bed and get up at about the same time, on weekends too.", "Keep the room dark and cool, and put your phone away half an hour before.", "No coffee or energy drinks in the afternoon.", "After a short night, do an easy session or rest."])}\n\nThat's why your plan only gets harder when you sleep enough.` });
  const rest = () => ({ text: "Muscles don't get stronger while you train. They do it on the days after, when you eat and sleep. Leave at least a day between two strength sessions for the same muscles.\n\nBeing sore for one to three days is normal after something new, and easy walking helps. Sharp pain, swelling, or dark brown urine after hard training isn't normal: stop and see a doctor." });
  const next = (state) => {
    const plan = F.makePlan(state), day = (new Date().getDay() + 6) % 7, session = plan.sessions?.find((one) => one.day >= day) || plan.sessions?.[0];
    return session ? { text: `Your next session is **${session.dayName}: ${session.title}**, about ${session.minutes} minutes.${session.exercises ? `\n\n${bullets(session.exercises.map((item) => `${item.one.name}, ${item.sets} × ${item.text}`))}` : ""}`, link: ["#/fitness", "Open my week"] } : { text: "Play, run, climb and dance for an hour today, with somebody you like." };
  };
  const compare = (state, [one, two]) => {
    const numbers = F.mayHaveNumbers(state.answers), line = (id) => { const v = K.valuesOf([[id, K.foods[id].serving[0]]]); return `**${K.foods[id].name}**, ${K.amount(id, K.foods[id].serving[0])}: ${numbers ? `${show(v.kcal)} calories, ${show(v.protein)} g protein, ${show(v.fiber)} g fiber, ` : ""}about ${K.money(K.servingCost(id, state))}`; };
    return { text: `${bullets([line(one), line(two)])}\n\nMeasured by nutrients per calorie, ${K.density(one) > K.density(two) ? lower(one) : lower(two)} is ahead. Both can be part of a good week.`, link: [`#/fitness/foods`, "Compare more foods"] };
  };

  const examples = ["What affordable foods are rich in protein?", "What can I use instead of chicken?", "What can I cook with eggs, rice and carrots?", "How can I stay within my grocery budget?", "What exercises help my core?", "What's the difference between protein, carbs and fat?", "How important is sleep?", "How do I build endurance?"];
  const lost = () => ({ unsure: true, text: `I'm not sure what you mean. I can answer questions like these:\n\n${bullets(examples)}` });

  // ---------- finding out what the question is about ----------
  const answer = (state, question) => {
    const said = ` ${question.toLowerCase().replace(/[’`]/g, "'")} `, a = state.answers;
    if (/chest pain|(can't|cannot|can not|hard to|trouble) breath|faint(ed|ing)?\b|passed out|heart attack|unconscious/.test(said)) return danger();
    if (/suicid|kill myself|hurt myself|self.?harm|want to die/.test(said)) return { care: true, text: "**Please talk to somebody right now.** In the United States you can call or text 988 at any time, for free. If you're in danger, call 911. Tell somebody you trust how you feel. You don't have to handle this alone." };
    const aboutFood = /protein|carb|fiber|fibre|healthy fat|(how much|what is|what's|sources? of|foods? (with|high|rich)).{0,20}\bfat|difference|unsaturated|omega/.test(said);
    const wish = F.readWish(question).honest.filter((rule) => !(aboutFood && ["unkind", "spot", "weight"].includes(rule.id)) && !(["skill", "rush", "taller"].includes(rule.id)));
    if (wish.length) return { care: wish.some((rule) => rule.care), helpline: wish.some((rule) => rule.id === "hurt"), text: wish.slice(0, 2).map((rule) => `**${rule.title}.** ${rule.text}\n\n**Instead:** ${rule.instead}`).join("\n\n") };
    if (/diagnos|disease|diabet|cancer|blood pressure|medicine|medication|pregnan|thyroid|deficien/.test(said)) return { text: "That's a question for a doctor, pharmacist or registered dietitian. They know your history and can test what a web page can only guess. I can help with recipes, prices, exercises and what's in food." };

    const found = K.findFoods(question), nutrient = Object.keys(nutrientWords).find((id) => nutrientWords[id].test(said));
    const meal = MB.foodContent.meals.find((one) => said.includes(one.name.toLowerCase()));
    if (/difference|\bvs\b|versus|compare|better than|or .{2,30}\?/.test(said) && /protein|carb/.test(said) && !found.length) return difference();
    if (found.length >= 2 && /difference|\bvs\b|versus|compare|healthier|better|cheaper/.test(said)) return compare(state, found);
    if (/cook|make (with|from)|recipe|i have|i've got|leftover|in my (fridge|kitchen|pantry)|my groceries/.test(said)) return found.length ? cook(state, found) : state.home.length ? cook(state, state.home) : { text: "Tell me what you have, for example: \"What can I cook with eggs, rice and carrots?\"" };
    if (/instead|alternative|substitut|replace|swap|too expensive|can't eat|don't like/.test(said) && found.length) return instead(state, found[0]);
    if (/more balanced|balance (this|my|a) (meal|plate|breakfast|lunch|dinner)|balanced (meal|plate|breakfast|lunch|dinner)|make .{0,40}(balanced|healthier)/.test(said)) return plate(state, meal ? meal.parts.map(([id]) => id) : found);
    if (/budget|save money|spend less|cheaper groceries|afford (food|groceries)|grocery bill/.test(said)) return budget(state);
    if (/how (much|many)|do i need|should i (eat|drink)/.test(said) && !found.length) { if (/water|drink|hydrat/.test(said)) return howMuch(state, "water"); if (nutrient && ["protein", "carbs", "fat", "fiber"].includes(nutrient)) return howMuch(state, nutrient); if (/calorie|energy|\beat\b|food/.test(said)) return howMuch(state, "energy"); }
    if (/sleep/.test(said)) return sleep(state);
    if (nutrient && !(found.length && /in (a|an|the|my|this)?/.test(said) && /how much|nutrient|contain/.test(said))) return rich(state, nutrient, /afford|cheap|budget|inexpensive|low.?cost|money/.test(said));
    if (meal || (found.length && /nutrient|contain|what's in|what is in|vitamin|healthy|calorie|how much|good for|nutrition/.test(said))) return inside(state, meal, found.slice(0, 5));
    if (/cardio|endurance|stamina|out of breath|heart and lung|run(ning)? (longer|further|farther)/.test(said)) return endurance(state);
    if (/\brest\b|recover|\bsore/.test(said)) return rest();
    if (/today|next (session|workout|training)|my (workout|plan|training)/.test(said)) return next(state);
    if (/warm.?up/.test(said)) return { text: `Before strength training:\n\n${bullets(D.warmups.strength)}` };
    if (/hydrat|water|drink/.test(said)) return { text: bullets(N.water) };
    const area = areas.find(([find]) => find.test(said));
    if (area) return moves(state, area[1], area[2]);
    if (/variety|more vegetables|eat better|healthy eating|food choices/.test(said)) return plate(state, []);
    if (/harder|progress|stronger|plateau/.test(said)) return { text: `Your plan changes with your weekly check-in. It gets harder one small step at a time, and only when you kept to it, slept enough and nothing hurts. ${F.careful(a) ? "For you it waits for two good weeks." : ""}`, link: ["#/fitness/progress", "Weekly check-in"] };
    if (found.length) return found.length === 1 && /cheap|expens|cost|price/.test(said) ? { text: `**${K.foods[found[0]].name}** costs about ${K.money(K.packPrice(found[0], state))} for ${K.foods[found[0]].pack[1]}, or ${K.money(K.servingCost(found[0], state))} a serving.\n\n${K.priceNote(found[0], state)}. Your store can be cheaper or more expensive.` } : inside(state, null, found.slice(0, 5));
    return lost();
  };

  // ---------- for the real AI ----------
  // What it may use. Only for healthy adults, and only after they agreed (js/pages/fitness/ask.js asks them).
  const facts = (state, question) => {
    const a = state.answers, need = K.needs(a), plan = F.makePlan(state), look = state.menu && K.lookAt(state, state.menu), known = answer(state, question);
    return ["The question comes from the Health and Fitness part of the site. Answer as a friendly, careful coach in simple words, in at most 150 words. You are not their coding teacher here.",
      "RULES: Use only the numbers below and say when something isn't in them. Never make up prices, nutrition values or medical claims. No weight-loss plans, no restrictive diets, no fasting, no supplements to build muscle, no promises about looks, no comparing bodies. Don't diagnose. Pain, illness, medicine or pregnancy: send them to a doctor.",
      `PERSON: ${a.age} years old, ${a.experience} to training, ${a.minutes} minutes on ${a.days.length} days, equipment: ${a.gear.join(", ") || "none"}, spares: ${a.spare.join(", ") || "nothing"}. Goals: ${a.goals.join(", ")}. Eats: ${a.diet}, avoids: ${a.avoid.join(", ") || "nothing"}. Dislikes: ${a.dislike || "nothing"}.`,
      need && need !== "ask" ? `ESTIMATED NEEDS to keep the present weight: ${need.energy.join(" to ")} kcal, protein ${need.protein.join(" to ")} g, carbohydrates ${need.carbs.join(" to ")} g, fat ${need.fat.join(" to ")} g, fiber ${need.fiber} g a day.` : "ESTIMATED NEEDS: unknown.",
      `TRAINING WEEK: ${plan.sessions.map((one) => `${one.dayName}: ${one.title}`).join("; ")}.`,
      look ? `MEAL PLAN for ${look.days} days: ${[...new Set(look.items.map((item) => K.mealById[item.id].name))].join("; ")}. Cost about ${K.money(K.costFor(look))}, budget ${a.money ? K.money(K.budgetFor(a, look.days)) : "not set"}.` : "No meal plan yet.",
      `WHAT OUR CALCULATOR ANSWERS (correct numbers, use them): ${known.unsure ? "nothing for this question" : known.text}`].join("\n\n");
  };

  MB.fitnessAsk = { answer, facts, examples };
})();
