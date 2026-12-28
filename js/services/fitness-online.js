// fitness-online.js = an extra copy of the health answers in somebody's account, if they want one.
//
// Normally these answers never leave the browser. The copy exists only when all of this is true:
//   1. healthCopy in js/config.js is true (switch it on only after the new firestore.rules are published, see ACCOUNTS.md)
//   2. the person is signed in and 18 or older
//   3. the person switched it on under "My answers", where it says who could open it
// The copy has its own document, students/<id>/private/health, so it never mixes with the course progress.
window.MB = window.MB || {};

(() => {
  const NOTE = "mb-fitness-online"; // { id: whose copy it is, rev: the version we last saw }
  const readNote = () => { try { return JSON.parse(localStorage.getItem(NOTE)) || {}; } catch { return {}; } };
  const writeNote = (note) => { try { if (note) localStorage.setItem(NOTE, JSON.stringify(note)); else localStorage.removeItem(NOTE); } catch { /* storage is blocked */ } };
  const mine = () => MB.account.health.id && readNote().id === MB.account.health.id;
  let status = "saved", problem = "", timer = null; // status: "saved", "waiting", "newer" (another device saved something) or "problem"

  const send = async (state) => {
    clearTimeout(timer); timer = null;
    try {
      const rev = await MB.account.health.write(JSON.stringify(state), mine() ? readNote().rev : 0);
      writeNote({ id: MB.account.health.id, rev }); status = "saved"; problem = "";
    } catch (error) {
      status = error.newer ? "newer" : "problem";
      problem = error.newer ? "Another device saved a newer plan in your account." : MB.account.explain(error);
    }
    return status === "saved";
  };

  MB.fitnessOnline = {
    get status() { return status; },
    get problem() { return problem; },
    get possible() { return MB.account.health.on; },
    allowed: (state) => MB.account.health.on && state.answers.age >= 18,

    // Called after every change of the plan. Waits a moment, so many quick clicks become one save.
    changed(state) {
      if (!state.online || !this.allowed(state) || !mine() || status === "newer") return;
      status = "waiting"; clearTimeout(timer); timer = setTimeout(() => send(MB.fitness.load() || state), 5000);
    },
    async start(state) { // the first copy
      if (!this.allowed(state)) return false;
      if (await MB.account.health.read()) { status = "newer"; problem = "There's already a plan in your account."; return false; }
      writeNote({ id: MB.account.health.id, rev: 0 });
      return send({ ...state, online: true });
    },
    async replaceOnline(state) { // the plan in this browser wins
      const found = await MB.account.health.read();
      writeNote({ id: MB.account.health.id, rev: found?.rev || 0 });
      return send({ ...state, online: true });
    },
    async take() { // the plan in the account wins. Gives back the plan, or null when there is none.
      const found = await MB.account.health.read(), state = found && MB.fitness.tidy(JSON.parse(found.work));
      if (!state) return null;
      writeNote({ id: MB.account.health.id, rev: found.rev }); status = "saved"; problem = "";
      return { ...state, online: true };
    },
    async remove() { clearTimeout(timer); timer = null; await MB.account.health.remove(); writeNote(null); status = "saved"; },
    forget() { clearTimeout(timer); timer = null; writeNote(null); status = "saved"; problem = ""; } // only the note in this browser
  };
})();
