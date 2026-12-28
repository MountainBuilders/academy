// review.js = two pages with questions, one at a time:
//   Quick Review           five questions from finished lessons, so you don't forget them
//   Find your first lesson a short test for students who already know part of a course
// When a question comes back is decided in js/services/habits.js.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;

  // Shows one question and waits for a choice. The options stand in a new order each time,
  // so students have to know the answer and not its place.
  //   showAnswer: say what is right and why, then wait for "Next"
  //   notSure:    adds the choice "I'm not sure"
  const askOne = (box, { question, count, place, showAnswer, notSure }) => new Promise((resolve) => {
    const heading = el("h2", { tabindex: "-1", class: "ask" }, MB.inline(question.ask), question.picture && MB.markdown(question.picture));
    const after = el("div", { class: "stack" });
    const choose = (picked) => {
      if (!showAnswer) return resolve(picked?.right === true);
      buttons.forEach(({ button, option }) => {
        button.disabled = true;
        if (option === picked || option.right) {
          button.classList.add(option.right ? "option-right" : "option-wrong");
          MB.fill(button.firstChild, icon(option.right ? "check" : "x", 15));
        }
      });
      const right = question.options.find((option) => option.right);
      const next = MB.button({ label: "Next", after: "arrow-right", onclick: () => resolve(picked.right === true) });
      MB.fill(after,
        el("p", { class: "feedback", role: "status" }, el("strong", null, picked.right ? "Correct. " : "Not quite. "), MB.inline(picked.why)),
        !picked.right && el("p", { class: "feedback" }, el("strong", null, "The right answer: "), MB.inline(right.why)),
        el("div", { class: "row" }, next));
      next.focus({ preventScroll: true });
      next.scrollIntoView({ block: "nearest" });
    };
    const buttons = MB.habits.shuffle(question.options).map((option) => ({
      option, button: el("button", { type: "button", class: "option", onclick: () => choose(option) }, el("span", { class: "option-mark" }), el("span", null, MB.inline(option.text)))
    }));
    MB.fill(box,
      el("p", { class: "quiz-count" }, count, place && el("span", null, ` ${place}`)), heading,
      el("div", { class: "options" }, buttons.map(({ button }) => button)),
      notSure && el("div", { class: "row" }, MB.button({ label: "I'm not sure", kind: "plain", onclick: () => choose(null) })),
      after);
    heading.focus({ preventScroll: true });
    if (box.getBoundingClientRect().top < 0) box.scrollIntoView({ block: "start" });
  });

  const lessonLinks = (rows) => el("ul", { class: "next-list" }, rows.map(({ course, lesson }) => el("li", null, el("a", { href: `#/lesson/${course.id}/${lesson.id}` }, el("strong", null, lesson.title), el("span", null, course.title)))));
  const inDays = (days) => (days <= 1 ? "tomorrow" : `in ${days} days`);

  // ==================== QUICK REVIEW ====================
  MB.pages.review = () => {
    const box = el("section", { class: "panel quiz" });
    const state = MB.habits.reviewState();

    const start = async () => {
      const { early, questions } = MB.habits.pickQuestions();
      const wrong = [];
      for (const [i, one] of questions.entries()) {
        const right = await askOne(box, { question: one.question, count: `Question ${i + 1} of ${questions.length}.`, place: `From "${one.lesson.title}"`, showAnswer: true });
        MB.habits.answerQuestion(one, right, early);
        if (!right && !wrong.some((other) => other.lesson === one.lesson)) wrong.push(one);
        if (!right) one.missed = true;
      }
      const good = questions.filter((one) => !one.missed).length;
      MB.habits.finishReview(good, questions.length);
      const { ready, nextIn } = MB.habits.reviewState();
      const heading = el("h2", { tabindex: "-1" }, `${good} of ${questions.length} right`);
      MB.fill(box, el("p", { class: "quiz-count" }, "Review finished"), heading,
        el("p", { class: "lead" }, wrong.length ? "The ones you missed come back tomorrow. Looking at them again is how they stick." : early ? "Everything is still there. Your next questions come at the planned time." : "Well remembered. These questions now wait longer before they come back."),
        wrong.length > 0 && el("div", null, el("h3", null, "Worth another look"), lessonLinks(wrong)),
        el("p", null, ready ? `${MB.plural(ready, "more question")} ready today, if you like.` : `Your next questions are ready ${inDays(nextIn)}.`),
        el("div", { class: "row" },
          ready > 0 && MB.button({ label: "Keep going", after: "arrow-right", onclick: start }),
          MB.button({ label: "Back to the dashboard", kind: ready ? "plain" : "main", href: "#/" })));
      heading.focus({ preventScroll: true });
    };

    if (!state.total) {
      const next = MB.progress.resume();
      MB.fill(box, el("h2", null, "Finish your first lesson"), el("p", { class: "lead" }, "Two days after you finish a lesson, its questions come back here. Until then there is nothing to repeat."),
        el("div", { class: "row" }, next ? MB.button({ label: "Continue your lesson", after: "arrow-right", href: `#/lesson/${next.course.id}/${next.lesson.id}/${next.step}` }) : MB.button({ label: "Choose a course", after: "arrow-right", href: "#/courses" })));
    } else {
      MB.fill(box,
        el("h2", null, state.ready ? `${MB.plural(state.ready, "question")} ready` : "Nothing to repeat today"),
        el("p", { class: "lead" }, state.ready ? "Up to five at a time, about three minutes. Try to remember the answer before you look at the choices." : `Your next questions come ${inDays(state.nextIn)}. You can practice early if you like.`),
        el("div", { class: "row" }, MB.button({ label: state.ready ? "Start" : "Practice early", kind: state.ready ? "main" : "plain", after: "arrow-right", onclick: start })));
    }

    return {
      title: "Quick Review",
      content: [
        MB.pageHeader({ title: "Quick Review", text: "A few questions from lessons you've finished, so you still know them next month." }),
        box,
        el("section", { class: "panel panel-grey stack" }, el("h2", null, "Why this works"),
          el("p", null, "Studies on learning agree on two things: pulling an answer out of your memory helps more than reading it again, and spreading practice over days helps more than doing it all at once."),
          el("p", null, "So each question comes back after 2 days, then after 7, 21, 60 and 120. If you miss one, it comes back the next day."))
      ]
    };
  };

  // ==================== FIND YOUR FIRST LESSON ====================
  // Goes up the course lesson by lesson, two questions each, and stops at the first one that isn't known.
  MB.pages.findStart = ({ courseId }) => {
    const course = MB.findCourse(courseId);
    if (!course) return MB.pages.missing();
    const lessons = MB.lessonsOf(course);
    const box = el("section", { class: "panel quiz" });

    const showResult = (index) => {
      const knowsAll = index === lessons.length;
      const lesson = lessons[index];
      const heading = el("h2", { tabindex: "-1" }, knowsAll ? "You know this course well" : index ? `Start with lesson ${index + 1}: ${lesson.title}` : `Start at the beginning: ${lesson.title}`);
      MB.fill(box, el("p", { class: "quiz-count" }, "Your result"), heading,
        el("p", { class: "lead" }, knowsAll ? "You answered everything correctly. Go straight to the projects, because building shows what you can really do."
          : index ? `You knew the answers for the ${index === 1 ? "first lesson" : `first ${index} lessons`}. You can go straight to the next one.` : "That's a good place to be. The first lesson explains it from zero."),
        index > 0 && el("p", null, "The lessons you skip stay open. They count for the certificate only when you finish them, and because you know the topic, you can go straight to steps 4 and 5."),
        el("div", { class: "row" },
          knowsAll ? MB.button({ label: "See the projects", after: "arrow-right", href: `#/course/${courseId}` })
            : MB.button({ label: `Go to lesson ${index + 1}`, after: "arrow-right", href: `#/lesson/${courseId}/${lesson.id}`, onclick: () => MB.progress.start(course) }),
          MB.button({ label: "See the whole course", kind: "plain", href: `#/course/${courseId}` })));
      heading.focus({ preventScroll: true });
    };

    const start = async () => {
      for (const [index, lesson] of lessons.entries()) {
        for (const [i, question] of MB.habits.shuffle(lesson.quiz).slice(0, 2).entries()) {
          const right = await askOne(box, { question, count: `Lesson ${index + 1} of ${lessons.length}, question ${i + 1} of 2`, notSure: true });
          if (!right) return showResult(index);
        }
      }
      return showResult(lessons.length);
    };

    MB.fill(box, el("h2", null, "How it works"),
      el("ul", { class: "why-list" },
        el("li", null, "You get two questions for each lesson, starting with the first."),
        el("li", null, "The test stops at the first one you don't know. That's your lesson."),
        el("li", null, "Don't guess. Press \"I'm not sure\", so you don't miss something you need later.")),
      el("div", { class: "row" }, MB.button({ label: "Start", after: "arrow-right", onclick: start }), MB.button({ label: "Start with lesson 1 instead", kind: "plain", href: `#/lesson/${courseId}/${lessons[0].id}` })));

    return {
      title: `Find your first lesson: ${course.title}`,
      content: [
        MB.pageHeader({ title: "Find your first lesson", text: `For people who already know a part of "${course.title}".`, crumbs: [["Courses", "#/courses"], [course.title, `#/course/${courseId}`], ["Find your first lesson"]] }),
        box
      ]
    };
  };
})();
