// meals.js = the recipes of the Health and Fitness part, and how to swap one food for another.
// Nutrition, price and allergies aren't written here. js/services/food.js works them out from food-values.js.
//
// To add a recipe, copy one and change it. Amounts are grams for ONE person, of the part you eat, raw or as sold.
//   [name, kind, "food:grams food:grams", minutes, what you cook with, steps, from the cupboard, notes]
//   what you cook with: "" (nothing), "stove", "oven", "microwave", or several where one of them is enough: "stove/microwave"
//   from the cupboard: spices and water. They aren't counted in the price or the values.
//   notes: "freeze" = freezes well, "carry" = easy to take along
// FOOD SAFETY: a recipe with raw meat, fish or eggs must say how to know that it's done. The test page checks this.
window.MB = window.MB || {};

(() => {
  const done = { bird: "It's done when no pink is left and the thickest part reaches 165°F (74°C).", ground: "Cook it until no pink is left, 160°F (71°C) inside.", fish: "It's done when it's no longer glassy and falls apart with a fork, 145°F (63°C).", egg: "Cook until white and yolk are firm." };

  const recipes = [
    // ---------- breakfast ----------
    ["Oatmeal with banana and peanut butter", "breakfast", "oats:50 milk:240 banana:118 peanut:20", 8, "stove/microwave", ["Heat the oats and milk for about 5 minutes. Stir now and then.", "Slice the banana. Stir it in with the peanut butter."], "cinnamon"],
    ["Oatmeal with apple and seeds", "breakfast", "oats:50 soymilk:240 apple:120 sunflower:20", 10, "stove/microwave", ["Cut the apple into small pieces.", "Heat it with the oats and soy milk for about 6 minutes.", "Put the seeds on top."], "cinnamon"],
    ["Cold oats with berries", "breakfast", "oats:50 yogurt:150 milk:100 blueberries:80 chia:8", 5, "", ["Mix everything in a jar in the evening.", "Leave it in the fridge overnight. In the morning it's ready."], "", "carry"],
    ["Eggs on toast with an orange", "breakfast", "eggs:100 bread:64 canola:4 orange:140", 10, "stove", ["Heat the oil and fry the eggs. " + done.egg, "Toast the bread and put the eggs on it.", "Eat the orange with it."], "salt, pepper"],
    ["Potato and egg pan", "breakfast", "potato:200 eggs:100 onion:40 spinach:60 canola:10", 25, "stove", ["Cut the potatoes into small cubes and fry them in the oil for 15 minutes.", "Add the onion and spinach for 4 minutes.", "Pour in the beaten eggs. " + done.egg], "salt, pepper"],
    ["Beans in warm tortillas", "breakfast", "pinto:130 tortilla:78 salsa:60 cheddar:20", 8, "stove/microwave", ["Warm the beans and mash some of them.", "Warm the tortillas.", "Fill them with beans, salsa and cheese."], ""],
    ["Tortillas with beans and avocado", "breakfast", "blackdry:45 tortilla:78 salsa:60 avocado:50", 10, "stove", ["Use beans you cooked before (soak overnight, then boil until soft, about 90 minutes).", "Warm the beans and tortillas.", "Fill them with beans, avocado and salsa."], "cumin", "freeze"],
    ["Rice porridge with banana and seeds", "breakfast", "rice:50 soymilk:250 banana:118 pumpkinseeds:20", 25, "stove", ["Cook the rice in the soy milk and a cup of water until soft, about 20 minutes. Stir often.", "Put banana and seeds on top."], "cinnamon"],
    ["Peanut butter toast with banana", "breakfast", "bread:64 peanut:32 banana:118 milk:240", 4, "", ["Toast the bread if you can.", "Spread the peanut butter and put banana slices on it.", "Drink the milk with it."], ""],
    ["Tahini toast with pear and soy milk", "breakfast", "bread:64 tahini:20 pear:178 soymilk:240", 4, "", ["Toast the bread if you can and spread the tahini on it.", "Put thin slices of pear on top. Drink the soy milk with it."], ""],
    ["Tofu scramble with peppers", "breakfast", "tofu:150 pepper:80 onion:40 potato:170 canola:10", 25, "stove", ["Cut the potato small and fry it in the oil for 12 minutes.", "Crumble the tofu into the pan with the pepper and onion. Fry for 8 minutes."], "turmeric or curry powder, salt"],
    ["Cottage cheese with peaches and toast", "breakfast", "cottage:150 peaches:150 bread:64 flax:8", 4, "", ["Put the peaches and flaxseed on the cottage cheese.", "Eat it with toast."], ""],
    ["Greek yogurt with fruit and cereal", "breakfast", "greek:200 strawberries:120 cereal:45 walnuts:14", 3, "", ["Thaw the strawberries in the fridge overnight.", "Mix them with the yogurt. Put cereal and walnuts on top."], "", "carry"],
    ["Cereal with milk and banana", "breakfast", "cereal:60 milk:250 banana:118 sunflower:15", 3, "", ["Put everything in a bowl."], ""],
    ["Plain oats with banana, no fridge needed", "breakfast", "oats:65 banana:118 raisins:25 sunflower:25", 7, "stove/microwave", ["Heat the oats in 1½ cups of water for about 5 minutes.", "Stir in the rest."], "cinnamon"],

    // ---------- lunch ----------
    ["Lentil soup with bread", "lunch", "lentils:65 carrot:80 onion:55 tomatocan:120 olive:7 bread:64", 35, "stove", ["Fry the onion and carrot in the oil for 5 minutes.", "Add the lentils, tomatoes and 2 cups of water.", "Simmer for 25 minutes, until the lentils are soft. Eat it with bread."], "cumin, salt", "freeze"],
    ["Lentil and potato stew", "lunch", "lentils:65 potato:220 carrot:80 onion:55 canola:8", 40, "stove", ["Cut the vegetables small and fry them in the oil for 5 minutes.", "Add the lentils and 2½ cups of water.", "Simmer for 30 minutes."], "paprika, salt", "freeze"],
    ["Tuna and bean salad", "lunch", "tuna:113 beans:130 onion:30 celery:50 cucumber:80 olive:12 bread:64", 10, "", ["Drain the tuna and beans, and rinse the beans.", "Cut the vegetables small and mix everything with the oil.", "Eat it with bread."], "vinegar, pepper", "carry"],
    ["Chickpea and cabbage bowl with rice", "lunch", "chickpeas:160 cabbage:120 carrot:60 rice:65 canola:12", 25, "stove", ["Cook the rice.", "Fry the chickpeas in the oil until they're crisp, about 8 minutes.", "Add thin strips of cabbage and carrot for 5 minutes. Serve it on the rice."], "curry powder, salt"],
    ["Bean and rice bowl", "lunch", "beans:150 rice:70 corn:80 salsa:70 cabbage:60 cheddar:20", 22, "stove", ["Cook the rice.", "Warm the beans and corn.", "Put everything in a bowl with salsa, raw cabbage and cheese."], "", "carry"],
    ["Egg fried rice", "lunch", "eggs:100 rice:75 frozenveg:130 onion:40 canola:12", 15, "stove", ["Use cold rice from yesterday, or cook it fresh.", "Fry the onion and frozen vegetables in the oil for 6 minutes. Add the rice.", "Push it aside and scramble the eggs in the pan. " + done.egg], "salt, a little vinegar"],
    ["Chicken salad wrap", "lunch", "breast:110 tortilla:104 romaine:60 tomato:80 yogurt:50 canola:5", 20, "stove", ["Cut the chicken into strips and fry it in the oil for 8 minutes. " + done.bird, "Warm the tortillas.", "Fill them with chicken, vegetables and yogurt."], "garlic powder, pepper"],
    ["Hummus sandwich with vegetables", "lunch", "hummus:80 bread:96 cucumber:80 tomato:80 carrot:60", 6, "", ["Spread the hummus on the bread.", "Put slices of cucumber and tomato in it. Eat the carrot with it."], "", "carry"],
    ["Baked potato with cottage cheese", "lunch", "potato:350 cottage:170 cucumber:100 butter:7", 12, "microwave/oven", ["Pierce the potatoes with a fork.", "Microwave them for 8 to 10 minutes, or bake them for 50 minutes at 400°F, until they're soft.", "Fill them with butter and cottage cheese. Eat the cucumber with it."], "pepper"],
    ["Quinoa bowl with chickpeas and avocado", "lunch", "quinoa:60 chickpeas:130 avocado:60 pepper:80 tomato:80", 25, "stove", ["Cook the quinoa for about 15 minutes.", "Mix it with the chickpeas and cut vegetables."], "vinegar, salt", "carry"],
    ["Grilled cheese with tomato soup", "lunch", "bread:64 cheddar:42 tomatocan:250 milk:120 butter:7 onion:40", 18, "stove", ["Fry the onion in half of the butter. Add the tomatoes and simmer for 8 minutes.", "Mash or blend the soup and stir in the milk.", "Fry the cheese sandwich in the rest of the butter, 3 minutes each side."], "basil, salt"],
    ["Sardines with potatoes and beets", "lunch", "sardines:92 potato:300 beets:100 onion:20", 22, "stove/microwave", ["Boil the potatoes for about 18 minutes, or microwave them for 9.", "Serve them with the sardines, beets and thin onion rings."], "vinegar, pepper"],
    ["Whole-wheat pasta salad with beans", "lunch", "pasta:75 beans:110 pepper:80 corncan:60 olive:12", 18, "stove", ["Cook the pasta and cool it with cold water.", "Mix it with the drained beans, vegetables and oil."], "vinegar, oregano", "carry"],
    ["Black bean soup with rice", "lunch", "blackdry:60 rice:45 onion:55 pepper:60 canola:8 tomatocan:80", 30, "stove", ["Use beans you cooked before (soak overnight, then boil until soft, about 90 minutes).", "Fry the onion and pepper in the oil. Add beans, tomatoes and 1½ cups of water. Simmer for 15 minutes.", "Mash some beans to make it thick. Serve it with rice."], "cumin, salt", "freeze"],
    ["Peanut noodles with cabbage", "lunch", "whitepasta:75 peanut:32 soysauce:10 cabbage:120 carrot:60", 16, "stove", ["Cook the pasta. Put thin strips of cabbage and carrot in for the last 2 minutes.", "Mix the peanut butter and soy sauce with a little hot water and stir it in."], "vinegar, chili"],
    ["Turkey and vegetable soup with barley", "lunch", "turkey:100 barley:45 carrot:60 celery:50 onion:40 tomatocan:120 canola:5", 45, "stove", ["Fry the turkey in the oil. " + done.ground, "Add everything else and 2½ cups of water.", "Simmer for 35 minutes, until the barley is soft."], "thyme, salt", "freeze"],
    ["Edamame rice bowl", "lunch", "edamame:130 rice:70 carrot:60 cucumber:80 soysauce:10 pumpkinseeds:15", 22, "stove", ["Cook the rice. Boil the edamame for 5 minutes.", "Serve them with the raw vegetables, soy sauce and seeds."], "", "carry"],

    // ---------- dinner ----------
    ["Chicken, rice and vegetables", "dinner", "breast:140 rice:75 frozenveg:180 canola:12", 25, "stove", ["Cook the rice.", "Cut the chicken into pieces and fry it in the oil for 8 minutes. " + done.bird, "Add the frozen vegetables for 6 minutes."], "garlic powder, salt"],
    ["Roast chicken legs with potatoes and carrots", "dinner", "thigh:150 potato:300 carrot:120 onion:55 olive:10", 55, "oven", ["Heat the oven to 425°F. Cut the vegetables and mix them with the oil.", "Put the chicken on top and roast everything for 40 to 45 minutes. " + done.bird], "paprika, garlic powder, salt"],
    ["Bean chili with rice", "dinner", "beans:200 tomatocan:200 onion:55 pepper:80 rice:70 canola:8", 30, "stove", ["Fry the onion and pepper in the oil for 5 minutes.", "Add the beans, tomatoes and spices. Simmer for 20 minutes.", "Serve it with rice."], "chili powder, cumin, salt", "freeze"],
    ["Slow bean pot with rice and greens", "dinner", "beansdry:80 rice:60 kale:100 onion:55 canola:10", 100, "stove", ["Soak the beans overnight and pour the water away.", "Boil them in fresh water until soft, about 90 minutes.", "Fry the onion in the oil, add the kale and beans for 8 minutes. Serve it with rice."], "garlic powder, smoked paprika, salt", "freeze"],
    ["Pasta with lentil tomato sauce", "dinner", "pasta:90 lentils:50 tomatocan:200 onion:55 carrot:50 olive:10", 35, "stove", ["Fry the onion and carrot in the oil. Add the lentils, tomatoes and a cup of water.", "Simmer for 25 minutes.", "Cook the pasta and mix it in."], "oregano, salt", "freeze"],
    ["Tuna pasta with spinach", "dinner", "pasta:90 tuna:113 spinach:100 tomatocan:150 olive:10", 18, "stove", ["Cook the pasta.", "Heat the tomatoes, spinach and oil for 6 minutes. Add the drained tuna.", "Mix it with the pasta."], "garlic powder, pepper"],
    ["Turkey and bean tacos", "dinner", "turkey:100 pinto:90 tortilla:104 cabbage:80 salsa:70 canola:5", 20, "stove", ["Fry the turkey in the oil. " + done.ground, "Stir in the beans and spices.", "Fill the warm tortillas and put cabbage and salsa on top."], "chili powder, cumin"],
    ["Baked salmon with potatoes and broccoli", "dinner", "salmon:140 potato:280 broccoli:150 olive:10", 40, "oven", ["Heat the oven to 400°F. Bake the cut potatoes with the oil for 20 minutes.", "Add the salmon and broccoli for 13 to 15 minutes. " + done.fish], "lemon, pepper, salt"],
    ["Salmon patties with green beans and rice", "dinner", "salmoncan:120 eggs:50 oats:25 rice:55 greenbeans:150 canola:12", 25, "stove", ["Cook the rice.", "Mash the salmon with the egg and oats. Form patties and fry them in the oil, 4 minutes each side, until firm all the way through.", "Cook the green beans for 7 minutes."], "pepper, mustard"],
    ["Tilapia tacos with cabbage and corn", "dinner", "tilapia:150 tortilla:104 cabbage:90 corn:80 yogurt:50 canola:10", 20, "stove", ["Fry the fish in the oil for 3 to 4 minutes each side. " + done.fish, "Warm the corn and tortillas.", "Fill the tortillas with fish, cabbage, corn and yogurt."], "chili powder, salt"],
    ["Tofu and vegetable stir-fry with rice", "dinner", "tofu:180 rice:75 broccoli:120 carrot:60 pepper:60 soysauce:12 canola:14", 25, "stove", ["Cook the rice. Press the tofu dry and cut it into cubes.", "Fry the tofu in the oil until golden, about 8 minutes.", "Add the vegetables for 6 minutes, then the soy sauce."], "garlic, ginger"],
    ["Chickpea curry with rice", "dinner", "chickpeas:180 tomatocan:150 spinach:100 onion:55 rice:75 canola:10", 28, "stove", ["Cook the rice.", "Fry the onion in the oil. Add curry powder, tomatoes and chickpeas, and simmer for 12 minutes.", "Stir in the spinach for 5 minutes."], "curry powder, salt", "freeze"],
    ["Beef and cabbage pan with potatoes", "dinner", "beef:100 cabbage:180 potato:280 onion:55 canola:6", 30, "stove", ["Cut the potatoes small and fry them in the oil for 12 minutes.", "Add the beef and onion. " + done.ground, "Add strips of cabbage and cook for 8 minutes with the lid on."], "caraway or paprika, salt"],
    ["Spaghetti with beef and lentil sauce", "dinner", "pasta:85 beef:70 lentils:30 tomatocan:200 onion:55 olive:5", 35, "stove", ["Fry the beef and onion in the oil. " + done.ground, "Add the lentils, tomatoes and a cup of water. Simmer for 25 minutes.", "Serve it on the pasta."], "oregano, garlic powder, salt", "freeze"],
    ["Pork with sweet potatoes and cabbage", "dinner", "pork:130 sweetpotato:260 cabbage:150 canola:10", 35, "oven/stove", ["Cut the sweet potatoes and cook them for 25 minutes in the oven at 425°F, or 15 minutes in a pan with a lid.", "Fry the pork in the oil for 4 to 5 minutes each side, until it's 145°F (63°C) inside. Let it rest for 3 minutes.", "Fry the cabbage in the same pan for 7 minutes."], "salt, pepper"],
    ["Egg and vegetable pan with potatoes", "dinner", "eggs:150 potato:280 frozenveg:150 onion:40 canola:12", 30, "stove", ["Fry small potato cubes in the oil for 15 minutes.", "Add the onion and vegetables for 6 minutes.", "Pour in the beaten eggs and put the lid on. " + done.egg], "salt, pepper"],
    ["Bean burgers with oven potatoes", "dinner", "beans:180 oats:30 eggs:50 potato:280 romaine:60 canola:14", 40, "oven", ["Heat the oven to 425°F. Bake potato wedges with half of the oil for 35 minutes.", "Mash the beans with the oats, egg and spices, and form two flat burgers.", "Fry them in the rest of the oil, 5 minutes each side, until firm all the way through. Eat the lettuce with them."], "paprika, cumin, salt"],
    ["Shrimp with corn, peppers and rice", "dinner", "shrimp:140 corn:100 redpepper:100 rice:75 olive:12", 22, "stove", ["Cook the rice.", "Fry the pepper and corn in the oil for 5 minutes.", "Add the shrimp for 4 minutes. They're done when they're pink and firm."], "garlic powder, lemon"],
    ["Creamy pumpkin pasta with chickpeas", "dinner", "whitepasta:85 pumpkin:180 chickpeas:130 kale:80 olive:12", 20, "stove", ["Cook the pasta and keep a cup of its water.", "Heat the pumpkin, chickpeas, kale and oil for 8 minutes. Thin it with the pasta water.", "Mix in the pasta."], "nutmeg, garlic powder, salt"],
    ["Quinoa and black bean peppers", "dinner", "quinoa:50 blackdry:45 pepper:200 corn:80 tomatocan:120 mozzarella:35", 50, "oven", ["Use beans you cooked before (soak overnight, then boil until soft, about 90 minutes). Cook the quinoa.", "Mix the quinoa, beans, corn and tomatoes. Fill the halved peppers and put the cheese on top.", "Bake them for 30 minutes at 375°F."], "chili powder, salt"],
    ["Bean and tomato pasta from the cupboard", "dinner", "whitepasta:95 beans:170 tomatocan:200 greenbeanscan:100 olive:12", 16, "stove", ["Cook the pasta.", "Heat the beans, tomatoes, green beans and oil for 8 minutes.", "Mix it all."], "oregano, garlic powder, salt"],
    ["Chicken and bean stew", "dinner", "thigh:120 beans:110 tomatocan:150 carrot:80 onion:55 potato:200 canola:5", 50, "stove", ["Brown the chicken in the oil on both sides.", "Add the cut vegetables, beans, tomatoes and a cup of water.", "Simmer for 35 minutes with the lid on. " + done.bird], "thyme, salt", "freeze"],

    // ---------- snacks ----------
    ["Apple with peanut butter", "snack", "apple:182 peanut:28", 2, "", ["Cut the apple and dip it."], "", "carry"],
    ["Yogurt with a banana", "snack", "yogurt:200 banana:118", 2, "", ["Slice the banana into the yogurt."], ""],
    ["Boiled eggs and carrots", "snack", "eggs:100 carrot:90", 12, "stove", ["Boil the eggs for 10 minutes. " + done.egg, "Eat them with raw carrots."], "salt", "carry"],
    ["Rice cakes with mashed beans", "snack", "ricecakes:27 pinto:100 salsa:30", 4, "", ["Mash the beans with the salsa and spread it on the rice cakes."], ""],
    ["Orange and sunflower seeds", "snack", "orange:140 sunflower:28", 2, "", ["Peel the orange."], "", "carry"],
    ["Pear and almonds", "snack", "pear:178 almonds:28", 1, "", ["Wash the pear."], "", "carry"],
    ["Carrots and hummus", "snack", "carrot:120 hummus:70 crackers:15", 2, "", ["Cut the carrots into sticks and dip them."], "", "carry"],
    ["Milk, bread and a kiwi", "snack", "milk:240 bread:32 kiwi:69", 2, "", ["Peel the kiwi, or eat it with a spoon."], ""],
    ["Crisp chickpeas and an apple", "snack", "chickpeas:90 apple:182 canola:5", 12, "stove/oven", ["Dry the chickpeas and fry them in the oil until crisp, about 10 minutes."], "paprika, salt", "carry"],
    ["Cheese, crackers and grapes", "snack", "cheddar:28 crackers:28 grapes:150", 2, "", ["Wash the grapes and cut the cheese."], "", "carry"],
    ["Raisins and peanuts", "snack", "raisins:35 peanuts:28", 1, "", ["Mix them. That's all."], "", "carry"],
    ["Banana with tahini", "snack", "banana:118 tahini:15 flax:5", 2, "", ["Cut the banana lengthwise, spread the tahini on it and sprinkle the flaxseed."], ""],
    ["Cottage cheese with pineapple", "snack", "cottage:150 pineapple:125", 2, "", ["Mix them in a bowl."], ""],
    ["Strawberry soy shake", "snack", "soymilk:240 strawberries:120 oats:20", 4, "", ["Blend everything, or mash the thawed berries and stir."], ""]
  ];

  const meals = recipes.map(([name, kind, parts, minutes, tools, steps, cupboard, notes = ""]) => ({
    id: name.toLowerCase().replace(/[^a-z]+/g, "-").replace(/-$/, ""), name, kind, minutes, steps, cupboard, notes: notes.split(" ").filter(Boolean),
    tools: tools.split("/").filter(Boolean), parts: parts.split(" ").map((part) => { const [id, grams] = part.split(":"); return [id, Number(grams)]; })
  }));

  // ---------- SWAPS ----------
  // Foods in one group can stand in for each other. match = what stays the same: the protein, the carbohydrates or the weight.
  const swapGroups = [
    { match: "protein", foods: "breast thigh turkey beef beef80 pork tofu tilapia salmon shrimp eggs edamame lentils beansdry blackdry beans pinto chickpeas tuna salmoncan sardines" },
    { match: "carbs", foods: "rice brownrice quinoa barley pasta whitepasta tortilla bread potato sweetpotato corn corncan squash" },
    { match: "carbs", foods: "oats cereal ricecakes crackers bread tortilla" },
    { match: "weight", foods: "frozenveg broccoli broccolifresh greenbeans greenbeanscan spinach kale cauliflower cabbage zucchini mushrooms peas carrot beets pumpkin squash corn" },
    { match: "weight", foods: "romaine cucumber tomato pepper redpepper celery carrot cabbage" },
    { match: "weight", foods: "tomatocan tomato salsa" }, { match: "weight", foods: "onion garlic celery" },
    { match: "carbs", foods: "banana apple orange pear grapes blueberries strawberries strawberriesfresh peaches pineapple applesauce raisins mango kiwi cantaloupe" },
    { match: "weight", foods: "milk soymilk" }, { match: "weight", foods: "yogurt greek cottage" }, { match: "weight", foods: "cheddar mozzarella" },
    { match: "weight", foods: "peanut tahini hummus peanuts almonds walnuts sunflower pumpkinseeds avocado" }, { match: "weight", foods: "sunflower pumpkinseeds walnuts chia flax peanuts almonds" }, { match: "weight", foods: "olive canola butter" }
  ].map(({ match, foods }) => ({ match, foods: foods.split(" ") }));

  // How to cook the new food, shown after a swap. Safety first.
  const cookIt = {
    breast: `Fry pieces for about 8 minutes. ${done.bird}`, thigh: `Bake for 40 to 45 minutes at 425°F, or simmer for 35. ${done.bird}`, turkey: `Fry it in small pieces. ${done.ground}`,
    beef: `Fry it in small pieces. ${done.ground}`, beef80: `Fry it in small pieces. ${done.ground}`, pork: "Fry it for 4 to 5 minutes each side, until it's 145°F (63°C) inside. Let it rest for 3 minutes.",
    tofu: "Press it dry, cut cubes and fry them until golden, about 8 minutes.", tilapia: `Fry it for 3 to 4 minutes each side. ${done.fish}`, salmon: `Bake it for about 14 minutes at 400°F. ${done.fish}`, shrimp: "Fry them for about 4 minutes, until they're pink and firm.",
    eggs: done.egg, edamame: "Boil it for 5 minutes.", lentils: "Boil them in plenty of water for about 25 minutes.", beansdry: "Soak them overnight, pour the water away, and boil them in fresh water until soft, about 90 minutes.", blackdry: "Soak them overnight, pour the water away, and boil them in fresh water until soft, about 90 minutes.",
    beans: "Drain and rinse them, then only warm them up.", pinto: "Drain and rinse them, then only warm them up.", chickpeas: "Drain and rinse them, then only warm them up.", tuna: "Drain it and add it at the end.", salmoncan: "Drain it and add it at the end.", sardines: "Drain them and add them at the end.",
    rice: "Cook it for about 18 minutes.", brownrice: "Cook it for about 40 minutes.", quinoa: "Cook it for about 15 minutes.", barley: "Cook it for about 35 minutes.", pasta: "Cook it as the package says, about 10 minutes.", whitepasta: "Cook it as the package says, about 10 minutes.", potato: "Boil pieces for about 15 minutes.", sweetpotato: "Boil pieces for about 12 minutes."
  };

  // ---------- AMOUNTS IN KITCHEN WORDS ----------
  // food: [grams, "word"]. Without a line here, the page shows ounces.
  const measures = Object.fromEntries(`eggs 50 egg|bread 32 slice|tortilla 26 tortilla|ricecakes 9 rice cake|banana 118 banana|apple 182 apple|orange 140 orange|pear 178 pear|kiwi 69 kiwi|potato 173 medium potato|sweetpotato 130 medium sweet potato|carrot 61 carrot|onion 110 onion|tomato 123 tomato|pepper 119 pepper|redpepper 119 pepper|avocado 136 avocado|garlic 3 clove
oats 81 cup|rice 185 cup|brownrice 185 cup|quinoa 170 cup|barley 200 cup|cereal 49 cup|lentils 192 cup|beansdry 193 cup|blackdry 194 cup|beans 260 cup|pinto 260 cup|chickpeas 260 cup|edamame 160 cup|milk 244 cup|soymilk 243 cup|yogurt 245 cup|greek 245 cup|cottage 226 cup|corn 164 cup|corncan 164 cup|peas 144 cup|frozenveg 137 cup|broccoli 156 cup|broccolifresh 91 cup|greenbeans 124 cup|greenbeanscan 135 cup|spinach 156 cup|kale 130 cup|cabbage 89 cup|tomatocan 242 cup|romaine 47 cup|cucumber 104 cup|celery 101 cup|beets 170 cup|pumpkin 245 cup|cauliflower 132 cup|squash 140 cup|zucchini 124 cup|mushrooms 70 cup|grapes 151 cup|blueberries 155 cup|strawberries 221 cup|strawberriesfresh 152 cup|peaches 250 cup|pineapple 249 cup|applesauce 244 cup|raisins 160 cup|mango 165 cup|cantaloupe 160 cup|salsa 259 cup|hummus 246 cup
peanut 16 tablespoon|tahini 15 tablespoon|sunflower 9 tablespoon|pumpkinseeds 9 tablespoon|chia 12 tablespoon|flax 10 tablespoon|olive 13.5 tablespoon|canola 14 tablespoon|butter 14 tablespoon|soysauce 16 tablespoon|honey 21 tablespoon`.split(/[|\n]/).map((line) => { const [, id, grams, word] = /^(\S+) (\S+) (.+)$/.exec(line); return [id, [Number(grams), word]]; }));

  // How long food keeps. Shown in the food list.
  const storage = {
    fridge5w: "In the fridge, about 3 to 5 weeks", meat: "In the fridge 1 to 2 days (whole pieces 3 to 5), or in the freezer for months", fish: "In the fridge 1 to 2 days, or in the freezer for 3 months", frozen: "In the freezer, about 8 to 12 months",
    can: "In the cupboard for years. Once open, 3 to 4 days in the fridge, in a box with a lid", dry: "In the cupboard, dry and closed, for months", open5d: "In the fridge. Once open, in fresh water, 3 to 5 days", open7d: "In the fridge, about a week once open",
    milk: "In the fridge, about a week once open", yogurt: "In the fridge, 1 to 2 weeks", cheese: "In the fridge, several weeks once open", bread: "In a bag for 5 to 7 days, or in the freezer for 3 months", root: "Dark, cool and dry, for weeks",
    crisp: "In the fridge, about 5 to 7 days", crisp3w: "In the fridge, about 3 weeks", counter: "On the counter until ripe, then in the fridge"
  };
  const needsFridge = ["fridge5w", "meat", "fish", "frozen", "open5d", "open7d", "milk", "yogurt", "cheese", "crisp"];

  MB.foodContent = { meals, swapGroups, cookIt, measures, storage, needsFridge };
})();
