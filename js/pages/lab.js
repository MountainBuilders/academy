// lab.js = the Circuit Lab: a place to practice electronics where nothing can burn.
//   #/lab                         the empty board and the list of tasks
//   #/lab/first-light             one practice task (js/content/lab-tasks.js)
//   #/lab/electronics/resistors   the board for the project of a lesson. It starts with the circuit from project.lab
// The board itself is js/components/circuit-lab.js.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;
  const lab = () => MB.store.data.lab;
  const saveBoard = (id, text) => MB.store.change((data) => { data.lab.boards[id] = text; });
  const isDone = (id) => lab().done.includes(id);

  // Says it at the top of every board, because the course is a simulation and not a manual for building things
  MB.onScreenNote = () => el("p", { class: "lab-note" }, icon("monitor", 19), el("span", null, el("strong", null, "Everything here happens on your screen. "), "Please don't build these circuits with real parts. A simulation leaves out dangers that real electricity has."));

  // ---------- THE LIST OF TASKS ----------
  const taskList = (now) => {
    const groups = [...new Set(MB.labTasks.map((task) => task.group))];
    return el("section", { class: "panel" }, el("h2", null, "Practice tasks"),
      el("p", { class: "hint" }, `${MB.labTasks.filter((task) => isDone(task.id)).length} of ${MB.labTasks.length} solved. The lab checks your circuit for you.`),
      groups.map((group) => [el("h3", { class: "lab-group" }, group), el("ul", { class: "lab-tasks" }, MB.labTasks.filter((task) => task.group === group).map((task) =>
        el("li", null, MB.tick(isDone(task.id)), el("a", { href: `#/lab/${task.id}`, "aria-current": task.id === now ? "page" : null }, task.title))))]));
  };

  // ---------- A BOARD ----------
  // id = the name it's saved under, start = the circuit it begins with
  const boardFor = (id, start) => {
    const board = MB.circuitLab({ text: id in lab().boards ? lab().boards[id] : start, onchange: (text) => saveBoard(id, text) });
    const again = start && MB.button({ label: "Start again", icon: "rotate-ccw", kind: "plain", small: true, onclick: () => board.load(start) });
    return { board, again };
  };

  MB.pages.lab = ({ taskId, courseId, lessonId }) => {
    const task = taskId && MB.labTasks.find((one) => one.id === taskId);
    const found = lessonId && MB.findLesson(courseId, lessonId);
    if ((taskId && !task) || (lessonId && !found)) return MB.pages.missing();

    if (task) {
      const { board, again } = boardFor(task.id, task.start);
      const result = el("div", { role: "status" });
      const check = () => {
        const tests = MB.checkLabTask(task, board.text());
        const passed = tests.every((one) => one.passed);
        if (passed && !isDone(task.id)) MB.store.change((data) => { data.lab.done.push(task.id); });
        const next = MB.labTasks[MB.labTasks.indexOf(task) + 1];
        MB.fill(result, MB.testList(tests), passed && el("div", { class: "row lab-next" }, el("strong", null, "Solved."),
          next ? MB.button({ label: `Next: ${next.title}`, after: "arrow-right", small: true, href: `#/lab/${next.id}` }) : MB.button({ label: "Try your own ideas", after: "arrow-right", small: true, href: "#/lab" })));
      };
      const hint = el("details", null, el("summary", null, "Show a hint"), MB.markdown(task.hint));
      return {
        title: `Circuit Lab: ${task.title}`,
        content: [
          MB.pageHeader({ title: task.title, crumbs: [["Circuit Lab", "#/lab"], [task.title]], extra: el("div", { class: "stack" }, MB.markdown(task.task), hint) }),
          el("section", { class: "panel stack" }, board.node, el("div", { class: "row" }, MB.button({ label: "Check my circuit", icon: "list-checks", onclick: check }), again), result),
          taskList(task.id)
        ]
      };
    }

    if (found) {
      const { project } = found.lesson;
      const { board, again } = boardFor(`${courseId}/${lessonId}`, project.lab || "");
      const mine = MB.projects.forLesson(courseId, lessonId);
      return {
        title: `Circuit Lab: ${project.title}`,
        content: [
          MB.pageHeader({ title: project.title, crumbs: [["Circuit Lab", "#/lab"], [found.lesson.title, `#/lesson/${courseId}/${lessonId}/6`], [project.title]],
            text: "Your board for this project. It saves itself.", actions: mine && MB.button({ label: "Open project", kind: "plain", href: `#/projects/${mine.id}` }) }),
          el("section", { class: "panel stack" }, MB.onScreenNote(), board.node, again && el("div", { class: "row" }, again)),
          el("section", { class: "panel" }, el("h2", null, "Steps"), el("ol", { class: "build-steps" }, project.steps.map((text) => el("li", null, MB.inline(text)))))
        ]
      };
    }

    const { board } = boardFor("free", "");
    return {
      title: "Circuit Lab",
      content: [
        MB.pageHeader({ title: "Circuit Lab", text: "Build circuits on the screen. The site calculates every volt and every milliampere, and nothing can burn.", extra: MB.onScreenNote() }),
        taskList(),
        el("section", { class: "panel stack" }, el("h2", null, "Your own board"), el("p", { class: "hint" }, "Choose a part, then click two dots. Your board saves itself."), board.node)
      ]
    };
  };
})();
