// search.js = finds lessons, courses, prompts, tools, challenges, your projects and your notes.
// It also holds the page "My notes". Everything happens in the browser.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;

  // Small letters without accents, so "resume" also finds "résumé"
  const plain = (text) => String(text || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const flat = (value) => (Array.isArray(value) ? value.map(flat).join(" ") : String(value || ""));

  // Words people type that aren't in the lessons, and what they mean: [typed, search for this instead]
  const sameAs = [
    ["stage fright", "nervous"], ["scared", "nervous"], ["shy", "nervous"], ["anxiety", "nervous"], ["presentation", "talk"], ["coding", "program"], ["app", "program"], ["website", "web page"],
    ["photoshop", "layout"], ["poster", "design"], ["logo", "design"], ["cartoon", "animation"], ["drawing", "animation"], ["movie", "video"], ["film", "video"], ["youtube", "video"], ["subtitles", "captions"],
    ["profit", "price"], ["finance", "money"], ["salary", "paycheck"], ["wage", "paycheck"], ["mortgage", "home"], ["crypto", "speculation"], ["bitcoin", "speculation"], ["stocks", "investing"], ["shares", "investing"], ["startup", "business"], ["sell", "business"], ["homework", "tutor"], ["gpt", "chatgpt"], ["diploma", "certificate"], ["mistake", "error"],
    ["lamp", "led"], ["bulb", "led"], ["electrical", "electronics"], ["electrician", "electronics"], ["engineer", "engineering"], ["drone", "robot"], ["gadget", "device"], ["wiring", "breadboard"], ["wires", "breadboard"],
    ["physic", "physics"], ["bio", "biology"], ["chem", "chemistry"], ["trig", "trigonometry"], ["precalc", "precalculus"], ["calc", "calculus"], ["stats", "statistics"], ["civics", "government"], ["econ", "economics"], ["ww2", "world war"], ["wwii", "world war"], ["ww1", "world war"],
    ["lift", "elevator"], ["trade", "apprenticeship"], ["escalator", "elevator"], ["iuec", "apprenticeship"], ["eiat", "aptitude"], ["maths", "math"],
    ["microchip", "chip"], ["accumulator", "battery"], ["thermometer", "temperature"], ["schematic", "circuit diagram"], ["raspberry", "pico"], ["bluetooth", "wireless"], ["smart home", "iot"], ["repair", "debugging"]
  ];

  // Pages of the site: [title, address, words people might type]
  const places = [
    ["Quick Review", "#/review", "repeat remember memory questions practice forget"], ["Your first week", "#/plan", "plan goals days start schedule"],
    ["Help me choose a course", "#/start", "quiz begin which where beginner"], ["Coding Workspace", "#/code", "python javascript html arduino c++ pico micropython sketch editor run program simulator"],
    ["AI Chat", "#/chat", "help ask question tutor"], ["AI Prompt Toolkit", "#/toolkit", "prompts"], ["AI Tools", "#/tools", "chatgpt claude gemini apps"],
    ["My Performance", "#/performance", "tests results score grades weak subjects practice exam all courses"],
    ["Elevator Mechanics: tests and my performance", "#/performance/elevator-mechanics", "aptitude test eiat exam practice timed elevator apprenticeship math mechanical reading"],
    ...[["math", "Math", "algebra geometry precalculus statistics calculus"], ["science", "Science", "biology chemistry physics earth"], ["english", "English", "grammar essay literature"], ["social-studies", "Social Studies", "history government civics economics geography"]]
      .map(([id, title, words]) => [`High School ${title}: class tests and my performance`, `#/performance/high-school-${id}`, `exam practice class test high school ${words}`]),
    ["CS50 videos", "#/cs50", "harvard lecture lectures video youtube computer science malan watch"], ["Weekly Quick Challenge", "#/challenge", "task week"], ["Showcase", "#/showcase", "show projects students"], ["Join the Team", "#/join", "discord member homework community"],
    ["Health and Fitness", "#/fitness", "planner recipe budget shopping list vitamin mineral iron calcium sleep water carbs fiber cheap food price exercise workout training strength cardio muscle sport health food meals nutrition grocery protein stretching gym plan"],
    ["Team projects", "#/teams", "group together friends"], ["My notes", "#/notes", "write notebook"], ["My Progress and badges", "#/progress", "streak weeks milestones badge"],
    ["Skill profile and certificates", "#/profile", "certificate diploma points"], ["Settings and backup", "#/settings", "name save restore move device erase movement"],
    ["Background Editor", "#/background", "color photo wallpaper mountain"], ["How this site works", "#/about", "free cost who made about teacher certificate real"], ["Privacy", "#/privacy", "data cookies accounts ads"], ...(MB.account.on ? [["Account", "#/account", "sign in login log in password email google save online sync delete"]] : [])
  ];

  const kinds = { lesson: "book-open", course: "mountain", page: "compass", project: "hammer", note: "pencil", prompt: "layers", tool: "bot", challenge: "target", video: "play" };
  const kindWords = { lesson: "Lesson", course: "Course", page: "Page", project: "My project", note: "My note", prompt: "Prompt", tool: "AI tool", challenge: "Challenge", video: "Video" };

  // The text of a lesson without its drawings and charts. They are written in signs that nobody searches for.
  const wordsOf = (lesson) => flat(lesson.explain).replace(/```[\s\S]*?```/g, " ");

  // The whole list. title counts most, then keys, then the long text.
  // weight makes a kind count less: there are many CS50 videos, and our own lessons should stay above them.
  const everything = () => [
    ...MB.courses.map((course) => ({ kind: "course", title: course.title, about: course.summary, keys: `${MB.findCategory(course.category).title} ${flat(course.objectives)}`, href: `#/course/${course.id}` })),
    ...MB.courses.flatMap((course) => MB.lessonsOf(course).map((lesson) => ({ kind: "lesson", title: lesson.title, about: `${lesson.goal} (${course.title})`, keys: `${flat(lesson.words)} ${course.title}`, body: `${wordsOf(lesson)} ${lesson.project.title}`, href: `#/lesson/${course.id}/${lesson.id}` }))),
    ...places.map(([title, href, keys]) => ({ kind: "page", title, about: "", keys, href })),
    ...MB.store.data.projects.map((project) => ({ kind: "project", title: project.name, about: project.completedAt ? "Completed" : "In progress", keys: "", body: `${project.description} ${project.learned}`, href: `#/projects/${project.id}` })),
    ...allNotes().map(({ course, lesson, notes }) => ({ kind: "note", title: lesson.title, about: notes.length > 110 ? `${notes.slice(0, 110)}...` : notes, keys: course.title, body: notes, href: `#/lesson/${course.id}/${lesson.id}` })),
    ...MB.challengeList.map((one) => ({ kind: "challenge", title: one.title, about: one.goal, keys: MB.findCategory(one.category).title, href: `#/challenge/${one.id}` })),
    ...MB.promptLibrary.map((one) => ({ kind: "prompt", title: one.title, about: one.does, keys: one.when, href: `#/toolkit/${one.id}` })),
    ...MB.aiTools.map((one) => ({ kind: "tool", title: one.name, about: one.purpose, keys: `${one.group} ${flat(one.uses)}`, href: "#/tools/directory" })),
    ...MB.cs50.videos.filter((one) => one.week).map(({ course, week, kind, title, code }) => ({ kind: "video", weight: 0.5, title, about: `${kind} from ${course.name}, ${week}`, keys: `harvard ${course.title}`, href: `#/cs50/${course.id}/${code}` }))
  ].map((one) => ({ ...one, find: { title: plain(one.title), keys: plain(`${one.keys} ${one.about}`), body: plain(one.body) } }));

  // Every word has to be somewhere. The start of a word counts more than the middle ("art" shouldn't find "start" first).
  const score = ({ find }, words) => {
    let sum = 0;
    for (const word of words) {
      const starts = (text) => (` ${text.replace(/[^\p{L}\p{N}+#]/gu, " ")}`).includes(` ${word}`);
      const points = starts(find.title) ? 12 : find.title.includes(word) ? 6 : starts(find.keys) ? 5 : starts(find.body) ? 2 : word.length > 3 && (find.keys.includes(word) || find.body.includes(word)) ? 1 : 0;
      if (!points) return 0;
      sum += points;
    }
    return sum;
  };

  MB.pages.search = ({ words = "" }) => {
    const list = everything();
    const box = MB.input({ type: "search", value: words, max: 80, placeholder: "For example: loops, thumbnail, stage fright", "aria-label": "Search the academy", class: "search-box" });
    const status = el("p", { class: "hint", role: "status" });
    const results = el("ul", { class: "next-list search-results" });

    const draw = () => {
      const typed = plain(box.value).split(/\s+/).filter(Boolean);
      if (!typed.length) {
        status.textContent = "Try one of these:";
        return MB.fill(results, ["variable", "prompt", "color", "nervous", "price", "captions"].map((word) => el("li", null, el("a", { href: `#/search/${word}` }, el("strong", null, word)))));
      }
      // First exactly what was typed (also without the s at the end), then words that mean the same with fewer points
      const text = typed.join(" ");
      const swaps = sameAs.filter(([word]) => ` ${text} `.includes(` ${word} `)).map(([word, other]) => ` ${text} `.replace(` ${word} `, ` ${other} `).trim().split(" "));
      const single = typed.map((word) => (word.length > 3 ? word.replace(/s$/, "") : word));
      const best = (one) => (one.weight || 1) * Math.max(score(one, typed), score(one, single) * 0.9, ...swaps.map((words) => score(one, words) * 0.7));
      const found = list.map((one) => ({ one, points: best(one) })).filter(({ points }) => points).sort((a, b) => b.points - a.points);
      status.textContent = found.length ? `${MB.plural(found.length, "result")}${found.length > 25 ? ", the best 25 are shown" : ""}` : "Nothing found. Try a shorter or simpler word.";
      return MB.fill(results, found.slice(0, 25).map(({ one }) => el("li", null, el("a", { href: one.href, class: "search-result" }, icon(kinds[one.kind], 19),
        el("span", null, el("strong", null, one.title), one.about && el("span", null, one.about)), el("span", { class: "badge" }, kindWords[one.kind])))));
    };
    box.addEventListener("input", () => {
      draw();
      // Keep the words in the address, so Back returns to these results
      history.replaceState(null, "", box.value.trim() ? `#/search/${encodeURIComponent(box.value.trim())}` : "#/search");
    });
    draw();

    return {
      title: "Search",
      content: [
        MB.pageHeader({ title: "Search", text: "Find a lesson, a prompt, a tool, or something you made.", extra: box }),
        el("section", { class: "panel stack" }, status, results)
      ],
      ready: () => { if (matchMedia("(pointer: fine)").matches) setTimeout(() => box.focus(), 0); } // on phones, the keyboard would cover the page
    };
  };

  // ==================== MY NOTES ====================
  // The box for notes is on every lesson, see MB.lessonNotes in js/components/lesson-extras.js
  const allNotes = () => MB.courses.flatMap((course) => MB.lessonsOf(course).map((lesson) => ({ course, lesson, notes: String(MB.progress.record(course.id, lesson.id).notes || "").trim() }))).filter((one) => one.notes);

  MB.pages.notes = () => {
    const mine = allNotes();
    const download = () => MB.download("my-notes.txt", new Blob([mine.map(({ course, lesson, notes }) => `${course.title}: ${lesson.title}\n\n${notes}\n`).join("\n----------\n\n")], { type: "text/plain" }));
    return {
      title: "My notes",
      content: [
        MB.pageHeader({ title: "My notes", text: "Everything you wrote down next to a lesson.", crumbs: [["Progress", "#/progress"], ["My notes"]],
          actions: mine.length > 0 && MB.button({ label: "Download as text", icon: "download", kind: "plain", onclick: download }) }),
        mine.length ? mine.map(({ course, lesson, notes }) => el("section", { class: "panel" },
          el("h2", null, el("a", { href: `#/lesson/${course.id}/${lesson.id}` }, lesson.title)), el("p", { class: "hint" }, course.title), el("p", { class: "note-text" }, notes)))
          : MB.emptyState({ icon: "pencil", title: "No notes yet", text: "Every lesson has a box for notes at the bottom. Writing an idea in your own words helps you remember it.", action: MB.button({ label: "Go to the courses", href: "#/courses" }) })
      ]
    };
  };
})();
