// store.js = the site's memory.
// Everything a student does is kept in localStorage, a small notebook inside their own
// browser, but only after they allowed it (js/core/consent.js). This file sends nothing anywhere. For students who sign in, js/services/account.js
// also keeps a copy online: it listens to the changes here.
window.MB = window.MB || {};

(() => {
  const DATA = "mb-academy";                      // the page of the notebook we write on
  const PHOTO = "mb-academy-background-photo";    // kept apart because photos are big

  // What a brand new student starts with
  const fresh = () => ({
    app: "mountain-builders-academy",
    version: 1,
    name: "",
    courses: {},      // progress, by course and lesson
    projects: [],     // My Projects and the Coding Workspace share these
    chats: [],
    toolkit: { marks: {}, prompts: [] }, // the AI Prompt Toolkit, see js/services/toolkit.js
    reviews: {},      // the reviews of final projects, by course, see js/services/grading.js
    certificates: [],
    fullName: "",     // for certificates
    interests: [],    // the fields chosen in the skill profile
    activity: [],     // the "Recent activity" list
    lastProject: "",  // the project the workspace opens first
    recall: {},       // Quick Review: when each question comes back, see js/services/habits.js
    lastReview: null, // when the last Quick Review was finished
    weeks: [],        // the Mondays of all weeks in which something was finished, for the weekly streak
    tests: [],        // results of tests, newest first, see js/services/practice-tests.js
    testNow: null,    // the test that is running: { courseId, testId, pace, seed, at, answers }
    lab: { boards: {}, done: [] }, // the Circuit Lab: saved circuits as text, and the solved tasks
    plan: null,       // the first-week plan: { courseId, at }
    lastBackup: null, // when a backup was downloaded
    settings: { editorTheme: "light", editorSize: 15, movement: "" }, // movement: "on", "off", or "" to follow the device
    background: null  // null means the normal background from config.js
  });

  // ---------- CHECKING SAVED DATA ----------
  // Saved data can be old, damaged, or come from a backup file somebody edited.
  // These helpers keep only what has the right shape, so a bad file can't break the site.
  const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  const text = (value, fallback = "") => (typeof value === "string" ? value : fallback);
  const list = (value) => (Array.isArray(value) ? value : []);
  const time = (value) => (Number.isFinite(value) ? value : null);

  const tidyReport = (report) => ({
    requirements: text(report.requirements), decisions: text(report.decisions), faults: text(report.faults), next: text(report.next),
    tests: list(report.tests).filter(isObject).map((test) => ({ what: text(test.what), expected: text(test.expected), measured: text(test.measured) }))
  });
  const tidyProject = (project) => ({
    id: text(project.id) || MB.newId(),
    name: text(project.name, "Untitled project"),
    description: text(project.description),
    category: text(project.category),
    kind: ["python", "javascript", "web", "arduino", "general"].includes(project.kind) ? project.kind : "general",
    steps: list(project.steps).filter(isObject).map((step) => ({ text: text(step.text), done: step.done === true })),
    learned: text(project.learned),
    link: text(project.link),
    files: Object.fromEntries(Object.entries(isObject(project.files) ? project.files : {}).filter(([, code]) => typeof code === "string")),
    folders: list(project.folders).filter((folder) => typeof folder === "string"),
    open: list(project.open).filter((file) => typeof file === "string"),
    active: text(project.active),
    lesson: isObject(project.lesson) ? { courseId: text(project.lesson.courseId), lessonId: text(project.lesson.lessonId) } : null,
    report: isObject(project.report) ? tidyReport(project.report) : null, // only electronics projects have one
    handedInAt: time(project.handedInAt),
    createdAt: time(project.createdAt) || Date.now(),
    updatedAt: time(project.updatedAt) || Date.now(),
    completedAt: time(project.completedAt)
  });

  const tidyChat = (chat) => ({
    id: text(chat.id) || MB.newId(),
    title: text(chat.title, "New conversation"),
    context: isObject(chat.context) ? chat.context : null,
    messages: list(chat.messages).filter(isObject).map((message) => ({
      role: message.role === "user" ? "user" : "assistant",
      text: text(message.text),
      from: message.from === "ai" ? "ai" : "practice"
    })),
    updatedAt: time(chat.updatedAt) || Date.now()
  });

  const tidyMark = (mark) => ({ favorite: mark.favorite === true, testedAt: time(mark.testedAt), notes: text(mark.notes) });
  const tidyPrompt = (prompt) => ({
    ...tidyMark(prompt),
    id: text(prompt.id) || MB.newId(),
    from: text(prompt.from), // the library prompt it was made from, or nothing
    title: text(prompt.title, "Untitled prompt"),
    group: text(prompt.group, "My prompts"),
    prompt: text(prompt.prompt),
    values: Object.fromEntries(Object.entries(isObject(prompt.values) ? prompt.values : {}).filter(([, value]) => typeof value === "string")),
    createdAt: time(prompt.createdAt) || Date.now()
  });

  const tidyReview = (review) => ({
    points: list(review.points).map((point) => Math.min(3, Math.max(0, Math.round(Number(point)) || 0))),
    feedback: text(review.feedback), by: review.by === "other" ? "other" : "self", at: time(review.at) || Date.now()
  });
  const tidyCertificate = (one) => ({
    id: text(one.id), courseId: text(one.courseId), course: text(one.course), name: text(one.name),
    level: text(one.level), part: time(one.part) || 0, // only for a certificate about one level of a course
    at: time(one.at) || Date.now(), score: time(one.score) || 0, skills: list(one.skills).filter((skill) => typeof skill === "string")
  });

  const tidyTest = (one) => ({
    id: text(one.id) || MB.newId(), courseId: text(one.courseId), testId: text(one.testId), at: time(one.at) || Date.now(), seconds: Math.max(0, time(one.seconds) || 0),
    right: time(one.right) || 0, total: Math.max(1, time(one.total) || 1), score: Math.min(100, Math.max(0, time(one.score) || 0)), passed: one.passed === true, seed: time(one.seed) || 0, ...(Number.isFinite(one.minutes) ? { minutes: one.minutes } : {}), // how much time somebody chose
    subjects: Object.fromEntries(Object.entries(isObject(one.subjects) ? one.subjects : {}).filter(([, sum]) => Array.isArray(sum) && sum.length === 2 && sum.every(Number.isFinite) && sum[1] > 0)),
    answers: list(one.answers).map((answer) => (Number.isInteger(answer) ? answer : -1))
  });

  const tidy = (saved) => {
    const data = fresh();
    if (!isObject(saved)) return data;
    data.name = text(saved.name).slice(0, 40);
    for (const [courseId, course] of Object.entries(isObject(saved.courses) ? saved.courses : {})) {
      if (!isObject(course)) continue;
      data.courses[courseId] = { startedAt: time(course.startedAt), lessons: {} };
      for (const [lessonId, lesson] of Object.entries(isObject(course.lessons) ? course.lessons : {})) {
        if (isObject(lesson)) data.courses[courseId].lessons[lessonId] = lesson;
      }
    }
    data.projects = list(saved.projects).filter(isObject).map(tidyProject);
    data.chats = list(saved.chats).filter(isObject).map(tidyChat);
    const toolkit = isObject(saved.toolkit) ? saved.toolkit : {};
    data.toolkit.marks = Object.fromEntries(Object.entries(isObject(toolkit.marks) ? toolkit.marks : {}).filter(([, mark]) => isObject(mark)).map(([id, mark]) => [id, tidyMark(mark)]));
    data.toolkit.prompts = list(toolkit.prompts).filter(isObject).map(tidyPrompt);
    data.reviews = Object.fromEntries(Object.entries(isObject(saved.reviews) ? saved.reviews : {}).filter(([, review]) => isObject(review)).map(([id, review]) => [id, tidyReview(review)]));
    data.certificates = list(saved.certificates).filter(isObject).map(tidyCertificate).filter((one) => one.id && one.courseId);
    data.fullName = text(saved.fullName).slice(0, 60);
    data.interests = list(saved.interests).filter((id) => typeof id === "string");
    data.activity = list(saved.activity).filter(isObject)
      .map((entry) => ({ kind: text(entry.kind), text: text(entry.text), link: text(entry.link), at: time(entry.at) || Date.now() }));
    data.lastProject = text(saved.lastProject);
    data.recall = Object.fromEntries(Object.entries(isObject(saved.recall) ? saved.recall : {}).filter(([, one]) => isObject(one) && time(one.due))
      .map(([id, one]) => [id, { level: Math.min(4, Math.max(0, Math.round(Number(one.level)) || 0)), due: one.due, at: time(one.at) || 0 }]));
    data.lastReview = time(saved.lastReview);
    data.weeks = [...new Set(list(saved.weeks).filter((week) => /^\d{4}-\d\d-\d\d$/.test(week)))];
    const lab = isObject(saved.lab) ? saved.lab : {};
    data.lab.boards = Object.fromEntries(Object.entries(isObject(lab.boards) ? lab.boards : {}).filter(([, circuit]) => typeof circuit === "string" && circuit.length < 6000).slice(0, 100));
    data.lab.done = [...new Set(list(lab.done).filter((id) => typeof id === "string"))];
    data.plan = isObject(saved.plan) && text(saved.plan.courseId) ? { courseId: saved.plan.courseId, at: time(saved.plan.at) || Date.now() } : null;
    data.tests = list(saved.tests).filter(isObject).map(tidyTest).filter((one) => one.courseId && one.testId);
    const now = saved.testNow;
    data.testNow = isObject(now) && text(now.courseId) && text(now.testId) && time(now.at) ? { courseId: now.courseId, testId: now.testId, pace: [0, 1.5, 2].includes(now.pace) ? now.pace : 1, seed: time(now.seed) || 0, at: now.at, answers: list(now.answers) } : null;
    data.lastBackup = time(saved.lastBackup);
    const settings = isObject(saved.settings) ? saved.settings : {};
    data.settings.editorTheme = settings.editorTheme === "dark" ? "dark" : "light";
    data.settings.editorSize = Math.min(24, Math.max(12, Number(settings.editorSize) || 15));
    data.settings.movement = ["on", "off"].includes(settings.movement) ? settings.movement : "";
    data.background = isObject(saved.background) ? saved.background : null;
    return data;
  };

  // ---------- READING AND WRITING ----------
  const read = () => {
    try {
      return tidy(JSON.parse(MB.drawers.get(DATA)));
    } catch {
      return fresh(); // storage is blocked or damaged: start clean instead of crashing
    }
  };

  let data = read();
  let warned = false;
  const listeners = new Set();

  const save = () => {
    try {
      MB.drawers.set(DATA, JSON.stringify(data));
      warned = false;
      return true;
    } catch {
      if (!warned) MB.toast?.("This browser couldn't save your work. Its storage may be full or blocked. Download a backup in Settings.", "bad");
      warned = true; // say it once, not on every key press
      return false;
    }
  };

  MB.store = {
    // Look at the data:  MB.store.data.name
    get data() { return data; },

    // Change the data and save it:  MB.store.change((data) => { data.name = "Ada"; })
    // Gives back true if saving worked.
    change(edit) {
      edit(data);
      const saved = save();
      listeners.forEach((listener) => listener());
      return saved;
    },

    // Run something after every change. Gives back a function that stops listening.
    listen(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },

    // Swaps all the work for another version, for example the one from the student's account.
    // Gives back false, and keeps the old version, if the new one doesn't fit in this browser.
    replace(work) {
      const before = data;
      data = tidy(work);
      const saved = save();
      if (!saved) { data = before; save(); }
      listeners.forEach((listener) => listener());
      return saved;
    },

    // Adds a line to "Recent activity" and keeps the newest 60
    log(kind, words, link = "") {
      this.change((d) => {
        d.activity.unshift({ kind, text: words, link, at: Date.now() });
        d.activity.length = Math.min(d.activity.length, 60);
      });
    },

    // ---------- the background photo ----------
    get photo() {
      try { return MB.drawers.get(PHOTO) || ""; } catch { return ""; }
    },
    setPhoto(address) {
      try {
        if (address) MB.drawers.set(PHOTO, address);
        else MB.drawers.remove(PHOTO);
        return true;
      } catch {
        return false; // too big for this browser's storage
      }
    },

    // ---------- backups ----------
    backup() {
      return JSON.stringify({ ...data, photo: this.photo }, null, 2);
    },
    // Replaces everything with a backup file. Throws a readable error if the file is wrong.
    restore(fileText) {
      let saved;
      try { saved = JSON.parse(fileText); } catch { throw new Error("That file isn't a backup from this site."); }
      if (!isObject(saved) || saved.app !== fresh().app) throw new Error("That file isn't a backup from this site.");
      const before = data;
      data = tidy(saved);
      if (!save()) {
        data = before;
        save();
        throw new Error("That backup is too big for this browser's storage. Nothing was changed.");
      }
      this.setPhoto(/^data:image\/(jpeg|png|webp);base64,[a-z0-9+/=]+$/i.test(saved.photo) ? saved.photo : "");
      listeners.forEach((listener) => listener());
    },
    eraseEverything() {
      data = fresh();
      try { MB.drawers.remove(DATA); } catch { /* nothing was stored */ }
      MB.fitness?.erase(); // the Fitness Planner keeps its answers in a drawer of its own
      this.setPhoto("");
      listeners.forEach((listener) => listener());
    }
  };

  // If the site is open in two tabs, take over what the other tab saved,
  // so the tabs don't overwrite each other's work
  window.addEventListener("storage", (event) => {
    if (event.key !== DATA) return;
    data = read();
    listeners.forEach((listener) => listener());
  });
})();
