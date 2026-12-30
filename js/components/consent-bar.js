// consent-bar.js = the question at the bottom of the page: may this site save things in your browser?
// It stays until somebody answers. What the answer does is in js/core/consent.js.
// Both buttons look the same on purpose, so nobody is pushed towards one of them.
window.MB = window.MB || {};

(() => {
  const { el } = MB;
  const showsSaving = ["account", "settings", "privacy"]; // these pages look different after an answer
  const redraw = () => { if (showsSaving.includes(document.body.dataset.page)) MB.refresh(); };

  const allow = () => {
    if (!MB.consent.allow()) return MB.toast("Your browser blocks saving. Look in its privacy settings.", "bad");
    MB.toast("Okay, your work is saved in this browser.");
    redraw();
  };
  const refuse = async () => {
    const hasOldWork = MB.consent.answer === "" && MB.consent.wasHereBefore;
    if ((MB.consent.isSaving || hasOldWork) && !(await MB.askConfirm({
      title: "Stop saving in this browser?", yes: "Stop and delete", danger: true,
      text: "Your saved work is deleted from this browser, and you're signed out here. You can go on until you close or reload this page. To keep your work, cancel and download a backup in Settings first."
    }))) return;
    await MB.consent.refuse();
    MB.toast("Okay, nothing is saved in this browser.");
    redraw();
  };

  // ---------- THE BAR ----------
  const bar = document.getElementById("consent");
  const draw = () => {
    const isAsking = MB.consent.answer === "";
    document.body.classList.toggle("is-asking", isAsking);
    bar.hidden = !isAsking;
    MB.fill(bar, isAsking && [
      el("div", { class: "consent-words" },
        el("h2", { id: "consent-title" }, "May this site save data in your browser?"),
        el("p", null, "This is for cookies, cached files and your work: progress, projects, settings and signing in. We don't use it for ads or tracking. ", el("a", { href: "#/privacy" }, "What we save")),
        el("p", null, MB.consent.wasHereBefore ? "You already have work saved here from before. If you say no, it's deleted from this browser." : "If you say no, you can still use the lessons, but your work is gone when you close or reload the page.")),
      el("div", { class: "row" }, MB.button({ label: "Allow", onclick: allow }), MB.button({ label: "No thanks", onclick: refuse }))
    ]);
  };
  MB.consent.listen(draw);
  draw();

  // ---------- CHANGING YOUR MIND ----------
  // For the Settings page
  MB.consentPanel = () => {
    const { answer } = MB.consent;
    return el("section", { class: "panel stack" }, el("h2", null, "Saving in this browser"),
      el("p", null, answer === "yes" ? "You allowed this site to save your work, settings and sign-in in this browser."
        : answer === "no" ? "Nothing is saved. Your work is gone when you close or reload the page." : "You haven't answered yet. The question is at the bottom of the page."),
      el("div", { class: "row" }, answer === "yes" ? MB.button({ label: "Stop saving", kind: "plain", onclick: refuse }) : MB.button({ label: "Allow saving", kind: "plain", onclick: allow })));
  };
  // For the Account page: signing in has to save something, so it waits for the answer
  MB.consentNeeded = () => el("section", { class: "panel stack" }, el("h2", null, "Signing in needs your okay"),
    el("p", null, "To keep you signed in, Google and this site save data in your browser. Allow it first, then you can sign in."),
    el("div", { class: "row" }, MB.button({ label: "Allow saving", onclick: allow })));
})();
