// ai-service.js = the only file that talks to an AI.
//
// HOW TO CONNECT A REAL AI
// The ready-made way: start the site with server/start-with-ai.bat (README.md has the steps).
// To use another AI company, make a server that answers these two addresses:
//
//   GET  /api/health   ->  { "ai": true }   or   { "ai": false, "reason": "why not" }
//   POST /api/chat     <-  { "messages": [{ "role": "user", "content": "..." }], "context": "..." }
//                      ->  one small JSON object per line, sent while the AI is still writing:
//                          { "text": "part of the answer" }   ...   { "done": true }
//                          or { "problem": "a sentence the student can read" }
//
// Never put an AI key in these files. Everyone who opens the site can read them,
// and could use the key at your cost. The key belongs on the server.
window.MB = window.MB || {};

(() => {
  let status = "checking"; // then "connected" or "practice"
  let reason = "";
  let asking = null;

  // Asks our server whether an AI is ready. Opened by double-click there is no server to ask.
  const check = () => {
    asking ||= (async () => {
      try {
        if (!location.protocol.startsWith("http")) throw new Error("The site was opened as a file, so there is no server to ask.");
        const answer = await fetch(`${MB.config.aiAddress}/health`, { signal: AbortSignal.timeout(8000) });
        if (!answer.ok) throw new Error("This site isn't running with the AI server.");
        const report = await answer.json();
        status = report.ai === true ? "connected" : "practice";
        reason = report.reason || "";
      } catch (problem) {
        status = "practice";
        reason = /as a file/.test(problem.message) ? problem.message : "This site isn't running with the AI server.";
      }
      asking = null;
      return status;
    })();
    return asking;
  };

  // Writes down what the question is about, so the AI doesn't have to guess
  const describeContext = (context) => {
    if (!context) return "";
    const parts = [];
    if (context.facts) parts.push(context.facts); // from Health and Fitness, see js/services/fitness-ask.js
    const found = context.courseId && MB.findLesson(context.courseId, context.lessonId);
    if (found) {
      parts.push(`The student is in the course "${found.course.title}", lesson "${found.lesson.title}".`,
        `The lesson teaches:\n${found.lesson.explain.join("\n\n").replace(/```chart[\s\S]*?```/g, "(a chart)")}`,
        `The exercise they must solve on their own:\n${[].concat(found.lesson.exercise.task).join("\n\n")}`);
    }
    const project = context.projectId && MB.store.data.projects.find((one) => one.id === context.projectId);
    if (project) {
      parts.push(`The student is working on their own project "${project.name}" (${MB.kindNames[project.kind]}).`, project.description,
        project.steps.length ? `Its steps:\n${project.steps.map((step) => `- [${step.done ? "x" : " "}] ${step.text}`).join("\n")}` : "");
      // Send the project's files too, up to a limit, unless one file was already sent along
      const files = Object.entries(project.files).map(([name, code]) => `--- ${name}\n${code}`).join("\n\n").slice(0, 20000);
      if (files && !context.code) parts.push(`The files of the project:\n\`\`\`\n${files}\n\`\`\``);
    }
    if (context.code) parts.push(`Their code (${context.language}):\n\`\`\`\n${context.code}\n\`\`\``);
    if (context.error) parts.push(`The error they got${context.line ? ` on line ${context.line}` : ""}: ${context.error}`);
    if (context.answer) parts.push(`What the student wrote for the exercise:\n${context.answer}`);
    return parts.filter(Boolean).join("\n\n");
  };

  const askServer = async ({ messages, context, onText, signal }) => {
    let answer;
    try {
      answer = await fetch(`${MB.config.aiAddress}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: messages.map(({ role, text }) => ({ role, content: text })), context: describeContext(context) }),
        signal
      });
    } catch (problem) {
      if (problem.name === "AbortError") throw problem;
      throw new Error("The AI server can't be reached. Check that its window is still open.");
    }
    if (!answer.ok) {
      const report = await answer.json().catch(() => ({}));
      throw new Error(report.problem || `The AI server answered with error ${answer.status}.`);
    }
    // The answer arrives in small pieces. Each complete line is one piece.
    const reader = answer.body.pipeThrough(new TextDecoderStream()).getReader();
    let text = "";
    let rest = "";
    let complete = false;
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      const lines = (rest + value).split("\n");
      rest = lines.pop();
      for (const line of lines.filter(Boolean)) {
        const piece = JSON.parse(line);
        if (piece.problem) throw new Error(piece.problem);
        if (piece.text) onText(text += piece.text);
        if (piece.done) complete = true;
      }
    }
    if (!complete) throw new Error("The answer was cut off. Try again.");
    return { text, from: "ai" };
  };

  MB.ai = {
    get status() { return status; },
    get reason() { return reason; },
    check,

    // Gets an answer. onText is called with the text so far, every time more arrives.
    async reply({ messages, context, onText, signal }) {
      if (status === "checking") await check();
      if (status === "connected") return askServer({ messages, context, onText, signal });
      const question = messages[messages.length - 1].text;
      return { text: MB.practiceReply({ question, context, earlier: messages.slice(0, -1) }), from: "practice" };
    }
  };

  // ---------- CONVERSATIONS ----------
  // draft = what the next new conversation is about, set by "Ask about ..." buttons.
  // It only has a question if it is about an error.
  let draft = null;

  MB.chat = {
    find: (id) => MB.store.data.chats.find((chat) => chat.id === id),
    takeDraft() { const taken = draft; draft = null; return taken; },

    // Opens the chat about something. With an error, the question is asked right away.
    askAbout(context) {
      const question = context.error && `My ${MB.kindNames[context.language]} code stops with this error${context.line ? ` on line ${context.line}` : ""}. What does it mean?\n\n${context.error}`;
      draft = { context, question };
      MB.go("#/chat");
    },

    // Opens a new conversation and sends this text right away. The Prompt Toolkit uses it.
    startWith(question) {
      draft = { context: null, question };
      MB.go("#/chat");
    },

    create(context, firstMessage) {
      const line = firstMessage.split("\n")[0];
      const chat = { id: MB.newId(), title: line.length > 60 ? `${line.slice(0, 57)}...` : line, context, messages: [], updatedAt: Date.now() };
      MB.store.change((data) => {
        data.chats.unshift(chat);
        data.chats.length = Math.min(data.chats.length, 50); // keep the newest 50
      });
      return chat.id;
    },
    add(id, message) {
      MB.store.change((data) => {
        const chat = data.chats.find((one) => one.id === id);
        if (!chat) return; // it was deleted while the answer was on its way
        chat.messages.push(message);
        chat.updatedAt = Date.now();
        data.chats = [chat, ...data.chats.filter((one) => one !== chat)]; // newest on top
      });
    },
    remove(id) {
      MB.store.change((data) => { data.chats = data.chats.filter((chat) => chat.id !== id); });
    }
  };
})();
