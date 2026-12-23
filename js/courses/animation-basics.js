// animation-basics.js = a course about movement: timing, easing, weight and planning a scene.
// What every part of a lesson means is explained in README.md, under "Add a course".
// The moving examples are small web pages. Open "See the code behind this" to read them.
(() => {
  const { code, webPage: page } = MB;

  MB.addCourse({
    id: "animation-basics",
    category: "animation",
    title: "Animation Basics",
    summary: "Find out why some movement looks alive and some looks like a machine. You work out frames, shape speed, and plan a short scene of your own.",
    level: "Beginner",
    objectives: [
      "Work out how many frames and drawings a movement needs",
      "Choose an easing that fits the movement",
      "Give movement weight with anticipation and follow-through",
      "Plan a short scene as a storyboard with times and sounds"
    ],
    modules: [
      {
        title: "Time and speed",
        lessons: [
          // ------------------------------------------------------------ LESSON 1
          {
            id: "timing",
            title: "Timing and spacing",
            goal: "Work out how many frames a movement needs.",
            minutes: 30,
            words: ["frame", "frames", "fps", "timing", "spacing", "twos", "ones", "speed", "drawing", "drawings", "flip book"],
            explain: [
              "Animation is a row of still pictures. Each picture is called a **frame**. Shown quickly enough, they look like movement.",
              "Films usually have 24 frames per second (**fps**). One second of movement is 24 frames, and half a second is 12.",
              "**Timing** is the number of frames a movement takes. Fewer frames look faster. A door that closes in 6 frames is slammed. In 36 frames, somebody closes it with care.",
              "**Spacing** is how far a thing moves from one frame to the next. Big gaps look fast, small gaps look slow.",
              "You don't always need a new drawing for every frame. Many animators show each drawing for two frames, which is called working **on twos**. One second then needs 12 drawings. Very fast movement looks better **on ones**, with a new drawing for every frame."
            ],
            demo: {
              kind: "web",
              hideCode: true,
              text: "Four balls cover the same distance. The first circle is the start, and every other circle is one drawing.",
              files: {
                "index.html": page("Timing", code`
                  <h2>8 frames</h2>
                  <div class="track" data-frames="8"></div>
                  <h2>24 frames, one second</h2>
                  <div class="track" data-frames="24"></div>
                  <h2>24 frames on twos: 12 drawings</h2>
                  <div class="track" data-frames="24" data-hold="2"></div>
                  <h2>48 frames, two seconds</h2>
                  <div class="track" data-frames="48"></div>
                `, "phone", "style", "script"),
                "style.css": code`
                  body { margin: 18px 20px; font-family: system-ui, sans-serif; }
                  h2 { margin: 0 0 6px; font-size: 15px; }

                  /* The balls are 28px wide, so the track ends 28px before the edge */
                  .track { position: relative; height: 28px; margin: 0 28px 18px 0; }
                  .mark, .ball { position: absolute; box-sizing: border-box; width: 28px; height: 28px; border-radius: 50%; }
                  .mark { border: 1px solid #a9a9b2; }
                  .ball { background: #0a0a0a; }
                `,
                "script.js": code`
                  // Every ball jumps from mark to mark, 24 times per second, like a film
                  for (const track of document.querySelectorAll(".track")) {
                    const frames = Number(track.dataset.frames);
                    const hold = Number(track.dataset.hold || 1); // 2 = every drawing stays for two frames
                    const place = (frame) => (100 * frame) / frames + "%";

                    const add = (name, left) => {
                      const shape = document.createElement("div");
                      shape.className = name;
                      shape.style.left = left;
                      track.append(shape);
                      return shape;
                    };
                    for (let frame = 0; frame <= frames; frame += hold) add("mark", place(frame));
                    const ball = add("ball", place(0));

                    const pause = 18; // frames to wait at the end
                    const draw = (time) => {
                      const now = Math.floor((time / 1000) * 24) % (frames + pause);
                      const frame = Math.min(frames, now);
                      ball.style.left = place(frame - (frame % hold));
                      requestAnimationFrame(draw);
                    };
                    requestAnimationFrame(draw);
                  }
                `
              },
              notes: [
                "The ball with 8 frames has big gaps between its drawings, so it looks fast.",
                "The second and the third ball take the same time. The third needs only half the drawings. Can you see the difference?",
                "Each ball waits a moment at the end. That pause is timing too: it gives viewers time to look."
              ]
            },
            practice: {
              text: "Act it out. Use the stopwatch on your phone, or say \"one thousand one\", which takes about a second.",
              steps: [
                { task: "Wave hello, once from left to right. How long does it take, and how many frames is that?", answer: "For most people it is about half a second, so 12 frames." },
                { task: "Now wave like somebody who is very tired. How many frames?", answer: "Perhaps a second and a half: 36 frames. The movement is the same, but now it tells a different story." },
                { task: "Something bangs, and a character turns their head in 4 frames. How many seconds is that?", answer: "4 ÷ 24 is about 0.17 seconds. That is quick enough to look like a shock. Hold the last drawing for at least 12 frames, so viewers can read the face." },
                { task: "A scene lasts 5 seconds and is animated on twos. How many drawings do you need?", answer: "5 × 24 = 120 frames. Each drawing stays for two frames, so you need 60 drawings." }
              ]
            },
            exercise: {
              kind: "numbers",
              task: [
                "You're planning a scene with 24 frames per second. A bird lands on a branch, looks around, and flies off.",
                "Landing and flying off are animated on ones. Looking around is animated on twos."
              ],
              fields: [
                { label: "The bird lands in 0.5 seconds. How many frames?", unit: "frames", answer: 12, help: "One second has 24 frames. How many are in half a second?" },
                { label: "It looks around for 2 seconds. How many drawings?", unit: "drawings", answer: 24, help: "Work out the frames first. On twos, each drawing stays for two of them." },
                { label: "It flies off in 18 frames. How many seconds?", unit: "seconds", answer: 0.75, help: "Divide the frames by 24." },
                { label: "How long is the whole scene?", unit: "seconds", answer: 3.25, help: "Add up the three parts. All of them must be in seconds." },
                { label: "How many drawings does the whole scene need?", unit: "drawings", answer: 54, help: "On ones, every frame needs its own drawing. Add the drawings of all three parts." }
              ],
              hints: [
                "Write the three parts in a row: landing, looking around, flying off. Under each one, note the seconds, the frames and the drawings.",
                "Seconds × 24 = frames. Frames ÷ 24 = seconds.",
                "On ones, drawings = frames. On twos, drawings = frames ÷ 2."
              ],
              solution: "| Part | Seconds | Frames | Drawings |\n|---|---|---|---|\n| Landing, on ones | 0.5 | 12 | 12 |\n| Looking around, on twos | 2 | 48 | 24 |\n| Flying off, on ones | 0.75 | 18 | 18 |\n| Whole scene | 3.25 | 78 | 54 |"
            },
            quiz: [
              {
                ask: "The same door closes in 5 frames in one film and in 40 frames in another. What do viewers think?",
                options: [
                  { text: "In the first film somebody slams it, in the second somebody closes it with care", right: true, why: "The timing alone tells them something about the person." },
                  { text: "The first door is heavier", why: "Heavy things need more time to get moving, so the second door would seem heavier." },
                  { text: "Nothing, because it is the same door", why: "The drawings may be the same. The time they take still changes what people feel." }
                ]
              },
              {
                ask: "How many drawings do 4 seconds on twos need, at 24 frames per second?",
                options: [
                  { text: "96", why: "That is the number of frames. On twos, each drawing covers two of them." },
                  { text: "48", right: true, why: "4 × 24 = 96 frames, and 96 ÷ 2 = 48 drawings." },
                  { text: "8", why: "Start with the frames: one second alone has 24." }
                ]
              },
              {
                ask: "In a row of drawings, the gaps get bigger and bigger. What does the thing do?",
                options: [
                  { text: "It speeds up", right: true, why: "It covers more distance in each frame." },
                  { text: "It slows down", why: "Then the gaps would get smaller." },
                  { text: "It keeps its speed", why: "At a steady speed, all gaps are the same." }
                ]
              }
            ],
            project: {
              title: "A bouncing ball on paper",
              brief: ["Make a flip book with a ball that drops and bounces. Animators start with this one, because the timing shows at once how heavy the ball is."],
              steps: [
                "Take a small notepad or 24 sticky notes. Number the pages.",
                "Draw the ground at the same height on every page.",
                "Draw the fall in 6 drawings. The gaps get bigger toward the ground.",
                "Draw the way up in 6 drawings. The gaps get smaller toward the top.",
                "Flip through it. If it floats, take out drawings. If it's too quick, add some near the top.",
                "Fill the other pages with a second, lower bounce.",
                "Ask somebody what the ball is made of. If they say rubber or stone, your timing told them."
              ]
            }
          },
          // ------------------------------------------------------------ LESSON 2
          {
            id: "easing",
            title: "Speed up, slow down",
            goal: "Give a movement the right easing.",
            minutes: 35,
            words: ["easing", "ease", "linear", "slow", "fast", "cubic-bezier", "css", "accelerate", "brake"],
            explain: [
              "A car needs time to get going and time to brake. Almost everything around us does. If something moves at one steady speed and stops from one frame to the next, it looks like a machine.",
              "Changing the speed during a movement is called **easing**. These are the four common kinds, with their names in CSS:",
              "| Name | What happens | Fits |\n|---|---|---|\n| `linear` | The same speed all the time | A conveyor belt, falling snow |\n| `ease-in` | Starts slowly, ends fast | A stone that drops |\n| `ease-out` | Starts fast, ends slowly | A puck after the hit, a menu that opens |\n| `ease-in-out` | Slow at both ends | An elevator, a train between two stations |",
              "Be careful with the names. Some animation programs say *ease in* when a movement slows down into its last pose, which is the opposite. Always look at the movement itself.",
              "In this lesson you change real values in CSS. In `animation: ride 3s linear infinite`, `ride` is the name of the movement, `3s` is the time, and `linear` is the easing. `infinite` repeats it forever."
            ],
            demo: {
              kind: "web",
              hideCode: true,
              text: "All four balls start and arrive together. Each circle shows where the ball is after the same amount of time.",
              files: {
                "index.html": page("Easing", code`
                  <h2>linear</h2>
                  <div class="track" data-easing="linear"></div>
                  <h2>ease-in</h2>
                  <div class="track" data-easing="ease-in"></div>
                  <h2>ease-out</h2>
                  <div class="track" data-easing="ease-out"></div>
                  <h2>ease-in-out</h2>
                  <div class="track" data-easing="ease-in-out"></div>
                `, "phone", "style", "script"),
                "style.css": code`
                  body { margin: 18px 20px; font-family: system-ui, sans-serif; }
                  h2 { margin: 0 0 6px; font-size: 15px; }
                  .track { position: relative; height: 28px; margin: 0 28px 18px 0; }
                  .mark, .ball { position: absolute; box-sizing: border-box; width: 28px; height: 28px; border-radius: 50%; }
                  .mark { border: 1px solid #a9a9b2; }
                  .ball { background: #0a0a0a; }
                `,
                "script.js": code`
                  const seconds = 3;      // one round
                  const moving = 0.65;    // the part of it in which the ball moves. Then it waits.
                  const marks = 14;

                  for (const track of document.querySelectorAll(".track")) {
                    const ball = document.createElement("div");
                    ball.className = "ball";
                    track.append(ball);
                    const movement = ball.animate([
                      { left: "0%", easing: track.dataset.easing },
                      { left: "100%", offset: moving },
                      { left: "100%" }
                    ], { duration: seconds * 1000, iterations: Infinity });

                    // Stop the ball at equal moments and leave a mark at each place
                    movement.pause();
                    for (let i = 0; i <= marks; i++) {
                      movement.currentTime = seconds * 1000 * moving * (i / marks);
                      const mark = document.createElement("div");
                      mark.className = "mark";
                      mark.style.left = (100 * parseFloat(getComputedStyle(ball).left)) / track.clientWidth + "%";
                      ball.before(mark);
                    }
                    movement.currentTime = 0;
                    movement.play();
                  }
                `
              },
              notes: [
                "With `linear`, all gaps are equal. Nothing tells you that the ball is about to stop.",
                "With `ease-in`, the gaps grow. The ball hits the end at full speed.",
                "With `ease-out`, they shrink. It looks as if the ball rolls to a stop.",
                "Look at the marks of `ease-in-out`. Where is the ball fastest?"
              ]
            },
            practice: {
              kind: "web",
              text: "This train runs between two stations. Change its easing in `style.css`.",
              files: {
                "index.html": page("Train", code`
                  <div class="rails">
                    <div class="train"></div>
                  </div>
                `, "phone", "style"),
                "style.css": code`
                  body {
                    margin: 40px 20px;
                  }

                  .rails {
                    position: relative;
                    height: 50px;
                    border-bottom: 4px solid #0a0a0a;
                  }

                  .train {
                    position: absolute;
                    bottom: 3px;
                    width: 96px;
                    height: 34px;
                    background: #0a0a0a;
                    border-radius: 4px 16px 3px 3px;
                    animation: ride 3s linear infinite alternate;
                  }

                  /* The movement: from the left end to the right end */
                  @keyframes ride {
                    from { left: 0; }
                    to   { left: calc(100% - 96px); }
                  }
                `
              },
              steps: [
                { task: "Watch the train at both stations. What would happen to the passengers?", answer: "They would fall over. The train is at full speed from the first moment and stops within one frame." },
                { task: "Give it a gentle start and a gentle stop. Which easing do you need?", language: "css", code: "animation: ride 3s ease-in-out infinite alternate;" },
                { task: "Try `ease-in` on it. Where does it look wrong?", answer: "At the right station. The train hits the end at full speed. `alternate` then plays the same movement backward, so it also leaves at full speed. At the left station, everything is gentle." },
                { task: "Make the train feel heavier. You need `ease-in-out` again and a different time.", answer: "Heavy things take longer. Try 5 seconds.", language: "css", code: "animation: ride 5s ease-in-out infinite alternate;" },
                { task: "You can also shape the speed yourself. Replace `ease-in-out` with `cubic-bezier(0.8, 0, 0.2, 1)`. Then change the first and the third number.", answer: "The first two numbers shape the start and the last two the end. A bigger first number makes the start slower. A smaller third number makes the stop softer.", language: "css", code: "animation: ride 5s cubic-bezier(0.8, 0, 0.2, 1) infinite alternate;" }
              ]
            },
            exercise: {
              kind: "web",
              task: [
                "Three things move, and all of them look like machines. Give each one the easing it needs. You only have to change the three lines at the top of `style.css`.",
                "- The **elevator** starts gently and stops gently.\n- The **ball** drops. It starts slowly and gets faster until it hits the ground. The fall takes between 0.4 and 0.8 seconds.\n- The **puck** was just hit. It starts fast and slides to a gentle stop."
              ],
              files: {
                "index.html": page("Three movements", code`
                  <div class="scene">
                    <figure><div class="room"><div class="elevator"></div></div><figcaption>Elevator</figcaption></figure>
                    <figure><div class="room"><div class="ball"></div></div><figcaption>Ball</figcaption></figure>
                    <figure><div class="room"><div class="puck"></div></div><figcaption>Puck</figcaption></figure>
                  </div>
                `, "phone", "style"),
                "style.css": code`
                  /* CHANGE THESE THREE LINES. The order is: name, time, easing. */
                  .elevator { animation: go-up 3s linear infinite alternate; }
                  .ball     { animation: drop 3s linear infinite; }
                  .puck     { animation: slide 2s linear infinite; }

                  /* The rest is finished */
                  body { margin: 16px; font-family: system-ui, sans-serif; }
                  .scene { display: grid; grid-template-columns: 1fr 1fr 2fr; gap: 14px; }
                  figure { margin: 0; }
                  figcaption { margin-top: 8px; font-size: 15px; }
                  .room { position: relative; height: 230px; border: 1px solid #0a0a0a; }
                  .room div { position: absolute; background: #0a0a0a; }
                  .elevator { left: 20%; width: 60%; height: 64px; }
                  .ball { left: calc(50% - 17px); width: 34px; height: 34px; border-radius: 50%; }
                  .puck { bottom: 0; width: 44px; height: 14px; border-radius: 3px; }

                  @keyframes go-up { from { top: 164px; } to { top: 0; } }
                  @keyframes drop  { from { top: 0; } to { top: 194px; } }
                  @keyframes slide { from { left: 0; } to { left: calc(100% - 44px); } }
                `
              },
              tests: code`
                // Measures which part of the way is done after a part of the time
                const watch = (selector) => {
                  const thing = find(selector);
                  const animation = thing.getAnimations()[0];
                  check(animation, \`\${selector} doesn't move anymore. Its line needs a name, a time and an easing, with spaces between them.\`);
                  animation.pause();
                  const { duration } = animation.effect.getComputedTiming();
                  const place = (part) => {
                    animation.currentTime = duration * part;
                    const box = thing.getBoundingClientRect();
                    return box.left + box.top; // each thing moves in one direction only
                  };
                  const start = place(0);
                  const way = place(0.999) - start;
                  const result = {
                    seconds: duration / 1000,
                    first: Math.round((100 * (place(0.1) - start)) / way),
                    last: Math.round((100 * (way + start - place(0.9))) / way)
                  };
                  animation.play();
                  return result;
                };

                test("The elevator starts gently", () => {
                  const { first } = watch(".elevator");
                  check(first < 7, \`In the first tenth of the time it already covers \${first}% of the way. A gentle start covers less than 7%.\`);
                });
                test("The elevator stops gently", () => {
                  const { last } = watch(".elevator");
                  check(last < 7, \`In the last tenth of the time it still covers \${last}% of the way. A gentle stop covers less than 7%.\`);
                });
                test("The ball starts slowly and gets faster", () => {
                  const { first, last } = watch(".ball");
                  check(first < 7, \`In the first tenth of the time it already covers \${first}% of the way. A falling ball starts slower.\`);
                  check(last > 13, \`In the last tenth of the time it covers only \${last}% of the way. It should still be speeding up when it hits the ground.\`);
                });
                test("The fall takes between 0.4 and 0.8 seconds", () => {
                  const { seconds } = watch(".ball");
                  check(seconds >= 0.4 && seconds <= 0.8, \`The fall takes \${seconds} seconds.\`);
                });
                test("The puck starts fast and slides to a gentle stop", () => {
                  const { first, last } = watch(".puck");
                  check(first > 13, \`In the first tenth of the time it covers only \${first}% of the way. After a hit it should shoot off.\`);
                  check(last < 7, \`In the last tenth of the time it still covers \${last}% of the way, so it stops too suddenly.\`);
                });
              `,
              hints: [
                "Look at the table in step 1. Which line fits an elevator, a stone that drops, a puck after the hit?",
                "The easing is the word `linear`. Replace it, and leave the other words as they are.",
                "The time of the ball is still `3s`. Half a second is written `0.5s`."
              ],
              solution: {
                "style.css": code`
                  /* CHANGE THESE THREE LINES. The order is: name, time, easing. */
                  .elevator { animation: go-up 3s ease-in-out infinite alternate; }
                  .ball     { animation: drop 0.6s ease-in infinite; }
                  .puck     { animation: slide 2s ease-out infinite; }

                  /* The rest is finished */
                  body { margin: 16px; font-family: system-ui, sans-serif; }
                  .scene { display: grid; grid-template-columns: 1fr 1fr 2fr; gap: 14px; }
                  figure { margin: 0; }
                  figcaption { margin-top: 8px; font-size: 15px; }
                  .room { position: relative; height: 230px; border: 1px solid #0a0a0a; }
                  .room div { position: absolute; background: #0a0a0a; }
                  .elevator { left: 20%; width: 60%; height: 64px; }
                  .ball { left: calc(50% - 17px); width: 34px; height: 34px; border-radius: 50%; }
                  .puck { bottom: 0; width: 44px; height: 14px; border-radius: 3px; }

                  @keyframes go-up { from { top: 164px; } to { top: 0; } }
                  @keyframes drop  { from { top: 0; } to { top: 194px; } }
                  @keyframes slide { from { left: 0; } to { left: calc(100% - 44px); } }
                `
              }
            },
            quiz: [
              {
                ask: "A title slides in from the side and should come to rest gently. Which easing fits?",
                options: [
                  { text: "`ease-in`", why: "That one starts slowly and arrives at full speed." },
                  { text: "`ease-out`", right: true, why: "It comes in fast and slows down before it stops." },
                  { text: "`linear`", why: "It would stop from one frame to the next." }
                ]
              },
              {
                ask: "Which movement can be `linear`?",
                options: [
                  { text: "A person who stands up", why: "People start slowly and slow down again before they stand still." },
                  { text: "Boxes on a conveyor belt", right: true, why: "The belt keeps its speed, so the boxes do too." },
                  { text: "An apple that falls from a tree", why: "It gets faster until it hits the ground." }
                ]
              },
              {
                ask: "Your movement looks right, but too light. What do you try first?",
                options: [
                  { text: "Give it more time", right: true, why: "Heavy things need longer to get going and to stop." },
                  { text: "Make it linear", why: "Then it loses its start and its stop, and looks like a machine." },
                  { text: "Make it faster", why: "Quick movement makes things look lighter." }
                ]
              }
            ],
            project: {
              title: "A title that moves",
              kind: "web",
              brief: ["Animate a short title for a video, a team or a class. It comes in, stays long enough to be read, and leaves again."],
              steps: [
                "Choose the words. Two to four are enough.",
                "Decide how it should feel, for example calm, funny or urgent.",
                "Let it come in with an easing and a time that fit this feeling.",
                "Keep it still until you have read it aloud twice.",
                "Let it leave a little faster than it came.",
                "Show it to somebody and ask which feeling they got. Change the time or the easing if they name a different one."
              ],
              files: {
                "index.html": page("Title", "<h1 class=\"title\">Night Owls</h1>\n", "phone", "style"),
                "style.css": code`
                  body {
                    margin: 0;
                    overflow: hidden;
                    font-family: system-ui, sans-serif;
                  }

                  .title {
                    margin: 90px 30px;
                    font-size: 48px;
                    animation: show 5s linear infinite;
                  }

                  /* 0% is the start, 100% is the end. From 30% to 80% it stays in its place. */
                  @keyframes show {
                    0%   { transform: translateX(-120%); }
                    30%  { transform: translateX(0); }
                    80%  { transform: translateX(0); }
                    100% { transform: translateX(120%); }
                  }
                `
              }
            }
          }
        ]
      },
      {
        title: "Weight and story",
        lessons: [
          // ------------------------------------------------------------ LESSON 3
          {
            id: "anticipation",
            title: "Prepare and settle",
            goal: "Give a jump weight with extra poses.",
            minutes: 40,
            words: ["anticipation", "follow-through", "squash", "stretch", "keyframes", "pose", "jump", "weight", "overshoot", "css"],
            explain: [
              "Before you jump, you bend your knees. Before you throw, your arm goes back. This small movement in the other direction is called **anticipation**. It shows where the power comes from, and it tells viewers where to look.",
              "Things don't stop all at once either. When you land, your knees give way, and your jacket and your hair arrive a little later. That is **follow-through**.",
              "**Squash and stretch** shows what something is made of. A rubber ball gets flat when it hits the ground. A stone doesn't. If something gets lower, make it wider too, because no material disappears.",
              "In CSS, `@keyframes` describes a movement as a list of poses. `0%` is the first pose and `100%` the last. You can add as many between them as you need, and the browser fills in the frames.",
              "Two commands are enough for this lesson. `translateY(-120px)` lifts something by 120 pixels. `scale(1.2, 0.8)` makes it 20% wider and 20% lower."
            ],
            demo: {
              kind: "web",
              hideCode: true,
              text: "Both boxes jump to the same height and take the same time.",
              files: {
                "index.html": page("Two jumps", code`
                  <div class="scene">
                    <figure><div class="floor"><div class="box plain"></div></div><figcaption>Up and down</figcaption></figure>
                    <figure><div class="floor"><div class="box alive"></div></div><figcaption>Bend, jump, land, settle</figcaption></figure>
                  </div>
                `, "phone", "style"),
                "style.css": code`
                  body { margin: 20px; font-family: system-ui, sans-serif; }
                  .scene { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
                  figure { margin: 0; }
                  figcaption { margin-top: 10px; font-size: 15px; text-align: center; }

                  .floor { position: relative; height: 230px; border-bottom: 4px solid #0a0a0a; }
                  .box {
                    position: absolute; bottom: 0; left: calc(50% - 32px); width: 64px; height: 64px;
                    background: #0a0a0a;
                    transform-origin: bottom; /* squash toward the ground, not toward the middle */
                    animation: 2.2s infinite;
                  }
                  .plain { animation-name: plain; }
                  .alive { animation-name: alive; }

                  @keyframes plain {
                    0%, 15%   { transform: translateY(0); }
                    40%       { transform: translateY(-130px); }
                    65%, 100% { transform: translateY(0); }
                  }

                  @keyframes alive {
                    0%   { transform: translateY(0) scale(1, 1); }
                    15%  { transform: translateY(0) scale(1.24, 0.66); animation-timing-function: ease-out; }  /* bend */
                    40%  { transform: translateY(-130px) scale(0.92, 1.1); animation-timing-function: ease-in; } /* jump */
                    62%  { transform: translateY(0) scale(0.94, 1.08); }                                       /* touch the ground */
                    69%  { transform: translateY(0) scale(1.2, 0.72); }                                        /* give way */
                    80%  { transform: translateY(0) scale(0.97, 1.05); }                                       /* spring back */
                    88%, 100% { transform: translateY(0) scale(1, 1); }                                        /* stand still */
                  }
                `
              },
              notes: [
                "Cover the right box with your hand and look only at the left one. It moves, but nothing seems to make it move.",
                "The right box gets low before it leaves the ground. You know that it is going to jump before it does.",
                "After landing it goes too low, then a little too high, then it rests. Each correction is smaller than the one before."
              ]
            },
            practice: {
              kind: "web",
              text: "This box runs from left to right. Add poses to `@keyframes dash` until it looks as if it wants to get there.",
              files: {
                "index.html": page("Dash", code`
                  <div class="floor">
                    <div class="box"></div>
                  </div>
                `, "phone", "style"),
                "style.css": code`
                  body { margin: 40px 10px; }
                  .floor { height: 70px; border-bottom: 4px solid #0a0a0a; }

                  .box {
                    width: 50px;
                    height: 50px;
                    margin-left: 40px;
                    position: relative;
                    top: 20px;
                    background: #0a0a0a;
                    transform-origin: bottom;
                    animation: dash 2s ease-in-out infinite;
                  }

                  @keyframes dash {
                    0%   { transform: translateX(0); }
                    100% { transform: translateX(170px); }
                  }
                `
              },
              steps: [
                { task: "Stand up and run three steps, then stop. What does your body do just before you start, and just after you stop?", answer: "Before: you lean back or bend your knees. After: your upper body keeps going for a moment, then you find your balance." },
                { task: "Add the preparation: at 25%, the box is 25px too far to the left.", language: "css", code: "@keyframes dash {\n  0%   { transform: translateX(0); }\n  25%  { transform: translateX(-25px); }\n  100% { transform: translateX(170px); }\n}" },
                { task: "Now let it run too far. At 60% it is at 190px, and from 75% on it stands at 170px.", answer: "The time from 75% to 100% is a pause, so viewers can see that it has arrived.", language: "css", code: "@keyframes dash {\n  0%   { transform: translateX(0); }\n  25%  { transform: translateX(-25px); }\n  60%  { transform: translateX(190px); }\n  75%  { transform: translateX(170px); }\n  100% { transform: translateX(170px); }\n}" },
                { task: "Let the box lean back before the run and tip forward when it stops. Add `skewX(12deg)` at 25% and `skewX(-12deg)` at 60%. The poses at 75% and 100% get `skewX(0deg)`.", language: "css", code: "@keyframes dash {\n  0%   { transform: translateX(0) skewX(0deg); }\n  25%  { transform: translateX(-25px) skewX(12deg); }\n  60%  { transform: translateX(190px) skewX(-12deg); }\n  75%  { transform: translateX(170px) skewX(0deg); }\n  100% { transform: translateX(170px) skewX(0deg); }\n}" },
                { task: "Double the numbers at 25% and 60%. Is it funnier, or just wrong? Then choose the values you like best.", answer: "Big values suit a cartoon. For a menu or a title, stay small. There is no right answer, but decide on a style and stay with it." }
              ]
            },
            exercise: {
              kind: "web",
              task: [
                "This box flies up and comes down without any effort. Add poses to `@keyframes jump` so that it looks like a real jump:",
                "- Before it leaves the ground, it gets lower and wider.\n- It still jumps at least 100px high.\n- When it lands, it gives way and gets lower again.\n- At the end it stands on the ground in its normal shape."
              ],
              files: {
                "index.html": page("Jump", code`
                  <div class="floor">
                    <div class="box"></div>
                  </div>
                `, "phone", "style"),
                "style.css": code`
                  @keyframes jump {
                    0%   { transform: translateY(0) scale(1, 1); }
                    50%  { transform: translateY(-120px) scale(1, 1); }
                    100% { transform: translateY(0) scale(1, 1); }
                  }

                  /* The rest is finished */
                  body { margin: 20px; }
                  .floor { position: relative; height: 230px; border-bottom: 4px solid #0a0a0a; }
                  .box {
                    position: absolute; bottom: 0; left: calc(50% - 32px); width: 64px; height: 64px;
                    background: #0a0a0a; transform-origin: bottom;
                    animation: jump 2s ease-in-out infinite;
                  }
                `
              },
              tests: code`
                // Looks at the jump 100 times, like a slow-motion camera.
                // lift = pixels above the ground, high and wide = size in percent
                const film = () => {
                  const box = find(".box");
                  const animation = box.getAnimations()[0];
                  check(animation, "The box doesn't move anymore. Does every pose have a { and a }?");
                  animation.pause();
                  const { duration } = animation.effect.getComputedTiming();
                  const look = (part) => { animation.currentTime = duration * part; return box.getBoundingClientRect(); };
                  const ground = find(".floor").getBoundingClientRect().top + find(".floor").clientHeight;
                  const pictures = [];
                  for (let i = 0; i <= 100; i++) {
                    const now = look(Math.min(i / 100, 0.9999));
                    pictures.push({ lift: ground - now.bottom, high: Math.round((100 * now.height) / box.offsetHeight), wide: Math.round((100 * now.width) / box.offsetWidth) });
                  }
                  animation.play();
                  const inAir = pictures.map((p, i) => (p.lift > 5 ? i : -1)).filter((i) => i >= 0);
                  check(inAir.length > 0, "The box never leaves the ground.");
                  const lowest = (list) => list.reduce((low, p) => (p.high < low.high ? p : low), { high: 100, wide: 100 });
                  return {
                    top: Math.round(Math.max(...pictures.map((p) => p.lift))),
                    before: lowest(pictures.slice(0, inAir[0])),
                    after: lowest(pictures.slice(inAir[inAir.length - 1] + 1)),
                    end: pictures[100]
                  };
                };

                test("Before the jump, the box gets lower", () => {
                  const { before } = film();
                  check(before.high <= 90, before.high >= 100 ? "The box leaves the ground at its full height. Add a pose between 0% and 50%." : \`It only gets down to \${before.high}% of its height. Go to 90% or less.\`);
                });
                test("When it gets lower, it also gets wider", () => {
                  const { before } = film();
                  check(before.wide >= 105, \`At its lowest point the box is \${before.wide}% wide. Make it wider than normal, because no material disappears.\`);
                });
                test("It jumps at least 100px high", () => {
                  const { top } = film();
                  check(top >= 100, \`It jumps only \${top}px high.\`);
                });
                test("When it lands, it gives way", () => {
                  const { after } = film();
                  check(after.high <= 90, after.high >= 100 ? "The box lands like a stone. Add a pose on the ground between 50% and 100%." : \`After landing it only goes down to \${after.high}% of its height. Go to 90% or less.\`);
                });
                test("At the end it stands on the ground in its normal shape", () => {
                  const { end } = film();
                  check(Math.abs(end.lift) < 2, "At 100%, the box should be on the ground: translateY(0).");
                  check(Math.abs(end.high - 100) < 2 && Math.abs(end.wide - 100) < 2, "At 100%, the box should have its normal shape: scale(1, 1).");
                });
              `,
              hints: [
                "Act out the jump in slow motion. How many poses are there? You need at least two more than the three in the code.",
                "The first new pose comes at about 20%. The box is still on the ground, so it has `translateY(0)`. In `scale(width, height)`, the first number goes above 1 and the second one below 1.",
                "The second new pose comes at about 75%. It looks a lot like the first one."
              ],
              solution: {
                "style.css": code`
                  @keyframes jump {
                    0%   { transform: translateY(0) scale(1, 1); }
                    20%  { transform: translateY(0) scale(1.2, 0.7); }
                    50%  { transform: translateY(-120px) scale(0.9, 1.1); }
                    75%  { transform: translateY(0) scale(1.15, 0.8); }
                    100% { transform: translateY(0) scale(1, 1); }
                  }

                  /* The rest is finished */
                  body { margin: 20px; }
                  .floor { position: relative; height: 230px; border-bottom: 4px solid #0a0a0a; }
                  .box {
                    position: absolute; bottom: 0; left: calc(50% - 32px); width: 64px; height: 64px;
                    background: #0a0a0a; transform-origin: bottom;
                    animation: jump 2s ease-in-out infinite;
                  }
                `
              }
            },
            quiz: [
              {
                ask: "What is anticipation?",
                options: [
                  { text: "A small movement that prepares the big one", right: true, why: "The knees bend before the jump, the arm goes back before the throw." },
                  { text: "The moment in which nothing moves", why: "That is a pause. It can be useful too, but it doesn't prepare anything." },
                  { text: "Drawing the last frame first", why: "Some animators do start with the important poses, but that is a way of working." }
                ]
              },
              {
                ask: "A rubber ball hits the ground, and you make it half as high. What else do you change?",
                options: [
                  { text: "Nothing", why: "Then it looks as if half of the ball has disappeared." },
                  { text: "It gets wider", right: true, why: "The rubber has to go somewhere. The ball changes its shape and keeps its size." },
                  { text: "It gets darker", why: "Its color doesn't change when it hits the ground." }
                ]
              },
              {
                ask: "A dog runs and suddenly stops. Where do you see follow-through?",
                options: [
                  { text: "It crouches before it starts running", why: "That is anticipation, because it comes before the movement." },
                  { text: "Its ears swing forward and then come back", right: true, why: "The body has stopped, but the loose parts keep going for a moment." },
                  { text: "It runs at the same speed all the way", why: "That is linear movement." }
                ]
              }
            ],
            project: {
              title: "A box with a personality",
              kind: "web",
              brief: ["Make a plain box look scared, proud, tired or cheeky, using only the way it moves. No face and no text."],
              steps: [
                "Choose one feeling and act it out in front of a mirror.",
                "Write down the poses you see, in order, with a time for each one.",
                "Turn the poses into `@keyframes`.",
                "Check the start: does something prepare the movement?",
                "Check the end: does it settle, or does it just stop?",
                "Show it to three people without saying the feeling. Count how many guess it, then change one thing and try again."
              ],
              files: {
                "index.html": page("Personality", "<div class=\"floor\">\n  <div class=\"box\"></div>\n</div>\n", "phone", "style"),
                "style.css": code`
                  body { margin: 20px; }
                  .floor { position: relative; height: 230px; border-bottom: 4px solid #0a0a0a; }

                  .box {
                    position: absolute;
                    bottom: 0;
                    left: calc(50% - 32px);
                    width: 64px;
                    height: 64px;
                    background: #0a0a0a;
                    transform-origin: bottom;
                    animation: feeling 3s ease-in-out infinite;
                  }

                  /* Your poses go here. rotate(5deg) and translateX(10px) work too. */
                  @keyframes feeling {
                    0%   { transform: scale(1, 1); }
                    50%  { transform: scale(1.05, 0.95); }
                    100% { transform: scale(1, 1); }
                  }
                `
              }
            }
          },
          // ------------------------------------------------------------ LESSON 4
          {
            id: "storyboard",
            title: "Plan a scene",
            goal: "Draw a storyboard with shots, sounds and times.",
            minutes: 40,
            words: ["storyboard", "panel", "shot", "close-up", "wide", "scene", "story", "plan", "animatic", "camera"],
            explain: [
              "A **storyboard** is a comic of your film. You draw one small picture, called a **panel**, for every shot. Changing a sketch takes a minute. Changing a finished animation can take days.",
              "The drawings can be simple. Stick figures and arrows are enough, as long as people understand what happens.",
              "Write four things under each panel: what we see, what moves, what we hear, and how many seconds it lasts.",
              "Choose how close the camera is:",
              "| Shot | What it shows | Use it when |\n|---|---|---|\n| Wide | The whole place | A scene begins, or somebody should look small |\n| Medium | A person down to the waist or knees | You want to see what somebody does |\n| Close-up | A face or one detail | Everybody has to notice something |",
              "A short scene works well if somebody wants something and something gets in the way. At the end, something is different from the beginning."
            ],
            demo: {
              kind: "web",
              hideCode: true,
              text: "A scene in four panels:",
              files: {
                "index.html": page("Storyboard", code`
                  <ol>
                    <li>
                      <svg viewBox="0 0 160 90" role="img" aria-label="A small child stands far from a tall tree. A kite is stuck at the top.">
                        <path class="line" d="M4 80 H156"/>
                        <path class="line" d="M112 80 V50"/>
                        <circle class="tree" cx="112" cy="32" r="23"/>
                        <path class="kite" d="M98 12 L108 22 L98 38 L88 22 Z"/>
                        <circle class="head" cx="36" cy="62" r="3.6"/>
                        <path class="line" d="M36 66 V73 M36 68 L31 71 M36 68 L41 71 M36 73 L33 80 M36 73 L39 80"/>
                      </svg>
                      <b>1. Wide, 3 s</b>
                      <span>The kite is stuck in the tree. Wind.</span>
                    </li>
                    <li>
                      <svg viewBox="0 0 160 90" role="img" aria-label="The child jumps with both arms up and can't reach the kite.">
                        <path class="line" d="M4 84 H156"/>
                        <path class="tree" d="M52 0 C56 20 78 24 92 16 C104 24 126 18 128 0"/>
                        <path class="kite" d="M90 0 L98 8 L90 24 L82 8 Z"/>
                        <circle class="head" cx="90" cy="47" r="7"/>
                        <path class="line" d="M90 54 V66 M90 57 L73 41 M90 57 L107 41 M90 66 L83 76 M90 66 L98 75"/>
                        <path class="arrow" d="M124 78 V48 M119 54 L124 47 L129 54 M119 72 L124 79 L129 72"/>
                      </svg>
                      <b>2. Medium, 2 s</b>
                      <span>The child jumps and can't reach it. Hop, hop.</span>
                    </li>
                    <li>
                      <svg viewBox="0 0 160 90" role="img" aria-label="Close-up of the child looking up. The string of the kite hangs right beside the head.">
                        <circle class="head big" cx="66" cy="56" r="29"/>
                        <circle cx="57" cy="45" r="2.6"/>
                        <circle cx="75" cy="45" r="2.6"/>
                        <path class="line" d="M59 66 Q66 61 73 66"/>
                        <path class="line" d="M118 0 C122 20 112 36 118 58 q4 8 -2 9 q-6 -1 -1 -8"/>
                        <path class="arrow" d="M104 78 H134 M110 73 L103 78 L110 83 M128 73 L135 78 L128 83"/>
                      </svg>
                      <b>3. Close-up, 2 s</b>
                      <span>The string swings beside the child's head. A short, high sound.</span>
                    </li>
                    <li>
                      <svg viewBox="0 0 160 90" role="img" aria-label="The child holds the string, and the kite flies high in the sky.">
                        <path class="line" d="M4 80 H156"/>
                        <path class="kite" d="M122 10 L132 20 L122 36 L112 20 Z"/>
                        <path class="line" d="M45 66 C70 62 96 48 122 36"/>
                        <circle class="head" cx="38" cy="60" r="4.4"/>
                        <path class="line" d="M38 65 V73 M38 67 L45 66 M38 67 L32 71 M38 73 L34 80 M38 73 L42 80"/>
                        <path class="arrow" d="M20 24 H48 M42 19 L49 24 L42 29"/>
                      </svg>
                      <b>4. Wide, 4 s</b>
                      <span>The kite flies again. Wind and music.</span>
                    </li>
                  </ol>
                `, "phone", "style"),
                "style.css": code`
                  body { margin: 18px; font-family: system-ui, sans-serif; }
                  ol { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px; margin: 0; padding: 0; list-style: none; }
                  li { display: grid; gap: 5px; align-content: start; font-size: 14px; line-height: 1.4; }
                  svg { width: 100%; border: 2px solid #0a0a0a; box-sizing: border-box; }
                  .line, .arrow { fill: none; stroke: #0a0a0a; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
                  .arrow { stroke: #7a7a83; }
                  .head { fill: white; stroke: #0a0a0a; stroke-width: 1.8; }
                  .tree { fill: #dcdce0; stroke: #0a0a0a; stroke-width: 1.8; }
                  .kite { fill: #0a0a0a; }
                `
              },
              notes: [
                "Cover the text and look only at the pictures. The story still works.",
                "The first panel is wide, so we know where we are and how far away the kite is.",
                "The close-up shows the one thing everybody must notice: the string.",
                "The times add up to 11 seconds. If your scene is too long, you see it here, before you animate anything."
              ]
            },
            practice: {
              text: "Plan a scene together: *somebody wants to eat the last cookie.* Draw each answer as a small sketch.",
              steps: [
                { task: "What gets in the way? Choose something we can see.", answer: "For example: a second hand reaches for the cookie at the same moment. A problem people can see is easier to animate than one that somebody has to explain." },
                { task: "How does it end? Something has to be different from the beginning.", answer: "For example: they break the cookie in two. At the beginning they looked at the cookie, at the end they look at each other." },
                { task: "Which shot comes first, so everyone knows where they are?", answer: "A wide shot: a kitchen table, two people, one plate. About 3 seconds." },
                { task: "Which moment needs a close-up?", answer: "The two hands on the same cookie. If viewers miss this moment, the rest makes no sense." },
                { task: "Write a sound and a time under each panel. Then count the seconds aloud while you look at your sketches. Is anything too short?", answer: "Faces and written words need the most time. If you couldn't read it yourself, add a second." }
              ]
            },
            exercise: {
              kind: "written",
              task: [
                "Plan your own scene. It lasts 10 to 15 seconds and has 4 to 6 panels. Draw the panels on paper, then describe each one here in a line like this:",
                "> 1. Wide, 3 s. The kite is stuck in the tree, and the child looks up. Sound: wind.",
                "If you don't have an idea, start with one of these: a snail that is late, an alarm clock that wants to sleep, a robot that sees snow for the first time."
              ],
              minWords: 60,
              checklist: [
                "Somebody wants something, and something gets in the way",
                "At the end, something is different from the beginning",
                "One panel is a close-up of the most important detail",
                "Every panel has a shot, a sound and a time, and the times add up to 10 to 15 seconds",
                "I drew the panels, and somebody understood the story without my explanation"
              ],
              hints: [
                "Finish this sentence first: somebody wants ..., but ... The panels come after it.",
                "Write the last panel before the ones in the middle. Then you know where the story has to go."
              ],
              sample: [
                "1. Wide, 3 s. Evening in a bedroom. An alarm clock stands on the table and yawns. Sound: soft ticking.\n2. Medium, 2 s. The clock closes its eyes and leans to the side. The ticking gets slower.\n3. Close-up, 2 s. Its hands jump to 7 o'clock. Sound: one loud tick.\n4. Medium, 3 s. The clock wants to ring, looks at the sleeping child, and holds its own bell. Silence.\n5. Wide, 3 s. The sun is up. The child wakes up alone, and the clock is snoring. Sound: birds, a quiet snore.",
                "That makes 13 seconds. The clock wants to sleep, but it is its job to ring. At the end it sleeps, and nobody needed it."
              ]
            },
            quiz: [
              {
                ask: "Why draw a storyboard before you animate?",
                options: [
                  { text: "Changing a sketch takes a minute, changing a finished scene takes much longer", right: true, why: "You find out early what is confusing, too long or missing." },
                  { text: "The sketches are used in the finished film", why: "Usually they aren't. They are a plan." },
                  { text: "Without one, you can't choose music", why: "You can. But a storyboard does help you see where sounds belong." }
                ]
              },
              {
                ask: "Viewers must notice that a letter is addressed to somebody else. Which shot do you choose?",
                options: [
                  { text: "A wide shot of the house", why: "The letter would be too small to read." },
                  { text: "A medium shot of the person holding it", why: "We would see that they hold a letter, but not the name on it." },
                  { text: "A close-up of the letter", right: true, why: "The detail fills the picture, so nobody can miss it." }
                ]
              },
              {
                ask: "Your panels add up to 34 seconds, but the scene may only last 15. What do you do first?",
                options: [
                  { text: "Take out panels the story doesn't need", right: true, why: "Cover one panel at a time. If the story still works, that panel can go." },
                  { text: "Play everything twice as fast", why: "Then viewers can't read the faces and the details anymore." },
                  { text: "Draw the pictures smaller", why: "The size of a panel doesn't change its time." }
                ]
              }
            ],
            project: {
              title: "From storyboard to film",
              brief: ["Turn your storyboard into an **animatic**: a simple film made of your sketches, with the right times and sounds. Film studios do this before they animate."],
              steps: [
                "Redraw your panels clearly, all in the same size.",
                "Take a photo of each one from straight above, in good light.",
                "Put them into a video app and give each picture its number of seconds.",
                "Record the sounds with your phone. Your own voice and things from the kitchen are enough.",
                "Watch it with somebody who doesn't know the story. Where did they look confused?",
                "Change the times or the pictures at these spots, and export the film.",
                "Pick one shot and animate it, with everything you learned in this course."
              ]
            }
          }
        ]
      }
    ]
  });
})();
