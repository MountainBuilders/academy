// lesson-extras.js = small things around a lesson: the video player, a row with a play button, your own video, a box for notes,
// and "Was this lesson helpful?"
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;

  // ---------- THE YOUTUBE PLAYER ----------
  // All videos on this site use the same one. It has to stay YouTube's own player, and nothing may lie on top of it:
  // those are YouTube's rules.
  // start and end = only this part, in seconds. tall = a Short, which is higher than wide.
  MB.youtubePlayer = ({ code, title, tall, start, end }) => {
    const wishes = new URLSearchParams({ autoplay: 1, rel: 0 }); // rel=0: afterwards, YouTube suggests only videos of the same channel
    if (start) wishes.set("start", start);
    if (end) wishes.set("end", end);
    return el("iframe", {
      class: `lesson-video${tall ? " video-tall" : ""}`, src: `https://www.youtube-nocookie.com/embed/${code}?${wishes}`, title,
      allow: "autoplay; encrypted-media; picture-in-picture; fullscreen", referrerpolicy: "strict-origin-when-cross-origin"
    });
  };

  // Only one video plays at a time. Whoever starts one hands over a function that closes it again.
  let closeLast = null;
  MB.onlyVideo = (close) => { closeLast?.(); closeLast = close; };

  // ---------- A ROW WITH A PLAY BUTTON ----------
  // Used for videos by other people. A click opens the player below the row, a second click closes it.
  // YouTube is only contacted after the click.
  //   maker = who made it   about = the words below the title   seconds = its length   start and end = only this part
  MB.clock = (text) => text.split(":").reduce((sum, part) => sum * 60 + Number(part), 0); // MB.clock("1:24:59") = 5099 seconds
  MB.videoRow = ({ code, title, maker, about, seconds, start = 0, end = 0, wanted }) => {
    const watch = `https://www.youtube.com/watch?v=${code}${start ? `&t=${start}s` : ""}`;
    const minutes = Math.max(1, Math.round(((end || seconds) - start) / 60));
    const sign = el("span", { class: "video-sign" }, icon("play", 16));
    const inside = [sign, el("span", { class: "lesson-words" }, el("strong", null, title), el("span", null, about)),
      el("span", { class: "video-time" }, MB.duration(minutes))];
    // wanted = somebody searched for this video, so the page moves here (js/core/router.js looks for these two words)
    const line = (...parts) => el("li", { class: wanted && "video-wanted", "data-start": wanted, "data-focus": wanted }, parts);

    // YouTube refuses to play inside a page that was opened with a double-click, so it opens in its own tab there
    if (location.protocol === "file:") return line(el("a", { class: "video-row", href: watch, target: "_blank", rel: "noopener" }, inside));

    const place = el("div");
    const button = el("button", { type: "button", class: "video-row" }, inside);
    const show = (isOpen) => {
      button.setAttribute("aria-expanded", String(isOpen));
      MB.fill(sign, icon(isOpen ? "x" : "play", 16));
      MB.fill(place, isOpen && el("div", { class: "video-box" }, MB.youtubePlayer({ code, title: `${title} (${maker})`, start, end }),
        el("a", { href: watch, target: "_blank", rel: "noopener" }, "Open on YouTube")));
    };
    button.addEventListener("click", () => {
      if (place.hasChildNodes()) return MB.onlyVideo(null);
      MB.onlyVideo(() => show(false)); // closes the video that was open before
      show(true);
      return place.scrollIntoView({ block: "nearest" });
    });
    show(false);
    return line(button, place);
  };

  // ---------- YOUR VIDEO ----------
  // The links are in js/content/lesson-videos.js. YouTube is only contacted after a student presses play.
  MB.lessonVideo = (courseId, lessonId) => {
    const video = MB.lessonVideos[`${courseId}/${lessonId}`];
    if (!video?.link) return null;
    const title = video.title || "Watch the video";

    // A video file of your own
    if (/\.(mp4|webm)$/i.test(video.link)) return el("video", { class: "lesson-video", src: video.link, controls: true, preload: "metadata", playsinline: true, "aria-label": title });

    // Every YouTube video has a code of 11 letters and signs. It hides in different places of a link.
    const code = video.link.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/)?.[1];
    if (!code) return null;
    const tall = video.link.includes("/shorts/"); // Shorts are higher than wide
    const inside = [el("span", { class: "video-play" }, icon("play", 26)), el("strong", null, title)];

    // YouTube refuses to play inside a page that was opened with a double-click, so it opens in its own tab there
    if (location.protocol === "file:") {
      return el("a", { class: "lesson-video video-start", href: `https://www.youtube.com/watch?v=${code}`, target: "_blank", rel: "noopener" }, inside, el("span", null, "Opens on YouTube"));
    }
    const start = el("button", {
      type: "button", class: `lesson-video video-start${tall ? " video-tall" : ""}`,
      onclick: () => {
        const player = MB.youtubePlayer({ code, title, tall });
        MB.onlyVideo(() => player.replaceWith(start));
        start.replaceWith(player);
      }
    }, inside, el("span", null, "Plays from YouTube"));
    return start;
  };

  // ---------- MY NOTES ----------
  // Saved while the student types. All notes together are on the page #/notes (js/pages/search.js).
  MB.lessonNotes = ({ course, lesson }) => {
    const { notes = "" } = MB.progress.record(course.id, lesson.id);
    const saved = el("span", { class: "hint", role: "status" });
    const box = MB.input({ type: "textarea", rows: 4, max: 5000, value: notes, "aria-label": "My notes", placeholder: "What is the main idea, in your own words?",
      oninput: () => { MB.progress.update(course.id, lesson.id, { notes: box.value }); saved.textContent = "Saved"; } });
    return el("details", { class: "panel lesson-notes", open: Boolean(notes) }, el("summary", null, icon("pencil", 18), "My notes"),
      box, el("div", { class: "row row-spread" }, el("a", { href: "#/notes" }, "All my notes"), saved));
  };

  // ---------- WAS THIS LESSON HELPFUL? ----------
  // The answer is saved in the student's browser. This site has no server, so it can't send anything by itself:
  // it opens a finished email to you, and the student presses send. With a form link in js/config.js, it opens the form.
  MB.lessonFeedback = ({ course, lesson, step }) => {
    const saved = () => MB.progress.record(course.id, lesson.id);
    const save = (changes) => MB.progress.update(course.id, lesson.id, changes);
    const more = el("div", { class: "stack" });

    const draw = () => {
      const { helpful, helpfulNote = "" } = saved();
      buttons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.answer === helpful)));
      if (!helpful) return MB.fill(more);
      const note = MB.input({ type: "textarea", rows: 3, max: 600, value: helpfulNote, oninput: () => save({ helpfulNote: note.value }) });
      const answers = () => ({ lesson: `${lesson.title} (${course.title}), step: ${step}`, helpful: helpful === "yes" ? "Yes" : "Not really", note: note.value.trim() });
      const { feedback: form } = MB.config.links;
      const send = /^https?:\/\//.test(form)
        // {lesson}, {helpful} and {note} in the link are replaced by the answers. Google writes { and } as %7B and %7D.
        ? MB.button({ label: "Send it with the form", icon: "send", small: true, onclick: () => window.open(form.replace(/(?:\{|%7B)(lesson|helpful|note)(?:\}|%7D)/gi, (_, name) => encodeURIComponent(answers()[name.toLowerCase()])), "_blank", "noopener") })
        : MB.mailButtons({
          small: true, subject: `Lesson feedback: ${lesson.title}`,
          text: () => { // read at the moment of the click, so the newest words are in the email
            const { lesson: where, helpful: how, note: words } = answers();
            return `Lesson: ${where}\nHelpful: ${how}${words ? `\nWhat I want to say: ${words}` : ""}`;
          }
        });
      MB.fill(more, MB.field({ label: helpful === "yes" ? "What helped you most?" : "What was confusing?", hint: "One sentence is enough. Leave out names and private things.", input: note }), send);
    };

    const buttons = [["yes", "Yes"], ["no", "Not really"]].map(([answer, label]) => el("button", { type: "button", "data-answer": answer, onclick: () => { save({ helpful: answer }); draw(); } }, label));
    draw();
    return el("section", { class: "panel feedback-bar", "aria-labelledby": "feedback-title" },
      el("div", { class: "row row-spread" }, el("h2", { id: "feedback-title" }, "Was this lesson helpful?"), el("div", { class: "segments", role: "group", "aria-labelledby": "feedback-title" }, buttons)), more);
  };
})();
