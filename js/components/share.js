// share.js = showing finished work to others: a message for Discord, a picture to post, and the badges.
// Nothing is sent by the site. The student copies the message, reads it, and posts it.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;

  // ==================== THE PICTURE ====================
  // 1200 x 630, the size most apps show without cutting it. No name is on it, so nobody shares theirs by accident.
  const drawPicture = async ({ small, title }) => {
    await Promise.all([document.fonts.load("800 80px Archivo", title), document.fonts.load("500 30px Archivo", small)]).catch(() => { /* another font is used */ });
    const logo = await new Promise((resolve) => { const one = new Image(); one.onload = () => resolve(one); one.onerror = () => resolve(null); one.src = MB.logoData; });
    const canvas = el("canvas", { width: 1200, height: 630 });
    const pen = canvas.getContext("2d");

    const sky = pen.createLinearGradient(0, 0, 0, 630);
    sky.addColorStop(0, "#14658a");
    sky.addColorStop(1, "#58a9c6");
    pen.fillStyle = sky;
    pen.fillRect(0, 0, 1200, 630);

    // The same mountain as behind the pages (js/content/mountain-art.js), on the right side
    const { width, shape, snow, tones } = MB.mountainArt.peak;
    const paint = (colors) => { pen.fillStyle = colors[0]; pen.fillRect(0, 0, width, 2000); tones.forEach((tone, i) => { pen.fillStyle = colors[i + 1]; pen.fill(new Path2D(tone)); }); };
    pen.save();
    pen.translate(250, 120);
    pen.scale(0.4, 0.4);
    pen.clip(new Path2D(shape));
    paint(["#0f3550", "#14506d", "#196f92", "#48a0bd", "#7dbcd1"]);
    pen.clip(new Path2D(snow));
    paint(["#95bfd1", "#c3dde8", "#dcecf2", "#f1f8fa", "#ffffff"]);
    pen.restore();

    // A dark side for the words, so they are easy to read
    const shade = pen.createLinearGradient(0, 0, 1000, 0);
    shade.addColorStop(0, "rgb(11 42 64 / .97)");
    shade.addColorStop(0.6, "rgb(11 42 64 / .9)");
    shade.addColorStop(1, "rgb(11 42 64 / 0)");
    pen.fillStyle = shade;
    pen.fillRect(0, 0, 1200, 630);

    if (logo) pen.drawImage(logo, 64, 56, 84, 84);
    const font = "Archivo, 'Segoe UI', sans-serif";
    pen.fillStyle = "#ffffff";
    pen.font = `700 30px ${font}`;
    pen.fillText("Mountain Builders Academy", 168, 108);
    pen.fillStyle = "#d8b25a";
    pen.fillRect(64, 232, 72, 6);
    pen.fillStyle = "#dbe7ee";
    pen.font = `500 32px ${font}`;
    pen.fillText(small, 64, 292);

    // The title: as big as possible, on three lines at most
    pen.fillStyle = "#ffffff";
    let size = 84, lines;
    do {
      size -= 4;
      pen.font = `800 ${size}px ${font}`;
      lines = [""];
      for (const word of title.split(/\s+/)) {
        const longer = `${lines[lines.length - 1]} ${word}`.trim();
        if (pen.measureText(longer).width <= 760 || !lines[lines.length - 1]) lines[lines.length - 1] = longer;
        else lines.push(word);
      }
    } while (size > 36 && (lines.length > 3 || lines.some((line) => pen.measureText(line).width > 760) || lines.length * size * 1.1 > 240));
    lines.slice(0, 4).forEach((line, i) => pen.fillText(line, 64, 292 + size * 1.1 * (i + 1)));
    pen.fillStyle = "#dbe7ee";
    pen.font = `500 24px ${font}`;
    pen.fillText(MB.config.site.replace(/^https?:\/\/|\/$/g, ""), 64, 584);
    return canvas;
  };
  MB.sharePicture = drawPicture;

  // ==================== THE BOX WITH THE MESSAGE ====================
  // small, title = the words on the picture      text = the message, which the student can change
  MB.shareBox = ({ small, title, text, feedback = true }) => {
    const box = MB.input({ type: "textarea", rows: 6, max: 1500, value: text });
    const discord = MB.config.socials.find(([name]) => name === "discord");
    const file = () => drawPicture({ small, title }).then((canvas) => new Promise((resolve) => canvas.toBlob(resolve, "image/png")));
    const name = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "finished"}.png`;
    const copy = async () => {
      const worked = await MB.copyText(box.value);
      MB.toast(worked ? "Copied. Now paste it into Discord or another app." : "It couldn't be copied. Select the text and copy it yourself.", worked ? "good" : "bad");
    };
    const savePicture = async () => { MB.download(name, await file()); MB.toast("Picture saved in your downloads"); };
    return el("div", { class: "stack share-box" },
      MB.field({ label: "Your message", hint: "Change it as you like. Leave out full names, faces, addresses and passwords.", input: box }),
      el("div", { class: "row" },
        MB.button({ label: "Copy message", icon: "copy", small: true, onclick: copy }),
        discord && MB.button({ label: "Open Discord", icon: "discord", kind: "plain", small: true, href: discord[2], target: "_blank", rel: "noopener" }),
        MB.button({ label: "Save a picture", icon: "image", kind: "plain", small: true, onclick: savePicture })),
      el("p", { class: "hint" }, feedback ? "Then help someone else: say one thing that works, ask one question, and give one idea. " : "", "Discord is for people aged 13 and older."));
  };

  // Everything folded away until the student wants it
  MB.shareMore = (label, settings) => {
    const place = el("div");
    const button = MB.button({ label, icon: "send", small: true, onclick: () => { MB.fill(place, MB.shareBox(settings)); button.remove(); place.querySelector("textarea").focus(); } });
    return el("div", { class: "stack" }, el("div", { class: "row" }, button), place);
  };

  // ==================== BADGES ====================
  // A badge stands for one finished part of a course (see "Parts and badges" in js/services/progress.js)
  const medal = (part, size = 30) => el("span", { class: `medal${part.finished ? " medal-earned" : ""}` }, icon(MB.findCategory(part.course.category).icon, size));

  MB.badgeList = (parts) => el("ul", { class: "badges" }, parts.map((part) => el("li", null, el("a", { href: `#/badge/${part.course.id}/${part.number}` }, medal(part),
    el("span", null, el("strong", null, part.title), el("span", null, part.finished ? part.course.title : `${part.done} of ${MB.plural(part.total, "lesson")}`))))));

  // The certificate of one level: a button if it's earned, otherwise a list of what is still missing
  MB.levelCertificate = (course, part) => {
    const certificate = MB.certificates.issueLevel(course, part); // made automatically, as soon as there is a name for it
    if (!certificate) return el("ul", { class: "needs" }, MB.certificates.levelOpen(course, part).map(([words, href]) => el("li", null, MB.tick(false, "Not yet"), el("a", { href }, words))));
    const claim = async () => { const made = await MB.certificates.claim(course, part); if (made?.id) MB.go(`#/certificate/${made.id}`); };
    return el("div", { class: "row" }, certificate.id ? MB.button({ label: "Open the level certificate", icon: "award", small: true, href: `#/certificate/${certificate.id}` })
      : MB.button({ label: "Get the level certificate", icon: "award", small: true, onclick: claim }));
  };

  MB.pages.badge = ({ courseId, number }) => {
    const course = MB.findCourse(courseId);
    const part = course && MB.progress.partsOf(course)[Number(number) - 1];
    if (!part) return MB.pages.missing();
    const next = part.lessons.find((lesson) => !MB.progress.isDone(courseId, lesson.id));
    return {
      title: `Badge: ${part.title}`,
      content: [
        MB.pageHeader({ title: part.title, text: `${part.word} ${part.number} of ${part.of} of the course "${course.title}".`, crumbs: [["Progress", "#/progress"], [course.title, `#/course/${courseId}`], ["Badge"]] }),
        el("div", { class: "columns" },
          el("section", { class: "panel badge-page" }, medal(part, 56),
            el("div", { class: "stack" },
              el("h2", null, part.finished ? "You earned this badge" : "Not earned yet"),
              el("p", null, part.finished ? "You solved every exercise and answered every question in this part." : `${part.done} of ${MB.plural(part.total, "lesson")} finished.`),
              !part.finished && MB.progressBar({ done: part.done, total: part.total, label: "Lessons finished" }),
              part.finished ? MB.shareMore("Share it", {
                small: `${part.word} ${part.number} of ${part.of}: ${course.title}`, title: part.title, feedback: false,
                text: `I finished "${part.title}" (${course.title}) at Mountain Builders Academy.\nThe most useful thing I learned: \n\nLearn it too, it's free: ${MB.config.site}`
              }) : el("div", { class: "row" }, MB.button({ label: `Go to "${next.title}"`, after: "arrow-right", href: `#/lesson/${courseId}/${next.id}` })),
              course.levels && el("div", { class: "stack" }, el("h3", null, "Level certificate"), MB.levelCertificate(course, part)))),
          el("section", { class: "panel panel-grey" }, el("h2", null, `Lessons in this ${part.word.toLowerCase()}`),
            el("ul", { class: "build-list" }, part.lessons.map((lesson) => el("li", null, MB.tick(MB.progress.isDone(courseId, lesson.id)), el("a", { href: `#/lesson/${courseId}/${lesson.id}` }, lesson.title))))))
      ]
    };
  };
})();
