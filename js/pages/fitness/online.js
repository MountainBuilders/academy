// online.js = the part "Copy in your account" under "My answers" in Health and Fitness. The work is done in js/services/fitness-online.js.
// It's hidden while healthCopy in js/config.js is false.
window.MB = window.MB || {};

(() => {
  const { el } = MB, F = MB.fitness, fit = MB.fit;
  const trying = async (work) => { try { return await work(); } catch (error) { MB.toast(MB.account.explain(error), "bad"); return undefined; } };

  // Deletes the copy in the account. False = it didn't work, so the plan in this browser stays too.
  fit.forgetOnline = async () => {
    if (!MB.fitnessOnline.possible) { MB.toast("Sign in first, so the copy in your account can be deleted too.", "bad"); return false; }
    return (await trying(async () => { await MB.fitnessOnline.remove(); return true; })) === true;
  };

  fit.online = (state) => {
    const online = MB.fitnessOnline;
    if (!online.possible) return null;
    const take = async () => { const found = await trying(async () => (await online.take()) || "none"); if (!found) return; if (found === "none") return MB.toast("There's no plan in your account.", "bad"); F.save(found); MB.go("#/fitness"); MB.toast("Your plan is here"); };
    if (!state) return fit.part("Do you have a plan in your account?", el("p", null, "If you switched on the copy on another device, you can get it here."), el("div", { class: "row" }, MB.button({ label: "Get my plan", icon: "download", kind: "plain", onclick: take })));
    if (state.answers.age < 18) return null;
    if (state.online) return fit.part("Copy in your account: on", online.problem && el("p", { class: "form-problem" }, online.problem),
      online.status === "newer" ? el("div", { class: "row" }, MB.button({ label: "Use the plan from my account", kind: "plain", onclick: take }), MB.button({ label: "Keep the plan in this browser", kind: "plain", onclick: async () => { if (await trying(() => online.replaceOnline(state))) { MB.toast("Saved in your account"); MB.refresh(); } } })) : el("p", null, "Changes are saved in your account a few seconds later."),
      el("div", { class: "row" }, MB.button({ label: "Switch off and delete the copy", icon: "trash-2", kind: "danger", small: true, onclick: async () => { if (!(await fit.forgetOnline())) return; state.online = false; F.save(state); MB.refresh(); MB.toast("The copy in your account was deleted"); } })));
    return fit.part("Copy in your account: off", el("p", null, "Your answers are only in this browser. If you want them on another device too, you can save a copy in your account."),
      el("p", null, "Nobody else who uses the site can see it. The people who run Mountain Builders could open it in the database, and Google stores it for them. It includes your health answers, height and weight, food and check-ins."),
      online.status === "newer" && el("p", { class: "form-problem" }, online.problem),
      el("div", { class: "row" }, online.status === "newer" && MB.button({ label: "Use the plan from my account", kind: "plain", onclick: take }), MB.button({ label: "Save a copy in my account", icon: "upload", kind: "plain", onclick: async () => {
        if (!(await MB.askConfirm({ title: "Save health answers in your account?", text: "The copy includes your age, health answers, height and weight, food and check-ins. The people who run Mountain Builders could open it. You can delete it at any time.", yes: "Yes, save a copy" }))) return;
        const ok = await trying(() => (online.status === "newer" ? online.replaceOnline(state) : online.start(state)));
        if (ok) { state.online = true; F.save(state); MB.toast("Saved in your account"); } else MB.toast(online.problem || "It couldn't be saved.", "bad");
        MB.refresh();
      } })));
  };
})();
