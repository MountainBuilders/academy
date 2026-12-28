// meals.js = the pages "Meals" (the meal plan) and "Shopping" (the grocery list) in Health and Fitness.
// The numbers come from js/services/food.js, the recipes from js/content/fitness/meals.js.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB, F = MB.fitness, K = MB.food, C = MB.foodContent, fit = MB.fit;
  const { part, bullets, care } = fit;
  const name = (id) => K.foods[id].name;
  const save = (state, words) => { F.save(state); MB.refresh(); if (words) MB.toast(words); };
  const round = (value) => (value >= 20 ? Math.round(value) : Math.round(value * 10) / 10).toLocaleString("en-US");
  const tiles = (list) => el("dl", { class: "panel stats fit-stats" }, list.map(([title, value, more]) => el("div", { class: "stat" }, el("dt", null, title), el("dd", null, value), more && el("dd", { class: "stat-detail" }, more))));
  const kindNames = { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner", snack: "Snack" };
  // "2 cups (380 g) rice", but only "1 banana (118 g)" when the amount already names the food
  const ingredient = (id, grams) => {
    const words = K.amount(id, grams), thing = (C.measures[id]?.[1] || "").split(" ").pop(), link = (text) => el("a", { href: `#/fitness/foods/${id}` }, text);
    return thing && name(id).toLowerCase().includes(thing) ? link(words) : [words, " ", link(name(id).toLowerCase())];
  };
  fit.round = round; fit.tiles = tiles;

  // Which meal is open stays open after a change, so nobody loses their place
  const openMeals = new Set();

  // The line above a plan: how many days, which kind, and the button
  const maker = (state) => {
    const a = state.answers, menu = state.menu, numbers = F.mayHaveNumbers(a);
    const days = MB.input({ type: "select", value: String(menu?.days || 7), options: [["1", "1 day"], ["3", "3 days"], ["7", "1 week"]] });
    const style = MB.input({ type: "select", value: menu?.style || "", options: Object.entries(K.styles).filter(([id]) => id !== "protein" || numbers) });
    return el("section", { class: "panel stack" }, el("h2", null, menu ? "Make another plan" : "Make a meal plan"),
      el("div", { class: "fit-sizes" }, MB.field({ label: "For how long?", input: days }), MB.field({ label: "What matters most?", input: style })),
      el("p", { class: "hint" }, `It cooks for ${MB.plural(a.people, "person", "people")} and follows your diet, allergies, kitchen and time. Change those under "My answers".`),
      el("div", { class: "row" }, MB.button({ label: menu ? "Make a new plan" : "Make my plan", icon: "rotate-ccw", kind: menu ? "plain" : "main", onclick: async () => {
        if (menu?.bought.length && !(await MB.askConfirm({ title: "Make a new plan?", text: "Your meals and your shopping list will be replaced. The things you ticked as bought are forgotten.", yes: "Make a new plan" }))) return;
        state.menu = K.makeMenu(state, { days: Number(days.value), style: style.value, turn: (menu?.turn || 0) + 1 });
        openMeals.clear(); save(state, "Your meal plan is ready");
      } })));
  };

  // One meal: ingredients, steps, swaps
  const mealCard = (state, look, day, k) => {
    const a = state.answers, item = state.menu.slots[day][k], kinds = K.kindsOf(a), kind = kinds[k] || (item && K.mealById[item.id].kind) || "snack", numbers = F.mayHaveNumbers(a);
    const others = K.mealsFor(a, kind, state.menu.style);
    const picker = el("select", { "aria-label": "Another meal instead", value: "", onchange: () => { state.menu.slots[day][k] = picker.value === "none" ? null : { id: picker.value, swaps: {} }; save(state, "Meal changed. The shopping list is up to date."); } },
      el("option", { value: "" }, item ? "Another meal…" : "Choose a meal…"), others.filter((meal) => meal.id !== item?.id).map((meal) => el("option", { value: meal.id }, `${meal.name} (${meal.minutes} min)`)), item && el("option", { value: "none" }, "No meal here, I eat something else"));
    if (!item) return el("div", { class: "fit-meal-empty" }, el("p", null, el("strong", null, kindNames[kind]), ": something of your own."), picker);
    const meal = K.mealById[item.id], parts = K.partsOf(item), key = `${day}-${k}`;
    const mine = K.scaled(parts, look.factor), values = K.valuesOf(mine), cost = K.costOf(parts, state);
    const swapped = Object.entries(item.swaps);
    const swap = ([id, grams]) => {
      const now = item.swaps[id] || id, options = K.swapOptions(state, id, grams).filter((one) => !meal.parts.some(([other]) => other === one.id && other !== id));
      if (!options.length) return null;
      const list = el("select", { value: item.swaps[id] || "", onchange: () => { if (list.value) item.swaps[id] = list.value; else delete item.swaps[id]; openMeals.add(key); save(state, "Swapped. The meal and the shopping list are worked out again."); } },
        el("option", { value: "" }, name(id)), options.map((one) => el("option", { value: one.id }, `${name(one.id)}${Math.abs(one.saves) < 0.05 ? "" : one.saves > 0 ? `, saves ${K.money(one.saves)}` : `, ${K.money(-one.saves)} more`}`)));
      return MB.field({ label: now === id ? name(id) : `${name(id)} is now`, input: list });
    };
    const card = el("details", { class: "fit-session", open: openMeals.has(key), ontoggle: () => { if (card.open) openMeals.add(key); else openMeals.delete(key); } },
      el("summary", null, el("span", null, el("small", null, kindNames[meal.kind]), el("strong", null, meal.name)), el("small", null, `${meal.minutes} min · ${K.money(cost)} each`)),
      el("div", { class: "stack" },
        el("div", null, el("h3", null, a.people > 1 ? `Ingredients for ${a.people} people` : "Ingredients"), el("ul", { class: "fit-list" }, K.scaled(parts, look.persons).map(([id, grams]) => el("li", null, ingredient(id, grams)))),
          meal.cupboard && el("p", { class: "hint" }, `Also, if you like: ${meal.cupboard}. These aren't in the price.`)),
        el("div", null, el("h3", null, "Steps"), el("ol", { class: "fit-steps" }, meal.steps.map((step) => el("li", null, step))),
          swapped.map(([from, to]) => el("p", { class: "fit-swapped" }, el("strong", null, `You swapped ${name(from).toLowerCase()} for ${name(to).toLowerCase()}. `), C.cookIt[to] || "Use it the same way."))),
        numbers && el("div", null, el("h3", null, "One portion for you"), el("p", null, `About ${round(values.kcal)} calories, ${round(values.protein)} g protein, ${round(values.carbs)} g carbohydrates, ${round(values.fat)} g fat and ${round(values.fiber)} g fiber.`)),
        el("details", { class: "fit-more" }, el("summary", null, "Swap a food"), el("p", { class: "hint" }, "Savings count the food you use. If you have to open a new package, this week's shopping can still cost more."), el("div", { class: "fit-sizes" }, meal.parts.map(swap))),
        picker));
    return card;
  };

  // ==================== MEALS ====================
  fit.food = (state) => {
    const a = state.answers, menu = state.menu, numbers = F.mayHaveNumbers(a);
    if (!menu) return [maker(state)];
    const look = K.lookAt(state, menu), checks = K.checkMenu(state, menu, look), bad = checks.filter((one) => !one.ok), need = K.needs(a), known = need && need !== "ask";
    const start = new Date(menu.at), budget = K.budgetFor(a, look.days), cost = K.costFor(look), usual = K.thrifty(a);
    const dayName = (i) => { const date = new Date(start); date.setDate(date.getDate() + i); return date.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" }); };
    const bar = (title, have, [low, high], unit) => el("div", { class: "fit-bar" }, el("div", null, el("strong", null, title), el("span", null, `${round(have)} ${unit}`)),
      el("div", { class: "fit-bar-line", role: "img", "aria-label": `${title}: ${round(have)} ${unit}, usual range ${round(low)} to ${round(high)}` }, el("i", { style: `left: ${low / high / 1.25 * 100}%; width: ${(high - low) / high / 1.25 * 100}%` }), el("b", { style: `left: ${Math.min(99, have / high / 1.25 * 100)}%` })), el("small", null, `Usual range ${round(low)} to ${round(high)} ${unit}`));
    return [
      budget > 0 && a.money < usual * 0.75 && care("Your budget is very small", `USDA estimates that a careful week of groceries for your household costs about $${usual}. We don't make the meals smaller to reach a number. In the United States, SNAP, WIC, school meals and food banks can help: call 211 or ask at school.`),
      el("section", { class: "panel stack" }, el("h2", null, bad.length ? "Checked, with something to look at" : "Checked before you see it"),
        el("ul", { class: "fit-checks" }, checks.map((one) => el("li", { class: one.ok ? null : "fit-check-open" }, icon(one.ok ? "circle-check" : "circle-alert", 20), el("p", null, el("strong", null, `${one.title}. `), one.text))))),
      tiles([["Whole plan", K.money(cost), look.days === 7 ? "full packages at the store" : "the food you use up"], ["One day", K.money(look.used / look.days), a.people > 1 ? `for ${a.people} people` : ""], ["One portion", K.money(look.used / look.persons / Math.max(1, look.items.length)), "on average"], ["Your budget", budget ? K.money(budget) : "Not set", budget ? (cost <= budget * 1.005 ? `${K.money(Math.max(0, budget - cost))} left` : `${K.money(cost - budget)} over`) : ""]]),
      el("div", { class: "columns" },
        el("section", { class: "panel stack" }, el("h2", null, K.styles[menu.style] === "Balanced" ? "Your meals" : `Your meals: ${K.styles[menu.style].toLowerCase()}`),
          menu.slots.map((slots, day) => el("div", { class: "fit-day" }, el("h3", null, dayName(day)), slots.map((_, k) => mealCard(state, look, day, k))))),
        el("div", { class: "stack-wide" },
          el("section", { class: "panel stack" }, el("h2", null, "Next step"), el("p", null, "Your shopping list is ready, sorted by the parts of the store."), el("div", { class: "row" }, MB.button({ label: "Open the shopping list", after: "arrow-right", href: "#/fitness/shopping" }))),
          maker(state),
          numbers && part("An average day in this plan", known ? [bar("Energy", look.day.kcal, need.energy, "kcal"), bar("Protein", look.day.protein, need.protein, "g"), bar("Carbohydrates", look.day.carbs, need.carbs, "g"), bar("Fat", look.day.fat, need.fat, "g"), bar("Fiber", look.day.fiber, [need.fiber, need.fiber * 1.6], "g")]
            : el("p", null, `About ${round(look.day.kcal)} calories, ${round(look.day.protein)} g protein and ${round(look.day.fiber)} g fiber for one person. Add your height and weight under "My answers" to see how that fits you.`),
            el("p", { class: "hint" }, "Estimates. You don't have to hit a number, and hunger counts more than a table. A single day outside the range doesn't matter.")),
          part("Eating around training", bullets(["1 to 3 hours before: a normal meal or a snack with carbohydrates, such as oats, rice, bread or fruit.", "Afterwards: your next normal meal with some protein is enough.", "Hungry? Eat more. Training uses energy, and too little food makes you weaker."])),
          part("Cook once, eat twice", bullets(["Cook a double amount of rice, beans, soup or chili, and freeze half.", "Wash and cut vegetables for two days at a time.", "Write the date on every box. Eat leftovers within 3 to 4 days."])),
          care("Keep it safe", ["Wash your hands, and use another board and knife for raw meat and fish.", "Cook chicken to 165°F (74°C), ground meat to 160°F (71°C) and fish to 145°F (63°C). No raw eggs.", a.avoid.length > 0 && "With an allergy, read every label. Recipes can't see brands or traces."].filter(Boolean))))
    ];
  };

  // ==================== SHOPPING ====================
  const aisles = ["Meat and protein", "Dairy", "Fruits", "Vegetables", "Grains", "Pantry items", "Other ingredients"];

  fit.shopping = (state) => {
    const a = state.answers, menu = state.menu;
    if (!menu) return [part("Your shopping list comes from your meals", el("p", null, "Make a meal plan first. The list then has everything for it, in the right amounts, with prices."), el("div", { class: "row" }, MB.button({ label: "Make a meal plan", href: "#/fitness/food" })))];
    const look = K.lookAt(state, menu), budget = K.budgetFor(a, look.days), paid = look.list.filter((item) => !item.home && !item.off), total = look.checkout, usual = K.thrifty(a);
    const flip = (list, id) => (list.includes(id) ? list.filter((one) => one !== id) : [...list, id]);
    const line = (item) => {
      const food = K.foods[item.id], got = menu.bought.includes(item.id), own = MB.input({ type: "number", inputmode: "decimal", min: 0, step: "0.01", value: state.prices[item.id] || "", class: "fit-short" });
      const options = K.swapOptions(state, item.id, item.grams).length > 0;
      const swap = el("select", { value: "", onchange: () => { state.menu = K.swapAll(state, menu, item.id, swap.value); save(state, `${name(item.id)} was swapped in all your meals`); } }, el("option", { value: "" }, "Choose…"));
      // The prices of all the other lists take a moment, so they are worked out only when somebody opens "Change"
      const fill = () => { if (swap.options.length === 1) MB.add(swap, K.listSwaps(state, menu, item.id).map((one) => el("option", { value: one.id }, `${name(one.id)}${one.saves > 0.05 ? `, list costs ${K.money(one.saves)} less` : one.saves < -0.05 ? `, list costs ${K.money(-one.saves)} more` : ""}`))); };
      return el("li", { class: got ? "fit-got" : null },
        el("label", null, el("input", { type: "checkbox", checked: got, onchange: () => { menu.bought = flip(menu.bought, item.id); save(state); } }), el("span", null, el("strong", null, food.name), el("small", null, `${item.packs} × ${food.pack[1]} · you need ${K.amount(item.id, item.grams)}`))),
        el("span", { class: "fit-price" }, K.money(item.price)),
        el("details", { ontoggle: fill }, el("summary", null, "Change"), el("div", { class: "stack" },
          el("div", { class: "row" }, MB.button({ label: "I have it at home", icon: "check", kind: "plain", small: true, onclick: () => { state.home = flip(state.home, item.id); save(state, "Moved to \"At home\""); } }), MB.button({ label: "Take it off the list", icon: "x", kind: "plain", small: true, onclick: () => { menu.off = flip(menu.off, item.id); save(state, "Taken off the list"); } })),
          options && MB.field({ label: "Use another food in all meals", input: swap }),
          el("form", { class: "row row-bottom", onsubmit: (event) => { event.preventDefault(); const value = Number(own.value); if (value > 0 && value < 1000) state.prices[item.id] = value; else delete state.prices[item.id]; save(state, value > 0 ? "Your price is used from now on" : "The average price is used again"); } }, MB.field({ label: `Price at your store, in dollars, for ${food.pack[1]}`, input: own }), MB.button({ label: "Use my price", kind: "plain", small: true, type: "submit" })),
          el("p", { class: "hint" }, K.priceNote(item.id, state), "."))));
    };
    const side = (title, items, words, act) => items.length > 0 && el("div", null, el("h3", null, title), el("ul", { class: "fit-side" }, items.map((item) => el("li", null, name(item.id), MB.button({ label: words, kind: "plain", small: true, onclick: () => { act(item.id); save(state); } })))));
    const text = () => ["Shopping list", ...aisles.map((aisle) => { const here = paid.filter((item) => K.foods[item.id].aisle === aisle); return here.length ? `\n${aisle}\n${here.map((item) => `- ${name(item.id)}: ${item.packs} × ${K.foods[item.id].pack[1]} (about ${K.money(item.price)})`).join("\n")}` : ""; }).filter(Boolean), `\nTogether about ${K.money(total)}. Average prices, your store can differ.`].join("\n");
    // Only foods that are nearly as good for you, and only the dearest things on the list
    const dearest = [...paid].sort((x, y) => y.price - x.price).slice(0, 8).map((item) => ({ item, best: K.listSwaps(state, menu, item.id).find((one) => K.density(one.id) >= K.density(item.id) * 0.75) })).filter(({ best }) => best?.saves >= 0.5).sort((x, y) => y.best.saves - x.best.saves).slice(0, 3);
    return [
      tiles([["At the checkout", K.money(total), `${paid.length} things, full packages`], ["Your budget", budget ? K.money(budget) : "Not set", budget ? `for ${MB.plural(look.days, "day")}` : ""], ["Remaining", budget ? (total <= budget ? K.money(budget - total) : `-${K.money(total - budget)}`) : "–", budget ? (total <= budget ? "still free" : "over your budget") : ""], ["Food you use up", K.money(look.used), "the rest stays in your kitchen"]]),
      el("div", { class: "columns" },
        el("section", { class: "panel stack" }, el("h2", null, "Shopping list"), el("p", { class: "hint" }, `Prices are averages from ${K.monthName(K.priceMonth)}${a.region && a.region !== "other" ? ", for your region where we have them" : " for US cities"}, not from your store. We can't see if a store has something. Put in your own prices to make the total right.`),
          aisles.map((aisle) => { const here = paid.filter((item) => K.foods[item.id].aisle === aisle); return here.length > 0 && el("div", { class: "fit-aisle" }, el("h3", null, aisle), el("ul", null, here.map(line))); }),
          side("At home already", look.list.filter((item) => item.home && !item.off), "I need it", (id) => { state.home = flip(state.home, id); }), side("Taken off", look.list.filter((item) => item.off), "Put it back", (id) => { menu.off = flip(menu.off, id); }),
          el("div", { class: "row" }, MB.button({ label: "Copy the list as text", icon: "copy", kind: "plain", small: true, onclick: async () => MB.toast(await MB.copyText(text()) ? "Copied" : "It couldn't be copied.") }))),
        el("div", { class: "stack-wide" },
          part("Your food budget", el("dl", { class: "fit-real fit-sums" }, [["A day", K.money(look.used / look.days)], ["A week", K.money(look.used / look.days * 7)], ["A month", K.money(look.used / look.days * 30.4)], ["A meal for everybody", K.money(look.used / Math.max(1, look.items.length))], ["A portion", K.money(look.used / look.persons / Math.max(1, look.items.length))]].map(([title, value]) => el("div", null, el("dt", null, title), el("dd", null, value)))),
            el("p", { class: "hint" }, `Worked out from the food you use up. For comparison: USDA says a careful week for a household like yours costs about $${usual}.`),
            el("div", { class: "row" }, MB.button({ label: "Change my budget", icon: "pencil", kind: "plain", small: true, onclick: async () => {
              const form = await MB.askForm({ title: "Your grocery budget", yes: "Save", fields: [{ name: "money", label: `Dollars a week, for ${MB.plural(a.people, "person", "people")}`, inputmode: "decimal", value: a.money ? String(Math.round(a.money * 100) / 100) : "", max: 7 }], check: ({ money }) => (money && !(Number(money) >= 0 && Number(money) <= 3000) ? "Write a number, for example 60." : "") });
              if (form) { a.money = Number(form.money) || 0; save(state, "Budget saved"); }
            } }))),
          dearest.length > 0 && part("Where you could save", el("ul", { class: "fit-side" }, dearest.map(({ item, best }) => el("li", null, el("span", null, `${name(best.id)} instead of ${name(item.id).toLowerCase()}: about ${K.money(best.saves)} less`), MB.button({ label: "Swap", kind: "plain", small: true, onclick: () => { state.menu = K.swapAll(state, menu, item.id, best.id); save(state, "Swapped in all your meals"); } }))))),
          part("Shopping tips", bullets(["Compare the price per ounce or per pound on the shelf, not the price of the package.", "Store brands are usually the same food for less.", "Frozen fruit and vegetables are as nutritious as fresh ones, and nothing goes bad.", a.bulk || a.shops.includes("warehouse") ? "Big bags of oats, rice, beans and lentils pay off, because they keep for months." : "Dry beans and lentils cost about half of canned ones, if you have time to cook them.", a.shops.includes("market") ? "Go to the farmers' market shortly before it closes. Many stands take SNAP, some even double it." : "Buy fruit and vegetables that are in season.", !a.kitchen.includes("freezer") && "Without a freezer, shop for meat and fish twice a week."].filter(Boolean)))))
    ];
  };
})();
