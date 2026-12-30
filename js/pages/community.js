// community.js = three pages: the Weekly Quick Challenge, the Showcase, and "Join the team".
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;

  // Only real web addresses become links, so a typing mistake can't make a broken button
  const isLink = (address) => /^https?:\/\/\S+\.\S+/.test(address || "");
  const newTab = { target: "_blank", rel: "noopener" };

  // The small line with subject and time that every challenge has
  const challengeFacts = (challenge, daysLeft) => {
    const category = MB.findCategory(challenge.category);
    return el("ul", { class: "facts" },
      el("li", null, icon(category.icon, 17), category.title),
      el("li", null, icon("clock", 17), `About ${challenge.minutes} minutes`),
      daysLeft && el("li", null, icon("target", 17), daysLeft === 1 ? "Last day" : `${daysLeft} days left`));
  };

  // The button says what comes next: start it, go on, or look at the finished work
  const challengeButton = (challenge) => {
    const mine = MB.challenges.project(challenge);
    if (!mine) return MB.button({ label: "Start this challenge", icon: "plus", onclick: () => MB.go(`#/projects/${MB.challenges.start(challenge).id}`) });
    return MB.button({ label: mine.completedAt ? "Look at your work" : "Continue", after: "arrow-right", href: `#/projects/${mine.id}` });
  };

  // ==================== WEEKLY QUICK CHALLENGE ====================
  MB.pages.challenge = ({ challengeId }) => {
    const week = MB.challenges.thisWeek();
    const shown = challengeId ? MB.challenges.find(challengeId) : week.challenge;
    if (!shown) return MB.pages.missing();
    const isNow = shown === week.challenge;
    const done = MB.challenges.done();

    return {
      title: "Weekly Quick Challenge",
      content: [
        MB.pageHeader({
          title: "Weekly Quick Challenge", text: "One small task every week. Make it, show it, and move on to the next. It doesn't have to be perfect.",
          crumbs: isNow ? null : [["Weekly Quick Challenge", "#/challenge"], [shown.title]]
        }),
        el("div", { class: "columns" },
          el("section", { class: "panel challenge", "aria-labelledby": "challenge-title" },
            el("p", { class: "challenge-when" }, isNow ? "This week" : "Earlier challenge"),
            el("h2", { id: "challenge-title" }, shown.title),
            challengeFacts(shown, isNow && week.daysLeft),
            el("p", { class: "lead" }, shown.goal),
            el("h3", null, "What to do"),
            el("ol", { class: "build-steps" }, shown.steps.map((step) => el("li", null, MB.inline(step)))),
            el("div", { class: "panel-grey challenge-rule" }, el("p", null, el("strong", null, "The rule: "), shown.rule), el("p", null, el("strong", null, "Want more? "), shown.more)),
            el("div", { class: "row" }, challengeButton(shown), MB.challenges.isDone(shown) && el("span", { class: "badge badge-done" }, icon("check", 13), "Finished"))),
          el("div", { class: "stack-wide" },
            el("section", { class: "panel panel-grey stack" }, el("h2", null, "How it works"),
              el("ul", { class: "why-list" },
                el("li", null, "A new challenge starts every Monday."),
                el("li", null, "When you start one, it becomes a project with steps you can tick off."),
                el("li", null, "Show the result to someone. That's when you learn the most.")),
              el("p", null, el("strong", null, `You've finished ${done} of ${MB.plural(MB.challengeList.length, "challenge")}.`)),
              MB.progressBar({ done, total: MB.challengeList.length, label: "Finished challenges" })),
            week.earlier.length > 0 && el("section", { class: "panel" }, el("h2", null, "Earlier challenges"),
              el("ul", { class: "next-list" }, week.earlier.map((one) => el("li", null, el("a", { href: `#/challenge/${one.id}`, "aria-current": one === shown ? "page" : null },
                el("strong", null, one.title), el("span", null, `${MB.findCategory(one.category).title}, about ${one.minutes} minutes${MB.challenges.isDone(one) ? ". Finished" : ""}`))))))))
      ]
    };
  };

  // The small version on the dashboard
  MB.challengeCard = () => {
    const { challenge, daysLeft } = MB.challenges.thisWeek();
    return el("section", { class: "panel challenge", "aria-labelledby": "week-title" },
      el("p", { class: "challenge-when" }, "Weekly Quick Challenge"),
      el("h2", { id: "week-title" }, challenge.title),
      el("p", null, challenge.goal),
      challengeFacts(challenge, daysLeft),
      el("div", { class: "row" }, MB.button({ label: "See the challenge", after: "arrow-right", href: "#/challenge" })));
  };

  // ==================== SHOWCASE ====================
  // Builds a message the student can send to the team
  const askToShow = async () => {
    const finished = MB.store.data.projects.filter((project) => project.completedAt);
    if (!finished.length) return MB.toast("Finish a project first. Then you can send it in here.", "bad");
    const values = await MB.askForm({
      title: "Show your project", yes: "Copy my message",
      fields: [
        { name: "id", label: "Which project?", type: "select", value: finished[0].id, options: finished.map((project) => [project.id, project.name]) },
        { name: "maker", label: "Name to show", required: true, max: 40, hint: "A first name or nickname is enough. Don't use your full name." },
        { name: "about", label: "What should people know about it?", type: "textarea", required: true, max: 400, hint: `If you're under 18, ask a parent or guardian before you send it. If you're under ${MB.config.accounts.minimumAge}, let them send it for you.` }
      ]
    });
    if (!values) return;
    const project = MB.projects.find(values.id);
    const copied = await MB.copyText([
      "My project for the Mountain Builders showcase", `Project: ${project.name}`, `Subject: ${MB.findCategory(project.category)?.title || "Other"}`, `Made by: ${values.maker}`,
      `About it: ${values.about}`, project.link && `Link: ${project.link}`, "I made this myself and you may show it on the academy site. If I'm under 18, a parent or guardian agrees."
    ].filter(Boolean).join("\n"));
    if (!copied) return MB.toast("The message couldn't be copied. Try another browser.", "bad");
    MB.toast(isLink(MB.config.links.showcase) ? "Message copied. Now paste it into the form." : `Message copied. Now send it to ${MB.config.email}.`);
  };

  MB.pages.showcase = () => {
    const shown = MB.showcase.filter((one) => one.permission === true);
    const { showcase: form } = MB.config.links;
    const card = (one) => {
      const category = MB.findCategory(one.category);
      return el("article", { class: "panel show-card" },
        one.image && el("img", { src: one.image, alt: one.imageText || "", loading: "lazy" }),
        el("p", { class: "show-subject" }, icon(category?.icon || "folder", 18), category?.title || "Other"),
        el("h2", null, one.title), el("p", null, one.text),
        el("p", { class: "show-maker" }, "Made by ", el("strong", null, one.maker), isLink(one.link) && [". ", el("a", { href: one.link, ...newTab }, "Open it")]));
    };
    return {
      title: "Showcase",
      content: [
        MB.pageHeader({ title: "Showcase", text: "Real projects by Mountain Builders students. Each one is here because the person who made it said yes." }),
        shown.length ? el("div", { class: "project-grid" }, shown.map(card))
          : MB.emptyState({ icon: "star", title: "The first project here could be yours", text: "Finish something you're proud of, then send it in.", action: MB.button({ label: "Go to my projects", href: "#/projects" }) }),
        el("section", { class: "panel panel-grey stack" }, el("h2", null, "Send in your project"),
          el("ol", { class: "build-steps" },
            el("li", null, "Finish a project and mark it as complete."),
            el("li", null, "Make sure it shows no full names, faces, addresses or passwords."),
            el("li", null, isLink(form) ? "Copy your message here and paste it into the form." : `Copy your message here and send it to ${MB.config.email}.`)),
          el("div", { class: "row" }, MB.button({ label: "Write my message", icon: "copy", onclick: askToShow }),
            isLink(form) && MB.button({ label: "Open the form", icon: "send", kind: "plain", href: form, ...newTab })))
      ]
    };
  };

  // ==================== JOIN THE TEAM ====================
  // What people get when they join: [icon, title, words]. Add a line for a new benefit, but only promise what you really do.
  MB.joinBenefits = [
    ["hammer", "No Homework, Yes Work", "Get help with the homework you're stuck on. Then use the rest of the day to build a skill you'll really use."],
    ["users", "People to build with", "Work on projects with others who are learning programming, animation, design and public speaking."],
    ["target", "Real practice", "Take on a quick challenge every week and learn by making something, not only by reading about it."],
    ["star", "A place to show your work", "Your best projects can go in the Showcase, if you say yes."],
    ["award", "Your skills get noticed", "Send in the certificates you earn here, so the team knows what you can do."]
  ];

  MB.pages.join = () => {
    const { join } = MB.config.links;
    const { challenge } = MB.challenges.thisWeek();
    const start = [
      ["#/toolkit/personal-tutor", "Stuck on homework?", "This prompt turns an AI into a tutor that lets you do the thinking."],
      ["#/challenge", "Ready to build?", `This week's challenge: ${challenge.title}.`],
      ["#/courses", "Want to learn a skill?", "Ten subjects, from the very beginning."]
    ];
    return {
      title: "Join the Mountain Builders team",
      content: [
        MB.pageHeader({ title: "Join the Mountain Builders team", text: "Learn skills, build real things, and grow together with other people." }),
        el("div", { class: "columns" },
          el("div", { class: "stack-wide" },
            el("section", { class: "panel stack" }, el("h2", null, "What you get"),
              el("ul", { class: "benefits" }, MB.joinBenefits.map(([picture, title, words]) => el("li", null, icon(picture, 24), el("div", null, el("strong", null, title), el("p", null, words)))))),
            el("section", { class: "panel stack" }, el("h2", null, "Who it's for"),
              el("p", null, `Anyone aged ${MB.config.accounts.minimumAge} or older who wants to learn something practical, whether you're experienced or starting from zero. You do need to be willing to learn, improve and contribute.`))),
          el("div", { class: "stack-wide" },
            el("section", { class: "panel panel-grey stack" }, el("h2", null, "How to join"),
              isLink(join) ? [el("p", null, `Press the button and tell us what you'd like to learn or build. You have to be ${MB.config.accounts.minimumAge} or older. If you're under 18, ask a parent or guardian first.`), el("div", { class: "row" }, MB.button({ label: "Join Mountain Builders", after: "arrow-right", href: join, ...newTab }))]
                : [
                  el("ol", { class: "build-steps" },
                    el("li", null, "Write us an email. The buttons below start it for you."),
                    el("li", null, "Say what you'd like to learn or build. A first name is enough."),
                    el("li", null, "Have you earned a certificate here? Download it as a PDF from your ", el("a", { href: "#/profile" }, "skill profile"), " and attach it.")),
                  MB.mailButtons({ subject: "I want to join Mountain Builders", text: "Hi Mountain Builders,\n\nI'd like to join.\n\nMy first name: \nWhat I'd like to learn or build: \nCourses I finished (I attached my certificates): " }),
                  el("p", null, el("strong", null, `You have to be ${MB.config.accounts.minimumAge} or older to join. `), "If you're under 18, ask a parent or guardian before you write.")
                ]),
            MB.config.socials.length > 0 && el("section", { class: "panel stack" }, el("h2", null, "Find us online"),
              el("div", { class: "row" }, MB.socialLinks()),
              el("p", { class: "hint" }, "Social media apps have their own age limits, usually 13 or older.")),
            el("section", { class: "panel" }, el("h2", null, "Start right now"),
              el("ul", { class: "next-list" }, start.map(([href, title, text]) => el("li", null, el("a", { href }, el("strong", null, title), el("span", null, text))))))))
      ]
    };
  };
})();
