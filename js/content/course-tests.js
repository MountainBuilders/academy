// course-tests.js = the tests that belong to a course: which questions, how many minutes, and when it's passed.
// The questions are in js/content/trade-questions/. How a test is put together: js/services/practice-tests.js
//
// A section is { subject, count, levels }. levels = [1, 2] means beginner and intermediate questions.
// gate: true on a course (see js/courses/elevator-mechanics.js) means: every level opens when the test of the level before it is passed.
window.MB = window.MB || {};

(() => {
  // Every subject: its name, and the lessons that help when it's weak
  MB.testSubjects = {
    arithmetic: ["Arithmetic", ["numbers", "fractions-decimals", "percent-ratio"]], algebra: ["Algebra", ["equations", "formulas", "powers", "systems-functions"]],
    geometry: ["Geometry", ["geometry"]], trigonometry: ["Trigonometry", ["trigonometry"]], applied: ["Applied math", ["applied-math"]],
    physics: ["Physics", ["physics"]], mechanics: ["Machines: levers, pulleys, gears", ["levers-pulleys", "gears-torque"]], motors: ["Motors", ["motors"]],
    reasoning: ["Mechanical reasoning", ["mechanical-reasoning"]], tools: ["Tools", ["tools-measuring"]],
    electricity: ["Electricity", ["electricity", "ohms-law", "series-parallel", "combination-circuits"]], circuits: ["Electrical parts and drawings", ["electrical-components", "electrical-drawings"]],
    electronics: ["Electronics", ["electronics-basics", "sensors", "control-electronics", "electronic-troubleshooting"]], automation: ["Automation and PLC", ["automation", "plc", "control-logic", "programming"]],
    elevators: ["Elevator systems", ["elevator-types", "hoistway-car", "doors-signals", "elevator-control"]], safety: ["Safety and codes", ["elevator-safety", "codes-safety"]],
    drawings: ["Technical drawings and documents", ["blueprints", "documentation"]], reading: ["Reading comprehension", ["aptitude-reading-space", "documentation"]],
    diagnosis: ["Diagnosis", ["diagnostic-thinking", "fault-recognition", "technical-problem-solving"]], patterns: ["Patterns", ["aptitude-reading-space"]], spatial: ["Spatial reasoning", ["aptitude-reading-space"]],
    career: ["The apprenticeship", ["application"]]
  };

  const all = [1, 2, 3], part = (subject, count, levels = all) => ({ subject, count, levels });
  const level = (number, title, minutes, sections) => ({ id: `level-${number}`, level: number, title: `Level ${number} test: ${title}`, minutes, pass: 80, sections, text: "Pass it to open the next level. The questions are new every time, so you can repeat it as often as you like." });
  const mathMix = (levels, counts) => ["arithmetic", "algebra", "geometry", "applied"].map((subject, i) => part(subject, counts[i], levels));

  MB.courseTests = {
    "elevator-mechanics": [
      level(1, "Mathematics", 40, [part("arithmetic", 6), part("algebra", 5), part("geometry", 3), part("trigonometry", 3), part("applied", 3)]),
      level(2, "Physics and mechanics", 35, [part("physics", 5), part("mechanics", 6), part("motors", 2), part("reasoning", 5), part("tools", 2)]),
      level(3, "Electricity", 35, [part("electricity", 11), part("circuits", 9)]),
      level(4, "Electronics", 30, [part("electronics", 20)]),
      level(5, "Automation and control", 30, [part("automation", 20)]),
      level(6, "Elevator systems", 30, [part("elevators", 12), part("safety", 8)]),
      level(7, "Drawings and documents", 35, [part("drawings", 15), part("reading", 5)]),
      level(8, "Troubleshooting", 35, [part("diagnosis", 10), part("electronics", 3), part("electricity", 4), part("reasoning", 3)]),
      { id: "readiness", level: 9, group: "exam", title: "Apprenticeship Readiness Assessment", minutes: 120, pass: 80, least: 60, text: "The final test of the course. 80 questions from everything you learned. You need 80% in total and at least 60% in every area. No calculator, only paper and a pencil.",
        sections: [part("arithmetic", 5), part("algebra", 5), part("geometry", 3), part("applied", 2), part("reasoning", 6), part("mechanics", 6), part("electricity", 8), part("circuits", 4), part("electronics", 8), part("physics", 7), part("reading", 10), part("elevators", 8), part("safety", 8)] },

      { id: "math-1", group: "aptitude", title: "Math, beginner", minutes: 25, pass: 70, text: "20 questions. Arithmetic, first equations, areas.", sections: mathMix([1], [9, 5, 3, 3]) },
      { id: "math-2", group: "aptitude", title: "Math, intermediate", minutes: 25, pass: 70, text: "20 questions. Fractions, percent, two-step equations.", sections: mathMix([2], [9, 6, 3, 2]) },
      { id: "math-3", group: "aptitude", title: "Math, advanced", minutes: 25, pass: 70, text: "20 questions with several steps, and less time to think.", sections: mathMix([3], [7, 7, 3, 3]) },
      { id: "mechanical-1", group: "aptitude", title: "Mechanical, beginner", minutes: 15, pass: 70, text: "15 questions with levers, gears, pulleys and tools.", sections: [part("mechanics", 5, [1]), part("reasoning", 6, [1]), part("tools", 4, [1])] },
      { id: "mechanical-2", group: "aptitude", title: "Mechanical, intermediate", minutes: 15, pass: 70, text: "15 questions. Belts, tackles, hydraulics.", sections: [part("mechanics", 6, [2]), part("reasoning", 6, [2]), part("tools", 3, [2])] },
      { id: "mechanical-3", group: "aptitude", title: "Mechanical, advanced", minutes: 15, pass: 70, text: "15 questions. Gear trains, efficiency, forces.", sections: [part("mechanics", 8, [3]), part("reasoning", 5, [2, 3]), part("physics", 2, [3])] },
      { id: "reading-1", group: "aptitude", title: "Reading, beginner and intermediate", minutes: 15, pass: 70, text: "3 texts with 5 questions each.", sections: [part("reading", 15, [1, 2])] },
      { id: "reading-3", group: "aptitude", title: "Reading, advanced", minutes: 14, pass: 70, text: "3 harder texts with 5 questions each.", sections: [part("reading", 15, [3])] },
      { id: "space", group: "aptitude", title: "Patterns and space", minutes: 12, pass: 70, text: "15 questions. Rows of numbers, turned shapes, stacks of blocks.", sections: [part("patterns", 6), part("spatial", 9)] },
      { id: "eiat-practice", group: "aptitude", title: "Full practice test, like the EIAT", minutes: 90, pass: 70, text: "100 questions: 35 reading, 35 mechanical and 30 math, the same split as in NEIEP's official study guide. The 90 minutes are our own choice, because the guide doesn't name a time. The invitation to your real test tells you the rules that count.",
        sections: [part("reading", 35), part("mechanics", 14), part("reasoning", 14), part("tools", 7), part("arithmetic", 17), part("algebra", 13, [1, 2])] }
    ]
  };

  // The lesson pages offer ten more questions about their own topic ("More exercises").
  // They come from the questions that name this lesson. A lesson with too few of them borrows from the subjects named here.
  MB.drillSubjects = {
    numbers: ["arithmetic"], motors: ["motors", "mechanics"], electricity: ["electricity"], "combination-circuits": ["electricity"], "electronic-troubleshooting": ["electronics"], "electrical-drawings": ["circuits"],
    programming: ["automation"], automation: ["automation"], "elevator-types": ["elevators"], "elevator-control": ["elevators"], "elevator-safety": ["safety"], documentation: ["drawings", "reading"], "fault-recognition": ["diagnosis"],
    "technical-problem-solving": ["diagnosis", "applied"], "diagnostic-thinking": ["diagnosis"], "aptitude-math-mechanical": ["arithmetic", "algebra", "mechanics", "reasoning"], "aptitude-reading-space": ["patterns", "spatial", "reading"], application: ["career"], readiness: ["safety", "elevators", "electricity", "mechanics"]
  };
})();
