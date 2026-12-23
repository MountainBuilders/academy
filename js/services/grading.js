// grading.js = course results and certificates: when a course is passed, and what is saved about it.
// The weights and the pass mark are in js/content/course-extras.js.
//
// IMPORTANT: this site has no server and no accounts. Results are saved in the student's own
// browser, so a person with technical knowledge could change them. That's fine for learning.
// Before certificates are used as proof for others, this file has to ask a server instead.
window.MB = window.MB || {};

(() => {
  const FINAL = "final"; // the lesson id we use for a course's final project
  const average = (numbers) => (numbers.length ? numbers.reduce((sum, one) => sum + one, 0) / numbers.length : 0);

  // ---------- THE FINAL PROJECT ----------
  const finalOf = (course) => MB.courseExtras[course.id]?.final || null;
  const finalProject = (course) => MB.projects.forLesson(course.id, FINAL);
  const review = (course) => MB.store.data.reviews[course.id] || null;

  // The review counts from 0 to 1, and only after the project was marked as complete
  const finalScore = (course) => {
    const saved = review(course);
    if (!saved || !finalProject(course)?.completedAt) return 0;
    const best = MB.reviewLevels.length - 1;
    return average(finalOf(course).criteria.map((_, i) => Math.min(best, Math.max(0, saved.points[i] || 0)) / best));
  };

  // ---------- THE FOUR PARTS ----------
  // An answer that was right the first time counts 1, a corrected one 0.7
  const quizScore = (course, lesson) => {
    const { quizDone, firsts } = MB.progress.record(course.id, lesson.id);
    if (!quizDone) return 0;
    return average(lesson.quiz.map((question, i) => (Number.isInteger(firsts?.[i]) && !question.options[firsts[i]]?.right ? 0.7 : 1)));
  };
  const moduleBuilt = (course, module) => module.lessons.some((lesson) => MB.projects.forLesson(course.id, lesson.id)?.completedAt);

  const result = (course) => {
    const lessons = MB.lessonsOf(course);
    const scores = {
      quiz: average(lessons.map((lesson) => quizScore(course, lesson))),
      exercise: average(lessons.map((lesson) => (MB.progress.record(course.id, lesson.id).exerciseDone ? 1 : 0))),
      project: average(course.modules.map((module) => (moduleBuilt(course, module) ? 1 : 0))),
      final: finalScore(course)
    };
    const parts = MB.grading.parts.map((part) => ({ ...part, score: scores[part.id], points: Math.round(scores[part.id] * part.weight * 10) / 10 }));
    // Rounded down, so 79.9 points don't count as 80. The tiny extra evens out how computers add decimals.
    const total = Math.floor(parts.reduce((sum, part) => sum + part.score * part.weight, 0) + 0.000001);

    // What is still missing, each with a link to the place where it can be done
    const open = [];
    const lesson = lessons.find((one) => !MB.progress.isDone(course.id, one.id));
    if (lesson) open.push([`Finish all lessons. Next: ${lesson.title}`, `#/lesson/${course.id}/${lesson.id}`]);
    const module = course.modules.find((one) => !moduleBuilt(course, one));
    if (module) {
      const begun = module.lessons.map((one) => MB.projects.forLesson(course.id, one.id)).find(Boolean);
      open.push([`Complete a project from every module. Next: ${module.title}`, begun ? `#/projects/${begun.id}` : `#/lesson/${course.id}/${module.lessons[module.lessons.length - 1].id}/6`]);
    }
    if (!finalProject(course)?.completedAt) open.push(["Complete the final project", `#/final/${course.id}`]);
    else if (!review(course)) open.push(["Review your final project", `#/final/${course.id}`]);
    if (!open.length && total < MB.grading.pass) open.push([`Reach ${MB.grading.pass} points. Improve the final project and review it again`, `#/final/${course.id}`]);

    return { parts, total, open, passed: !open.length };
  };

  const saveReview = (course, { points, feedback, by }) => MB.store.change((data) => {
    data.reviews[course.id] = { points, feedback, by, at: Date.now() };
  });

  MB.grades = { FINAL, result, finalOf, finalProject, review, saveReview };

  // ==================== CERTIFICATES ====================
  // Letters and digits that can't be mixed up (no O and 0, no I and 1)
  const newNumber = () => {
    const signs = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const picks = [...crypto.getRandomValues(new Uint8Array(8))].map((byte) => signs[byte % signs.length]).join("");
    return `MB-${new Date().getFullYear()}-${picks.slice(0, 4)}-${picks.slice(4)}`;
  };

  const forCourse = (courseId) => MB.store.data.certificates.find((one) => one.courseId === courseId);
  const cleanNumber = (typed) => typed.toUpperCase().replace(/[^A-Z0-9]/g, "");

  MB.certificates = {
    all: () => MB.store.data.certificates,
    forCourse,
    // Finds a certificate, also if somebody typed the number without dashes or in small letters
    find: (id) => MB.store.data.certificates.find((one) => cleanNumber(one.id) === cleanNumber(id)),

    // Makes the certificate if everything is done. Without a name it waits: gives back "name".
    issue(course) {
      const { passed, total } = result(course);
      if (!passed) return null;
      if (forCourse(course.id)) return forCourse(course.id);
      const name = MB.store.data.fullName;
      if (!name) return "name";
      const certificate = { id: newNumber(), courseId: course.id, course: course.title, name, at: Date.now(), score: total, skills: [...(MB.courseExtras[course.id]?.skills || [])] };
      MB.store.change((data) => { data.certificates.unshift(certificate); });
      MB.store.log("certificate", `Earned the certificate for "${course.title}"`, `#/certificate/${certificate.id}`);
      MB.toast(`Certificate earned: ${course.title}`);
      return certificate;
    },

    // Asks for the full name once, then makes the certificate
    async claim(course) {
      const answer = await MB.askForm({
        title: "Your name on the certificate", yes: "Make my certificate",
        fields: [{ name: "name", label: "Full name", value: MB.store.data.fullName, required: true, max: 60, hint: "Check the spelling. The name can't be changed on a finished certificate. It stays in this browser." }]
      });
      if (!answer) return null;
      MB.store.change((data) => { data.fullName = answer.name; });
      return this.issue(course);
    }
  };
})();
