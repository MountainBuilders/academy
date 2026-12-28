// fitness.js = the Fitness Planner page: four steps of questions, then a plan for training and food that changes with every check-in.
// The rules are in js/services/fitness.js, the exercises and foods in js/content/fitness-data.js.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;
  const F = MB.fitness, D = MB.fitnessData;
  const out = (href, words) => el("a", { href, target: "_blank", rel: "noopener" }, words);
  const part = (title, ...inside) => el("section", { class: "panel stack" }, el("h2", null, title), inside);
  const bullets = (lines) => el("ul", { class: "fit-list" }, lines.map((line) => el("li", null, line)));
  // A box for things that matter for safety. strong = red, for danger
  const care = (title, lines, strong) => el("div", { class: strong ? "fit-care fit-danger" : "fit-care", role: strong ? "alert" : null }, icon(strong ? "triangle-alert" : "shield", 22),
    el("div", null, el("strong", null, title), [lines].flat().map((line) => el("p", null, line))));
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

  // ==================== QUESTIONS WITH ANSWERS TO CLICK ====================
  // options: [id, words, small words]. many = more than one answer. most = the highest number of answers.
  let groupNumber = 0;
  const choose = ({ legend, hint, options, value, many, most, wide, onchange }) => {
    const name = `fit-${++groupNumber}`;
    let picked = many ? [...value] : value;
    const boxes = options.map(([id, words, more]) => {
      const box = el("input", { type: many ? "checkbox" : "radio", name, checked: many ? picked.includes(id) : picked === id, onchange: () => {
        if (!many) picked = id;
        else if (box.checked && most && picked.length >= most) { box.checked = false; MB.toast(`Choose up to ${most}. Remove one first.`, "bad"); return; }
        else picked = box.checked ? [...picked, id] : picked.filter((one) => one !== id);
        onchange(picked);
      } });
      return el("label", { class: "fit-choice" }, box, el("span", null, el("span", null, words), more && el("small", null, more)));
    });
    return el("fieldset", { class: "fit-question" }, el("legend", null, legend), hint && el("p", { class: "hint" }, hint), el("div", { class: wide ? "fit-choices fit-choices-wide" : "fit-choices" }, boxes));
  };

  const words = {
    experience: [["new", "I'm new", "Or I'm starting again after a long break"], ["some", "Some", "On and off for about half a year"], ["regular", "Regular", "Every week for a year or longer"]],
    activity: [["low", "Mostly sitting", ""], ["middle", "On my feet part of the day", ""], ["high", "Moving most of the day", "Physical work or lots of sport"]],
    minutes: [[15, "15 minutes", ""], [25, "25 minutes", ""], [40, "40 minutes", ""], [55, "55 minutes", ""]],
    gear: [["pack", "Backpack to fill", "With books or water bottles"], ["band", "Exercise band", ""], ["dumbbell", "Dumbbells", ""], ["bar", "Pull-up bar", ""], ["bike", "Bicycle", ""], ["gym", "A gym with machines", ""]],
    spare: [["knees", "Knees", ""], ["back", "Lower back", ""], ["shoulders", "Shoulders", ""], ["wrists", "Wrists", ""], ["jumping", "No jumping", "Because of joints or neighbors"]],
    sleep: [["under6", "Under 6 hours", ""], ["6to7", "6 to 7 hours", ""], ["7to8", "7 to 8 hours", ""], ["8to9", "8 to 9 hours", ""], ["over9", "More than 9", ""]],
    morning: [["fresh", "Fresh", ""], ["okay", "Okay", ""], ["tired", "Tired or sore", ""]],
    diet: [["all", "I eat everything", ""], ["nopork", "No pork", ""], ["vegetarian", "Vegetarian", ""], ["vegan", "Vegan", ""]],
    avoid: [["dairy", "Milk products", ""], ["gluten", "Gluten", ""], ["egg", "Eggs", ""], ["nuts", "Nuts and peanuts", ""], ["fish", "Fish", ""], ["soy", "Soy", ""], ["sesame", "Sesame", ""]],
    budget: [["tight", "Tight", "Only cheap foods, and leftovers"], ["middle", "Medium", "Mostly cheap, sometimes more"], ["free", "Flexible", ""]]
  };
  const sessionIcons = { strength: "hammer", cardio: "gauge", agility: "zap", mobility: "compass" };

  // Honest answers to a wish in the student's own words
  const honestCards = (rules) => rules.map((rule) => el("div", { class: "fit-honest" }, el("strong", null, rule.title), el("p", null, rule.text), el("p", null, el("b", null, "Instead: "), rule.instead),
    rule.id === "hurt" && helpline()));
  const helpline = () => el("p", null, "In the United States, the National Alliance for Eating Disorders has a free helpline: 1-866-662-1235, on weekdays. ", out("https://www.allianceforeatingdisorders.com/", "Their website"), ". In an emergency, call 911.");

  // ==================== THE FOUR STEPS ====================
  const questions = (box, state) => {
    const a = state ? { ...structuredClone(state.answers) } : { age: 0, health: [], cleared: false, goals: [], words: "", experience: "new", activity: "low", days: [0, 2, 4], minutes: 25, gear: [], spare: [], sleep: "7to8", morning: "okay", diet: "all", avoid: [], dislike: "", budget: "middle", energy: null, protein: null };
    const problem = el("p", { class: "form-problem", role: "alert" });
    const show = (number, title, inside, next, back, label = "Next") => {
      const heading = el("h2", { tabindex: "-1" }, title);
      problem.textContent = "";
      MB.fill(box, el("p", { class: "quiz-count" }, `Step ${number} of 4`), heading, inside, problem,
        el("div", { class: "row" }, back && MB.button({ label: "Back", icon: "arrow-left", kind: "plain", onclick: back }), MB.button({ label, after: "arrow-right", onclick: next })));
      if (number > 1 || box.dataset.used) { heading.focus({ preventScroll: true }); if (box.getBoundingClientRect().top < 0) box.scrollIntoView({ block: "start" }); }
      box.dataset.used = "yes";
    };
    const wrong = (text) => { problem.textContent = text; };

    const aboutYou = () => {
      const age = MB.input({ type: "number", value: a.age || "", min: 6, max: 100, inputmode: "numeric", class: "fit-short" });
      const cleared = el("div");
      const showCleared = () => MB.fill(cleared, F.mustAsk({ ...a, cleared: false }) && choose({ legend: "Has a doctor or physical therapist told you that you may exercise with this?", value: a.cleared ? "yes" : "no", options: [["no", "No, or not yet", ""], ["yes", "Yes, they said it's okay", ""]], onchange: (picked) => { a.cleared = picked === "yes"; } }));
      showCleared();
      show(1, "About you", [
        MB.field({ label: "How old are you?", hint: "The plan is different for children, teens, adults and older people.", input: age }),
        choose({ legend: "Is any of this true for you?", hint: "Leave it empty if nothing fits. Your answers stay in this browser.", wide: true, many: true, value: a.health, options: D.health.map((one) => [one.id, one.words]), onchange: (picked) => { a.health = picked; showCleared(); } }),
        cleared
      ], () => {
        const years = Math.floor(Number(age.value));
        if (!(years >= 6 && years <= 100)) { wrong("Write your age as a number, from 6 to 100."); age.focus(); return; }
        a.age = years;
        if (!F.mayHaveNumbers(a)) a.energy = a.protein = null; // no numbers for people under 18 or with a health question
        if (F.mustAsk(a)) doctorFirst();
        else if (F.groupOf(a.age) === "child") finish();
        else goals();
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

    const goals = () => {
      const answer = el("div", { class: "stack", "aria-live": "polite" });
      let wait;
      const read = () => {
        const wish = F.readWish(a.words), fresh = wish.goals.filter((goal) => !a.goals.includes(goal.id)).slice(0, 3);
        MB.fill(answer, honestCards(wish.honest), a.words.trim().length > 3 && fresh.length > 0 && el("p", null, "These goals fit your words: ", el("strong", null, fresh.map((goal) => goal.title).join(", ")), "."));
      };
      const wish = MB.input({ type: "textarea", value: a.words, max: 300, rows: 3, placeholder: "For example: climb the stairs without a break, do my first push-up", oninput: () => { a.words = wish.value; clearTimeout(wait); wait = setTimeout(read, 500); } });
      show(2, "What do you want to be able to do?", [
        choose({ legend: "Choose 1 to 3 goals", hint: "The plan follows all of them.", wide: true, many: true, most: 3, value: a.goals, options: D.goals.map((goal) => [goal.id, goal.title, goal.more]), onchange: (picked) => { a.goals = picked; problem.textContent = ""; read(); } }),
        MB.field({ label: "In your own words, if you like", hint: "Write what your body should be able to do. You get an honest answer about what's realistic.", input: wish }), answer
      ], () => {
        if (!a.goals.length) a.goals = F.readWish(a.words).goals.slice(0, 3).map((goal) => goal.id);
        if (!a.goals.length) return wrong("Choose at least one goal from the list.");
        training();
      }, aboutYou);
      read();
    };

    const training = () => show(3, "Your week and your training", [
      choose({ legend: "How much experience do you have with training?", value: a.experience, options: words.experience, onchange: (picked) => { a.experience = picked; } }),
      choose({ legend: "How much do you move on a normal day?", value: a.activity, options: words.activity, onchange: (picked) => { a.activity = picked; } }),
      choose({ legend: "On which days can you train?", hint: "Choose at least 2. Days with a break between them work best.", many: true, value: a.days, options: F.dayNames.map((name, i) => [i, name]), onchange: (picked) => { a.days = [...picked].sort(); problem.textContent = ""; } }),
      choose({ legend: "How long is one session?", value: a.minutes, options: words.minutes, onchange: (picked) => { a.minutes = picked; } }),
      choose({ legend: "What do you have?", hint: "Leave it empty if you have nothing. A chair, a wall and a towel are enough.", many: true, value: a.gear, options: words.gear, onchange: (picked) => { a.gear = picked; } }),
      choose({ legend: "Should the plan go easy on something?", many: true, value: a.spare, options: words.spare, onchange: (picked) => { a.spare = picked; } }),
      choose({ legend: "How long do you usually sleep?", value: a.sleep, options: words.sleep, onchange: (picked) => { a.sleep = picked; } }),
      choose({ legend: "How do you feel on most mornings?", value: a.morning, options: words.morning, onchange: (picked) => { a.morning = picked; } })
    ], () => (a.days.length < 2 ? wrong("Choose at least 2 days.") : food()), goals);

    const food = () => {
      const dislike = MB.input({ value: a.dislike, max: 200, placeholder: "For example: tuna, cabbage", oninput: () => { a.dislike = dislike.value; } });
      let units = "us", sex = "";
      const tall = MB.input({ type: "number", inputmode: "decimal" }), tall2 = MB.input({ type: "number", inputmode: "decimal" }), heavy = MB.input({ type: "number", inputmode: "decimal" });
      const sizes = el("div", { class: "fit-sizes" });
      const showSizes = () => MB.fill(sizes, units === "us" ? [MB.field({ label: "Height, feet", input: tall }), MB.field({ label: "Height, inches", input: tall2 }), MB.field({ label: "Weight, pounds", input: heavy })] : [MB.field({ label: "Height, cm", input: tall }), MB.field({ label: "Weight, kg", input: heavy })]);
      showSizes();
      show(4, "Food", [
        choose({ legend: "How do you eat?", value: a.diet, options: words.diet, onchange: (picked) => { a.diet = picked; } }),
        choose({ legend: "Do you have to avoid something?", hint: "With an allergy, always read the label too. This planner can't check brands or traces.", many: true, value: a.avoid, options: words.avoid, onchange: (picked) => { a.avoid = picked; } }),
        MB.field({ label: "Foods you don't like", input: dislike }),
        choose({ legend: "How much money is there for groceries?", value: a.budget, options: words.budget, onchange: (picked) => { a.budget = picked; } }),
        F.mayHaveNumbers(a) && el("details", { class: "fit-more" }, el("summary", null, "Show me an estimate of energy and protein (you don't have to)"),
          el("div", { class: "stack" },
            el("p", { class: "hint" }, "It shows roughly how much an adult like you needs to keep going, and never how to lose weight. Skip it if numbers about food don't do you good. Your height and weight aren't saved, only the result."),
            choose({ legend: "Units", value: units, options: [["us", "Feet and pounds", ""], ["metric", "Centimeters and kilograms", ""]], onchange: (picked) => { units = picked; tall.value = tall2.value = heavy.value = ""; showSizes(); } }), sizes,
            choose({ legend: "The formula has two versions", hint: "\"Both\" gives a wider range.", value: sex, options: [["", "Both", ""], ["f", "Female", ""], ["m", "Male", ""]], onchange: (picked) => { sex = picked; } })))
      ], () => {
        if (F.mayHaveNumbers(a) && (tall.value || heavy.value)) {
          const size = units === "us" ? { cm: (Number(tall.value) * 12 + Number(tall2.value || 0)) * 2.54, kg: Number(heavy.value) * 0.45359, sex } : { cm: Number(tall.value), kg: Number(heavy.value), sex };
          const result = F.estimate(a, size);
          if (!result) return wrong("Check your height and weight, or leave both empty.");
          a.energy = result === "ask" ? null : result.energy;
          a.protein = result === "ask" ? null : result.protein;
          if (result === "ask") MB.toast("This formula isn't reliable for you. A doctor or dietitian can give you better numbers.", "bad");
        }
        finish();
      }, training, "Make my plan");
    };

    const finish = () => {
      if (F.groupOf(a.age) === "child") a.goals = a.goals.length ? a.goals : ["balanced"];
      const same = state && state.answers.experience === a.experience && F.groupOf(state.answers.age) === F.groupOf(a.age) && F.gentle(state.answers) === F.gentle(a);
      // Tired mornings or little sleep: the first week starts softer
      const tired = a.morning === "tired" || !F.sleepsEnough(a.age, a.sleep);
      const saved = F.tidy(same ? { ...state, answers: a, swaps: {} } : { answers: a, madeAt: Date.now(), step: 0, easy: tired && a.experience !== "new", weeks: state?.weeks || [] });
      if (!F.save(saved)) return;
      MB.toast("Your plan is ready");
      MB.go("#/fitness");
    };
    aboutYou();
  };

  // ==================== THIS WEEK ====================
  const setLine = (item) => `${item.sets} × ${item.text}`;
  const restWords = (seconds) => (seconds >= 120 ? "2 to 3 minutes" : seconds >= 60 ? "1 to 1½ minutes" : "about 45 seconds");

  const sessionCard = (state, session, open) => {
    const exercise = (item) => {
      const pick = item.others.length > 0 && el("select", { "aria-label": `Another exercise instead of ${item.one.name}`, value: "", onchange: () => { state.swaps[item.slot] = pick.value; F.save(state); MB.refresh(); MB.toast("Exercise changed"); } },
        el("option", { value: "" }, "Change it…"), item.others.map((one) => el("option", { value: one.id }, `${one.name}${one.level < item.one.level ? " (easier)" : ""}`)));
      return el("li", { class: "fit-exercise" },
        el("div", { class: "fit-exercise-head" }, el("strong", null, item.one.name), el("span", { class: "fit-amount" }, setLine(item))),
        el("p", null, item.one.how), el("p", { class: "hint" }, item.one.care, ` Rest ${restWords(item.rest)}.`), pick);
    };
    const move = (one) => el("li", { class: "fit-exercise" }, el("strong", null, one.name), el("p", null, one.how));
    const ways = (list) => el("p", null, "Choose one: ", list.map((one, i) => [i > 0 && ", ", el("span", { title: one.how }, one.name.toLowerCase())]), ".");
    return el("details", { class: "fit-session", open }, el("summary", null, icon(sessionIcons[session.kind], 22), el("span", null, el("strong", null, session.dayName), el("span", null, session.title)), el("small", null, `about ${session.minutes} min`)),
      el("div", { class: "stack" },
        el("div", null, el("h3", null, "Warm-up"), bullets(session.warmup)),
        session.exercises && el("div", null, el("h3", null, "Exercises"), el("ol", { class: "fit-exercises" }, session.exercises.map(exercise))),
        session.kind === "cardio" && el("div", null, el("h3", null, "Main part"), el("p", null, session.text), ways(session.ways)),
        session.drills && el("div", null, el("h3", null, "Drills"), el("p", null, session.text), el("ol", { class: "fit-exercises" }, session.drills.map(move)), session.easy > 0 && el("p", null, `Then ${session.easy} easy minutes: `, session.ways.slice(0, 3).map((one) => one.name.toLowerCase()).join(", "), ".")),
        session.moves && el("div", null, el("h3", null, "Moves"), el("p", null, "Slowly, with calm breathing. You feel a stretch, never pain."), el("ol", { class: "fit-exercises" }, session.moves.map(move))),
        session.finish > 0 && el("p", null, el("strong", null, "To finish: "), `${session.finish} minutes of brisk walking or marching in place.`),
        session.cooldown.length > 0 && el("div", null, el("h3", null, "Cool-down"), el("p", null, "Walk around for 2 minutes, then:"), el("ul", { class: "fit-list" }, session.cooldown.map((one) => el("li", null, el("strong", null, `${one.name}. `), one.how))))));
  };

  // The plan as plain text, for a parent, a coach or a doctor
  const planText = (plan) => ["My training week (Mountain Builders Academy, Fitness Planner)", ...plan.sessions.map((s) => [`\n${s.dayName}: ${s.title}, about ${s.minutes} min`,
    ...(s.exercises || []).map((item) => `- ${item.one.name}: ${setLine(item)}`), ...(s.drills || s.moves || []).map((one) => `- ${one.name}`), s.kind !== "mobility" && s.text ? `- ${s.text}` : ""].filter(Boolean).join("\n")), "\nGeneral information, not medical advice."].join("\n");

  const weekPage = (state) => {
    const a = state.answers, plan = F.makePlan(state);
    const day = (new Date().getDay() + 6) % 7; // Monday = 0
    const next = plan.sessions.find((one) => one.day >= day) || plan.sessions[0];
    const heart = plan.sessions.reduce((sum, one) => sum + (one.kind === "cardio" ? one.main : one.finish || one.easy || 0), 0);
    const last = state.weeks[state.weeks.length - 1], since = state.log.length;
    const doneToday = state.log.includes(today());
    const wait = Math.ceil((F.DAY * 6 - (Date.now() - (last ? last.at : state.madeAt))) / F.DAY);
    return [
      plan.group === "teen" && care("Show this plan to a parent or guardian", "Learn new exercises with somebody who knows them, such as a coach or PE teacher. Good form always comes before more weight or more repetitions."),
      F.gentle(a) && care("This is a gentle plan", ["You told us about something a doctor knows better than we do. Show them this plan, and follow their advice if it says something else.", a.health.includes("illness") && "If you have asthma or diabetes, keep your medicine or a snack with you, as your doctor told you."].filter(Boolean)),
      state.easy && el("div", { class: "fit-note" }, icon("moon", 20), el("p", null, "This is an easier week. Stop every set early, and enjoy it.")),
      plan.notes.map((line) => el("div", { class: "fit-note" }, icon("info", 20), el("p", null, line))),
      el("div", { class: "columns" },
        el("section", { class: "panel stack" }, el("h2", null, "Your week"),
          el("p", null, `Rest days: ${plan.restDays.join(", ")}. A walk or a game is fine on them.`),
          plan.sessions.map((session) => sessionCard(state, session, session === next)),
          el("div", { class: "row" }, MB.button({ label: "Copy the plan as text", icon: "copy", kind: "plain", small: true, onclick: async () => MB.toast(await MB.copyText(planText(plan)) ? "Copied. You can send it to a parent, a coach or a doctor." : "It couldn't be copied.") }))),
        el("div", { class: "stack-wide" },
          part("This week so far", el("p", null, `${since} of ${plan.sessions.length} sessions done since ${last ? "your last check-in" : "the start"}.`), MB.progressBar({ done: Math.min(since, plan.sessions.length), total: plan.sessions.length, label: "Sessions this week" }),
            el("div", { class: "row" }, MB.button({ label: doneToday ? "Done today" : "I trained today", icon: "check", kind: doneToday ? "plain" : "main", disabled: doneToday, onclick: () => { state.log.push(today()); F.save(state); MB.refresh(); MB.toast("Good work. Now rest and eat."); } }), MB.button({ label: "Weekly check-in", icon: "list-checks", kind: "plain", href: "#/fitness/progress" })),
            el("p", { class: "hint" }, wait > 0 ? `Check in again in ${MB.plural(wait, "day")}. If something hurts or is too hard, do it now.` : "It's time for your check-in. The plan changes with your answers.")),
          part("How hard?", bullets(["\"3 × 10 times\" means: do it 10 times, rest, and do that 3 times in all. One round of 10 is called a set.", plan.group === "teen" || a.experience === "new" ? "Stop each set while you could still do about 3 more with good form." : "Stop each set while you could still do 2 or 3 more with good form.", "Too easy? Use a heavier weight only when all sets look the same. Too hard? Choose an easier exercise from its list.", "Never train through pain. Warm muscles and tired legs are normal, sharp pain isn't."])),
          part("Moving in the rest of the week", el("p", null, plan.group === "teen"
            ? "At your age, 60 minutes of moving a day are recommended. School sports, walking, biking and playing all count, and so does this plan."
            : `Adults are advised to reach at least 150 minutes of brisk movement a week. This plan has about ${heart} of them. ${heart < 150 ? "Walks can fill the rest. If you sit a lot now, add 5 to 10 minutes at a time, week by week." : "That's enough."}`),
            el("p", null, `Sleep: ${F.sleepNeed(a.age).join(" to ")} hours a night are recommended at your age.`, !F.sleepsEnough(a.age, a.sleep) && " You told us you sleep less. An earlier bedtime will help you more than another exercise.")),
          care("Stop and get help", "Chest pain, fainting, or breathlessness that doesn't go away: stop at once and call 911, or your local emergency number.", true)))
    ];
  };

  // ==================== FOOD ====================
  const plate = () => el("ul", { class: "fit-plate" }, [["Half the plate", "Fruit and vegetables"], ["A quarter", "Protein food"], ["A quarter", "Rice, potatoes, bread or pasta"], ["A little", "Healthy fat, such as oil, nuts or seeds"]].map(([share, what]) => el("li", null, el("strong", null, share), el("span", null, what))));

  const foodPage = (state) => {
    const a = state.answers, young = a.age < 18, week = F.mealWeek(state);
    const missing = week[0].meals.some(({ meal }) => !meal);
    return [
      el("div", { class: "columns columns-even" },
        part("A good plate", plate(), el("p", null, "Eat regular meals. On training days, have some carbohydrates 1 to 3 hours before, and a normal meal with protein afterwards.")),
        part("Drinking", bullets(["Water is the best choice. Drink with every meal, when you're thirsty, and before, during and after training.", "Drink more when it's hot. Dark yellow urine often means you need more.", "Never drink less or sweat on purpose to weigh less."]))),
      young ? care("No numbers here, on purpose", ["You're still growing, and growing needs enough food. Eat until you're full, several times a day, and have a snack around training.", "Don't try to lose weight on your own. If you have questions about your weight, go to a doctor together with a parent."])
        : a.health.includes("food") ? care("No numbers here, on purpose", ["Counting can make worries about food stronger. Regular meals are the goal here, and you don't have to earn them with training.", helpline()])
          : a.energy ? part("Your estimate", el("dl", { class: "fit-numbers" }, el("div", null, el("dt", null, "Energy to keep going"), el("dd", null, `${a.energy[0].toLocaleString("en-US")} to ${a.energy[1].toLocaleString("en-US")} calories a day`)), el("div", null, el("dt", null, "Protein when you train"), el("dd", null, `${a.protein[0]} to ${a.protein[1]} grams a day`))),
            el("p", null, "This is a formula, and real needs can be a few hundred calories higher or lower. Hunger and energy tell you more than the number. To build muscle, an extra snack a day is a gentle start. Please don't eat below the range on purpose without a doctor or dietitian."),
            el("p", { class: "hint" }, "Kidney disease or another illness changes how much protein is right. Ask your doctor then."))
            : F.mayHaveNumbers(a) ? el("div", { class: "fit-note" }, icon("info", 20), el("p", null, "You can add an estimate of energy and protein under ", el("a", { href: "#/fitness/answers" }, "My answers"), ". You don't need it to eat well.")) : care("Ask your doctor about amounts", "With an illness or medicine, the right amount of food, protein and salt can be different. The meals here are only ideas."),
      el("section", { class: "panel stack" }, el("div", { class: "panel-head" }, el("h2", null, "Ideas for a week"), MB.button({ label: "Other ideas", icon: "rotate-ccw", kind: "plain", small: true, onclick: () => { state.meals = (state.meals + 1) % 999; F.save(state); MB.refresh(); } })),
        el("p", null, a.budget === "tight" ? "Cook once, eat twice: most meals come two days in a row, so nothing is wasted." : "Change the order as you like. Leftovers save money and time."),
        missing && el("p", { class: "hint" }, "With everything you leave out, the list ran out of ideas for some meals. Combine foods from the lists below."),
        el("div", { class: "table-scroll" }, el("table", { class: "fit-meals" }, el("thead", null, el("tr", null, ["Day", "Breakfast", "Lunch", "Dinner", "Snack"].map((name) => el("th", { scope: "col" }, name)))),
          el("tbody", null, week.map(({ dayName, meals }) => el("tr", null, el("th", { scope: "row" }, dayName), meals.map(({ meal }) => el("td", null, meal ? [el("strong", null, meal.name), meal.how && el("span", null, meal.how)] : "Your own idea")))))))),
      el("div", { class: "columns columns-even" },
        part("Shopping list", el("p", { class: "hint" }, "Look at home first. How much you need depends on how many people eat."), F.shopping(week).map(([name, items]) => el("div", null, el("h3", null, name), el("p", null, items.join(", "))))),
        part("Same job, less money", el("div", { class: "table-scroll" }, el("table", null, el("thead", null, el("tr", null, el("th", null, "Instead of"), el("th", null, "Take"))), el("tbody", null, F.swapsFor(a).map(([from, to, why]) => el("tr", null, el("td", null, from), el("td", null, el("strong", null, to), el("br"), el("small", null, why))))))))),
      part("Foods to combine", el("div", { class: "fit-foods" }, F.foodsFor(a).map((group) => el("div", null, el("h3", null, group.name), el("p", null, group.why), el("p", null, group.foods.map((food, i) => [i > 0 && ", ", food.cheap ? el("strong", null, food.name) : food.name]))))), el("p", { class: "hint" }, "Bold foods usually cost less.", a.diet === "vegan" && " Vegans need vitamin B12 from fortified foods or a supplement. Ask a doctor or pharmacist about it.")),
      a.avoid.length > 0 && care("Allergies", "This planner leaves out foods by their usual ingredients. It can't see brands, spices or traces. Always read the label, and ask if you aren't sure.")
    ];
  };

  // ==================== GOALS ====================
  const goalsPage = (state) => {
    const a = state.answers, wish = F.readWish(a.words);
    return [
      a.words.trim() && part("Your own words", el("blockquote", null, a.words), wish.honest.length ? honestCards(wish.honest) : el("p", null, "Nothing in there needs a warning. The goals below cover it as well as a general plan can.")),
      a.goals.map((id) => D.goals.find((goal) => goal.id === id)).map((goal) => el("section", { class: "panel stack" }, el("h2", { class: "row" }, icon(goal.icon, 24), goal.title),
        el("dl", { class: "fit-real" }, [["What you can train", goal.train], ["What differs from person to person", goal.genes], ["How long it takes", goal.time]].map(([name, text]) => el("div", null, el("dt", null, name), el("dd", null, text)))))),
      part("When you need a person", bullets(["Pain that stays, comes back or gets worse: a doctor or physical therapist.", "Questions about weight or what to eat with an illness: a doctor or registered dietitian.", "Heavy weights, flips, handstands or a sport at a high level: a trained coach who sees you move."]), el("p", null, "No plan can promise a certain look or an exact result. It can help you do more than today."))
    ];
  };

  // ==================== PROGRESS ====================
  const tests = [
    { id: "push", label: "Push-ups in good form", hint: "Always the same kind: wall, table or floor.", unit: "times", max: 200 },
    { id: "plank", label: "Plank", hint: "Seconds, from knees or feet. Stop at 60.", unit: "seconds", max: 300 },
    { id: "walk", label: "Brisk movement without a break", hint: "Minutes.", unit: "minutes", max: 300 },
    { id: "balance", label: "Standing on one leg", hint: "Seconds, on your weaker side, near a wall. Stop at 60.", unit: "seconds", max: 300 },
    { id: "reach", label: "How far do your hands reach, bending forward with nearly straight legs?", options: [["", "Not tested"], ["1", "My knees"], ["2", "My shins"], ["3", "My ankles"], ["4", "My toes"], ["5", "The floor, flat"]], unit: "", max: 5 }
  ];
  const changeWords = { up: ["A little harder", "arrow-right"], same: ["Stays the same", "check"], down: ["Easier", "moon"], stop: ["Paused", "triangle-alert"] };

  const checkInForm = (state) => {
    const plan = F.makePlan(state), a = state.answers;
    const form = { done: Math.min(7, state.log.length), effort: "right", recovery: "okay", sleep: a.sleep, pain: "none", where: [], tests: {} };
    const where = el("div");
    const inputs = Object.fromEntries(tests.map((test) => [test.id, test.options ? MB.input({ type: "select", value: "", options: test.options }) : MB.input({ type: "number", inputmode: "numeric", min: 0 })]));
    const showWhere = () => MB.fill(where, form.pain === "danger" && care("Stop training", "If it's happening now, call 911 or your local emergency number.", true), form.pain === "area" && choose({ legend: "Where?", many: true, value: form.where, options: words.spare.slice(0, 4), onchange: (picked) => { form.where = picked; } }));
    return part("Weekly check-in",
      choose({ legend: `How many sessions did you do? Your plan has ${plan.sessions.length}.`, value: form.done, options: [0, 1, 2, 3, 4, 5, 6, 7].map((n) => [n, String(n)]), onchange: (picked) => { form.done = picked; } }),
      choose({ legend: "How did they feel?", value: form.effort, options: [["easy", "Easy"], ["right", "Just right"], ["hard", "Too hard"]], onchange: (picked) => { form.effort = picked; } }),
      choose({ legend: "How do you feel most mornings?", value: form.recovery, options: words.morning, onchange: (picked) => { form.recovery = picked; } }),
      choose({ legend: "How long did you usually sleep?", value: form.sleep, options: words.sleep, onchange: (picked) => { form.sleep = picked; } }),
      choose({ legend: "Did something hurt?", value: form.pain, options: [["none", "No"], ["area", "Yes, a joint, a muscle or my back"], ["danger", "Chest pain, fainting or very short of breath"]], onchange: (picked) => { form.pain = picked; showWhere(); } }), where,
      el("details", { class: "fit-more" }, el("summary", null, "Small tests, if you like (every 2 to 4 weeks is enough)"), el("div", { class: "stack" }, el("p", { class: "hint" }, "Warm up first, and stop while you could still do one or two more. Skip a test that hurts."), el("div", { class: "fit-sizes" }, tests.map((test) => MB.field({ label: test.label, hint: test.hint, input: inputs[test.id] }))))),
      el("div", { class: "row" }, MB.button({ label: "Save and change my plan", icon: "check", onclick: () => {
        for (const test of tests) { const value = Number(inputs[test.id].value); if (inputs[test.id].value !== "" && value >= 0 && value <= test.max) form.tests[test.id] = value; }
        const next = F.checkIn(state, form);
        if (F.save(next)) { MB.go("#/fitness/progress"); document.getElementById("fit-result")?.focus(); }
      } })));
  };

  const progressPage = (state) => {
    const weeks = state.weeks, last = weeks[weeks.length - 1];
    if (state.stopped) return [care("Your plan is paused", ["You told us about chest pain, fainting or bad breathlessness. Please see a doctor before you train again. If it happens again, call 911."], true),
      el("section", { class: "panel stack" }, el("p", null, "When a doctor has checked you and says you may train, you start again with an easier plan."), el("div", { class: "row" }, MB.button({ label: "A doctor says I may train", icon: "check", onclick: async () => {
        if (!(await MB.askConfirm({ title: "Did a doctor check you?", text: "Go on only if a doctor has looked at what happened and said that you may train.", yes: "Yes, a doctor did" }))) return;
        state.stopped = false; state.easy = true; F.save(state); MB.go("#/fitness");
      } })))];
    const charts = tests.map((test) => {
      const points = weeks.map((week, i) => [i + 1, week.tests[test.id]]).filter(([, value]) => value !== undefined);
      if (points.length < 2) return null;
      const top = Math.max(...points.map(([, value]) => value));
      const from = points[0][1], to = points[points.length - 1][1];
      return el("section", { class: "panel stack" }, el("h2", null, test.id === "reach" ? "Reach, from knees (1) to floor (5)" : `${test.label}${test.unit ? ` (${test.unit})` : ""}`), el("p", null, to > from ? `From ${from} to ${to}. That's progress.` : to === from ? `Still ${to}. Plateaus are normal.` : `From ${from} to ${to}. Bad days and tired weeks happen. Look at the whole line.`),
        MB.lineChart({ x: { label: "Check-in", min: 1, max: Math.max(7, weeks.length) }, y: { label: test.label, unit: test.unit, max: test.id === "reach" ? 5 : Math.max(5, Math.ceil(top * 1.2)) }, lines: [{ name: test.label, points }], high: 230 }));
    }).filter(Boolean);
    const recent = weeks.slice(-4), kept = recent.length ? Math.round(100 * recent.reduce((sum, week) => sum + Math.min(1, week.done / week.planned), 0) / recent.length) : 0;
    return [
      last && el("section", { class: "panel stack", id: "fit-result", tabindex: "-1" }, el("h2", { class: "row" }, icon(changeWords[last.change][1], 24), `Your plan: ${changeWords[last.change][0].toLowerCase()}`), last.why.map((line) => el("p", null, line)), el("div", { class: "row" }, MB.button({ label: "See my week", after: "arrow-right", href: "#/fitness" }))),
      weeks.length > 0 && el("dl", { class: "panel stats" }, [["Check-ins", weeks.length, ""], ["Sessions done", weeks.reduce((sum, week) => sum + week.done, 0), ""], ["Kept to the plan", `${kept}%`, "last 4 check-ins"], ["Step of the plan", `${state.step + 1}`, "of 12"]].map(([name, value, more]) => el("div", { class: "stat" }, el("dt", null, name), el("dd", null, value), more && el("dd", { class: "stat-detail" }, more)))),
      checkInForm(state), charts,
      weeks.length > 1 && part("Earlier check-ins", el("div", { class: "table-scroll" }, el("table", null, el("thead", null, el("tr", null, ["Date", "Sessions", "Felt", "Mornings", "Plan"].map((name) => el("th", null, name)))),
        el("tbody", null, [...weeks].reverse().slice(0, 12).map((week) => el("tr", null, el("td", null, new Date(week.at).toLocaleDateString("en-US", { month: "short", day: "numeric" })), el("td", null, `${week.done} of ${week.planned}`), el("td", null, { easy: "Easy", right: "Just right", hard: "Too hard" }[week.effort]), el("td", null, { fresh: "Fresh", okay: "Okay", tired: "Tired" }[week.recovery]), el("td", null, changeWords[week.change][0]))))))),
      part("How the plan changes", bullets(["It gets harder one small step at a time, and only when you kept to it, slept enough, feel rested and nothing hurts.", F.careful(state.answers) ? "For you, it waits for two good weeks before every step." : "One good week is enough for a step.", "Pain or tiredness always makes it easier first. Every fifth good week is an easier one."]))
    ];
  };

  // ==================== CHILDREN ====================
  const childPage = () => [
    care("For you and a grown-up", "Read this page together. At your age you don't need a training plan. You need an hour of moving every day, and it should be fun."),
    part("Ideas for every day", el("dl", { class: "fit-real" }, D.kids.map(([name, text], i) => el("div", null, el("dt", null, `${F.dayNames[i]}: ${name}`), el("dd", null, text)))), el("p", null, "Mix them as you like. On at least 3 days, climb or carry something for your muscles, and jump or run for your bones.")),
    el("div", { class: "columns columns-even" }, part("Food", plate(), el("p", null, "Eat with your family, drink water, and eat until you're full. Your body is growing, so please never go on a diet.")),
      part("Sleep and safety", bullets(["9 to 12 hours of sleep a night help you grow and learn.", "Wear a helmet on wheels, and swim only with a grown-up.", "Stop when something hurts, and tell a grown-up.", "All bodies grow at their own speed and look different. That's how it should be."])))
  ];

  // ==================== THE PAGE ====================
  const tabs = [["", "This week"], ["food", "Food"], ["goals", "Goals"], ["progress", "Progress"], ["answers", "My answers"]];
  const footer = (state) => el("section", { class: "panel panel-grey stack" },
    el("p", null, el("strong", null, "General information, not medical advice. "), "A computer program with fixed rules makes this plan. An AI (Claude) wrote the rules, and no doctor, trainer or dietitian has reviewed them yet. If a professional tells you something else, follow the professional."),
    el("p", null, "Your answers stay in this browser. They aren't sent anywhere, aren't part of an account and aren't in your backup file."),
    el("details", null, el("summary", null, "Where the general rules come from"), el("ul", { class: "fit-list" }, D.sources.map(([name, href]) => el("li", null, out(href, name))))),
    state && el("div", { class: "row" }, MB.button({ label: "Delete my plan and answers", icon: "trash-2", kind: "danger", small: true, onclick: async () => {
      if (!(await MB.askConfirm({ title: "Delete your fitness plan?", text: "Your answers, check-ins and plan will be deleted from this browser for good.", yes: "Delete", danger: true }))) return;
      F.erase(); MB.toast("Your fitness plan was deleted"); MB.go("#/fitness");
    } })));

  MB.pages.fitness = ({ part: open = "" }) => {
    const state = F.load();
    const child = state && F.groupOf(state.answers.age) === "child";
    if (!tabs.some(([id]) => id === open)) return MB.pages.missing();
    const asking = !state || open === "answers";
    let inside;
    if (asking) { inside = el("section", { class: "panel quiz fit-quiz" }); questions(inside, state); }
    else if (child) inside = childPage();
    else if (F.mustAsk(state.answers)) inside = [care("Talk to a doctor first", "With your answers, you need a doctor's okay before you train. Change your answers when you have it.")];
    else if (state.stopped && open === "") inside = progressPage(state);
    else inside = { "": weekPage, food: foodPage, goals: goalsPage, progress: progressPage }[open](state);
    const shownTabs = child ? [tabs[0], tabs[4]] : tabs;
    return {
      title: "Fitness Planner",
      content: [
        MB.pageHeader({ title: "Fitness Planner", text: state ? "Your training and food, one week at a time. It's about what your body can do." : "Answer four short steps and get a training week and food ideas that fit your goals, your time and your budget. It's about what your body can do, never about how it should look." }),
        state && el("nav", { class: "segments segments-links fit-tabs", "aria-label": "Parts of your plan" }, shownTabs.map(([id, name]) => el("a", { href: id ? `#/fitness/${id}` : "#/fitness", "aria-current": id === open ? "page" : null }, name))),
        inside, footer(state)
      ]
    };
  };
})();
