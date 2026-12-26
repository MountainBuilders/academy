// more-videos.js = "Watch a video about it": videos by other people, below step 1 of every lesson.
// First come the ones from js/content/youtube-videos.js, then the ones from CS50 (js/content/cs50-videos.js).
// The rules for using them are at the top of those two files.
window.MB = window.MB || {};

(() => {
  const { el } = MB;

  // Gives back the panel, or null if a lesson has no video
  MB.moreVideos = (courseId, lessonId) => {
    const place = `${courseId}/${lessonId}`;
    const good = MB.youtubeVideos[place] || [], cs50 = MB.cs50Lesson(place);
    if (!good.length && !cs50.rows.length) return null;
    const note = MB.youtubeNotes[courseId];

    return el("section", { class: "panel stack more-videos", "aria-labelledby": "videos-title" },
      el("h2", { id: "videos-title" }, "Watch a video about it"),
      el("p", null, "You don't need it for the lesson, but sometimes it helps to hear an idea from somebody else."),
      el("ul", { class: "video-list" },
        good.map(([title, code, length, maker]) => MB.videoRow({ code, title, maker, about: `By ${maker}`, seconds: MB.clock(length) })), cs50.rows),
      note && el("p", null, note),
      good.length > 0 && el("p", { class: "hint" }, "The videos belong to the people who made them and play from YouTube. Mountain Builders isn't connected with them.",
        // Khan Academy asks for exactly this sentence and the link
        good.some(([, , , maker]) => maker === "Khan Academy") && [" All Khan Academy content is available for free at ", el("a", { href: "https://www.khanacademy.org", target: "_blank", rel: "noopener" }, "www.khanacademy.org"), "."]),
      cs50.rows.length > 0 && [MB.cs50Credit(cs50.courses, !good.length), el("p", null, el("a", { href: "#/cs50" }, "See all CS50 videos"))]);
  };

  // The button at the top of step 1, for everybody who would rather watch first. It starts the first video of the panel.
  MB.watchButton = (panel) => {
    const first = panel.querySelector(".video-row");
    return MB.button({
      label: `Watch a video about it (${first.querySelector(".video-time").textContent})`, icon: "play", kind: "plain", small: true,
      onclick() {
        if (first.getAttribute("aria-expanded") !== "true") first.click(); // a second click would close it again
        panel.scrollIntoView({ block: "start" });
        first.focus({ preventScroll: true });
      }
    });
  };
})();
