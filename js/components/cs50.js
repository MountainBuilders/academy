// cs50.js = shows the videos from CS50: a row with a play button, lists of courses, and who made them.
// The videos and the rules for using them are in js/content/cs50-videos.js. The pages are in js/pages/cs50.js.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;
  const { courses, lessons, more } = MB.cs50;

  // clock("1:24:59") = 5099 seconds.   long(5099) = "1 h 25 min"
  const clock = (text) => text.split(":").reduce((sum, part) => sum * 60 + Number(part), 0);
  const long = (seconds) => MB.duration(Math.max(1, Math.round(seconds / 60)));
  const out = (href, words) => el("a", { href, target: "_blank", rel: "noopener" }, words); // a link to another site

  // ---------- ONE LIST OF ALL VIDEOS ----------
  // The file with the videos is short to write. Here, every video gets its course, its week and its kind.
  MB.cs50.videos = courses.flatMap((course) => [
    course.intro && { course, week: "", kind: "Introduction", title: "What this course is about", code: course.intro[0], seconds: clock(course.intro[1]) },
    ...course.weeks.flatMap(([week, title, code, length, shorts = []]) => [
      { course, week, kind: "Lecture", title, code, seconds: clock(length) },
      ...shorts.map(([name, id, time]) => ({ course, week, kind: "Short video", title: name, code: id, seconds: clock(time) }))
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
  // A row with a play button. A click opens the player below it, a second click closes it.
  // YouTube is only contacted after the click. from and to = only this part of a long lecture.
  MB.cs50Row = ({ code, title, about, from, to, wanted }) => {
    const video = find(code);
    const start = from ? clock(from) : 0, end = to ? clock(to) : 0;
    const name = title || video.title;
    const watch = `https://www.youtube.com/watch?v=${code}${start ? `&t=${start}s` : ""}`;
    const sign = el("span", { class: "video-sign" }, icon("play", 16));
    const inside = [sign, el("span", { class: "lesson-words" }, el("strong", null, name), el("span", null, about)),
      el("span", { class: "video-time" }, long((end || video.seconds) - start))];
    // wanted = somebody searched for this video, so the page moves here (js/core/router.js looks for these two words)
    const line = (...parts) => el("li", { class: wanted && "video-wanted", "data-start": wanted, "data-focus": wanted }, parts);

    // YouTube refuses to play inside a page that was opened with a double-click, so it opens in its own tab there
    if (location.protocol === "file:") return line(el("a", { class: "video-row", href: watch, target: "_blank", rel: "noopener" }, inside));

    const place = el("div");
    const button = el("button", { type: "button", class: "video-row" }, inside);
    const show = (isOpen) => {
      button.setAttribute("aria-expanded", String(isOpen));
      MB.fill(sign, icon(isOpen ? "x" : "play", 16));
      MB.fill(place, isOpen && el("div", { class: "video-box" }, MB.youtubePlayer({ code, title: `${name} (CS50)`, start, end }), out(watch, "Open on YouTube")));
    };
    button.addEventListener("click", () => {
      if (place.hasChildNodes()) return MB.onlyVideo(null);
      MB.onlyVideo(() => show(false)); // closes the video that was open before
      show(true);
      return place.scrollIntoView({ block: "nearest" });
    });
    show(false);
    return line(button, place);
  };

  // ---------- WHO MADE THEM ----------
  // The license asks for this, so it has to stay wherever videos are shown
  MB.cs50Credit = (list) => {
    const makers = [...new Set(list.flatMap((course) => course.teachers))];
    return el("p", { class: "hint" }, "From ", list.map((course, i) => [i > 0 && (i === list.length - 1 ? " and " : ", "), out(course.link, course.name)]),
      ` by ${makers.join(", ")} and the CS50 team at Harvard University. License: `, out("https://creativecommons.org/licenses/by-nc-sa/4.0/", "CC BY-NC-SA 4.0"),
      ". The videos play from YouTube. Mountain Builders isn't connected with Harvard or CS50.");
  };

  // ---------- IN A LESSON ----------
  // Below step 1, if js/content/cs50-videos.js has videos for this lesson
  MB.cs50Lesson = (courseId, lessonId) => {
    const list = lessons[`${courseId}/${lessonId}`];
    if (!list) return null;
    const about = ({ code, from }) => {
      const { kind, title, course } = find(code);
      return from ? `Part of the lecture "${title}" from ${course.name}` : `${kind} from ${course.name}`;
    };
    return el("section", { class: "panel stack", "aria-labelledby": "cs50-title" },
      el("h2", { id: "cs50-title" }, "Another way to see it"),
      el("p", null, "You don't need this for the lesson. Watch it if you'd like to hear the idea from a teacher at Harvard."),
      el("ul", { class: "video-list" }, list.map((one) => MB.cs50Row({ ...one, about: about(one) }))),
      MB.cs50Credit([...new Set(list.map(({ code }) => find(code).course))]),
      el("p", null, el("a", { href: "#/cs50" }, "See all CS50 videos")));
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
