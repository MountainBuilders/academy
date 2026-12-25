// profile.js = the skill profile, and the team projects.
// The words are in js/content/course-extras.js. The numbers come from progress.js and grading.js.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;

  // ==================== THE SKILL PROFILE ====================
  // The five levels of assessment: how many of each has the student really done?
  const levels = () => {
    const { projects } = MB.store.data;
    const lessons = MB.courses.flatMap((course) => MB.lessonsOf(course).map((lesson) => MB.progress.record(course.id, lesson.id)));
    const done = projects.filter((project) => project.completedAt);
    const isFinal = (project) => project.lesson?.lessonId === MB.grades.FINAL;
    const isTeam = (project) => project.lesson?.courseId === "team";
    return [
      ["Foundation", "Lesson assessments passed", lessons.filter((one) => one.quizDone).length],
      ["Application", "Exercises solved", lessons.filter((one) => one.exerciseDone).length],
      ["Creation", "Projects completed", done.filter((project) => !isFinal(project) && !isTeam(project)).length],
      ["Real-world application", "Final projects completed", done.filter(isFinal).length],
      ["Collaboration", "Team projects completed", done.filter(isTeam).length]
    ];
  };

  MB.pages.profile = () => {
    const { interests, toolkit, projects, fullName, name } = MB.store.data;
    const certificates = MB.certificates.all();
    const started = MB.courses.filter((course) => MB.progress.courseStats(course).started);
    const done = projects.filter((project) => project.completedAt);

    // ---------- what comes next ----------
    const next = [];
    const lesson = MB.progress.resume();
    if (lesson) next.push([`Lesson: ${lesson.lesson.title}`, lesson.course.title, `#/lesson/${lesson.course.id}/${lesson.lesson.id}/${lesson.step}`]);
    projects.filter((project) => !project.completedAt).slice(0, 3).forEach((project) => next.push([`Project: ${project.name}`, `${MB.projects.stepsDone(project)} of ${MB.plural(project.steps.length, "step")} done`, `#/projects/${project.id}`]));
    started.forEach((course) => {
      const { open } = MB.grades.result(course);
      if (MB.progress.courseStats(course).finished && open[0]) next.push([open[0][0], course.title, open[0][1]]);
    });

    // ---------- interests ----------
    const guide = el("div", { class: "stack" });
    const boxes = MB.specializations.map((one) => {
      const box = MB.input({ type: "checkbox", onchange: () => {
        MB.store.change((data) => { data.interests = box.checked ? [...data.interests, one.id] : data.interests.filter((id) => id !== one.id); });
        drawGuide();
      } });
      box.checked = interests.includes(one.id);
      return el("label", { class: "interest" }, box, el("span", null, one.title));
    });
    const drawGuide = () => {
      const chosen = MB.specializations.filter((one) => MB.store.data.interests.includes(one.id));
      MB.fill(guide, chosen.length ? chosen.map((one) => el("div", { class: "interest-path" }, el("h3", null, one.title),
        el("ul", { class: "build-list" }, one.courses.map(MB.findCourse).map((course) => el("li", null, MB.tick(Boolean(MB.certificates.forCourse(course.id)), MB.certificates.forCourse(course.id) ? "Certificate earned" : "Not finished yet"), el("a", { href: `#/course/${course.id}` }, course.title)))),
        el("p", { class: "hint" }, `Not taught here yet: ${one.gap}.`))) : el("p", { class: "hint" }, "Choose one or more fields to see where to start."));
    };
    drawGuide();

    const tools = [...new Set(started.flatMap((course) => MB.courseExtras[course.id]?.ai.tools || []))].slice(0, 6);
    const skills = [...new Set(certificates.flatMap((one) => one.skills))];
    const linkList = (rows) => el("ul", { class: "next-list" }, rows.map(([title, text, href]) => el("li", null, el("a", { href }, el("strong", null, title), el("span", null, text)))));

    return {
      title: "Skill profile",
      content: [
        MB.pageHeader({
          title: fullName || name ? `${fullName || name}'s skill profile` : "Skill profile",
          text: "What you've learned, built and shown. It describes your work here and isn't proof of professional proficiency."
        }),
        el("dl", { class: "panel stats stats-five" }, levels().map(([title, text, count], i) => el("div", { class: "stat" }, el("dt", null, `Level ${i + 1}: ${title}`), el("dd", null, count), el("dd", { class: "stat-detail" }, text)))),
        el("div", { class: "columns" },
          el("div", { class: "stack-wide" },
            el("section", { class: "panel" }, el("h2", null, "Next up"), next.length ? linkList(next.slice(0, 5)) : [el("p", null, "Nothing is open right now."), el("div", { class: "row" }, MB.button({ label: "Choose a course", after: "arrow-right", href: "#/courses" }))]),
            el("section", { class: "panel" }, el("h2", null, "Results"),
              started.length ? el("ul", { class: "course-bars" }, started.map((course) => {
                const { total, passed } = MB.grades.result(course);
                return el("li", null, el("div", null, el("a", { href: `#/course/${course.id}` }, course.title), el("span", null, passed ? `Passed with ${total} points` : `${total} of 100 points`)), MB.progressBar({ done: total, total: 100, label: `Points in ${course.title}` }));
              })) : el("p", { class: "hint" }, "Your points appear here once you start a course.")),
            el("section", { class: "panel" }, el("h2", null, "Certificates"),
              certificates.length ? linkList(certificates.map((one) => [MB.certificates.titleOf(one), `${MB.certificateFile.longDate(one.at)}, ${one.id}`, `#/certificate/${one.id}`]))
                : el("p", { class: "hint" }, `You earn one when all lessons, one project per module and the final project are done and you have ${MB.grading.pass} points or more.`),
              el("p", { class: "tool-links" }, el("a", { href: "#/verify" }, "Check a certificate number"))),
            el("section", { class: "panel" }, el("h2", null, "Finished projects"),
              done.length ? linkList(done.slice(0, 8).map((project) => [project.name, MB.findCategory(project.category)?.title || "Other", `#/projects/${project.id}`]))
                : el("p", { class: "hint" }, "Completed projects are your portfolio. Add a link to each one so others can see it."),
              el("div", { class: "row" }, MB.button({ label: "All projects", kind: "plain", small: true, href: "#/projects" }), MB.button({ label: "Team projects", icon: "users", kind: "plain", small: true, href: "#/teams" })))),
          el("div", { class: "stack-wide" },
            el("section", { class: "panel panel-grey" }, el("h2", null, "Fields I'm interested in"), el("div", { class: "interests" }, boxes), guide),
            skills.length > 0 && el("section", { class: "panel" }, el("h2", null, "Skills from finished courses"), el("ul", { class: "goals" }, skills.map((skill) => el("li", null, icon("check", 17), skill)))),
            el("section", { class: "panel" }, el("h2", null, "Saved prompts"), el("p", null, toolkit.prompts.length ? `You've saved ${MB.plural(toolkit.prompts.length, "prompt")}. ` : "No saved prompts yet. ", el("a", { href: "#/toolkit" }, "Open the Prompt Toolkit"))),
            tools.length > 0 && el("section", { class: "panel" }, el("h2", null, "Tools for your courses"), el("ul", { class: "goals" }, tools.map((tool) => el("li", null, icon("bot", 17), MB.toolLink(tool)))), el("p", { class: "tool-links" }, el("a", { href: "#/tools/directory" }, "All tools")))))
      ]
    };
  };

  // ==================== TEAM PROJECTS ====================
  const teamProject = (id) => MB.projects.forLesson("team", id);

  MB.pages.teams = () => ({
    title: "Team projects",
    content: [
      MB.pageHeader({ title: "Team projects", text: "Build something bigger than one person can. Everybody brings a skill, and everybody can explain the whole.", crumbs: [["My Projects", "#/projects"], ["Team projects"]] }),
      el("div", { class: "project-grid" }, MB.teamProjects.map((one) => el("a", { class: "panel project-card", href: `#/teams/${one.id}` },
        el("span", { class: "project-card-top" }, el("span", null, icon(one.icon, 18), MB.plural(one.roles.length, "role")), teamProject(one.id) && el("span", { class: "badge" }, teamProject(one.id).completedAt ? "Completed" : "In progress")),
        el("strong", { class: "project-card-title" }, one.title),
        el("span", { class: "project-card-text" }, one.goal),
        el("span", { class: "project-card-foot" }, one.fields.join(", "))))),
      el("section", { class: "panel panel-grey" }, el("h2", null, "How a team works with this site"),
        el("p", null, "The site has no shared accounts yet. Each member starts the project in their own browser and ticks off the same steps. Share files and talk wherever your team already does. A small team can give one person two roles."))
    ]
  });

  MB.pages.team = ({ teamId }) => {
    const one = MB.teamProjects.find((project) => project.id === teamId);
    if (!one) return MB.pages.missing();
    const mine = teamProject(teamId);
    const list = (points, picture = "check") => el("ul", { class: "goals" }, points.map((point) => el("li", null, icon(picture, 17), point)));
    const start = async () => {
      const answer = await MB.askForm({
        title: "Join this project", yes: "Start project",
        fields: [
          { name: "role", label: "My role", type: "select", value: one.roles[0][0], options: one.roles.map(([role]) => [role, role]) },
          { name: "team", label: "Who is on the team?", type: "textarea", rows: 2, max: 300, hint: "First names or nicknames are enough. This stays in your browser." }
        ]
      });
      if (!answer) return;
      const description = [one.goal, `**My role:** ${answer.role}. ${one.roles.find(([role]) => role === answer.role)[1]}`, answer.team && `**Team:** ${answer.team}`].filter(Boolean).join("\n\n");
      MB.go(`#/projects/${MB.projects.create({ name: `Team: ${one.title}`, description, category: one.category, kind: one.kind, steps: one.steps, lesson: { courseId: "team", lessonId: teamId } }).id}`);
    };
    return {
      title: one.title,
      content: [
        MB.pageHeader({
          title: one.title, text: one.goal, crumbs: [["My Projects", "#/projects"], ["Team projects", "#/teams"], [one.title]],
          actions: mine ? MB.button({ label: "Open my project", href: `#/projects/${mine.id}` }) : MB.button({ label: "Start with my team", icon: "users", onclick: start }),
          extra: el("div", { class: "row" }, one.fields.map((field) => el("span", { class: "badge" }, field)))
        }),
        el("div", { class: "columns" },
          el("div", { class: "stack-wide" },
            el("section", { class: "panel" }, el("h2", null, "Roles"), el("dl", { class: "why-list" }, one.roles.map(([role, text]) => el("div", null, el("dt", null, role), el("dd", null, text))))),
            el("section", { class: "panel" }, el("h2", null, "Steps"), el("ol", { class: "build-steps" }, one.steps.map((step) => el("li", null, step))))),
          el("div", { class: "stack-wide" },
            el("section", { class: "panel panel-grey" }, el("h2", null, "What it needs"), list(one.needs)),
            el("section", { class: "panel" }, el("h2", null, "What you hand in"), list(one.hand, "folder")),
            el("section", { class: "panel" }, el("h2", null, "How to judge it"), list(one.criteria, "target"),
              el("p", { class: "hint hand-in" }, "Meet at the end. Each person says one thing that worked and one thing to change next time."))))
      ]
    };
  };
})();
