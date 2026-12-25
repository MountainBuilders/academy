// certificates.js = the end of a course: the final project with its review, the certificate,
// and the page where a certificate number can be looked up.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;

  // ==================== THE FINAL PROJECT OF A COURSE ====================
  MB.pages.final = ({ courseId }) => {
    const course = MB.findCourse(courseId);
    const final = course && MB.grades.finalOf(course);
    if (!final) return MB.pages.missing();
    const mine = MB.grades.finalProject(course);
    const saved = MB.grades.review(course);
    const list = (points, picture = "check") => el("ul", { class: "goals" }, points.map((point) => el("li", null, icon(picture, 17), el("span", null, MB.inline(point)))));

    // ---------- the review ----------
    // The student (or somebody they ask) gives 0 to 3 points for each criterion
    const points = final.criteria.map((_, i) => saved?.points[i] ?? null);
    const total = el("p", { class: "hint", role: "status" });
    const rows = final.criteria.map(([name, text], i) => {
      const buttons = MB.reviewLevels.map((level, value) => el("button", { type: "button", onclick: () => { points[i] = value; draw(); } }, level));
      const draw = () => { buttons.forEach((button, value) => button.setAttribute("aria-pressed", String(points[i] === value))); drawState(); };
      return { draw, node: el("li", null, el("div", null, el("strong", null, name), el("p", null, text)), el("div", { class: "segments", role: "group", "aria-label": name }, buttons)) };
    });
    const by = MB.input({ type: "select", value: saved?.by || "self", options: [["self", "I reviewed it myself"], ["other", "Somebody else reviewed it with me"]] });
    const feedback = MB.input({ type: "textarea", rows: 4, max: 3000, value: saved?.feedback || "", oninput: () => drawState() });
    const save = MB.button({
      label: saved ? "Save the new review" : "Save review", icon: "check",
      onclick: () => {
        MB.grades.saveReview(course, { points: [...points], feedback: feedback.value.trim(), by: by.value });
        MB.toast("Review saved");
        MB.certificates.issue(course); // makes the certificate if this was the last missing part
        MB.go(`#/course/${courseId}`);
      }
    });
    const drawState = () => {
      const words = (feedback.value.match(/\S+/g) || []).length;
      const rated = points.filter((point) => point !== null).length;
      save.disabled = rated < points.length || words < 15;
      const sum = points.reduce((all, point) => all + (point || 0), 0);
      total.textContent = rated < points.length ? `${rated} of ${points.length} points rated.`
        : words < 15 ? "Now write at least 15 words of feedback."
        : `${sum} of ${points.length * (MB.reviewLevels.length - 1)} points.`;
    };
    rows.forEach((row) => row.draw());

    return {
      title: final.title,
      content: [
        MB.pageHeader({
          title: final.title, text: final.brief,
          crumbs: [["Courses", "#/courses"], [course.title, `#/course/${courseId}`], ["Final project"]],
          actions: mine ? MB.button({ label: mine.completedAt ? "Open project" : "Continue project", href: `#/projects/${mine.id}` })
            : MB.button({
              label: "Start the final project", icon: "plus",
              onclick: () => MB.go(`#/projects/${MB.projects.create({ name: final.title, description: final.brief, category: course.category, kind: final.kind || "general", steps: final.steps, lesson: { courseId, lessonId: MB.grades.FINAL } }).id}`)
            })
        }),
        el("div", { class: "columns" },
          el("div", { class: "stack-wide" },
            el("section", { class: "panel" }, el("h2", null, "Steps"), el("ol", { class: "build-steps" }, final.steps.map((step) => el("li", null, MB.inline(step))))),
            el("section", { class: "panel" }, el("h2", null, "Review"),
              mine?.completedAt ? [
                el("p", null, "Look at your project as if it were somebody else's. Better still, ask a person who knows the subject to do this with you. No teacher checks this review, so it's only worth something if it's honest."),
                el("ul", { class: "review" }, rows.map((row) => row.node)),
                el("div", { class: "stack" },
                  MB.field({ label: "Who reviewed it?", input: by }),
                  MB.field({ label: "Feedback", hint: "What works well? What is the next thing to improve?", input: feedback }),
                  el("div", { class: "row" }, save, total))
              ] : [
                el("p", null, "When you've marked the project as complete, you can review it here. These are the points it is judged by:"),
                el("ul", { class: "goals review-points" }, final.criteria.map(([name, text]) => el("li", null, icon("target", 17), el("span", null, el("strong", null, `${name}. `), text))))
              ])),
          el("div", { class: "stack-wide" },
            el("section", { class: "panel panel-grey" }, el("h2", null, "What it needs"), list(final.needs)),
            el("section", { class: "panel" }, el("h2", null, "What you hand in"), list(final.hand, "folder"),
              el("p", { class: "hint hand-in" }, "Keep it in your project, or save a link to it there."))))
      ]
    };
  };

  // ==================== ONE CERTIFICATE ====================
  MB.pages.certificate = ({ certificateId }) => {
    const certificate = MB.certificates.find(certificateId);
    if (!certificate) return MB.pages.missing();
    const date = MB.certificateFile.longDate(certificate.at);
    const place = el("div", { class: "panel certificate" }, el("p", { class: "hint" }, "Drawing the certificate..."));
    const subject = MB.certificates.titleOf(certificate);
    const words = `Certificate of completion for ${certificate.name}. ${certificate.level ? "Level" : "Course"}: ${subject}. Completed on ${date}. Number ${certificate.id}. Signed by Adrian Lopez, Founder, Mountain Builders.`;
    const share = async () => {
      const text = `I completed ${certificate.level ? "" : "the course "}"${subject}" at Mountain Builders Academy on ${date}. Certificate number: ${certificate.id}`;
      MB.toast((await MB.copyText(text)) ? "Text copied. Paste it wherever you want to share it, and add the PDF." : "Copying didn't work", "good");
    };
    return {
      title: `Certificate: ${subject}`,
      content: [
        MB.pageHeader({
          title: "Your certificate", text: subject, crumbs: [["Skill profile", "#/profile"], ["Certificate"]],
          actions: [
            MB.button({ label: "Download PDF", icon: "download", onclick: () => MB.certificateFile.download(certificate) }),
            MB.button({ label: "Copy text to share", icon: "copy", kind: "plain", onclick: share })
          ]
        }),
        place,
        el("section", { class: "panel stack" }, el("h2", null, "Send it to Mountain Builders"),
          el("p", null, "Download the PDF first, then start the email and attach the PDF yourself. A website can't attach files for you."),
          MB.mailButtons({ subject: `My certificate: ${subject}`, text: `Hi Mountain Builders,\n\nI finished ${certificate.level ? "" : "the course "}"${subject}" on ${date}.\nCertificate number: ${certificate.id}\n\nThe PDF is attached.` }),
          el("p", { class: "hint" }, "Your certificate shows your name. If you're under 18, ask a parent or guardian before you send it.")),
        el("div", { class: "panel panel-grey" }, el("p", null, `It shows that you completed the ${certificate.level ? "level" : "course"}. It isn't an accredited professional qualification. `,
          el("a", { href: `#/verify/${certificate.id}` }, "Look up this number")))
      ],
      ready: () => MB.certificateFile.draw(certificate).then((canvas) => {
        canvas.setAttribute("role", "img");
        canvas.setAttribute("aria-label", words);
        MB.fill(place, canvas);
      })
    };
  };

  // ==================== LOOKING UP A NUMBER ====================
  MB.pages.verify = ({ certificateId = "" }) => {
    const box = MB.input({ value: certificateId, max: 30, placeholder: "MB-2026-ABCD-EFGH" });
    const found = certificateId && MB.certificates.find(certificateId);
    const answer = !certificateId ? null
      : found ? el("section", { class: "panel" },
        el("div", { class: "solved" }, icon("circle-check", 22), el("div", null, el("strong", null, "This number is saved in this browser"), el("p", null, "Status: valid"))),
        el("dl", { class: "why-list verify-list" }, [["Name", found.name], ["Course", MB.certificates.titleOf(found)], ["Completed", MB.certificateFile.longDate(found.at)], ["Certificate number", found.id]]
          .map(([name, value]) => el("div", null, el("dt", null, name), el("dd", null, value)))))
        : el("section", { class: "panel" }, el("h2", null, "Not found in this browser"), el("p", null, "That doesn't mean the certificate is false. It may have been made on another device."));
    return {
      title: "Check a certificate",
      content: [
        MB.pageHeader({
          title: "Check a certificate", text: "Type the number from the bottom right of a certificate.",
          extra: el("form", { class: "add-step", onsubmit: (event) => { event.preventDefault(); if (box.value.trim()) MB.go(`#/verify/${encodeURIComponent(box.value.trim())}`); } },
            MB.field({ label: "Certificate number", input: box }), MB.button({ label: "Check", icon: "search", type: "submit" }))
        }),
        answer,
        el("section", { class: "panel panel-grey" }, el("h2", null, "What this page can't do yet"),
          el("p", null, "Certificates are saved only in the browser they were made in. This page can't confirm a certificate from another person's device. That needs a server with one shared list."))
      ]
    };
  };
})();
