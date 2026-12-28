// food.js = the calculator behind food: what's in it, what it costs, how much an adult needs, meal plans and shopping lists.
// Only fixed formulas, no AI. The same question always gives the same answer, and tools/fitness-tests.html checks them.
//
// Where the numbers come from:
//   foods and prices   js/content/fitness/food-values.js (USDA and Bureau of Labor Statistics)
//   recipes            js/content/fitness/meals.js
//   daily needs        the tables below (Dietary Guidelines for Americans 2020-2025, Appendix 1, and the Dietary Reference Intakes)
window.MB = window.MB || {};

(() => {
  const V = MB.foodValues, C = MB.foodContent;
  const names = V.nutrients, at = Object.fromEntries(names.map((name, i) => [name, i]));
  const foods = V.foods, ids = Object.keys(foods);
  const sum = (list) => list.reduce((a, b) => a + b, 0);
  const clamp = (value, low, high) => Math.min(high, Math.max(low, value));

  // ==================== HOW MUCH A DAY? ====================
  // Six ages: 9-13, 14-18, 19-30, 31-50, 51-70, 71 and older. f = female, m = male.
  const daily = {
    calcium: { f: [1300, 1300, 1000, 1000, 1200, 1200], m: [1300, 1300, 1000, 1000, 1000, 1200], unit: "mg" }, iron: { f: [8, 15, 18, 18, 8, 8], m: [8, 11, 8, 8, 8, 8], unit: "mg" },
    magnesium: { f: [240, 360, 310, 320, 320, 320], m: [240, 410, 400, 420, 420, 420], unit: "mg" }, potassium: { f: [2300, 2300, 2600, 2600, 2600, 2600], m: [2500, 3000, 3400, 3400, 3400, 3400], unit: "mg" },
    zinc: { f: [8, 9, 8, 8, 8, 8], m: [8, 11, 11, 11, 11, 11], unit: "mg" }, sodium: { f: [1800, 2300, 2300, 2300, 2300, 2300], m: [1800, 2300, 2300, 2300, 2300, 2300], unit: "mg", most: true },
    vitA: { f: [600, 700, 700, 700, 700, 700], m: [600, 900, 900, 900, 900, 900], unit: "mcg" }, vitB6: { f: [1, 1.2, 1.3, 1.3, 1.5, 1.5], m: [1, 1.3, 1.3, 1.3, 1.7, 1.7], unit: "mg" },
    vitB12: { f: [1.8, 2.4, 2.4, 2.4, 2.4, 2.4], m: [1.8, 2.4, 2.4, 2.4, 2.4, 2.4], unit: "mcg" }, vitC: { f: [45, 65, 75, 75, 75, 75], m: [45, 75, 90, 90, 90, 90], unit: "mg" },
    vitD: { f: [15, 15, 15, 15, 15, 20], m: [15, 15, 15, 15, 15, 20], unit: "mcg" }, vitE: { f: [11, 15, 15, 15, 15, 15], m: [11, 15, 15, 15, 15, 15], unit: "mg" },
    vitK: { f: [60, 75, 90, 90, 90, 90], m: [60, 75, 120, 120, 120, 120], unit: "mcg" }, folate: { f: [300, 400, 400, 400, 400, 400], m: [300, 400, 400, 400, 400, 400], unit: "mcg" }
  };
  const iodine = [120, 150, 150, 150, 150, 150]; // USDA's table has no iodine, so the site only explains it
  const ageRow = (age) => (age < 14 ? 0 : age < 19 ? 1 : age < 31 ? 2 : age < 51 ? 3 : age < 71 ? 4 : 5);
  // Without an answer about sex, the higher value counts. For sodium, a limit, both are the same.
  const needOf = (nutrient, a) => { const row = daily[nutrient], i = ageRow(a.age); return a.sex ? row[a.sex][i] : Math.max(row.f[i], row.m[i]); };

  // Energy to KEEP the present weight: the Mifflin-St Jeor formula (basal metabolic rate) times an activity factor, as a wide range.
  // There is no number for losing weight on purpose, and nothing at all for people under 18.
  // Gives null when numbers don't fit this person, and "ask" when a professional is the better choice.
  const factors = { low: 1.4, middle: 1.6, high: 1.8 };
  const needs = (a) => {
    const { cm, kg, sex, age } = a;
    if (!MB.fitness.mayHaveNumbers(a) || !(cm >= 130 && cm <= 220) || !(kg >= 35 && kg <= 250)) return null;
    if (kg / (cm / 100) ** 2 < 18.5) return "ask";
    const base = 10 * kg + 6.25 * cm - 5 * age;
    const bases = sex === "f" ? [base - 161] : sex === "m" ? [base + 5] : [base - 161, base + 5];
    const low = Math.min(...bases), high = Math.max(...bases), factor = factors[a.activity];
    const by = (value, step) => Math.round(value / step) * step;
    const middle = (low + high) / 2 * factor;
    const forProtein = Math.min(kg, 30 * (cm / 100) ** 2); // above this weight, protein doesn't need to rise with it
    return {
      bmr: [by(low, 10), by(high, 10)], activity: by(middle - (low + high) / 2, 50), energy: [by(low * factor * 0.93, 50), by(high * factor * 1.07, 50)], middle,
      protein: [by(forProtein * 1.2, 5), by(forProtein * 1.6, 5)], proteinFloor: forProtein * 0.8,
      carbs: [by(middle * 0.45 / 4, 5), by(middle * 0.65 / 4, 5)], fat: [by(middle * 0.2 / 9, 5), by(middle * 0.35 / 9, 5)], fiber: by(middle * 0.014, 1)
    };
  };

  // About how much the portions should add up to. Only used inside, to make portions big enough. Never shown to anybody under 18.
  const portionTarget = (a) => {
    const need = needs(a);
    if (need && need !== "ask") return need.middle;
    const move = { low: 0, middle: 200, high: 450 }[a.activity];
    if (a.age < 18) return ({ f: 2100, m: 2700 }[a.sex] || 2500) + move;
    return ({ f: 1850, m: 2350 }[a.sex] || 2150) + move - (a.age > 60 ? 150 : 0);
  };

  // ==================== WHAT'S IN IT, WHAT DOES IT COST? ====================
  // Values of an amount of food: { kcal, protein, ... }. A nutrient USDA has no value for counts as 0 and is listed in "gaps".
  const valuesOf = (parts) => {
    const sums = new Array(names.length).fill(0), gaps = {}; // a plain list is much faster than an object, and the planner does this thousands of times
    for (const [id, grams] of parts) {
      const values = foods[id].per100;
      for (let i = 0; i < sums.length; i++) if (values[i] === null) (gaps[names[i]] ||= []).push(id); else sums[i] += values[i] * grams / 100;
    }
    const total = { gaps };
    names.forEach((name, i) => { total[name] = sums[i]; });
    return total;
  };
  // Price of 100 grams the way you buy it. The person's own price for a package comes first, then the region, then the US average.
  const per100 = (id, state) => {
    const own = state?.prices?.[id];
    return own > 0 ? own / foods[id].pack[0] * 100 : foods[id].price[state?.answers?.region] ?? foods[id].price.us;
  };
  const packPrice = (id, state) => per100(id, state) * foods[id].pack[0] / 100;
  const costOf = (parts, state) => sum(parts.map(([id, grams]) => grams / foods[id].share / 100 * per100(id, state)));
  const priceNote = (id, state) => {
    if (state?.prices?.[id] > 0) return "Your own price";
    const [kind, when] = foods[id].source;
    if (kind === "B") return `Average of US cities, ${monthName(when)} (Bureau of Labor Statistics)`;
    return `Estimate: USDA price from ${when}, brought to ${monthName(V.month)} with the price index for groceries`;
  };
  const monthName = (text) => new Date(`${text}-15T12:00`).toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const money = (value) => `$${value.toFixed(2)}`;

  // 118 g of banana = "1 banana (118 g)"
  const amount = (id, grams) => {
    const measure = C.measures[id];
    if (!measure) return `${(Math.round(grams / 28.35 * 2) / 2).toLocaleString("en-US")} oz (${Math.round(grams)} g)`;
    let [size, word] = measure, count = grams / size;
    if (word === "egg") { const eggs = Math.max(1, Math.round(count)); return MB.plural(eggs, "egg"); } // nobody cooks with a quarter of an egg
    if (word === "cup" && count < 0.2) { word = "tablespoon"; count *= 16; }
    if (word === "tablespoon" && count < 0.9) { word = "teaspoon"; count *= 3; }
    const quarters = Math.max(1, Math.round(count * 4)), whole = Math.floor(quarters / 4);
    return `${whole || ""}${["", "¼", "½", "¾"][quarters % 4]} ${word}${quarters > 4 ? (/(potato|tomato)$/.test(word) ? "es" : "s") : ""} (${Math.round(grams)} g)`;
  };

  // ==================== WHO MAY EAT WHAT? ====================
  const forDiet = { nopork: ["pork"], nobeef: ["beef"], pescatarian: ["meat"], vegetarian: ["meat", "fish", "shellfish"], vegan: ["meat", "fish", "shellfish", "dairy", "egg"] };
  const banned = (a, style) => new Set([...a.avoid, ...(forDiet[a.diet] || []), ...(style === "vegetarian" ? forDiet.vegetarian : [])]);
  const wordsIn = (text) => text.toLowerCase().split(/[,;\n]| and /).map((word) => word.trim().replace(/(?<=[^s])e?s$/, "")).filter((word) => word.length > 2);
  const sounds = (id, words) => words.some((word) => ` ${foods[id].name} ${foods[id].words} ${id}`.toLowerCase().includes(word));
  const eats = (a, id, style) => {
    const no = banned(a, style);
    return !foods[id].contains.some((thing) => no.has(thing)) && !(id === "honey" && a.diet === "vegan") && !sounds(id, wordsIn(a.dislike));
  };
  const likes = (a, id) => sounds(id, wordsIn(a.likes));

  // ==================== SWAPS ====================
  const partners = (id) => C.swapGroups.filter((group) => group.foods.includes(id));
  // How much of another food does the same job
  const matched = (from, grams, to, match) => {
    const [size] = foods[to].serving, i = at[match === "carbs" ? "carbs" : "protein"];
    const wanted = match === "weight" || !foods[to].per100[i] ? grams : grams * foods[from].per100[i] / foods[to].per100[i];
    return Math.round(clamp(wanted, size * 0.6, size * 2.2) / 5) * 5;
  };
  // Every food that can replace this one, cheapest first: [{ id, grams, saves }]
  const swapOptions = (state, id, grams) => {
    const found = new Map(), now = costOf([[id, grams]], state);
    for (const { match, foods: list } of partners(id)) for (const to of list) if (to !== id && !found.has(to) && eats(state.answers, to)) {
      const other = matched(id, grams, to, match);
      found.set(to, { id: to, grams: other, saves: now - costOf([[to, other]], state) });
    }
    return [...found.values()].sort((x, y) => y.saves - x.saves);
  };

  // ==================== MEALS ====================
  const mealById = Object.fromEntries(C.meals.map((meal) => [meal.id, meal]));
  // item = one meal of the plan: { id, swaps: { from: to } }. Gives its ingredients after the swaps, for one normal portion.
  const partsOf = (item) => {
    if (!item.swaps || !Object.keys(item.swaps).length) return mealById[item.id].parts;
    const all = new Map();
    for (const [id, grams] of mealById[item.id].parts) {
      const to = item.swaps?.[id], group = to && partners(id).find((one) => one.foods.includes(to));
      const [now, much] = group ? [to, matched(id, grams, to, group.match)] : [id, grams];
      all.set(now, (all.get(now) || 0) + much);
    }
    return [...all];
  };
  const scaled = (parts, factor) => parts.map(([id, grams]) => [id, grams * factor]);
  const canCook = (a, meal) => (!meal.tools.length || meal.tools.some((tool) => a.kitchen.includes(tool))) && (a.kitchen.includes("fridge") || !meal.parts.some(([id]) => C.needsFridge.includes(foods[id].storage)));
  const styles = { "": "Balanced", budget: "Lowest cost", vegetarian: "Vegetarian", quick: "Quick, 20 minutes at most", protein: "More protein" };

  const mealsFor = (a, kind, style = "") => {
    const fits = C.meals.filter((meal) => meal.kind === kind && canCook(a, meal) && meal.parts.every(([id]) => eats(a, id, style)));
    const quick = fits.filter((meal) => meal.minutes <= (style === "quick" ? 20 : a.cookTime));
    return quick.length >= (style === "quick" ? 1 : 2) ? quick : [...fits].sort((x, y) => x.minutes - y.minutes).slice(0, style === "quick" ? 2 : 5);
  };
  const kindsOf = (a) => ({ 3: ["breakfast", "lunch", "dinner"], 4: ["breakfast", "lunch", "snack", "dinner"], 5: ["breakfast", "snack", "lunch", "snack", "dinner"] })[a.meals];

  // Everything about a plan at once: portions, costs, packages and the average day
  const lookAt = (state, menu) => {
    const a = state.answers, days = menu.slots.length;
    const items = menu.slots.flat().filter(Boolean), lists = items.map(partsOf);
    let plain = 0; // calories of a normal portion of everything, on one day
    for (const parts of lists) for (const [id, grams] of parts) plain += foods[id].per100[0] * grams / 100 / days;
    const wanted = plain ? portionTarget(a) / plain : 1;
    const factor = Math.round(clamp(wanted, 0.8, 1.7) * 20) / 20;
    const persons = factor + Math.max(0, a.people - 1); // the others in the household get a normal portion
    const need = new Map();
    for (const parts of lists) for (const [id, grams] of parts) need.set(id, (need.get(id) || 0) + grams);
    const list = [...need].map(([id, grams]) => {
      const buy = grams * persons / foods[id].share, packs = Math.max(1, Math.ceil(buy / foods[id].pack[0] - 0.04)); // a few grams short is fine
      return { id, grams: grams * persons, buy, packs, price: packs * packPrice(id, state), home: state.home.includes(id), off: menu.off.includes(id) };
    });
    const day = valuesOf([...need].map(([id, grams]) => [id, grams * factor / days]));
    const produce = sum([...need].filter(([id]) => foods[id].kinds.some((kind) => kind === "veg" || kind === "fruit") && !["potato"].includes(id)).map(([id, grams]) => grams * factor / days));
    const plants = [...need.keys()].filter((id) => !foods[id].contains.some((thing) => ["meat", "fish", "shellfish", "dairy", "egg"].includes(thing)) && !["olive", "canola", "honey", "soysauce"].includes(id));
    const used = sum(lists.map((parts) => costOf(parts, state))) * persons;
    const checkout = sum(list.filter((item) => !item.home && !item.off).map((item) => item.price));
    return { days, items, factor, wanted, persons, list, day, produce, plants, used, checkout };
  };
  // The money for this many days. A whole week is compared with the packages at the checkout, fewer days with the food that's really used.
  const budgetFor = (a, days) => (a.money ? a.money * days / 7 : 0);
  const costFor = (look) => (look.days === 7 ? look.checkout : look.used);

  const watched = ["calcium", "iron", "vitC", "vitA", "folate", "potassium", "magnesium"];
  // How good is this plan? Lower is better. Enough food and nutrients weigh more than money, so a small budget never leads to a poor plan.
  const score = (state, menu, look = lookAt(state, menu)) => {
    const a = state.answers, { day } = look, need = needs(a), known = need && need !== "ask";
    const short = (have, want) => Math.max(0, 1 - have / want), budget = budgetFor(a, look.days), cost = costFor(look);
    const protein = known ? (menu.style === "protein" ? need.protein[1] : need.protein[0]) : 55;
    let points = 160 * short(day.protein, protein) + 110 * short(look.produce, 420) + 50 * short(day.fiber, known ? need.fiber : 28) + 14 * sum(watched.map((name) => short(day[name], needOf(name, a))));
    points += 40 * Math.max(0, day.sodium / 2300 - 1) + 60 * Math.max(0, day.satfat * 9 / Math.max(1, day.kcal) - 0.1) * 10;
    points += 40 * Math.max(0, look.wanted - 1.5) + 40 * Math.max(0, 0.8 - look.wanted);
    // These two floors are stronger than any budget: enough protein, and enough fruit and vegetables
    points += 500 * short(day.protein, known ? need.proteinFloor : 52) + 400 * short(look.produce, 320);
    // Cheap or not, one food shouldn't carry the whole week: about 2 eggs and 70 g of red meat a day are plenty
    const eaten = (fits) => sum(look.list.filter((item) => fits(foods[item.id])).map((item) => item.grams)) / look.persons * look.factor / look.days;
    points += 150 * Math.max(0, eaten((food) => food.contains.includes("egg")) / 110 - 1) + 40 * Math.max(0, eaten((food) => food.contains.includes("beef") || food.contains.includes("pork")) / 80 - 1);
    const refined = eaten((food) => ["White rice, long grain", "Pasta"].includes(food.name)), grains = eaten((food) => food.aisle === "Grains");
    if (grains) points += 40 * Math.max(0, refined / grains - 0.5); // at least half of the grains as whole grains
    if (known) points += 30 * Math.max(0, day.fiber / need.fiber / 1.7 - 1); // much more fiber than usual upsets the stomach
    if (budget) points += 200 * Math.max(0, cost / budget - 1);
    if (look.days === 7) points += (look.checkout - look.used) / look.persons * 0.5; // open packages that nobody finishes are a waste
    points += cost / look.persons / look.days * (menu.style === "budget" ? 9 : { tight: 4, middle: 1.5, free: 0.4 }[a.budget]);
    const counts = {};
    for (const item of look.items) { counts[item.id] = (counts[item.id] || 0) + 1; points += Math.max(0, mealById[item.id].minutes - a.cookTime) * 0.3 - (a.likes && partsOf(item).some(([id]) => likes(a, id)) ? 2 : 0); }
    for (const [id, n] of Object.entries(counts)) points += ["lunch", "dinner"].includes(mealById[id].kind) ? 14 * Math.max(0, n - 2) + (n === 2 ? (a.budget === "tight" ? 1 : 3) : 0) : 9 * Math.max(0, n - 3) + 1.5 * (n - 1);
    for (const slots of menu.slots) { const today = slots.filter(Boolean).map((item) => item.id); points += 12 * (today.length - new Set(today).size); }
    return points - look.plants.length * (a.foodGoals.includes("variety") ? 1.6 : 0.6);
  };

  // Makes a plan: starts with a varied one, then tries every other meal in every place and keeps what's better.
  const makeMenu = (state, { days = 7, style = "", turn = 0 } = {}) => {
    const a = state.answers;
    if (style === "protein" && !MB.fitness.mayHaveNumbers(a)) style = "";
    const kinds = kindsOf(a), pools = Object.fromEntries([...new Set(kinds)].map((kind) => [kind, mealsFor(a, kind, style)]));
    const menu = { at: Date.now(), days, style, turn, off: [], bought: [], slots: Array.from({ length: days }, (_, day) => kinds.map((kind, k) => { const pool = pools[kind]; return pool.length ? { id: pool[(day + k * 2 + turn * 3) % pool.length].id, swaps: {} } : null; })) };
    let best = score(state, menu);
    for (let round = 0; round < 4; round++) {
      let better = false;
      for (let day = 0; day < days; day++) kinds.forEach((kind, k) => {
        const pool = pools[kind];
        for (let i = 0; i < pool.length; i++) {
          const before = menu.slots[day][k], meal = pool[(i + turn * 5 + day) % pool.length];
          if (meal.id === before.id) continue;
          menu.slots[day][k] = { id: meal.id, swaps: {} };
          const now = score(state, menu);
          if (now < best - 0.05) { best = now; better = true; } else menu.slots[day][k] = before;
        }
      });
      if (!better) break;
    }
    // Still over the budget, or should it be as cheap as possible? Then take whole packages off the list: every meal with that food gets replaced, if the plan is better for it.
    const budget = budgetFor(a, days), over = () => style === "budget" || (budget && costFor(lookAt(state, menu)) > budget);
    for (let round = 0; round < 3 && over(); round++) {
      let better = false;
      for (const { id: dear } of lookAt(state, menu).list.sort((x, y) => y.price - x.price).slice(0, 16)) {
        const before = menu.slots.map((slots) => [...slots]);
        menu.slots.forEach((slots, day) => kinds.forEach((kind, k) => {
          if (!slots[k] || !partsOf(slots[k]).some(([id]) => id === dear)) return;
          let choice = slots[k], low = Infinity;
          for (const meal of pools[kind]) {
            if (meal.parts.some(([id]) => id === dear)) continue;
            menu.slots[day][k] = { id: meal.id, swaps: {} };
            const now = score(state, menu);
            if (now < low) { low = now; choice = menu.slots[day][k]; }
          }
          menu.slots[day][k] = choice;
        }));
        const now = score(state, menu);
        if (now < best - 0.05) { best = now; better = true; } else menu.slots = before;
      }
      if (!better) break;
    }
    return menu;
  };

  // The checks before a plan is shown. Every line: { ok, title, text }. The page shows all of them.
  const checkMenu = (state, menu, look = lookAt(state, menu)) => {
    const a = state.answers, used = look.list.map((item) => item.id), numbers = MB.fitness.mayHaveNumbers(a), need = needs(a), known = need && need !== "ask";
    const wrong = used.filter((id) => !eats(a, id, menu.style)), empty = menu.slots.flat().some((slot) => !slot);
    const odd = look.items.flatMap(partsOf).filter(([id, grams]) => !(grams >= 2) || grams > 500);
    const fish = look.items.filter((item) => partsOf(item).some(([id]) => foods[id].storage === "meat" || foods[id].storage === "fish")).length;
    const budget = budgetFor(a, look.days), cost = costFor(look), gaps = new Set(Object.values(look.day.gaps).flat());
    const enough = look.wanted <= 1.72, protein = look.day.protein >= (known ? need.proteinFloor : 50), green = look.produce >= 300 * Math.min(1, look.factor);
    return [
      { id: "allergy", ok: !wrong.length, title: "Allergies and diet", text: wrong.length ? `These don't fit your answers: ${wrong.map((id) => foods[id].name).join(", ")}. Swap them.` : a.avoid.length || a.diet !== "all" ? "Nothing in it goes against what you told us. Brands, spices and traces can't be checked here, so read the labels." : "You didn't name any allergy or diet." },
      { id: "enough", ok: enough && protein && !empty, title: "Enough food", text: empty ? "Some meals are empty, because nothing in our list fits all your answers. Add your own." : !enough ? "Even with bigger portions this may be too little for you. Add another snack or meal." : !protein ? "It's low in protein. Choose beans, eggs, yogurt, tofu, fish or meat for one more meal." : numbers && known ? "Portions are sized to keep you going, not to lose weight." : "Full meals and normal portions. If you're still hungry, eat more." },
      { id: "variety", ok: look.plants.length >= Math.min(12, 3 + look.days * 2) && green, title: "Variety", text: `${look.plants.length} different plant foods, and about ${Math.round(look.produce / 80)} portions of fruit and vegetables a day.${green ? "" : " Add some more vegetables or fruit."}` },
      { id: "amounts", ok: !odd.length, title: "Amounts", text: odd.length ? "One amount looks wrong. Check the recipe before you cook." : "Every amount is within a normal portion." },
      { id: "safety", ok: true, title: "Food safety", text: `${fish ? "Freeze raw meat and fish you don't cook within 2 days. " : ""}Put leftovers in the fridge within 2 hours and eat them within 3 to 4 days.` },
      { id: "budget", ok: !budget || cost <= budget * 1.005, title: "Budget", text: !budget ? "You didn't set a budget." : cost <= budget * 1.005 ? `It fits: about ${money(cost)} of ${money(budget)}.` : `It's about ${money(cost - budget)} over your ${money(budget)}. We didn't make the meals smaller to fit.` },
      { id: "data", ok: true, title: "Data", text: `All values come from USDA FoodData Central.${gaps.size ? ` USDA has no number for some vitamins or minerals in ${[...gaps].slice(0, 4).map((id) => foods[id].name.toLowerCase()).join(", ")}, so the real total can be higher.` : ""}` }
    ];
  };

  // What the US government thinks a careful week costs (Thrifty Food Plan, November 2026), as a check on whether a budget is realistic
  const thriftyRows = { f: [[12, 51.9], [14, 60.3], [20, 58.8], [51, 54.8], [71, 60.5]], m: [[12, 59.9], [14, 75.6], [20, 73.9], [51, 65.2], [71, 62.2]] };
  const thrifty = (a) => {
    const row = (rows) => [...rows].reverse().find(([from]) => a.age >= from)?.[1] ?? rows[0][1];
    const me = a.sex ? row(thriftyRows[a.sex]) : (row(thriftyRows.f) + row(thriftyRows.m)) / 2;
    const people = Math.max(1, a.people), size = [0, 1.2, 1.1, 1.05, 1, 0.95, 0.95][people] ?? 0.9;
    return Math.round((me + (people - 1) * 59.3) * size); // 59.3 = the average person in USDA's example family of four
  };

  // Puts another food in place of this one in every meal of a plan. Gives back a new plan and leaves the old one alone.
  const swapAll = (state, menu, id, to) => ({ ...menu, bought: menu.bought.filter((one) => one !== id), slots: menu.slots.map((slots) => slots.map((item) => {
    if (!item) return null;
    const swaps = { ...item.swaps };
    for (const [from, grams] of mealById[item.id].parts) {
      if ((swaps[from] || from) !== id) continue;
      if (from === to) delete swaps[from]; else if (swapOptions(state, from, grams).some((one) => one.id === to)) swaps[from] = to;
    }
    return { id: item.id, swaps };
  })) });
  // What that changes at the checkout: [{ id, saves }], the biggest saving first. Whole packages count, not only the food that's used.
  const listSwaps = (state, menu, id) => {
    const now = lookAt(state, menu).checkout;
    return swapOptions(state, id, foods[id].serving[0]).map((one) => ({ id: one.id, saves: now - lookAt(state, swapAll(state, menu, id, one.id)).checkout })).sort((x, y) => y.saves - x.saves);
  };

  // ==================== WHICH FOODS ARE WORTH IT? ====================
  // Nutrients per 100 calories: nine to get enough of, two to keep low. The idea is the published "NRF" index, a bit simplified.
  const goodOnes = { protein: 50, fiber: 28, vitA: 900, vitC: 90, vitE: 15, calcium: 1300, iron: 18, magnesium: 420, potassium: 4700 };
  const density = (id) => {
    const value = (name) => foods[id].per100[at[name]] || 0, per = 100 / Math.max(20, value("kcal"));
    return sum(Object.entries(goodOnes).map(([name, goal]) => Math.min(1, value(name) * per / goal))) * 100 - (value("satfat") * per / 20 + value("sodium") * per / 2300 + (id === "honey" ? value("sugar") * per / 50 : 0)) * 100;
  };
  const place = (list, value) => list.filter((one) => one < value).length / Math.max(1, list.length - 1); // 0 = lowest, 1 = highest
  const densities = ids.map(density);
  const servingCost = (id, state) => costOf([[id, foods[id].serving[0]]], state);
  const proteinCost = (id, state) => { const protein = foods[id].per100[at.protein]; return protein >= 4 ? costOf([[id, 20 / protein * 100]], state) : null; }; // dollars for 20 grams of protein

  // The ranking: food value counts most, then price, then what the person likes. A cheap food with little in it can't get to the top.
  const ranking = (state, kind) => {
    const a = state.answers, fits = ids.filter((id) => eats(a, id) && (!kind || foods[id].kinds.includes(kind)) && !["other"].includes(foods[id].kinds[0]));
    const costs = fits.map((id) => (kind === "protein" ? proteinCost(id, state) ?? 9 : servingCost(id, state)));
    return fits.map((id, i) => {
      const value = place(densities, density(id)), cheap = 1 - place(costs, costs[i]);
      return { id, value, cheap, likes: likes(a, id), points: Math.round(100 * Math.min(0.6 * value + 0.3 * cheap + (likes(a, id) ? 0.1 : 0.03), value < 0.25 ? 0.4 : 1)) };
    }).sort((x, y) => y.points - x.points);
  };
  // The best foods for one nutrient, by serving: [{ id, much, share of the day }]
  // For fat, only foods whose fat is mostly unsaturated count.
  const richIn = (state, nutrient, { cheap } = {}) => {
    const healthy = (id) => nutrient !== "fat" || (foods[id].per100[at.satfat] || 0) <= foods[id].per100[at.fat] * 0.3;
    const goal = nutrient === "protein" ? 50 : nutrient === "fiber" ? 28 : nutrient === "fat" ? 65 : daily[nutrient] ? needOf(nutrient, state.answers) : 100;
    const list = ids.filter((id) => eats(state.answers, id) && healthy(id)).map((id) => { const much = (foods[id].per100[at[nutrient]] || 0) * foods[id].serving[0] / 100; return { id, much, share: much / goal, each: servingCost(id, state) / Math.max(much, 1e-6) }; }).filter((one) => one.share >= 0.1);
    return list.sort((x, y) => (cheap ? x.each - y.each : y.much - x.much));
  };

  // "What can I cook with this?" have = food ids. Meals with the fewest missing things first.
  const cookWith = (state, have) => {
    const a = state.answers, base = ["canola", "olive", "onion", "garlic"];
    return C.meals.filter((meal) => canCook(a, meal) && meal.parts.every(([id]) => eats(a, id))).map((meal) => {
      const hits = meal.parts.filter(([id]) => have.includes(id)).length, missing = meal.parts.map(([id]) => id).filter((id) => !have.includes(id) && !base.includes(id));
      return { meal, hits, missing };
    }).filter((one) => one.hits > 0).sort((x, y) => x.missing.length - x.hits - (y.missing.length - y.hits));
  };
  const findFoods = (text) => { // the foods a sentence talks about, longest names first
    const said = ` ${text.toLowerCase().replace(/[^a-z ]/g, " ").replace(/\s+/g, " ")} `, found = [];
    const terms = ids.flatMap((id) => [...foods[id].words.split(" "), foods[id].name.split(",")[0].replace(/\(.*/, ""), id].map((word) => word.toLowerCase().trim()).filter((word) => word.length > 2).map((word) => [word.replace(/(?<=[^s])s$/, "").replace(/oe$/, "o"), id]));
    let rest = said;
    for (const [word, id] of terms.sort((x, y) => y[0].length - x[0].length)) { const find = new RegExp(` ${word}(es|s)? `); if (find.test(rest) && !found.includes(id)) { found.push(id); if (!foods[id].words.includes(word)) rest = rest.replace(find, "  "); } }
    return found;
  };

  // Drinking during training. General advice for adults, never a target to push through.
  const drinks = ({ minutes, hot }) => { const hours = minutes / 60; return minutes < 45 && !hot ? null : [Math.round(hours * (hot ? 2 : 1.5) * 2) / 2, Math.round(hours * (hot ? 3.5 : 3) * 2) / 2]; }; // cups

  const tidyMenu = (menu) => {
    const okay = (item) => (item && mealById[item.id] ? { id: item.id, swaps: Object.fromEntries(Object.entries(item.swaps || {}).filter(([from, to]) => partners(from).some((group) => group.foods.includes(to)))) } : null);
    if (!menu || !Array.isArray(menu.slots) || !menu.slots.length || menu.slots.length > 7 || !menu.slots.every((day) => Array.isArray(day) && day.length <= 5)) return null;
    const list = (value) => (Array.isArray(value) ? value.filter((id) => foods[id]) : []);
    return { at: Number.isFinite(menu.at) ? menu.at : Date.now(), days: menu.slots.length, style: styles[menu.style] ? menu.style : "", turn: Number.isInteger(menu.turn) ? menu.turn : 0, off: list(menu.off), bought: list(menu.bought), slots: menu.slots.map((day) => day.map(okay)) };
  };

  MB.food = { foods, ids, names, at, daily, iodine, needOf, needs, factors, portionTarget, valuesOf, per100, packPrice, costOf, priceNote, monthName, money, amount, eats, likes, banned, swapOptions, swapAll, listSwaps, matched, mealById, partsOf, scaled, canCook, styles,
    mealsFor, kindsOf, lookAt, budgetFor, costFor, score, makeMenu, checkMenu, thrifty, density, servingCost, proteinCost, ranking, richIn, cookWith, findFoods, drinks, tidyMenu, priceMonth: V.month };
})();
