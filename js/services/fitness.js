// fitness.js = the brain of the Fitness Planner. It turns answers into a plan and changes the plan after every check-in.
// It follows fixed rules, there is no AI in it. The exercises and foods are in js/content/fitness-data.js.
//
// PRIVACY: answers about health are kept in their own drawer in this browser ("mb-fitness"). They are never
// part of the online copy of an account and never part of a backup file. "Erase everything" deletes them too.
window.MB = window.MB || {};

(() => {
  const DRAWER = "mb-fitness", DAY = 86400000;
  const D = MB.fitnessData;
  const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  const list = (value) => (Array.isArray(value) ? value : []);
  const number = (value, low, high, fallback) => (Number.isFinite(value) ? Math.min(high, Math.max(low, value)) : fallback);
  const oneOf = (value, choices, fallback) => (choices.includes(value) ? value : fallback);
  const known = (chosen, all) => all.filter((id) => list(chosen).includes(id));

  // ==================== THE ANSWERS ====================
  const choices = {
    experience: ["new", "some", "regular"], activity: ["low", "middle", "high"], minutes: [15, 25, 40, 55],
    gear: ["pack", "band", "dumbbell", "bar", "bike", "gym"], spare: ["knees", "back", "shoulders", "wrists", "jumping"],
    sleep: ["under6", "6to7", "7to8", "8to9", "over9"], morning: ["fresh", "okay", "tired"],
    diet: ["all", "nopork", "vegetarian", "vegan"], avoid: ["dairy", "gluten", "egg", "nuts", "fish", "soy", "sesame"], budget: ["tight", "middle", "free"]
  };
  const range = (pair, high) => (Array.isArray(pair) && pair.length === 2 && pair.every((n) => Number.isFinite(n) && n > 0 && n < high) ? pair : null);

  // Saved data can be old or damaged, so every value is checked before it's used
  const tidyAnswers = (a) => ({
    age: number(Math.round(a.age), 6, 100, 0), health: known(a.health, D.health.map((one) => one.id)), cleared: a.cleared === true,
    goals: list(a.goals).filter((id) => D.goals.some((goal) => goal.id === id)).slice(0, 3), words: typeof a.words === "string" ? a.words.slice(0, 300) : "",
    experience: oneOf(a.experience, choices.experience, "new"), activity: oneOf(a.activity, choices.activity, "low"),
    days: [...new Set(list(a.days).filter((day) => Number.isInteger(day) && day >= 0 && day <= 6))].sort(), minutes: oneOf(a.minutes, choices.minutes, 25),
    gear: known(a.gear, choices.gear), spare: known(a.spare, choices.spare), sleep: oneOf(a.sleep, choices.sleep, "7to8"), morning: oneOf(a.morning, choices.morning, "okay"),
    diet: oneOf(a.diet, choices.diet, "all"), avoid: known(a.avoid, choices.avoid), dislike: typeof a.dislike === "string" ? a.dislike.slice(0, 200) : "",
    budget: oneOf(a.budget, choices.budget, "middle"),
    energy: range(a.energy, 7000), protein: range(a.protein, 300) // two ranges for adults. Height and weight themselves are not saved.
  });
  const measures = ["push", "plank", "walk", "reach", "balance"];
  const tidyWeek = (w) => ({
    at: number(w.at, 0, 1e14, Date.now()), done: number(w.done, 0, 14, 0), planned: number(w.planned, 1, 7, 3),
    effort: oneOf(w.effort, ["easy", "right", "hard"], "right"), recovery: oneOf(w.recovery, choices.morning, "okay"), sleep: oneOf(w.sleep, choices.sleep, "7to8"),
    pain: oneOf(w.pain, ["none", "area", "danger"], "none"), where: known(w.where, choices.spare),
    tests: Object.fromEntries(measures.filter((id) => Number.isFinite(w.tests?.[id])).map((id) => [id, number(w.tests[id], 0, 999, 0)])),
    change: oneOf(w.change, ["up", "same", "down", "stop"], "same"), why: list(w.why).filter((line) => typeof line === "string")
  });
  const tidy = (saved) => (!isObject(saved) || !isObject(saved.answers) || !saved.answers.age ? null : {
    answers: tidyAnswers(saved.answers), madeAt: number(saved.madeAt, 0, 1e14, Date.now()), step: number(Math.round(saved.step), 0, 11, 0),
    easy: saved.easy === true, good: number(saved.good, 0, 9, 0), stopped: saved.stopped === true, meals: number(saved.meals, 0, 999, 0),
    weeks: list(saved.weeks).filter(isObject).map(tidyWeek).slice(-104),
    swaps: Object.fromEntries(Object.entries(isObject(saved.swaps) ? saved.swaps : {}).filter(([, id]) => D.exercises.some((one) => one.id === id))),
    log: list(saved.log).filter((day) => /^\d{4}-\d\d-\d\d$/.test(day)).slice(-60)
  });

  const load = () => { try { return tidy(JSON.parse(localStorage.getItem(DRAWER))); } catch { return null; } };
  const save = (state) => {
    try { localStorage.setItem(DRAWER, JSON.stringify(state)); return true; }
    catch { MB.toast?.("This browser couldn't save your plan. Its storage may be full or blocked.", "bad"); return false; }
  };
  const erase = () => { try { localStorage.removeItem(DRAWER); } catch { /* nothing was stored */ } };

  // ==================== WHO IS THIS FOR? ====================
  const groupOf = (age) => (age < 13 ? "child" : age < 18 ? "teen" : age < 65 ? "adult" : "older");
  const has = (a, key) => a.health.some((id) => D.health.find((one) => one.id === id)[key]);
  const mustAsk = (a) => has(a, "stop") && !a.cleared;               // no plan until a doctor says yes
  const gentle = (a) => has(a, "soft") || has(a, "stop");            // a softer plan
  const careful = (a) => gentle(a) || a.age < 18 || a.age >= 65 || a.experience === "new"; // needs two good weeks before anything gets harder
  const mayHaveNumbers = (a) => a.age >= 18 && !a.health.length;     // food numbers only for healthy adults
  const sleepNeed = (age) => (age < 13 ? [9, 12] : age < 18 ? [8, 10] : age < 61 ? [7, 9] : [7, 9]);
  const sleepHours = { under6: 5.5, "6to7": 6.5, "7to8": 7.5, "8to9": 8.5, over9: 9.5 };
  const sleepsEnough = (age, sleep) => sleepHours[sleep] >= sleepNeed(age)[0];

  // ==================== FOOD NUMBERS FOR ADULTS ====================
  // Energy to KEEP the present weight: the Mifflin-St Jeor formula times an activity factor, shown as a wide range.
  // There is no number for losing weight on purpose. size: { cm, kg, sex: "f", "m" or "" }
  const estimate = (a, { cm, kg, sex }) => {
    if (!mayHaveNumbers(a) || !(cm >= 130 && cm <= 220) || !(kg >= 35 && kg <= 250)) return null;
    const bulk = kg / (cm / 100) ** 2;
    if (bulk < 18.5) return "ask"; // a formula isn't good enough here, a professional is
    const base = 10 * kg + 6.25 * cm - 5 * a.age;
    const bases = sex === "f" ? [base - 161] : sex === "m" ? [base + 5] : [base - 161, base + 5];
    const factor = { low: 1.4, middle: 1.6, high: 1.8 }[a.activity];
    const round = (value) => Math.round(value / 50) * 50;
    const forProtein = Math.min(kg, 30 * (cm / 100) ** 2); // above this weight, protein doesn't need to rise with it
    return { energy: [round(Math.min(...bases) * factor * 0.93), round(Math.max(...bases) * factor * 1.07)], protein: [Math.round(forProtein * 1.2 / 5) * 5, Math.round(forProtein * 1.6 / 5) * 5] };
  };

  // ==================== IS THE WISH REALISTIC? ====================
  // Reads the student's own words. Gives back goals that fit, and honest answers to wishes nobody can promise.
  const readWish = (words) => {
    const text = ` ${words.toLowerCase().replace(/[’`]/g, "'")} `;
    return { goals: D.goals.filter((goal) => goal.words.test(text)), honest: D.honest.filter((rule) => rule.find.test(text)) };
  };

  // ==================== THE TRAINING PLAN ====================
  const dayNames = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const strengthGoals = ["strength", "muscle", "balanced", "endurance", "core"];
  const nextTo = (a, b) => [1, 6].includes(Math.abs(a - b)); // Sunday and Monday are neighbors too

  // Chooses which training days are for strength. Two strength days never follow each other, so muscles can recover.
  const strengthDays = (days, wanted) => {
    let best = [];
    for (let code = 1; code < 2 ** days.length; code++) {
      const set = days.filter((_, i) => code & (1 << i));
      if (set.length > wanted || set.some((a, i) => set.slice(i + 1).some((b) => nextTo(a, b)))) continue;
      if (set.length > best.length) best = set;
    }
    return best;
  };

  // What kind of session each day gets: { 0: "strength", 2: "cardio", ... }
  const weekOf = (a) => {
    const days = a.days.slice(0, 5); // at least two days without training
    const forStrength = a.goals.some((id) => strengthGoals.includes(id));
    const wanted = days.length === 2 && !forStrength ? 1 : days.length >= 3 && forStrength && a.experience !== "new" ? 3 : 2;
    const strong = strengthDays(days, Math.min(wanted, days.length));
    const others = [...new Set(a.goals.flatMap((id) => ({ athletic: "agility", agility: "agility", cardio: "cardio", mobility: "mobility" })[id] || []))];
    if (!others.length) others.push("cardio");
    const rest = days.filter((day) => !strong.includes(day));
    const kinds = Object.fromEntries(strong.map((day) => [day, "strength"]));
    rest.forEach((day, i) => { kinds[day] = days.length === 5 && i === rest.length - 1 ? "mobility" : others[i % others.length]; });
    return days.map((day) => ({ day, kind: kinds[day] }));
  };

  // How hard an exercise may be: it starts low and rises with the steps of the plan
  const levelNow = (a, step) => {
    const start = a.experience === "regular" && !gentle(a) ? (a.age < 18 || a.age >= 65 ? 2 : 3) : a.experience === "some" && !gentle(a) ? 2 : 1;
    return Math.min(gentle(a) ? 2 : 3, start + Math.floor(step / 4));
  };
  const allowed = (a, one, spare = a.spare) => (!one.gear.length || one.gear.some((thing) => a.gear.includes(thing))) && !one.loads.some((area) => spare.includes(area));

  // Sets, repetitions, rest. Every step changes only one thing: first more repetitions, then one more set, then a harder exercise.
  const amounts = (a, state, one) => {
    const phase = state.step % 4, young = a.age < 18;
    const small = young || a.age >= 65 || a.experience === "new" || gentle(a);
    let sets = (a.experience === "new" ? (young || gentle(a) ? 1 : 2) : a.experience === "some" || small ? 2 : 3) + (phase >= 2 ? 1 : 0);
    sets = Math.min(sets, small ? 3 : 4);
    if (state.easy) sets = Math.max(1, sets - 1);
    const heavy = !small && a.goals.includes("strength") && one.gear.length && one.level >= 2 && (a.gear.includes("dumbbell") || a.gear.includes("gym"));
    const long = a.goals.includes("endurance") && !heavy;
    let [low, high] = heavy ? [5, 8] : young ? [8, 12] : long ? [12, 18] : [8, 12];
    if (one.id === "slow-down" || one.id === "pull-up") [low, high] = [3, 5];
    const extra = phase % 2 ? (heavy ? 1 : 2) : 0;
    const each = one.sides ? " on each side" : "";
    const text = one.unit === "seconds" ? `${long ? 25 + extra * 5 : 15 + extra * 5} to ${long ? 40 + extra * 5 : 30 + extra * 5} seconds${each}`
      : one.unit === "steps" ? `${20 + extra * 5} steps${each}` : `${low + extra} to ${high + extra} times${each}`;
    const rest = heavy ? 150 : long ? 45 : 75;
    const once = (one.sides ? 70 : 42) + rest; // seconds for one set with its rest
    return { sets, text, rest, once, seconds: sets * once + 30 };
  };

  const orders = {
    A: ["squat", "push", "pull", "core", "hinge", "carry", "single"],
    B: ["hinge", "pull", "push", "core", "single", "balance", "squat"]
  };

  const strengthSession = (a, state, turn) => {
    const letter = turn % 2 ? "B" : "A", top = levelNow(a, state.step);
    const order = [...orders[letter]];
    if (a.goals.includes("core")) order.splice(1, 0, "core");          // core comes early, and once more later
    if (a.age >= 65 || a.goals.includes("agility")) { order.splice(order.indexOf("balance"), order.includes("balance") ? 1 : 0); order.splice(2, 0, "balance"); }
    const budget = (a.minutes - 8) * 60; // warm-up and cool-down take about 8 minutes
    const chosen = []; let used = 0;
    for (const group of order) {
      const slot = `${letter}-${group}-${chosen.filter((item) => item.one.group === group).length}`;
      const fits = D.exercises.filter((one) => one.group === group && one.level <= top && allowed(a, one) && !chosen.some((item) => item.one === one));
      if (!fits.length) continue;
      const best = Math.max(...fits.map((one) => one.level));
      const good = fits.filter((one) => one.level === best);
      const one = fits.find((x) => x.id === state.swaps[slot]) || good[turn % good.length];
      const plan = amounts(a, state, one);
      if (chosen.length >= 2 && used + plan.seconds > budget) continue;
      if (chosen.length >= 7) break;
      used += plan.seconds;
      // Everything else from the same group that this person can do, easiest first
      const others = fits.filter((x) => x !== one).sort((x, y) => x.level - y.level);
      chosen.push({ slot, one, ...plan, others });
    }
    // Short sessions: take away sets until everything fits into the time
    while (used > budget && chosen.some((item) => item.sets > 1)) {
      const most = chosen.reduce((x, y) => (y.sets * y.once > x.sets * x.once && y.sets > 1 ? y : x), chosen.find((item) => item.sets > 1));
      most.sets--; used -= most.once;
    }
    const finish = a.minutes >= 25 && budget - used > 240 ? Math.floor((budget - used) / 60) : 0;
    return { kind: "strength", title: `Full-body strength ${letter}`, warmup: D.warmups.strength, exercises: chosen, finish: Math.min(10, finish), minutes: Math.round((used + 480) / 60) + Math.min(10, finish) };
  };

  const cardioWays = (a) => D.cardio.filter((one) => allowed(a, one) && !(one.loads.includes("jumping") && (a.experience === "new" || a.age >= 65 || gentle(a))));

  const cardioSession = (a, state, turn) => {
    const start = { new: 10, some: 18, regular: 25 }[a.experience] * (gentle(a) ? 0.8 : 1);
    const grown = start * (1 + 0.1 * state.step) * (state.easy ? 0.7 : 1);
    const minutes = Math.max(5, Math.min(a.minutes - 8, Math.round(grown)));
    const quick = turn % 2 === 1 && a.experience !== "new" && !gentle(a) && a.age < 65 && !state.easy && a.goals.some((id) => ["cardio", "athletic"].includes(id));
    return { kind: "cardio", title: quick ? "Heart and lungs, with faster minutes" : "Heart and lungs, steady", warmup: D.warmups.cardio, ways: cardioWays(a), main: minutes,
      text: quick ? `${minutes} minutes: 1 minute faster, 2 minutes easy, and again. In the faster minute you can say only a few words.` : `${minutes} minutes without a break if you can. You should still be able to talk, but not sing.`, minutes: minutes + 8 };
  };

  const agilitySession = (a, state, turn) => {
    const top = Math.min(levelNow(a, state.step), a.age >= 65 || gentle(a) ? 1 : 3);
    const fits = D.agility.filter((one) => one.level <= top && !one.loads.some((area) => a.spare.includes(area)));
    const count = a.minutes >= 40 ? 4 : 3, rounds = Math.max(1, (a.minutes >= 40 ? 3 : 2) + (state.step % 4 >= 2 ? 1 : 0) - (state.easy ? 1 : 0));
    const sorted = [...fits].sort((x, y) => y.level - x.level);
    const drills = Array.from({ length: Math.min(count, sorted.length) }, (_, i) => sorted[(i + turn) % sorted.length]);
    const used = drills.length * rounds * 65 / 60, rest = Math.max(0, Math.min(15, Math.floor(a.minutes - 8 - used)));
    return { kind: "agility", title: "Coordination and agility", warmup: D.warmups.agility, drills, text: `${MB.plural(rounds, "round")} of each: 25 seconds, then 40 seconds rest. Clean steps count more than fast ones.`, easy: rest >= 5 ? rest : 0, ways: cardioWays(a), minutes: Math.round(used + 8 + (rest >= 5 ? rest : 0)) };
  };

  const stretches = (a, turn, count) => {
    const fits = D.mobility.filter((one) => !one.loads.some((area) => a.spare.includes(area)));
    return Array.from({ length: Math.min(count, fits.length) }, (_, i) => fits[(i + turn * count) % fits.length]);
  };

  const mobilitySession = (a, state, turn) => {
    const moves = stretches(a, turn, Math.max(4, Math.min(9, Math.round((a.minutes - 5) / 3))));
    return { kind: "mobility", title: "Mobility and easy movement", warmup: D.warmups.mobility, moves, minutes: Math.min(a.minutes, 5 + moves.length * 2 + 3) };
  };

  // The whole week, ready to show
  const makePlan = (state) => {
    const a = state.answers, group = groupOf(a.age);
    if (group === "child") return { group, notes: [] };
    const turns = {}, makers = { strength: strengthSession, cardio: cardioSession, agility: agilitySession, mobility: mobilitySession };
    const sessions = weekOf(a).map(({ day, kind }) => {
      const turn = turns[kind] = (turns[kind] ?? -1) + 1;
      const session = makers[kind](a, state, turn);
      return { day, dayName: dayNames[day], ...session, cooldown: kind === "mobility" ? [] : stretches(a, day, a.minutes >= 40 || a.goals.includes("mobility") ? 3 : 2) };
    });
    const strong = sessions.filter((one) => one.kind === "strength").length;
    const notes = [];
    if (a.days.length > 5) notes.push("You chose more than 5 days. The plan uses 5, because your body gets stronger while it rests. Walk or play on the other days if you like.");
    if (strong < 2) notes.push("Two strength days a week work best. Choose two days that don't follow each other, and the plan adds the second one.");
    if (sessions.some((one) => one.kind === "strength" && !one.exercises.some((item) => ["squat", "single"].includes(item.one.group))) && a.spare.includes("knees")) notes.push("Your knees get a rest: hip and side exercises train your legs instead.");
    return { group, sessions, notes, level: levelNow(a, state.step), restDays: dayNames.filter((_, i) => !sessions.some((one) => one.day === i)) };
  };

  // ==================== THE WEEKLY CHECK-IN ====================
  // form: { done, effort, recovery, sleep, pain, where, tests }. Gives back the new state.
  // The order matters: danger first, then pain, then tiredness. Only when all of that is fine may the plan get harder.
  const checkIn = (state, form, now = Date.now()) => {
    const a = { ...state.answers }, planned = Math.max(1, makePlan(state).sessions.length);
    const last = state.weeks.length ? state.weeks[state.weeks.length - 1].at : state.madeAt;
    const early = now - last < 6 * DAY;
    const next = { ...state, answers: a, easy: false, log: [] }, why = [];
    let change = "same";
    const slept = sleepsEnough(a.age, form.sleep);

    if (form.pain === "danger") {
      change = "stop"; next.stopped = true; next.good = 0; next.easy = true; next.step = Math.max(0, state.step - 2);
      why.push("Chest pain, fainting or bad breathlessness has to be checked by a doctor before you train again.");
    } else if (form.pain === "area") {
      change = "down"; next.good = 0; next.easy = true; next.step = Math.max(0, state.step - 1);
      a.spare = choices.spare.filter((area) => a.spare.includes(area) || form.where.includes(area));
      why.push(form.where.length ? "Exercises that load the painful area are out, and next week is easier." : "Next week is easier. Leave out every exercise that hurts.", "If it isn't better in a week, or it's strong, swollen or numb, see a doctor or physical therapist.");
    } else if (form.effort === "hard" || form.recovery === "tired") {
      change = "down"; next.good = 0; next.easy = true; next.step = Math.max(0, state.step - (form.effort === "hard" ? 1 : 0));
      why.push(form.effort === "hard" ? "It was too hard, so next week has fewer sets." : "You're worn out, so next week has fewer sets. That's part of training.");
      if (!slept) why.push(`Sleep comes first: ${sleepNeed(a.age).join(" to ")} hours a night are recommended at your age.`);
    } else if (form.done > planned + 1) {
      next.good = 0; why.push("You trained more often than planned. More isn't better here: your muscles build up on the rest days. The plan stays as it is.");
    } else if (form.done / planned < 0.7) {
      next.good = 0; why.push(form.done ? "Not every session fit into your week. That happens, and the plan stays the same." : "No session this week. Just start again, nothing is lost.");
      if (state.weeks.length && state.weeks[state.weeks.length - 1].done / state.weeks[state.weeks.length - 1].planned < 0.7) why.push("It's the second week like this. Fewer days or shorter sessions may fit your life better. You can change that under \"My answers\".");
    } else if (early) {
      why.push("Less than a week has passed since the last change, so nothing gets harder yet.");
    } else if (!slept) {
      next.good = 0; why.push(`Your training went well, but you slept less than the recommended ${sleepNeed(a.age).join(" to ")} hours. The plan waits until you sleep more.`);
    } else {
      next.good = state.good + 1;
      const wanted = careful(a) ? 2 : 1;
      if ((state.weeks.length + 1) % 5 === 0) { next.easy = true; next.good = state.good; why.push("Every fifth week is an easier one, so your body can catch up. After it you go on."); }
      else if (next.good < wanted) why.push("A good week. One more like this, and the plan gets a little harder.");
      else if (state.step >= 11) why.push("You've reached the top step of this planner. Keep going, or ask a trainer for a plan that goes further.");
      else {
        change = "up"; next.step = state.step + 1; next.good = 0;
        why.push(["More repetitions or a little more time.", "One more set or round for most exercises.", "More repetitions or a little more time.", "Harder versions of some exercises, with fewer sets again."][state.step % 4]);
        if (form.effort === "easy") why.push("It felt easy, and that's a good sign. The plan still moves one step at a time, because joints and tendons adapt more slowly than muscles.");
      }
    }
    next.weeks = [...state.weeks, tidyWeek({ ...form, at: now, planned, change, why })].slice(-104);
    return next;
  };

  // ==================== FOOD ====================
  const contains = (id) => D.ingredients[id][2].split(" ").filter(Boolean);
  const banned = (a) => new Set([...a.avoid, ...({ nopork: ["pork"], vegetarian: ["meat", "fish"], vegan: ["meat", "fish", "dairy", "egg"] })[a.diet] || []]);
  const eats = (a, id) => {
    const no = banned(a);
    const words = a.dislike.toLowerCase().split(/[,;\n]| and /).map((word) => word.trim().replace(/s$/, "")).filter((word) => word.length > 2);
    return !contains(id).some((thing) => no.has(thing)) && !words.some((word) => D.ingredients[id][0].toLowerCase().includes(word) || id.includes(word));
  };
  const isCheap = (meal) => meal.parts.every((id) => D.ingredients[id][3]);
  const mealsFor = (a, kind) => {
    const fits = D.meals.filter((meal) => meal.kind === kind && meal.parts.every((id) => eats(a, id)));
    const cheap = fits.filter(isCheap);
    if (a.budget === "tight" && cheap.length) return cheap;
    return a.budget === "middle" ? [...cheap, ...fits.filter((meal) => !isCheap(meal))] : fits;
  };
  // Seven days of meals. With little money the same meal comes twice in a row, because leftovers save the most.
  const mealWeek = (state) => {
    const a = state.answers;
    return dayNames.map((dayName, day) => ({ dayName, meals: ["breakfast", "lunch", "dinner", "snack"].map((kind) => {
      const pool = mealsFor(a, kind);
      return { kind, meal: pool.length ? pool[((a.budget === "tight" ? day >> 1 : day) + state.meals * 3) % pool.length] : null };
    }) }));
  };
  const shopping = (week) => {
    const ids = [...new Set(week.flatMap(({ meals }) => meals.flatMap(({ meal }) => (meal ? meal.parts : []))))];
    const parts = {};
    for (const id of ids) (parts[D.ingredients[id][1]] ||= []).push(D.ingredients[id][0]);
    return Object.entries(parts).map(([name, items]) => [name, items.sort()]);
  };
  const foodsFor = (a) => D.foodGroups.map(([name, why, ids]) => ({ name, why, foods: ids.split(" ").filter((id) => eats(a, id)).map((id) => ({ name: D.ingredients[id][0], cheap: !!D.ingredients[id][3] })) }));
  const swapsFor = (a) => D.swaps.filter(([from, id]) => (!id || eats(a, id)) && !(banned(a).has("meat") && /chicken|meat|beef|fish/i.test(from))).filter(([from], i, all) => all.findIndex((one) => one[0] === from) === i) // every food only once
    .map(([from, id, why, other]) => [from, other || (id ? D.ingredients[id][0] : /drinks/.test(from) ? "Water" : "Store brands"), why]);

  MB.fitness = { choices, load, save, erase, tidy, groupOf, mustAsk, gentle, careful, mayHaveNumbers, sleepNeed, sleepsEnough, estimate, readWish, dayNames, makePlan, checkIn, mealWeek, mealsFor, shopping, foodsFor, swapsFor, eats, measures, DAY };
})();
