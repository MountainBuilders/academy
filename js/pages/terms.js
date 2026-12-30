// terms.js = the Terms of Use: the rules for using this site. Keep it true: change it when the site changes.
// Claude wrote this text, and no lawyer has checked it. Have one read it before the site earns money.
window.MB = window.MB || {};

(() => {
  const { el } = MB;
  const part = (title, ...inside) => el("section", { class: "panel stack" }, el("h2", null, title), inside);
  const list = (...lines) => el("ul", { class: "why-list terms-list" }, lines.map((line) => el("li", null, line)));

  MB.pages.terms = () => {
    const { email, accounts } = MB.config;
    return {
      title: "Terms of Use",
      content: [
        MB.pageHeader({ title: "Terms of Use", text: "The rules for using Mountain Builders Academy, in plain words." }),
        part("Who these rules are for",
          el("p", null, "Mountain Builders runs this site. By using it, you agree to these rules. If you don't agree, please don't use it."),
          el("p", null, "If you're under 18, read this page with a parent or guardian, and use the site only if they agree."),
          el("p", null, `Everybody can read the lessons. For an account, for joining the team and for writing to us, you have to be ${accounts.minimumAge} or older.`)),
        part("The lessons are for learning",
          el("p", null, "An AI (Claude) wrote the lessons, and no outside expert has reviewed them yet. They can contain mistakes. Check important things with another source."),
          list(
            "Nothing here is medical, financial, tax, legal or other professional advice. Ask a professional about your own situation.",
            "Health and Fitness gives general information. Talk to a doctor before you start if you're ill, injured, pregnant or not sure. Stop if something hurts.",
            "A certificate shows that you finished a course here. It isn't a license, a diploma, school credit or an official qualification, and we don't promise you a job or a grade.")),
        part("Stay safe",
          list(
            "Follow the safety notes in every lesson. If you're under 18, tell an adult before you build, solder, cook or try an experiment.",
            "Never work on wall power, on an elevator or on other dangerous equipment because of a lesson here. That work is for trained people, and in many places for people with a license.",
            "You decide what you try at home, and you're responsible for doing it carefully.")),
        part("Your account and your work",
          list(
            "Keep your password secret, and tell us if somebody else uses your account.",
            "What you make here belongs to you. We show it to others only if you, and a parent or guardian if you're under 18, said yes. You can take that back at any time.",
            "Only send us work that you made yourself or are allowed to share.",
            "Keep a backup of important work. We can't promise that nothing ever gets lost.")),
        part("Please don't",
          list(
            "Break into the site, other people's accounts or our database, or try to overload them.",
            "Use the site to hurt, threaten, cheat or pretend to be somebody else.",
            "Copy whole courses and publish or sell them without asking us. Learning with them, linking to them and using them in class is fine.",
            "Copy this site to make another one like it, or tell an AI to do that, without asking us.",
            "Collect the site's content with a program (scraping), or use it to train an AI. Search engines may read it so that people can find us."),
          el("p", null, "If somebody breaks these rules, we can close their account.")),
        part("What belongs to us",
          el("p", null, "Copyright 2026 Mountain Builders. All rights reserved. The name, the logo, the design, the lessons and the code of this site are ours, as far as the law protects them. Some parts were made by others and have their own licenses. They are listed in the site's README file."),
          el("p", null, `Do you want to use something? Write to ${email} and ask.`)),
        part("If something here belongs to you",
          el("p", null, `Do you think that something on this site uses your work without permission? Write to ${email} and tell us:`),
          list("what your work is, and where we can see it", "the address of the page here that uses it", "your name, and how we can reach you", "that you own the work, or may speak for its owner"),
          el("p", null, "We look at every message, and we take down what shouldn't be here.")),
        part("Other websites and services",
          el("p", null, "Some pages link to other places, such as Discord, YouTube and AI tools. They have their own rules and age limits, and we aren't responsible for them. Names of companies and products belong to their owners. Naming them doesn't mean that they work with us.")),
        part("What we can't promise",
          el("p", null, "The site is free, and you get it as it is. We work hard on it, but we can't promise that it's always online, free of mistakes or right for your purpose."),
          el("p", null, "As far as the law allows, Mountain Builders isn't responsible for harm or losses that come from using the site or relying on it. Some places don't allow a limit like this, so it may not apply to you. These rules never take away rights that the law gives you.")),
        part("Changes and questions",
          el("p", null, "If we change these rules, the new version stands on this page, with a new date. What we save about you is on the ", el("a", { href: "#/privacy" }, "Privacy"), " page."),
          el("p", null, `Questions? Write to ${email}.`),
          el("p", { class: "hint" }, "Last changed on December 29, 2026."))
      ]
    };
  };
})();
