// projects.js = My Projects: the list of all projects, and the page of one project.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;

  const statusBadge = (project) => el("span", { class: project.completedAt ? "badge badge-done" : "badge" },
    project.completedAt && icon("check", 13), project.completedAt ? "Completed" : "In progress");
  const categoryOptions = () => MB.categories.map(({ id, title }) => [id, title]);
  const kindOptions = [["general", "No code (a design, a talk, a plan...)"], ["python", "Python"], ["javascript", "JavaScript"], ["web", "Web page"], ["arduino", "Arduino (C++)"]];

  const newProject = async () => {
    const values = await MB.askForm({
      title: "New project", yes: "Create project",
      fields: [
        { name: "name", label: "Project name", required: true, max: 60 },
        { name: "description", label: "What are you making, and who is it for?", type: "textarea", rows: 3, max: 600 },
        { name: "category", label: "Subject", type: "select", value: MB.categories[0].id, options: categoryOptions() },
        { name: "kind", label: "Does it need code?", type: "select", value: "general", options: kindOptions, hint: "Projects with code also open in the Coding Workspace. You can't change this later." }
      ]
    });
    if (values) MB.go(`#/projects/${MB.projects.create(values).id}`);
  };

  // ---------- THE LIST ----------
  const filter = { status: "all", category: "all" }; // remembered while the site is open

  MB.pages.projects = () => {
    const list = el("div", { class: "project-grid" });

    const card = (project) => {
      const category = MB.findCategory(project.category);
      const done = MB.projects.stepsDone(project);
      return el("a", { class: "panel project-card", href: `#/projects/${project.id}` },
        el("span", { class: "project-card-top" }, el("span", null, icon(category?.icon || "folder", 18), category?.title || "Other"), statusBadge(project)),
        el("strong", { class: "project-card-title" }, project.name),
        project.description && el("span", { class: "project-card-text" }, project.description.split("\n")[0]),
        project.steps.length > 0 && el("span", { class: "project-card-steps" },
          MB.progressBar({ done, total: project.steps.length, label: `Steps done in ${project.name}` }), `${done} of ${MB.plural(project.steps.length, "step")} done`),
        el("span", { class: "project-card-foot" }, project.kind !== "general" && `${MB.kindNames[project.kind]}. `, `Changed ${MB.timeAgo(project.updatedAt)}`));
    };

    const statuses = [["all", "All"], ["open", "In progress"], ["done", "Completed"]];
    const statusButtons = statuses.map(([id, label]) => el("button", { type: "button", onclick: () => { filter.status = id; draw(); } }, label));
    const categoryPicker = MB.input({ type: "select", value: filter.category, options: [["all", "All subjects"], ...categoryOptions()], "aria-label": "Show one subject", onchange: () => { filter.category = categoryPicker.value; draw(); } });

    const draw = () => {
      const { projects } = MB.store.data;
      const shown = projects.filter((project) =>
        (filter.category === "all" || project.category === filter.category) &&
        (filter.status === "all" || (filter.status === "done") === Boolean(project.completedAt)));
      statusButtons.forEach((button, i) => button.setAttribute("aria-pressed", String(filter.status === statuses[i][0])));
      if (shown.length) MB.fill(list, shown.map(card));
      else if (projects.length) MB.fill(list, MB.emptyState({ icon: "search", title: "No projects match", text: "Try another subject or status.", action: MB.button({ label: "Show all projects", kind: "plain", onclick: () => { Object.assign(filter, { status: "all", category: "all" }); categoryPicker.value = "all"; draw(); } }) }));
      else {
        MB.fill(list, MB.emptyState({
          icon: "folder-kanban", title: "You haven't started a project yet",
          text: "Every lesson ends with a project you can start from its Build step. You can also bring your own idea.",
          action: el("div", { class: "row" }, MB.button({ label: "Start your own project", icon: "plus", onclick: newProject }), MB.button({ label: "Choose a course", kind: "plain", href: "#/courses" }))
        }));
      }
    };
    draw();

    return {
      title: "My Projects",
      content: [
        MB.pageHeader({
          title: "My Projects", text: "What you're building now, and what you've already built.",
          actions: [MB.button({ label: "New project", icon: "plus", onclick: newProject }), MB.button({ label: "Team projects", icon: "users", kind: "plain", href: "#/teams" })],
          extra: MB.store.data.projects.length > 0 && el("div", { class: "row filters" }, el("div", { class: "segments", role: "group", "aria-label": "Show projects by status" }, statusButtons), categoryPicker)
        }),
        list
      ]
    };
  };

  // ---------- ONE PROJECT ----------
  MB.pages.project = ({ projectId }) => {
    let project = MB.projects.find(projectId);
    if (!project) return MB.pages.missing();
    const change = (edit) => {
      const worked = MB.projects.change(projectId, edit);
      project = MB.projects.find(projectId) || project; // another tab may have saved a newer version
      return worked;
    };
    const category = MB.findCategory(project.category);
    const lesson = project.lesson && MB.findLesson(project.lesson.courseId, project.lesson.lessonId);

    // Final projects, team projects and weekly challenges belong to a page of their own
    const { courseId, lessonId } = project.lesson || {};
    const isFinal = lessonId === MB.grades.FINAL && Boolean(MB.findCourse(courseId));
    const home = courseId === "team" ? [`#/teams/${lessonId}`, "Roles and criteria"]
      : courseId === "challenge" && MB.challenges.find(lessonId) ? [`#/challenge/${lessonId}`, "Weekly Quick Challenge"]
      : isFinal ? [`#/final/${courseId}`, "Final project: criteria and review"] : null;

    // ---------- the steps ----------
    const steps = el("ul", { class: "step-list" });
    const count = el("div", { class: "course-progress" });
    const newStep = MB.input({ max: 200, "aria-label": "New step", placeholder: "Add a step, for example: draw a first sketch" });
    const drawSteps = () => {
      const done = MB.projects.stepsDone(project);
      MB.fill(count, project.steps.length > 0 && [MB.progressBar({ done, total: project.steps.length, label: "Steps done" }), el("p", null, `${done} of ${MB.plural(project.steps.length, "step")} done`)]);
      MB.fill(steps, project.steps.map((step, i) => {
        const box = MB.input({ type: "checkbox", onchange: () => { change((p) => { p.steps[i].done = box.checked; }); drawSteps(); drawFinish(); steps.querySelectorAll("input")[i]?.focus(); } });
        box.checked = step.done;
        return el("li", { class: step.done ? "is-done" : null }, el("label", null, box, el("span", null, MB.inline(step.text))),
          MB.button({ label: `Remove step: ${step.text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")}`, icon: "x", kind: "quiet", iconOnly: true, onclick: () => { change((p) => { p.steps.splice(i, 1); }); drawSteps(); drawFinish(); } }));
      }));
    };
    const addStep = (event) => {
      event.preventDefault();
      const text = newStep.value.trim();
      if (!text) return;
      change((p) => { p.steps.push({ text, done: false }); });
      newStep.value = "";
      drawSteps(); drawFinish();
    };

    // ---------- notes that save while you type ----------
    const saved = el("p", { class: "save-note", role: "status" });
    const note = (key, settings) => {
      const box = MB.input({ ...settings, value: project[key], oninput: () => {
        saved.textContent = change((p) => { p[key] = box.value; }) ? "Saved" : "Not saved: browser storage is full or blocked";
        if (key === "learned") drawFinish();
        if (key === "link") drawLink();
      } });
      return box;
    };
    const linkPlace = el("p");
    const drawLink = () => MB.fill(linkPlace, /^https?:\/\/\S+\.\S+/.test(project.link) && el("a", { href: project.link, target: "_blank", rel: "noopener" }, "Open the link"));

    // ---------- finishing ----------
    // A project counts as complete only when the work and a note about it are there
    const finish = el("div", { class: "stack" });
    const drawFinish = () => {
      if (project.completedAt) {
        return MB.fill(finish, el("div", { class: "solved" }, icon("circle-check", 22), el("div", null,
          el("strong", null, `Completed on ${new Date(project.completedAt).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" })}`),
          el("p", null, isFinal ? "Now review it, so it counts for your result." : "Now show it to someone. Other people see what you can't see anymore."))),
        isFinal && MB.button({ label: "Review the final project", after: "arrow-right", small: true, href: home[0] }),
        MB.shareMore("Show it and ask for feedback", {
          small: courseId === "challenge" ? "Weekly Quick Challenge" : `${category?.title || "My"} project`, title: project.name,
          text: `I finished a project at Mountain Builders Academy: ${project.name}\n${project.link ? `Look at it here: ${project.link}\n` : ""}What I made and who it's for: \n\nMy question to you: what works well, and what's one thing I could improve?`
        }),
        MB.button({ label: "Work on it again", kind: "plain", small: true, onclick: () => { MB.projects.reopen(projectId); MB.refresh(); } }));
      }
      const needs = [
        [project.steps.length > 0, "The project has at least one step"],
        [project.steps.length > 0 && project.steps.every((step) => step.done), "Every step is done"],
        [(project.learned.match(/\S+/g) || []).length >= 5, "You wrote what you learned (5 words or more)"]
      ];
      if (MB.report.isNeeded(project)) needs.push(...MB.report.needs(project));
      const ready = needs.every(([met]) => met);
      return MB.fill(finish,
        el("ul", { class: "needs" }, needs.map(([met, words]) => el("li", null, MB.tick(met, met ? "Done" : "Not yet"), words))),
        MB.button({ label: "Mark as complete", icon: "flag", disabled: !ready, onclick: () => { MB.projects.complete(projectId); MB.refresh(); } }));
    };

    // ---------- changing the basics ----------
    const editBasics = async () => {
      const values = await MB.askForm({
        title: "Edit project", yes: "Save changes",
        fields: [
          { name: "name", label: "Project name", value: project.name, required: true, max: 60 },
          { name: "description", label: "Description", type: "textarea", rows: 6, value: project.description, max: 2000 },
          { name: "category", label: "Subject", type: "select", value: category?.id || MB.categories[0].id, options: categoryOptions() }
        ]
      });
      if (!values) return;
      change((p) => { Object.assign(p, values); if (p.category === "electronics") p.report ||= MB.projects.emptyReport(); });
      MB.refresh();
    };
    const remove = async () => {
      const files = Object.keys(project.files).length;
      const sure = await MB.askConfirm({
        title: `Delete "${project.name}"?`, danger: true, yes: "Delete project",
        text: `Its steps${files ? `, notes and ${MB.plural(files, "file")}` : " and notes"} will be gone for good.`
      });
      if (!sure) return;
      MB.projects.remove(projectId);
      MB.go("#/projects");
    };

    // ---------- electronics: only on the screen ----------
    // The project as the lesson (or the final project) describes it today
    const now = lesson?.lesson.project || (lessonId === MB.grades.FINAL && MB.courseExtras[courseId]?.final);
    const labAddress = project.category === "electronics" && (lesson ? now?.lab !== undefined && `#/lab/${courseId}/${lesson.lesson.id}` : "#/lab");
    // Projects that were started before the Circuit Lab existed still have the old steps saved in them
    const oldSteps = project.category === "electronics" && now && !project.completedAt && !now.steps.some((text) => project.steps.some((step) => step.text === text));
    const useNewSteps = () => {
      change((p) => {
        p.steps = now.steps.map((text) => ({ text, done: false }));
        p.name = now.title;
        p.description = [now.brief].flat().join("\n\n");
        if (p.kind === "general" && now.kind) { p.kind = now.kind; p.files = MB.projects.filesFor(now); } // your own files are never replaced
      });
      MB.refresh();
    };

    drawSteps(); drawFinish(); drawLink();
    return {
      title: project.name,
      content: [
        MB.pageHeader({
          title: project.name, crumbs: [["My Projects", "#/projects"], [project.name]],
          actions: [
            MB.projects.hasCode(project) && MB.button({ label: "Open code", icon: "square-terminal", href: `#/code/${projectId}` }),
            labAddress && MB.button({ label: "Open the Circuit Lab", icon: "zap", href: labAddress }),
            MB.button({ label: "Ask about this project", icon: "message-square", kind: "plain", onclick: () => MB.chat.askAbout({ projectId }) })
          ],
          extra: el("ul", { class: "facts" },
            el("li", null, icon(category?.icon || "folder", 17), category?.title || "Other"),
            MB.projects.hasCode(project) && el("li", null, icon("file-code", 17), MB.kindNames[project.kind]),
            el("li", null, icon("clock", 17), `Started ${MB.timeAgo(project.createdAt)}`),
            lesson && el("li", null, icon("book-open", 17), el("a", { href: `#/lesson/${lesson.course.id}/${lesson.lesson.id}` }, `From the lesson ${lesson.lesson.title}`)),
            home && el("li", null, icon("target", 17), el("a", { href: home[0] }, home[1])),
            el("li", null, statusBadge(project)))
        }),
        project.category === "electronics" && el("section", { class: "panel stack" }, MB.onScreenNote(), oldSteps && [
          el("p", null, el("strong", null, "This project is older than the Circuit Lab. "), "Its steps may still ask you to build something with real parts. Please don't. The new steps happen on your screen."),
          el("div", { class: "row" }, MB.button({ label: "Use the new steps", icon: "rotate-ccw", small: true, onclick: useNewSteps }))]),
        el("div", { class: "columns" },
          el("div", { class: "stack-wide" },
            el("section", { class: "panel" },
              el("div", { class: "panel-head" }, el("h2", null, "About this project"), MB.button({ label: "Edit", icon: "pencil", kind: "quiet", small: true, onclick: editBasics })),
              project.description ? MB.markdown(project.description) : el("p", { class: "hint" }, "No description yet. Write what you're making and who it is for.")),
            el("section", { class: "panel" }, el("h2", null, "Steps"), count, steps,
              el("form", { class: "add-step", onsubmit: addStep }, newStep, MB.button({ label: "Add step", icon: "plus", kind: "plain", type: "submit" }))),
            project.report && MB.reportPanel({ project, change, onchange: () => drawFinish() })),
          el("div", { class: "stack-wide" },
            el("section", { class: "panel" },
              el("div", { class: "panel-head" }, el("h2", null, "Your notes"), saved),
              MB.field({ label: "What I learned", hint: "What was hard? What would you do differently next time?", input: note("learned", { type: "textarea", rows: 5, max: 3000 }) }),
              MB.field({ label: "Link to the finished work", hint: "If it's online: a page, a video or a shared file.", input: note("link", { type: "url", max: 500, placeholder: "https://" }) }), linkPlace),
            el("section", { class: "panel panel-grey" }, el("h2", null, project.completedAt ? "Finished" : "Finish this project"), finish),
            project.report && MB.handInPanel({ project, change }),
            el("div", { class: "row" },
              MB.projects.hasCode(project) && MB.button({ label: "Download files", icon: "download", kind: "plain", small: true, onclick: () => MB.projects.download(project) }),
              MB.button({ label: "Delete project", icon: "trash-2", kind: "plain", small: true, onclick: remove }))))
      ]
    };
  };
})();
