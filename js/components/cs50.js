// cs50.js = shows the videos from CS50: rows with a play button, lists of courses, and who made them.
// The videos and the rules for using them are in js/content/cs50-videos.js. The pages are in js/pages/cs50.js.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;
  const { courses, lessons, more } = MB.cs50;

  const out = (href, words) => el("a", { href, target: "_blank", rel: "noopener" }, words); // a link to another site

  // ---------- ONE LIST OF ALL VIDEOS ----------
  // The file with the videos is short to write. Here, every video gets its course, its week and its kind.
  MB.cs50.videos = courses.flatMap((course) => [
    course.intro && { course, week: "", kind: "Introduction", title: "What this course is about", code: course.intro[0], seconds: MB.clock(course.intro[1]) },
    ...course.weeks.flatMap(([week, title, code, length, shorts = []]) => [
      { course, week, kind: "Lecture", title, code, seconds: MB.clock(length) },
      ...shorts.map(([name, id, time]) => ({ course, week, kind: "Short video", title: name, code: id, seconds: MB.clock(time) }))
    ])
  ]).filter(Boolean);
  const find = (code) => MB.cs50.videos.find((video) => video.code === code);

  // "9 lectures, 4 h"
  MB.cs50.size = (course) => {
    const mine = MB.cs50.videos.filter((video) => video.course === course);
    const hours = Math.round(mine.reduce((sum, video) => sum + video.seconds, 0) / 3600);
    return `${MB.plural(course.weeks.length, "lecture")}, ${MB.duration(hours * 60)}`;
  };

  // ---------- ONE VIDEO ----------
  // from and to = only this part of a long lecture. The row itself comes from js/components/lesson-extras.js.
  MB.cs50Row = ({ code, title, about, from, to, wanted }) => {
    const video = find(code);
    return MB.videoRow({ code, title: title || video.title, maker: "CS50", about, seconds: video.seconds, start: from && MB.clock(from), end: to && MB.clock(to), wanted });
  };

  // ---------- WHO MADE THEM ----------
  // The license asks for this, so it has to stay wherever videos are shown.
  // isAlone = false: the page already says that the videos play from YouTube and that we aren't connected with the makers
  MB.cs50Credit = (list, isAlone = true) => {
    const makers = [...new Set(list.flatMap((course) => course.teachers))];
    return el("p", { class: "hint" }, "From ", list.map((course, i) => [i > 0 && (i === list.length - 1 ? " and " : ", "), out(course.link, course.name)]),
      ` by ${makers.join(", ")} and the CS50 team at Harvard University. License: `, out("https://creativecommons.org/licenses/by-nc-sa/4.0/", "CC BY-NC-SA 4.0"),
      ".", isAlone && " The videos play from YouTube. Mountain Builders isn't connected with Harvard or CS50.");
  };

  // ---------- IN A LESSON ----------
  // For js/components/more-videos.js: the rows of one lesson, and the courses they come from. place = "python-foundations/loops"
  MB.cs50Lesson = (place) => {
    const list = lessons[place] || [];
    const about = ({ code, from }) => {
      const { kind, title, course } = find(code);
      return from ? `Part of the lecture "${title}" from ${course.name}` : `${kind} from ${course.name}`;
    };
    return { rows: list.map((one) => MB.cs50Row({ ...one, about: about(one) })), courses: [...new Set(list.map(({ code }) => find(code).course))] };
  };

  // ---------- NEXT TO OUR COURSES ----------
  // A panel with links to some CS50 courses, or null if there are none
  MB.cs50Panel = (list) => (list.length ? el("section", { class: "panel" },
    el("h2", null, "More to watch"),
    el("p", { class: "hint" }, "Free video lectures from CS50, the computer science course of Harvard University."),
    el("ul", { class: "next-list" }, list.map((course) => el("li", null, el("a", { class: "search-result", href: `#/cs50/${course.id}` },
      icon("play", 19), el("span", null, el("strong", null, course.title), el("span", null, `${course.text} ${MB.plural(course.weeks.length, "lecture")}.`))))))) : null);
  MB.cs50ForSubject = (categoryId) => MB.cs50Panel(courses.filter((course) => course.subject === categoryId));
  MB.cs50ForCourse = (courseId) => MB.cs50Panel((more[courseId] || []).map((id) => courses.find((course) => course.id === id)));
})();
