// questions.js = the six short steps of questions in Health and Fitness. Every step says why it asks.
// Only the age, one goal and two training days are needed. Everything else has a sensible answer already.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB, F = MB.fitness, D = MB.fitnessData, fit = MB.fit;
  const { choose, care, bullets, honestCards } = fit;

  const words = fit.words = {
    experience: [["new", "I'm new", "Or I'm starting again after a long break"], ["some", "Some", "On and off for about half a year"], ["regular", "Regular", "Every week for a year or longer"]],
    activity: [["low", "Mostly sitting", ""], ["middle", "On my feet part of the day", ""], ["high", "Moving most of the day", "Physical work or lots of sport"]],
    minutes: [[15, "15 minutes", ""], [25, "25 minutes", ""], [40, "40 minutes", ""], [55, "55 minutes", ""]],
    gear: [["pack", "Backpack to fill", "With books or water bottles"], ["band", "Exercise band", ""], ["dumbbell", "Dumbbells", ""], ["bar", "Pull-up bar", ""], ["bike", "Bicycle", ""], ["gym", "A gym with machines", ""]],
    spare: [["knees", "Knees", ""], ["back", "Lower back", ""], ["shoulders", "Shoulders", ""], ["wrists", "Wrists", ""], ["jumping", "No jumping", "Because of joints or neighbors"]],
    sleep: [["under6", "Under 6 hours", ""], ["6to7", "6 to 7 hours", ""], ["7to8", "7 to 8 hours", ""], ["8to9", "8 to 9 hours", ""], ["over9", "More than 9", ""]],
    morning: [["fresh", "Fresh", ""], ["okay", "Okay", ""], ["tired", "Tired or sore", ""]],
    fit: [
      ["strength", "Carrying a full shopping bag up the stairs is ...", ["Hard", "Okay", "Easy"]], ["breath", "After 10 minutes of fast walking I'm ...", ["Out of breath", "A bit warm", "Not tired at all"]],
      ["bend", "Bending forward with nearly straight legs, my hands reach ...", ["My knees or less", "My shins", "My feet or the floor"]], ["balance", "Standing on one leg beside a wall is ...", ["Wobbly", "Okay for a while", "Easy"]]],
    diet: [["all", "I eat everything", ""], ["nopork", "No pork", ""], ["nobeef", "No beef", ""], ["pescatarian", "Fish, but no meat", ""], ["vegetarian", "Vegetarian", ""], ["vegan", "Vegan", ""]],
    avoid: [["dairy", "Milk products", ""], ["gluten", "Wheat or gluten", ""], ["egg", "Eggs", ""], ["nuts", "Nuts and peanuts", ""], ["fish", "Fish", ""], ["shellfish", "Shellfish", ""], ["soy", "Soy", ""], ["sesame", "Sesame", ""]],
    meals: [[3, "3 meals", ""], [4, "3 meals and a snack", ""], [5, "3 meals and 2 snacks", ""]], cookTime: [[15, "15 minutes", ""], [30, "30 minutes", ""], [45, "45 minutes", ""], [120, "I like to cook", ""]],
    skill: [["new", "I'm new to it", ""], ["some", "The basics", ""], ["regular", "I cook a lot", ""]],
    kitchen: [["stove", "Stove", ""], ["oven", "Oven", ""], ["microwave", "Microwave", ""], ["fridge", "Fridge", ""], ["freezer", "Freezer", ""]],
    budget: [["tight", "As cheap as possible", ""], ["middle", "Mostly cheap, sometimes more", ""], ["free", "Price isn't so important", ""]],
    shops: [["super", "Supermarket", ""], ["discount", "Discount store", ""], ["warehouse", "Warehouse club", ""], ["market", "Farmers' market", ""], ["corner", "Small store nearby", ""]],
    region: [["", "I'd rather not say", ""], ["ne", "US, Northeast", ""], ["mw", "US, Midwest", ""], ["so", "US, South", ""], ["we", "US, West", ""], ["other", "Another country", ""]]
  };

  fit.questions = (box, state) => {
    const a = F.tidy(state || { answers: { age: 1 } }).answers; // a complete set of answers to begin with
    if (!state) { a.age = 0; a.days = [0, 2, 4]; }
    const problem = el("p", { class: "form-problem", role: "alert" });
    const wrong = (text) => { problem.textContent = text; };
    const ask = (key, legend, more = {}) => choose({ legend, value: a[key], options: words[key], onchange: (picked) => { a[key] = picked; problem.textContent = ""; }, ...more });
    const typed = (key, label, hint, example) => { const input = MB.input({ value: a[key], max: 200, placeholder: example, oninput: () => { a[key] = input.value; } }); return MB.field({ label, hint, input }); };
    const steps = () => (F.groupOf(a.age || 30) === "child" ? 1 : 6);

    const show = (number, title, why, inside, next, back) => {
      const heading = el("h2", { tabindex: "-1" }, title), last = number === steps();
      problem.textContent = "";
      MB.fill(box, el("p", { class: "quiz-count" }, `Step ${number} of 6`), heading, el("p", { class: "hint" }, why), inside, problem,
        el("div", { class: "row" }, back && MB.button({ label: "Back", icon: "arrow-left", kind: "plain", onclick: back }), MB.button({ label: last ? "Make my plan" : "Next", after: "arrow-right", onclick: next }),
          state && !last && number > 1 && MB.button({ label: "Save and finish", icon: "check", kind: "plain", onclick: () => (number === 2 && !a.goals.length ? wrong("Choose at least one goal.") : number === 3 && a.days.length < 2 ? wrong("Choose at least 2 days.") : finish()) })));
      if (number > 1 || box.dataset.used) { heading.focus({ preventScroll: true }); if (box.getBoundingClientRect().top < 0) box.scrollIntoView({ block: "start" }); }
      box.dataset.used = "yes";
    };

    // ---------- 1 ----------
    const aboutYou = () => {
      const age = MB.input({ type: "number", value: a.age || "", min: 6, max: 100, inputmode: "numeric", class: "fit-short" });
      const cleared = el("div");
      const showCleared = () => MB.fill(cleared, F.mustAsk({ ...a, cleared: false }) && choose({ legend: "Has a doctor or physical therapist told you that you may exercise with this?", value: a.cleared ? "yes" : "no", options: [["no", "No, or not yet", ""], ["yes", "Yes, they said it's okay", ""]], onchange: (picked) => { a.cleared = picked === "yes"; } }));
      showCleared();
      show(1, "About you", "Your age and health decide what's safe. We ask nothing here that we don't use.", [
        MB.field({ label: "How old are you?", hint: "The plan is different for children, teens, adults and older people.", input: age }),
        choose({ legend: "Is any of this true for you?", hint: "Leave it empty if nothing fits.", wide: true, many: true, value: a.health, options: D.health.map((one) => [one.id, one.words]), onchange: (picked) => { a.health = picked; showCleared(); } }),
        cleared, ask("region", "Where do you live?", { hint: "Only for food prices. We have prices for the US and its four regions." })
      ], () => {
        const years = Math.floor(Number(age.value));
        if (!(years >= 6 && years <= 100)) { wrong("Write your age as a number, from 6 to 100."); age.focus(); return; }
        a.age = years;
        if (F.mustAsk(a)) doctorFirst(); else if (F.groupOf(a.age) === "child") finish(); else goals();
      });
    };

    const doctorFirst = () => {
      const heading = el("h2", { tabindex: "-1" }, "Talk to a doctor first");
      MB.fill(box, heading,
        el("p", null, "With what you chose, a plan from a web page could harm you. A doctor or physical therapist can tell you what's safe, and many people can train well after that."),
        el("div", null, el("h3", null, "Questions you can take with you"), bullets(["Which kinds of movement are safe for me now, and which are not?", "How hard may I train? How do I notice that it's too much?", "Should somebody be with me at the beginning?", "When do we look at it again?"])),
        care("Get help at once", "Chest pain, trouble breathing or fainting right now is an emergency. In the United States, call 911.", true),
        el("p", { class: "hint" }, "We saved nothing. Come back when you have your answer."),
        el("div", { class: "row" }, MB.button({ label: "Back", icon: "arrow-left", kind: "plain", onclick: aboutYou })));
      heading.focus({ preventScroll: true }); box.scrollIntoView({ block: "start" });
    };

    // ---------- 2 ----------
    const goals = () => {
      const answer = el("div", { class: "stack", "aria-live": "polite" });
      let wait;
      const read = () => {
        const wish = F.readWish(a.words), fresh = wish.goals.filter((goal) => !a.goals.includes(goal.id)).slice(0, 3);
        MB.fill(answer, honestCards(wish.honest), a.words.trim().length > 3 && fresh.length > 0 && el("p", null, "These goals fit your words: ", el("strong", null, fresh.map((goal) => goal.title).join(", ")), "."));
      };
      const wish = MB.input({ type: "textarea", value: a.words, max: 300, rows: 3, placeholder: "For example: climb the stairs without a break, do my first push-up", oninput: () => { a.words = wish.value; clearTimeout(wait); wait = setTimeout(read, 500); } });
      // One question in three groups. Together at most 4 goals.
      const groups = D.goalGroups.map(([title, ids]) => {
        let mine = a.goals.filter((id) => ids.includes(id));
        const question = choose({ legend: title, wide: true, many: true, value: mine, options: ids.map((id) => D.goals.find((goal) => goal.id === id)).map((goal) => [goal.id, goal.title, goal.more]), onchange: (picked) => {
          const others = a.goals.filter((id) => !ids.includes(id));
          if (picked.length > mine.length && others.length + picked.length > 4) { const extra = picked.find((id) => !mine.includes(id)); MB.toast("Choose up to 4. Remove one first.", "bad"); picked.splice(picked.indexOf(extra), 1); question.querySelectorAll("input")[ids.indexOf(extra)].checked = false; }
          mine = [...picked]; a.goals = [...others, ...picked]; problem.textContent = ""; read();
        } });
        return question;
      });
      show(2, "What do you want to be able to do?", "The training plan follows these goals. Choose 1 to 4.", [
        groups, choose({ legend: "And with food?", hint: "As many as you like, or none.", wide: true, many: true, value: a.foodGoals, options: D.foodGoals, onchange: (picked) => { a.foodGoals = picked; } }),
        MB.field({ label: "In your own words, if you like", hint: "Write what your body should be able to do. You get an honest answer about what's realistic.", input: wish }), answer
      ], () => {
        if (!a.goals.length) a.goals = F.readWish(a.words).goals.slice(0, 3).map((goal) => goal.id);
        if (!a.goals.length) return wrong("Choose at least one goal from the lists.");
        life();
      }, aboutYou);
      read();
    };

    // ---------- 3 ----------
    const life = () => show(3, "Your week", "So the plan fits into your life, with enough rest.", [
      ask("experience", "How much experience do you have with training?"), ask("activity", "How much do you move on a normal day?"),
      choose({ legend: "On which days can you train?", hint: "Choose at least 2. Days with a break between them work best.", many: true, value: a.days, options: F.dayNames.map((name, i) => [i, name]), onchange: (picked) => { a.days = [...picked].sort(); problem.textContent = ""; } }),
      ask("minutes", "How long is one session?"), ask("sleep", "How long do you usually sleep?"), ask("morning", "How do you feel on most mornings?")
    ], () => (a.days.length < 2 ? wrong("Choose at least 2 days.") : body()), goals);

    // ---------- 4 ----------
    const body = () => show(4, "Your body and your equipment", "This sets where you start. Guess, there's nothing to test.", [
      words.fit.map(([id, legend, options]) => choose({ legend, value: a.fit[id], options: ["low", "middle", "high"].map((level, i) => [level, options[i], ""]), onchange: (picked) => { a.fit[id] = picked; } })),
      ask("spare", "Should the plan go easy on something?", { many: true, hint: "For example after an old injury. You don't have to say why." }),
      ask("gear", "What do you have?", { many: true, hint: "Leave it empty if you have nothing. A chair, a wall and a towel are enough." }),
      choose({ legend: "What do you like doing?", many: true, value: a.enjoys, options: D.cardio.map((one) => [one.id, one.name, ""]), onchange: (picked) => { a.enjoys = picked; } })
    ], () => food(), life);

    // ---------- 5 ----------
    let units = "us";
    const numbers = () => {
      const tall = MB.input({ type: "number", inputmode: "decimal" }), tall2 = MB.input({ type: "number", inputmode: "decimal" }), heavy = MB.input({ type: "number", inputmode: "decimal" }), sizes = el("div", { class: "fit-sizes" });
      const round = (value) => (value ? String(Math.round(value * 10) / 10) : "");
      const fill = () => {
        if (units === "us") { const inches = a.cm ? Math.round(a.cm / 2.54) : 0; tall.value = inches ? Math.floor(inches / 12) : ""; tall2.value = inches ? inches % 12 : ""; heavy.value = a.kg ? round(a.kg / 0.45359) : ""; } else { tall.value = round(a.cm); heavy.value = round(a.kg); }
        MB.fill(sizes, units === "us" ? [MB.field({ label: "Height, feet", input: tall }), MB.field({ label: "Height, inches", input: tall2 }), MB.field({ label: "Weight, pounds", input: heavy })] : [MB.field({ label: "Height, cm", input: tall }), MB.field({ label: "Weight, kg", input: heavy })]);
      };
      const read = () => { a.cm = units === "us" ? (Number(tall.value) * 12 + Number(tall2.value || 0)) * 2.54 || null : Number(tall.value) || null; a.kg = (units === "us" ? Number(heavy.value) * 0.45359 : Number(heavy.value)) || null; problem.textContent = ""; };
      for (const input of [tall, tall2, heavy]) input.addEventListener("input", read);
      fill();
      return el("details", { class: "fit-more", open: Boolean(a.cm) }, el("summary", null, "Work out my energy, protein and more (you don't have to)"), el("div", { class: "stack" },
        el("p", { class: "hint" }, "The formula needs your height, weight and age. It shows how much an adult like you needs to keep going, never how to lose weight. Skip it if numbers about food don't do you good. To remove your numbers later, empty the boxes."),
        choose({ legend: "Units", value: units, options: [["us", "Feet and pounds", ""], ["metric", "Centimeters and kilograms", ""]], onchange: (picked) => { units = picked; fill(); } }), sizes,
        choose({ legend: "Which version of the formula?", hint: "The daily amounts of iron and other nutrients differ as well. Without an answer you get a wider range.", value: a.sex, options: [["", "No answer", ""], ["f", "Female", ""], ["m", "Male", ""]], onchange: (picked) => { a.sex = picked; } })));
    };
    const food = () => show(5, "Food", "So the meals fit your taste, your allergies and your kitchen.", [
      ask("diet", "How do you eat?"), ask("avoid", "Do you have to avoid something?", { many: true, hint: "With an allergy, always read the label too. This page can't check brands or traces." }),
      el("div", { class: "fit-sizes" }, typed("dislike", "Foods you don't like", "", "For example: tuna, cabbage"), typed("likes", "Foods you like", "", "For example: beans, chicken, mango")),
      ask("meals", "How many meals a day?"), ask("cookTime", "How long may cooking take?"), ask("skill", "How well can you cook?"), ask("kitchen", "What's in your kitchen?", { many: true }), F.mayHaveNumbers(a) && numbers()
    ], () => {
      if ((a.cm || a.kg) && MB.food.needs(a) === null && F.mayHaveNumbers(a)) return wrong("Check your height and weight, or leave both empty.");
      money();
    }, body);

    // ---------- 6 ----------
    const money = () => {
      let month = false;
      const sum = MB.input({ type: "number", inputmode: "decimal", min: 0, value: a.money || "", class: "fit-short" }), people = MB.input({ type: "number", inputmode: "numeric", min: 1, max: 10, value: a.people, class: "fit-short" });
      const read = () => { a.money = Math.max(0, Number(sum.value) || 0) / (month ? 4.333 : 1); };
      sum.addEventListener("input", read);
      show(6, "Money for food", "The meal plan and the shopping list try to stay inside your budget.", [
        el("div", { class: "fit-sizes" }, MB.field({ label: "How many people do you cook for, with you?", input: people }), MB.field({ label: "Grocery budget in dollars, for all of them", hint: "Leave it empty if you don't know.", input: sum })),
        choose({ legend: "This budget is for", value: "week", options: [["week", "a week", ""], ["month", "a month", ""]], onchange: (picked) => { month = picked === "month"; read(); } }),
        ask("budget", "How important is the price?"), ask("shops", "Where do you shop?", { many: true, hint: "We can't see what a store has or charges today. It only changes the tips." }),
        choose({ legend: "Do you buy big packages?", value: a.bulk ? "yes" : "no", options: [["no", "Rarely", ""], ["yes", "Yes, and I have room for them", ""]], onchange: (picked) => { a.bulk = picked === "yes"; } })
      ], () => {
        const count = Math.round(Number(people.value));
        if (!(count >= 1 && count <= 10)) return wrong("Write a number of people from 1 to 10.");
        a.people = count; finish();
      }, food);
    };

    const finish = () => {
      if (F.groupOf(a.age) === "child") a.goals = a.goals.length ? a.goals : ["balanced"];
      const same = state && state.answers.experience === a.experience && F.groupOf(state.answers.age) === F.groupOf(a.age) && F.gentle(state.answers) === F.gentle(a);
      // Tired mornings or little sleep: the first week starts softer
      const tired = a.morning === "tired" || !F.sleepsEnough(a.age, a.sleep);
      const saved = F.tidy({ ...(state || {}), answers: a, swaps: {}, ...(same ? {} : { madeAt: Date.now(), step: 0, good: 0, easy: tired && a.experience !== "new" }) });
      // Meals that no longer fit the answers would be dangerous with an allergy, so the meal plan is made again
      saved.menu = F.groupOf(a.age) === "child" ? null : MB.food.makeMenu(saved, { days: saved.menu?.days || 7, style: saved.menu?.style || "" });
      if (!F.save(saved)) return;
      MB.toast("Your plan is ready");
      MB.go("#/fitness");
    };
    aboutYou();
  };
})();
