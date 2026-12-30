// start.js = "Start here": three quick questions that suggest a first course.
// Nothing is saved or sent. The answers are gone when the page is closed.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;

  // ---------- THE QUESTIONS ----------
  // The first answer decides which second question comes next.
  // Each second answer is: [icon, words, small words, the course it leads to, why it fits, a second course that also fits]
  const kinds = {
    computer: {
      icon: "square-terminal", words: "Something that works on a computer", more: "Programs, web pages, AI",
      question: "What sounds best?",
      answers: [
        ["braces", "A program that does a job for me", "You type instructions, the computer follows them", "python-foundations", "You want to make the computer do things for you. Python is a friendly first language for that.", "first-web-page"],
        ["globe", "A web page I can show people", "You see every change right away", "first-web-page", "You want something you can look at and share. A web page shows the result of every line you write.", "python-foundations"],
        ["bot", "Getting much better at using AI", "Better questions, better answers", "ai-basics", "You want to use AI well. This course teaches you to ask clearly and to notice when an answer is wrong.", "python-foundations"]
      ]
    },
    device: {
      icon: "cpu", words: "A device I can hold in my hand", more: "Circuits, sensors, robots",
      question: "What sounds best?",
      answers: [
        ["lightbulb", "A light, an alarm or a small gadget", "Batteries, buttons and LEDs", "electronics", "You want to understand how such things work. You start with a battery and a lamp on your screen, and nobody expects you to know anything.", "python-foundations"],
        ["bot", "A robot or something that moves", "Motors, sensors and code", "electronics", "You want things to move by themselves. The robot comes in level 6. It drives on your screen, and every level before it gives you a piece of it.", "python-foundations"],
        ["gauge", "Something that measures or helps at home", "Plants, temperature, doors", "electronics", "You want a device that solves a small problem. This course ends with one that you design yourself.", "business-basics"]
      ]
    },
    look: {
      icon: "pen-tool", words: "Something people look at", more: "Posters, animation, videos",
      question: "What would you like to make?",
      answers: [
        ["pen-tool", "Posters, slides or thumbnails", "One picture that says it all", "design-fundamentals", "You want people to understand a picture at a glance. That's what this course trains.", "content-production"],
        ["clapperboard", "Drawings that move", "Bring something to life", "animation-basics", "You want to bring things to life. You start with the two basics of movement: time and speed.", "design-fundamentals"],
        ["scissors", "Videos people watch to the end", "Cut, sound, captions", "content-production", "You want to make videos and other content. You learn the decisions behind editing, so they work in every program.", "speak-so-people-listen"]
      ]
    },
    people: {
      icon: "users", words: "Something for my life and work", more: "Speaking, business, money",
      question: "What would help you most?",
      answers: [
        ["mic", "Speaking without freezing up", "At school, on camera, in a team", "speak-so-people-listen", "You want people to listen when you talk. You plan one short talk and practice it step by step.", "content-production"],
        ["briefcase", "Turning an idea into a business", "Find out if people want it", "business-basics", "You have ideas and want to know if they can work. You learn to ask people and check the numbers first.", "speak-so-people-listen"],
        ["hammer", "Getting into a skilled trade", "Math, mechanics, electricity, elevators", "elevator-mechanics", "You want a trade with a paid apprenticeship. This course starts at zero and prepares you for the aptitude test, the interview and the first lessons of an elevator apprenticeship.", "electronics"],
        ["wallet", "Handling my own money well", "Budget, taxes, debt, investing", "financial-literacy", "You want to be in charge of your money. You start with one honest look at where it goes, and you finish with a complete plan.", "business-basics"]
      ]
    },
    school: {
      icon: "graduation-cap", words: "Help with my high school classes", more: "Math, science, English, social studies",
      question: "Which subject?",
      answers: [
        ["pencil", "Math", "Algebra 1 to Calculus", "high-school-math", "Six classes, from the first equation to integrals. Open the class you're in right now. You don't have to begin with Algebra 1.", "high-school-science"],
        ["flask-conical", "Science", "Biology, Chemistry, Physics, Earth Science", "high-school-science", "Four classes with calculations and safe experiments. Open the class you're in right now.", "high-school-math"],
        ["book-open", "English", "Grammar, essays, literature", "high-school-english", "Four classes, one for each grade. You write in every lesson and check your text with a list.", "speak-so-people-listen"],
        ["globe", "Social studies", "History, Government, Economics, Geography", "high-school-social-studies", "Five classes. Open the one you're in right now, or start with World History.", "high-school-english"]
      ]
    },
    unsure: {
      icon: "compass", words: "I don't know yet", more: "That's fine",
      question: "Which one sounds the most like you?",
      answers: [
        ["search", "I ask a lot of questions", "And I want good answers", "ai-basics", "You like to ask questions. This course shows you how to get good answers from AI, and that helps with every other subject.", "python-foundations"],
        ["hammer", "I like to build and fix things", "And see them work", "electronics", "You like to build and repair. Here you build circuits on the screen, measure them and find out why something doesn't work. Nothing can burn.", "first-web-page"],
        ["star", "I like to draw or make things look good", "Even in my notebook", "design-fundamentals", "You notice how things look. Here you learn why some designs work and others don't.", "animation-basics"],
        ["message-square", "I like being with people", "Talking, helping, planning", "speak-so-people-listen", "You're good with people. Learning to speak clearly makes that even stronger.", "business-basics"]
      ]
    }
  };

  // [lessons in a week, words, small words]
  const paces = [[1, "One lesson a week", "Slow and steady"], [3, "Three lessons a week", "A good rhythm"], [5, "Five lessons a week", "I want to move fast"]];

  MB.pages.start = () => {
    const box = el("section", { class: "panel quiz" });
    let kind, answer; // what the student chose so far

    // Shows one question. The heading gets the focus, so screen readers read the new question.
    const ask = (number, question, options, back) => {
      const heading = el("h2", { tabindex: "-1" }, question);
      MB.fill(box,
        el("p", { class: "quiz-count" }, `Question ${number} of 3`),
        heading,
        el("div", { class: "quiz-options" }, options.map(([picture, words, more, choose]) =>
          el("button", { type: "button", class: "quiz-option", onclick: choose }, icon(picture, 26), el("span", null, el("strong", null, words), el("span", null, more))))),
        back && el("div", { class: "row" }, MB.button({ label: "Back", icon: "arrow-left", kind: "quiet", onclick: back })));
      if (number > 1 || kind) heading.focus({ preventScroll: true });
      if (box.getBoundingClientRect().top < 0) box.scrollIntoView({ block: "start" });
    };

    const first = () => ask(1, "What would you like to make?", Object.values(kinds).map((one) => [one.icon, one.words, one.more, () => { kind = one; second(); }]));
    const second = () => ask(2, kind.question, kind.answers.map((one) => [one[0], one[1], one[2], () => { answer = one; third(); }]), first);
    const third = () => ask(3, "How much time do you have?", paces.map(([perWeek, words, more]) => ["clock", words, more, () => result(perWeek)]), second);

    const result = (perWeek) => {
      const [, , , courseId, why, otherId] = answer;
      const course = MB.findCourse(courseId), other = MB.findCourse(otherId);
      const lessons = MB.lessonsOf(course), stats = MB.progress.courseStats(course);
      const weeks = Math.ceil(lessons.length / perWeek);
      const next = stats.finished ? lessons[0] : stats.next;
      const heading = el("h2", { tabindex: "-1" }, course.title);
      MB.fill(box,
        el("p", { class: "quiz-count" }, "Your first course"),
        heading,
        el("p", { class: "lead" }, why),
        el("p", null, `It has ${MB.plural(lessons.length, "lesson")} of about ${Math.round(MB.courseMinutes(course) / lessons.length)} minutes each. At ${MB.plural(perWeek, "lesson")} a week, you'll finish them in ${weeks === 1 ? "one week" : `about ${weeks} weeks`}.`),
        el("div", { class: "row" },
          MB.button({ label: stats.finished ? "Review the first lesson" : stats.started ? "Continue this course" : "Start the first lesson", after: "arrow-right", href: `#/lesson/${course.id}/${next.id}`, onclick: () => MB.progress.start(course) }),
          !stats.finished && MB.button({ label: "Plan my first week", icon: "list-checks", kind: "plain", onclick: () => { MB.habits.startPlan(course); MB.go("#/plan"); } }),
          MB.button({ label: "See the whole course", kind: "quiet", href: `#/course/${course.id}` })),
        el("p", { class: "quiz-other" }, "Also a good fit: ", el("a", { href: `#/course/${other.id}` }, other.title), "."),
        el("div", { class: "row" }, MB.button({ label: "Start over", icon: "rotate-ccw", kind: "quiet", onclick: first })));
      heading.focus({ preventScroll: true });
      if (box.getBoundingClientRect().top < 0) box.scrollIntoView({ block: "start" });
    };

    first();
    return {
      title: "Start here",
      content: [
        MB.pageHeader({ title: "Start here", text: "Three quick questions, and you'll know which course to begin with. You can always change your mind.", crumbs: [["Courses", "#/courses"], ["Start here"]] }),
        box
      ]
    };
  };
})();
