// foods.js = the pages "Food list" (search, compare, best value) and "Nutrition" (what the body needs) in Health and Fitness.
// Values: js/content/fitness/food-values.js. Lessons: js/content/fitness/nutrition.js. Rules: js/services/food.js.
window.MB = window.MB || {};

(() => {
  const { el } = MB, F = MB.fitness, K = MB.food, N = MB.nutrition, fit = MB.fit;
  const { part, bullets, care, round, out } = fit;
  const per = (id, nutrient, grams) => { const value = K.foods[id].per100[K.at[nutrient]]; return value === null ? null : value * grams / 100; };
  const labels = { kcal: ["Calories", ""], protein: ["Protein", "g"], carbs: ["Carbohydrates", "g"], fiber: ["Fiber", "g"], sugar: ["Sugar", "g"], fat: ["Fat", "g"], satfat: ["Saturated fat", "g"], sodium: ["Sodium", "mg"], ...Object.fromEntries(N.small.filter((one) => K.daily[one.id] && one.id !== "sodium").map((one) => [one.id, [one.name, K.daily[one.id].unit]])) };
  const show = (value, unit) => (value === null ? "no value" : `${value > 0 && value < 0.1 ? "under 0.1" : round(value)}${unit ? ` ${unit}` : ""}`);
  const kinds = [["", "All foods"], ["protein", "Protein foods"], ["carb", "Grains, potatoes, beans and fruit"], ["veg", "Vegetables"], ["fruit", "Fruit"], ["fat", "Healthy fats"]];
  const view = { text: "", kind: "", sort: "best", all: false, compare: [] }; // stays while the site is open

  // What a food is good for, in words. Used where numbers aren't shown.
  const goodFor = (state, id) => {
    const [grams] = K.foods[id].serving, list = [["protein", 50], ["fiber", 28], ...N.small.filter((one) => K.daily[one.id] && one.id !== "sodium").map((one) => [one.id, K.needOf(one.id, state.answers)])];
    return list.map(([nutrient, goal]) => [nutrient, (per(id, nutrient, grams) || 0) / goal]).filter(([, share]) => share >= 0.1).sort((x, y) => y[1] - x[1]).slice(0, 4).map(([nutrient]) => labels[nutrient][0]);
  };

  // ==================== COMPARE ====================
  const comparison = (state) => {
    const list = view.compare, numbers = F.mayHaveNumbers(state.answers);
    const lines = [["Portion", (id) => K.foods[id].serving[1]], ["Price of a portion", (id) => K.money(K.servingCost(id, state))], ["Price of 100 g", (id) => K.money(K.per100(id, state))],
      ...(numbers ? [["Price of 20 g protein", (id) => { const cost = K.proteinCost(id, state); return cost === null ? "little protein" : K.money(cost); }], ...["kcal", "protein", "carbs", "fat", "fiber", "iron", "calcium", "vitC"].map((nutrient) => [labels[nutrient][0], (id) => show(per(id, nutrient, K.foods[id].serving[0]), labels[nutrient][1])])] : []),
      ["Good for", (id) => goodFor(state, id).join(", ") || "energy"], ["Time in the kitchen", (id) => (K.foods[id].minutes ? `${K.foods[id].minutes} min` : "none")]];
    return el("section", { class: "panel stack", id: "fit-compare", tabindex: "-1" }, el("h2", null, "Compared, one portion each"),
      el("div", { class: "table-scroll" }, el("table", null, el("thead", null, el("tr", null, el("th", null, ""), list.map((id) => el("th", { scope: "col" }, K.foods[id].name)))), el("tbody", null, lines.map(([title, value]) => el("tr", null, el("th", { scope: "row" }, title), list.map((id) => el("td", null, value(id)))))))),
      el("div", { class: "row" }, MB.button({ label: "Clear", icon: "x", kind: "plain", small: true, onclick: () => { view.compare = []; MB.refresh(); } })));
  };

  // ==================== THE LIST ====================
  const listPage = (state) => {
    const a = state.answers, numbers = F.mayHaveNumbers(a), results = el("div", { class: "fit-results" }), count = el("p", { class: "hint", role: "status" });
    const draw = () => {
      const words = view.text.toLowerCase().trim(), order = new Map(K.ranking(state, view.kind || undefined).map((one, i) => [one.id, i + 1]));
      const found = K.ids.filter((id) => (view.all || K.eats(a, id)) && (!view.kind || K.foods[id].kinds.includes(view.kind)) && (!words || `${K.foods[id].name} ${K.foods[id].words} ${K.foods[id].aisle}`.toLowerCase().includes(words)));
      const sorts = { best: (id) => order.get(id) ?? 999, name: (id) => K.foods[id].name, price: (id) => K.servingCost(id, state), protein: (id) => K.proteinCost(id, state) ?? 999, fiber: (id) => -(per(id, "fiber", K.foods[id].serving[0]) || 0) };
      const value = sorts[view.sort];
      found.sort((x, y) => (value(x) < value(y) ? -1 : value(x) > value(y) ? 1 : 0));
      count.textContent = `${MB.plural(found.length, "food")}${view.all ? "" : " that fit your answers"}`;
      MB.fill(results, found.length ? el("div", { class: "table-scroll" }, el("table", { class: "fit-table" },
        el("thead", null, el("tr", null, ["", view.sort === "best" ? "Food, best value first" : "Food", "Price", "Portion", numbers && "20 g protein cost", numbers && "Calories", numbers && "Protein", numbers && "Fiber", !numbers && "Good for"].filter((title) => title !== false).map((title) => el("th", { scope: "col" }, title || el("span", { class: "only-for-screen-readers" }, "Compare"))))),
        el("tbody", null, found.map((id) => {
          const food = K.foods[id], [grams, portion] = food.serving, cost = K.proteinCost(id, state);
          const box = el("input", { type: "checkbox", "aria-label": `Compare ${food.name}`, checked: view.compare.includes(id), onchange: () => { if (box.checked && view.compare.length >= 3) { box.checked = false; MB.toast("Compare up to 3 foods. Remove one first.", "bad"); return; } view.compare = box.checked ? [...view.compare, id] : view.compare.filter((one) => one !== id); compared(); } });
          return el("tr", null, el("td", null, box), el("td", null, el("a", { href: `#/fitness/foods/${id}` }, food.name), !K.eats(a, id) && el("small", null, " (not in your diet)")), el("td", null, K.money(K.servingCost(id, state))), el("td", null, portion),
            numbers && [el("td", null, cost === null ? "–" : K.money(cost)), el("td", null, show(per(id, "kcal", grams))), el("td", null, show(per(id, "protein", grams), "g")), el("td", null, show(per(id, "fiber", grams), "g"))], !numbers && el("td", null, goodFor(state, id).slice(0, 3).join(", ") || "energy"));
        })))) : el("p", null, "Nothing found. Try another word, or show all foods."));
    };
    const top = el("div", { class: "fit-results" }), compared = () => MB.fill(top, view.compare.length >= 2 && comparison(state), view.compare.length === 1 && el("p", { class: "fit-note" }, `${K.foods[view.compare[0]].name}: choose one or two more to compare.`));
    const search = MB.input({ type: "search", value: view.text, placeholder: "For example: beans, chicken, frozen", oninput: () => { view.text = search.value; draw(); } });
    const kind = MB.input({ type: "select", value: view.kind, options: kinds, onchange: () => { view.kind = kind.value; draw(); } });
    const sort = MB.input({ type: "select", value: view.sort, options: [["best", "Best value"], ["price", "Cheapest portion"], ["protein", "Cheapest protein"], ["fiber", "Most fiber"], ["name", "Name"]], onchange: () => { view.sort = sort.value; draw(); } });
    const all = el("input", { type: "checkbox", checked: view.all, onchange: () => { view.all = all.checked; draw(); } });
    draw(); compared();
    return [
      el("section", { class: "panel stack" }, el("h2", null, "Find a food"),
        el("div", { class: "fit-sizes" }, MB.field({ label: "Search", input: search }), MB.field({ label: "Kind", input: kind }), MB.field({ label: "Sort by", input: sort })),
        el("label", { class: "fit-check" }, all, "Also show foods that don't fit my answers"), count, top, results),
      part("What \"best value\" means", el("p", null, "Food value counts most: protein, fiber, vitamins and minerals for the energy in it, minus salt and saturated fat. Then comes the price of a portion, then what you like. A food with little in it can't get to the top just because it's cheap."), el("p", { class: "hint" }, "It compares foods, not whole meals. Oil or honey rank low and still have a place in a good meal. Nothing here is forbidden."))
    ];
  };

  const foodPage = (state, id) => {
    const a = state.answers, food = K.foods[id], [grams, portion] = food.serving, numbers = F.mayHaveNumbers(a), options = K.swapOptions(state, id, grams).slice(0, 6);
    const used = MB.foodContent.meals.filter((meal) => meal.parts.some(([one]) => one === id) && meal.parts.every(([one]) => K.eats(a, one)));
    return [el("p", null, el("a", { href: "#/fitness/foods" }, "Back to the food list")),
      !K.eats(a, id) && care("This doesn't fit your answers", "You told us that you avoid it, don't like it, or that it isn't part of how you eat."),
      el("div", { class: "columns" }, el("section", { class: "panel stack" }, el("h2", null, food.name),
        numbers ? el("div", { class: "table-scroll" }, el("table", null, el("thead", null, el("tr", null, el("th", null, ""), el("th", { scope: "col" }, `${portion} (${grams} g)`), el("th", { scope: "col" }, "100 g"), el("th", { scope: "col" }, "Share of a day"))),
          el("tbody", null, Object.entries(labels).map(([nutrient, [title, unit]]) => el("tr", null, el("th", { scope: "row" }, title), el("td", null, show(per(id, nutrient, grams), unit)), el("td", null, show(per(id, nutrient, 100), unit)), el("td", null, K.daily[nutrient] && per(id, nutrient, grams) !== null ? `${Math.round(per(id, nutrient, grams) / K.needOf(nutrient, a) * 100)}%` : ""))))))
          : el("p", null, `A portion is ${portion}. It's a good source of: ${goodFor(state, id).join(", ").toLowerCase().replace(/vitamin ([a-z])/g, (_, letter) => `vitamin ${letter.toUpperCase()}`) || "energy"}.`),
        el("p", { class: "hint" }, `Raw or as sold. "No value" means that USDA hasn't measured it. Source: `, out(`https://fdc.nal.usda.gov/food-details/${food.fdc}/nutrients`, `USDA FoodData Central, ${food.usda}`), ".")),
      el("div", { class: "stack-wide" },
        part("Price", el("p", null, `About ${K.money(K.packPrice(id, state))} for ${food.pack[1]}, ${K.money(K.servingCost(id, state))} a portion and ${K.money(K.per100(id, state))} for 100 g.`), el("p", { class: "hint" }, `${K.priceNote(id, state)}. Your store can be cheaper or more expensive.`)),
        part("In the kitchen", el("dl", { class: "fit-real" }, [["Time", food.minutes ? `About ${food.minutes} minutes` : "Ready to eat"], ["Keeps", MB.foodContent.storage[food.storage]], ["Contains", food.contains.length ? food.contains.join(", ") : "None of the allergens we ask about. Read the label for traces."]].map(([title, text]) => el("div", null, el("dt", null, title), el("dd", null, text)))), MB.foodContent.cookIt[id] && el("p", null, MB.foodContent.cookIt[id])),
        options.length > 0 && part("You can take instead", el("ul", { class: "fit-list" }, options.map((one) => el("li", null, el("a", { href: `#/fitness/foods/${one.id}` }, K.foods[one.id].name), `: ${K.amount(one.id, one.grams)}, about ${K.money(K.costOf([[one.id, one.grams]], state))}`))), el("p", { class: "hint" }, "Cheapest first, in amounts that do about the same job.")),
        used.length > 0 && part("Recipes with it", bullets(used.slice(0, 8).map((meal) => `${meal.name} (${meal.minutes} min)`)))))];
  };
  fit.foods = (state, id) => (id && K.foods[id] ? foodPage(state, id) : listPage(state));

  // ==================== NUTRITION ====================
  const plate = fit.plate = () => el("ul", { class: "fit-plate" }, [["Half the plate", "Fruit and vegetables"], ["A quarter", "Protein food"], ["A quarter", "Rice, potatoes, bread or pasta"], ["A little", "Healthy fat, such as oil, nuts or seeds"]].map(([share, what]) => el("li", null, el("strong", null, share), el("span", null, what))));

  const needsPart = (state) => {
    const a = state.answers, need = K.needs(a);
    if (a.age < 18) return part("How much do I need?", el("p", null, "You're still growing, so this site gives you no calorie or protein targets. Eat regular meals until you're full, with a snack around training. Growing bodies need more food than many people think."), el("p", null, "If you want to know your own needs, ask a doctor or dietitian together with a parent."));
    if (a.health.includes("food")) return part("How much do I need?", el("p", null, "We leave out numbers for you on purpose. Regular meals with foods from each group do the job, and a dietitian who knows about eating worries can help you with the rest."), fit.helpline());
    if (!F.mayHaveNumbers(a)) return part("How much do I need?", el("p", null, "With what you told us about your health, a doctor or registered dietitian should set your amounts. The lessons below are for everybody."));
    if (need === "ask") return part("How much do I need?", el("p", null, "The usual formula isn't reliable for your height and weight. Please ask a doctor or registered dietitian. Until then, eat regular meals and don't skip any."));
    if (!need) return part("How much do I need?", el("p", null, "Add your height and weight, and you'll see an estimate of your energy, protein, carbohydrates, fat and fiber. You don't have to: a balanced plate works without numbers."), el("div", { class: "row" }, MB.button({ label: "Add them", kind: "plain", href: "#/fitness/answers" })));
    const ranges = [["Energy to keep going", need.energy, "calories a day"], ["Protein", need.protein, "g a day"], ["Carbohydrates", need.carbs, "g a day"], ["Fat", need.fat, "g a day"], ["Fiber", [need.fiber], "g a day"]];
    const meals = a.meals, factor = K.factors[a.activity];
    return part("Your estimated needs", el("dl", { class: "fit-numbers" }, ranges.map(([title, range, unit]) => el("div", null, el("dt", null, title), el("dd", null, range.map(round).join(" to ")), el("dd", { class: "hint" }, unit)))),
      el("p", null, `Over ${meals} meals, that's about ${Math.round(need.protein[0] / meals)} to ${Math.round(need.protein[1] / meals)} g of protein each time.`),
      el("details", { class: "fit-more" }, el("summary", null, "How it's calculated"), el("div", { class: "stack" }, el("ol", { class: "fit-steps" },
        el("li", null, `At complete rest, your body uses about ${need.bmr.map(round).filter((value, i, all) => all.indexOf(value) === i).join(" to ")} calories a day. That's the basal metabolic rate (BMR), from the Mifflin-St Jeor formula: 10 × weight in kg + 6.25 × height in cm - 5 × age, then + 5 for men or - 161 for women.`),
        el("li", null, `Moving, work and training add about ${round(need.activity)} calories. The formula multiplies by ${factor} for your kind of day.`), el("li", null, "Together that's the total daily energy (TDEE). We show a range, because the formula can be a few hundred calories off."),
        el("li", null, "Protein: 1.2 to 1.6 g for each kg of body weight, which suits people who train. 0.8 g is the minimum advised for adults. Carbohydrates: 45 to 65% of the energy, fat: 20 to 35%, fiber: 14 g for every 1,000 calories.")))),
      el("p", { class: "hint" }, "This keeps your weight where it is. We don't give targets for losing weight. If you want that for your health, plan it with a doctor or dietitian."));
  };

  const waterPart = (state) => {
    const answer = el("p", { "aria-live": "polite" }), minutes = MB.input({ type: "number", inputmode: "numeric", value: "60", class: "fit-short" }), hot = el("input", { type: "checkbox" });
    const work = () => { const time = Number(minutes.value), cups = time > 0 && time <= 300 ? K.drinks({ minutes: time, hot: hot.checked }) : undefined; answer.textContent = cups === undefined ? "Write a number up to 300." : cups === null ? "For a short session, drink before and after, when you're thirsty." : `About ${cups[0]} to ${cups[1]} cups of water during training, in small sips. Less is fine if you aren't thirsty.${time > 90 ? " For such a long time, something with salt and carbohydrates helps too." : ""}`; };
    minutes.addEventListener("input", work); hot.addEventListener("change", work); work();
    return part("Water", bullets(N.water), state.answers.age >= 18 && !state.answers.health.length && el("div", { class: "fit-more stack" }, el("div", { class: "row" }, MB.field({ label: "Minutes of training", input: minutes }), el("label", { class: "fit-check" }, hot, "It's hot, or I sweat a lot")), answer));
  };

  fit.learn = (state) => {
    const a = state.answers, numbers = F.mayHaveNumbers(a), menu = state.menu, look = menu && numbers && K.lookAt(state, menu);
    const sources = (nutrient) => K.richIn(state, nutrient).filter((one) => K.foods[one.id].kinds[0] !== "other"), links = (list) => list.map((one, i) => [i > 0 && ", ", el("a", { href: `#/fitness/foods/${one.id}` }, K.foods[one.id].name.toLowerCase())]);
    const cheap = K.richIn(state, "protein", { cheap: true }).slice(0, 5);
    const lesson = (one) => el("details", { class: "fit-session" }, el("summary", null, el("span", null, el("strong", null, one.name), el("span", null, one.does))), el("div", { class: "stack" }, bullets(one.know), el("p", null, el("strong", null, "Good sources for you: "), links(sources(one.id).slice(0, 7)), "."), one.id === "protein" && cheap.length > 0 && el("p", null, el("strong", null, "The cheapest: "), links(cheap), ".")));
    const reference = (one) => { const row = K.daily[one.id]; if (!row) return one.id === "iodine" ? `${a.age < 14 ? 120 : 150} mcg a day at your age` : ""; const value = K.needOf(one.id, a), other = !a.sex && [K.needOf(one.id, { ...a, sex: "f" }), K.needOf(one.id, { ...a, sex: "m" })]; const text = other && other[0] !== other[1] ? `${round(other[0])} ${row.unit} (female) or ${round(other[1])} ${row.unit} (male)` : `${round(value)} ${row.unit}`; return `${row.most ? "Not more than " : ""}${text} a day at your age`; };
    const small = (one) => el("details", { class: "fit-session" }, el("summary", null, el("span", null, el("strong", null, one.name), el("span", null, one.does))), el("div", { class: "stack" }, el("p", null, one.why), reference(one) && el("p", null, el("strong", null, "How much: "), reference(one), ". From food, not from pills."),
      K.daily[one.id] && one.id !== "sodium" && el("p", null, el("strong", null, "Good sources for you: "), links(sources(one.id).slice(0, 6)), "."), look && K.daily[one.id] && el("p", null, el("strong", null, "Your meal plan: "), `about ${round(look.day[one.id])} ${K.daily[one.id].unit} on an average day.`),
      el("p", { class: "fit-doctor" }, el("strong", null, one.id === "sodium" ? "Ask a doctor: " : "When to ask a doctor: "), one.doctor)));
    return [
      needsPart(state),
      el("div", { class: "columns" }, part("Protein, carbohydrates, fat and fiber", el("p", null, "You need all of them. No single one is bad, and no food has only one."), N.big.map(lesson)), el("div", { class: "stack-wide" }, part("A balanced plate", plate(), el("p", { class: "hint" }, "Soups, bowls and sandwiches count too. Think of the whole day, not of every plate.")), waterPart(state))),
      part("Vitamins and minerals", el("p", null, "Your body needs only small amounts, but it can't do without them. Eating many different foods covers most people. This page can't tell if you're short of something. Only a doctor can, with a test."), el("div", { class: "fit-two" }, N.small.map(small))),
      a.foodGoals.length > 0 && part("For your goals", a.foodGoals.map((id) => el("div", null, el("h3", null, MB.fitnessData.foodGoals.find(([one]) => one === id)[1]), bullets(N.tips[id]))))
    ];
  };
})();
