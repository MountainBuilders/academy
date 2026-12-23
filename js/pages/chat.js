// chat.js = the AI Chat Workspace: past conversations on the left, the open one on the right.
// This file only draws the chat. The answers come from js/services/ai-service.js.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;

  // Answers that are being written right now. They are kept outside the page,
  // so an answer keeps coming if the student opens something else for a moment.
  const jobs = new Map(); // conversation id -> { text, problem, stop }

  // Questions that were typed but not sent. They are still in the box when the student comes back,
  // for example after looking something up in a lesson.
  const unsent = new Map(); // conversation id (undefined for a new one) -> text

  // Set by the page while it is open, so an answer knows what to redraw
  let redrawAll = null;
  let redrawAnswer = null;

  const getAnswer = async (id) => {
    const stopper = new AbortController();
    const job = { text: "", problem: "", stop: () => stopper.abort() };
    jobs.set(id, job);
    redrawAll?.();
    const { messages, context } = MB.chat.find(id);
    try {
      const { text, from } = await MB.ai.reply({
        messages, context, signal: stopper.signal,
        onText(textSoFar) { job.text = textSoFar; redrawAnswer?.(id); }
      });
      jobs.delete(id);
      MB.chat.add(id, { role: "assistant", text, from });
    } catch (problem) {
      if (problem.name === "AbortError") {
        jobs.delete(id);
        // Keep what was already written when the student pressed Stop
        if (job.text) MB.chat.add(id, { role: "assistant", text: `${job.text}\n\n*(You stopped this answer.)*`, from: "ai" });
      } else {
        job.problem = problem.message;
      }
    }
    redrawAll?.();
  };

  const send = (id, text) => {
    MB.chat.add(id, { role: "user", text });
    getAnswer(id);
  };

  // What the conversation is about, as a short label with a link
  const describe = (context) => {
    if (!context) return null;
    const found = context.courseId && MB.findLesson(context.courseId, context.lessonId);
    const project = context.projectId && MB.projects.find(context.projectId);
    const extra = context.code ? " and your code" : context.answer ? " and your answer" : "";
    if (found) return { words: `Lesson: ${found.lesson.title}${extra}`, href: `#/lesson/${context.courseId}/${context.lessonId}`, picture: "book-open" };
    if (project) return { words: `Project: ${project.name}${extra}`, href: `#/projects/${project.id}`, picture: "folder-kanban" };
    return context.code ? { words: "Your code", picture: "file-code" } : null;
  };

  // Questions to start with. Each one works with the practice helper too.
  const suggestions = (context) => {
    const found = context?.courseId && MB.findLesson(context.courseId, context.lessonId);
    const real = MB.ai.status === "connected";
    if (found) {
      return ["Give me a hint for the exercise", `Explain "${found.lesson.title}" again`,
        real && "Ask me three questions to check what I understood", real && "Show me a different example"].filter(Boolean);
    }
    if (context?.projectId && real) return ["What should I build first?", "Help me find a bug without fixing it for me", "Ask me questions about my plan"];
    return ["What is a loop?", "What does NameError mean?", "How do I make a poster easy to read?", "How do I open a talk?"];
  };

  MB.pages.chat = ({ chatId }) => {
    const draft = chatId ? null : MB.chat.takeDraft();
    if (chatId && !MB.chat.find(chatId)) return MB.pages.missing();
    let context = chatId ? MB.chat.find(chatId).context : draft?.context || null;

    const start = (text) => {
      const id = MB.chat.create(context, text);
      send(id, text);
      MB.go(`#/chat/${id}`);
    };

    // ---------- WHO IS ANSWERING ----------
    const helper = el("div", { class: "helper" });
    const drawHelper = () => {
      const names = { checking: "Checking for an AI...", connected: "AI tutor", practice: "Practice helper" };
      MB.fill(helper,
        el("p", { class: `helper-name helper-${MB.ai.status}` }, icon(MB.ai.status === "connected" ? "bot" : "book-open", 18), el("strong", null, names[MB.ai.status])),
        MB.ai.status === "practice" && el("p", null, "This is not an AI. It explains error messages, gives exercise hints and finds lessons. ", el("a", { href: "#/settings" }, "About connecting an AI")),
        MB.ai.status === "connected" && el("p", null, "AI can be wrong. Check important answers yourself."));
    };

    // ---------- THE MESSAGES ----------
    const log = el("div", { class: "chat-log", tabindex: 0, role: "region", "aria-label": "Conversation" });
    const spoken = el("p", { class: "only-for-screen-readers", role: "status" });
    const atBottom = () => log.scrollHeight - log.scrollTop - log.clientHeight < 80;
    const toBottom = () => { if (chatId) log.scrollTop = log.scrollHeight; }; // a new conversation starts at the top

    const bubble = ({ role, text, from }) => el("article", { class: `message message-${role}` },
      el("h3", null, role === "user" ? "You" : from === "ai" ? "AI tutor" : "Practice helper"),
      role === "user" ? el("p", { class: "message-text" }, text) : MB.markdown(text));

    const live = el("div"); // the answer that is still being written
    const drawLive = () => {
      const job = jobs.get(chatId);
      if (!job) return MB.fill(live);
      if (job.problem) {
        return MB.fill(live, el("div", { class: "problem", role: "alert" },
          el("h3", null, icon("circle-alert", 18), "No answer this time"), el("p", null, job.problem),
          MB.button({ label: "Try again", icon: "rotate-ccw", kind: "plain", small: true, onclick: () => getAnswer(chatId) })));
      }
      return MB.fill(live, el("article", { class: "message message-assistant" },
        el("h3", null, MB.ai.status === "connected" ? "AI tutor" : "Practice helper"),
        job.text ? MB.markdown(job.text) : el("p", { class: "writing-dots" }, "Writing", el("i"), el("i"), el("i"))));
    };

    const drawLog = () => {
      const chat = chatId && MB.chat.find(chatId);
      if (!chat) {
        const about = describe(context);
        MB.fill(log, el("div", { class: "chat-welcome" },
          icon("message-square", 32),
          el("h2", null, about ? "What do you want to know about this?" : "What are you working on?"),
          el("p", null, "Describe what you tried and where it stopped. You'll get explanations and hints, so the solution stays yours."),
          el("div", { class: "suggestions" }, suggestions(context).map((words) => el("button", { type: "button", class: "suggestion", onclick: () => start(words) }, words)))));
        return;
      }
      const job = jobs.get(chatId);
      const waiting = !job && chat.messages.at(-1)?.role === "user"; // the page was closed before the answer came
      MB.fill(log, chat.messages.map(bubble), live,
        waiting && el("div", { class: "row" }, MB.button({ label: "Get an answer", icon: "rotate-ccw", kind: "plain", small: true, onclick: () => getAnswer(chatId) })));
      drawLive();
    };

    // ---------- THE BOX TO TYPE IN ----------
    const box = MB.input({ type: "textarea", rows: 1, max: 8000, value: unsent.get(chatId) || "", placeholder: "Ask a question or paste an error message", "aria-label": "Your question" });
    const grow = () => { box.style.height = "auto"; box.style.height = `${Math.min(box.scrollHeight + 2, 220)}px`; };
    const submit = () => {
      const text = box.value.trim();
      const job = jobs.get(chatId);
      if (!text || (job && !job.problem)) return; // nothing to send, or an answer is still coming
      box.value = "";
      unsent.delete(chatId);
      grow();
      if (chatId) send(chatId, text); else start(text);
    };
    const usesTouch = matchMedia("(pointer: coarse)").matches; // on phones, Enter makes a new line
    box.addEventListener("input", () => { unsent.set(chatId, box.value); grow(); });
    box.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" || event.shiftKey || event.isComposing || usesTouch) return;
      event.preventDefault();
      submit();
    });
    const sendArea = el("div");
    const drawSend = () => {
      const job = jobs.get(chatId);
      MB.fill(sendArea, job && !job.problem
        ? MB.button({ label: "Stop", icon: "square", kind: "plain", onclick: job.stop })
        : MB.button({ label: "Send", icon: "send", type: "submit" }));
    };

    // ---------- WHAT IT IS ABOUT ----------
    const about = el("div", { class: "chat-about" });
    const drawAbout = () => {
      const label = describe(context);
      if (chatId) return MB.fill(about, label && el("p", { class: "about-label" }, icon(label.picture, 16), label.href ? el("a", { href: label.href }, label.words) : label.words));
      if (label) {
        return MB.fill(about, el("p", { class: "about-label" }, icon(label.picture, 16), label.words,
          MB.button({ label: "Remove", icon: "x", kind: "quiet", iconOnly: true, onclick: () => { context = null; drawAbout(); drawLog(); } })));
      }
      // A new conversation can be linked to a lesson or project, so the answers fit better
      const lessons = MB.courses.filter((course) => MB.progress.courseStats(course).started);
      const { projects } = MB.store.data;
      if (!lessons.length && !projects.length) return MB.fill(about);
      const choose = el("select", {
        "aria-label": "What is your question about?",
        onchange: () => {
          const [kind, first, second] = choose.value.split("|");
          context = kind === "project" ? { projectId: first } : { courseId: first, lessonId: second };
          drawAbout(); drawLog(); box.focus();
        }
      }, el("option", { value: "" }, "Link a lesson or project"),
      projects.length && el("optgroup", { label: "My projects" }, projects.map((project) => el("option", { value: `project|${project.id}` }, project.name))),
      lessons.map((course) => el("optgroup", { label: course.title }, MB.lessonsOf(course).map((lesson) => el("option", { value: `lesson|${course.id}|${lesson.id}` }, lesson.title)))));
      return MB.fill(about, choose);
    };

    // ---------- PAST CONVERSATIONS ----------
    const history = el("section", { class: "panel chat-history", "aria-label": "Past conversations" });
    const drawHistory = () => {
      const { chats } = MB.store.data;
      MB.fill(history,
        MB.button({ label: "New conversation", icon: "plus", href: "#/chat", onclick: () => { if (!chatId) MB.refresh(); } }),
        el("h2", null, "Past conversations"),
        chats.length ? el("ul", null, chats.map((chat) => el("li", null,
          el("a", { href: `#/chat/${chat.id}`, "aria-current": chat.id === chatId ? "page" : null }, el("strong", null, chat.title), el("span", null, MB.timeAgo(chat.updatedAt))),
          MB.button({
            label: `Delete "${chat.title}"`, icon: "trash-2", kind: "quiet", iconOnly: true,
            onclick: async () => {
              if (!(await MB.askConfirm({ title: "Delete this conversation?", text: `"${chat.title}" will be gone for good.`, yes: "Delete", danger: true }))) return;
              jobs.get(chat.id)?.stop();
              jobs.delete(chat.id);
              MB.chat.remove(chat.id);
              if (chat.id === chatId) MB.go("#/chat"); else drawHistory();
            }
          })))) : el("p", { class: "hint" }, "Your conversations will be listed here. They stay in this browser."));
    };

    // ---------- PUTTING IT TOGETHER ----------
    redrawAll = () => {
      const stick = atBottom();
      drawLog(); drawSend(); drawHistory();
      if (stick) toBottom();
      const job = jobs.get(chatId);
      spoken.textContent = job ? (job.problem ? "" : "Writing an answer.") : chatId ? "The answer is ready." : "";
    };
    let frame = 0; // draw at most once per screen refresh while text streams in
    redrawAnswer = (id) => {
      if (id !== chatId || frame) return;
      frame = requestAnimationFrame(() => { frame = 0; const stick = atBottom(); drawLive(); if (stick) toBottom(); });
    };
    drawHelper(); drawAbout(); drawLog(); drawSend(); drawHistory();
    if (MB.ai.status === "checking") MB.ai.check().then(() => { drawHelper(); if (!chatId) drawLog(); });

    return {
      title: chatId ? MB.chat.find(chatId).title : "AI Chat",
      content: el("div", { class: "chat" },
        history,
        el("section", { class: "panel chat-main", "aria-label": "Chat" },
          el("header", { class: "chat-head" },
            el("h1", null, "AI Chat"),
            MB.button({ label: "Past conversations", icon: "history", kind: "plain", small: true, class: "chat-to-history", onclick: () => history.scrollIntoView({ behavior: "smooth" }) }), // only on phones
            helper),
          log, spoken,
          el("form", { class: "chat-form", onsubmit: (event) => { event.preventDefault(); submit(); } },
            about, el("div", { class: "chat-box" }, box, sendArea),
            el("p", { class: "hint" }, "Don't share passwords, addresses or other people's private details.")))),
      ready() {
        grow();
        toBottom();
        // An error from the code editor is asked right away
        if (draft?.question) start(draft.question);
      },
      leave() { redrawAll = null; redrawAnswer = null; cancelAnimationFrame(frame); }
    };
  };
})();
