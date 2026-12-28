// ask.js = the page "Ask" in Health and Fitness.
// The answers come from js/services/fitness-ask.js. With the AI server (server/start-with-ai.bat), healthy adults can ask the real AI too.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB, F = MB.fitness, fit = MB.fit;
  let talk = [];        // [{ who: "you" or "guide", text, link, care, helpline, meals, ai }], forgotten when the page is closed
  let withAI = false;   // only after the person said yes, and only until the page is closed

  fit.ask = (state) => {
    const log = el("div", { class: "fit-talk", "aria-live": "polite" }), numbers = F.mayHaveNumbers(state.answers);
    const box = MB.input({ max: 300, placeholder: "For example: What can I cook with eggs and rice?", "aria-label": "Your question" });
    const send = MB.button({ label: "Ask", icon: "send", type: "submit" });
    const bubble = (one) => (one.who === "you" ? el("p", { class: "fit-you" }, one.text) : el("div", { class: `fit-guide${one.care ? " fit-guide-care" : ""}` }, MB.markdown(one.text), one.helpline && fit.helpline(),
      one.meals && el("p", { class: "hint" }, "To cook one of them, open Meals and choose it under \"Another meal\"."), one.link && el("p", null, el("a", { href: one.link[0] }, one.link[1])), one.ai && el("p", { class: "hint" }, "Written by an AI. It can be wrong, so check what matters.")));
    const draw = () => { MB.fill(log, talk.length ? talk.map(bubble) : el("div", { class: "stack" }, el("p", null, "Ask in your own words, or begin with one of these:"), el("div", { class: "fit-chips" }, MB.fitnessAsk.examples.map((question) => el("button", { type: "button", onclick: () => ask(question) }, question))))); log.lastElementChild?.scrollIntoView({ block: "nearest" }); };
    const ask = async (question) => {
      const own = MB.fitnessAsk.answer(state, question);
      talk = [...talk, { who: "you", text: question }].slice(-40); box.value = "";
      // Danger signs and worries about eating always get the fixed answer, never the AI
      if (!withAI || own.care || own.helpline || !numbers || MB.ai.status !== "connected") { talk.push({ who: "guide", ...own }); draw(); box.focus(); return; }
      const line = { who: "guide", text: "Thinking…", ai: true }; talk.push(line); draw(); send.disabled = true;
      try {
        const { text } = await MB.ai.reply({ messages: [{ role: "user", text: question }], context: { facts: MB.fitnessAsk.facts(state, question) }, onText: (part) => { line.text = part; draw(); } });
        line.text = text;
      } catch { Object.assign(line, own, { ai: false }); MB.toast("The AI didn't answer, so this is the built-in answer.", "bad"); }
      send.disabled = false; draw(); box.focus();
    };
    const aiPart = el("div");
    if (numbers) MB.ai.check().then((status) => {
      if (status !== "connected") return;
      const tick = el("input", { type: "checkbox", checked: withAI, onchange: () => { withAI = tick.checked; } });
      MB.fill(aiPart, el("label", { class: "fit-check" }, tick, el("span", null, "Let the AI answer. Your question goes to the AI company, with your age, goals, food choices, needs and plan. Your name isn't sent.")));
    });
    draw();
    return [el("div", { class: "columns" },
      el("section", { class: "panel stack" }, el("h2", null, "Ask about food, money or training"), log, el("form", { class: "fit-askline", onsubmit: (event) => { event.preventDefault(); const question = box.value.trim(); if (question && !send.disabled) ask(question); } }, box, send), aiPart,
        talk.length > 0 && el("div", { class: "row" }, MB.button({ label: "Clear the questions", icon: "x", kind: "plain", small: true, onclick: () => { talk = []; MB.refresh(); } }))),
      el("div", { class: "stack-wide" }, fit.part("How it answers", fit.bullets(["It looks at your answers, your plan and the food table, then calculates. It doesn't guess numbers.", "It understands simple questions about food, prices, recipes, exercises, sleep and rest.", "Questions stay on this page and are forgotten when you close it."])),
        fit.care("It isn't a doctor", "Pain, illness, medicine, pregnancy or worries about eating: talk to a professional. In an emergency, call 911 or your local number."))) ];
  };
})();
