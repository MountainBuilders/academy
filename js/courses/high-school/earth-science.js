// earth-science.js = High School Science, class 4. How to write a class: see the top of js/courses/high-school.js
(() => {
  MB.schoolClass("high-school-science", {
    id: "earth-science", title: "Earth and Environmental Science", project: "earth-environment",
    text: "Rocks, earthquakes, weather, climate, oceans, resources and space, and how people change the planet.",
    skills: ["Explaining earthquakes, volcanoes and rocks with plate tectonics", "Reading weather and climate data", "Explaining the seasons, the Moon and the stars", "Judging how we use resources"],
    resources: [["OpenStax Environmental Science", "https://openstax.org/details/books/environmental-science", "a free textbook"], ["OpenStax Astronomy 2e", "https://openstax.org/details/books/astronomy-2e", "a free textbook for the part about space"]]
  }, [
    {
      id: "earth-rocks", title: "Inside the Earth: rocks and plates", goal: "Explain earthquakes, volcanoes and mountains with moving plates.", words: "plate tectonics, igneous, sedimentary, metamorphic, rock cycle, earthquake, volcano, fault, mantle, crust, radiometric dating",
      explain: [
        "The Earth has layers: a thin **crust**, the **mantle** of hot, slowly flowing rock, a liquid **outer core** and a solid **inner core** of iron and nickel. The moving iron makes the magnetic field.",
        "**Three kinds of rock:**",
        "| Kind | Made by | Example |\n|---|---|---|\n| Igneous | melted rock that cools | granite, basalt |\n| Sedimentary | layers pressed together | sandstone, limestone |\n| Metamorphic | heat and pressure | marble, slate |",
        "In the **rock cycle**, each kind can turn into any other.",
        "The crust is broken into **plates** that move a few centimeters per year, about as fast as your fingernails grow.",
        "| Border | What happens | Example |\n|---|---|---|\n| They move apart | new crust, ridges | Mid-Atlantic Ridge |\n| They collide | mountains, or one dives under: volcanoes, strong quakes | Himalayas, Andes |\n| They slide past | earthquakes | San Andreas Fault |",
        "The **moment magnitude scale** measures an earthquake. One step more means about 32 times the energy.",
        "**How old?** Deeper layers are usually older. Radioactive elements in rocks decay at a known rate and work like a clock. By these methods, scientists date the Earth at about 4.54 billion years."
      ],
      why: "It tells you where homes need to be built differently, where metals and water are found, and why there are seashells on mountain tops.",
      example: ["**Two plates move apart by 2.5 cm per year. How long until they are 1 km further apart?**", "`1 km = 100,000 cm`", "`100,000 / 2.5 = 40,000 years`", "Slow for us, fast for the Earth."],
      notes: ["Volcanoes and earthquakes on a map draw the borders of the plates."],
      practice: [["You find a rock with a fossil shell. Which kind is it probably?", "Sedimentary. Heat would have destroyed the shell."], ["Why does Hawaii have volcanoes in the middle of a plate?", "It sits over a hot spot in the mantle."], ["What should you do in an earthquake indoors?", "Drop, cover and hold on. Don't run outside."]],
      numbers: { task: "Calculate.", fields: [["Plates move 4 cm per year. Distance in 1 million years", "km", 40, "4,000,000 cm"], ["Years for 300 km at 5 cm per year, in millions", "million years", 6, "30,000,000 cm / 5"], ["Energy: magnitude 7 compared with 5", "times", 1024, "32 · 32 (or 1,000)", 30], ["A mineral has 1/4 of its radioactive atoms left, half-life 700 million years. Its age, in millions", "million years", 1400, "Two half-lives"]], hints: ["1 km = 100,000 cm."], solution: "`40 km`. `6 million years`. `32² = 1,024`, about 1,000. `2 · 700 = 1,400`." },
      quiz: [
        ["What moves the plates?", "Heat and gravity in the Earth || Hot rock rises, cold plates sink.", "The wind || Far too weak.", "The Moon || It moves the oceans, not the plates."],
        ["How is marble made?", "Limestone changes under heat and pressure || It's metamorphic.", "Lava cools down || That makes igneous rock.", "Sand is pressed together || That's sandstone."],
        ["Where do most strong earthquakes happen?", "At the borders of plates || Tension builds up there.", "In the middle of continents || Rare, but possible.", "Evenly everywhere || A map shows clear lines."]
      ],
      exam: [
        (r, num) => { const v = r.int(2, 9); return num(`A plate moves ${v} cm per year. How far does it move in 100,000 years?`, v, [10 * v, 100 * v, v / 10], `${v} · 100,000 cm = ${v} km.`, { unit: "km" }); },
        ["Granite comes from melted rock that cooled slowly. Which kind is it?", "Igneous", ["Sedimentary", "Metamorphic", "Organic"], "Slow cooling makes the large crystals."],
        ["In layers that nobody has disturbed, where is the oldest one?", "At the bottom", ["At the top", "In the middle", "You can't know"], "It was laid down first."]
      ],
      build: ["Rock detective", "Identify ten rocks from your area.", ["Collect or photograph ten stones where it's allowed", "Note color, layers, crystals and hardness (does a coin scratch it?)", "Sort them into the three kinds", "Look up a geological map of your area and compare", "Tell the story of one stone from its beginning until you found it"]]
    },
    {
      id: "earth-weather", title: "Air, water and weather", goal: "Explain what makes the weather and read a weather map.", words: "atmosphere, weather, front, humidity, pressure, water cycle, ocean currents, coriolis, storm, dew point",
      explain: [
        "Air is 78% nitrogen, 21% oxygen, 0.9% argon and about 0.04% carbon dioxide, plus water vapor. Weather happens in the lowest layer, the **troposphere**. The **ozone layer** higher up holds back dangerous UV light.",
        "**Everything starts with uneven heat.** The Sun warms the equator more than the poles. Warm air rises, cool air flows in: **wind**. Because the Earth turns, winds curve (the **Coriolis effect**).",
        "- **Low pressure:** air rises, cools, clouds and rain.\n- **High pressure:** air sinks, clear sky.\n- **Cold front:** cold air pushes under warm air: short, strong storms, then cooler.\n- **Warm front:** warm air slides over cold: long, soft rain, then warmer.",
        "**Relative humidity** compares the vapor in the air with the most it could hold. Warm air can hold more. Cooled to the **dew point**, the vapor turns into dew, fog or clouds.",
        "In the **water cycle**, the Sun evaporates water, it condenses to clouds, falls, and runs through rivers and the ground back to the sea. **Ocean currents** carry heat around the world. That's why western Europe is mild although it's so far north.",
        "**Weather** is what happens today. **Climate** is the average over 30 years or more."
      ],
      why: "Knowing what a falling barometer or a green sky means can keep you safe. Farming, flying and hiking depend on it.",
      example: ["**Wet and dry: on the coast, wind blows moist air toward a mountain range.**", "The air rises, cools and rains on the side toward the sea.", "Over the top, it sinks, warms up and is dry.", "So behind the mountains there's often a desert: a **rain shadow**, such as Death Valley behind the Sierra Nevada."],
      notes: ["Rising air cools. Nearly all clouds and rain come from that."],
      practice: [["Air holds 10 g of water per cubic meter and could hold 25 g. What is the relative humidity?", "40%"], ["Why does your bathroom mirror fog up?", "Warm, moist air touches the cold glass and cools below its dew point."], ["Is a hot week proof of climate change?", "No, one week is weather. Many years of data show climate."]],
      numbers: { task: "Dry air gets about 10 °C cooler per 1,000 m when it rises.", fields: [["Temperature at 2,000 m if it's 28 °C at sea level", "°C", 8, "28 − 20"], ["Air holds 12 g of vapor and could hold 16 g. Humidity", "%", 75, "12 / 16"], ["Percent of the Earth's water that is salt water, if 2.5% is fresh", "%", 97.5, "100 − 2.5"], ["A storm is 90 km away and moves at 45 km/h. Hours until it arrives", "h", 2, "90 / 45"]], hints: ["Rising means cooler: subtract."], solution: "`28 − 20 = 8`. `75%`. `97.5%`. `2 h`." },
      quiz: [
        ["What usually comes with low pressure?", "Clouds and rain || The air rises and cools.", "A clear sky || That's high pressure.", "No wind || Air flows toward the low."],
        ["Why does warm air rise?", "It's less dense than the cold air around it || Cold air pushes it up.", "Heat has no weight, so it lifts things || The air simply takes more space.", "The Sun pulls it || It has nothing to do with that."],
        ["What's the difference between weather and climate?", "Climate is the average over decades || Weather is a single day.", "Weather is outside, climate inside || Both are outside.", "Climate is only about rain || It includes everything."]
      ],
      exam: [
        (r, num) => { const m = r.pick([20, 25, 40, 50]), a = r.int(1, 9) * m / 10; return num(`Air holds ${a} g of water vapor and could hold ${m} g. What is the relative humidity?`, a / m * 100, [a, 100 - a / m * 100 + 3, m / a * 100 + 7], `${a} / ${m} = ${Math.round(a / m * 100)}%.`, { unit: "%" }); },
        ["Which gas makes up most of the air?", "Nitrogen", ["Oxygen", "Carbon dioxide", "Argon"], "About 78%."],
        ["What does a cold front usually bring?", "Short, strong storms and cooler air", ["Days of soft rain and warmer air", "No change", "Always snow"], "Cold air lifts the warm air quickly."]
      ],
      build: ["Two weeks of weather", "Become a weather station.", ["Measure temperature at the same time every day for two weeks, in the shade", "Note clouds, wind and rain, and look up the air pressure", "Every evening, write your own forecast for tomorrow", "Draw a graph of pressure and rain together", "Count how often you were right, and compare with a weather app"]]
    },
    {
      id: "earth-climate", title: "Climate and how it changes", goal: "Explain the greenhouse effect and read climate data.", words: "climate change, greenhouse effect, carbon dioxide, ice core, albedo, feedback, fossil fuels, sea level",
      explain: [
        "Sunlight warms the ground. The ground sends heat back as infrared. **Greenhouse gases** (water vapor, carbon dioxide, methane) absorb part of it and send some back down. Without this natural **greenhouse effect**, the average on Earth would be about −18 °C instead of about +15 °C.",
        "Climate has always changed, through the Sun, the Earth's orbit, volcanoes and greenhouse gases. **Ice cores** hold old air bubbles and show it for 800,000 years.",
        "Since the 1800s, people have burned coal, oil and gas. Carbon dioxide rose from about 280 to more than 420 parts per million. The average temperature rose by more than 1 °C. Climate scientists agree that human activity is the main cause of this recent warming.",
        "How do they know? The carbon in the air carries the fingerprint of fossil fuels, the lower air warms while the upper air cools, and the Sun's output hasn't risen since the mid-1900s.",
        "**Feedback** makes changes larger or smaller. Ice reflects sunlight (high **albedo**). If it melts, dark water absorbs more, and it gets warmer still.",
        "**Effects:** sea level rises, because water expands and ice on land melts. Heat waves and heavy rain get more common. What to do about it (energy, taxes, technology, adaptation) is a question of values and costs, and people have different answers."
      ],
      why: "You'll vote, buy and build in a changing climate. To judge what you hear, you need to know what is measured and what is opinion.",
      example: ["**Does floating ice raise the sea when it melts?**", "Fill a glass with water and ice cubes to the rim. The ice melts, and nothing overflows: it already pushed away its own weight in water.", "Ice on **land**, as in Greenland and Antarctica, is different. Its water is added to the sea."],
      notes: ["Look at long lines of data, not at one year.", "Separate the question \"What is happening?\" (science) from \"What should we do?\" (politics)."],
      practice: [["Is the greenhouse effect bad?", "Not in itself. Without it we'd freeze. The question is how fast it gets stronger."], ["Name two reasons for the rising sea.", "Warm water takes more space, and ice on land melts."], ["What do ice cores show?", "The air and temperature of long ago."]],
      numbers: { task: "Carbon dioxide was 280 ppm before the industrial age, 340 ppm in 1981 and 420 ppm in 2023.", fields: [["Rise from the old value to 2023", "%", 50, "140 / 280"], ["Average rise per year from 1981 to 2023, one decimal", "ppm", 1.9, "80 / 42", 0.05], ["The sea rises 3.5 mm per year. In 40 years", "cm", 14, "140 mm"], ["Difference between +15 °C and −18 °C", "°C", 33, "The natural greenhouse effect"]], hints: ["Percent: change divided by the old value."], solution: "`140/280 = 50%`. `80/42 = 1.9`. `140 mm = 14 cm`. `33 °C`." },
      quiz: [
        ["What do greenhouse gases do?", "They absorb heat from the ground and send part of it back || That keeps the Earth warm.", "They block sunlight || Most of it passes through.", "They make a hole in the ozone layer || That was a different problem, caused mainly by CFCs."],
        ["Why do scientists look at 30 years and more?", "Single years go up and down || The long line shows the trend.", "There is no newer data || There is, every day.", "It's a tradition || It has a good reason: noise."],
        ["What happens when bright ice turns into dark water?", "More sunlight is absorbed || That's a feedback that strengthens the warming.", "More light is reflected || Dark things reflect less.", "Nothing || The albedo changes a lot."]
      ],
      exam: [
        ["Which one is NOT a greenhouse gas?", "Nitrogen (N₂)", ["Carbon dioxide", "Methane", "Water vapor"], "It lets infrared pass."],
        (r, num) => { const a = r.pick([200, 250, 400]), p = r.int(1, 5) * 10; return num(`A value rises from ${a} to ${a * (100 + p) / 100}. By how many percent?`, p, [a * p / 100 + 1, 100 + p, p / 2], `${a * p / 100} / ${a} = ${p}%.`, { unit: "%" }); },
        ["Which melting ice raises the sea level?", "Ice on land", ["Ice floating on the sea", "Both equally", "Neither"], "Floating ice already pushes its weight aside."]
      ],
      build: ["Read the data yourself", "Make up your mind from numbers, not from headlines.", ["Look up the yearly temperatures of a weather station near you, for at least 50 years, from an official source", "Make a graph and add the average of every ten years", "Describe what you see without the words good or bad", "Name two things that could disturb the data, such as a city that grew around the station", "Write one paragraph about what the data shows, and a separate one with your opinion"]]
    },
    {
      id: "earth-space", title: "The Earth in space", goal: "Explain the seasons, the Moon, the planets and the life of a star.", words: "seasons, moon phases, eclipse, tides, solar system, light year, star, black hole, galaxy, big bang, kepler",
      explain: [
        "**Why are there seasons?** Not because of the distance to the Sun: the Earth is closest in January. The reason is the **tilt** of 23.5°. In June the northern half leans toward the Sun. The light comes in steeply, and the days are long.",
        "**The Moon** goes around us in about 27 days, and its phases repeat every 29.5 days. The phases show how much of its sunlit half we see. They are not the Earth's shadow.",
        "- **Solar eclipse:** the Moon stands between Sun and Earth, at new moon.\n- **Lunar eclipse:** the Earth's shadow falls on the Moon, at full moon.\n- **Tides:** the Moon's gravity, and a bit of the Sun's.",
        "**The planets** in order: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune. The first four are rocky, the others are giants. Orbits are ellipses, and planets move faster when they are closer to the Sun (**Kepler**).",
        "**Stars** are balls of gas that fuse hydrogen. A star like our Sun ends as a red giant and then a white dwarf. A very heavy one explodes as a **supernova** and leaves a neutron star or a black hole.",
        "Distances are measured in **light-years**, the way light travels in one year: about 9.5 trillion km. Our galaxy, the Milky Way, has at least 100 billion stars.",
        "Galaxies move away from each other, the further the faster. Astronomers conclude that the universe was once small, hot and dense: the **Big Bang**, about 13.8 billion years ago. It describes how the universe developed. Why there is anything at all is a question beyond what telescopes can show."
      ],
      why: "Calendars, tides and navigation come from the sky. And few things put a bad day into perspective like looking up at night.",
      safety: "Never look at the Sun without certified eclipse glasses, and never through a telescope or a phone without a solar filter.",
      example: ["**You see a star that is 500 light-years away. When did this light start?**", "500 years ago, in the time of Martin Luther.", "Looking far away is looking back in time. The star could be gone by now, and nobody here would know."],
      notes: ["Summer in New York is winter in Sydney. If distance made the seasons, it would be summer everywhere at once."],
      practice: [["In which phase can a solar eclipse happen?", "Only at new moon."], ["Why do we always see the same side of the Moon?", "It turns once around itself in the same time as once around us."], ["Which is a light-year: a time or a distance?", "A distance."]],
      numbers: { task: "Light travels 300,000 km per second.", fields: [["Seconds from the Moon (384,000 km), two decimals", "s", 1.28, "384,000 / 300,000", 0.01], ["Minutes from the Sun (150,000,000 km), one decimal", "min", 8.3, "500 s", 0.05], ["Kepler: T² = a³. Years for a planet at a = 4 times the Earth's distance", "years", 8, "4³ = 64, then the root"], ["Highest angle of the noon Sun in June at 40° north", "°", 73.5, "90 − 40 + 23.5"]], hints: ["Distance divided by speed gives time."], solution: "1.28 s. `500 / 60 = 8.3`. `√64 = 8`. `73.5°`." },
      quiz: [
        ["Why is it warmer in summer?", "The Sun stands higher and shines longer || Because of the tilt.", "The Earth is closer to the Sun || In the north, it's furthest away in July.", "The Sun is hotter || It hardly changes."],
        ["What makes the phases of the Moon?", "We see different parts of its sunlit half || It depends on where it is on its way around us.", "The Earth's shadow || That's a lunar eclipse.", "Clouds on the Moon || It has no air."],
        ["What will our Sun become at the end?", "A white dwarf || After its time as a red giant.", "A black hole || It's much too light for that.", "A planet || It's 330,000 times as heavy as the Earth."]
      ],
      exam: [
        ["Which planet is the largest?", "Jupiter", ["Saturn", "Neptune", "Earth"], "It's heavier than all others together."],
        (r, num) => { const m = r.int(2, 9); return num(`Light needs ${m} minutes from a planet to us. How far away is it (300,000 km/s)?`, m * 18, [m * 300 / 1000 + 1, m * 1.8, m * 180], `${m} · 60 · 300,000 km = ${m * 18} million km.`, { unit: "million km", places: 1 }); },
        ["When does a lunar eclipse happen?", "At full moon", ["At new moon", "At half moon", "On any night"], "The Earth stands between the Sun and the Moon."]
      ],
      build: ["One month of Moon", "Watch the Moon for 30 days.", ["Draw the Moon every clear evening or morning, with date, time and direction", "Mark where Sun, Earth and Moon must be for each drawing", "Build a model with a lamp and a ball and show all phases", "Predict the next full moon from your drawings and check it", "Explain to somebody why there isn't an eclipse every month"]]
    },
    {
      id: "earth-environment", title: "Resources and the environment", goal: "Weigh up how we use energy, water, soil and nature.", words: "renewable, fossil fuels, sustainability, pollution, biodiversity, water footprint, recycling, eutrophication, conservation, stewardship",
      explain: [
        "Everything you use comes from the Earth. **Renewable** resources grow or flow back: sunlight, wind, water, wood if you replant it. **Nonrenewable** ones don't, at least not for millions of years: coal, oil, gas, metals, uranium.",
        "| Energy | Good | Difficult |\n|---|---|---|\n| Coal, oil, gas | reliable, easy to store | CO₂, dirty air, runs out |\n| Nuclear | reliable, little CO₂ | waste, cost, fear of accidents |\n| Solar, wind | no fuel, little CO₂, cheap | needs sun or wind, storage, space |\n| Hydropower | reliable, storable | changes rivers and valleys |",
        "**Water:** less than 1% of all water is fresh and easy to reach. Most of what we use goes into farming.",
        "**Pollution** travels. Fertilizer washes into a lake, algae explode, bacteria use up the oxygen when the algae rot, and fish die (**eutrophication**). Poisons such as mercury collect up the food chain (**biomagnification**).",
        "**Biodiversity** is the variety of life. It's lost mostly because habitats disappear, and it's what makes an ecosystem able to recover.",
        "Garbage: **reduce** comes first, then **reuse**, then **recycle**.",
        "**The tragedy of the commons:** if something belongs to nobody, everybody takes a bit too much. Solutions are rules, ownership, or people who agree and keep an eye on each other. Many Christians call caring for the Earth **stewardship**: it's entrusted to us, not simply ours."
      ],
      why: "There's rarely a perfect answer, only better and worse trade-offs. Whoever can name both sides is worth listening to.",
      example: ["**Is an LED lamp worth it?** Old bulb: 60 W, $1. LED: 9 W, $3. Three hours a day, $0.16 per kWh.", "Old: `0.06 · 3 · 365 = 65.7 kWh`, about $10.51 a year", "LED: `0.009 · 3 · 365 = 9.9 kWh`, about $1.58 a year", "You save about $9 a year for $2 more. It pays off in about three months."],
      notes: ["Always ask: compared with what?"],
      practice: [["Is wood renewable?", "Yes, if no more is cut than grows back."], ["Which is better: recycling a bottle or using it again?", "Usually using it again. It saves the energy of melting."], ["What happens when too much fertilizer runs into a lake?", "Algae grow, rot and use up the oxygen."]],
      write: { task: "Your town wants to replace its old coal power plant. Compare **two** other sources of energy in at least 100 words and recommend one, or a mix. Name something that speaks against your choice, too.", min: 100,
        check: ["I name good and bad points of both", "I think about cost, reliability and the environment", "I consider the place: sun, wind, rivers, space", "I give a clear recommendation", "I name the strongest argument against it and answer it"], hints: ["What happens on a calm winter night?", "Who loses a job, and what could the town do about it?"],
        sample: "Our town is flat and windy, and it has little sun in winter. Wind turbines need no fuel, make cheap power and hardly any CO₂. But they stand still on calm days, and some people don't like how they look. A gas plant runs whenever we need it and is cleaner than coal. Still, it releases CO₂, and the price of gas can jump. I recommend wind for most of our power, together with batteries and a small gas plant for calm days. The strongest argument against it is the price of building two systems. I think it's worth it, because the wind costs nothing afterward and we depend less on the price of gas. The town should also offer training to the people from the coal plant, because they know how to run machines." },
      quiz: [
        ["What comes first?", "Reduce || What you don't use needs no recycling.", "Recycle || Better than the trash, but it costs energy.", "Burn || It's the last choice before the landfill."],
        ["Why do fish die in a lake with too much fertilizer?", "Rotting algae use up the oxygen || The fertilizer itself is rarely the direct cause.", "Fertilizer is a poison for fish || The damage goes through the algae.", "The water gets too cold || Temperature isn't the problem."],
        ["What does the tragedy of the commons describe?", "Everyone uses a bit too much of what belongs to all || In the end, there's nothing left for anybody.", "Poor people have no land || It's about shared resources.", "A play by Shakespeare || It's an idea from ecology and economics."]
      ],
      exam: [
        ["Which source of energy is nonrenewable?", "Natural gas", ["Wind", "Sunlight", "Water power"], "It took millions of years to form."],
        (r, num) => { const w = r.int(1, 20) * 100, h = r.int(2, 10); return num(`How much energy does a ${w} W device use in ${h} hours?`, w * h / 1000, [w * h, w / h / 1000, w * h / 100], `${w / 1000} kW · ${h} h = ${w * h / 1000} kWh.`, { unit: "kWh", places: 2 }); },
        ["What is the main reason species disappear?", "They lose their habitat", ["Too many predators", "Old age of the species", "Too many zoos"], "Fields, cities and roads take their place."]
      ],
      build: ["Better at one place", "This is the class project. Improve the environment of one real place, and measure whether it worked.", ["Choose a place: your home, your church, your school or a park", "Measure one thing for a week: electricity, water, or bags of trash", "Find the three largest causes", "Suggest two changes, with cost and effect, and get permission from whoever is in charge", "Try one of them for a week and measure again", "Calculate the difference for a whole year", "Present the result to the people there, together with what didn't work"]]
    }
  ]);
})();
