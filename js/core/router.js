// router.js = decides which page to show.
// The site is one HTML file. The part of the address after # says which page is open:
//   index.html#/courses            the course list
//   index.html#/lesson/ai/prompts  one lesson
// Links are normal links, so the browser's Back button works.
window.MB = window.MB || {};

(() => {
  const { el } = MB;
  MB.pages = {}; // every file in js/pages/ adds itself here

  // Words that start with : are blanks. "projects/:projectId" matches "projects/abc"
  // and hands { projectId: "abc" } to the page.
  const routes = [
    ["", "dashboard"],
    ["start", "start"],
    ["search", "search"],
    ["search/:words", "search"],
    ["about", "about"],
    ["plan", "plan"],
    ["review", "review"],
    ["notes", "notes"],
    ["badge/:courseId/:number", "badge"],
    ["find-my-start/:courseId", "findStart"],
    ["courses", "courses"],
    ["courses/:categoryId", "category"],
    ["course/:courseId", "course"],
    ["final/:courseId", "final"],
    ["certificate/:certificateId", "certificate"],
    ["verify", "verify"],
    ["verify/:certificateId", "verify"],
    ["lesson/:courseId/:lessonId", "lesson"],
    ["lesson/:courseId/:lessonId/:step", "lesson"],
    ["test/:courseId/:testId", "test"],
    ["performance", "performances"], // all courses, it is in the menu
    ["performance/:courseId", "performance"],
    ["challenge", "challenge"],
    ["challenge/:challengeId", "challenge"],
    ["showcase", "showcase"],
    ["join", "join"],
    ["yes-work", "join"], // the old address of this page, so old links still work
    ["code", "code"],
    ["code/:projectId", "code"],
    ["lab", "lab"],
    ["lab/:taskId", "lab"],
    ["lab/:courseId/:lessonId", "lab"], // the board for the project of a lesson
    ["chat", "chat"],
    ["chat/:chatId", "chat"],
    ["toolkit", "toolkit"],
    ["toolkit/:promptId", "prompt"],
    ["tools", "tools"],
    ["tools/:part", "tools"],
    ["background", "background"],
    ["fitness", "fitness"],
    ["fitness/:part", "fitness"],
    ["fitness/:part/:id", "fitness"], // one food or one exercise
    ["projects", "projects"],
    ["projects/:projectId", "project"],
    ["teams", "teams"],
    ["teams/:teamId", "team"],
    ["progress", "progress"],
    ["profile", "profile"],
    ["settings", "settings"],
    ["account", "account"],
    ["privacy", "privacy"],
    ["delete-data", "deleteData"],
    ["delete-data/:part", "deleteData"], // "done" after deleting, "child" for parents
    ["terms", "terms"],
    ["check", "check"] // only for people who write courses, so it isn't in the menu
  ];

  // Which menu button is lit for each page
  const menuFor = { start: "courses", findStart: "courses", plan: "dashboard", review: "dashboard", badge: "progress", notes: "progress", category: "courses", course: "courses", lesson: "courses", test: "performance", performances: "performance", performance: "performance", final: "courses", project: "projects", teams: "projects", team: "projects", certificate: "profile", verify: "profile", prompt: "toolkit" };

  const readAddress = () => {
    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map((part) => {
      try { return decodeURIComponent(part); } catch { return part; }
    });
    for (const [pattern, page] of routes) {
      const wanted = pattern.split("/").filter(Boolean);
      if (wanted.length !== parts.length) continue;
      const blanks = {};
      const fits = wanted.every((word, i) => (word.startsWith(":") ? (blanks[word.slice(1)] = parts[i], true) : word === parts[i]));
      if (fits) return { page, blanks };
    }
    return { page: "missing", blanks: {} };
  };

  let leavePage = null; // clean-up work of the page that is open now

  // ---------- KEEPING THE PLACE OF THE KEYBOARD ----------
  // Drawing a page again makes new buttons and boxes. Without this, people who use a keyboard would start at the top each time.
  const reachable = "a[href], button, input, select, textarea, summary";
  const nameOf = (node) => `${node.tagName} ${node.type || ""} ${node.getAttribute("aria-label") || node.labels?.[0]?.textContent || (node.tagName === "SELECT" ? "" : node.textContent)}`;
  // Remembers which button or box is in use, and gives back a function that finds the same one on the new page
  const keepPlace = (main) => {
    const used = document.activeElement;
    if (!used || !main.contains(used) || !used.matches(reachable)) return () => {};
    const before = [...main.querySelectorAll(reachable)], place = before.indexOf(used), name = nameOf(used);
    const turn = before.slice(0, place).filter((node) => nameOf(node) === name).length; // the third "Change" stays the third "Change"
    return () => {
      const after = [...main.querySelectorAll(reachable)], same = after.filter((node) => nameOf(node) === name);
      let next = same[turn] || same[same.length - 1] || after[Math.min(place, after.length - 1)]; // it's gone? Then what stands in its place now
      const closed = next?.closest("details:not([open])");
      if (closed && next.tagName !== "SUMMARY") next = closed.querySelector("summary"); // inside a closed part, nothing can be used
      if (next?.disabled) next = after.slice(after.indexOf(next)).find((node) => !node.disabled);
      next?.focus({ preventScroll: true });
    };
  };

  // ---------- WAITING FOR LESSONS ----------
  // Some pages need lessons that haven't been loaded yet (see js/services/course-loader.js). Then we wait for them first.
  let turn = 0;      // goes up with every page. If it changed while we waited, the student went somewhere else.
  let owed = false;  // true = the page we're waiting for is a new one, so it starts at the top
  const show = ({ moved }) => {
    const address = readAddress(), mine = ++turn;
    owed ||= moved;
    const lessons = MB.courseLoader.prepare(address);
    if (!lessons) {
      const isNew = owed;
      owed = false;
      return draw({ ...address, moved: isNew });
    }
    const cover = (content) => { leavePage?.(); leavePage = null; MB.fill(document.getElementById("page"), content); };
    const slow = setTimeout(() => { if (mine === turn) cover(el("div", { class: "panel loading", role: "status" }, el("p", null, "Loading the lessons..."))); }, 300);
    return lessons.then(() => { if (mine === turn) show({ moved: false }); }, (problem) => {
      console.error(problem);
      if (mine === turn) cover(MB.emptyState({
        icon: "book-open", heading: "h1", title: "The lessons couldn't be loaded", text: "Check your internet and try again. Your saved work is safe.",
        action: MB.button({ label: "Try again", icon: "rotate-ccw", onclick: () => show({ moved: true }) })
      }));
    }).finally(() => clearTimeout(slow));
  };

  const draw = ({ page, blanks, moved }) => {
    const main = document.getElementById("page");
    const backToPlace = moved ? null : keepPlace(main);
    leavePage?.();
    leavePage = null;

    let result;
    try {
      result = (MB.pages[page] || MB.pages.missing)(blanks);
    } catch (problem) {
      // Maybe the page wanted a lesson that isn't here yet. Load all of them and try once more.
      if (!MB.courseLoader.hasEverything()) {
        console.warn(`The page "${page}" needs more lessons. Add it to EVERYTHING in js/services/course-loader.js.`, problem);
        MB.courseLoader.needsEverything(page);
        return show({ moved });
      }
      console.error(problem);
      result = { title: "Something went wrong", content: brokenPage(problem) };
    }
    leavePage = result.leave || null;
    MB.fill(main, result.content);
    document.body.dataset.page = page;
    document.title = page === "dashboard" ? MB.config.name : `${result.title} | ${MB.config.name}`;
    MB.markMenu(menuFor[page] || page);
    result.ready?.(); // runs once the page is on the screen

    if (moved) {
      // Move to the start of the new page, for the eyes and for screen readers
      const start = main.querySelector("[data-start]");
      if (start) start.scrollIntoView({ block: "start" });
      else window.scrollTo(0, 0);
      const heading = main.querySelector("[data-focus]") || main.querySelector("h1");
      heading?.setAttribute("tabindex", "-1");
      heading?.focus({ preventScroll: true });
    } else backToPlace();
  };

  const brokenPage = (problem) => el("div", { class: "panel stack" },
    el("h1", null, "Something went wrong on this page"),
    el("p", null, "Your saved work is safe. Reload the page and try again. If it keeps happening, download a backup in Settings and tell the person who runs this site."),
    el("pre", { class: "error-detail" }, String(problem?.stack || problem)),
    el("div", { class: "row" },
      MB.button({ label: "Reload", icon: "rotate-ccw", onclick: () => location.reload() }),
      MB.button({ label: "Go to the dashboard", kind: "plain", href: "#/" }))
  );

  MB.pages.missing = () => ({
    title: "Page not found",
    content: MB.emptyState({
      icon: "search",
      title: "That page doesn't exist",
      text: "The link may be old, or the project or conversation was deleted.",
      heading: "h1",
      action: MB.button({ label: "Go to the dashboard", href: "#/" })
    })
  });

  MB.go = (address) => {
    if (location.hash === address) show({ moved: true });
    else location.hash = address; // the line below notices the change and shows the page
  };
  MB.refresh = () => show({ moved: false }); // draw the same page again
  MB.startRouter = () => {
    window.addEventListener("hashchange", () => {
      const open = () => show({ moved: true });
      // The browser can fade from the old page to the new one (the look is in css/base.css).
      // Older browsers and people who switched off movement get the new page at once.
      if (MB.courseLoader.prepare(readAddress()) || !document.startViewTransition || document.hidden || matchMedia("(prefers-reduced-motion: reduce)").matches) return open();
      const fade = document.startViewTransition(open);
      fade.ready.catch(() => { /* skipped, for example because the next click came quickly */ });
      return fade.finished.catch(() => { });
    });
    show({ moved: false });
  };
})();
