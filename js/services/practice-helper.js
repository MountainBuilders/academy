// practice-helper.js = the chat's stand-in while no real AI is connected.
// It is NOT artificial intelligence. It does three simple things:
//   1. explains common error messages (from error-help.js)
//   2. gives the hints that belong to a lesson's exercise, one at a time
//   3. finds the lesson that fits a question best and quotes it
// The chat page always tells students which helper they are talking to.
window.MB = window.MB || {};

(() => {
  // ---------- FINDING THE RIGHT LESSON ----------
  // Words that appear everywhere and say nothing about the topic
  const skip = new Set(("the and for are but not you all any can had her was one our out has him his how its may new now old see two way who did get got let put say she too use " +
    "what when where which why with this that they them then than have from your will would could should about into does doing done just like make made more most much need only over some such " +
    "tell want work explain mean means help give please show know understand understanding thing things something anything someone example examples question lesson learn learning difference between " +
    "after again always another because before best being cannot different differently each easier easy every find first going good here kind next other really same simple simpler sure their there these those together try trying using very without word words").split(" "));
  const shortWords = new Set(["if", "ai", "js"]); // the only two-letter words that count

  // "Loops!" -> "loop", so singular and plural match
  const singular = (word) => (word.length < 4 ? word : word.replace(/ies$/, "y").replace(/(x|ch|sh|ss)es$/, "$1").replace(/([^s])s$/, "$1"));
  const wordsOf = (text) => (text.toLowerCase().match(/[a-z]{2,}/g) || [])
    .filter((word) => !skip.has(word) && (word.length > 2 || shortWords.has(word))).map(singular);

  let index = null; // built the first time someone asks something
  const buildIndex = () => {
    index = MB.courses.flatMap((course) => MB.lessonsOf(course).map((lesson) => ({
      course, lesson,
      title: new Set(wordsOf(`${lesson.title} ${(lesson.words || []).join(" ")}`)),
      text: new Set(wordsOf(`${lesson.goal} ${lesson.explain.join(" ")}`))
    })));
  };

  // open = the lesson the chat is linked to. It counts a little more than the others.
  const search = (question, open) => {
    if (!index) buildIndex();
    const words = [...new Set(wordsOf(question))];
    // A word that few lessons use says more about the topic than a word that many use
    const weight = (list) => list.reduce((sum, word) => sum + Math.log(1 + index.length / (1 + index.filter(({ title, text }) => title.has(word) || text.has(word)).length)), 0);
    return index.map((entry) => {
      const isOpen = entry.lesson === open;
      const inTitle = words.filter((word) => entry.title.has(word));
      const inText = words.filter((word) => !entry.title.has(word) && entry.text.has(word));
      // Is the question really about this lesson? One small shared word isn't enough.
      const fits = (inTitle.length || isOpen) && (inTitle.length > 1 || weight([...inTitle, ...inText]) >= 0.45 * weight(words));
      return { ...entry, score: fits ? (3 * weight(inTitle) + weight(inText)) * (isOpen ? 1.5 : 1) : 0 };
    }).filter((entry) => entry.score > 0).sort((a, b) => b.score - a.score);
  };

  // The paragraph that shares the most words with the question, and the one after it
  const quote = ({ lesson: { explain } }, question) => {
    const words = new Set(wordsOf(question));
    const points = (text) => (text.startsWith("```") ? -1 : new Set(wordsOf(text).filter((word) => words.has(word))).size);
    const start = explain.reduce((best, text, i) => (points(text) > points(explain[best]) ? i : best), 0);
    let end = start + 2;
    while (explain[end - 1]?.endsWith(":")) end += 1; // a colon promises a list or an example
    return explain.slice(start, end).join("\n\n");
  };

  const linkTo = ({ course, lesson }) => `[${lesson.title}](#/lesson/${course.id}/${lesson.id})`;

  // ---------- ANSWERING ----------
  // question = what the student typed     context = the lesson, project or code it is about
  // earlier = the messages before this one, to count the hints already given
  MB.practiceReply = ({ question, context, earlier }) => {
    const found = context?.courseId ? MB.findLesson(context.courseId, context.lessonId) : null;

    // 1. An error message, typed in the question or sent along with the code
    const error = MB.findErrorIn(question) || (context?.error && !earlier.length ? { name: "", ...MB.explainError(context.error) } : null);
    if (error?.means) {
      return [`**What it means${error.name ? ` (${error.name})` : ""}:** ${error.means}`, "**Try this:**",
        error.tips.map((tip) => `- ${tip}`).join("\n"),
        "Change one thing at a time and run it again after each change. Then you know which change fixed it."].join("\n\n");
    }

    // 2. Stuck on an exercise
    if (found && /\b(hint|stuck|clue|exercise|your turn|don'?t (know|get|understand))\b/i.test(question)) {
      const { hints = [], solution } = found.lesson.exercise;
      const given = earlier.filter((message) => message.role === "assistant" && message.text.startsWith("**Hint")).length;
      if (given < hints.length) {
        const more = given + 1 < hints.length ? "\n\nTry it. If you're still stuck, ask for another hint." : "\n\nThat was the last hint for this exercise.";
        return `**Hint ${given + 1} of ${hints.length}:** ${hints[given]}${more}`;
      }
      return `You've seen every hint for this exercise. Go back to [Practice together](#/lesson/${context.courseId}/${context.lessonId}/3) and do each step again with your own values. ${solution ? "After three tries, the exercise also shows one way to solve it." : "Once you've finished your own answer, the exercise shows an example to compare it with."}`;
    }

    // 3. A question about a topic. "Explain that again" names no topic, so it means the open lesson.
    const isVague = found && !wordsOf(question).length;
    const results = search(isVague ? found.lesson.title : question, found?.lesson);
    if (results.length) {
      const [best, ...rest] = results;
      const related = rest.filter((entry) => entry.score > best.score * 0.75).slice(0, 2);
      const tip = best.lesson.practice.files
        ? `Open the lesson to see it working. In [step 3](#/lesson/${best.course.id}/${best.lesson.id}/3) you can change the code yourself. Guess what will happen before you run it.`
        : "Open the lesson to see an example and practice it step by step.";
      return [`This is from the lesson ${linkTo(best)}:`, quote(best, question), tip,
        related.length ? `Also related: ${related.map(linkTo).join(" and ")}.` : ""].filter(Boolean).join("\n\n");
    }

    // 4. Nothing fits
    return ["I couldn't find that in the lessons. I'm the practice helper, not a real AI, so I can only do these things:",
      "- explain an error message, if you paste it here\n- give hints for an exercise, if you open the chat from a lesson\n- find lessons about a topic, such as \"loops\" or \"contrast\""].join("\n\n");
  };
})();
