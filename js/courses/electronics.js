// electronics.js = the course "Electronics & Hardware Engineering".
// It's a big course, so every level has its own file in js/courses/electronics/.
// This file holds what belongs to the whole course. The final project (capstone) is in js/content/course-extras.js.
// The course happens ONLY ON THE SCREEN (Circuit Lab and Coding Workspace). No lesson and no project may ask anybody
// to build, buy, open, solder or measure something real. #/check complains about projects without a lab or code.
// What each part of a lesson means is explained in README.md.
(() => {
  MB.addCourse({
    id: "electronics",
    category: "electronics",
    title: "Electronics & Hardware Engineering",
    summary: "From your first LED to a device you designed yourself, completely on your screen. In seven levels you learn to calculate, simulate, program, measure and find faults.",
    level: "From zero to advanced",
    levels: true, // the modules are levels: each one has a level project and its own certificate
    objectives: [
      "Read circuit diagrams and datasheets, and work out what a circuit needs",
      "Design circuits with sensors, transistors, chips and power supplies",
      "Program microcontrollers in C++ (Arduino) and Python (Raspberry Pi Pico)",
      "Build a circuit in the simulator, test it step by step and find the fault when it doesn't work",
      "Turn your own idea into a safe, tested and documented design"
    ],
    modules: [] // filled by the files level-1.js to level-7.js
  });
})();
