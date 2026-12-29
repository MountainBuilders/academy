// about.js = "How this site works": honest answers for students, parents and teachers.
// Keep it true. When something changes, such as who checked the lessons, change it here too.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;
  const part = (title, ...inside) => el("section", { class: "panel stack" }, el("h2", null, title), inside);

  // What each of the six steps is for: [icon, name, words]
  const steps = [
    ["book-open", "Explain", "The idea in plain words."], ["play", "Demonstrate", "See it working."], ["users", "Practice together", "Follow along, one task at a time."],
    ["target", "Your turn", "Solve an exercise yourself."], ["list-checks", "Evaluate", "Three questions show what you understood."], ["hammer", "Build", "Use it in a project of your own."]
  ];

  MB.pages.about = () => {
    const lessons = MB.courses.reduce((sum, course) => sum + MB.lessonsOf(course).length, 0);
    const { email } = MB.config;
    return {
      title: "How this site works",
      content: [
        MB.pageHeader({ title: "How this site works", text: `${MB.courses.length} courses and ${lessons} lessons for beginners. No price, ${MB.account.on ? "no account needed" : "no account"}, nothing to install.`,
          actions: MB.button({ label: "Help me choose a course", icon: "compass", href: "#/start" }) }),
        el("section", { class: "panel" }, el("h2", null, "Every lesson has six steps"),
          el("ol", { class: "about-steps" }, steps.map(([picture, title, words]) => el("li", null, icon(picture, 24), el("strong", null, title), el("span", null, words))))),
        el("div", { class: "columns columns-even" },
          el("div", { class: "stack-wide" },
            part("How to get the most out of it",
              el("ul", { class: "why-list" },
                el("li", null, el("strong", null, "Come back often. "), "Three short visits a week teach you more than one long one."),
                el("li", null, el("strong", null, "Try before you look. "), "Being wrong first and then seeing the answer helps you remember."),
                el("li", null, el("strong", null, "Do the "), el("a", { href: "#/review" }, "Quick Review"), ". It brings questions back just before you forget them."),
                el("li", null, el("strong", null, "Finish the projects. "), "Reading feels like learning, but building shows what you can do."),
                el("li", null, el("strong", null, "Show your work. "), "Another person sees what you can't."))),
            part("What a certificate means",
              el("p", null, `You get one when you finish all lessons of a course, one project for each module and the final project, with ${MB.grading.pass} points or more.`),
              el("p", null, "It shows that you did the work. It isn't an official qualification or a license, and no school or company stands behind it. Your projects say more about your skills, so show both.")),
            part("What this site can't do",
              el("ul", { class: "why-list" },
                el("li", null, "Most courses take you from zero to a solid beginner. Electronics and elevator mechanics go further, but they don't replace a degree, an apprenticeship or experience at work. After a course, you need bigger projects and people who are better than you."),
                el("li", null, "No teacher reads your work. The site checks code, circuits, numbers and questions. You check your texts and projects yourself with a list."),
                el("li", null, "Without an account, your progress stays in one browser on one device. Download a backup in ", el("a", { href: "#/settings" }, "Settings"), " to keep it safe or move it.")))),
          el("div", { class: "stack-wide" },
            part("Who made the lessons",
              el("p", null, "An AI (Claude, from Anthropic) wrote the lessons for Mountain Builders. Every program in them was run, and every exercise with code or a circuit has a solution that passes its checks. The electronics circuits were tested in the site's simulator, not with real parts. So check your own circuit before you switch it on."),
              el("p", null, "The course about money teaches general rules of the United States. It isn't personal financial, tax or legal advice, and rules change every year. Check important numbers at the official source before you decide."),
              el("p", null, "No outside expert has reviewed them yet. If something seems wrong, it might be, so please tell us."),
              MB.mailButtons({ subject: "I found a mistake", small: true, text: "Hi Mountain Builders,\n\nI found something that seems wrong.\n\nWhich lesson and step: \nWhat it says: \nWhat I think is right: " })),
            part("The elevator course",
              el("p", null, "It prepares you for the aptitude test, the interview and the first lessons of an apprenticeship. It doesn't make you an elevator mechanic, and it doesn't allow you to work on an elevator. That takes years of paid training with a mechanic, and in most states a license."),
              el("p", null, "No elevator mechanic has reviewed it yet. It isn't connected with NEIEP, the IUEC or any elevator company. Our practice tests use our own questions, not the ones from the real test.")),
            part("The high school classes",
              el("p", null, "They cover the main ideas of 19 classes, so you can catch up, prepare for a test or learn on your own. They're shorter than a full school year. They give no school credit and no diploma."),
              el("p", null, "The site checks the math, but no teacher has reviewed the lessons yet. Biology teaches what is taught in science classes at school, including evolution. History and government show the facts first and then different views. For your grade, what your teacher says counts.")),
            part("Health and Fitness",
              el("p", null, "It follows fixed rules that an AI (Claude) wrote from public health guidelines. No doctor, trainer or dietitian has reviewed them or the recipes yet. It gives general information, not medical advice."),
              el("p", null, "What's in a food comes from USDA FoodData Central. Prices are averages from the US Bureau of Labor Statistics and USDA, not from your store."),
              el("p", null, "It never promises a certain look, and it has no plans for losing weight. People under 18 get no calorie, protein or weight targets, and children under 13 get ideas for playing instead of a training plan.")),
            part("Videos by other people",
              el("p", null, "Nearly every lesson has one or more videos from YouTube. The high school classes don't have any yet. You don't need them to finish a lesson. Teachers, universities and companies made them, for example Khan Academy, Science Buddies, Google and CS50, the computer science course of Harvard University. There's also a page with ", el("a", { href: "#/cs50" }, "all CS50 videos"), "."),
              el("p", null, "The videos belong to the people who made them. Mountain Builders isn't connected with them, and they haven't checked our lessons. YouTube can show its own ads before a video. We earn nothing from them."),
              el("p", null, "We chose the videos by topic, maker and length, and haven't watched all of them to the end. If one is wrong or gone, please tell us.")),
            part("For parents and teachers",
              el("ul", { class: "why-list" },
                el("li", null, MB.account.on ? `Nobody needs an account. People aged ${MB.account.minimumAge} or older can make one to save their work online. Students can't contact each other on this site.` : "There are no accounts, and students can't contact each other on this site."),
                el("li", null, MB.account.on ? "Without an account, names, progress and projects stay in the student's browser. " : "Names, progress and projects stay in the student's browser. ", el("a", { href: "#/privacy" }, "More about privacy")),
                el("li", null, "Some pages link to other places, such as Discord, YouTube, Instagram and AI tools. They have their own rules and age limits, often 13 or older."),
                el("li", null, "Mountain Builders is a Christian community. You'll find its mission on the dashboard. The lessons are about skills and are for everyone."))),
            part("Questions", el("p", null, `Write to ${email}.`))))
      ]
    };
  };
})();
