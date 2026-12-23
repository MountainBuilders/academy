// lesson-extras.js = two small things around a lesson: your own video, and "Was this lesson helpful?"
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;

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
      onclick: () => start.replaceWith(el("iframe", {
        class: `lesson-video${tall ? " video-tall" : ""}`, src: `https://www.youtube-nocookie.com/embed/${code}?autoplay=1&rel=0`, title,
        allow: "autoplay; encrypted-media; picture-in-picture; fullscreen", referrerpolicy: "strict-origin-when-cross-origin"
      }))
    }, inside, el("span", null, "Plays from YouTube"));
    return start;
  };

  // ---------- WAS THIS LESSON HELPFUL? ----------
  // The answer is saved in the student's browser. This site has no server, so it can't send anything by itself:
  // the student opens your form (see "links" in js/config.js) or copies the answer into a message.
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
        : MB.button({
          label: "Copy my answer", icon: "copy", small: true,
          onclick: async () => {
            const { lesson: where, helpful: how, note: words } = answers();
            const worked = await MB.copyText(`Lesson: ${where}\nHelpful: ${how}${words ? `\nWhat I want to say: ${words}` : ""}`);
            MB.toast(worked ? "Copied. Now paste it into a message to your Mountain Builders team." : "It couldn't be copied. Select your text and copy it by hand.", worked ? "good" : "bad");
          }
        });
      MB.fill(more, MB.field({ label: helpful === "yes" ? "What helped you most?" : "What was confusing?", hint: "One sentence is enough. Leave out names and private things.", input: note }), el("div", { class: "row" }, send));
    };

    const buttons = [["yes", "Yes"], ["no", "Not really"]].map(([answer, label]) => el("button", { type: "button", "data-answer": answer, onclick: () => { save({ helpful: answer }); draw(); } }, label));
    draw();
    return el("section", { class: "panel feedback-bar", "aria-labelledby": "feedback-title" },
      el("div", { class: "row row-spread" }, el("h2", { id: "feedback-title" }, "Was this lesson helpful?"), el("div", { class: "segments", role: "group", "aria-labelledby": "feedback-title" }, buttons)), more);
  };
})();
