// catalog.js = the list of subjects and courses, and ways to look things up in it.
// The courses themselves are in js/courses/. Each of those files calls MB.addCourse once.
window.MB = window.MB || {};

(() => {
  // ---------- SUBJECTS ----------
  // icon = a name from js/core/icons.js
  MB.categories = [
    { id: "high-school", title: "High School", icon: "graduation-cap", text: "Math, science, English and social studies for grades 9 to 12, one class at a time." },
    { id: "programming", title: "Programming", icon: "braces", text: "Write programs that solve real problems, starting with Python." },
    { id: "artificial-intelligence", title: "Artificial Intelligence", icon: "bot", text: "Get useful answers from AI tools, and know when to check them." },
    { id: "web-development", title: "Web Development", icon: "globe", text: "Build web pages with HTML, CSS and JavaScript." },
    { id: "electronics", title: "Electronics and Hardware", icon: "cpu", text: "Design circuits, program microcontrollers and build devices that work." },
    { id: "skilled-trades", title: "Skilled Trades", icon: "hammer", text: "Prepare for an apprenticeship: math, mechanics, electricity and the systems of the trade." },
    { id: "animation", title: "Animation", icon: "clapperboard", text: "Make movement feel natural and tell a short story with it." },
    { id: "graphic-design", title: "Graphic Design", icon: "pen-tool", text: "Lay out posters, slides and thumbnails that people can read fast." },
    { id: "public-communication", title: "Public Communication", icon: "mic", text: "Plan a talk, open it well and speak with a steady voice." },
    { id: "business", title: "Business", icon: "briefcase", text: "Find a problem worth solving and check that the numbers work." },
    { id: "personal-finance", title: "Personal Finance", icon: "wallet", text: "Earn, save, borrow, protect and invest money, and plan it like a professional." },
    { id: "content-production", title: "Editing and Content", icon: "scissors", text: "Turn raw video, pictures, sound and text into finished pieces." }
  ];

  MB.courses = [];
  MB.courseFiles = new Set(); // every course file that loaded. The check page uses it to find the ones that didn't.
  const noteFile = () => MB.courseFiles.add(document.currentScript?.getAttribute("src"));
  MB.addCourse = (course) => {
    noteFile();
    MB.courses.push(course);
  };
  // A big course has one file for each level (see js/courses/electronics/). Each file adds its level to the course.
  //   MB.addLevel("electronics", { title, text, skills, project: "the lesson with the level project", lessons })
  MB.addLevel = (courseId, level) => {
    noteFile();
    MB.findCourse(courseId).modules.push(level);
  };

  // ---------- LOOKING THINGS UP ----------
  MB.findCategory = (id) => MB.categories.find((category) => category.id === id);
  MB.findCourse = (id) => MB.courses.find((course) => course.id === id);
  MB.coursesIn = (categoryId) => MB.courses.filter((course) => course.category === categoryId);

  // All lessons of a course in one list, without the modules around them
  MB.lessonsOf = (course) => course.modules.flatMap((module) => module.lessons);
  MB.courseMinutes = (course) => MB.lessonsOf(course).reduce((sum, lesson) => sum + lesson.minutes, 0);

  // Finds a lesson together with its course, its number and its neighbors
  MB.findLesson = (courseId, lessonId) => {
    const course = MB.findCourse(courseId);
    if (!course) return null;
    const all = MB.lessonsOf(course);
    const index = all.findIndex((lesson) => lesson.id === lessonId);
    if (index < 0) return null;
    return {
      course,
      lesson: all[index],
      module: course.modules.find((module) => module.lessons.includes(all[index])),
      number: index + 1,
      total: all.length,
      next: all[index + 1] || null
    };
  };

  // ---------- WRITING CODE INSIDE A COURSE FILE ----------
  // Lets course files hold neatly indented code:   code`
  //                                                  print("hi")
  //                                                `
  // It removes the extra spaces on the left and keeps \n exactly as typed.
  // Inside it, write \` for a backtick and \${ for a dollar sign with a bracket.
  MB.code = (parts) => {
    const lines = parts.raw.join("").replace(/\\([`$])/g, "$1").replace(/^\n/, "").trimEnd().split("\n");
    const indents = lines.filter((line) => line.trim()).map((line) => line.match(/^ */)[0].length);
    const extra = indents.length ? Math.min(...indents) : 0;
    return lines.map((line) => line.slice(extra)).join("\n") + "\n";
  };

  // Pictures inside a lesson are written as text too. js/core/markdown.js draws them.
  //   circuit` battery 0,4 0,0 B1 9V ... `      see js/services/circuit-solver.js
  //   breadboard` resistor h3 h7 330 ... `      see js/components/breadboard.js
  const picture = (name) => (parts) => `\`\`\`${name}\n${MB.code(parts)}\`\`\``;
  MB.lessonCircuit = picture("circuit");
  MB.lessonBreadboard = picture("breadboard");
  MB.lessonTrade = picture("trade");   // gears, levers, triangles, see js/components/trade-drawing.js
  MB.lessonLadder = picture("ladder"); // PLC programs, see js/components/ladder-logic.js

  // A chart from formulas:  chart({ x: { label: "Time", unit: "s", max: 5 }, y: { label: "Voltage", unit: "V", max: 10 }, lines: [{ name: "Capacitor", of: (t) => 9 * (1 - Math.exp(-t)) }] })
  // The points are calculated here, so the text only holds numbers.
  MB.lessonChart = ({ lines, ...rest }) => {
    const { min = 0, max } = rest.x;
    const pointsOf = ({ of, points }) => (points || Array.from({ length: 121 }, (_, i) => { const x = min + (max - min) * i / 120; return [x, of(x)]; }))
      .map((point) => point.map((value) => Number(value.toPrecision(5))));
    return `\`\`\`chart\n${JSON.stringify({ ...rest, lines: lines.map(({ of, ...line }) => ({ ...line, points: pointsOf({ of, ...line }) })) })}\n\`\`\``;
  };

  // Puts the frame that every web page needs around the part that matters:
  //   webPage("My page", code`<h1>Hello</h1>`, "phone", "style", "script")
  // phone = fit small screens     style = load style.css     script = load script.js
  const headLines = {
    phone: '<meta name="viewport" content="width=device-width, initial-scale=1">',
    style: '<link rel="stylesheet" href="style.css">',
    script: '<script src="script.js" defer></script>'
  };
  MB.webPage = (title, body, ...extras) => [
    "<!DOCTYPE html>",
    '<html lang="en">',
    "<head>",
    '  <meta charset="utf-8">',
    `  <title>${title}</title>`,
    ...extras.map((name) => `  ${headLines[name]}`),
    "</head>",
    "<body>",
    ...body.trimEnd().split("\n").map((line) => (line ? `  ${line}` : "")),
    "</body>",
    "</html>",
    ""
  ].join("\n");
})();
