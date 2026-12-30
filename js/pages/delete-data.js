// delete-data.js = the page "Delete my data" (#/delete-data).
// Everything we may have about somebody, in one place, with a way to delete it:
//   1. this device      one button, done at once
//   2. the account      one button, done at once (the work is in js/services/account.js)
//   3. emails, Discord  only a person can delete those, so the page writes the email for you
// What YOU have to do when such an email arrives is in DELETE-DATA.md.
window.MB = window.MB || {};

(() => {
  const { el } = MB;
  const out = (href, words) => el("a", { href, target: "_blank", rel: "noopener" }, words);
  const part = (title, ...inside) => el("section", { class: "panel stack" }, el("h2", null, title), inside);

  // ==================== THIS DEVICE ====================
  // Empties this browser completely, then loads the page again, so nothing is left in the memory either
  const emptyDevice = async () => {
    if (MB.account.state === "in") await MB.account.signOut({ keep: false });
    await MB.consent.forgetAll();
    location.hash = "#/delete-data/done";
    location.reload();
  };

  const devicePart = () => {
    const signedIn = MB.account.state === "in";
    return part("1. On this device",
      el("p", null, "Your name, progress, notes, projects, chats, certificates, fitness plan, background, settings and sign-in."),
      signedIn && el("p", null, "You're signed in. This button signs you out here, but your account and its online copy stay. Delete the account first (number 2) if you want that gone too."),
      el("div", { class: "row" },
        MB.button({ label: "Download a backup first", icon: "download", kind: "plain", onclick: MB.downloadBackup }),
        MB.button({ label: "Delete it from this device", icon: "trash-2", kind: "danger", onclick: async () => {
          const sure = await MB.askConfirm({ title: "Delete everything on this device?", yes: "Delete it", danger: true,
            text: `Everything this site saved in this browser will be deleted for good.${signedIn && MB.account.unsaved ? " Your newest work isn't saved online yet, so it will be lost." : ""} Without a backup, it can't be brought back.` });
          if (sure) await emptyDevice();
        } })),
      el("p", { class: "hint" }, "Do this on every device and in every browser you used. We can't do it for you, because we can't see what's in your browser. Backup files you downloaded are yours to delete."));
  };

  // ==================== THE ACCOUNT ====================
  const accountPart = () => {
    const place = el("div", { class: "stack" }), problem = el("p", { class: "form-problem", role: "alert" });
    const draw = () => {
      const { state, person } = MB.account;
      MB.fill(place,
        state === "loading" ? el("p", { role: "status" }, "Getting your account...")
        : state === "in" ? [
          el("p", null, "Signed in as ", el("strong", null, person.email || person.name), "."),
          el("div", { class: "row" }, MB.button({ label: "Delete my account", icon: "trash-2", kind: "danger", onclick: async (event) => {
            await MB.deleteAccount(event.currentTarget, problem); // asks first, and shows a problem in plain words
          } }))]
        : [
          el("p", null, "You're not signed in here. Sign in first, then come back to this page. If you never made an account, there's nothing to delete."),
          el("div", { class: "row" }, MB.button({ label: "Go to the Account page", kind: "plain", href: "#/account" })),
          el("p", { class: "hint" }, "You can't sign in anymore? Use the email below, and we delete the account for you.")]);
    };
    draw();
    return { stop: MB.account.listen(draw), node: part("2. Your account",
      el("p", null, "Your email address and the online copy of your work, with the copy of your health answers if you ever made one. The Account page and this button do the same."), place, problem,
      el("p", { class: "hint" }, "It's gone from the site at once. Google says that it can take up to 180 days until your sign-in has also left its backups. ", out("https://firebase.google.com/support/privacy", "Google's page"), " has it in the table \"Examples of end-user data processed by Firebase\"."))};
  };

  // ==================== EMAILS AND DISCORD ====================
  const askPart = (forChild) => {
    const tick = (words, on = true) => { const box = el("input", { type: "checkbox", checked: on }); return { box, node: el("label", { class: "fit-check" }, box, el("span", null, words)) }; };
    const who = MB.input({ type: "select", value: forChild ? "child" : "me", options: [["me", "Me"], ["child", "My child (I'm the parent or guardian)"]] });
    const mail = tick("The emails to you, with everything attached to them");
    const account = tick("The account and its online copy", forChild);
    const discord = tick("What your Discord bot saved, and the tickets and tasks on your server", false);
    const address = MB.input({ max: 200, type: "email" }), name = MB.input({ max: 100 });
    const discordFields = el("div", { class: "stack", hidden: true }, MB.field({ label: "Discord user name or ID", input: name,
      hint: "With the ID (a long number), we find everything. In Discord, press the person's picture and choose \"Copy User ID\"." }),
      el("p", { class: "hint" }, "No \"Copy User ID\" there? Switch on Developer Mode first. ", out("https://support.discord.com/hc/en-us/articles/206346498-Where-can-I-find-my-User-Server-Message-ID", "Discord shows how")));
    discord.box.addEventListener("change", () => { discordFields.hidden = !discord.box.checked; });

    // The email. It asks for nothing we don't need, so there's no line for a real name or an age.
    const text = () => {
      const child = who.value === "child", wanted = [mail, account, discord].filter((one) => one.box.checked);
      return [
        "Hello Mountain Builders,", "",
        child ? "I'm the parent or guardian of a child who used your site or server. Please delete what you have about my child:" : "Please delete what you have about me:",
        ...(wanted.length ? wanted : [mail, account, discord]).map((one) => `- ${one.node.textContent}`), "",
        address.value.trim() && `Email address that was used: ${address.value.trim()}`,
        discord.box.checked && `Discord user name or ID: ${name.value.trim() || "(please fill in)"}`,
        child && "Please also tell me what you had about my child.", "",
        "Please write back when it's done, and then delete this email too.", "", "Thank you"
      ].filter((line) => line !== false).join("\n").replace(/\n{3,}/g, "\n\n");
    };
    return part("3. Emails and Discord",
      el("p", null, "We have to delete these by hand, so we need an email from you. Choose what you want, and the page writes it. Read it before you send it."),
      MB.field({ label: "Whose data is it?", input: who }),
      el("div", { class: "stack" }, el("p", null, el("strong", null, "What should we delete?")), mail.node, account.node, discord.node),
      MB.field({ label: "Email address that was used (you can leave it empty)", input: address, hint: "Write from this address if you can. Then we know that it really belongs to you or your child." }),
      discordFields,
      MB.mailButtons({ subject: "Please delete my data", text }),
      el("p", null, `We answer as soon as we can, at the latest after ${MB.config.deleteDays} days.`),
      el("p", { class: "hint" }, "Messages, comments and likes on Discord, YouTube and Instagram are in your account there. You can delete those yourself in each app."));
  };

  // ==================== CHILDREN AND PARENTS ====================
  const childPart = () => {
    const age = MB.config.accounts.minimumAge;
    return part("For parents and guardians",
      el("p", null, `Accounts and emails to us are only for people aged ${age} or older. If your child gave us something anyway, we want to delete it. You don't need to explain why.`),
      el("ul", { class: "why-list" },
        el("li", null, "Press the first button on each device your child uses. That deletes the lessons, projects and fitness answers there."),
        el("li", null, "Is there an account? If you know the password, delete it with number 2. If you don't, tick it in number 3."),
        el("li", null, "Did your child write to us, or open a ticket on Discord? Use number 3 and choose \"My child\". We delete it, and tell you what it was.")),
      el("p", null, `If we find out by ourselves that somebody is younger than ${age}, we delete what we have and tell a parent, if we have a way to reach one. We don't ask a child for a parent's address.`),
      el("p", null, el("strong", null, `Are you younger than ${age}? `), "You can press the first button yourself. For the rest, read this page together with a parent and let them write."));
  };

  // ==================== THE PAGE ====================
  MB.pages.deleteData = ({ part: step }) => {
    const account = MB.account.on ? accountPart() : null;
    return {
      title: "Delete my data", leave: () => account?.stop(),
      content: [
        MB.pageHeader({ title: "Delete my data", text: "Everything we may have about you or your child, and how to get rid of it." }),
        step === "done" && el("div", { class: "panel stack", role: "status" }, el("h2", null, "This browser is empty again"), el("p", null, "Everything this site saved here was deleted. That's also why the question at the bottom of the page is back.")),
        devicePart(), account?.node, askPart(step === "child"), childPart(),
        part("What is where", el("p", null, "The ", el("a", { href: "#/privacy" }, "Privacy page"), " lists everything we save and who else is involved."))
      ]
    };
  };
})();
