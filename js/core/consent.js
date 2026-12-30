// consent.js = asks first, saves later. Everything the site wants to keep in the browser goes through here.
//
//   MB.drawers.get("name")          reads something
//   MB.drawers.set("name", "text")  keeps something. Throws an error if the browser's storage is full.
//   MB.drawers.remove("name")
//
// Never use localStorage, sessionStorage or cookies directly in another file. Then the answer would be ignored.
// The question itself is drawn by js/components/consent-bar.js.
window.MB = window.MB || {};

(() => {
  const ANSWER = "mb-okay";       // "yes" after somebody pressed Allow. A "no" isn't saved, because saving it would be saving.
  const memory = new Map();       // the drawers of people who didn't allow it: gone when the page closes
  const listeners = new Set();
  // Browsers can block their storage completely. Then everything stays in the memory.
  const onDisk = () => { try { return Object.keys(localStorage).filter((name) => name.startsWith("mb-")); } catch { return []; } };
  const isAllowed = () => { try { return localStorage.getItem(ANSWER) === "yes"; } catch { return false; } };

  let answer = isAllowed() ? "yes" : ""; // "yes", "no" or "" = not answered yet
  // Somebody who was here before we asked already has work in this browser. Until they answer, we show it, but nothing new is written.
  const wasHereBefore = !answer && onDisk().length > 0;
  const mayWrite = () => answer === "yes";
  const mayRead = () => mayWrite() || (answer === "" && wasHereBefore);

  MB.drawers = {
    get(name) { return memory.has(name) ? memory.get(name) : mayRead() ? localStorage.getItem(name) : null; }, // the memory is newer
    set(name, text) { if (mayWrite()) localStorage.setItem(name, text); else memory.set(name, String(text)); },
    remove(name) { if (mayWrite()) localStorage.removeItem(name); else memory.set(name, null); } // null = removed, also from the browser once they press Allow
  };

  const tell = () => listeners.forEach((listener) => listener());
  MB.consent = {
    get answer() { return answer; },
    get allowed() { return answer === "yes"; },
    get wasHereBefore() { return wasHereBefore; },
    get isSaving() { return mayWrite(); },
    listen(listener) { listeners.add(listener); return () => listeners.delete(listener); },

    // Allow: from now on things are kept, and so is everything this page did before the answer.
    // Gives back false if the browser doesn't let us.
    allow() {
      try {
        localStorage.setItem(ANSWER, "yes");
        for (const [name, text] of memory) if (text === null) localStorage.removeItem(name); else localStorage.setItem(name, text);
      } catch { return false; }
      memory.clear();
      answer = "yes";
      tell();
      return true;
    },

    // No: what this browser has goes into the memory, so the open page still works, and is then deleted from the browser.
    async refuse() {
      await MB.account?.leaveBrowser(); // signs out here. The account and its online copy stay.
      for (const name of onDisk()) {
        if (name !== ANSWER && !memory.has(name)) memory.set(name, localStorage.getItem(name));
        localStorage.removeItem(name);
      }
      // Firebase keeps the sign-in in small databases of its own. If they're still in use, the browser deletes them when the page closes.
      try { ["firebaseLocalStorageDb", "firebase-heartbeat-database"].forEach((name) => indexedDB.deleteDatabase(name)); } catch { /* there were none */ }
      answer = "no";
      tell();
    },

    // For the page "Delete my data": empties this browser completely, also the answer itself.
    // Load the page again afterwards, because the open page still knows things.
    async forgetAll() {
      memory.clear();
      try { onDisk().forEach((name) => localStorage.removeItem(name)); } catch { /* the browser blocks its storage, so there's nothing in it */ }
      try { ["firebaseLocalStorageDb", "firebase-heartbeat-database"].forEach((name) => indexedDB.deleteDatabase(name)); } catch { /* there were none */ }
      answer = "no"; // nothing may be written between now and the new start
    }
  };

  // The answer was changed in another tab
  window.addEventListener("storage", (event) => {
    if (event.key !== ANSWER) return;
    if (event.newValue === "yes") {
      answer = "yes";
      for (const [name, text] of memory) if (text !== null && localStorage.getItem(name) === null) localStorage.setItem(name, text);
      memory.clear();
    } else answer = "no";
    tell();
  });
})();
