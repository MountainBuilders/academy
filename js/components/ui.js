// ui.js = the reusable pieces: buttons, progress bars, pop-up windows and so on.
// Every page builds itself from these, which is why the whole site looks the same.
// To restyle all buttons, change css/components.css once.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;

  // ---------- BUTTONS ----------
  // kind: "main" = black, for the most important action
  //       "plain" = white with a black edge      "quiet" = text only
  // With href it becomes a link that looks like a button.
  MB.button = ({ label, icon: picture, after, kind = "main", href, small, iconOnly, disabled, type = "button", title, ...rest }) => {
    const settings = {
      ...rest,
      class: ["button", `button-${kind}`, small && "button-small", iconOnly && "button-icon", rest.class].filter(Boolean).join(" "),
      title: title || (iconOnly ? label : null)
    };
    const inside = [
      picture && icon(picture, small || iconOnly ? 17 : 19),
      el("span", { class: iconOnly ? "only-for-screen-readers" : null }, label),
      after && icon(after, 18)
    ];
    return href ? el("a", { ...settings, href }, inside) : el("button", { ...settings, type, disabled }, inside);
  };

  // ---------- EMAIL TO THE TEAM ----------
  // Buttons that open an email with everything filled in. The student still presses send.
  // The address is "email" in js/config.js. text = the message, or a function that makes it when somebody clicks.
  // Gmail opens in a new tab. "Other email app" is for phones and for people who don't use Gmail.
  MB.mailButtons = ({ subject, text, small }) => {
    const to = MB.config.email;
    const message = () => (typeof text === "function" ? text() : text);
    const safe = (words) => encodeURIComponent(words.replace(/\n/g, "\r\n")); // so spaces, & and new lines survive in a link
    const copy = async () => {
      const worked = await MB.copyText(`To: ${to}\nSubject: ${subject}\n\n${message()}`);
      MB.toast(worked ? `Copied. Paste it into an email to ${to}.` : `It couldn't be copied. Write to ${to}.`, worked ? "good" : "bad");
    };
    return el("div", { class: "stack" },
      el("div", { class: "row" },
        MB.button({ label: "Write in Gmail", icon: "send", small, onclick: () => window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${safe(subject)}&body=${safe(message())}`, "_blank", "noopener") }),
        MB.button({ label: "Other email app", kind: "plain", small, onclick: () => { location.href = `mailto:${to}?subject=${safe(subject)}&body=${safe(message())}`; } }),
        MB.button({ label: "Copy the message", icon: "copy", kind: "plain", small, onclick: copy })),
      el("p", { class: "hint" }, "It goes to ", el("strong", null, to), `. If you're under ${MB.config.accounts.minimumAge}, let a parent or guardian write for you.`));
  };

  // ---------- SOCIAL MEDIA ----------
  // The links are in js/config.js. They open in a new tab.
  MB.socialLinks = () => MB.config.socials.map(([picture, name, href]) => MB.button({ label: name, icon: picture, kind: "plain", small: true, href, target: "_blank", rel: "noopener" }));

  // ---------- PAGE PARTS ----------
  // The small path above a title:  Courses / Programming / Python Foundations
  MB.crumbs = (steps) => el("nav", { class: "crumbs", "aria-label": "You are here" },
    el("ol", null, steps.map(([words, href]) => el("li", null, href ? el("a", { href }, words) : el("span", { "aria-current": "page" }, words)))));

  // The panel with the title at the top of every page
  MB.pageHeader = ({ title, text, crumbs, actions, extra }) => el("header", { class: "panel page-header" },
    crumbs && MB.crumbs(crumbs),
    el("div", { class: "page-header-row" },
      el("div", null, el("h1", null, title), text && el("p", { class: "lead" }, text)),
      actions && el("div", { class: "row" }, actions)),
    extra);

  // A bar that fills up. The words are for screen readers.
  MB.progressBar = ({ done, total, label }) => el("div", {
    class: "progress", role: "progressbar", "aria-label": label,
    "aria-valuemin": 0, "aria-valuemax": total, "aria-valuenow": done, "aria-valuetext": `${done} of ${total}`
  }, el("div", { class: "progress-fill", style: `width:${total ? (100 * done) / total : 0}%` }));

  // Shown when there is nothing to show yet, with a way to get started
  MB.emptyState = ({ icon: picture, title, text, action, heading = "h2" }) => el("div", { class: "panel empty" },
    icon(picture, 32), el(heading, null, title), el("p", null, text), action);

  // One thing on a list that can be finished
  MB.tick = (done, label = done ? "Finished" : "Not finished yet") => el("span", { class: done ? "tick tick-done" : "tick" },
    done && icon("check", 13), el("span", { class: "only-for-screen-readers" }, label));

  // ---------- SHORT MESSAGES ----------
  // A small message in the corner that goes away by itself. tone "bad" stays longer.
  MB.toast = (message, tone = "good") => {
    const note = el("div", { class: `toast toast-${tone}` }, icon(tone === "bad" ? "circle-alert" : "check", 18), el("span", null, message));
    document.getElementById("toasts").append(note);
    setTimeout(() => {
      note.classList.add("toast-leaving"); // fades out first, see css/components.css
      setTimeout(() => note.remove(), 200);
    }, tone === "bad" ? 9000 : 3500);
  };

  // Lets something new slide in softly, for example after switching a tab
  MB.arrive = (node) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    node.animate?.([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 200, easing: "ease-out" });
  };

  // ---------- POP-UP WINDOWS ----------
  // Both give back a promise, so a page can wait for the answer:
  //   if (await MB.askConfirm({ ... })) deleteIt();
  let dialogNumber = 0;
  const openDialog = (title, makeForm) => new Promise((resolve) => {
    const id = `dialog-${++dialogNumber}`;
    const dialog = el("dialog", { class: "dialog", "aria-labelledby": id });
    let answer = null;
    const finish = (value) => { answer = value; dialog.close(); };
    dialog.append(el("h2", { id }, title), makeForm(finish));
    dialog.addEventListener("close", () => { // also runs for the Esc key
      resolve(answer);
      setTimeout(() => dialog.remove(), 200); // the page goes on at once, while the window fades out
    });
    document.body.append(dialog);
    dialog.showModal();
  });

  MB.askConfirm = async ({ title, text, yes, danger }) => (await openDialog(title, (finish) => el("div", { class: "stack" },
    el("p", null, text),
    el("div", { class: "row row-end" },
      MB.button({ label: "Cancel", kind: "plain", onclick: () => finish(false) }),
      MB.button({ label: yes, kind: danger ? "danger" : "main", onclick: () => finish(true) }))))) === true;

  // fields: [{ name, label, type, value, options, hint, required, max }]
  // check(values) may give back a sentence that says what is wrong
  MB.askForm = ({ title, fields, yes, check }) => openDialog(title, (finish) => {
    const problem = el("p", { class: "form-problem", role: "alert" });
    const inputs = {};
    const form = el("form", { class: "stack", novalidate: true },
      fields.map((field) => {
        const input = inputs[field.name] = MB.input(field);
        return MB.field({ label: field.label, hint: field.hint, input });
      }),
      problem,
      el("div", { class: "row row-end" },
        MB.button({ label: "Cancel", kind: "plain", onclick: () => finish(null) }),
        MB.button({ label: yes, type: "submit" })));
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const values = Object.fromEntries(Object.entries(inputs).map(([name, input]) => [name, input.value.trim()]));
      const empty = fields.find((field) => field.required && !values[field.name]);
      const wrong = empty ? `Fill in "${empty.label}".` : check?.(values);
      if (!wrong) return finish(values);
      problem.textContent = wrong;
      (inputs[empty?.name] || inputs[fields[0].name]).focus();
    });
    return form;
  });

  // ---------- FORMS ----------
  MB.input = ({ type = "text", value = "", options, max, rows = 3, ...rest }) => {
    delete rest.label; delete rest.hint; delete rest.required;
    if (type === "select") return el("select", { ...rest, value }, options.map(([id, words]) => el("option", { value: id }, words)));
    if (type === "textarea") return el("textarea", { ...rest, rows, maxlength: max, value });
    // "max" is the most letters in a text box, but the highest number on a slider
    const limit = type === "range" ? { max } : { maxlength: max };
    return el("input", { ...rest, ...limit, type, value, autocomplete: "off" });
  };

  // A label, its box, and an optional hint below
  let fieldNumber = 0;
  MB.field = ({ label, hint, input }) => {
    const id = input.id || `field-${++fieldNumber}`;
    input.id = id;
    if (hint) input.setAttribute("aria-describedby", `${id}-hint`);
    return el("div", { class: "field" }, el("label", { for: id }, label), input, hint && el("p", { class: "hint", id: `${id}-hint` }, hint));
  };

  // ---------- CODE THAT CAN BE COPIED ----------
  const languageNames = { python: "Python", py: "Python", javascript: "JavaScript", js: "JavaScript", html: "HTML", css: "CSS", json: "JSON", arduino: "Arduino (C++)", ino: "Arduino (C++)", cpp: "C++", prompt: "Prompt" };

  MB.codeBlock = ({ code, language = "", title }) => {
    const copy = MB.button({
      label: "Copy", icon: "copy", kind: "quiet", small: true,
      onclick: async () => {
        const words = copy.querySelector("span");
        words.textContent = (await MB.copyText(code)) ? "Copied" : "Select the text to copy it";
        setTimeout(() => { words.textContent = "Copy"; }, 2000);
      }
    });
    const body = el("code", { class: "cm-s-academy-light" });
    CodeMirror.runMode(code.replace(/\n$/, ""), MB.modeFor(language), body); // adds the colors
    // Prompts are sentences, so their lines may wrap
    return el("figure", { class: language === "prompt" ? "code-block code-block-words" : "code-block" },
      el("figcaption", null, el("span", null, title || languageNames[language.toLowerCase()] || "Text"), copy),
      el("pre", { tabindex: 0 }, body));
  };
})();
