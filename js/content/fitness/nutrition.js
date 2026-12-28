// nutrition.js = the short lessons about protein, carbohydrates, fat, fiber, water, vitamins and minerals.
// The food lists below each lesson aren't written here: js/services/food.js finds them in the USDA values.
// RULES: general education only. "doctor" never says that somebody has a deficiency, only when to have it checked.
window.MB = window.MB || {};

MB.nutrition = {
  big: [
    { id: "protein", name: "Protein", does: "Your body builds and repairs muscle, skin and blood with it.",
      know: ["Spread it over the day: some at breakfast, lunch and dinner works better than everything at night.", "Beans, lentils, eggs, yogurt, tofu and canned fish cost much less than most meat.", "Beans together with grains, such as rice and beans, give you all the building blocks. They don't have to be in the same meal.", "Kidney disease changes how much is right. Ask your doctor then."] },
    { id: "carbs", name: "Carbohydrates", does: "They're the main fuel for your brain and for training.",
      know: ["Whole grains, beans, potatoes and fruit bring fiber, vitamins and minerals along.", "At least half of your grains as whole grains is a good goal: oats, brown rice, whole-wheat bread or pasta.", "Sweet drinks and candy give energy too, but little else. They're for sometimes.", "Eat some 1 to 3 hours before training, and have a normal meal afterwards."] },
    { id: "fat", name: "Fat", does: "It protects your organs, carries vitamins A, D, E and K, and your body makes hormones from it.",
      know: ["Unsaturated fat is the kind to choose most often: olive and canola oil, nuts, seeds, avocado and oily fish.", "Two kinds are essential, which means that your body can't make them: omega-6 and omega-3. Salmon, sardines, walnuts, flax, chia and canola oil have omega-3.", "Saturated fat is in butter, cheese and fatty meat. The advice is to keep it below a tenth of your energy.", "Eating too little fat isn't healthy either."] },
    { id: "fiber", name: "Fiber", does: "It keeps digestion moving, feeds good gut bacteria and helps you stay full.",
      know: ["Only plants have it: beans, whole grains, fruit, vegetables, nuts and seeds.", "Add it slowly over a few weeks and drink enough, or your stomach will complain.", "Small steps: beans in the soup, the peel on the potato, oats in the morning, fruit instead of juice."] }
  ],
  water: ["Water is the best choice. Drink with every meal and whenever you're thirsty.", "Milk, soup, fruit and vegetables count too.", "Drink more in hot weather and when you sweat.", "Pale yellow urine is a good sign. Dark yellow often means that you need more.", "Too much is dangerous as well. Never force down liters of water in a short time, and never drink less or sweat on purpose to weigh less."],
  small: [
    { id: "calcium", name: "Calcium", does: "Builds bones and teeth, and helps muscles and nerves work.", why: "Your bones store it for later, most of all while you're growing.", doctor: "Bones that break easily, or no milk products and no fortified foods for a long time." },
    { id: "iron", name: "Iron", does: "Carries oxygen in your blood.", why: "Growing, heavy periods and hard endurance training use more of it. Vitamin C in the same meal helps you take up iron from plants.", doctor: "Being tired, pale, dizzy or short of breath for weeks. Only a blood test shows the reason. Don't take iron pills without one, because too much is harmful." },
    { id: "magnesium", name: "Magnesium", does: "Helps with hundreds of jobs: muscles, nerves, energy, blood sugar.", why: "Whole grains, beans, nuts and greens have plenty, and white flour has little.", doctor: "Cramps, weakness or an uneven heartbeat that keep coming back." },
    { id: "potassium", name: "Potassium", does: "Keeps your fluids, muscles and heartbeat in balance.", why: "Most people get less than advised. Potatoes, beans, fruit and yogurt help.", doctor: "An uneven heartbeat or strong weakness. With kidney disease or some blood pressure medicine, ask before you eat much more of it." },
    { id: "zinc", name: "Zinc", does: "Helps you heal, grow and fight infections.", why: "Meat, seafood, beans, seeds and whole grains have it.", doctor: "Wounds that heal badly, or a lost sense of taste." },
    { id: "vitA", name: "Vitamin A", does: "Keeps your eyes, skin and defenses working.", why: "Orange and dark green vegetables give your body what it needs to make it.", doctor: "Trouble seeing in the dark. High-dose pills can harm, most of all in pregnancy." },
    { id: "vitB6", name: "Vitamin B6", does: "Helps you use protein and make blood and brain messengers.", why: "Chicken, fish, potatoes, chickpeas and bananas have it.", doctor: "Numb or tingling hands and feet. Very high doses from pills can cause this too." },
    { id: "vitB12", name: "Vitamin B12", does: "Needed for blood and nerves.", why: "It's only in animal foods and fortified foods. Vegans need a supplement or fortified foods, and older people often take it up less well.", doctor: "Tingling, numbness, trouble with balance or memory, or being very tired. A blood test can tell." },
    { id: "vitC", name: "Vitamin C", does: "Builds skin and blood vessels and helps you take up iron.", why: "Peppers, citrus, broccoli, strawberries and potatoes have it. Long cooking destroys part of it.", doctor: "Bleeding gums or bruises without a reason." },
    { id: "vitD", name: "Vitamin D", does: "Lets your body use calcium for bones and muscles.", why: "Your skin makes it in sunlight. Few foods have much: oily fish, eggs, and milk with added vitamin D. A food plan alone rarely reaches the full amount.", doctor: "Bone pain or weak muscles, little sun, or darker skin far from the equator: ask if a test or a supplement makes sense." },
    { id: "vitE", name: "Vitamin E", does: "Protects your cells.", why: "Vegetable oils, nuts, seeds and spinach have it.", doctor: "Too little is rare. If you take blood thinners, ask before you take high-dose pills." },
    { id: "vitK", name: "Vitamin K", does: "Lets your blood clot and helps bones.", why: "Green leafy vegetables, cabbage and broccoli are full of it.", doctor: "Bruises or bleeding without a reason. If you take warfarin, keep the amount steady and talk to your doctor first." },
    { id: "folate", name: "Folate", does: "Needed to make new cells and blood.", why: "Everybody who could become pregnant is advised to take 400 mcg of folic acid a day, besides food. Beans, greens and enriched grains have folate.", doctor: "Planning a pregnancy, or being very tired for weeks." },
    { id: "sodium", name: "Sodium (salt)", does: "Keeps fluids, nerves and muscles working.", why: "Most people get too much, mainly from packaged and restaurant food. This number is a limit, not a goal. Rinsing canned beans washes part of it away.", doctor: "High blood pressure, or cramps and confusion after sweating for hours." },
    { id: "iodine", name: "Iodine", does: "Your thyroid needs it to control energy and growth.", why: "Iodized salt, fish, milk and eggs have it. USDA's food table has no iodine values, so this site can't calculate it.", doctor: "A swelling at the front of your neck, or no iodized salt, fish and milk for a long time." }
  ],
  // Small habits for the food goals people choose
  tips: {
    variety: ["Buy one fruit or vegetable you haven't eaten this month.", "Change the bean, grain or vegetable in a recipe you already know."],
    balance: ["Look at your plate: half fruit and vegetables, a quarter protein, a quarter grains or potatoes.", "If a meal is mostly bread or pasta, add beans, eggs or yogurt and something green."],
    prep: ["Cook a double pot on one evening. Eat half tomorrow or freeze it.", "Boil eggs, rice and beans for three days at once."],
    learn: ["Read one short lesson below every other day.", "Compare two foods in the food list before you shop."],
    saving: ["Plan meals first, then shop with the list, and not when you're hungry.", "Compare the price per pound on the shelf, not the price of the package."]
  }
};
