// elevator-mechanics.js = the course "Elevator Mechanics". Every level has its own file in js/courses/elevator-mechanics/.
// gate: true means that a level opens only when the test of the level before it is passed (js/content/course-tests.js).
// The final project is in js/content/course-extras.js. The questions of the tests are in js/content/trade-questions/.
//
// IMPORTANT: this course prepares people for an apprenticeship. It never explains how to bypass a safety device,
// open a hoistway or work on live equipment. Keep it that way when you change something.
(() => {
  // Short ways to write the parts that every lesson has. They only save typing.
  MB.write = {
    // q("Question?", 1, ["answer", "why"], ["answer", "why"], ...)     1 = the second answer is right (counted from 0)
    q: (ask, place, ...options) => {
      const picture = typeof options.at(-1) === "string" ? options.pop() : undefined; // a drawing can stand at the end
      return { ask, picture, options: options.map(([text, why], i) => ({ text, why, ...(i === place ? { right: true } : {}) })) };
    },
    // n("What to calculate", "unit", 12, "help if it's wrong", 0.1)     the last number says how far off is still right
    n: (label, unit, answer, help, margin) => ({ label, unit, answer, help, ...(margin ? { margin } : {}) }),
    // p("Task", "Answer")
    p: (task, answer) => ({ task, answer }),
    // Free websites that several lessons recommend: [name, address, what's there]
    sites: {
      khan: (path, name) => [`Khan Academy: ${name}`, `https://www.khanacademy.org/${path}`, "free videos and exercises"],
      circuits: (path, name) => [`All About Circuits: ${name}`, `https://www.allaboutcircuits.com/textbook/${path}`, "a free textbook"],
      engineering: ["The Engineering Mindset", "https://theengineeringmindset.com/", "clear pictures and videos of motors, circuits and machines"],
      physics: ["OpenStax College Physics 2e", "https://openstax.org/details/books/college-physics-2e", "a complete free textbook"],
      phet: ["PhET simulations", "https://phet.colorado.edu/", "free experiments from the University of Colorado Boulder"],
      osha: ["OSHA for workers", "https://www.osha.gov/workers", "your rights, in simple words"],
      neiep: ["NEIEP: apprenticeship", "https://www.neiep.org/apprenticeship/", "official information about the training"]
    }
  };

  MB.addCourse({
    id: "elevator-mechanics",
    category: "skilled-trades",
    title: "Elevator Mechanics: Electrical, Mechanical & Industrial Systems",
    summary: "From fractions to PLCs and safety chains. Nine levels prepare you for the aptitude test, the interview and the first months of an elevator apprenticeship in the United States. It prepares you to apply. It does not make you a certified elevator mechanic.",
    level: "From zero to apprentice-ready",
    levels: true,
    gate: true,
    objectives: [
      "Solve the math of the trade on paper, without a calculator",
      "Explain and calculate levers, pulleys, gears, hydraulics and motors",
      "Calculate circuits and read electrical drawings",
      "Understand sensors, control boards, ladder logic and PLCs",
      "Explain how traction and hydraulic elevators work, and what keeps people safe",
      "Read blueprints and manuals, and find faults step by step",
      "Pass timed aptitude tests, and apply for an apprenticeship with confidence"
    ],
    // Shown on the course page and on the last step of every lesson. js/pages/lesson.js and js/pages/courses.js draw it.
    safety: [
      "**You learn with your head here, not on a machine.** All tasks work on this page, on paper or with pictures. No task needs you to go to an elevator.",
      "In real life, use elevators only as a normal passenger. Never open a panel, a hoistway door or a machine room, never pry or hold a door, and never climb out of a car. People die doing this.",
      "If you're stuck in an elevator: press the alarm button, stay in the car, stay calm and wait for trained people.",
      "This course is not a license and not a training for work on real equipment. That happens in an apprenticeship, next to a qualified mechanic."
    ],
    modules: [] // filled by the files level-1.js to level-9.js
  });
})();
