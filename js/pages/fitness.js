// fitness.js = the Health and Fitness pages: the frame with its tabs, the training week and the goals.
// The other tabs have their own files in js/pages/fitness/. What they share is in the box MB.fit.
// The rules are in js/services/fitness.js (training) and js/services/food.js (food), the exercises in js/content/fitness-data.js.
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

  // Honest answers to a wish in the student's own words
  const honestCards = (rules) => rules.map((rule) => el("div", { class: "fit-honest" }, el("strong", null, rule.title), el("p", null, rule.text), el("p", null, el("b", null, "Instead: "), rule.instead),
    rule.id === "hurt" && helpline()));
  const helpline = () => el("p", null, "In the United States, the National Alliance for Eating Disorders has a free helpline: 1-866-662-1235, on weekdays. ", out("https://www.allianceforeatingdisorders.com/", "Their website"), ". In an emergency, call 911.");

  const sessionIcons = { strength: "hammer", cardio: "gauge", agility: "zap", mobility: "compass" };

  MB.fit = { out, part, bullets, care, today, choose, honestCards, helpline }; // for the files in js/pages/fitness/

  // ==================== THIS WEEK ====================
  const setLine = (item) => `${item.sets} × ${item.text}`;
  const restWords = (seconds) => (seconds >= 120 ? "2 to 3 minutes" : seconds >= 60 ? "1 to 1½ minutes" : "about 45 seconds");

  const sessionCard = (state, session, open) => {
    const exercise = (item) => {
      const pick = item.others.length > 0 && el("select", { "aria-label": `Another exercise instead of ${item.one.name}`, value: "", onchange: () => { state.swaps[item.slot] = pick.value; F.save(state); MB.refresh(); MB.toast("Exercise changed"); } },
        el("option", { value: "" }, "Change it…"), item.others.map((one) => el("option", { value: one.id }, `${one.name}${one.level < item.one.level ? " (easier)" : ""}`)));
      return el("li", { class: "fit-exercise" },
        el("div", { class: "fit-exercise-head" }, el("strong", null, item.one.name), el("span", { class: "fit-amount" }, setLine(item))),
        el("p", null, item.one.how), el("p", { class: "hint" }, item.one.care, ` Rest ${restWords(item.rest)}.`),
        el("div", { class: "row" }, pick, el("a", { href: `#/fitness/exercises/${item.one.id}` }, "Picture and mistakes")));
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
  const planText = (plan) => ["My training week (Mountain Builders Academy, Health and Fitness)", ...plan.sessions.map((s) => [`\n${s.dayName}: ${s.title}, about ${s.minutes} min`,
    ...(s.exercises || []).map((item) => `- ${item.one.name}: ${setLine(item)}`), ...(s.drills || s.moves || []).map((one) => `- ${one.name}`), s.kind !== "mobility" && s.text ? `- ${s.text}` : ""].filter(Boolean).join("\n")), "\nGeneral information, not medical advice."].join("\n");

  // Today at a glance: training, meals and shopping
  const todayPanel = (state, plan, day) => {
    const session = plan.sessions.find((one) => one.day === day), K = MB.food, look = state.menu && K.lookAt(state, state.menu);
    const since = state.menu ? Math.floor((new Date(today()) - new Date(new Date(state.menu.at).toLocaleDateString("en-CA"))) / F.DAY) : -1, meals = state.menu?.slots[since]?.filter(Boolean);
    const left = look ? look.list.filter((item) => !item.home && !item.off && !state.menu.bought.includes(item.id)).length : 0;
    const tile = (picture, title, text, href) => el("a", { class: "fit-tile", href }, icon(picture, 22), el("span", null, el("strong", null, title), el("span", null, text)));
    return el("nav", { class: "fit-tiles", "aria-label": "Today" },
      tile("dumbbell", session ? "Training today" : "Rest day", session ? `${session.title}, about ${session.minutes} min` : "A walk is fine. Your body gets stronger today.", "#/fitness"),
      tile("list", meals ? "Eating today" : "Meals", meals ? meals.map((item) => K.mealById[item.id].name).join(", ") : "Make a meal plan that fits your budget", "#/fitness/food"),
      tile("wallet", "Shopping", look ? (left ? `${left} things still to buy` : "Everything is bought") : "Your list comes from your meal plan", "#/fitness/shopping"),
      tile("message-square", "Ask", "About food, prices and exercises", "#/fitness/ask"));
  };

  const weekPage = (state) => {
    const a = state.answers, plan = F.makePlan(state);
    const day = (new Date().getDay() + 6) % 7; // Monday = 0
    const next = plan.sessions.find((one) => one.day >= day && !(one.day === day && state.log.includes(today()))) || plan.sessions[0];
    const heart = plan.sessions.reduce((sum, one) => sum + (one.kind === "cardio" ? one.main : one.finish || one.easy || 0), 0);
    const last = state.weeks[state.weeks.length - 1], since = state.log.length;
    const doneToday = state.log.includes(today());
    const wait = Math.ceil((F.DAY * 6 - (Date.now() - (last ? last.at : state.madeAt))) / F.DAY);
    return [
      care("Before you train", D.safety),   // always first, for everybody
      plan.group === "teen" && care("Show this plan to a parent or guardian", "Learn new exercises with somebody who knows them, such as a coach or PE teacher. Good form always comes before more weight or more repetitions."),
      F.gentle(a) && care("This is a gentle plan", ["You told us about something a doctor knows better than we do. Show them this plan, and follow their advice if it says something else.", a.health.includes("illness") && "If you have asthma or diabetes, keep your medicine or a snack with you, as your doctor told you."].filter(Boolean)),
      state.easy && el("div", { class: "fit-note" }, icon("moon", 20), el("p", null, "This is an easier week. Stop every set early, and enjoy it.")),
      plan.notes.map((line) => el("div", { class: "fit-note" }, icon("info", 20), el("p", null, line))),
      todayPanel(state, plan, day),
      el("div", { class: "columns" },
        el("section", { class: "panel stack" }, el("h2", null, "Your week"),
          el("p", null, `Rest days: ${plan.restDays.join(", ")}. A walk or a game is fine on them.`),
          plan.sessions.map((session) => sessionCard(state, session, session === next)),
          el("div", { class: "row" }, MB.button({ label: "Copy the plan as text", icon: "copy", kind: "plain", small: true, onclick: async () => MB.toast(await MB.copyText(planText(plan)) ? "Copied. You can send it to a parent, a coach or a doctor." : "It couldn't be copied.") }))),
        el("div", { class: "stack-wide" },
          part("This week so far", el("p", null, `${since} of ${plan.sessions.length} sessions done since ${last ? "your last check-in" : "the start"}.`), MB.progressBar({ done: Math.min(since, plan.sessions.length), total: plan.sessions.length, label: "Sessions this week" }),
            el("div", { class: "row" }, MB.button({ label: doneToday ? "Done today" : "I trained today", icon: "check", kind: doneToday ? "plain" : "main", disabled: doneToday, onclick: () => { state.log.push(today()); state.trained = [...new Set([...state.trained, today()])]; F.save(state); MB.refresh(); MB.toast("Good work. Now rest and eat."); } }), MB.button({ label: "Weekly check-in", icon: "list-checks", kind: "plain", href: "#/fitness/progress" })),
            el("p", { class: "hint" }, wait > 0 ? `Check in again in ${MB.plural(wait, "day")}. If something hurts or is too hard, do it now.` : "It's time for your check-in. The plan changes with your answers.")),
          part("How hard?", bullets(["\"3 × 10 times\" means: do it 10 times, rest, and do that 3 times in all. One round of 10 is called a set.", plan.group === "teen" || a.experience === "new" ? "Stop each set while you could still do about 3 more with good form." : "Stop each set while you could still do 2 or 3 more with good form.", "Too easy? Use a heavier weight only when all sets look the same. Too hard? Choose an easier exercise from its list.", "Never train through pain. Warm muscles and tired legs are normal, sharp pain isn't."])),
          part("Moving in the rest of the week", el("p", null, plan.group === "teen"
            ? "At your age, 60 minutes of moving a day are recommended. School sports, walking, biking and playing all count, and so does this plan."
            : `Adults are advised to reach at least 150 minutes of brisk movement a week. This plan has about ${heart} of them. ${heart < 150 ? "Walks can fill the rest. If you sit a lot now, add 5 to 10 minutes at a time, week by week." : "That's enough."}`),
            el("p", null, `Sleep: ${F.sleepNeed(a.age).join(" to ")} hours a night are recommended at your age.`, !F.sleepsEnough(a.age, a.sleep) && " You told us you sleep less. An earlier bedtime will help you more than another exercise.")),
          care("Stop and get help", "Chest pain, fainting, or breathlessness that doesn't go away: stop at once and call 911, or your local emergency number.", true)))
    ];
  };

  // ==================== GOALS ====================
  const goalsPage = (state) => {
    const a = state.answers, wish = F.readWish(a.words);
    return [
      a.words.trim() && part("Your own words", el("blockquote", null, a.words), wish.honest.length ? honestCards(wish.honest) : el("p", null, "Nothing in there needs a warning. The goals below cover it as well as a general plan can.")),
      a.goals.map((id) => D.goals.find((goal) => goal.id === id)).map((goal) => el("section", { class: "panel stack" }, el("h2", { class: "row" }, icon(goal.icon, 24), goal.title),
        el("dl", { class: "fit-real" }, [["What you can train", goal.train], ["What differs from person to person", goal.genes], ["How long it takes", goal.time]].map(([name, text]) => el("div", null, el("dt", null, name), el("dd", null, text)))))),
      a.foodGoals.length > 0 && part("Your goals about food", a.foodGoals.map((id) => el("div", null, el("h3", null, D.foodGoals.find(([one]) => one === id)[1]), bullets(MB.nutrition.tips[id])))),
      part("Why two people get different results", bullets(["Training changes strength, stamina, balance and how freely you move. Those are the things this plan follows.", "Genes decide a part of it: your bones, the shape of your muscles, and how fast you respond.", "Recovery decides a part too. Without sleep, food and rest days, more training brings less.", "Being regular matters most. Two sessions every week for a year do more than six a week for one month."])),
      part("When you need a person", bullets(["Pain that stays, comes back or gets worse: a doctor or physical therapist.", "Questions about weight or what to eat with an illness: a doctor or registered dietitian.", "Heavy weights, flips, handstands or a sport at a high level: a trained coach who sees you move."]), el("p", null, "No plan can promise a certain look or an exact result. It can help you do more than today."))
    ];
  };

  // ==================== CHILDREN ====================
  const childPage = () => [
    care("For you and a grown-up", "Read this page together. At your age you don't need a training plan. You need an hour of moving every day, and it should be fun."),
    part("Ideas for every day", el("dl", { class: "fit-real" }, D.kids.map(([name, text], i) => el("div", null, el("dt", null, `${F.dayNames[i]}: ${name}`), el("dd", null, text)))), el("p", null, "Mix them as you like. On at least 3 days, climb or carry something for your muscles, and jump or run for your bones.")),
    el("div", { class: "columns columns-even" }, part("Food", MB.fit.plate(), el("p", null, "Eat with your family, drink water, and eat until you're full. Your body is growing, so please never go on a diet.")),
      part("Sleep and safety", bullets(["9 to 12 hours of sleep a night help you grow and learn.", "Wear a helmet on wheels, and swim only with a grown-up.", "Stop when something hurts, and tell a grown-up.", "All bodies grow at their own speed and look different. That's how it should be."])))
  ];

  // ==================== THE PAGE ====================
  const tabs = [["", "My week"], ["food", "Meals"], ["shopping", "Shopping"], ["foods", "Food list"], ["learn", "Nutrition"], ["exercises", "Exercises"], ["progress", "Progress"], ["ask", "Ask"], ["goals", "Goals"], ["answers", "My answers"]];
  const footer = (state) => el("section", { class: "panel panel-grey stack" },
    el("p", null, el("strong", null, "General information, not medical advice. "), "A computer program with fixed rules makes these plans. An AI (Claude) wrote the rules and the recipes, and no doctor, trainer or dietitian has reviewed them yet. If a professional tells you something else, follow the professional."),
    el("p", null, state?.online ? "Your answers are in this browser and, because you switched it on, in your account. They aren't in your backup file." : "Your answers stay in this browser. They aren't sent anywhere, aren't part of an account and aren't in your backup file."),
    el("details", null, el("summary", null, "Where the general rules come from"), el("ul", { class: "fit-list" }, D.sources.map(([name, href]) => el("li", null, out(href, name))))),
    state && el("div", { class: "row" }, MB.button({ label: "Delete my plan and answers", icon: "trash-2", kind: "danger", small: true, onclick: async () => {
      if (!(await MB.askConfirm({ title: "Delete your fitness plan?", text: "Your answers, check-ins, meals and plan will be deleted for good.", yes: "Delete", danger: true }))) return;
      if (state.online && !(await MB.fit.forgetOnline())) return;
      F.erase(); MB.toast("Your fitness plan was deleted"); MB.go("#/fitness");
    } })));

  MB.pages.fitness = ({ part: open = "", id }) => {
    const fit = MB.fit;
    const state = F.load();
    const child = state && F.groupOf(state.answers.age) === "child";
    if (!tabs.some(([id]) => id === open)) return MB.pages.missing();
    const asking = !state || open === "answers";
    let inside;
    if (asking) { inside = el("section", { class: "panel quiz fit-quiz" }); fit.questions(inside, state); inside = [inside, fit.online(state)]; }
    else if (child) inside = childPage();
    else if (open === "learn" || open === "foods" || open === "exercises" || open === "ask") inside = fit[open](state, id);
    else if (F.mustAsk(state.answers)) inside = [care("Talk to a doctor first", "With your answers, you need a doctor's okay before you train. Change your answers when you have it.")];
    else if (state.stopped && open === "") inside = fit.progress(state);
    else inside = { "": weekPage, food: fit.food, shopping: fit.shopping, goals: goalsPage, progress: fit.progress }[open](state);
    const shownTabs = child ? [tabs[0], tabs[4]] : tabs;
    return {
      title: "Health and Fitness",
      content: [
        MB.pageHeader({ title: "Health and Fitness", text: state ? "Your training, meals and shopping, one week at a time. It's about what your body can do." : "Answer six short steps and get a training week, a meal plan and a shopping list that fit your goals, your time and your budget. It's about what your body can do, never about how it should look." }),
        state && el("nav", { class: "segments segments-links fit-tabs", "aria-label": "Parts of your plan" }, shownTabs.map(([id, name]) => el("a", { href: id ? `#/fitness/${id}` : "#/fitness", "aria-current": id === open ? "page" : null }, name))),
        inside, footer(state)
      ]
    };
  };
})();
