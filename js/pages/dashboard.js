// dashboard.js = the first page: the summit with a welcome, the big buttons, this week's challenge,
// why we build, the founder, and the base camp at the bottom of the mountain.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;

  // Smaller links below the six big buttons
  const more = [
    ["#/toolkit", "layers", "Prompt Toolkit"], ["#/tools", "compass", "AI Tools"], ["#/teams", "users", "Team projects"], ["#/profile", "award", "Skill profile and certificates"], ["#/about", "info", "How this site works"]
  ];

  // An open place where nothing covers the mountain
  const lookout = () => el("div", { class: "lookout", "aria-hidden": "true" });

  // ---------- LET THE MOUNTAIN MOVE ----------
  // Some computers ask websites for less movement. Then the mountain stands still, and this button can change that.
  const movementOffer = () => {
    if (document.body.dataset.scene !== "mountain" || MB.mountain.mayMove() || MB.store.data.settings.movement) return null;
    return el("div", { class: "movement-offer" },
      el("p", null, "Your device asks for less movement, so the mountain stands still."),
      MB.button({
        label: "Let it move", icon: "mountain", kind: "plain", small: true,
        onclick: () => { MB.store.change((data) => { data.settings.movement = "on"; }); MB.backgrounds.show(); MB.refresh(); MB.toast("Now scroll down. You can change this in Settings."); }
      }));
  };

  // ---------- WHY WE BUILD ----------
  // The words are in js/config.js
  const why = () => {
    const { mission, values, verse } = MB.config;
    return el("section", { class: "panel why", "aria-labelledby": "why-title" },
      el("div", { class: "why-words" },
        el("h2", { id: "why-title" }, "WHY WE BUILD"),
        el("p", { class: "why-mission" }, mission),
        el("ul", { class: "why-values" }, values.map((value) => el("li", null, value)))),
      verse.words && el("figure", { class: "verse" }, el("p", null, verse.words), el("figcaption", null, verse.place)));
  };

  // ---------- MEET THE FOUNDER ----------
  const founderWords = [
    "Hey, I'm Adrian Lopez, founder of Mountain Builders.",
    "I started Mountain Builders with a vision of bringing people together to learn valuable skills, develop their abilities, and build things that can make a real difference.",
    "I believe people shouldn't be limited by what they know today. With dedication, education, creativity, and collaboration, people can develop the skills needed to accomplish much more than they initially imagined.",
    "Mountain Builders is about growth, opportunity, and turning ideas into reality.",
    "Whether you're experienced or starting from zero, there's a place for you here if you're willing to learn, improve, and contribute.",
    "Our goal is simple: build the skills, build the team, and build the future."
  ];
  const founder = () => {
    const { founderPhoto } = MB.config; // where the photo is, or "" while there is none
    return el("section", { class: `panel founder${founderPhoto ? " founder-photo" : ""}`, "aria-labelledby": "founder-title" },
      founderPhoto && el("figure", null, el("img", { src: founderPhoto, width: 900, height: 1200, alt: "Adrian Lopez, founder of Mountain Builders", loading: "lazy" })),
      el("div", { class: "founder-words" },
        el("h2", { id: "founder-title" }, "MEET THE FOUNDER"),
        founderWords.map((words) => el("p", null, words)),
        el("p", { class: "founder-name" }, "\u2014 Adrian Lopez, Founder of Mountain Builders"),
        el("div", { class: "row founder-links" }, MB.socialLinks())));
  };

  // The invitation, next to this week's challenge. The benefits are in js/pages/community.js
  const joinCard = () => el("section", { class: "panel challenge", "aria-labelledby": "join-title" },
    el("p", { class: "challenge-when" }, "Mountain Builders"),
    el("h2", { id: "join-title" }, "Join the team"),
    el("ul", { class: "build-list" }, MB.joinBenefits.map(([picture, title]) => el("li", null, icon(picture, 18), title))),
    el("div", { class: "row" }, MB.button({ label: "See how to join", after: "arrow-right", kind: "plain", href: "#/join" })));

  MB.pages.dashboard = () => {
    const now = MB.progress.totals();
    const next = MB.progress.resume(); // the lesson to continue with, or null
    const { name, projects, chats } = MB.store.data;
    const isNew = !now.coursesStarted;
    const openProjects = now.projects - now.projectsDone;

    const hero = el("section", { class: "panel hero" },
      MB.trailMap({ done: now.lessonsDone, total: now.lessons }),
      el("div", { class: "hero-words" },
        el("h1", null, "Mountain Builders ", el("span", null, "Academy")),
        el("p", { class: "tagline" }, "Learn. Build. Improve."),
        el("p", { class: "lead" },
          el("strong", null, `Welcome${isNew ? "" : " back"}${name ? `, ${name}` : ""}. `),
          isNew ? "Choose a skill, work through short lessons, and finish each one by building something you can show."
            : next ? `${next.opened ? "You were working on" : "Your next lesson is"} "${next.lesson.title}" in ${next.course.title}.`
            : "You've finished every course you started. Pick the next skill."),
        el("div", { class: "row" },
          next ? MB.button({ label: next.opened ? "Continue lesson" : "Start next lesson", after: "arrow-right", href: `#/lesson/${next.course.id}/${next.lesson.id}/${next.step}` })
            : MB.button({ label: "Choose a course", after: "arrow-right", href: "#/courses" }),
          // Somebody new gets help with choosing. Everybody else sees how far they are.
          isNew ? MB.button({ label: "Help me choose", icon: "compass", kind: "plain", href: "#/start" })
            : el("p", { class: "hero-count" }, `${now.lessonsDone} of ${now.lessons} lessons finished`)),
        movementOffer()));

    // The six big buttons. "facts" is the small line that shows where the student stands.
    const tiles = [
      { href: "#/courses", icon: "book-open", title: "Courses", main: true,
        text: "Nine subjects with step-by-step lessons, exercises and projects.",
        facts: `${MB.plural(MB.courses.length, "course")}, ${MB.plural(now.lessons, "lesson")}` },
      { href: "#/code", icon: "square-terminal", title: "Coding Workspace",
        text: "Write and run Python, JavaScript, web pages and Arduino programs.",
        facts: MB.plural(projects.filter(MB.projects.hasCode).length, "coding project") },
      { href: "#/chat", icon: "message-square", title: "AI Chat",
        text: "Ask about a lesson, an error message or your project.",
        facts: MB.plural(chats.length, "conversation") },
      { href: "#/background", icon: "wallpaper", title: "Background Editor",
        text: "Change the mountain's color, or use a pattern or your own photo.",
        facts: MB.store.data.background ? "Your own background is on" : "The mountain is on" },
      { href: "#/projects", icon: "folder-kanban", title: "My Projects",
        text: "Keep track of what you're building and what you've finished.",
        facts: now.projects ? `${openProjects} in progress, ${now.projectsDone} completed` : "No projects yet" },
      { href: "#/progress", icon: "mountain", title: "My Progress",
        text: "See your finished lessons, projects and milestones.",
        facts: `${now.lessonsDone} of ${now.lessons} lessons finished` }
    ];

    return {
      title: "Dashboard",
      content: [
        hero,
        !isNew && MB.todayPanel(), // first-week plan, Quick Review and streak, see js/pages/plan.js
        MB.backupReminder(),
        el("nav", { class: "tiles", "aria-label": "Places to go" }, tiles.map((tile) =>
          el("a", { class: `tile${tile.main ? " tile-main" : ""}`, href: tile.href },
            el("span", { class: "tile-top" }, icon(tile.icon, 30), icon("arrow-right", 20)),
            el("strong", { class: "tile-title" }, tile.title),
            el("span", { class: "tile-text" }, tile.text),
            el("span", { class: "tile-facts" }, tile.facts)))),
        el("nav", { class: "panel more-links", "aria-label": "More places" }, more.map(([href, picture, title]) => el("a", { href }, icon(picture, 20), title))),
        lookout(),
        el("div", { class: "columns columns-even" }, MB.challengeCard(), joinCard()),
        why(),
        MB.partnerSpace("dashboard"),
        lookout(),
        founder(),
        el("div", { class: "base-camp" }, MB.button({ label: "Climb back up", icon: "mountain", kind: "plain", onclick: () => window.scrollTo({ top: 0 }) }))
      ]
    };
  };
})();
