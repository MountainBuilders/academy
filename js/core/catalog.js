// catalog.js = the list of subjects and courses, and ways to look things up in it.
// The courses themselves are in js/courses/. Each of those files calls MB.addCourse once.
window.MB = window.MB || {};

(() => {
  // ---------- SUBJECTS ----------
  // icon = a name from js/core/icons.js
  MB.categories = [
    { id: "programming", title: "Programming", icon: "braces", text: "Write programs that solve real problems, starting with Python." },
    { id: "artificial-intelligence", title: "Artificial Intelligence", icon: "bot", text: "Get useful answers from AI tools, and know when to check them." },
    { id: "web-development", title: "Web Development", icon: "globe", text: "Build web pages with HTML, CSS and JavaScript." },
    { id: "animation", title: "Animation", icon: "clapperboard", text: "Make movement feel natural and tell a short story with it." },
    { id: "graphic-design", title: "Graphic Design", icon: "pen-tool", text: "Lay out posters, slides and thumbnails that people can read fast." },
    { id: "public-communication", title: "Public Communication", icon: "mic", text: "Plan a talk, open it well and speak with a steady voice." },
    { id: "business", title: "Business", icon: "briefcase", text: "Find a problem worth solving and check that the numbers work." },
    { id: "content-production", title: "Editing and Content", icon: "scissors", text: "Turn raw video, pictures, sound and text into finished pieces." }
  ];

  MB.courses = [];
  MB.addCourse = (course) => {
    course.file = document.currentScript?.getAttribute("src"); // the check page uses this to find files that didn't load
    MB.courses.push(course);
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
