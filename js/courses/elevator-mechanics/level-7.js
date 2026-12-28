// level-7.js = Elevator Mechanics, level 7: drawings and documents (modules 29 and 30 of the curriculum).
(() => {
  const { q, n, p } = MB.write;
  const { lessonTrade: trade } = MB;

  MB.addLevel("elevator-mechanics", {
    title: "Drawings and documents",
    text: "Read a building before it exists, and a machine before you open it. And write so that the next person understands you.",
    skills: ["Reading blueprints: scale, sections, dimensions", "Reading manuals and specifications", "Writing clear work records"],
    project: "blueprints",
    lessons: [
      // ------------------------------------------------------------ 7.1
      {
        id: "blueprints", stage: "Intermediate", title: "Reading blueprints",
        goal: "Read plans, sections and elevations, use the scale, and find the measurements you need.", minutes: 50,
        words: ["blueprint", "drawing", "scale", "section", "elevation", "plan view", "dimension", "tolerance", "layout", "symbol", "mechanical drawing", "title block"],
        objectives: ["Tell plan, elevation and section apart", "Calculate with a scale", "Read line types, dimensions and tolerances", "Find missing measurements in a hoistway layout"],
        explain: [
          "A blueprint shows something with three dimensions on flat paper. For that it needs several **views**, and an agreement on what each line means.",
          "| View | You look | You see |\n|---|---|---|\n| **Plan** | from above | length and width, positions |\n| **Elevation** | straight from the side | heights, faces |\n| **Section** | at a cut through the building | the inside: floors, pit, overhead |\n| **Detail** | closer, bigger | small parts exactly |",
          "\"Elevation\" also means a height above a zero point: `EL. 24'-0\"` is 24 ft above it.",
          "### Scale",
          "`1/4\" = 1'-0\"` means: a quarter inch on paper is one foot in reality. That's 1:48. If a wall measures 3 in on paper, it's `3 ÷ 1/4 = 12 ft` long.",
          "But the written number always wins. **Never measure from the paper if a dimension is written there.** Copies get stretched or made smaller.",
          "### Lines",
          "| Line | Means |\n|---|---|\n| thick, solid | visible edges |\n| dashed | hidden edges |\n| long-short-long | center line |\n| thick with arrows, A–A | here's a section with the name A |\n| thin, with arrows at the ends | dimension |\n| hatched area | cut material |",
          "### A hoistway in plan view",
          trade`
            size 520 340
            box 70 50 280 210 ""
            box 110 86 170 130 "car platform / 7'-0″ wide, 5'-6″ deep" soft
            box 306 100 30 100 "CW" soft
            line 88,146 110,146
            line 280,146 300,146
            line 150,260 150,274 240,274 240,260
            text 195 296 "entrance 3'-6″"
            dim 70,24 350,24 "9'-8″ clear"
            dim 400,50 400,260 "7'-4″"
            text 60 146 "rail" right small
            title You look down into the hoistway. The counterweight runs on the right side.
          `,
          "**Clear** means the free space between finished walls. On a layout drawing for an elevator you'll also find: pit depth, overhead (from the top floor to the ceiling of the hoistway), travel, rail brackets, and the forces on the building.",
          "### Tolerance",
          "`84 ± 1/4 in` means: everything from 83 3/4 to 84 1/4 in is fine. In a plumb hoistway, the tolerance decides whether the rails fit on every floor.",
          "### Reading order",
          "Title block, revision, scale, notes, overview, then details. **Notes** often contain the most important sentence of the whole sheet."
        ],
        why: "Installers work from the layout drawing. If the hoistway is an inch too narrow and nobody checked, the crew finds out with a truck full of rails at the door.",
        terms: [["Plan view", "Seen from above"], ["Section", "A cut that shows the inside"], ["Scale", "How paper and reality relate"], ["Overhead", "Height from the top floor to the hoistway ceiling"], ["Clear", "The free space between finished surfaces"], ["NTS", "Not to scale"]],
        worked: [
          { title: "from the paper to reality", text: "Scale `1/8\" = 1'-0\"`. On paper, a corridor is 5 1/2 in long.", steps: ["How many eighths are in 5 1/2? `5.5 × 8 = 44`.", "**44 ft**."] },
          { title: "a missing dimension", text: "The plan shows 9'-8\" clear width, the platform is 7'-0\", and the gap on the left is 1'-4\". How much is left on the right?", steps: ["In inches: `116 − 84 − 16 = 16 in`.", "**1'-4\"**. In reality the counterweight has to fit there, so check its depth and the clearances."] },
          { title: "within tolerance?", text: "Drawing: `7'-4\" ± 1/2\"`. Measured: 87 3/8 in.", steps: ["`7'-4\" = 88 in`.", "Allowed: 87 1/2 to 88 1/2.", "87 3/8 is 1/8 in too small. **Not fine.** Report it before anything gets installed."] }
        ],
        demo: { before: { title: "Look and start", text: ["\"The drawing says 8 feet, let's go.\"", "It was revision B. Since revision D, it's 8 feet 6."] }, after: { title: "Two minutes at the title block", text: ["Right building? Right elevator? Newest revision?", "Read the notes: \"All dimensions to finished walls. Verify in field.\"", "Measure on site and write it next to the plan value."] },
          notes: ["\"Verify in field\" means: go and measure.", "A difference isn't your fault. Not reporting it is."] },
        practice: { text: "Read carefully.", steps: [
          p("Which view shows the depth of the pit?", "A **section**."), p("Scale 1/4\" = 1'-0\". A room is 18 ft long. How long is it on paper?", "`18 × 1/4 =` **4 1/2 in**."), p("What does a dashed line tell you?", "The edge is there, but **hidden** behind something."),
          p("The drawing says 12'-0\", but with the ruler you get 11'-6\". Which counts?", "The **written** number. And ask why it's different."), p("Change 8'-9\" into inches.", "`8 × 12 + 9 =` **105 in**.") ] },
        exercise: { kind: "numbers", task: ["Use the plan view of this lesson (step 1) and the notes: scale **1/2\" = 1'-0\"**, pit **5'-0\"**, travel **42'-0\"**, overhead **14'-6\"**. Tolerance of the clear width: **± 1/2\"**."],
          fields: [n("Clear width in inches", "in", 116, "9 × 12 + 8"), n("Length of the clear width on paper, in inches. Two decimals", "in", 4.83, "9 2/3 ft × 1/2", 0.02), n("Total height of the hoistway, from the pit floor to the ceiling", "ft", 61.5, "Pit + travel + overhead"), n("Area of the platform, in square feet", "sq ft", 38.5, "7 × 5.5"), n("You measure 9'-7 1/4\". How many inches is that below the lowest allowed value?", "in", 0.25, "Lowest allowed: 115 1/2 in")],
          hints: ["8 inches are 2/3 of a foot.", "14'-6\" is 14.5 ft.", "9'-7 1/4\" is 115 1/4 in."],
          solution: "1. **116 in**\n2. 9.667 × 0.5 = **4.83 in**\n3. 5 + 42 + 14.5 = **61.5 ft**\n4. **38.5 sq ft**\n5. 115.5 − 115.25 = **0.25 in** too small, so report it" },
        quiz: [
          q("You want to know where the counterweight runs, left or behind. Which view?", 0, ["Plan", "From above you see its place."], ["Elevation", "It would hide behind walls."], ["Title block", "There are only names and numbers."]),
          q("NTS stands under a drawing. What does it mean?", 1, ["New technical standard", "No."], ["Not to scale", "So never measure from it."], ["North to south", "No."]),
          q("Two sheets show different widths. What do you do?", 2, ["Take the average", "Then both are wrong."], ["Take the bigger one", "That's guessing."], ["Check the revisions and ask in writing", "Until it's clear, nothing gets built."]),
          q("How many feet are 3 1/4 in at a scale of 1/4\" = 1'-0\"?", 1, ["3 1/4", "Then the scale would be 1 in = 1 ft."], ["13", "3 1/4 has 13 quarters."], ["12", "3 1/4 × 4 = 13."])
        ],
        project: { title: "Draw a hoistway set", brief: ["Make a small set of drawings that somebody else could build a model from."], steps: ["Choose measurements for a hoistway with three floors: width, depth, pit, floor heights, overhead.", "Draw the plan at 1/2\" = 1'-0\".", "Draw a section at 1/8\" = 1'-0\", with pit, floors and overhead.", "Add dimensions, tolerances, line types and three notes.", "Make a title block: name, date, scale, revision A.", "Let somebody answer five questions with your drawings only. What they can't find is missing.", "Optional: build it from cardboard."] },
        summary: ["Plan from above, elevation from the side, section through the inside.", "Written dimensions beat measured paper.", "Title block, revision, notes first.", "Compare with reality and report differences."],
        resources: [["Khan Academy: Geometry", "https://www.khanacademy.org/math/geometry", "scale, similar figures and solids"]]
      },
      // ------------------------------------------------------------ 7.2
      {
        id: "documentation", stage: "Intermediate", title: "Manuals, procedures and records",
        goal: "Find an answer in a manual quickly, follow a written procedure, and write a record that others can use.", minutes: 45,
        words: ["manual", "specification", "procedure", "documentation", "log", "technical writing", "terminology", "work order", "reading"],
        objectives: ["Use the structure of a manual", "Read shall, should and may correctly", "Follow a procedure step by step", "Write a record with facts instead of opinions"],
        explain: [
          "35 of 100 questions of the official aptitude test are about reading. That isn't by chance. A mechanic who doesn't read the instructions is a danger, no matter how skillful.",
          "### Finding instead of reading",
          "Nobody reads a manual of 400 pages from front to back. Go like this:",
          "1. Does it fit? **Model, serial number, version**.\n2. Safety pages first.\n3. Table of contents or index. In a PDF, search for the exact term.\n4. Read the whole paragraph, not only the line with the number.\n5. Look at footnotes and tables: units, conditions, exceptions.",
          "### Small words with big weight",
          "| Word | Means |\n|---|---|\n| **shall, must** | you have to |\n| **shall not** | forbidden |\n| **should** | strongly recommended, a good reason is needed to leave it |\n| **may** | allowed, not necessary |\n| **DANGER** | death or serious injury, if you don't avoid it |\n| **WARNING** | could cause death or serious injury |\n| **CAUTION** | could cause a smaller injury |\n| **NOTICE** | damage to things |",
          "### Following a procedure",
          "Read it completely once **before** you begin. Then one step after another, and check each one off. \"Before\", \"after\", \"until\" and \"unless\" change everything. If a step can't be done as written, you stop and ask. You don't improvise.",
          "### Writing a record",
          "Every job at an elevator is recorded. Months later, somebody you don't know has to understand it. A good record answers six questions: **when, where, what was noticed, what was found, what was done, how was it tested.**",
          "Write what you saw and measured, not what you think of it. \"Door was acting weird\" helps nobody. \"Car door reopened 3 of 10 times at 60% closed. Light curtain dirty at the lower third. Cleaned. 20 cycles without a fault\" helps everybody."
        ],
        why: "The record protects people, your company and you. If you didn't write it down, nobody can prove that it was done.",
        terms: [["Specification", "The exact requirements for a part or job"], ["Procedure", "A fixed order of steps"], ["Work order", "The written job, with number and place"], ["Observation", "What you saw or measured"], ["Conclusion", "What you make of it"]],
        worked: [
          { title: "read a rule exactly", text: "\"The cover shall remain closed unless power has been removed and verified.\"", steps: ["\"shall\": it's a must.", "\"unless\": there's one exception, with two conditions joined by **and**.", "Power off, but not verified? Then it **stays closed**."] },
          { title: "from opinion to fact", text: "\"Motor is way too hot, probably shot.\"", steps: ["Measure: 176 °F at the housing after 20 minutes.", "Compare: the plate allows 40 °C around it and insulation class F. The manual gives the limit for the housing.", "Record: \"Housing 176 °F after 20 min at normal load. Air slots blocked with dust. Reported to mechanic.\" No guess about \"shot\"."] }
        ],
        demo: { before: { title: "A record nobody can use", text: ["\"Fixed door. Works again.\""] }, after: { title: "The same job, written well", text: ["**12/03, 10:40, 500 Main St, car 2.** Reported: door reopens at floor 3.", "Found: sill groove at floor 3 filled with grit, hanger roller OK.", "Done: groove cleaned (mechanic R. Lopez).", "Test: 20 cycles at floor 3, none reopened. Back in service 11:15."] },
          notes: ["If it happens again in January, the next mechanic knows where to look first.", "It took two minutes to write."] },
        practice: { text: "Read each word.", steps: [
          p("\"Gloves should be worn.\" Is it a must?", "Strongly **recommended**. Your employer can make it a must."), p("\"Do not start step 6 until the pressure is below 20 psi.\" The gauge shows 20.", "20 isn't below 20. **Wait.**"), p("\"Mechanics may use method A or B.\" You know only A. Fine?", "**Yes**, \"may\" lets you choose."),
          p("Observation or conclusion: \"The bearing is dry.\"", "If you saw it: **observation**. \"It's dry because nobody greased it\" would be a conclusion."), p("In the manual you find the torque for model X200. Your machine is an X210.", "**Don't use it.** Find the right manual.") ] },
        exercise: { kind: "written", minWords: 70,
          task: ["Turn these notes of a colleague into a proper record:", "> *tuesday morning, bank building, the left elevator. people said it stops crooked on 5. yep, like an inch too low, checked it 3 times. mike looked, the magnet thing at 5 was loose, he tightened it. good now i think, tried it a few times. took till 9:30 or so*", "Use only what's in the notes. Where something important is missing, write \"not recorded\"."],
          checklist: ["Date or day, place and which elevator are named.", "The reported fault and what was found are separate.", "It says who did what.", "The test is described, and what's missing is marked as not recorded.", "There are no guesses or opinions."],
          hints: ["Six questions: when, where, noticed, found, done, tested.", "\"A few times\" isn't a number. How do you mark that?"],
          sample: ["**Day:** Tuesday, date not recorded. Start time not recorded, finished about 9:30 a.m.", "**Place:** bank building, left elevator. Unit number not recorded.", "**Reported:** the car doesn't stop level at floor 5.", "**Observed:** the car stopped about 1 inch below floor 5, in 3 of 3 checks.", "**Found:** the position magnet at floor 5 was loose.", "**Done:** Mike tightened the magnet. Last name, type and torque not recorded.", "**Test:** several stops at floor 5 after the repair. Number of stops and measured level not recorded. The colleague says that it stops level now.", "**Open:** the exact level at floor 5 should be measured and added."] },
        quiz: [
          q("\"The brake shall be inspected before each shift.\" What does \"shall\" mean?", 0, ["It's a must", "No choice."], ["It's a good idea", "That would be \"should\"."], ["It's allowed", "That would be \"may\"."]),
          q("Which sentence belongs in a record?", 1, ["\"Customer was annoying.\"", "An opinion, and it doesn't help."], ["\"Oil level 2 in below the mark at 9:10.\"", "Measured, with a time."], ["\"Pump probably won't last much longer.\"", "A guess without a reason."]),
          q("You're at step 4 of a procedure and notice that step 2 was skipped. What now?", 2, ["Go on, it went well so far", "Step 2 may have protected you."], ["Do step 2 quickly now", "The order may matter."], ["Stop, make it safe, and clarify with the mechanic", "Then begin again in the right order."]),
          q("DANGER, WARNING, CAUTION, NOTICE: which one is about damage to things only?", 2, ["CAUTION", "It's about smaller injuries."], ["WARNING", "It's about death or serious injury."], ["NOTICE", "No people in danger, but the machine."])
        ],
        project: { title: "The perfect instruction", brief: ["Write a procedure that a stranger can follow without asking."], steps: ["Choose a simple job, such as changing a bicycle tube or setting up a tent.", "Write: purpose, tools, dangers, steps, final check.", "One action per step. Begin each with a verb.", "Use shall, should and may on purpose.", "Give it to somebody and watch silently. Note where they hesitate.", "Correct it, and note as revision B what you changed."] },
        summary: ["Right model and version first, then safety, then search.", "shall = must, should = recommended, may = allowed.", "Read it all before you start. If it doesn't fit, stop and ask.", "Records contain facts: when, where, noticed, found, done, tested."],
        resources: [["OSHA: hazard communication", "https://www.osha.gov/hazcom", "how dangers are labeled at work"]]
      }
    ]
  });
})();
