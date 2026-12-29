// geography.js = High School Social Studies, class 5. How to write a class: see the top of js/courses/high-school.js
(() => {
  MB.schoolClass("high-school-social-studies", {
    id: "geography", title: "World Geography", project: "geog-cities",
    text: "Read maps, understand where and how people live, and why cities, borders and cultures are where they are.",
    skills: ["Reading maps, scales and coordinates", "Working with population data", "Explaining migration, cities and borders"],
    resources: [["World Bank Open Data", "https://data.worldbank.org/", "numbers about every country"], ["OpenStreetMap", "https://www.openstreetmap.org/", "a free map of the world that everybody can help to build"]]
  }, [
    {
      id: "geog-maps", title: "Maps and places", goal: "Use coordinates, scales and maps, and see how maps can mislead.", words: "map, latitude, longitude, scale, projection, mercator, time zone, equator, prime meridian, gis, region, continent",
      explain: [
        "**Latitude** says how far north or south a place is, from 0° at the equator to 90° at the poles. **Longitude** says how far east or west, from 0° at Greenwich to 180°. New York is at about 41° N, 74° W.",
        "**Scale** `1 : 50,000` means that 1 cm on the map is 50,000 cm in reality, so 500 m. A small second number means more detail.",
        "**Time zones:** the Earth turns 360° in 24 hours, so 15° per hour. Toward the east it's later.",
        "**Every flat map lies.** You can't press the skin of an orange flat without tearing it. The **Mercator** projection keeps angles, which is good for ships, but blows up everything near the poles. Greenland looks as large as Africa. In fact, Africa is about 14 times larger.",
        "**Kinds of maps:** political (borders), physical (mountains, rivers), thematic (a topic such as rain or income). Ask every map: what does it show, what doesn't it, who made it, and what for?",
        "**GIS** puts layers of data on top of each other: schools, roads, floods. That's how delivery routes and disaster relief are planned."
      ],
      why: "Your phone knows where you are. You should know what the map leaves out, too.",
      example: ["**Two villages are 7 cm apart on a hiking map of 1 : 25,000. How long do you walk?**", "`7 · 25,000 = 175,000 cm = 1.75 km`", "At 4 km/h: `1.75 / 4 = 0.44 h`, about 26 minutes.", "**But:** the map shows the straight line. With curves and a climb of 300 m, count at least 45 minutes more. Look at the contour lines: close together means steep."],
      notes: ["Latitude lines are flat like the steps of a ladder: lat, ladder."],
      practice: [["Which is further north, 34° N or 12° N?", "34° N"], ["1 : 100,000. How far is 3 cm?", "3 km"], ["It's noon in London (0°). What time is it at 45° E?", "3 p.m."]],
      numbers: { task: "Calculate. Use the time by the Sun: 15° per hour.", fields: [["1 : 50,000. Kilometers for 8 cm", "km", 4, "400,000 cm"], ["Centimeters on that map for 10 km", "cm", 20, "1,000,000 / 50,000"], ["Hours between 30° W and 60° E", "hours", 6, "90° / 15"], ["Degrees of latitude between 35° N and 20° S", "°", 55, "Across the equator, add"], ["It's 9 o'clock at 0°. What hour is it at 75° W?", "o'clock", 4, "5 hours earlier"]], hints: ["1 km = 100,000 cm."], solution: "`4 km`. `20 cm`. `90/15 = 6`. `35 + 20 = 55`. `9 − 5 = 4`." },
      quiz: [
        ["Why does Greenland look so huge on many maps?", "The Mercator projection stretches everything near the poles || Africa is about 14 times larger.", "Because of its ice || The area doesn't change through ice.", "It's really that large || It's about the size of Mexico, or a bit more."],
        ["Which map shows more detail?", "1 : 10,000 || Every street fits on it.", "1 : 1,000,000 || Good for a whole country.", "Both the same || The scale decides."],
        ["What does longitude measure?", "East and west || From Greenwich.", "North and south || That's latitude.", "Height above the sea || That's elevation."]
      ],
      exam: [
        (r, num) => { const s = r.pick([25, 50, 100, 200]), c = r.int(2, 12); return num(`A map has the scale 1 : ${s},000. How many kilometers are ${c} cm?`, s * c / 100, [s * c, s * c / 10, c], `${c} · ${s},000 cm = ${s * c / 100} km.`, { unit: "km" }); },
        ["What is 0° latitude?", "The equator", ["The North Pole", "The line through Greenwich", "The date line"], "0° longitude runs through Greenwich."],
        (r, num) => { const h = r.int(1, 11); return num(`How many hours apart are two places with ${15 * h}° of longitude between them?`, h, [15 * h, h + 12, h / 2], `${15 * h} / 15 = ${h}.`, { unit: "hours" }); }
      ],
      build: ["The map in your head", "Compare your picture of a place with reality.", ["Draw a map of your neighborhood from memory", "Compare it with a real one: what's too large, too small or missing?", "Ask somebody of another age to draw one as well", "Make a thematic map, for example of noise, shade or danger for bikes", "Explain what your map leaves out on purpose"]]
    },
    {
      id: "geog-people", title: "Population, migration and culture", goal: "Read population data and explain why people move.", words: "population, density, birth rate, death rate, demographic transition, migration, refugee, push and pull factors, culture, religion, language",
      explain: [
        "More than 8 billion people live on Earth. More than half live in Asia, and nearly one in five in Africa, which is growing fastest.",
        "- **Density:** people per square kilometer\n- **Birth rate** and **death rate:** births and deaths per 1,000 people in a year\n- **Natural growth:** `(birth rate − death rate) / 10`, in percent",
        "**The demographic transition:** nearly every country goes through the same steps. First, many births and many deaths. Then medicine and food improve, fewer children die, and the population explodes. Later, families have fewer children, because they survive, girls go to school and people live in cities. In the end, some countries shrink, such as Japan.",
        "A **population pyramid** shows it at a glance: wide at the bottom means many children, wide at the top many old people.",
        "**Why do people move?** **Push** factors drive them away: war, hunger, no work, persecution. **Pull** factors attract them: jobs, safety, family. A **refugee** flees from war or persecution and has special rights under international law. How many people a country should take in is a political question on which people disagree. That each of them has a story and dignity should not be one.",
        "**Culture** is what a group shares: language, faith, food, customs. It spreads (**diffusion**) and mixes. The largest religions are Christianity (about 2.3 billion), Islam (about 2 billion) and Hinduism (about 1.2 billion). About 7,000 languages are spoken, and many are dying out.",
        "**Be careful with stereotypes.** Data describe groups, never the person in front of you."
      ],
      why: "Behind every number about people there are people. Whoever understands both decides better, as a neighbor and as a voter.",
      example: ["**Compare two countries**", "| | Births per 1,000 | Deaths per 1,000 | Growth |\n|---|---|---|---|\n| A | 38 | 10 | 2.8% |\n| B | 7 | 12 | −0.5% |", "**A** needs schools and jobs for many young people. At 2.8%, it doubles in `70 / 2.8 = 25` years.", "**B** needs nurses and money for pensions, and wonders who will do the work.", "Neither is simply good or bad. The *tasks* are different."],
      notes: ["Birth rates fall when children survive. That sounds odd, but it was true nearly everywhere."],
      practice: [["Push or pull: a drought destroys the harvest.", "Push."], ["A pyramid is narrow at the bottom and wide in the middle. What is coming?", "Many old and few young people."], ["What is cultural diffusion?", "Ideas, food or customs spread from one place to others."]],
      numbers: { task: "Calculate.", fields: [["Density: 60 million people on 300,000 km²", "people per km²", 200, "60,000,000 / 300,000"], ["Growth with 30 births and 8 deaths per 1,000", "%", 2.2, "22 / 10"], ["Years to double at 2% growth", "years", 35, "70 / 2"], ["A town of 50,000: 700 births, 450 deaths, 400 move in, 150 leave. New number", "people", 50500, "+250 and +250"]], hints: ["Per 1,000 divided by 10 gives percent."], solution: "`200`. `2.2%`. `35`. `50,000 + 250 + 250 = 50,500`." },
      quiz: [
        ["Why do birth rates usually fall when a country develops?", "More children survive, girls go to school, and people move to cities || Together, worldwide.", "The government always forbids children || China limited them for a time. Elsewhere it happened without that.", "People get less healthy || They live longer."],
        ["What makes someone a refugee?", "Fleeing from war or persecution || With protection under international law.", "Looking for a better paid job || That's an economic migrant. The line isn't always clear.", "Being on a long trip || Refugees can't simply go home."],
        ["Which continent grows fastest?", "Africa || It has a very young population.", "Europe || Many countries there are shrinking.", "Asia || It has the most people, but grows more slowly."]
      ],
      exam: [
        (r, num) => { const b = r.int(15, 40), d = r.int(5, 14); return num(`A country has ${b} births and ${d} deaths per 1,000 people. How fast does it grow naturally?`, (b - d) / 10, [b - d, (b + d) / 10, b / 10 + 5], `(${b} − ${d}) / 10 = ${round1(b - d)}%.`, { unit: "%", places: 1 }); },
        ["Which one is a pull factor?", "Good jobs", ["War", "Drought", "Persecution"], "It attracts people to a place."],
        ["What does a population pyramid with a wide bottom show?", "Many children", ["Many old people", "Many men", "A shrinking country"], "The youngest are at the bottom."]
      ],
      build: ["One story of moving", "Understand migration through one person.", ["Talk to someone who moved from far away, or read a true report", "Ask only what they want to tell, and leave out names", "Sort the reasons into push and pull", "Draw the way on a map with dates", "Look up three numbers about both places and see how they fit the story"]]
    },
    {
      id: "geog-cities", title: "Cities, borders and resources", goal: "Explain why places grow, and what people quarrel about.", words: "urbanization, city, border, geopolitics, resources, water conflict, site and situation, megacity, urban sprawl, development, sustainable, trade route",
      explain: [
        "Since about 2007, more people have lived in cities than in the country. In 1900, it was roughly one in seven.",
        "**Why is a city where it is?** **Site:** the place itself, such as a harbor, a hill or a ford. **Situation:** its position compared with others, such as at a trade route. Singapore has hardly any resources, but it lies where the ships pass.",
        "**Why cities grow:** jobs, schools, hospitals, ideas. Problems: expensive housing, traffic, bad air, slums. When a city spreads into the country, that's **urban sprawl**.",
        "**Borders** follow rivers and mountains, or a ruler on a map. Many borders in Africa and the Middle East were drawn by colonial powers who didn't ask who lived there. That's one source of conflicts to this day.",
        "**Geopolitics** asks how geography shapes power. A few **narrow passages** decide on world trade: the canals of Suez and Panama, the straits of Hormuz and Malacca. When one ship blocked the Suez Canal for six days in 2021, factories worldwide were waiting for parts.",
        "**Resources** can make a country rich or tear it apart. Oil brought Norway a fund for coming generations, and elsewhere corruption and war (the **resource curse**). **Water** becomes a conflict where rivers cross borders, such as the Nile, the Mekong or the Colorado.",
        "Geography isn't fate. The Netherlands lie partly below the sea. Good dikes, laws and cooperation made them rich anyway."
      ],
      why: "Before you ask why people do something, look at the map. It answers half of it.",
      example: ["**Why is New Orleans there, although it's so often in danger?**", "**Situation:** it guards the mouth of the Mississippi. Goods from half a continent pass by.", "**Site:** the first houses stood on the slightly higher river bank. Later, people drained swamps, and the ground sank. Today, parts of it lie below sea level.", "In 2005, the levees broke during Hurricane Katrina, and about 1,400 people or more died. Poor neighborhoods were hit hardest, partly because they were built on the cheapest, lowest land.", "**A good situation and a difficult site:** the city lives with both."],
      notes: ["Ask in this order: Where is it? Why there? What follows from it?"],
      practice: [["Site or situation: \"The city lies on a natural harbor.\"", "Site."], ["Name two narrow passages of world trade.", "For example Suez and Hormuz."], ["What is the resource curse?", "Rich resources, but corruption, conflict or a one-sided economy."]],
      write: { task: "Explain your own town or a city you know in at least 100 words: why is it there, what does it live on, and what is its largest problem? Don't write your address.", min: 100,
        check: ["I use the words site and situation correctly", "I name at least one historical reason", "I say what people live on today", "I explain one problem with geography", "I suggest something and name a disadvantage of it"], hints: ["Look at an old map. What stood there first?", "Rivers, railroads and highways explain a lot."],
        sample: "Pittsburgh lies where two rivers meet and form the Ohio. This site made it interesting for armies, so the French and then the British built forts there. Its situation was even more important: coal lay in the hills around it, and boats could carry goods as far as the Mississippi. So it became the city of steel. In the 1980s, most mills closed, because steel from other places was cheaper, and tens of thousands lost their jobs. Today, people work in hospitals, universities and robotics. The largest problem in my eyes is the ground itself. The steep hills make building expensive, cause landslides and cut neighborhoods off from each other. The city could run more buses to the hills, so that people without a car reach the new jobs. But buses cost money every year, and the city would have to save it somewhere else." },
      quiz: [
        ["Why is Singapore rich although it has few resources?", "It lies on a major shipping route, and it used that well || Situation and good policy.", "It has a lot of oil || It refines oil from elsewhere.", "It's very large || It's smaller than New York City."],
        ["What is a problem of many borders in Africa?", "Colonial powers drew them without regard for the people || Groups were divided or forced together.", "They follow rivers too exactly || Some do. That's not the main problem.", "They change every year || They have been surprisingly stable."],
        ["What does urbanization mean?", "A growing share of people lives in cities || Worldwide more than half.", "Cities are shrinking || Some are, but the trend goes the other way.", "Building farms || Quite the opposite."]
      ],
      exam: [
        ["Which canal connects the Mediterranean with the Red Sea?", "The Suez Canal", ["The Panama Canal", "The Erie Canal", "The Kiel Canal"], "It saves the way around Africa."],
        ["What is the \"situation\" of a city?", "Its position compared with other places", ["Its soil", "Its mood", "Its number of people"], "The place itself is the site."],
        ["Since about when have more people lived in cities than in the country, worldwide?", "2007", ["1900", "1950", "1975"], "In rich countries much earlier."]
      ],
      build: ["Plan a city", "This is the class project. Found a city for 50,000 people and give reasons for every decision.", ["Draw a map with a coast, a river, hills, a forest and an old road, with a scale", "Choose the site and explain it with site and situation", "Plan homes, work, schools, parks, water, trash and places to worship", "Calculate the density and compare it with a real city", "Plan how people get to work without a car", "A flood comes: what happens? Improve the plan", "Who could be forgotten in your city? Ask a child, an old person and somebody with a disability, if you can", "Present the map and defend it against three critical questions"]]
    }
  ]);
  function round1(value) { return Number((value / 10).toFixed(1)); }
})();
