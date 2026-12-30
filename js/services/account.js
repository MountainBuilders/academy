// account.js = the site's backend connection: signing in, and keeping a copy of the student's work online.
//
// The backend itself is Firebase, a service from Google. It has two parts:
//   Authentication  knows who somebody is (Google button, or email and password)
//   Firestore       is the database. Each student has one document: students/<their id>
//
// How saving works: the site still saves everything in the browser first (js/core/store.js).
// This file then copies it to the database a few seconds later. So the site also works
// without internet, and without an account.
//
// Everything here stays switched off until "firebase" in js/config.js is filled in. ACCOUNTS.md has the steps.
// The rules that keep strangers out of a student's work are NOT here. They are in firestore.rules,
// because code in a browser can be changed by anybody.
window.MB = window.MB || {};

(() => {
  const { firebase: keys, sdk, minimumAge } = MB.config.accounts;
  const on = Boolean(keys.apiKey && keys.authDomain && keys.projectId && keys.appId);

  const NOTE = "mb-academy-account";      // remembers which account the work in this browser belongs to
  const TOO_YOUNG = "mb-too-young";       // so somebody can't simply type another age after a "no"
  const WAIT = 15000;                     // save online at most every 15 seconds, to stay inside the free plan
  const BIGGEST = 900000;                 // Firestore accepts about 1 MB in one document

  // ---------- THE NOTE IN THIS BROWSER ----------
  // { uid: whose work this is, rev: the version we last saw online, dirty: true = something isn't online yet }
  const readNote = () => { try { return JSON.parse(MB.drawers.get(NOTE)) || null; } catch { return null; } };
  const writeNote = (note) => {
    try {
      if (note) MB.drawers.set(NOTE, JSON.stringify(note));
      else MB.drawers.remove(NOTE);
    } catch { /* storage is blocked, and store.js already warned the student */ }
  };

  // ---------- WHAT GOES ONLINE ----------
  // Only what somebody needs on another device. Chats, backgrounds and settings stay in this browser.
  const pack = () => {
    const { chats, background, settings, lastBackup, ...work } = MB.store.data;
    return work;
  };
  // Puts work from the database into this browser, and keeps the things that never leave it
  const unpack = (work) => {
    const { chats, background, settings, lastBackup } = MB.store.data;
    replacing = true;
    try { return MB.store.replace({ ...work, chats, background, settings, lastBackup }); } finally { replacing = false; }
  };

  // ---------- JOINING TWO VERSIONS ----------
  // Needed when somebody worked on two devices. The rule: never lose finished work.
  const byId = (one, two, when) => {
    const all = new Map();
    for (const item of [...(one || []), ...(two || [])]) {
      const other = all.get(item.id);
      if (!other || (item[when] || 0) >= (other[when] || 0)) all.set(item.id, item); // the newest version wins
    }
    return [...all.values()];
  };
  const newest = (one = {}, two = {}) => {
    const all = { ...one };
    for (const [id, item] of Object.entries(two)) if (!all[id] || (item.at || 0) >= (all[id].at || 0)) all[id] = item;
    return all;
  };
  const joinLesson = (one = {}, two = {}) => {
    const [older, newer] = (one.seenAt || 0) > (two.seenAt || 0) ? [two, one] : [one, two];
    const joined = { ...older, ...newer };
    for (const [name, value] of Object.entries(older)) if (!joined[name]) joined[name] = value; // "done" on either device stays done
    return joined;
  };
  const joinCourses = (one = {}, two = {}) => Object.fromEntries([...new Set([...Object.keys(one), ...Object.keys(two)])].map((id) => {
    const a = one[id]?.lessons || {}, b = two[id]?.lessons || {};
    const starts = [one[id]?.startedAt, two[id]?.startedAt].filter(Boolean);
    return [id, {
      startedAt: starts.length ? Math.min(...starts) : null,
      lessons: Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map((lesson) => [lesson, joinLesson(a[lesson], b[lesson])]))
    }];
  }));
  const join = (online, here) => {
    const seen = new Set();
    return {
      ...online, ...here,
      name: here.name || online.name, fullName: here.fullName || online.fullName,
      lastProject: here.lastProject || online.lastProject, plan: here.plan || online.plan,
      courses: joinCourses(online.courses, here.courses),
      projects: byId(online.projects, here.projects, "updatedAt"),
      certificates: byId(online.certificates, here.certificates, "at"),
      tests: byId(online.tests, here.tests, "at").sort((a, b) => b.at - a.at),
      toolkit: { marks: { ...online.toolkit?.marks, ...here.toolkit?.marks }, prompts: byId(online.toolkit?.prompts, here.toolkit?.prompts, "createdAt") },
      reviews: newest(online.reviews, here.reviews),
      recall: newest(online.recall, here.recall),
      lastReview: Math.max(online.lastReview || 0, here.lastReview || 0) || null,
      interests: [...new Set([...(online.interests || []), ...(here.interests || [])])],
      weeks: [...new Set([...(online.weeks || []), ...(here.weeks || [])])].sort(),
      activity: [...(here.activity || []), ...(online.activity || [])].sort((a, b) => b.at - a.at)
        .filter((entry) => { const key = `${entry.at}|${entry.text}`; return !seen.has(key) && seen.add(key); }).slice(0, 60)
    };
  };

  // ---------- WHERE WE ARE NOW ----------
  let fire = null;            // the Firebase tools, once they are loaded
  let user = null;            // the person who is signed in
  let state = on ? "out" : "off"; // "off", "out" (signed out), "loading" or "in"
  let saving = { state: "saved", at: null, problem: "" }; // state: "saved", "waiting", "saving" or "problem"
  let replacing = false;      // true while we put online work into the browser ourselves
  let leaving = false;        // true while somebody signs out or deletes the account
  let agePassed = false;      // true after the age question was answered
  let timer = null;
  let running = null;         // the save that is happening right now
  let lastText = "";          // what we sent last, so we don't send the same thing twice
  const listeners = new Set();
  const tell = () => listeners.forEach((listener) => listener());
  const setSaving = (changes) => { saving = { ...saving, ...changes }; tell(); };

  // Pages are drawn again when work arrives from another device, but not behind an open window
  const redraw = () => {
    if (document.querySelector("dialog[open]")) return void setTimeout(redraw, 700);
    MB.refresh();
  };

  // ---------- PROBLEMS IN PLAIN WORDS ----------
  const words = {
    "auth/invalid-credential": "That email and password don't match. If you normally use the Google button, use it here too.",
    "auth/wrong-password": "That email and password don't match.",
    "auth/user-not-found": "That email and password don't match.",
    "auth/email-already-in-use": "There's already an account with this email. Choose \"Sign in\" instead.",
    "auth/invalid-email": "That doesn't look like an email address.",
    "auth/weak-password": "That password is too easy to guess. Use at least 8 characters.",
    "auth/password-does-not-meet-requirements": "That password is too easy to guess. Make it longer and mix letters and numbers.",
    "auth/too-many-requests": "Too many tries. Wait a few minutes, then try again.",
    "auth/network-request-failed": "There's no connection. Check your internet and try again.",
    "auth/popup-blocked": "Your browser blocked the Google window. Allow pop-ups for this site and try again.",
    "auth/user-disabled": "This account was switched off. Write to us if you think that's a mistake.",
    "auth/user-mismatch": "That's a different Google account. Choose the one you signed in with.",
    "auth/unauthorized-domain": "This web address isn't allowed to sign people in yet. The person who runs the site has to add it in Firebase.",
    "auth/operation-not-allowed": "This way of signing in isn't switched on yet. The person who runs the site has to do that in Firebase.",
    "auth/operation-not-supported-in-this-environment": "Signing in with Google works only on the online site, not in a file on your computer.",
    "permission-denied": "The database said no. The person who runs the site has to check the rules in Firebase.",
    "resource-exhausted": "The site reached its free limit for today. Your work is safe in this browser and will be saved online later.",
    "unavailable": "There's no connection right now. Your work is safe in this browser and will be saved online later."
  };
  const explain = (error) => {
    console.warn(error);
    return words[error?.code] || (error?.simple ? error.message : "Something went wrong. Try again in a moment.");
  };
  const simple = (message) => Object.assign(new Error(message), { simple: true });
  const closedByStudent = (error) => ["auth/popup-closed-by-user", "auth/cancelled-popup-request"].includes(error?.code);

  // ---------- LOADING FIREBASE ----------
  // Only for people who open the Account page or are signed in. Everybody else never contacts Google.
  let loading = null;
  const mayLoad = () => MB.consent.allowed; // signing in saves things in the browser, so we need the student's okay
  const load = () => loading ||= (async () => {
    if (!mayLoad()) throw simple("Allow saving in this browser first. The question is at the bottom of the page.");
    const [app, auth, database] = await Promise.all(["app", "auth", "firestore"].map((part) => import(`${sdk}firebase-${part}.js`)));
    const site = app.initializeApp(keys);
    fire = { ...auth, ...database, me: auth.getAuth(site), db: database.getFirestore(site) };
    fire.me.useDeviceLanguage?.(); // emails and windows in the student's own language
    await new Promise((ready) => {
      fire.onAuthStateChanged(fire.me, async (person) => {
        try { await arrived(person); } finally { ready(); }
      });
    });
  })().catch((error) => {
    loading = null; // so the next click tries again
    state = "out";
    tell();
    throw error?.code ? error : simple("The sign-in service couldn't be loaded. Check your internet and try again.");
  });

  const place = () => fire.doc(fire.db, "students", user.uid);
  const healthPlace = () => fire.doc(fire.db, "students", user.uid, "private", "health"); // see js/services/fitness-online.js

  // ---------- DELETED ON ANOTHER DEVICE ----------
  // We saved online before (rev is above 0), but the online copy is gone. So somebody deleted the account on another device.
  // Then this device must NOT send its copy again, or the deleted data would come back. The work in this browser stays.
  const wasDeleted = async () => {
    leaving = true;
    try { await fire.signOut(fire.me); } catch { /* the account is gone anyway */ } finally { leaving = false; }
    clearTimeout(timer);
    timer = null;
    writeNote(null);
    user = null;
    state = "out";
    agePassed = false;
    lastText = "";
    tell();
    MB.toast("Your online copy was deleted on another device, so you're signed out. The work in this browser is still here.");
  };

  // ---------- SOMEBODY SIGNED IN OR OUT ----------
  const arrived = async (person) => {
    if (leaving) return;
    if (!person) { user = null; state = "out"; tell(); return; }
    user = person;
    state = "loading";
    tell();
    try {
      const found = await fire.getDoc(place());
      const known = readNote();
      if (!found.exists() && known?.uid === person.uid && known.rev > 0) return await wasDeleted();
      if (!found.exists() && !agePassed && !(await askAge())) return await refuse();
      const note = readNote();
      if (note?.uid && note.uid !== person.uid) {
        // The work in this browser belongs to somebody else, for example a brother or sister
        const sure = await MB.askConfirm({ title: "Use this browser with another account?", yes: "Continue", danger: true,
          text: `The work in this browser belongs to another account.${note.dirty ? " Some of it was never saved online." : ""} If you continue, it's removed from this browser and replaced with yours.` });
        if (!sure) { user = null; state = "out"; await fire.signOut(fire.me); tell(); return; }
        replacing = true;
        try { MB.store.eraseEverything(); } finally { replacing = false; }
        writeNote({ uid: person.uid, rev: 0, dirty: false });
      } else if (!note) {
        writeNote({ uid: person.uid, rev: 0, dirty: true }); // first time here: join this browser's work with the account
      }
      state = "in";
      await sync();
      redraw();
    } catch (error) {
      // Without a connection the student stays signed in and simply works in the browser
      state = "in";
      if (!readNote()) writeNote({ uid: person.uid, rev: 0, dirty: true });
      setSaving({ state: "problem", problem: explain(error) });
    }
  };

  // ---------- AGE ----------
  // The question doesn't say which answer is needed, so people answer honestly. The age itself isn't saved.
  const youngNote = `You need to be ${minimumAge} or older for an account. You can still use every lesson without one, and your work stays in this browser.`;
  const wasTooYoung = () => { try { return MB.drawers.get(TOO_YOUNG) === "yes"; } catch { return false; } };
  const checkAge = (typed) => {
    const age = Number(typed);
    if (!/^\d{1,3}$/.test(String(typed).trim()) || age < 1 || age > 120) return "Type your age as a number.";
    if (age < minimumAge || wasTooYoung()) {
      try { MB.drawers.set(TOO_YOUNG, "yes"); } catch { /* then we only say no this time */ }
      return youngNote;
    }
    agePassed = true;
    return "";
  };
  const askAge = async () => {
    if (wasTooYoung()) return false;
    const answer = await MB.askForm({ title: "One question before we start", yes: "Continue",
      fields: [{ name: "age", label: "How old are you?", inputmode: "numeric", required: true, max: 3 }],
      check: ({ age }) => { const wrong = checkAge(age); return wrong === youngNote ? "" : wrong; } });
    return Boolean(answer) && agePassed;
  };
  // No account for this person: take away the one the Google button just made
  const refuse = async () => {
    const person = user;
    user = null;
    state = "out";
    try { await fire.deleteUser(person); } catch { await fire.signOut(fire.me); }
    MB.toast(wasTooYoung() ? youngNote : "No account was made.", "bad");
    tell();
  };

  // ---------- SAVING ONLINE ----------
  // The database counts versions ("rev"). If the number there isn't the one we saw last,
  // another device saved something in between, and we join both versions instead of overwriting one.
  const sync = () => running ||= (async () => {
    clearTimeout(timer);
    timer = null;
    if (state !== "in" || !user) return;
    const owner = user.uid;
    const note = readNote();
    if (!note || note.uid !== owner) return;
    setSaving({ state: "saving", problem: "" });
    const here = pack();
    const text = JSON.stringify(here);
    writeNote({ ...note, dirty: false }); // changes from now on mark it as dirty again
    try {
      const result = await fire.runTransaction(fire.db, async (step) => {
        const found = await step.get(place());
        const online = found.exists() ? found.data() : null;
        if (!online && note.rev > 0) throw Object.assign(new Error("deleted"), { deleted: true });
        const moved = online && online.rev !== note.rev;
        if (online && !moved && (!note.dirty || text === lastText)) return { rev: online.rev, sent: text };
        if (moved && !note.dirty) return { rev: online.rev, take: JSON.parse(online.work) };
        const joined = moved ? join(JSON.parse(online.work), here) : null;
        const sent = joined ? JSON.stringify(joined) : text;
        if (new TextEncoder().encode(sent).length > BIGGEST) throw simple("Your projects are too big to save online. Everything is still in this browser. Download a backup in Settings, or delete old projects.");
        const rev = (online?.rev || 0) + 1;
        step.set(place(), { work: sent, rev, savedAt: fire.serverTimestamp() });
        return { rev, sent, take: joined };
      });
      if (result.take) {
        // The student may have typed something while we were waiting, so join that too
        const now = pack();
        const changed = JSON.stringify(now) !== text;
        if (!unpack(changed ? join(result.take, now) : result.take)) throw simple("Your work from another device doesn't fit in this browser's storage.");
        if (changed) writeNote({ ...readNote(), dirty: true });
        redraw();
      }
      lastText = result.sent || JSON.stringify(pack());
      writeNote({ uid: owner, rev: result.rev, dirty: readNote()?.dirty === true });
      setSaving({ state: "saved", at: Date.now(), problem: "" });
    } catch (error) {
      if (error?.deleted) return await wasDeleted();
      writeNote({ ...note, dirty: true }); // nothing is lost: the next try sends it again
      setSaving({ state: "problem", problem: explain(error) });
    }
  })().finally(() => {
    running = null;
    if (state === "in" && saving.state === "saved" && readNote()?.dirty) later();
  });

  const later = () => {
    if (state !== "in" || timer) return;
    if (saving.state !== "problem") setSaving({ state: "waiting" });
    timer = setTimeout(sync, WAIT);
  };

  // Runs after every change on the site. Also when signed out, so the work goes online next time.
  if (on) MB.store.listen(() => {
    if (replacing) return;
    const note = readNote();
    if (!note) return;
    if (!note.dirty) writeNote({ ...note, dirty: true });
    later();
  });

  // ---------- WHAT THE PAGES CAN USE ----------
  MB.account = {
    on, minimumAge, explain, closedByStudent, checkAge, join, load,
    get state() { return state; },
    get saving() { return saving; },
    get person() {
      return user && {
        email: user.email || "", name: user.displayName || "", confirmed: user.emailVerified,
        google: user.providerData.some((one) => one.providerId === "google.com")
      };
    },
    listen(listener) { listeners.add(listener); return () => listeners.delete(listener); },

    // Called once by app.js. Loads Firebase only when this browser was signed in before.
    start() {
      if (!on) return;
      const comeBack = () => {
        if (state !== "out" || !mayLoad() || !readNote()) return;
        state = "loading";
        load().catch(() => { /* no connection: the site works without it */ });
      };
      comeBack();
      MB.consent.listen(comeBack); // signed in before we asked: go on as soon as they press Allow
      window.addEventListener("online", () => { if (readNote()?.dirty) sync(); });
      // Leaving the page or switching apps: don't wait for the timer
      document.addEventListener("visibilitychange", () => { if (document.hidden && timer) sync(); });
    },

    async withGoogle() {
      await load();
      await fire.signInWithPopup(fire.me, new fire.GoogleAuthProvider());
    },
    async withPassword(email, password) {
      await load();
      await fire.signInWithEmailAndPassword(fire.me, email, password);
    },
    async create(email, password) {
      await load();
      const made = await fire.createUserWithEmailAndPassword(fire.me, email, password);
      await fire.sendEmailVerification(made.user).catch(explain); // the account page can send it again
    },
    async forgot(email) { await load(); await fire.sendPasswordResetEmail(fire.me, email); },
    async confirmAgain() { await fire.sendEmailVerification(user); },
    async lookAgain() { await user.reload(); user = fire.me.currentUser; tell(); },
    // The student doesn't want anything saved in this browser anymore. The account and its online copy stay.
    async leaveBrowser() {
      if (!on || (!readNote() && !loading)) return;
      try { await loading; } catch { /* no connection */ }
      if (user) {
        if (readNote()?.dirty) await sync(); // the newest work goes online first
        await this.signOut({ keep: true });
      }
      writeNote(null);
      state = "out";
      tell();
    },
    saveNow: async () => { await running; await sync(); },
    get unsaved() { return readNote()?.dirty === true; },

    // The copy of the health answers, only for people who asked for it
    health: {
      get on() { return on && MB.config.accounts.healthCopy === true && state === "in" && Boolean(user); },
      get id() { return user?.uid || ""; },
      async read() { const found = await fire.getDoc(healthPlace()); return found.exists() ? found.data() : null; },
      // rev = the version we know. If the database has another one, a different device saved in between, and nothing is overwritten.
      write: (work, rev) => fire.runTransaction(fire.db, async (step) => {
        const found = await step.get(healthPlace()), now = found.exists() ? found.data().rev : 0;
        if (now !== rev) throw Object.assign(new Error("newer"), { newer: true });
        step.set(healthPlace(), { work, rev: now + 1, savedAt: fire.serverTimestamp() });
        return now + 1;
      }),
      remove: () => fire.deleteDoc(healthPlace())
    },

    // keep = false also empties this browser, for computers that other people use
    async signOut({ keep }) {
      leaving = true;
      try {
        await running;
        clearTimeout(timer);
        timer = null;
        await fire.signOut(fire.me);
        user = null;
        state = "out";
        agePassed = false;
        lastText = "";
        if (!keep) { writeNote(null); MB.store.eraseEverything(); }
      } finally { leaving = false; }
      tell();
    },

    // Deletes the online copy first and the account second. The work in this browser stays.
    async remove(password) {
      const proof = password === undefined
        ? () => fire.reauthenticateWithPopup(user, new fire.GoogleAuthProvider())
        : () => fire.reauthenticateWithCredential(user, fire.EmailAuthProvider.credential(user.email, password));
      await proof();
      leaving = true; // no more saving from here on
      try {
        await running;
        clearTimeout(timer);
        timer = null;
        // A copy of the health answers goes first. "permission-denied" means that the new rules aren't published, so there can't be a copy.
        await fire.deleteDoc(healthPlace()).catch((error) => { if (error?.code !== "permission-denied") throw error; });
        await fire.deleteDoc(place());
        await fire.deleteUser(user);
        writeNote(null);
        user = null;
        state = "out";
        agePassed = false;
        lastText = "";
      } finally { leaving = false; }
      tell();
    }
  };
})();
