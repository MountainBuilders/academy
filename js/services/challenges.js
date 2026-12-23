// challenges.js = finds out which Weekly Quick Challenge is on, and what the student did with it.
// The challenges themselves are in js/content/challenges.js.
window.MB = window.MB || {};

(() => {
  // Counts days, so that summer time and midnight can't cause mistakes
  const dayNumber = (date) => Math.round(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);

  // Everything about this week. "today" can be another date, which is handy for testing.
  const thisWeek = (today = new Date()) => {
    const [year, month, day] = MB.challengeStart.split("-").map(Number);
    const passed = Math.max(0, dayNumber(today) - dayNumber(new Date(year, month - 1, day)));
    const week = Math.floor(passed / 7); // 0 in the first week, 1 in the second...
    const list = MB.challengeList;
    return {
      challenge: list[week % list.length], // % starts again at the beginning after the last one
      daysLeft: 7 - (passed % 7),          // 7 on Monday, 1 on Sunday
      earlier: list.slice(0, Math.min(week, list.length)).filter((one) => one !== list[week % list.length]).reverse()
    };
  };

  // A challenge a student starts becomes a normal project, so it has steps, notes and code
  const project = (challenge) => MB.projects.forLesson("challenge", challenge.id);
  const isDone = (challenge) => Boolean(project(challenge)?.completedAt);
  const start = (challenge) => project(challenge) || MB.projects.create({
    name: challenge.title,
    description: `${challenge.goal}\n\n**Rule:** ${challenge.rule}\n\n**Want more?** ${challenge.more}`,
    category: challenge.category, kind: challenge.kind || "general", steps: challenge.steps, files: challenge.files,
    lesson: { courseId: "challenge", lessonId: challenge.id }
  });

  MB.challenges = {
    thisWeek, project, isDone, start,
    find: (id) => MB.challengeList.find((one) => one.id === id),
    done: () => MB.challengeList.filter(isDone).length
  };
})();
