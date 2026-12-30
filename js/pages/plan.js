// plan.js = "Your first week" (seven small goals), and the panel on the dashboard with plan, Quick Review and streak.
// The rules are in js/services/habits.js.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;

  // Eight small marks, one for each of the last eight weeks. The last one is this week.
  MB.streakMarks = ({ last }) => el("ul", { class: "week-marks", "aria-label": "The last eight weeks" }, last.map((active, i) => {
    const words = `${i === 7 ? "This week" : i === 6 ? "Last week" : `${7 - i} weeks ago`}: ${active ? "finished something" : i === 7 ? "nothing finished yet" : "nothing finished"}`;
    return el("li", { class: active ? "is-active" : null, title: words }, active && icon("mountain", 15), el("span", { class: "only-for-screen-readers" }, words));
  }));

  MB.streakWords = ({ weeks, thisWeek, skipped }) => {
    if (!weeks) return "Finish a lesson, project, challenge or Quick Review, and your first week counts.";
    if (thisWeek) return "This week counts already. See you next week, or keep going.";
    if (skipped) return "Last week was your free skip. Finish one thing this week to keep going.";
    return "Finish one thing this week: a lesson, a project, a challenge or a Quick Review.";
  };

  // ==================== THE PANEL ON THE DASHBOARD ====================
  // Only for students who have started. Somebody new should see one thing first: choosing a course.
  MB.todayPanel = () => {
    const plan = MB.habits.planGoals();
    const review = MB.habits.reviewState();
    const streak = MB.habits.streak();
    const next = MB.progress.resume();
    const cell = (title, ...inside) => el("section", { class: "today-cell" }, el("h2", null, title), inside);
    const showPlan = plan && !plan.finished;
    const offerPlan = !plan && next && MB.progress.totals().lessonsDone < 2;

    return el("div", { class: `panel today${showPlan || offerPlan ? "" : " today-two"}` },
      showPlan && cell("Your first week",
        el("p", null, el("strong", null, `Goal ${plan.next + 1} of 7: `), plan.goals[plan.next].title),
        MB.progressBar({ done: plan.done, total: 7, label: "Goals reached" }),
        el("div", { class: "row" }, MB.button({ label: "Do it now", small: true, after: "arrow-right", href: plan.goals[plan.next].href }), MB.button({ label: "See the plan", kind: "quiet", small: true, href: "#/plan" }))),
      offerPlan && cell("Your first week",
        el("p", null, `Want a plan for "${next.course.title}"? Seven small goals, one a day.`),
        el("div", { class: "row" }, MB.button({ label: "Make my plan", icon: "list-checks", kind: "plain", small: true, onclick: () => { MB.habits.startPlan(next.course); MB.go("#/plan"); } }))),
      cell("Quick Review",
        el("p", null, review.ready ? `${MB.plural(review.ready, "question")} ready from lessons you finished.` : review.total ? `Nothing to repeat today. The next questions come ${review.nextIn <= 1 ? "tomorrow" : `in ${review.nextIn} days`}.` : "Two days after you finish a lesson, its questions come back here, so you don't forget them."),
        el("div", { class: "row" }, review.ready ? MB.button({ label: "Start the review", small: true, after: "arrow-right", href: "#/review" }) : MB.button({ label: "How it works", kind: "quiet", small: true, href: "#/review" }))),
      cell(streak.weeks ? `${MB.plural(streak.weeks, "week")} of building` : "Your weeks",
        el("p", null, MB.streakWords(streak)), MB.streakMarks(streak)));
  };

  // A reminder, because the work is only in this browser
  MB.backupReminder = () => MB.habits.needsBackup() && el("div", { class: "panel backup-reminder" }, icon("download", 22),
    el("p", null, el("strong", null, "Keep your work safe. "), MB.consent.isSaving ? "It's saved only in this browser, and clearing the browser deletes it. A backup file takes one click." : "Nothing is saved in this browser, so it's gone when you close or reload the page. A backup file takes one click."),
    MB.button({ label: "Download backup", kind: "plain", small: true, onclick: () => { MB.downloadBackup(); MB.refresh(); } }));

  // ==================== YOUR FIRST WEEK ====================
  MB.pages.plan = () => {
    const plan = MB.habits.planGoals();
    const header = (text, actions) => MB.pageHeader({ title: "Your first week", text, actions });

    if (!plan) {
      const choice = MB.input({ type: "select", value: MB.progress.resume()?.course.id || MB.courses[0].id, options: MB.courses.map((course) => [course.id, course.title]) });
      return {
        title: "Your first week",
        content: [
          header("Seven small goals, one for each day. The first week is the hardest part of learning something new, so this makes it easy to start."),
          el("section", { class: "panel stack" }, el("h2", null, "Which course?"),
            el("div", { class: "plan-form" }, MB.field({ label: "Course", input: choice }), MB.button({ label: "Make my plan", icon: "list-checks", onclick: () => { MB.habits.startPlan(MB.findCourse(choice.value)); MB.refresh(); } })),
            el("p", null, "Not sure yet? ", el("a", { href: "#/start" }, "Three questions help you choose"), "."))
        ]
      };
    }

    const { course, goals, done, finished, next } = plan;
    return {
      title: "Your first week",
      content: [
        header(finished ? "You did it. All seven goals are reached, and now you know how this works." : `Seven small goals for "${course.title}". One a day is enough. If you miss a day, just go on with the next goal.`),
        el("section", { class: "panel stack" },
          el("div", { class: "course-progress" }, MB.progressBar({ done, total: 7, label: "Goals reached" }), el("p", null, `${done} of 7 goals reached`)),
          el("ol", { class: "plan-list" }, goals.map((goal, i) => el("li", { class: goal.done ? "is-done" : i === next ? "is-next" : null },
            el("span", { class: "plan-day" }, `Day ${i + 1}`),
            el("div", null, el("strong", null, goal.title), el("p", null, goal.text), i === next && el("div", { class: "row" }, MB.button({ label: "Do it now", small: true, after: "arrow-right", href: goal.href }))),
            MB.tick(goal.done, goal.done ? "Done" : "Not yet"))))),
        finished ? el("section", { class: "panel panel-grey stack" }, el("h2", null, "What now?"), el("p", null, "Keep the rhythm that worked for you. One lesson a week is enough to finish a course."),
          el("div", { class: "row" }, MB.button({ label: "Go on with the course", after: "arrow-right", href: `#/course/${course.id}` }), MB.button({ label: "Plan another course", kind: "plain", onclick: () => { MB.habits.endPlan(); MB.refresh(); } })))
          : el("div", { class: "row" }, MB.button({ label: "Stop this plan", kind: "plain", small: true, onclick: () => { MB.habits.endPlan(); MB.toast("Plan stopped. Your lessons and projects are still there."); MB.go("#/"); } }))
      ]
    };
  };
})();
