// cs50.js = the page with all CS50 courses, and one page for each of them.
// The videos are in js/content/cs50-videos.js. The rows with the play button come from js/components/cs50.js.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;
  const { courses, videos } = MB.cs50;
  const facts = (list) => el("ul", { class: "facts" }, list.map(([picture, words]) => el("li", null, icon(picture, 17), words)));
  const count = (kind, list = videos) => list.filter((video) => video.kind === kind).length;

  // ---------- ALL CS50 COURSES ----------
  MB.pages.cs50 = () => ({
    title: "CS50 videos",
    content: [
      MB.pageHeader({
        title: "CS50 videos", text: "CS50 is the computer science course of Harvard University. Its lectures are free, and you can watch them here.",
        crumbs: [["Courses", "#/courses"], ["CS50 videos"]],
        extra: facts([["book-open", MB.plural(courses.length, "course")], ["clapperboard", MB.plural(count("Lecture"), "lecture")], ["play", MB.plural(count("Short video"), "short video")]])
      }),
      el("ul", { class: "panel subject-list" }, courses.map((course) => el("li", null, el("a", { href: `#/cs50/${course.id}` },
        el("span", { class: "subject-icon" }, icon(MB.findCategory(course.subject).icon, 26)),
        el("span", { class: "subject-words" }, el("strong", null, course.title), el("span", null, course.text)),
        el("span", { class: "subject-count" }, MB.cs50.size(course)),
        icon("chevron-right", 20))))),
      el("div", { class: "columns columns-even" },
        el("section", { class: "panel stack" }, el("h2", null, "How to use them"),
          el("ul", { class: "why-list" },
            el("li", null, el("strong", null, "New to programming? "), "Start with Scratch or Python."),
            el("li", null, el("strong", null, "Take a part, not everything. "), "Most lectures take one to two hours. Stop after 20 minutes and try out what you saw."),
            el("li", null, el("strong", null, "Week 0 is the first week. "), "CS50 often counts from 0, like many programming languages do."),
            el("li", null, el("strong", null, "Watching is extra. "), "Your progress and your certificates here come from our own lessons."))),
        el("section", { class: "panel stack" }, el("h2", null, "Who made them"),
          el("p", null, "The videos belong to CS50 at Harvard University and its teachers. They share them for free, as long as nobody earns money with them."),
          MB.cs50Credit(courses)))
    ]
  });

  // ---------- ONE CS50 COURSE ----------
  // code = the video somebody searched for. Its week is unfolded, and the page moves there.
  MB.pages.cs50Course = ({ courseId, code }) => {
    const course = courses.find((one) => one.id === courseId);
    if (!course) return MB.pages.missing();
    const mine = videos.filter((video) => video.course === course);
    const row = (video, about) => MB.cs50Row({ code: video.code, about, wanted: video.code === code });
    const inWeek = (week) => mine.filter((video) => video.week === week);
    const intro = mine.find((video) => video.kind === "Introduction");
    const shorts = count("Short video", mine);

    // Courses with short videos have many rows, so their weeks can be folded up. The others are one simple list.
    const weekBlock = ([week, title], i) => {
      const list = inWeek(week), extra = list.length - 1;
      return el("details", { class: "level", open: list.some((video) => video.code === code) || (!code && i === 0) },
        el("summary", null, el("span", { class: "level-number" }, week.match(/\d+/)?.[0] || icon("plus", 18)),
          el("span", { class: "level-words" }, el("strong", null, title), el("span", null, `${week}: 1 lecture${extra ? ` and ${MB.plural(extra, "short video")}` : ""}`))),
        el("div", { class: "level-body" }, el("ul", { class: "video-list" }, list.map((video) => row(video, video.kind)))));
    };

    const ours = MB.coursesIn(course.subject);
    return {
      title: `CS50's ${course.title}`,
      content: [
        MB.pageHeader({
          title: `CS50's ${course.title}`, text: course.text, // with "CS50's", so nobody thinks that we made it
          crumbs: [["Courses", "#/courses"], ["CS50 videos", "#/cs50"], [course.name]],
          extra: facts([["clapperboard", MB.cs50.size(course)], shorts && ["play", MB.plural(shorts, "short video")], ["users", course.teachers.join(", ")]].filter(Boolean))
        }),
        el("div", { class: "columns" },
          el("section", { class: "panel" }, el("h2", null, "Videos"),
            intro && el("ul", { class: "video-list" }, row(intro, "Introduction")),
            shorts ? course.weeks.map(weekBlock) : el("ul", { class: "video-list" }, course.weeks.map(([week]) => row(inWeek(week)[0], week)))),
          el("div", { class: "stack-wide" },
            (course.first || course.note) && el("section", { class: "panel panel-grey stack" }, el("h2", null, "Before you start"),
              course.first && el("p", null, course.first), course.note && el("p", null, course.note)),
            ours.length > 0 && el("section", { class: "panel" }, el("h2", null, "Practice here"),
              el("p", { class: "hint" }, "You learn most when you do it yourself. Our own lessons have exercises and projects."),
              el("ul", { class: "next-list" }, ours.map((one) => el("li", null, el("a", { href: `#/course/${one.id}` }, el("strong", null, one.title), el("span", null, MB.plural(MB.lessonsOf(one).length, "lesson"))))))),
            el("section", { class: "panel stack" }, el("h2", null, "Notes and exercises"),
              el("p", null, "CS50 has notes, slides and exercises for every week on its own site."),
              el("div", { class: "row" }, MB.button({ label: `Open ${course.name}`, icon: "globe", kind: "plain", href: course.link, target: "_blank", rel: "noopener" }))),
            el("section", { class: "panel stack" }, el("h2", null, "Who made them"), MB.cs50Credit([course]))))
      ]
    };
  };
})();
