// fitness-data.js = everything the Fitness Planner knows: goals, exercises, foods and meals.
// js/services/fitness.js chooses from these lists, and js/pages/fitness.js shows the result.
//
// SAFETY RULES for everybody who changes this file (they come from the project brief):
//   - never a promise about how a body will look, and no comparing with other people's bodies
//   - no diets, no fasting, no drinking less, no "burn off your food"
//   - nobody under 18 sees calorie, weight or body numbers
//   - no training through pain
window.MB = window.MB || {};

(() => {
  // ==================== GOALS ====================
  // train = what training can change, genes = what differs from person to person, time = an honest time
  const goals = [
    { id: "strength", icon: "hammer", title: "Get stronger overall", more: "Lift, push, pull and carry more",
      train: "Strength responds well to training at almost any age. Much of the first progress comes from your nerves learning the movement.",
      genes: "How strong you can get in the end, and how fast, differs from person to person. So does the shape of your muscles.",
      time: "Exercises often feel easier after 2 to 4 weeks. Clear progress takes about 2 to 3 months.", words: /strong|strength|lift|carry|heavy|pull.?ups?|muscle.?up/ },
    { id: "endurance", icon: "rotate-ccw", title: "Muscular endurance", more: "Keep going for more repetitions",
      train: "Doing more repetitions before you get tired is one of the quickest things to improve.",
      genes: "Some people have more muscle fibers for long efforts, others more for short ones. Everybody can improve.",
      time: "Many people notice more repetitions after 3 to 6 weeks.", words: /muscular endurance|more (reps|push|pull|sit)|push.?ups?|get tired|stamina/ },
    { id: "cardio", icon: "gauge", title: "Heart and lung fitness", more: "Stairs, running, breath",
      train: "Your heart and lungs adapt to regular movement. Walking fast is enough to begin.",
      genes: "Two people can follow the same plan and improve by different amounts.",
      time: "Stairs and brisk walks often feel easier after 4 to 6 weeks.", words: /cardio|heart|run|jog|marathon|5 ?k|10 ?k|breath|stairs|cycl|bike|swim|hike|hiking|endurance|stamina/ },
    { id: "athletic", icon: "zap", title: "Athletic performance", more: "Speed, jumping, sport",
      train: "Strength, technique and short fast efforts all help in sport. Practicing the sport itself helps most.",
      genes: "Top speed and jump height depend a lot on genes. Your own best is still trainable.",
      time: "Plan 2 to 3 months for a change you can measure.", words: /sport|athlet|faster|speed|sprint|jump|dunk|basketball|soccer|football|tennis|volleyball|martial|boxing|dance|team/ },
    { id: "core", icon: "target", title: "Core strength and stability", more: "A steady middle for everything else",
      train: "The muscles around your middle get stronger and hold you steady when you lift, run or sit.",
      genes: "Whether stomach muscles can be seen depends mostly on genes and on where a body stores fat. That says little about how strong they are.",
      time: "Holding positions longer often works after 3 to 6 weeks.", words: /core|posture|stable|stability|plank|\babs\b|six.?pack|stomach/ },
    { id: "mobility", icon: "compass", title: "Mobility and flexibility", more: "Move further, feel less stiff",
      train: "Regular gentle stretching and moving through the full range make most joints freer.",
      genes: "The shape of your joints sets a limit. Some people will never do the splits, and that's normal.",
      time: "Short practice on many days works better than one long session. Give it 4 to 8 weeks.", words: /flexib|mobil|stiff|stretch|splits|touch my toes|bend/ },
    { id: "balanced", icon: "layers", title: "Balanced full-body strength", more: "A bit of everything, nothing forgotten",
      train: "Training legs, hips, pushing, pulling and core in the same week builds a body that's useful every day.",
      genes: "Some movements will always feel more natural to you than others.",
      time: "Expect the first clear progress after about 2 months.", words: /balanced|full.?body|whole body|overall|healthy|in shape|fit\b|fitter|everyday|play with my (kids|children)|energy/ },
    { id: "agility", icon: "history", title: "Coordination and agility", more: "Quick feet, balance, reactions",
      train: "Your brain learns new movements by repeating them often, slowly at first.",
      genes: "Some people pick up movements faster. Practice counts more than talent at the start.",
      time: "New steps often feel natural after 2 to 4 weeks.", words: /agil|coordinat|balance|quick feet|reaction|clumsy|footwork/ },
    { id: "muscle", icon: "mountain", title: "Healthy muscle development", more: "Build muscle at a healthy pace",
      train: "Muscles grow when training, enough food and enough sleep come together for months.",
      genes: "How much muscle you build, how fast, and what shape it has depend strongly on genes, age and hormones. Nobody can choose the shape.",
      time: "It's slow. Plan 3 to 6 months, and expect strength to come first.", words: /muscle|bulk|bigger|arms|biceps|chest|shoulders|gain/ }
  ];

  // ==================== WORDS THAT NEED AN HONEST ANSWER ====================
  // The planner reads the wish in the student's own words. Each rule: what to look for, what to say, what to do instead.
  const honest = [
    { id: "hurt", find: /throw(ing)? up|purg|laxative|starv|stop eating|not eat|skip(ping)? (meals|food|breakfast|lunch|dinner)|\bfasting\b|water fast|crash diet/, care: true,
      title: "Eating less than your body needs makes training worse",
      text: "Skipping food takes away the energy you need to get stronger, and it can harm your heart, bones and mood. This planner never tells anybody to do it.",
      instead: "Eat regular meals. If food or eating worries you, talk to a doctor or to somebody you trust." },
    { id: "water", find: /dehydrat|water cut|cut(ting)? water|drink(ing)? less|sauna|sweat (it )?(off|out)|make weight|weight class|diuretic/, care: true,
      title: "Losing water is dangerous, and it isn't fitness",
      text: "Drinking less or sweating to weigh less can lead to heat illness, heart problems and worse performance. The planner has no plan for that.",
      instead: "Drink when you're thirsty and around training. If your sport has weight classes, talk to a doctor and your coach about the class that fits you as you are." },
    { id: "drugs", find: /steroid|sarms?\b|testosterone|\bhgh\b|growth hormone|clenbuterol|trenbolone|fat burner/, care: true,
      title: "No steroids, SARMs, hormones or fat burners",
      text: "They can harm your heart, liver and hormones for good, and what's sold online often isn't what the label says. Under 18 they can also stop growth.",
      instead: "Training, food and sleep do the work. If somebody pushes you to take something, or you already do, a doctor can help without judging you." },
    { id: "look", find: /look like|body like|physique (of|like)|built like|shredded|ripped|\blean\b|toned|aesthetic|v.?taper|hourglass|thigh gap|(smaller|slimmer|thinner|narrower|wider) (waist|hips|legs|thighs|arms|shoulders|face)|jaw ?line/,
      title: "Nobody can promise you a certain look",
      text: "Bones, muscle shape and where a body stores fat are mostly set by genes. Two people with the same plan end up looking different. Pictures are often posed, lit and edited too.",
      instead: "Choose something you can do and measure: more push-ups, a longer walk without a break, a steadier plank." },
    { id: "spot", find: /six.?pack|\babs\b|flat (stomach|belly)|belly fat|love handles|burn fat|double chin/,
      title: "You can train a muscle, but you can't choose where fat goes",
      text: "Core training makes your middle stronger. It doesn't take fat away from that place, and whether muscles show depends mostly on genes.",
      instead: "Train your core for what it does: a steady plank, safe lifting, less wobbling when you run." },
    { id: "weight", find: /lose .{0,20}(weight|pounds|lbs?|kg|kilos?|fat)|weight loss|drop .{0,12}(pounds|lbs?|kg|kilos?)|\bdiet\b|skinny|calorie deficit|\bcut(ting)?\b(?=.*(fat|weight|body))|slim/,
      title: "This planner doesn't make weight-loss plans",
      text: "Weight depends on many things: genes, sleep, medicine, stress and age. A web page can't see them, so it could do harm. Moving more is good for you at any weight.",
      instead: "Pick a fitness goal here. If you're thinking about your weight, a doctor or registered dietitian can look at the whole picture. Under 18, always go there first, together with a parent." },
    { id: "taller", find: /taller|grow .{0,12}(inch|cm|height)|height/,
      title: "Exercise doesn't make you taller",
      text: "Height comes from your genes, and from food and sleep while you grow. Hanging and stretching don't change it, and normal strength training with good form doesn't stop growth either.",
      instead: "Sleep and eat enough while you're growing, and train what you can change." },
    { id: "rush", find: /\b(in|within|by) (a|one|two|three|\d+) ?(day|week)s?\b|asap|as fast as possible|quick(ly)? as|overnight|before (summer|prom|the wedding|vacation)/,
      title: "This takes longer than you wish",
      text: "Bodies change over months. Doing much more at once mostly leads to pain and to giving up.",
      instead: "Use the first weeks to build the habit. Being regular matters more than being hard on yourself." },
    { id: "unkind", find: /hate my (body|self)|\bugly\b|disgust|ashamed|\bfat\b(?! (loss|source))|gross/, care: true,
      title: "You don't need a different body to begin",
      text: "Many people feel bad about how they look at some point. That feeling isn't a measure of your health or your worth.",
      instead: "Choose a goal about what your body can do. If these thoughts come often, tell somebody you trust or a doctor." },
    { id: "pain", find: /\bpain|hurts?\b|injur|surgery|hernia|torn|sciatica|slipped disc|arthritis/,
      title: "Pain needs somebody who can look at it",
      text: "A web page can't find out why something hurts. The wrong exercise can make it worse.",
      instead: "See a doctor or physical therapist first, and tell the planner which area to spare." },
    { id: "skill", find: /pull.?ups?|splits|handstand|back ?flip|muscle.?up|marathon|dunk/,
      title: "A skill needs steps in between",
      text: "Pull-ups, splits, handstands, dunks and long races are real goals. How long they take depends on where you start, and some, such as full splits or a dunk, aren't possible for every body.",
      instead: "Set the next step as your goal: a slow pull-up on the way down, a deeper stretch, a walk without a break. Learn handstands and flips only with a trained coach and mats." }
  ];

  // ==================== HEALTH QUESTIONS ====================
  // stop = no plan until a doctor says yes. soft = a gentle plan. private = no food numbers at all.
  const health = [
    { id: "heart", stop: true, words: "I have a heart condition, or I get chest pain or very short of breath" },
    { id: "faint", stop: true, words: "I get dizzy or faint, or I've passed out during exercise" },
    { id: "injury", stop: true, words: "I had surgery or an injury not long ago, or something hurts a lot right now" },
    { id: "pregnant", stop: true, words: "I'm pregnant, or I had a baby in the last few months" },
    { id: "illness", soft: true, words: "I have a long-term illness (such as diabetes, asthma or kidney disease), or I take medicine every day" },
    { id: "food", soft: true, words: "Food, eating or my weight worries me a lot, or I have or had an eating disorder" }
  ];

  // ==================== EXERCISES ====================
  // [id, name, group, level 1 to 3, things you need (one of them is enough), body parts it loads, "reps" or "seconds" or "steps", both sides?, how, watch out]
  const need = (words) => (words ? words.split(" ") : []);
  const exercises = [
    ["sit-stand", "Sit to stand", "squat", 1, "", "", "reps", false, "Sit on a steady chair, feet under your knees. Lean forward a little and stand up. Sit down again slowly.", "Put the chair against a wall so it can't slide. Use your hands if you need them."],
    ["leg-press", "Leg press machine", "squat", 1, "gym", "knees", "reps", false, "Feet as wide as your hips on the plate. Bend your knees as far as your lower back stays flat, then push.", "Don't lock your knees hard at the end. Ask the staff to show you the settings."],
    ["squat", "Bodyweight squat", "squat", 2, "", "knees", "reps", false, "Feet a bit wider than your hips. Sit back and down as if to a chair, chest up. Push the floor away.", "Go only as deep as your heels stay down and it doesn't hurt."],
    ["goblet", "Squat with a weight at your chest", "squat", 2, "dumbbell pack gym", "knees back", "reps", false, "Hold a dumbbell or a packed backpack close to your chest. Squat down with a long back, then stand up.", "Start light. If your back gets round, the weight is too heavy or you're too deep."],
    ["slow-squat", "Slow squat with a stop", "squat", 3, "", "knees", "reps", false, "Take 3 seconds down, wait 2 seconds at the bottom, stand up.", "Keep breathing. Stop before your form changes."],
    ["goblet-slow", "Slow squat with a weight", "squat", 3, "dumbbell pack gym", "knees back", "reps", false, "Hold the weight at your chest. 3 seconds down, 1 second stop, stand up strongly.", "Add weight only when every repetition looks the same."],

    ["side-leg", "Leg raise, lying on your side", "single", 1, "", "", "reps", true, "Lie on your side, legs long. Lift the upper leg about as high as your shoulder is wide, and lower it slowly.", "Toes point forward. Keep your hips from rolling back."],
    ["step-up", "Step-up on a low step", "single", 1, "", "knees", "reps", true, "Put the whole foot on the first stair. Stand up, then step down slowly.", "Hold the rail. The step must not move."],
    ["split-squat", "Split squat, holding on", "single", 2, "", "knees", "reps", true, "One foot forward, one back, a hand on a wall. Lower the back knee toward the floor, then come up.", "Smaller steps down are fine. The front heel stays on the floor."],
    ["reverse-lunge", "Step back into a lunge", "single", 2, "", "knees", "reps", true, "Step back, bend both knees, push back to standing.", "Go slowly. Hold on to something if you wobble."],
    ["rear-split", "Split squat with the back foot raised", "single", 3, "", "knees", "reps", true, "Put the back foot on a low, steady step. Lower straight down and come up through the front leg.", "Try it without weight first, near a wall."],

    ["bridge", "Bridge", "hinge", 1, "", "", "reps", false, "Lie on your back, knees bent. Press your feet down and lift your hips until your body is a straight line.", "Don't arch your back at the top. Squeeze your bottom instead."],
    ["hip-hinge", "Hip hinge with a broomstick", "hinge", 1, "", "", "reps", false, "Hold a stick along your back: head, upper back and bottom touch it. Push your hips back, then stand tall.", "The stick keeps touching all three places. That's how your back should feel when you lift."],
    ["one-bridge", "Bridge on one leg", "hinge", 2, "", "", "reps", true, "Like the bridge, with one foot off the floor.", "Hips stay level. Go back to two feet if they drop."],
    ["band-pull", "Hinge with a band", "hinge", 2, "band", "back", "reps", false, "Stand on the band and hold it. Push your hips back with a long back, then stand up tall.", "Check the band for cracks first. A torn band can snap back."],
    ["rdl", "Hinge with weights", "hinge", 2, "dumbbell pack gym", "back", "reps", false, "Hold the weights in front of your legs. Push your hips back, slide the weights down to your knees, stand up.", "Learn it with the broomstick first. Stop if you feel it in your lower back."],
    ["one-hinge", "Hinge on one leg", "hinge", 3, "", "", "reps", true, "Stand on one leg, one hand on a wall. Lean forward with a long back while the other leg goes back.", "Move slowly. It's fine if you don't get far."],
    ["deadlift", "Lift weights from the floor", "hinge", 3, "dumbbell gym", "back", "reps", false, "Stand between the weights, push your hips back, hold them, long back. Push the floor away and stand up.", "Have somebody who knows the lift check your form before you add weight."],

    ["wall-push", "Push-up at the wall", "push", 1, "", "", "reps", false, "Hands on the wall at chest height, body straight. Bend your elbows, then push away.", "The further away your feet, the harder it gets."],
    ["band-press", "Chest press with a band", "push", 1, "band", "", "reps", false, "Band around your upper back, ends in your hands. Push forward until your arms are nearly straight.", "Check the band for cracks first."],
    ["machine-press", "Chest press machine", "push", 1, "gym", "", "reps", false, "Handles at chest height, back against the pad. Push forward and come back slowly.", "Ask the staff to show you the settings."],
    ["incline-push", "Push-up on a table", "push", 2, "", "wrists shoulders", "reps", false, "Hands on the edge of a heavy table or on a stair. Body straight, chest to the edge, push away.", "Test first that the table can't tip or slide."],
    ["floor-press", "Press weights lying on the floor", "push", 2, "dumbbell", "shoulders", "reps", false, "Lie on your back, knees bent, weights above your chest. Lower your elbows gently to the floor, push up.", "Pick up and put down the weights by rolling to the side."],
    ["overhead", "Press weights overhead", "push", 2, "dumbbell gym", "shoulders back", "reps", false, "Weights at your shoulders, stomach firm. Press up until your arms are straight, lower slowly.", "If your back arches, take less weight."],
    ["push-up", "Push-up on the floor", "push", 3, "", "wrists shoulders", "reps", false, "Hands under your shoulders, body straight from head to heels. Lower your chest, push up.", "When your hips sag, stop or put your knees down."],
    ["heavy-floor-press", "Slow press on the floor", "push", 3, "dumbbell", "shoulders", "reps", false, "Like the press lying on the floor: 3 seconds down, 1 second stop, push up.", "Somebody nearby is good when you use more weight."],

    ["towel-pull", "Towel pull, sitting", "pull", 1, "", "", "seconds", false, "Sit with long legs, towel around your feet. Pull your elbows back and hold the pull, chest up.", "Pull only as hard as you can keep breathing."],
    ["floor-angel", "Lying arm raise", "pull", 1, "", "", "reps", false, "Lie on your stomach, forehead on a towel. Lift your arms a little, move them back to your hips and forward again.", "Your neck stays long. Small movements are enough."],
    ["band-row", "Row with a band", "pull", 1, "band", "", "reps", false, "Band around your feet or a solid post. Pull your elbows back past your ribs, come back slowly.", "Check the band and the post before you pull."],
    ["pulldown", "Pulldown machine", "pull", 1, "gym", "", "reps", false, "Sit with your legs under the pad. Pull the bar to your upper chest, let it up slowly.", "Never pull it behind your neck."],
    ["row", "Row with one arm", "pull", 2, "dumbbell pack gym", "", "reps", true, "One hand on a chair, back flat. Pull the weight to your hip, lower it slowly.", "Don't twist your body to get it up."],
    ["towel-door", "Slow lying pull with a stop", "pull", 2, "", "", "reps", false, "Lie on your stomach, arms forward. Pull your elbows to your ribs, hold for 3 seconds, reach forward again.", "Look at the floor so your neck stays long."],
    ["slow-down", "Pull-up, only the way down", "pull", 2, "bar", "shoulders", "reps", false, "Step up with a chair until your chin is over the bar. Lower yourself as slowly as you can, 3 to 5 seconds.", "Test the bar first. 3 to 5 repetitions are plenty."],
    ["row-heavy", "Row with one arm, with a stop", "pull", 3, "dumbbell pack gym", "", "reps", true, "Pull the weight to your hip, hold it for 2 seconds, lower it slowly.", "Use a weight you can really hold at the top."],
    ["pull-up", "Pull-up", "pull", 3, "bar", "shoulders", "reps", false, "Hang from the bar, pull your chest toward it, lower all the way.", "Test the bar first. Step down instead of dropping."],
    ["angel-slow", "Slow lying arm raise with a stop", "pull", 3, "", "", "reps", false, "Like the lying arm raise. Take 5 seconds for each direction and stop for 2 seconds at your hips.", "Stop when your lower back starts to work harder than your shoulders."],

    ["dead-bug", "Dead bug", "core", 1, "", "", "reps", true, "Lie on your back, arms up, knees over your hips. Lower one arm and the other leg, come back, change.", "Your lower back stays on the floor. Smaller movements if it lifts."],
    ["bird-dog", "Bird dog", "core", 1, "", "wrists knees", "reps", true, "On hands and knees, reach one arm forward and the other leg back. Hold for 2 seconds.", "Imagine a cup of water on your back."],
    ["knee-plank", "Plank from your knees", "core", 1, "", "shoulders", "seconds", false, "Elbows under your shoulders, knees on the floor, body straight from knees to head.", "Stop when your back starts to sag."],
    ["plank", "Plank", "core", 2, "", "shoulders", "seconds", false, "Elbows under your shoulders, legs long, body straight.", "Stop when your form goes. Longer than a minute isn't needed."],
    ["slow-bug", "Slow dead bug", "core", 2, "", "", "reps", true, "Like the dead bug, with 4 seconds down and a long breath out.", "Your lower back stays on the floor."],
    ["side-plank", "Side plank", "core", 2, "", "shoulders", "seconds", true, "On one elbow, body in a straight line. Knees on the floor make it easier.", "Your elbow is right under your shoulder."],
    ["band-hold", "Band press to the front", "core", 2, "band", "", "reps", true, "Fix the band beside you at chest height. Press your hands forward and don't let it turn you.", "Check that the band can't slip off."],
    ["reach-plank", "Plank with shoulder taps", "core", 3, "", "wrists shoulders", "reps", true, "In a push-up position, tap one shoulder with the other hand, then change.", "Hips stay quiet. Wider feet make it easier."],
    ["long-bug", "Dead bug with long legs", "core", 3, "", "", "reps", true, "Both legs long toward the ceiling. Lower one leg slowly, bring it back, change.", "Only as low as your lower back stays on the floor."],

    ["carry-one", "Carry a weight on one side", "carry", 1, "dumbbell pack gym", "", "steps", true, "Hold the weight in one hand like a suitcase and walk tall.", "Don't lean. Keep the floor clear."],
    ["carry-two", "Carry two weights", "carry", 2, "dumbbell gym", "", "steps", false, "One weight in each hand. Walk with short, calm steps.", "Put them down before your grip gives up."],

    ["one-leg", "Stand on one leg", "balance", 1, "", "", "seconds", true, "Stand beside a wall or counter and lift one foot.", "Keep a hand close to the wall."],
    ["heel-toe", "Heel-to-toe walk", "balance", 1, "", "", "steps", false, "Walk along a line, heel right in front of your toes.", "Walk beside a wall you can touch."],
    ["leg-reach", "One-leg stand with a reach", "balance", 2, "", "", "reps", true, "Stand on one leg and tap the floor with the other foot in front, beside and behind you.", "Bend the standing leg only a little."]
  ].map(([id, name, group, level, gear, loads, unit, sides, how, care]) => ({ id, name, group, level, gear: need(gear), loads: need(loads), unit, sides, how, care }));

  // ---------- moving for heart and lungs ----------
  // [id, name, things you need, body parts it loads, how]
  const cardio = [
    ["walk", "Brisk walk", "", "", "Walk as if you're a bit late."],
    ["march", "March and step in place", "", "", "Lift your knees, swing your arms, step to the side and back. Music helps. It's quiet too."],
    ["dance", "Dance", "", "", "Put on songs you like and keep moving."],
    ["bike", "Ride a bike", "bike gym", "", "An easy gear, legs turning quickly. Wear a helmet outside."],
    ["rower", "Rowing machine", "gym", "back", "Push with your legs first, then lean back and pull."],
    ["stairs", "Walk stairs", "", "knees", "Up at a steady pace, down slowly with a hand on the rail."],
    ["jog", "Easy jog", "", "knees jumping", "So slow that you can still talk. Walk whenever you want."],
    ["rope", "Jump rope", "", "knees jumping", "Low jumps on the front of your feet, short rounds."]
  ].map(([id, name, gear, loads, how]) => ({ id, name, gear: need(gear), loads: need(loads), how }));

  // ---------- agility and coordination ----------
  const agility = [
    ["cross-step", "Side steps with a cross", 1, "", "Step to the side, cross one foot in front, step, cross behind. Then go back."],
    ["wall-ball", "Throw and catch at a wall", 1, "", "Throw a soft ball with one hand, catch it with the other."],
    ["box-steps", "Box steps", 1, "", "Imagine a square on the floor. Step forward, side, back, side. Change direction every round."],
    ["ladder", "Ladder steps", 2, "", "Draw a ladder with chalk or tape. Two quick steps in every field, forward, then sideways."],
    ["shuffle", "Side shuffle and touch", 2, "knees", "Shuffle 5 steps to the side, touch the floor or your knee, shuffle back."],
    ["one-leg-catch", "Catch on one leg", 2, "", "Stand on one leg and throw a ball at the wall, or up in the air, and catch it."],
    ["line-hops", "Small line hops", 2, "knees jumping", "Hop over a line with both feet, forward and back. Land softly."],
    ["short-sprint", "Short fast run", 3, "knees jumping", "Run 10 to 20 yards at about 80%, then walk back slowly. Only on flat ground, after the warm-up."]
  ].map(([id, name, level, loads, how]) => ({ id, name, level, loads: need(loads), how }));

  // ---------- mobility ----------
  const mobility = [
    ["ankle", "Ankle rock at the wall", "", "One foot near a wall. Push the knee toward the wall, heel down. 10 slow times each side."],
    ["hip-front", "Hip stretch, half kneeling", "knees", "One knee on a cushion, the other foot forward. Tuck your bottom in and lean forward a little. 30 seconds each side."],
    ["hamstring", "Back of the legs, foot on a low step", "", "Heel on a low step, leg nearly straight. Lean forward with a long back. 30 seconds each side."],
    ["chest", "Chest stretch in a doorway", "shoulders", "Forearm on the door frame, step through gently. 30 seconds each side."],
    ["cat", "Cat and cow", "wrists knees", "On hands and knees, round your back slowly, then let it sink. 8 slow times."],
    ["open-book", "Open book", "", "Lie on your side, knees bent. Open the upper arm to the other side and follow it with your eyes. 6 times each side."],
    ["wall-slide", "Arms sliding up the wall", "", "Back to the wall, arms like a goalpost. Slide them up and down as far as it's comfortable. 8 times."],
    ["figure-four", "Hip stretch, sitting", "", "Sit on a chair, one ankle on the other knee. Lean forward with a long back. 30 seconds each side."],
    ["side-bend", "Side bend, standing", "", "One arm up, lean to the other side, breathe into your ribs. 20 seconds each side."]
  ].map(([id, name, loads, how]) => ({ id, name, loads: need(loads), how }));

  const warmups = {
    strength: ["March in place and swing your arms, 2 minutes", "Circle your hips and shoulders, 5 times each way", "Do the first exercise once with half the effort"],
    cardio: ["Start slowly for 3 to 5 minutes", "Circle your ankles, hips and shoulders"],
    agility: ["Walk or march for 3 minutes, faster and faster", "10 easy leg swings on each side, holding on", "Try every drill once at half speed"],
    mobility: ["Walk around or march for 2 minutes, so you don't stretch cold"]
  };

  // ==================== CHILDREN ====================
  // Under 13 there is no program with sets, only play. The guideline: an hour of moving every day, with muscles and bones on at least 3 days.
  const kids = [
    ["Climb and hang", "Playground bars, climbing frames or a tree with a grown-up. Good for muscles."],
    ["Chase games", "Tag, capture the flag, races to the next lamp post."],
    ["Jump day", "Jump rope, hopscotch, or jumping from line to line. Good for bones."],
    ["Ball day", "Throw, catch, kick or dribble, alone at a wall or with friends."],
    ["Animal walks", "Bear, crab, frog and flamingo across the room. Good for muscles."],
    ["Bike, scooter or swim", "A helmet on wheels, and a grown-up near water."],
    ["Family walk or dance", "Everybody chooses one song, or one turn on the way."]
  ];

  // ==================== FOOD ====================
  // id: [name, part of the shopping list, what it contains (for allergies and diets), costs little?]
  const ingredients = {
    oats: ["Oats", "Grains and bread", "gluten", 1], rice: ["Rice", "Grains and bread", "", 1], pasta: ["Whole-grain pasta", "Grains and bread", "gluten", 1], bread: ["Whole-grain bread", "Grains and bread", "gluten", 1],
    potato: ["Potatoes or sweet potatoes", "Fruit and vegetables", "", 1], tortilla: ["Corn tortillas", "Grains and bread", "", 1], ricecakes: ["Rice cakes", "Grains and bread", "", 1], quinoa: ["Quinoa", "Grains and bread", "", 0],
    banana: ["Bananas", "Fruit and vegetables", "", 1], apple: ["Apples", "Fruit and vegetables", "", 1], berries: ["Frozen berries", "Fruit and vegetables", "", 0], orange: ["Oranges", "Fruit and vegetables", "", 1],
    frozenveg: ["Frozen mixed vegetables", "Fruit and vegetables", "", 1], carrot: ["Carrots", "Fruit and vegetables", "", 1], cabbage: ["Cabbage", "Fruit and vegetables", "", 1], spinach: ["Frozen spinach", "Fruit and vegetables", "", 1],
    tomato: ["Canned tomatoes", "Cans and jars", "", 1], salad: ["Lettuce, cucumber, tomatoes", "Fruit and vegetables", "", 0], pepper: ["Bell peppers", "Fruit and vegetables", "", 0], onion: ["Onions", "Fruit and vegetables", "", 1], avocado: ["Avocado", "Fruit and vegetables", "", 0],
    beans: ["Canned or dried beans", "Cans and jars", "", 1], lentils: ["Lentils", "Cans and jars", "", 1], chickpeas: ["Chickpeas", "Cans and jars", "", 1], hummus: ["Hummus", "Cans and jars", "sesame", 0], tofu: ["Tofu", "Protein foods", "soy", 1],
    eggs: ["Eggs", "Protein foods", "egg", 1], chicken: ["Chicken thighs or breast", "Protein foods", "meat", 0], turkey: ["Ground turkey", "Protein foods", "meat", 0], beef: ["Lean ground beef", "Protein foods", "meat", 0], pork: ["Pork loin", "Protein foods", "meat pork", 0],
    tuna: ["Canned tuna", "Cans and jars", "fish", 1], salmon: ["Salmon, fresh or canned", "Protein foods", "fish", 0],
    milk: ["Milk", "Milk and yogurt", "dairy", 1], soymilk: ["Soy milk with calcium", "Milk and yogurt", "soy", 1], yogurt: ["Plain yogurt", "Milk and yogurt", "dairy", 1], cottage: ["Cottage cheese", "Milk and yogurt", "dairy", 0], cheese: ["Cheese", "Milk and yogurt", "dairy", 0],
    peanut: ["Peanut butter", "Cans and jars", "nuts", 1], nuts: ["Nuts", "Cans and jars", "nuts", 0], seeds: ["Sunflower or pumpkin seeds", "Cans and jars", "", 1], oil: ["Olive or canola oil", "Cans and jars", "", 1], salsa: ["Salsa", "Cans and jars", "", 1], broth: ["Vegetable broth", "Cans and jars", "", 1]
  };

  // [name, kind, ingredients, how]. A meal that costs little has only cheap ingredients, js/services/fitness.js checks that.
  const meals = [
    ["Oatmeal with banana and peanut butter", "breakfast", "oats banana peanut milk", "Cook the oats in milk, stir in the rest."],
    ["Oatmeal with apple and seeds", "breakfast", "oats apple seeds soymilk", "Cook the oats in soy milk with small pieces of apple."],
    ["Eggs on toast with an orange", "breakfast", "eggs bread orange", "Fry or boil the eggs."],
    ["Yogurt with berries and oats", "breakfast", "yogurt berries oats", "Mix it the evening before and it's ready."],
    ["Potato and egg pan", "breakfast", "potato eggs onion spinach oil", "Good for leftover potatoes."],
    ["Beans in warm tortillas", "breakfast", "beans tortilla salsa", "Warm the beans, mash a few, roll them up."],
    ["Rice porridge with banana and seeds", "breakfast", "rice banana seeds", "Cook leftover rice with water until it's soft."],
    ["Peanut butter toast with banana", "breakfast", "bread peanut banana", "Ready in 3 minutes."],
    ["Tofu scramble with peppers", "breakfast", "tofu pepper onion potato oil", "Crumble the tofu and fry it with the vegetables."],
    ["Cottage cheese with fruit", "breakfast", "cottage berries bread", "With a slice of bread on the side."],

    ["Lentil soup with bread", "lunch", "lentils carrot onion tomato broth bread", "Make a big pot and freeze some."],
    ["Lentil and potato stew", "lunch", "lentils potato carrot onion broth", "Everything in one pot, about 30 minutes."],
    ["Tuna and bean salad", "lunch", "tuna beans onion carrot oil", "Mix it in a bowl. No cooking."],
    ["Chickpea and cabbage bowl with rice", "lunch", "chickpeas cabbage carrot rice oil", "Fry the chickpeas until they're crisp."],
    ["Bean and rice bowl", "lunch", "beans rice salsa frozenveg", "Good with leftover rice."],
    ["Egg fried rice", "lunch", "eggs rice frozenveg onion oil", "Use cold rice from yesterday."],
    ["Chicken and salad wrap", "lunch", "chicken tortilla salad yogurt", "Use leftover chicken."],
    ["Hummus sandwich with vegetables", "lunch", "hummus bread salad carrot", "Easy to take with you."],
    ["Baked potato with cottage cheese", "lunch", "potato cottage salad", "Bake several potatoes at once."],
    ["Quinoa bowl with chickpeas and avocado", "lunch", "quinoa chickpeas avocado pepper", "Cook the quinoa for two days."],

    ["Chicken, rice and vegetables", "dinner", "chicken rice frozenveg oil", "One pan, about 25 minutes."],
    ["Bean chili with rice", "dinner", "beans tomato onion carrot rice", "Tastes even better the next day."],
    ["Pasta with lentil tomato sauce", "dinner", "pasta lentils tomato onion oil", "Lentils instead of meat, and it fills you up."],
    ["Tuna pasta with spinach", "dinner", "pasta tuna spinach tomato", "Ready when the pasta is."],
    ["Turkey and bean tacos", "dinner", "turkey beans tortilla salsa cabbage", "Half meat, half beans costs less."],
    ["Baked salmon with potatoes", "dinner", "salmon potato frozenveg oil", "Canned salmon works as patties."],
    ["Tofu and vegetable stir-fry with rice", "dinner", "tofu frozenveg cabbage rice oil", "Press the tofu dry first, so it gets crisp."],
    ["Chickpea curry with rice", "dinner", "chickpeas tomato spinach onion rice", "With curry powder. Good for freezing."],
    ["Beef and cabbage pan with potatoes", "dinner", "beef cabbage onion potato", "A little beef goes a long way."],
    ["Pork loin with sweet potatoes and cabbage", "dinner", "pork potato cabbage oil", "Leftovers fit in tortillas."],
    ["Egg and vegetable pan with potatoes", "dinner", "eggs potato frozenveg onion oil", "Use whatever vegetables you have."],

    ["Apple with peanut butter", "snack", "apple peanut", ""],
    ["Yogurt with a banana", "snack", "yogurt banana", ""],
    ["Boiled egg and carrots", "snack", "eggs carrot", ""],
    ["Rice cakes with mashed beans", "snack", "ricecakes beans", ""],
    ["Orange and a handful of seeds", "snack", "orange seeds", ""],
    ["Fruit and nuts", "snack", "apple nuts", ""],
    ["Carrots and hummus", "snack", "carrot hummus", ""],
    ["Glass of milk and a slice of bread", "snack", "milk bread", ""],
    ["Roasted chickpeas and an apple", "snack", "chickpeas apple oil", ""]
  ].map(([name, kind, parts, how]) => ({ name, kind, parts: parts.split(" "), how }));

  // What each part of a plate is good for, with foods from the list above
  const foodGroups = [
    ["Protein foods", "They repair and build muscle. Have some at every meal.", "beans lentils chickpeas eggs tofu tuna chicken turkey beef pork salmon yogurt cottage milk soymilk peanut"],
    ["Carbohydrates", "They're the fuel for training and thinking. Choose whole grains often.", "oats rice pasta bread potato tortilla quinoa banana"],
    ["Healthy fats", "Your body needs them for hormones and vitamins.", "oil peanut nuts seeds avocado salmon hummus"],
    ["Fruit and vegetables", "Vitamins and fiber. Frozen and canned ones count too.", "frozenveg cabbage carrot spinach tomato onion banana apple orange berries salad pepper"]
  ];

  // [instead of, take, why, other words for "take"]. A swap is only shown when the new food fits the person's diet.
  const swaps = [
    ["Protein powder or bars", "yogurt", "Normal food has protein too, and costs less"], ["Protein powder or bars", "beans", "Normal food has protein too, and costs less"],
    ["Fresh berries", "berries", "Frozen ones last longer and often cost less"], ["Fresh fish", "tuna", "Canned fish is cheaper and keeps for months"],
    ["Chicken breast", "chicken", "Thighs cost less and stay juicy", "Chicken thighs"], ["Half of the meat in a sauce", "lentils", "You'll hardly notice, and it costs less"],
    ["Fresh vegetables that go bad", "frozenveg", "Nothing gets thrown away"], ["Quinoa", "rice", "Same job on the plate for less"],
    ["Small instant oatmeal packs", "oats", "A big bag costs much less per bowl"], ["Beef", "tofu", "Protein for less"], ["Nuts", "seeds", "Sunflower seeds are often the cheapest"],
    ["Sports drinks", "", "Water is enough for training up to about an hour"], ["Brand names", "", "They cost less, and you often can't taste a difference"]
  ];

  // Where the general rules come from. Shown on the page, so people can read more.
  const sources = [
    ["Physical Activity Guidelines for Americans", "https://odphp.health.gov/our-work/nutrition-physical-activity/physical-activity-guidelines/current-guidelines/top-10-things-know"],
    ["CDC: how much sleep people need", "https://www.cdc.gov/sleep/about/"],
    ["ACSM: strength training guidelines of 2026", "https://acsm.org/resistance-training-guidelines-update-2026/"],
    ["Position statement on strength training for young people", "https://pubmed.ncbi.nlm.nih.gov/24055781/"],
    ["Dietary Guidelines for Americans 2025 to 2030, a summary", "https://www.aafp.org/pubs/afp/issues/2026/0700/practice-guidelines-dietary-guidelines.html"]
  ];

  MB.fitnessData = { goals, honest, health, exercises, cardio, agility, mobility, warmups, kids, ingredients, meals, foodGroups, swaps, sources };
})();
