// account.js = the Account page: sign in, make an account, see if the work is saved, sign out, delete the account.
// The work behind the buttons is done in js/services/account.js.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;

  // Runs something that takes a moment: the button waits, and a problem appears in plain words
  const run = async (button, problem, work) => {
    problem.textContent = "";
    button.disabled = true;
    try { await work(); return true; } catch (error) {
      if (!MB.account.closedByStudent(error)) problem.textContent = MB.account.explain(error);
    } finally { button.disabled = false; }
  };
  const alertLine = () => el("p", { class: "form-problem", role: "alert" });

  // ==================== SIGNED OUT ====================
  const signedOut = () => {
    const { account } = MB;
    const box = el("section", { class: "panel stack" });
    let making = false; // false = sign in, true = make an account

    const draw = () => {
      const problem = alertLine();
      const email = MB.input({ type: "email", max: 200 });
      const password = MB.input({ type: "password", max: 200 });
      const age = MB.input({ max: 3, inputmode: "numeric" });
      // These words let the browser offer saved passwords
      email.autocomplete = "email";
      password.autocomplete = making ? "new-password" : "current-password";

      const google = MB.button({ label: "Continue with Google", kind: "plain", onclick: () => run(google, problem, () => account.withGoogle()) });
      const go = MB.button({ label: making ? "Make my account" : "Sign in", type: "submit" });
      const form = el("form", { class: "stack", novalidate: true },
        MB.field({ label: "Email", input: email }),
        MB.field({ label: "Password", hint: making ? "At least 8 characters. Don't use one from another site." : null, input: password }),
        making && MB.field({ label: "How old are you?", hint: "We don't save your age.", input: age }),
        problem,
        el("div", { class: "row" }, go,
          !making && MB.button({ label: "I forgot my password", kind: "quiet", onclick: async (event) => {
            const address = email.value.trim();
            if (!address) { problem.textContent = "Type your email first."; return email.focus(); }
            await run(event.currentTarget, problem, async () => {
              await account.forgot(address);
              MB.toast("If there's an account with this email, a message is on its way. Look in your spam folder too.");
            });
          } })));
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const address = email.value.trim();
        if (!address || !password.value) { problem.textContent = "Fill in your email and password."; return; }
        if (making && password.value.length < 8) { problem.textContent = "Use at least 8 characters for your password."; return password.focus(); }
        const wrongAge = making && account.checkAge(age.value);
        if (wrongAge) { problem.textContent = wrongAge; return; }
        run(go, problem, () => (making ? account.create(address, password.value) : account.withPassword(address, password.value)));
      });

      MB.fill(box,
        el("h2", null, making ? "Make an account" : "Sign in"),
        el("div", { class: "row" }, google),
        el("p", { class: "hint" }, "Or use your email:"),
        form,
        el("p", { class: "hint" }, "By making an account you agree to the ", el("a", { href: "#/terms" }, "Terms of Use"), ". What we save is on the ", el("a", { href: "#/privacy" }, "Privacy"), " page. If you're under 18, read them with a parent or guardian."),
        el("p", null, making ? "Already have an account? " : "New here? ",
          MB.button({ label: making ? "Sign in" : "Make an account", kind: "quiet", small: true, onclick: () => { making = !making; draw(); } })));
    };
    draw();
    return box;
  };

  // ==================== SIGNED IN ====================
  const savingWords = ({ state, at, problem }) => ({
    saved: ["circle-check", at ? `Saved online ${MB.timeAgo(at)}.` : "Your work is saved online."],
    waiting: ["clock", "New work. It's saved online in a few seconds."],
    saving: ["clock", "Saving online..."],
    problem: ["circle-alert", problem]
  })[state];

  const leaveAccount = async () => {
    const { account } = MB;
    await account.saveNow();
    const answer = await MB.askForm({
      title: "Sign out", yes: "Sign out",
      fields: [{ name: "after", label: "Your work in this browser", type: "select", value: "keep",
        options: [["keep", "Keep it here (my own device)"], ["remove", "Remove it (other people use this device)"]],
        hint: `${account.unsaved ? "Your newest work isn't online yet, so removing it deletes it for good. " : ""}Chats and your own background are only in this browser. If you remove your work, they're deleted too.` }]
    });
    if (!answer) return;
    if (answer.after === "remove" && account.unsaved && !(await MB.askConfirm({ title: "Delete work that isn't saved online?", text: "Your newest work couldn't be saved online. If you go on, it can't be brought back.", yes: "Delete it and sign out", danger: true }))) return;
    await account.signOut({ keep: answer.after === "keep" });
    MB.backgrounds.show();
    MB.toast("You're signed out");
  };

  const deleteAccount = async (button, problem) => {
    const { account } = MB;
    const { google } = account.person;
    let password;
    if (google) {
      if (!(await MB.askConfirm({ title: "Delete your account?", text: "Your account and the online copy of your work will be deleted for good. The work in this browser stays. Google asks you to sign in once more, to be sure it's you.", yes: "Delete my account", danger: true }))) return;
    } else {
      const answer = await MB.askForm({ title: "Delete your account?", yes: "Delete my account",
        fields: [{ name: "password", label: "Your password", type: "password", required: true, max: 200, hint: "Your account and the online copy of your work will be deleted for good. The work in this browser stays." }] });
      if (!answer) return;
      ({ password } = answer);
    }
    return run(button, problem, async () => { await account.remove(password); MB.toast("Your account was deleted"); });
  };
  MB.deleteAccount = deleteAccount; // the page "Delete my data" uses it too

  // The line for problems comes from the page, so a message survives when this part is drawn again
  const signedIn = (problem) => {
    const { account } = MB, { person } = account;
    const [picture, words] = savingWords(account.saving);
    const act = (settings, work) => { const button = MB.button({ ...settings, onclick: () => run(button, problem, () => work(button)) }); return button; };
    return el("div", { class: "stack-wide" },
      !person.confirmed && el("section", { class: "panel stack" }, el("h2", null, "Confirm your email"),
        el("p", null, `We sent a message to ${person.email}. Press the link in it, so you can get back in if you forget your password. Look in your spam folder too.`),
        el("div", { class: "row" },
          act({ label: "I pressed the link", small: true }, async () => { await account.lookAgain(); if (!account.person.confirmed) problem.textContent = "It isn't confirmed yet. Press the link in the email first."; }),
          act({ label: "Send it again", kind: "plain", small: true }, async () => { await account.confirmAgain(); MB.toast("Sent. It can take a few minutes."); }))),
      el("section", { class: "panel stack" }, el("h2", null, "Your account"),
        el("p", null, "Signed in as ", el("strong", null, person.email || person.name), "."),
        el("p", { class: "ai-state", role: "status" }, icon(picture, 20), el("span", null, words)),
        problem,
        el("div", { class: "row" },
          act({ label: "Save now", icon: "save", kind: "plain" }, () => account.saveNow()),
          act({ label: "Sign out", kind: "plain" }, leaveAccount)),
        el("div", { class: "danger-zone" }, el("p", null, "Delete your account and the online copy of your work."),
          MB.button({ label: "Delete account", icon: "trash-2", kind: "danger", small: true, onclick: (event) => deleteAccount(event.currentTarget, problem) })),
        el("p", { class: "hint" }, el("a", { href: "#/delete-data" }, "Delete everything we have about you"))));
  };

  // ==================== THE PAGE ====================
  MB.pages.account = () => {
    const { account } = MB;
    if (!account.on) return { title: "Account", content: MB.emptyState({ icon: "user", heading: "h1", title: "Accounts aren't open yet", text: "You don't need one. Every lesson works without it, and your work is saved in this browser.", action: MB.button({ label: "Go to the courses", href: "#/courses" }) }) };

    if (!MB.consent.allowed && account.state !== "in" && account.state !== "loading") return { title: "Account", content: [
      MB.pageHeader({ title: "Account", text: "Keep your progress and projects, and go on with them on any device." }), MB.consentNeeded()] };

    const place = el("div", { class: "stack-wide" });
    const problem = alertLine();
    let shown = "";
    const draw = () => {
      // While somebody types in the sign-in form, don't draw it again
      const now = account.state;
      if (now === shown && now !== "in") return;
      shown = now;
      MB.fill(place, now === "in" ? signedIn(problem) : now === "loading" ? el("section", { class: "panel loading" }, el("p", { role: "status" }, "Getting your account...")) : signedOut());
    };
    draw();
    const stop = account.listen(draw);
    // Get Firebase ready now. Browsers block the Google window if it opens too long after the click.
    account.load().catch(() => { /* the buttons try again and show the problem */ });

    return {
      title: "Account", leave: stop,
      content: [
        MB.pageHeader({ title: "Account", text: "Keep your progress and projects, and go on with them on any device." }),
        el("div", { class: "columns columns-even" }, place,
          el("section", { class: "panel panel-grey stack" }, el("h2", null, "Good to know"),
            el("ul", { class: "why-list" },
              el("li", null, el("strong", null, "You don't need an account. "), "Every lesson works without one."),
              el("li", null, el("strong", null, "Saved online: "), "your name, progress, notes, projects, prompts and certificates."),
              el("li", null, el("strong", null, "Only in this browser: "), "your chats, background and settings."),
              el("li", null, el("strong", null, "You can leave at any time. "), "Deleting your account also deletes the online copy. ", el("a", { href: "#/privacy" }, "More about privacy"), ". ", el("a", { href: "#/delete-data" }, "Delete my data")))))
      ]
    };
  };
})();
