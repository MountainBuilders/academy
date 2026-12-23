// courses.js = three pages: all subjects, one subject, and one course.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;

  // Level, time and size of a course, with small icons
  const facts = (course) => {
    const lessons = MB.lessonsOf(course);
    return el("ul", { class: "facts" },
      el("li", null, icon("gauge", 17), course.level),
      el("li", null, icon("clock", 17), `About ${MB.duration(MB.courseMinutes(course))}`),
      el("li", null, icon("book-open", 17), MB.plural(lessons.length, "lesson")),
      el("li", null, icon("hammer", 17), MB.plural(lessons.length + (MB.grades.finalOf(course) ? 1 : 0), "project")));
  };

  // The right button for where the student is: Start, Continue or Review
  const courseButton = (course, stats) => {
    const lesson = stats.finished ? MB.lessonsOf(course)[0] : stats.next;
    return MB.button({
      label: stats.finished ? "Review course" : stats.started ? "Continue course" : "Start course",
      after: "arrow-right",
      href: `#/lesson/${course.id}/${lesson.id}`,
      onclick: () => MB.progress.start(course)
    });
  };

  const courseProgress = (course, stats) => stats.started && el("div", { class: "course-progress" },
    MB.progressBar({ done: stats.done, total: stats.total, label: `Progress in ${course.title}` }),
    el("p", null, stats.finished ? "Course finished" : `${stats.done} of ${MB.plural(stats.total, "lesson")} finished`));

  // ---------- ALL SUBJECTS ----------
  MB.pages.courses = () => ({
    title: "Courses",
    content: [
      MB.pageHeader({ title: "Courses", text: "Choose a subject. Every lesson ends with an exercise you solve yourself and a project you build." }),
      el("ul", { class: "panel subject-list" }, MB.categories.map((category) => {
        const courses = MB.coursesIn(category.id);
        const total = courses.reduce((sum, course) => sum + MB.lessonsOf(course).length, 0);
        const done = courses.reduce((sum, course) => sum + MB.progress.courseStats(course).done, 0);
        return el("li", null, el("a", { href: `#/courses/${category.id}` },
          el("span", { class: "subject-icon" }, icon(category.icon, 26)),
          el("span", { class: "subject-words" }, el("strong", null, category.title), el("span", null, category.text)),
          el("span", { class: "subject-count" }, done ? `${done} of ${total} lessons finished` : `${MB.plural(courses.length, "course")}, ${MB.plural(total, "lesson")}`),
          icon("chevron-right", 20)));
      }))
    ]
  });

  // ---------- ONE SUBJECT ----------
  MB.pages.category = ({ categoryId }) => {
    const category = MB.findCategory(categoryId);
    if (!category) return MB.pages.missing();
    const courses = MB.coursesIn(categoryId);
    return {
      title: category.title,
      content: [
        MB.pageHeader({ title: category.title, text: category.text, crumbs: [["Courses", "#/courses"], [category.title]] }),
        courses.length ? courses.map((course) => {
          const stats = MB.progress.courseStats(course);
          // The card looks like a stack of sheets: one sheet for each module in the course, up to four
          return el("article", { class: "panel course-card", style: `--sheets:${Math.min(4, course.modules.length)}` },
            el("div", { class: "course-card-main" },
              el("h2", null, el("a", { href: `#/course/${course.id}` }, course.title)),
              el("p", null, course.summary),
              facts(course),
              courseProgress(course, stats),
              el("div", { class: "row" }, courseButton(course, stats), MB.button({ label: "See the whole course", kind: "plain", href: `#/course/${course.id}` }))),
            el("div", { class: "course-card-side" },
              el("h3", null, "Modules"),
              el("ol", null, course.modules.map((module) => el("li", null, el("strong", null, module.title), el("span", null, module.lessons.map((lesson) => lesson.title).join(", ")))))));
        }) : MB.emptyState({ icon: "book-open", title: "No courses here yet", text: "This subject is waiting for its first course.", action: MB.button({ label: "See the other subjects", href: "#/courses" }) })
      ]
    };
  };

  // ---------- PARTS OF THE COURSE PAGE ----------
  // The four stages every course goes through
  const stages = () => el("ol", { class: "panel stages" }, MB.stages.map(([title, text]) => el("li", null, el("strong", null, title), el("span", null, text))));

  // Points so far, what is missing, and the certificate
  const resultPanel = (course) => {
    const { parts, total, open, passed } = MB.grades.result(course);
    const certificate = passed && MB.certificates.issue(course); // made automatically, as soon as there is a name for it
    const claim = async () => { const made = await MB.certificates.claim(course); if (made?.id) MB.go(`#/certificate/${made.id}`); };
    return el("section", { class: "panel panel-grey" },
      el("div", { class: "panel-head" }, el("h2", null, "Your result"), el("strong", null, `${total} of 100 points`)),
      el("ul", { class: "course-bars" }, parts.map((part) => el("li", { title: part.how },
        el("div", null, el("strong", null, part.title), el("span", null, `${part.points} of ${part.weight}`)),
        MB.progressBar({ done: part.points, total: part.weight, label: part.title }), el("p", { class: "hint" }, part.how)))),
      certificate ? el("div", { class: "solved" }, icon("award", 22), el("div", { class: "stack" },
        el("strong", null, "You passed this course."),
        certificate.id ? MB.button({ label: "Open your certificate", small: true, href: `#/certificate/${certificate.id}` }) : MB.button({ label: "Get your certificate", small: true, onclick: claim })))
        : el("div", { class: "still-open" }, el("h3", null, `For the certificate (${MB.grading.pass} points or more)`), el("ul", { class: "needs" }, open.map(([words, href]) => el("li", null, MB.tick(false, "Not yet"), el("a", { href }, words))))),
      el("p", { class: "hint" }, "Code and number exercises are checked by the site. Written work and projects are checked by you, so be honest with yourself."));
  };

  // How AI is used in the field this course belongs to
  const aiPanel = (course) => {
    const { ai } = MB.courseExtras[course.id];
    const part = (title, content) => el("div", null, el("h3", null, title), content);
    const list = (points, picture) => el("ul", { class: "goals" }, points.map((point) => el("li", null, icon(picture, 17), point)));
    return el("section", { class: "panel ai-field" },
      el("h2", null, "AI applications in this field"),
      el("p", null, ai.used),
      el("div", { class: "pair" },
        part("What AI can do", list(ai.can, "bot")), part("What needs your judgment", list(ai.human, "users")),
        part("How to check the result", list(ai.check, "list-checks")), part("Useful tools", el("ul", { class: "goals" }, ai.tools.map((tool) => el("li", null, icon("compass", 17), el("span", null, MB.toolLink(tool)))))),
        part("Save time", el("p", null, ai.faster)), part("How professionals use it", el("p", null, ai.pros))),
      el("h3", null, "A prompt to try"), MB.codeBlock({ code: ai.prompt, language: "prompt" }),
      el("p", { class: "hint" }, "Test it, judge the answer with the points above, then change one thing and test again. The skill stays yours: you can only check what you understand."));
  };

  // ---------- ONE COURSE ----------
  MB.pages.course = ({ courseId }) => {
    const course = MB.findCourse(courseId);
    if (!course) return MB.pages.missing();
    const category = MB.findCategory(course.category);
    const stats = MB.progress.courseStats(course);
    const extras = MB.courseExtras[courseId];
    const final = MB.grades.finalOf(course);
    let number = 0;
    return {
      title: course.title,
      content: [
        MB.pageHeader({
          title: course.title, text: course.summary,
          crumbs: [["Courses", "#/courses"], [category.title, `#/courses/${category.id}`], [course.title]],
          extra: el("div", { class: "course-top" }, facts(course), courseProgress(course, stats), courseButton(course, stats))
        }),
        extras && stages(),
        el("div", { class: "columns" },
          el("div", { class: "stack-wide" }, el("section", { class: "panel" },
            el("h2", null, "Lessons"),
            course.modules.map((module) => el("div", { class: "module" },
              el("h3", { class: "row row-spread" }, module.title, module.level && el("span", { class: "badge" }, module.level)),
              el("ol", { class: "lesson-list" }, module.lessons.map((lesson) => {
                const done = MB.progress.isDone(course.id, lesson.id);
                number += 1;
                return el("li", null, el("a", { href: `#/lesson/${course.id}/${lesson.id}` },
                  el("span", { class: "lesson-number" }, number),
                  el("span", { class: "lesson-words" }, el("strong", null, lesson.title), el("span", null, lesson.goal)),
                  el("span", { class: "lesson-time" }, `${lesson.minutes} min`),
                  MB.tick(done)));
              }))))),
            final && el("section", { class: "panel final-card" }, el("h2", null, "Final project"), el("h3", null, final.title), el("p", null, final.brief),
              MB.button({ label: "See the final project", after: "arrow-right", kind: "plain", href: `#/final/${courseId}` })),
            extras && aiPanel(course)),
          el("div", { class: "stack-wide" },
            el("section", { class: "panel panel-grey" },
              el("h2", null, "What you'll be able to do"),
              el("ul", { class: "goals" }, course.objectives.map((goal) => el("li", null, icon("check", 17), goal)))),
            extras && el("section", { class: "panel" }, el("h2", null, "Before you start"), extras.foundations.map((text) => el("p", null, MB.inline(text)))),
            extras && resultPanel(course),
            course.tool && el("section", { class: "panel course-tool" },
              el("h2", null, course.tool.title), el("p", null, course.tool.text),
              MB.button({ label: course.tool.label, icon: "layers", href: course.tool.href })),
            el("section", { class: "panel" },
              el("h2", null, "Projects you'll build"),
              el("ul", { class: "build-list" }, MB.lessonsOf(course).map((lesson) => {
                const project = MB.projects.forLesson(course.id, lesson.id);
                return el("li", null, icon("hammer", 17), el("a", { href: project ? `#/projects/${project.id}` : `#/lesson/${course.id}/${lesson.id}/6` }, lesson.project.title),
                  project && el("span", { class: "badge" }, project.completedAt ? "Completed" : "In progress"));
              })))))
      ]
    };
  };
})();
