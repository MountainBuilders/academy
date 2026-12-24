// progress.js (page) = My Progress. It only shows numbers.
// The rules for what counts are in js/services/progress.js.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;
  const activityIcons = { lesson: "check", course: "mountain-snow", start: "book-open", project: "hammer", built: "flag", certificate: "award", badge: "award", review: "rotate-ccw" };

  MB.pages.progress = () => {
    const now = MB.progress.totals();
    const { activity } = MB.store.data;
    const next = MB.progress.resume();
    const percent = now.lessons ? Math.round((100 * now.lessonsDone) / now.lessons) : 0;

    const tile = (label, value, detail) => el("div", { class: "stat" }, el("dt", null, label), el("dd", null, value), el("dd", { class: "stat-detail" }, detail));
    const started = now.courses.filter((one) => one.started);
    const milestones = MB.progress.milestones();
    const streak = MB.habits.streak();
    // Badges you have, then the next one of every course you started
    const badges = MB.progress.badges();
    const earned = badges.filter((part) => part.finished);
    const coming = started.flatMap(({ course }) => badges.filter((part) => part.course === course && !part.finished).slice(0, 1));

    return {
      title: "My Progress",
      content: [
        MB.pageHeader({
          title: "My Progress",
          text: "A lesson counts once you've solved its exercise and answered its questions. A project counts once every step is done.",
          actions: MB.button({ label: "My notes", icon: "pencil", kind: "plain", href: "#/notes" }),
          extra: el("div", { class: "overall" },
            MB.progressBar({ done: now.lessonsDone, total: now.lessons, label: "All lessons" }),
            el("p", null, `${percent}% of all lessons finished`))
        }),
        el("dl", { class: "panel stats" },
          tile("Courses started", now.coursesStarted, `of ${now.courses.length}`),
          tile("Lessons finished", now.lessonsDone, `of ${now.lessons}`),
          tile("Projects completed", now.projectsDone, now.projects ? `of ${now.projects} started` : "None started yet"),
          tile("Courses finished", now.coursesDone, `of ${now.courses.length}`)),
        MB.backupReminder(),
        el("div", { class: "columns" },
          el("div", { class: "stack-wide" },
            el("section", { class: "panel" }, el("h2", null, "Badges"),
              earned.length || coming.length ? [MB.badgeList([...earned, ...coming]), !earned.length && el("p", { class: "hint" }, "You get a badge for every part of a course you finish.")]
                : el("p", { class: "hint" }, `You get a badge for every part of a course you finish. There are ${badges.length} of them.`)),
            el("section", { class: "panel" }, el("h2", null, "Your courses"),
              started.length ? el("ul", { class: "course-bars" }, started.map(({ course, done, total, finished }) => el("li", null,
                el("div", null, el("a", { href: `#/course/${course.id}` }, course.title), el("span", null, finished ? "Finished" : `${done} of ${MB.plural(total, "lesson")}`)),
                MB.progressBar({ done, total, label: `Progress in ${course.title}` }))))
                : el("p", null, "You haven't started a course yet."),
              el("div", { class: "row" }, next
                ? MB.button({ label: `Continue: ${next.lesson.title}`, after: "arrow-right", href: `#/lesson/${next.course.id}/${next.lesson.id}/${next.step}` })
                : MB.button({ label: "Choose a course", after: "arrow-right", href: "#/courses" }))),
            el("section", { class: "panel" }, el("h2", null, "Recent activity"),
              activity.length ? el("ul", { class: "activity" }, activity.slice(0, 12).map((entry) => el("li", null,
                icon(activityIcons[entry.kind] || "circle-dot", 18),
                entry.link.startsWith("#/") ? el("a", { href: entry.link }, entry.text) : el("span", null, entry.text),
                el("time", { datetime: new Date(entry.at).toISOString() }, MB.timeAgo(entry.at)))))
                : el("p", { class: "hint" }, "Finished lessons and projects will be listed here."))),
          el("div", { class: "stack-wide" },
          el("section", { class: "panel stack" }, el("h2", null, streak.weeks ? `${MB.plural(streak.weeks, "week")} of building` : "Your weeks"),
            MB.streakMarks(streak), el("p", null, MB.streakWords(streak)),
            el("p", { class: "hint" }, "You can miss a week. Only two missed weeks in a row start the count again.")),
          el("section", { class: "panel panel-grey" }, el("h2", null, "Milestones"),
            el("ol", { class: "milestones" }, milestones.map(({ title, how, count, goal, reached }) => el("li", { class: reached ? "is-reached" : null },
              MB.tick(reached, reached ? "Reached" : "Not reached yet"),
              el("div", null, el("strong", null, title), el("p", null, how),
                goal > 1 && el("div", { class: "milestone-count" }, MB.progressBar({ done: count, total: goal, label: title }), el("span", null, `${count} of ${goal}`)))))))))
      ]
    };
  };
})();
