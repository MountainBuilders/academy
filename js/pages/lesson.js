// lesson.js = one lesson, always taught in the same six steps:
//   1 Explain  2 Demonstrate  3 Practice together  4 Your turn  5 Evaluate  6 Build
// The words, code and questions come from js/courses/. This file only decides how they look and work.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;

  // What each step is for, shown under its title
  const purpose = [
    "The idea in plain words.",
    "See it working before you try it.",
    "Follow along. Do each step yourself before you open the answer.",
    "Now solve one without help. You can ask for a hint.",
    "Check what you understood. You can try again as often as you like.",
    "Use what you learned in something of your own."
  ];

  MB.pages.lesson = ({ courseId, lessonId, step }) => {
    const found = MB.findLesson(courseId, lessonId);
    if (!found) return MB.pages.missing();
    const { course, lesson, number, total, next } = found;
    if (!MB.tests.isOpen(course, MB.tests.levelNumber(course, lesson))) return MB.lockedLevel(course, lesson); // only in courses with level tests
    const now = Math.min(6, Math.max(1, Number.parseInt(step, 10) || 1));
    const link = (stepNumber) => `#/lesson/${courseId}/${lessonId}/${stepNumber}`;
    const record = () => MB.progress.record(courseId, lessonId);
    const save = (changes) => MB.progress.update(courseId, lessonId, changes);
    const about = { courseId, lessonId }; // sent along when the student asks the chat

    MB.progress.start(course);
    save({ seenAt: Date.now(), step: now, seen: { ...record().seen, [now]: true } });

    // ---------- THE ROW OF SIX STEPS ----------
    const isStepDone = (stepNumber) => {
      if (stepNumber === 4) return Boolean(record().exerciseDone);
      if (stepNumber === 5) return Boolean(record().quizDone);
      if (stepNumber === 6) return Boolean(MB.projects.forLesson(courseId, lessonId)?.completedAt);
      return Boolean(record().seen?.[stepNumber]) && stepNumber !== now;
    };
    const stepBar = el("nav", { class: "steps", "aria-label": "Steps of this lesson", "data-start": true });
    const outline = el("div");
    const drawProgress = () => {
      MB.fill(stepBar, el("ol", null, MB.steps.map((name, i) => {
        const done = isStepDone(i + 1);
        return el("li", null, el("a", { href: link(i + 1), class: done ? "step step-done" : "step", "aria-current": i + 1 === now ? "step" : null },
          el("span", { class: "step-number" }, done ? icon("check", 15) : i + 1),
          el("span", null, name), done && el("span", { class: "only-for-screen-readers" }, "(done)")));
      })));
      const listOf = (module) => el("ul", null, module.lessons.map((one) => el("li", null, el("a", { href: `#/lesson/${courseId}/${one.id}`, "aria-current": one === lesson ? "page" : null },
        MB.tick(MB.progress.isDone(courseId, one.id)), el("span", null, one.title)))));
      // A big course would be a very long list, so only the level of this lesson is unfolded
      MB.fill(outline, course.modules.map((module, i) => (course.levels
        ? el("details", { class: "outline-module", open: module === found.module }, el("summary", null, `${i + 1}. ${module.title}`), listOf(module))
        : el("div", { class: "outline-module" }, el("h3", null, module.title), listOf(module)))));
    };

    // A finished lesson, and the badge if it was the last lesson of its part
    const finishedWords = () => {
      const part = MB.progress.partOf(course, lesson);
      return el("p", null, "This lesson is finished. Its questions come back in Quick Review in two days. ",
        part.finished && el("a", { href: `#/badge/${courseId}/${part.number}` }, `You earned the badge "${part.title}"`));
    };

    // The message after something is solved. It also updates the ticks on the page.
    const solved = (words) => el("div", { class: "solved", role: "status" }, icon("circle-check", 22), el("div", null, el("strong", null, words),
      record().doneAt ? finishedWords()
        : el("p", null, record().exerciseDone ? "Next, answer the questions in step 5 to finish the lesson." : "Solve the exercise in step 4 to finish the lesson.")));

    // ---------- STEP 1 ----------
    // Your own video comes first, if there is one for this lesson (js/content/lesson-videos.js)
    // why = "Why it matters", shown right after the first paragraph. safety = what to watch out for.
    // The electronics course happens only on the screen, so its box explains real dangers and doesn't give building instructions.
    const isOnScreen = course.category === "electronics";
    const safetyBox = (words) => words?.length > 0 && el("section", { class: "safety" }, icon("shield", 24), el("div", null, el("h3", null, isOnScreen ? "Danger in the real world" : "Safety first"), MB.markdown(words)));
    const explain = () => {
      const [first, ...rest] = [lesson.explain].flat();
      return [MB.lessonVideo(courseId, lessonId),
        lesson.objectives && el("section", { class: "objectives panel-grey" }, lesson.stage && el("span", { class: "badge" }, lesson.stage), el("h3", null, "After this lesson you can"), el("ul", { class: "goals" }, lesson.objectives.map((goal) => el("li", null, icon("target", 17), el("span", null, MB.inline(goal)))))),
        lesson.why ? [MB.markdown(first), el("section", { class: "why-note" }, el("h3", null, "Why it matters"), MB.markdown(lesson.why)), MB.markdown(rest)] : MB.markdown(lesson.explain),
        safetyBox(lesson.safety),
        lesson.terms && [el("h3", null, "Words to know"), el("dl", { class: "terms" }, lesson.terms.map(([word, meaning]) => el("div", null, el("dt", null, word), el("dd", null, MB.inline(meaning)))))],
        lesson.resources && [el("h3", null, "Free places to learn more"), MB.markdown(lesson.resources.map(([name, href, what]) => `- [${name}](${href})${what ? `: ${what}` : ""}`).join("\n"))]];
    };

    // ---------- STEP 2 ----------
    const demonstrate = () => {
      const { demo } = lesson;
      return [
        // Worked examples: every line is one step of the calculation
        (lesson.worked || []).map((one, i) => el("section", { class: "worked" }, el("h3", null, `Worked example ${i + 1}: ${one.title}`), one.text && MB.markdown(one.text), el("ol", null, one.steps.map((words) => el("li", null, MB.inline(words)))))),
        lesson.worked && el("h3", null, "See it and try it"),
        demo.text && MB.markdown(demo.text),
        demo.ladder && MB.ladderLab({ ladder: demo.ladder }).node,  // a controller to play with, see js/components/ladder-logic.js
        demo.elevator && MB.elevatorSim(demo.elevator),             // see js/components/elevator-sim.js
        demo.before && el("div", { class: "compare" }, [demo.before, demo.after].map((side, i) =>
          el("section", { class: i ? "panel-grey compare-good" : "panel-grey" }, el("h3", null, icon(i ? "check" : "x", 18), side.title), MB.markdown(side.text)))),
        demo.bench && MB.circuitBench(demo.bench).node,     // a circuit to play with, see js/components/circuit-bench.js
        demo.explorer && MB.explorer(demo.explorer),        // a chart with sliders, see js/components/charts.js
        demo.files && MB.codeLab({ kind: demo.kind, files: demo.files, answers: demo.answers, world: demo.world, readOnly: true, hideCode: demo.hideCode, openFile: demo.open, autoRun: demo.kind === "web", label: "Example code", about }).node,
        demo.notes && el("div", { class: "notes" }, el("h3", null, "What to notice"), el("ul", null, demo.notes.map((note) => el("li", null, MB.inline(note)))))
      ];
    };

    // ---------- STEP 3 ----------
    // Shows one step at a time, so nobody has to face the whole list at once
    const practice = () => {
      const { practice: plan } = lesson;
      const list = el("ol", { class: "guided" });
      const end = el("div");
      const reveal = (index) => {
        const { task, answer, code, language = plan.kind === "web" ? "html" : plan.kind || "python" } = plan.steps[index];
        const last = index === plan.steps.length - 1;
        const item = el("li", null, MB.markdown(task),
          (answer || code) && el("details", null, el("summary", null, "Show me"), answer && MB.markdown(answer), code && MB.codeBlock({ code, language })),
          !last && MB.button({
            label: "Done, next step", kind: "plain", small: true,
            onclick: (event) => { event.currentTarget.remove(); reveal(index + 1).querySelector("p")?.focus(); }
          }));
        item.querySelector("p")?.setAttribute("tabindex", "-1"); // so the keyboard can land on the new step
        list.append(item);
        if (last) MB.fill(end, el("p", { class: "guided-end" }, "That's every step. Next, solve one on your own."));
        return item;
      };
      reveal(0);
      return [
        plan.text && MB.markdown(plan.text), plan.bench && MB.circuitBench(plan.bench).node, list, end,
        plan.files && MB.codeLab({ kind: plan.kind, files: plan.files, answers: plan.answers, world: plan.world, saved: record().practice, autoRun: plan.kind === "web", label: "Practice code", about, onedit: (files) => save({ practice: files }) }).node
      ];
    };

    // ---------- STEP 4 ----------
    const yourTurn = () => {
      const { exercise } = lesson;
      const result = el("div");
      const help = el("div", { class: "help" });

      const finish = () => {
        const isFirst = !record().exerciseDone;
        save({ exerciseDone: true });
        MB.progress.checkFinished(courseId, lessonId);
        drawProgress();
        MB.fill(result, solved("Exercise solved."));
        if (isFirst) result.scrollIntoView({ block: "nearest" });
      };

      // Hints appear one at a time. After three failed checks, one possible solution can be opened.
      let hintsShown = 0;
      const drawHelp = () => {
        const { hints = [], solution } = exercise;
        const failed = record().failed || 0;
        MB.fill(help,
          hints.slice(0, hintsShown).map((hint, i) => el("div", { class: "hint-box" }, icon("lightbulb", 18), el("div", null, el("strong", null, `Hint ${i + 1}`), el("p", null, MB.inline(hint))))),
          el("div", { class: "row" },
            hintsShown < hints.length && MB.button({ label: hintsShown ? "Show another hint" : "Show a hint", icon: "lightbulb", kind: "plain", small: true, onclick: () => { hintsShown += 1; drawHelp(); } }),
            MB.button({ label: "Ask about this exercise", icon: "message-square", kind: "quiet", small: true, onclick: () => MB.chat.askAbout({ ...about, ...workSoFar() }) })),
          solution && failed >= 3 && el("details", { class: "solution" }, el("summary", null, "See one way to solve it"),
            ["circuit", "ladder"].includes(exercise.kind) ? MB.markdown(solution.text)
              : typeof solution === "string" && exercise.kind === "numbers" ? MB.markdown(solution)
              : Object.entries(solution).map(([name, code]) => MB.codeBlock({ code, language: name, title: name }))));
      };
      const countFailure = () => { save({ failed: (record().failed || 0) + 1 }); drawHelp(); };

      let workSoFar = () => ({});
      let work;

      if (exercise.kind === "written") {
        // Written work can't be marked by a computer without AI, so students check it against a list
        const box = MB.input({ type: "textarea", rows: 9, value: record().answer || "", class: "writing" });
        const counter = el("p", { class: "hint" });
        const boxes = exercise.checklist.map((point) => MB.input({ type: "checkbox", value: point }));
        const words = () => (box.value.match(/\S+/g) || []).length;
        const button = MB.button({ label: "Finish exercise", icon: "check", onclick: () => { finish(); sample.hidden = false; } });
        const sample = el("details", { class: "solution", hidden: !record().exerciseDone }, el("summary", null, "Compare with an example answer"), MB.markdown(exercise.sample));
        const update = () => {
          const enough = words() >= exercise.minWords;
          const checked = boxes.every((one) => one.checked);
          button.disabled = !(enough && checked);
          counter.textContent = `${MB.plural(words(), "word")}${exercise.speaking ? `, about ${Math.round((words() / 130) * 60)} seconds when spoken` : ""}. ` +
            (enough ? (checked ? "Ready to finish." : "Now check each point below.") : `Write at least ${exercise.minWords} words.`);
        };
        if (record().exerciseDone) boxes.forEach((one) => { one.checked = true; });
        box.addEventListener("input", () => { save({ answer: box.value }); update(); });
        boxes.forEach((one) => one.addEventListener("change", update));
        update();
        workSoFar = () => ({ answer: box.value });
        work = [
          MB.field({ label: "Your answer", input: box }), counter,
          el("fieldset", { class: "checklist" }, el("legend", null, "Read your answer again. Tick a point only if it's true."),
            exercise.checklist.map((point, i) => el("label", null, boxes[i], el("span", null, MB.inline(point))))),
          button, sample
        ];
      } else if (exercise.kind === "numbers") {
        const saved = record().answer || [];
        const fields = exercise.fields.map((field, i) => {
          const input = MB.input({ value: saved[i] || "", inputmode: "decimal" });
          const note = el("p", { class: "hint", role: "status" });
          return { ...field, input, note, node: el("div", { class: "number-field" }, MB.field({ label: field.label, input }), field.unit && el("span", null, field.unit), note) };
        });
        // Accepts "$1,200", "1200" and "12,50"
        const read = (text) => {
          const clean = text.replace(/[^\d.,-]/g, "");
          return clean === "" ? NaN : Number(/,\d{1,2}$/.test(clean) && !clean.includes(".") ? clean.replace(",", ".") : clean.replace(/,/g, ""));
        };
        const check = () => {
          save({ answer: fields.map((field) => field.input.value) });
          const right = fields.map((field) => {
            const good = Math.abs(read(field.input.value) - field.answer) <= (field.margin || 0.005);
            MB.fill(field.note, icon(good ? "check" : "x", 16), good ? "Correct" : field.help);
            field.node.className = `number-field ${good ? "is-right" : "is-wrong"}`;
            return good;
          });
          if (right.every(Boolean)) finish();
          else countFailure();
        };
        workSoFar = () => ({ answer: fields.map((field) => `${field.label}: ${field.input.value}`).join("\n") });
        work = el("form", { class: "numbers", onsubmit: (event) => { event.preventDefault(); check(); } },
          fields.map((field) => field.node), MB.button({ label: "Check my answers", icon: "list-checks", type: "submit" }));
      } else if (exercise.kind === "circuit") {
        // A circuit on the workbench: the student chooses parts and switches, the goals decide whether it works
        const bench = MB.circuitBench(exercise.bench, { saved: record().answer, onchange: (chosen) => { save({ answer: chosen }); MB.fill(checks); } });
        const checks = el("div", { role: "status" });
        const check = () => {
          const goals = MB.checkCircuit(exercise, bench.settings());
          const passed = goals.filter((goal) => goal.passed).length;
          MB.fill(checks, MB.testList(goals));
          if (passed === goals.length) finish();
          else countFailure();
        };
        workSoFar = () => ({ answer: Object.entries(bench.settings()).map(([part, value]) => `${part}: ${value}`).join("\n") });
        work = el("div", { class: "stack" }, bench.node, el("div", { class: "row" }, MB.button({ label: "Check my circuit", icon: "list-checks", onclick: check })), checks);
      } else if (exercise.kind === "ladder") {
        // A ladder diagram with gaps: the student writes the conditions, the tests press the buttons
        const lab = MB.ladderExercise(exercise, { saved: record().answer, onchange: (values) => { save({ answer: values }); MB.fill(checks); } });
        const checks = el("div", { role: "status" });
        const check = () => {
          const results = MB.checkLadder(exercise, lab.answers());
          MB.fill(checks, MB.testList(results));
          if (results.every((one) => one.passed)) finish();
          else countFailure();
        };
        workSoFar = () => ({ answer: lab.answers().map((one, i) => `${exercise.rungs[i]}: ${one}`).join("\n") });
        work = el("div", { class: "stack" }, lab.node, el("div", { class: "row" }, MB.button({ label: "Test my ladder", icon: "list-checks", onclick: check })), checks);
      } else {
        // Code: the tests from the course file decide whether it is solved
        let files = { ...exercise.files, ...record().answer };
        workSoFar = () => ({ code: Object.entries(files).map(([name, code]) => (Object.keys(files).length > 1 ? `--- ${name}\n${code}` : code)).join("\n"), language: exercise.kind });
        work = MB.codeLab({
          kind: exercise.kind, files: exercise.files, saved: record().answer, tests: exercise.tests, answers: exercise.answers, world: exercise.world, label: "Your code", about,
          onedit(changed) { files = changed; save({ answer: changed }); },
          onresult({ problem, tests }) {
            if (!problem && tests?.length && tests.every((test) => test.passed)) finish();
            else if (!/^PythonMissing/.test(problem?.message)) countFailure(); // no internet is not a mistake
          }
        }).node;
      }
      if (record().exerciseDone) MB.fill(result, solved("You've solved this exercise."));
      drawHelp();
      const drill = MB.tests.hasDrill(courseId, lessonId) && el("section", { class: "more-exercises panel-grey" }, el("h3", null, "More exercises"),
        el("p", null, course.classes ? "Ten more questions about this lesson and its class, mixed anew every time. Repeat them until they feel easy." : "Ten more questions about this topic, with new numbers every time. Repeat them until they feel easy."), MB.button({ label: "Practice ten more", icon: "rotate-ccw", kind: "plain", small: true, href: `#/test/${courseId}/drill-${lessonId}` }));
      return [MB.markdown(exercise.task), work, result, help, drill];
    };

    // ---------- STEP 5 ----------
    const evaluate = () => {
      const chosen = [...(record().choices || [])]; // the option picked for each question
      const firsts = [...(record().firsts || [])];   // the very first pick, which counts for the result
      const result = el("div");
      const isRight = (question, i) => question.options[chosen[i]]?.right === true;
      const checkAll = () => {
        if (!lesson.quiz.every(isRight)) return;
        save({ quizDone: true });
        MB.progress.checkFinished(courseId, lessonId);
        drawProgress();
        MB.fill(result, solved("Every answer is correct."));
      };
      const questions = lesson.quiz.map((question, i) => {
        const feedback = el("p", { class: "feedback", role: "status" });
        const buttons = question.options.map((option, n) => el("button", {
          type: "button", class: "option",
          onclick: () => { chosen[i] = n; if (!Number.isInteger(firsts[i])) firsts[i] = n; save({ choices: chosen, firsts }); draw(); checkAll(); }
        }, el("span", { class: "option-mark" }), el("span", null, MB.inline(option.text))));
        const draw = () => {
          const picked = question.options[chosen[i]];
          buttons.forEach((button, n) => {
            const isPicked = n === chosen[i];
            button.setAttribute("aria-pressed", String(isPicked));
            button.className = `option${isPicked ? (picked.right ? " option-right" : " option-wrong") : ""}`;
            MB.fill(button.firstChild, isPicked && icon(picked.right ? "check" : "x", 15));
          });
          MB.fill(feedback, picked && [el("strong", null, picked.right ? "Correct. " : "Not quite. "), MB.inline(picked.why)]);
        };
        draw();
        return el("section", { class: "question", role: "group", "aria-label": `Question ${i + 1}` },
          el("h3", null, el("span", null, `${i + 1}.`), el("span", null, MB.inline(question.ask))), question.picture && MB.markdown(question.picture), el("div", { class: "options" }, buttons), feedback);
      });
      if (record().quizDone) MB.fill(result, solved("You've answered every question correctly."));
      const ownTest = found.module.lessons.at(-1) === lesson && MB.tests.levelTest(course, MB.tests.levelNumber(course, lesson)); // after the last lesson of a level
      return [questions, result, lesson.summary && el("section", { class: "why-note" }, el("h3", null, "Summary"), el("ul", null, lesson.summary.map((words) => el("li", null, MB.inline(words))))),
        ownTest && el("section", { class: "more-exercises panel-grey" }, el("h3", null, ownTest.title), el("p", null, `This was the last lesson of the ${course.classes ? "class" : "level"}. ${!course.gate ? "See how much of it stayed in your head." : ownTest.level < course.modules.length ? "Pass this test, and the next level opens." : "This is the final test of the course."}`), MB.button({ label: "Go to the test", icon: "list-checks", small: true, href: `#/test/${courseId}/${ownTest.id}` }))];
    };

    // ---------- STEP 6 ----------
    const build = () => {
      const { project } = lesson;
      const mine = MB.projects.forLesson(courseId, lessonId);
      const isLevelProject = found.module.project === lessonId; // this one counts for the level certificate
      return [
        el("h3", { class: "build-title" }, icon("hammer", 22), isLevelProject ? `Level project: ${project.title}` : project.title),
        MB.markdown(project.brief),
        isLevelProject && el("p", null, el("strong", null, "This one counts for your level certificate. "), course.category === "electronics" ? "It needs a short engineering report, which you write on the project page." : "Finish every step, write what you learned, and mark it as complete on the project page."),
        isOnScreen && MB.onScreenNote(),
        project.parts && [el("h3", null, "What you need"), el("ul", { class: "parts-list" }, project.parts.map((text) => el("li", null, MB.inline(text))))],
        safetyBox([project.safety, course.safety].flat().filter(Boolean)),
        el("h3", null, "Steps"),
        el("ol", { class: "build-steps" }, project.steps.map((text) => el("li", null, MB.inline(text)))),
        // project.lab = the circuit this project starts with. "" is an empty board.
        project.lab !== undefined && el("div", { class: "row" }, MB.button({ label: "Open the Circuit Lab", icon: "zap", kind: mine ? "plain" : undefined, href: `#/lab/${courseId}/${lessonId}` })),
        mine
          ? el("div", { class: "build-mine panel-grey" },
            el("p", null, el("strong", null, mine.completedAt ? "You completed this project." : "You've started this project."), ` ${MB.projects.stepsDone(mine)} of ${MB.plural(mine.steps.length, "step")} done.`),
            el("div", { class: "row" },
              MB.button({ label: "Open project", href: `#/projects/${mine.id}` }),
              MB.projects.hasCode(mine) && MB.button({ label: "Open code", icon: "square-terminal", kind: "plain", href: `#/code/${mine.id}` })))
          : MB.button({
            label: "Start this project", icon: "plus",
            onclick() {
              const created = MB.projects.create({
                name: project.title, description: project.brief.join("\n\n"), category: course.category,
                kind: project.kind || "general", steps: project.steps, files: project.files, lesson: { courseId, lessonId }
              });
              MB.go(`#/projects/${created.id}`);
            }
          })
      ];
    };

    // ---------- PUTTING THE PAGE TOGETHER ----------
    const body = [explain, demonstrate, practice, yourTurn, evaluate, build][now - 1]();
    drawProgress();

    const back = now > 1 && MB.button({ label: MB.steps[now - 2], icon: "arrow-left", kind: "plain", href: link(now - 1) });
    const forward = now < 6
      ? MB.button({ label: `Next: ${MB.steps[now]}`, after: "arrow-right", href: link(now + 1) })
      : next
        ? MB.button({ label: `Next lesson: ${next.title}`, after: "arrow-right", href: `#/lesson/${courseId}/${next.id}` })
        : MB.button({ label: "Back to the course", after: "arrow-right", href: `#/course/${courseId}` });

    return {
      title: `${lesson.title}: ${MB.steps[now - 1]}`,
      content: [
        MB.pageHeader({
          title: lesson.title, text: lesson.goal,
          crumbs: [["Courses", "#/courses"], [MB.findCategory(course.category).title, `#/courses/${course.category}`], [course.title, `#/course/${courseId}`], [`Lesson ${number} of ${total}`]],
          actions: MB.button({ label: "Ask about this lesson", icon: "message-square", kind: "plain", small: true, onclick: () => MB.chat.askAbout(about) })
        }),
        el("div", { class: "columns columns-lesson" },
          el("div", { class: "stack-wide" },
            stepBar,
            el("section", { class: "panel lesson-body" },
              el("h2", { "data-focus": true }, `${now}. ${MB.steps[now - 1]}`),
              el("p", { class: "purpose" }, purpose[now - 1]),
              body),
            el("div", { class: "row row-spread" }, back || el("span"), forward),
            MB.lessonNotes({ course, lesson }),
            MB.lessonFeedback({ course, lesson, step: `${now} ${MB.steps[now - 1]}` }),
            now === 6 && MB.partnerSpace("lesson")), // never next to an exercise
          el("aside", { class: "panel panel-grey outline", "aria-label": "Lessons in this course" }, el("h2", null, course.title), outline,
            MB.courseExtras[courseId] && el("p", { class: "outline-more" }, el("a", { href: `#/final/${courseId}` }, "Final project"), el("a", { href: `#/course/${courseId}` }, "Results and AI in this field"))))
      ],
      leave: course.gate ? (() => { const stop = MB.tests.watchTime(courseId, lessonId); return () => { stop(); MB.closeLabs(); }; })() : MB.closeLabs
    };
  };
})();
