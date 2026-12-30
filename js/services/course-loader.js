// course-loader.js = brings in the lessons of a course when somebody needs them, and not before.
//
// All lessons together are about 2.5 MB. Loading them at the start made the first visit slow on phones.
// So the site starts with js/courses/outline.js: only the titles, goals and minutes of every lesson.
// The full lessons come when a page needs them. js/core/router.js asks here before it draws a page.
//   js/courses/files.js    which files belong to which course (written by hand)
//   js/courses/outline.js  the short version of all courses (made by the button on index.html#/check)
window.MB = window.MB || {};

(() => {
  const EVERYTHING = new Set(["search", "chat", "check"]); // these pages look through the text of all lessons
  const ownTests = new Set(Object.keys(MB.courseTests));   // tests from js/content/course-tests.js. The other ones come with the course.
  const loads = new Map();   // file or course -> the promise that it arrives
  const ready = new Set();   // the courses that are completely here
  let outlineText = "";

  // ---------- THE OUTLINE ----------
  // What the short version keeps. Do you need another part of a lesson in a list? Add it here and make the outline again.
  const lessonParts = ["id", "title", "goal", "minutes"];
  const outlineOf = (courses) => ({
    courses: courses.map((course) => ({ ...course, modules: course.modules.map((module) => ({
      ...module, lessons: module.lessons.map((lesson) => Object.fromEntries(lessonParts.map((part) => [part, lesson[part]])))
    })) })),
    tests: Object.fromEntries(Object.entries(MB.courseTests).filter(([id]) => !ownTests.has(id)))
  });
  const outlineFile = () => `// outline.js = the short version of all courses. Don't change it by hand: open index.html#/check and press "Download outline.js".\n// What it's for is explained in js/services/course-loader.js.\nMB.useOutline(${JSON.stringify(outlineOf(inOrder()), null, 1)});\n`;
  const inOrder = () => [...Object.keys(MB.courseList).map(MB.findCourse).filter(Boolean), ...MB.courses.filter((course) => !MB.courseList[course.id])];

  MB.useOutline = (outline) => {
    outlineText = JSON.stringify(outline);
    outline.courses.filter((course) => MB.courseList[course.id]).forEach((course) => MB.courses.push(course));
    Object.entries(outline.tests).forEach(([id, tests]) => { MB.courseTests[id] = tests; });
  };

  // ---------- LOADING ----------
  const loadFile = (file) => {
    if (!loads.has(file)) loads.set(file, new Promise((arrived, failed) => {
      const script = MB.el("script", { src: `js/courses/${file}` });
      script.async = false; // several files at once, but they still run in the order of the list
      script.onload = arrived;
      script.onerror = () => { loads.delete(file); script.remove(); failed(new Error(`js/courses/${file} could not be loaded`)); }; // the next click tries again
      document.head.append(script);
    }));
    return loads.get(file);
  };

  const loadCourse = (id) => {
    if (!loads.has(id)) loads.set(id, Promise.allSettled(MB.courseList[id].map(loadFile)).then((all) => {
      const lost = all.find((one) => one.status === "rejected");
      if (lost) { loads.delete(id); throw lost.reason; }
      MB.finishCourse(id);
      ready.add(id);
    }));
    return loads.get(id);
  };

  // Which courses does this page need? The one in its address, and those the student has work in:
  // reviews, points and certificates look at their questions.
  const neededFor = ({ page, blanks }) => {
    const all = Object.keys(MB.courseList), { courses, projects, plan, tests } = MB.store.data;
    if (EVERYTHING.has(page)) return all;
    const mine = new Set([blanks.courseId, plan?.courseId, ...Object.keys(courses), ...projects.map((one) => one.lesson?.courseId), ...tests.map((one) => one.courseId)]);
    return all.filter((id) => mine.has(id) || !MB.findCourse(id)); // a new course that isn't in the outline yet has to come at once
  };

  MB.courseLoader = {
    // null = everything is here, draw the page now. Otherwise a promise.
    prepare(address) {
      const missing = neededFor(address).filter((id) => !ready.has(id));
      return missing.length ? Promise.all(missing.map(loadCourse)) : null;
    },
    needsEverything(page) { EVERYTHING.add(page); },
    hasEverything: () => Object.keys(MB.courseList).every((id) => ready.has(id)),
    files: () => [...new Set(Object.values(MB.courseList).flat())].map((file) => `js/courses/${file}`),
    outlineFile,
    outlineIsOld: () => JSON.stringify(outlineOf(inOrder())) !== outlineText
  };
})();
