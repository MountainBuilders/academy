// geometry.js = High School Math, class 2. How to write a class: see the top of js/courses/high-school.js
(() => {
  const { lessonTrade: trade } = MB;
  const round = (value, places = 1) => Number(value.toFixed(places));
  const deg = (degrees) => degrees * Math.PI / 180;

  MB.schoolClass("high-school-math", {
    id: "geometry", title: "Geometry", project: "geo-solids",
    text: "Angles, triangles, circles and solids. You learn to calculate them, and also to prove why something must be true.",
    skills: ["Finding angles and proving statements", "Using congruence and similarity", "Solving right triangles", "Calculating circles, areas and volumes"],
    resources: [["Khan Academy: Geometry", "https://www.khanacademy.org/math/geometry", "free videos and exercises"], ["GeoGebra Geometry", "https://www.geogebra.org/geometry", "draw and move shapes in your browser"]]
  }, [
    {
      id: "geo-angles", title: "Angles and parallel lines", goal: "Find missing angles without measuring them.", words: "angle, parallel, transversal, vertical angles, supplementary, complementary, corresponding, polygon",
      explain: [
        "An **angle** measures a turn. A full turn is 360°, a straight line 180°, a right angle 90°.",
        "- **Complementary** angles add up to 90°.\n- **Supplementary** angles add up to 180°. Neighbors on a straight line always do.\n- **Vertical** angles lie across from each other where two lines cross. They are always equal.",
        "When a line (a **transversal**) crosses two **parallel** lines, only two sizes of angles appear. All the small ones are equal, all the large ones are equal, and one small and one large make 180°.",
        trade`
          title Parallel lines and a transversal: both marked angles are equal
          size 420 230
          line 40,70 380,70
          line 40,160 380,160
          line 130,210 300,20
          arc 175 160 30 0 48 "a"
          arc 255 70 30 0 48 "a"
        `,
        "- **Corresponding** angles sit at the same place at both crossings: equal.\n- **Alternate interior** angles lie between the parallels on opposite sides: equal.\n- **Same-side interior** angles lie between the parallels on one side: together 180°.",
        "The angles of a **triangle** add up to **180°**. A polygon with *n* sides can be cut into *n* − 2 triangles, so its angles add up to `(n − 2) · 180°`."
      ],
      why: "Roof cuts, tile patterns, road crossings and picture frames all need angles that fit. If you know the rules, one measurement gives you all the others.",
      example: ["**Two parallel lines are crossed by a third. One angle is (3x + 10)°, and the same-side interior angle is (2x + 20)°. How big are they?**", "Same-side interior angles add up to 180°:", "`3x + 10 + 2x + 20 = 180`, so `5x = 150` and `x = 30`", "The angles are `3 · 30 + 10 = 100°` and `2 · 30 + 20 = 80°`. **Check:** 100 + 80 = 180."],
      notes: ["First decide: equal, or together 180°? In a drawing, small and large angles show it at a glance.", "Finding x isn't the end. The question asked for the angles."],
      practice: [["Two angles are complementary. One is 37°. What is the other?", "`90 − 37 = 53°`"], ["A triangle has angles of 48° and 75°. What is the third?", "`180 − 48 − 75 = 57°`"], ["What do the angles of a pentagon add up to?", "`(5 − 2) · 180 = 540°`"]],
      numbers: {
        task: "Find the angles.",
        fields: [["Two lines cross. One angle is 64°. Its neighbor is", "°", 116, "Neighbors on a line make 180°."], ["Its vertical angle is", "°", 64, "Vertical angles are equal."], ["Each angle of a regular hexagon", "°", 120, "(6 − 2) · 180 / 6"], ["A triangle has the angles x, 2x and 3x. The largest is", "°", 90, "6x = 180"]],
        hints: ["Sketch it. Mark equal angles with the same color.", "Regular means that all sides and all angles are equal."],
        solution: "`180 − 64 = 116`. Vertical: 64. Hexagon: `720 / 6 = 120`. Triangle: `6x = 180`, `x = 30`, and the largest is `3 · 30 = 90`."
      },
      quiz: [
        ["What are vertical angles?", "Angles across from each other where two lines cross || They are always equal.", "Angles that point up || The name has nothing to do with up and down.", "Angles that add up to 180° || Those are supplementary."],
        ["The lines are parallel. Two angles are same-side interior angles. What is true?", "They add up to 180° || One is the small size, one the large.", "They are equal || That's true for corresponding and alternate interior angles.", "They add up to 90° || Only if they were complementary."],
        ["What do the angles of a quadrilateral add up to?", "360° || It's two triangles: 2 · 180°.", "180° || That's one triangle.", "It depends on the shape || The single angles do, the sum doesn't."]
      ],
      exam: [
        (r, num) => { const a = r.int(30, 80), b = r.int(25, 70); return num(`Two angles of a triangle are ${a}° and ${b}°. How big is the third?`, 180 - a - b, [a + b, 90 - Math.abs(a - b), 360 - a - b], `180 − ${a} − ${b} = ${180 - a - b}.`, { unit: "°" }); },
        (r, num) => { const n = r.pick([5, 6, 8, 9, 10, 12]); return num(`What do the angles of a polygon with ${n} sides add up to?`, (n - 2) * 180, [n * 180, (n - 1) * 180, 360], `(${n} − 2) · 180 = ${(n - 2) * 180}.`, { unit: "°" }); },
        (r, num) => { const a = r.int(40, 85); return num(`Parallel lines are crossed by a third line. One angle is ${a}°. How big is the same-side interior angle next to it?`, 180 - a, [a, 90 - a, 360 - a], `Together they make 180°: 180 − ${a} = ${180 - a}.`, { unit: "°" }); }
      ],
      build: ["Angle hunt", "Find and calculate angles in your home or street.", ["Take five photos with crossing or parallel lines", "Draw the lines and measure one angle in each", "Calculate all other angles from it", "Measure two of them to check, and explain any difference"]]
    },
    {
      id: "geo-congruence", title: "Congruent triangles and proof", goal: "Show with a proof that two triangles are exactly the same.", words: "congruent, proof, sss, sas, asa, aas, isosceles, theorem, cpctc",
      explain: [
        "Two figures are **congruent** if one fits exactly on top of the other after sliding, turning or flipping it. The sign is `≅`.",
        "A triangle has three sides and three angles, but you don't need all six. Any of these is enough:",
        "| Short | What must match |\n|---|---|\n| **SSS** | three sides |\n| **SAS** | two sides and the angle *between* them |\n| **ASA** | two angles and the side between them |\n| **AAS** | two angles and another side |\n| **HL** | longest side and one leg of a *right* triangle |",
        "**AAA** isn't enough: it gives the same shape, but maybe another size. **SSA** isn't enough either, because two different triangles can fit.",
        "A **proof** is a chain of statements. Each one needs a reason: something given, a definition, or something proved before. \"It looks like it\" is not a reason.",
        "Once two triangles are congruent, all their other parts match too. Books call that **CPCTC**: corresponding parts of congruent triangles are congruent.",
        "A useful result: in an **isosceles** triangle (two equal sides), the angles across from the equal sides are equal."
      ],
      why: "Proof is the skill behind the skill. You learn to say what you know, what follows from it, and where you were only guessing.",
      example: ["**Given:** AB = CB, and D is the midpoint of AC. **Prove:** the angles at A and C are equal.", "| Statement | Reason |\n|---|---|\n| 1. AB = CB | Given |\n| 2. AD = CD | D is the midpoint of AC |\n| 3. BD = BD | The same segment |\n| 4. Triangle ABD ≅ triangle CBD | SSS, from 1, 2 and 3 |\n| 5. Angle A = angle C | CPCTC |"],
      notes: ["Line 3 looks silly, but it's often the missing piece: a shared side belongs to both triangles.", "The last line is always the thing you wanted to prove."],
      practice: [["Two triangles share 5 cm, 7 cm and the 40° angle between them. Are they congruent?", "Yes, by SAS."], ["Two triangles have the angles 50°, 60° and 70°. Are they congruent?", "Not necessarily. They have the same shape, but maybe different sizes."], ["An isosceles triangle has a top angle of 40°. How big are the other two?", "`(180 − 40) / 2 = 70°` each."]],
      write: {
        task: ["Write a proof.", "**Given:** the segments AC and BD cross at M, and M is the midpoint of both. **Prove:** AB = CD.", "Make a sketch first. Then number your statements and give a reason for each."], min: 45,
        check: ["I started with what is given", "Every statement has a reason", "I used a pair of vertical angles", "I named the rule that makes the triangles congruent", "The last line is AB = CD"],
        hints: ["Which two triangles contain the sides AB and CD?", "At M, two lines cross. What do you know about the angles there?"],
        sample: "1. AM = CM, because M is the midpoint of AC.\n2. BM = DM, because M is the midpoint of BD.\n3. Angle AMB = angle CMD, because they are vertical angles.\n4. Triangle AMB is congruent to triangle CMD by SAS: two sides and the angle between them match (1, 3, 2).\n5. AB = CD, because corresponding parts of congruent triangles are congruent."
      },
      quiz: [
        ["Which one does NOT prove that triangles are congruent?", "AAA || Same shape, but one could be twice as big.", "SSS || Three sides fix a triangle completely.", "ASA || Two angles and the side between them are enough."],
        ["What does SAS need?", "The angle between the two sides || Otherwise two different triangles can fit.", "Any angle || Then it could be SSA, which isn't enough.", "Two angles || The letters say side, angle, side."],
        ["What counts as a reason in a proof?", "A definition, a given fact or a proven theorem || Everybody can check those.", "That it looks equal in the drawing || Drawings can be wrong or show only one case.", "That you measured it || Measuring is never exact and covers only one triangle."]
      ],
      exam: [
        ["In triangles ABC and DEF, AB = DE, BC = EF and AC = DF. Why are they congruent?", "SSS", ["SAS", "ASA", "They aren't"], "Three pairs of equal sides."],
        (r, num) => { const top = r.int(10, 60) * 2; return num(`An isosceles triangle has an angle of ${top}° between its equal sides. How big is each of the other angles?`, (180 - top) / 2, [180 - top, top, 90 - top / 4], `(180 − ${top}) / 2 = ${(180 - top) / 2}.`, { unit: "°" }); },
        ["You proved triangle PQR ≅ triangle XYZ. Which side equals QR?", "YZ", ["XY", "XZ", "PQ"], "The order of the letters tells you what matches: Q goes with Y, R goes with Z."]
      ],
      build: ["Prove it to a friend", "Make a one-page poster with a proof that anybody can follow.", ["Choose: vertical angles are equal, or the base angles of an isosceles triangle are equal", "Draw a large, clean figure", "Write statements and reasons in two columns", "Let someone read it and point at every line they don't understand", "Improve those lines"]]
    },
    {
      id: "geo-similarity", title: "Similar figures and scale", goal: "Calculate lengths you can't reach with a ruler.", words: "similar, scale factor, proportion, ratio, shadow, enlarge, map scale",
      explain: [
        "Two figures are **similar** (`~`) if they have the same shape. Their angles are equal, and all sides grow by the same **scale factor**.",
        "For triangles, **two equal angles are enough** (AA). The third angle is then equal too.",
        "To find a missing side, set up a proportion with matching sides: `small / big = small / big`.",
        "**Areas and volumes don't grow like lengths.** With the scale factor *k*:",
        "- Lengths: times `k`\n- Areas: times `k²`\n- Volumes: times `k³`",
        "So a pizza with twice the diameter has four times the area. A line parallel to one side of a triangle cuts off a smaller triangle that is similar to the whole."
      ],
      why: "Maps, models, photos, blueprints and movie screens are similar figures. The shadow trick below is more than 2,000 years old and still works.",
      example: ["**How tall is the tree?** You are 5.5 feet tall and your shadow is 4 feet long. At the same time, the tree's shadow is 26 feet long.", "The Sun shines at the same angle on both, and both stand upright. Two equal angles, so the triangles are similar.", "`height / 26 = 5.5 / 4`", "`height = 26 · 5.5 / 4 = 35.75` feet"],
      notes: ["Matching parts stay together: height with height, shadow with shadow.", "Measure both shadows at the same time. The Sun doesn't wait."],
      practice: [["Triangle A has sides 3, 4 and 5. Triangle B has the shortest side 9. How long are its others?", "Scale factor 3: 12 and 15."], ["A map says 1 inch = 20 miles. Two towns are 3.5 inches apart.", "`3.5 · 20 = 70` miles"], ["A photo is enlarged with factor 3. How much more paper does it need?", "`3² = 9` times as much."]],
      numbers: {
        task: "Find the missing values.",
        fields: [["A 6-foot person has a 5-foot shadow. A pole has a 30-foot shadow. Height of the pole", "feet", 36, "h / 30 = 6 / 5"], ["Two similar triangles: 8 matches 12. Which side matches 10?", "", 15, "The scale factor is 12 / 8 = 1.5."], ["A model car has the scale 1:18. The real car is 180 inches long. Length of the model", "inches", 10, "180 / 18"], ["A cube gets sides that are 4 times as long. Its volume is multiplied by", "", 64, "Volumes grow with k³."]],
        hints: ["Write down which sides match before you calculate."],
        solution: "`30 · 6 / 5 = 36`. `10 · 1.5 = 15`. `180 / 18 = 10`. `4³ = 64`."
      },
      quiz: [
        ["What is true for all similar triangles?", "Their angles are equal || Same shape means same angles.", "Their sides are equal || Then they would be congruent.", "Their areas are equal || Only if the scale factor is 1."],
        ["A garden plan is doubled in length and width. What happens to the area?", "It's four times as big || 2 · 2 = 4.", "It doubles || Both directions doubled, not only one.", "It's eight times as big || That's how a volume grows."],
        ["Which triangles are always similar to each other?", "All equilateral triangles || All their angles are 60°.", "All right triangles || They share 90°, but the other angles can differ.", "All isosceles triangles || Their top angles can be anything."]
      ],
      exam: [
        (r, num) => { const h = r.int(4, 6), s = r.pick([2, 3, 4, 5]), k = r.int(3, 9); return num(`A ${h}-foot post has a ${s}-foot shadow. A building has a ${s * k}-foot shadow. How tall is it?`, h * k, [s * k, h + s * k - s, s * k * s / h], `The scale factor is ${s * k} / ${s} = ${k}, and ${h} · ${k} = ${h * k}.`, { unit: "feet" }); },
        (r, num) => { const k = r.int(2, 6), a = r.int(3, 12); return num(`A figure has an area of ${a} square inches. All its lengths are multiplied by ${k}. What is the new area?`, a * k * k, [a * k, a + k, a * k ** 3], `Areas grow with k²: ${a} · ${k * k} = ${a * k * k}.`, { unit: "square inches" }); },
        ["Which shortcut proves that two triangles are similar?", "Two pairs of equal angles", ["One pair of equal angles", "One pair of equal sides", "Equal areas"], "The third angle is then equal too, because the sum is always 180°."]
      ],
      build: ["Measure something tall", "Find the height of a tree, a pole or a building with shadows.", ["On a sunny day, measure a stick and its shadow", "Right after that, measure the shadow of the tall object", "Set up the proportion and solve it", "Repeat it an hour later and compare both results", "Explain what could make your result wrong, and by how much"]]
    },
    {
      id: "geo-right-triangles", title: "Right triangles: Pythagoras and trigonometry", goal: "Find every side and angle of a right triangle.", words: "pythagorean theorem, sine, cosine, tangent, sohcahtoa, hypotenuse, trigonometry, 30-60-90, 45-45-90",
      explain: [
        "In a **right triangle**, the two sides at the 90° angle are the **legs**. The side across from it is the **hypotenuse**, always the longest.",
        "The **Pythagorean theorem** connects them: `a² + b² = c²`, where c is the hypotenuse. It also works backward: if the numbers fit, the triangle has a right angle.",
        "If you know an *angle*, use the three ratios. They are named from the place of your angle:",
        trade`
          title Seen from the angle A
          size 400 220
          fill 60,180 320,180 320,50 soft
          line 60,180 320,180 320,50 60,180
          arc 60 180 50 0 26 "A"
          text 190 202 "adjacent"
          text 360 120 "opposite"
          text 170 98 "hypotenuse"
        `,
        "- **SOH:** sine = opposite / hypotenuse\n- **CAH:** cosine = adjacent / hypotenuse\n- **TOA:** tangent = opposite / adjacent",
        "To find an angle, go backward with `sin⁻¹`, `cos⁻¹` or `tan⁻¹` on your calculator. Set it to **degrees** (DEG), not radians.",
        "Two triangles are worth memorizing: 45-45-90 has sides `1, 1, √2`, and 30-60-90 has sides `1, √3, 2`."
      ],
      why: "Carpenters, surveyors, pilots and game programmers use this every day. It turns an angle and one length into everything else.",
      example: ["**A 12-foot ladder leans against a wall at 70° to the ground. How high does it reach?**", "The ladder is the hypotenuse. The height is opposite the angle. Opposite and hypotenuse: sine.", "`sin 70° = h / 12`, so `h = 12 · sin 70° = 11.3` feet", "**How far is its foot from the wall?** `12 · cos 70° = 4.1` feet", "**Check with Pythagoras:** `11.3² + 4.1² ≈ 144.5`, close to `12² = 144`. The rest is rounding."],
      notes: ["Label the sides O, A and H first. Then the right ratio chooses itself.", "If the answer is longer than the hypotenuse, something is wrong."],
      practice: [["Legs 6 and 8. How long is the hypotenuse?", "`√(36 + 64) = √100 = 10`"], ["Hypotenuse 13, one leg 5. How long is the other?", "`√(169 − 25) = √144 = 12`"], ["Opposite 7, adjacent 7. How big is the angle?", "`tan⁻¹(1) = 45°`"]],
      numbers: {
        task: "Round to one decimal place.",
        fields: [["Legs 9 and 12: the hypotenuse", "", 15, "√(81 + 144)"], ["Diagonal of a TV that is 48 inches wide and 27 inches high", "inches", round(Math.hypot(48, 27)), "√(48² + 27²)", 0.1], ["You stand 40 feet from a tree and look up at 35° to its top. Height above your eyes", "feet", round(40 * Math.tan(deg(35))), "40 · tan 35°", 0.1], ["A ramp rises 2 feet over a length of 24 feet along the ground. Its angle", "°", round(Math.atan(2 / 24) / Math.PI * 180), "tan⁻¹(2 / 24)", 0.1]],
        hints: ["Is an angle involved? If not, use Pythagoras.", "Test your calculator: sin 30° has to be 0.5."],
        solution: `1. \`√225 = 15\`\n2. \`√(2304 + 729) = √3033 = ${round(Math.hypot(48, 27))}\`\n3. \`40 · 0.700 = ${round(40 * Math.tan(deg(35)))}\`\n4. \`tan⁻¹(0.0833) = ${round(Math.atan(2 / 24) / Math.PI * 180)}°\``
      },
      quiz: [
        ["Which side is the hypotenuse?", "The one across from the right angle || It's always the longest.", "The one at the bottom || Turn the paper and it's somewhere else.", "The one next to the angle you know || That can be the adjacent leg."],
        ["You know the adjacent side and want the opposite one. Which ratio?", "Tangent || It connects opposite and adjacent.", "Sine || It needs the hypotenuse.", "Cosine || It needs the hypotenuse too."],
        ["Is a triangle with sides 7, 8 and 11 a right triangle?", "No || 49 + 64 = 113, and 11² = 121.", "Yes || Test it: a² + b² has to equal c².", "You can't tell || Pythagoras works backward too, so you can."]
      ],
      exam: [
        (r, num) => { const [a, b, c] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), k = r.int(1, 4); return num(`A right triangle has legs of ${a * k} and ${b * k}. How long is the hypotenuse?`, c * k, [(a + b) * k, (b - a) * k + b, c * k + k], `√(${(a * k) ** 2} + ${(b * k) ** 2}) = ${c * k}.`); },
        (r, num) => { const [a, b, c] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17]]), k = r.int(1, 4); return num(`The hypotenuse is ${c * k}, one leg is ${a * k}. How long is the other leg?`, b * k, [(c - a) * k, (c + a) * k, b * k + 2], `√(${(c * k) ** 2} − ${(a * k) ** 2}) = ${b * k}.`); },
        (r, num) => { const h = r.int(4, 20) * 2; return num(`The hypotenuse is ${h} and an angle is 30°. How long is the side across from the 30°?`, h / 2, [h, h * 0.87, h / 4], `sin 30° = 0.5, so it's half of ${h}.`); }
      ],
      build: ["The angle finder", "Build a clinometer and measure heights with it.", ["Tape a straw to the straight edge of a protractor, and hang a weight on a string from its middle", "Look at the top of something tall through the straw and read the angle", "Never look at the Sun through it", "Measure your distance and calculate the height with tangent. Add the height of your eyes", "Measure from two distances and compare the results"]]
    },
    {
      id: "geo-circles", title: "Circles", goal: "Calculate arcs, sectors and angles in circles, and write a circle's equation.", words: "circle, radius, diameter, circumference, arc, sector, chord, tangent, pi, inscribed angle",
      explain: [
        "Every point of a **circle** has the same distance from its center: the **radius** r. The **diameter** is twice as long.",
        "- Circumference: `C = 2πr`\n- Area: `A = πr²`",
        "A slice of the circle is a fraction of the whole. With the angle θ at the center:",
        "- **Arc length** = `θ/360 · 2πr`\n- **Area of the sector** = `θ/360 · πr²`",
        "Lines at a circle have names. A **chord** joins two points of the circle. A **tangent** touches it at one point and stands at 90° to the radius there.",
        "A **central angle** has its corner in the center and is as big as its arc. An **inscribed angle** has its corner on the circle and is **half** as big as its arc. So an angle over a diameter is always 90°.",
        "On a coordinate grid, the circle with center (h, k) is `(x − h)² + (y − k)² = r²`. That's the Pythagorean theorem in disguise."
      ],
      why: "Wheels, pizzas, gears, clocks, lenses and orbits. If it turns or spreads evenly in all directions, it's a circle.",
      example: ["**A lawn sprinkler reaches 15 feet and turns through 120°. How much lawn does it water?**", "It's a sector: `120/360 · π · 15² = 1/3 · 706.9 = 235.6` square feet", "**How long is the outer edge?** `120/360 · 2 · π · 15 = 31.4` feet"],
      notes: ["Use the π key and round only at the end.", "Area has square units, length doesn't. That tells you quickly if you took the wrong formula."],
      practice: [["A wheel has a diameter of 26 inches. How far does it roll in one turn?", "`π · 26 = 81.7` inches"], ["An inscribed angle stands over an arc of 80°. How big is it?", "40°"], ["What are the center and the radius of `(x − 2)² + (y + 5)² = 49`?", "Center (2, −5), radius 7."]],
      numbers: {
        task: "Round to one decimal place.",
        fields: [["Area of a pizza with a 14-inch diameter", "square inches", round(Math.PI * 49), "The radius is 7: π · 49", 0.2], ["Area of one of its 8 equal slices", "square inches", round(Math.PI * 49 / 8), "Divide by 8.", 0.1], ["Arc of 90° in a circle with radius 10", "", round(Math.PI * 5), "A quarter of 2π · 10", 0.1], ["Radius of x² + y² = 64", "", 8, "r² = 64"], ["Inscribed angle over half a circle", "°", 90, "Half of 180°"]],
        hints: ["Diameter or radius? Read again before you calculate."],
        solution: `\`π · 7² = ${round(Math.PI * 49)}\`, divided by 8 is \`${round(Math.PI * 49 / 8)}\`. Arc: \`1/4 · 20π = ${round(Math.PI * 5)}\`. \`√64 = 8\`. \`180 / 2 = 90\`.`
      },
      quiz: [
        ["A tangent meets the radius at the touching point. At which angle?", "90° || Always. That's how you find right triangles at circles.", "45° || Nothing makes it 45°.", "It depends on the circle || It's the same for all circles."],
        ["One pizza has a 16-inch diameter, the other 8 inches. How much more pizza is the big one?", "4 times as much || Twice the length means 2² times the area.", "Twice as much || That's only the diameter.", "8 times as much || That's how volumes grow."],
        ["The central angle over an arc is 100°. How big is an inscribed angle over the same arc?", "50° || Half of the central angle.", "100° || Only the central angle is as big as the arc.", "200° || It's half, not double."]
      ],
      exam: [
        (r, num) => { const radius = r.int(3, 12); return num(`What is the area of a circle with radius ${radius}? Round to one decimal place.`, Math.PI * radius ** 2, [2 * Math.PI * radius, Math.PI * (2 * radius) ** 2, Math.PI * radius], `π · ${radius}² = ${(Math.PI * radius ** 2).toFixed(1)}.`, { places: 1 }); },
        (r, num) => { const radius = r.int(3, 12), angle = r.pick([30, 45, 60, 90, 120]); return num(`How long is an arc of ${angle}° in a circle with radius ${radius}? Round to one decimal place.`, angle / 360 * 2 * Math.PI * radius, [angle / 360 * Math.PI * radius ** 2 + 0.7, 2 * Math.PI * radius, angle / 360 * Math.PI * radius], `${angle}/360 · 2π · ${radius} = ${(angle / 360 * 2 * Math.PI * radius).toFixed(1)}.`, { places: 1 }); },
        ["What is the center of the circle `(x + 3)² + (y − 1)² = 25`?", "(−3, 1)", ["(3, −1)", "(3, 1)", "(−3, −1)"], "The signs in the equation are the opposite of the coordinates."]
      ],
      build: ["The better pizza deal", "Find out which size gives you the most food for your money.", ["Collect the prices and diameters of three sizes from a real menu", "Calculate the area of each", "Calculate the price for one square inch", "Leave out a crust of one inch and calculate again", "Write one sentence of advice for the next order"]]
    },
    {
      id: "geo-solids", title: "Area and volume", goal: "Calculate areas and volumes of real objects made of simple shapes.", words: "volume, surface area, prism, cylinder, cone, sphere, pyramid, trapezoid, density",
      explain: [
        "**Area** tells how much paint you need. **Volume** tells how much fits inside.",
        "| Flat shape | Area |\n|---|---|\n| Rectangle | `length · width` |\n| Triangle | `½ · base · height` |\n| Parallelogram | `base · height` |\n| Trapezoid | `½ · (a + b) · height` |\n| Regular polygon | `½ · perimeter · distance from center to side` |",
        "| Solid | Volume |\n|---|---|\n| Prism, box | `area of the base · height` |\n| Cylinder | `πr² · height` |\n| Pyramid | `⅓ · area of the base · height` |\n| Cone | `⅓ · πr² · height` |\n| Sphere | `4/3 · πr³` |",
        "A cone holds exactly a third of the cylinder around it. The **surface area** is the sum of all outer faces. For a cylinder that's `2πr² + 2πrh`, for a sphere `4πr²`.",
        "Real objects are often several shapes together. Cut them into pieces you know, then add or subtract.",
        "**Units:** 1 cubic foot is 12 · 12 · 12 = 1,728 cubic inches, and holds about 7.48 gallons. 1 liter is 1,000 cubic centimeters."
      ],
      why: "Concrete is ordered by volume, paint by area, and a mistake with a factor of three costs real money.",
      example: ["**A grain silo is a cylinder with a cone on top.** Radius 6 feet, cylinder 20 feet high, cone 5 feet high.", "Cylinder: `π · 6² · 20 = 2,261.9`", "Cone: `⅓ · π · 6² · 5 = 188.5`", "**Together about 2,450 cubic feet.**"],
      notes: ["Use the straight height of a cone, not the slanted side.", "Estimate first: a box of 12 · 12 · 20 has 2,880 cubic feet, and the cylinder fits inside. So 2,262 makes sense."],
      practice: [["A triangle has base 10 and height 7.", "`½ · 10 · 7 = 35`"], ["A box is 4 by 5 by 6. What is its surface area?", "`2 · (20 + 24 + 30) = 148`"], ["A cylinder holds 90 cups. How much does a cone with the same base and height hold?", "30 cups"]],
      numbers: {
        task: ["A fish tank is 30 inches long, 12 inches wide and 18 inches high. It's filled up to 2 inches below the top.", "Then two more solids. Round to one decimal place."],
        fields: [["Volume of the water", "cubic inches", 30 * 12 * 16, "The water is only 16 inches high."], ["That's how many gallons? 1 gallon is 231 cubic inches", "gallons", round(5760 / 231), "Divide by 231.", 0.1], ["Volume of a ball with radius 3", "cubic units", round(36 * Math.PI), "4/3 · π · 27", 0.1], ["Volume of a cone with radius 4 and height 9", "cubic units", round(48 * Math.PI), "⅓ · π · 16 · 9", 0.1]],
        hints: ["Which measurements did the task change?", "Keep π in your calculator until the end."],
        solution: `\`30 · 12 · 16 = 5760\`, divided by 231 is \`${round(5760 / 231)}\` gallons. Ball: \`36π = ${round(36 * Math.PI)}\`. Cone: \`48π = ${round(48 * Math.PI)}\`.`
      },
      quiz: [
        ["You double the radius of a cylinder. The height stays. What happens to the volume?", "It's four times as big || The radius is squared.", "It doubles || That happens when you double the height.", "It's eight times as big || Then the height would have to double too."],
        ["Which one do you need for wrapping paper?", "Surface area || Paper covers the outside.", "Volume || That's what fits inside.", "Perimeter || That's the length around a flat shape."],
        ["How many cones of water fill a cylinder with the same base and height?", "3 || The cone has a third of the volume.", "2 || Many people guess that. Try it with rice.", "4 || It's exactly a third, not a quarter."]
      ],
      exam: [
        (r, num) => { const a = r.int(4, 12), b = a + r.int(2, 8), h = r.int(2, 6) * 2; return num(`A trapezoid has parallel sides of ${a} and ${b} and a height of ${h}. What is its area?`, (a + b) * h / 2, [(a + b) * h, a * b * h / 2, b * h], `½ · (${a} + ${b}) · ${h} = ${(a + b) * h / 2}.`); },
        (r, num) => { const radius = r.int(2, 6), h = r.int(3, 10); return num(`What is the volume of a cylinder with radius ${radius} and height ${h}? Round to one decimal place.`, Math.PI * radius ** 2 * h, [2 * Math.PI * radius * h, Math.PI * radius ** 2 * h / 3, Math.PI * radius * h], `π · ${radius ** 2} · ${h} = ${(Math.PI * radius ** 2 * h).toFixed(1)}.`, { places: 1 }); },
        (r, num) => { const s = r.int(3, 9), h = r.int(2, 8) * 3; return num(`A pyramid has a square base with sides of ${s} and a height of ${h}. What is its volume?`, s * s * h / 3, [s * s * h, s * s * h / 2, s * h], `⅓ · ${s * s} · ${h} = ${s * s * h / 3}.`); }
      ],
      build: ["Design a small building", "This is the class project. Design a shed, a playhouse or a stage, and calculate everything somebody needs to build it.", ["Draw a floor plan and a front view to scale. Write the scale on both", "Use at least three different shapes, and one of them a circle or an arc", "Calculate the roof angle with trigonometry and the length of the roof edge with Pythagoras", "Calculate the area of all walls and the volume inside", "Look up prices for paint or boards and estimate the material cost", "Prove one thing about your design, for example that two roof triangles are congruent", "Build a paper model with the right scale and check two measurements on it"]]
    }
  ]);
})();
