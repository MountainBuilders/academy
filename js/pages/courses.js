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
      MB.pageHeader({ title: "Courses", text: "Choose a subject. Every lesson ends with an exercise you solve yourself and a project you build.",
        actions: MB.button({ label: "Help me choose", icon: "compass", kind: "plain", href: "#/start" }) }),
      el("ul", { class: "panel subject-list" }, MB.categories.map((category) => {
        const courses = MB.coursesIn(category.id);
        const total = courses.reduce((sum, course) => sum + MB.lessonsOf(course).length, 0);
        const done = courses.reduce((sum, course) => sum + MB.progress.courseStats(course).done, 0);
        return el("li", null, el("a", { href: `#/courses/${category.id}` },
          el("span", { class: "subject-icon" }, icon(category.icon, 26)),
          el("span", { class: "subject-words" }, el("strong", null, category.title), el("span", null, category.text)),
          el("span", { class: "subject-count" }, done ? `${done} of ${total} lessons finished` : `${MB.plural(courses.length, "course")}, ${MB.plural(total, "lesson")}`),
          icon("chevron-right", 20)));
      })),
      // Videos from Harvard's computer science course, see js/pages/cs50.js
      el("ul", { class: "panel subject-list" }, el("li", null, el("a", { href: "#/cs50" },
        el("span", { class: "subject-icon" }, icon("clapperboard", 26)),
        el("span", { class: "subject-words" }, el("strong", null, "CS50 videos"), el("span", null, "Free lectures from Harvard University's computer science course, for when you want to go deeper.")),
        el("span", { class: "subject-count" }, MB.plural(MB.cs50.videos.length, "video")),
        icon("chevron-right", 20)))),
      MB.partnerSpace("courses")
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
              el("h3", null, course.classes ? "Classes" : course.levels ? "Levels" : "Modules"),
              el("ol", null, course.modules.map((module) => el("li", null, el("strong", null, module.title), el("span", null, course.levels ? MB.plural(module.lessons.length, "lesson") : module.lessons.map((lesson) => lesson.title).join(", ")))))));
        }) : MB.emptyState({ icon: "book-open", title: "No courses here yet", text: "This subject is waiting for its first course.", action: MB.button({ label: "See the other subjects", href: "#/courses" }) }),
        MB.cs50ForSubject(categoryId),
        MB.partnerSpace("courses")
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
      el("p", { class: "hint" }, "The site checks code, circuits and numbers. You check written work and projects yourself, so be honest."));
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

    // One module with its lessons. If a part is only one module, the title is already in the line above it.
    const moduleList = (module, alone) => el("div", { class: "module" },
      !alone && el("h4", { class: "row row-spread" }, module.title, module.level && el("span", { class: "badge" }, module.level)),
      el("ol", { class: "lesson-list" }, module.lessons.map((lesson) => {
        const done = MB.progress.isDone(course.id, lesson.id);
        number += 1;
        return el("li", null, el("a", { href: `#/lesson/${course.id}/${lesson.id}` },
          el("span", { class: "lesson-number" }, number),
          el("span", { class: "lesson-words" }, el("strong", null, lesson.title), el("span", null, lesson.goal)),
          el("span", { class: "lesson-time" }, `${lesson.minutes} min`),
          MB.tick(done)));
      })));
    // One part of a normal course, with all its lessons
    const partBlock = (part) => el("div", { class: "part" },
      el("div", { class: "part-head" },
        el("div", null, el("p", null, `Part ${part.number} of ${part.of}`), el("h3", null, part.title)),
        el("a", { class: part.finished ? "badge badge-done" : "badge", href: `#/badge/${course.id}/${part.number}` }, part.finished && icon("award", 14), part.finished ? "Badge earned" : `${part.done} of ${part.total} finished`)),
      part.modules.map((module) => moduleList(module, part.modules.length === 1)));

    // One level of a big course. Only the level the student is working on is unfolded, so the page stays short.
    const levelBlock = (part) => {
      const [module] = part.modules;
      const lesson = module.lessons.find((one) => one.id === module.project);
      const mine = MB.projects.forLesson(course.id, lesson.id);
      return el("details", { class: "level", open: part.lessons.includes(stats.next) },
        el("summary", null, el("span", { class: "level-number" }, part.number),
          el("span", { class: "level-words" }, el("strong", null, part.title), el("span", null, `${part.done} of ${MB.plural(part.total, "lesson")} finished${MB.tests.isOpen(course, part.number) ? "" : ". Opens with the test before it"}`)),
          part.finished && el("span", { class: "badge badge-done" }, icon("award", 14), "Badge earned")),
        el("div", { class: "level-body" },
          el("p", null, module.text), moduleList(module, true),
          el("div", { class: "level-project panel-grey" }, icon("hammer", 22), el("div", null,
            el("strong", null, `Level project: ${lesson.project.title}`), el("p", null, MB.inline(lesson.project.brief[0])),
            el("a", { href: mine ? `#/projects/${mine.id}` : `#/lesson/${course.id}/${lesson.id}/6` }, mine?.completedAt ? "Completed. Look at it again" : mine ? "Continue the project" : "See the project"))),
          MB.tests.levelTest(course, part.number) && el("p", { class: "level-test" }, MB.tick(MB.tests.passed(course, part.number), MB.tests.passed(course, part.number) ? "Passed" : "Not passed yet"), el("a", { href: `#/test/${course.id}/${MB.tests.levelTest(course, part.number).id}` }, MB.tests.levelTest(course, part.number).title)),
          el("h4", null, "Level certificate"), MB.levelCertificate(course, part)));
    };

    // The projects in the list on the right. A big course names only the ones that count.
    const builds = MB.lessonsOf(course).filter((lesson) => !course.levels || course.modules.some((module) => module.project === lesson.id));

    return {
      title: course.title,
      content: [
        MB.pageHeader({
          title: course.title, text: course.summary,
          crumbs: [["Courses", "#/courses"], [category.title, `#/courses/${category.id}`], [course.title]],
          extra: el("div", { class: "course-top" }, facts(course), courseProgress(course, stats),
            el("div", { class: "row" }, courseButton(course, stats),
              MB.tests.of(courseId).length > 0 && MB.button({ label: "Tests and my performance", icon: "gauge", kind: "plain", href: `#/performance/${courseId}` }),
              !stats.finished && !course.gate && MB.button({ label: "I already know some of this", icon: "compass", kind: "plain", href: `#/find-my-start/${courseId}` })))
        }),
        extras && stages(),
        el("div", { class: "columns" },
          el("div", { class: "stack-wide" }, el("section", { class: "panel" },
            el("h2", null, course.classes ? "Classes" : course.levels ? "Levels" : "Lessons"),
            el("p", { class: "hint" }, course.gate ? "Every level ends with a test. Pass it with 80%, and the next level opens. If you know a subject already, take its test right away." : course.classes ? "Every class stands for itself, so start with the one you need. Finish its lessons and its project to earn the certificate of the class. The test shows how much of it you know." : course.levels ? "Take the levels in order. Each one builds on the one before and ends with a project. Finish its lessons and its project to earn the level certificate." : "Take it one part at a time. Every finished part gives you a badge."),
            MB.progress.partsOf(course).map(course.levels ? levelBlock : partBlock)),
            final && el("section", { class: "panel final-card" }, el("h2", null, "Final project"), el("h3", null, final.title), el("p", null, final.brief),
              MB.button({ label: "See the final project", after: "arrow-right", kind: "plain", href: `#/final/${courseId}` })),
            extras && aiPanel(course)),
          el("div", { class: "stack-wide" },
            el("section", { class: "panel panel-grey" },
              el("h2", null, "What you'll be able to do"),
              el("ul", { class: "goals" }, course.objectives.map((goal) => el("li", null, icon("check", 17), goal)))),
            extras && el("section", { class: "panel" }, el("h2", null, "Before you start"), extras.foundations.map((text) => el("p", null, MB.inline(text)))),
            extras && resultPanel(course),
            stats.finished && el("section", { class: "panel" }, el("h2", null, "You finished the course"), MB.shareMore("Tell others", {
              small: "Course finished", title: course.title, feedback: false,
              text: `I finished the course "${course.title}" at Mountain Builders Academy!\nThe most useful thing I learned: \n\nLearn it too, it's free: ${MB.config.site}`
            })),
            course.tool && el("section", { class: "panel course-tool" },
              el("h2", null, course.tool.title), el("p", null, course.tool.text),
              MB.button({ label: course.tool.label, icon: "layers", href: course.tool.href })),
            el("section", { class: "panel" },
              el("h2", null, course.levels ? "Level projects" : "Projects you'll build"),
              el("ul", { class: "build-list" }, builds.map((lesson) => {
                const project = MB.projects.forLesson(course.id, lesson.id);
                return el("li", null, icon("hammer", 17), el("a", { href: project ? `#/projects/${project.id}` : `#/lesson/${course.id}/${lesson.id}/6` }, lesson.project.title),
                  project && el("span", { class: "badge" }, project.completedAt ? "Completed" : "In progress"));
              }))),
            MB.cs50ForCourse(courseId)))
      ]
    };
  };
})();
