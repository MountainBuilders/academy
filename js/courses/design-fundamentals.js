// design-fundamentals.js = a course about layouts that people understand quickly.
// What every part of a lesson means is explained in README.md, under "Add a course".
// In the exercises, students repair a poster by changing values in style.css.
(() => {
  const { code, webPage: page } = MB;

  MB.addCourse({
    id: "design-fundamentals",
    category: "graphic-design",
    title: "Design Fundamentals",
    summary: "Make posters, slides and thumbnails that people understand at a glance. You learn by repairing layouts that don't work yet.",
    level: "Beginner",
    objectives: [
      "Decide what people see first, second and third",
      "Choose colors that are easy to read together",
      "Use alignment and space to show what belongs together",
      "Set text so that people enjoy reading it"
    ],
    modules: [
      {
        title: "Get noticed",
        lessons: [
          // ------------------------------------------------------------ LESSON 1
          {
            id: "hierarchy",
            title: "What people see first",
            goal: "Guide the eye with size, weight and space.",
            minutes: 30,
            words: ["hierarchy", "size", "bold", "poster", "title", "order", "thumbnail", "read", "attention"],
            explain: [
              "People don't read a poster from top to bottom. They look at whatever stands out most, and then decide whether to go on.",
              "**Visual hierarchy** is the order in which people notice things. You control it with size, with weight (how bold letters are), with contrast, and with the space around a thing.",
              "Decide the order before you design. What must people see first? What do they need next? What matters only to those who are already interested?",
              "Make the differences big. A title of 20 pixels above a text of 18 looks like a mistake. Twice the size is clear from across the room.",
              "Let only one or two things be loud. If five things are bold, none of them stands out.",
              "To test your design, squint at it or look at it from the other side of the room. Whatever you can still make out is what people see first."
            ],
            demo: {
              kind: "web",
              hideCode: true,
              text: "Both posters contain the same words.",
              files: {
                "index.html": page("Two posters", code`
                  <div class="pair">
                    <article class="poster before">
                      <p>Photo walk</p>
                      <p>Saturday, 4 pm</p>
                      <p>Old bridge, north side</p>
                      <p>Bring any camera. We walk for an hour and look at the pictures together.</p>
                      <p>Sign up with Ana</p>
                    </article>
                    <article class="poster after">
                      <p class="title">Photo walk</p>
                      <p class="when">Saturday, 4 pm</p>
                      <p class="where">Old bridge, north side</p>
                      <p class="more">Bring any camera. We walk for an hour and look at the pictures together.</p>
                      <p class="more">Sign up with Ana</p>
                    </article>
                  </div>
                `, "phone", "style"),
                "style.css": code`
                  body { margin: 18px; font-family: system-ui, sans-serif; }
                  .pair { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 18px; }
                  .poster { box-sizing: border-box; min-height: 330px; padding: 26px; border: 1px solid #0a0a0a; }
                  p { margin: 0; }

                  /* Everything has the same size and the same weight */
                  .before { display: grid; align-content: space-evenly; font-weight: 700; font-size: 17px; text-align: center; }

                  /* One thing is loud, one is clear, the rest is calm */
                  .title { font-size: 58px; font-weight: 800; line-height: 0.95; letter-spacing: -0.03em; }
                  .when { margin-top: 26px; font-size: 25px; font-weight: 700; }
                  .where { font-size: 25px; }
                  .more { margin-top: 18px; font-size: 16px; line-height: 1.5; }
                `
              },
              notes: [
                "Squint. On the left you see a grey block. On the right you can still read *Photo walk*.",
                "On the right, time and place have the same size, because people need them together.",
                "The explanation is the smallest text. By the time somebody reads it, they are already interested."
              ]
            },
            practice: {
              kind: "web",
              text: [
                "This notice hangs on the door of a library. Give it an order by changing the values in `style.css`.",
                "You don't need to know CSS for this. `.title`, `.books` and `.reason` are the names of the three texts. `font-size` is the size of the letters, and `font-weight` is how bold they are: 400 is normal, 700 is bold."
              ],
              files: {
                "index.html": page("Library notice", code`
                  <article class="notice">
                    <p class="title">Closed on Monday</p>
                    <p class="books">Put your books in the box beside the door</p>
                    <p class="reason">We are painting the walls. On Tuesday we open at 9 am as usual.</p>
                  </article>
                `, "phone", "style"),
                "style.css": code`
                  .title {
                    font-size: 18px;
                    font-weight: 400;
                  }

                  .books {
                    font-size: 18px;
                    font-weight: 400;
                  }

                  .reason {
                    font-size: 18px;
                    font-weight: 400;
                  }

                  /* The rest is finished */
                  body { margin: 18px; font-family: system-ui, sans-serif; }
                  .notice { max-width: 440px; padding: 24px; border: 1px solid #0a0a0a; }
                  p { margin: 0 0 16px; line-height: 1.25; }
                `
              },
              steps: [
                { task: "Somebody stands at the door with a bag of books. What do they need to know first, second and third?", answer: "First that it is closed on Monday. Then what to do with the books. The reason comes last, because it changes nothing for them." },
                { task: "Make the title loud: 46 pixels and very bold.", language: "css", code: ".title {\n  font-size: 46px;\n  font-weight: 800;\n}" },
                { task: "Make the second text clearly smaller than the title and clearly bigger than the third.", answer: "Something around 24 pixels works. 20 would be too close to 18.", language: "css", code: ".books {\n  font-size: 24px;\n  font-weight: 700;\n}" },
                { task: "Make the reason calm: 16 pixels, normal weight.", language: "css", code: ".reason {\n  font-size: 16px;\n  font-weight: 400;\n}" },
                { task: "Now set all three to `font-weight: 800`. What happens to the title?", answer: "It loses some of its power, because everything is shouting. Put the weights back." }
              ]
            },
            exercise: {
              kind: "web",
              task: [
                "On this poster, everything is equally loud. Repair it by changing only the values at the top of `style.css`:",
                "- The title is at least twice as big as the date.\n- The date is at least 1.4 times as big as the details, and it is bold.\n- The place and the details are at least 16px and not bold.\n- Everything still fits on the poster."
              ],
              files: {
                "index.html": page("Repair evening", code`
                  <article class="poster">
                    <p class="title">Repair evening</p>
                    <p class="date">Friday, 6 pm</p>
                    <p class="place">Community hall, Mill Street</p>
                    <p class="details">Bring something that is broken. We'll fix it together, and there will be soup.</p>
                  </article>
                `, "phone", "style"),
                "style.css": code`
                  .title {
                    font-size: 20px;
                    font-weight: 700;
                  }

                  .date {
                    font-size: 19px;
                    font-weight: 700;
                  }

                  .place {
                    font-size: 19px;
                    font-weight: 700;
                  }

                  .details {
                    font-size: 18px;
                    font-weight: 700;
                  }

                  /* The rest is finished */
                  body { margin: 14px; font-family: system-ui, sans-serif; }
                  .poster { box-sizing: border-box; width: min(420px, 100%); height: 310px; padding: 24px; border: 1px solid #0a0a0a; }
                  p { margin: 0 0 14px; line-height: 1.3; }
                  .title { line-height: 1; }
                `
              },
              tests: code`
                const round = (number) => Math.round(number * 10) / 10;
                const weight = (selector) => Number(style(selector, "font-weight"));

                test("The title is at least twice as big as the date", () => {
                  check(size(".title") >= 2 * size(".date"), \`The title is \${round(size(".title"))}px and the date \${round(size(".date"))}px.\`);
                });
                test("The date is at least 1.4 times as big as the details", () => {
                  check(size(".date") >= 1.4 * size(".details"), \`The date is \${round(size(".date"))}px and the details \${round(size(".details"))}px.\`);
                });
                test("The title and the date are bold", () => {
                  check(weight(".title") >= 600, "The title isn't bold anymore. Try 700 or 800.");
                  check(weight(".date") >= 600, "The date isn't bold anymore. Try 700.");
                });
                test("The place and the details are calm, but easy to read", () => {
                  for (const [name, selector] of [["place", ".place"], ["details", ".details"]]) {
                    check(weight(selector) < 600, \`The text \${name} is still bold. Normal weight is 400.\`);
                    check(size(selector) >= 16, \`The text \${name} is only \${round(size(selector))}px big. Use 16px or more.\`);
                  }
                });
                test("Everything fits on the poster", () => {
                  const poster = find(".poster").getBoundingClientRect();
                  for (const text of findAll(".poster p")) {
                    const box = text.getBoundingClientRect();
                    check(box.bottom <= poster.bottom - 8 && text.scrollWidth <= text.clientWidth + 1, \`"\${text.textContent}" doesn't fit on the poster anymore. Choose smaller sizes.\`);
                  }
                });
              `,
              hints: [
                "Start with the smallest text and choose 16px for the details. Then work your way up to the title.",
                "1.4 × 16 = 22.4. So the date needs at least 23px.",
                "Twice the date is the smallest size for the title. If something doesn't fit, choose the smallest values that are allowed."
              ],
              solution: {
                "style.css": code`
                  .title {
                    font-size: 48px;
                    font-weight: 800;
                  }

                  .date {
                    font-size: 24px;
                    font-weight: 700;
                  }

                  .place {
                    font-size: 18px;
                    font-weight: 400;
                  }

                  .details {
                    font-size: 16px;
                    font-weight: 400;
                  }

                  /* The rest is finished */
                  body { margin: 14px; font-family: system-ui, sans-serif; }
                  .poster { box-sizing: border-box; width: min(420px, 100%); height: 310px; padding: 24px; border: 1px solid #0a0a0a; }
                  p { margin: 0 0 14px; line-height: 1.3; }
                  .title { line-height: 1; }
                `
              }
            },
            quiz: [
              {
                ask: "A thumbnail has a title in 40px and a second line in 36px. What's the problem?",
                options: [
                  { text: "The sizes are too similar, so nobody knows what to read first", right: true, why: "Make the second line much smaller, or take it out." },
                  { text: "Titles must not be bigger than 36px", why: "There is no such limit. It depends on the picture and on the screen." },
                  { text: "A thumbnail needs at least three lines", why: "Most thumbnails work better with less text." }
                ]
              },
              {
                ask: "You make every line bold because everything is important. What happens?",
                options: [
                  { text: "People read everything", why: "They have no place to start, so many read nothing." },
                  { text: "Nothing stands out anymore", right: true, why: "Bold works only next to something that isn't bold." },
                  { text: "The poster looks more serious", why: "It mostly looks loud." }
                ]
              },
              {
                ask: "What is a quick way to test the order of a design?",
                options: [
                  { text: "Squint, and see what is still visible", right: true, why: "Small and pale things disappear first. What is left is what people see first." },
                  { text: "Read every word aloud", why: "That helps you find mistakes in the text. It doesn't show you the order." },
                  { text: "Ask the person who wrote the text", why: "They already know what it says. Ask somebody who has never seen it." }
                ]
              }
            ],
            project: {
              title: "A poster for something real",
              brief: ["Design a poster for something that will really happen: a match, a film night, a sale, a rehearsal. Use any tool you like: paper, a slide program, a design app or the [Coding Workspace](#/code)."],
              steps: [
                "Write down everything that must be on it. Then cross out what isn't needed.",
                "Number what is left: 1 is what people should see first.",
                "Make three quick sketches, each with a different number 1.",
                "Build the best one. The title is at least twice as big as anything else.",
                "Look at it from three meters away. Which words can you still read?",
                "Show it to somebody for three seconds and take it away. What do they remember?",
                "Change one thing because of their answer, and hang it up."
              ]
            }
          },
          // ------------------------------------------------------------ LESSON 2
          {
            id: "contrast",
            title: "Color and contrast",
            goal: "Choose colors that are easy to read together.",
            minutes: 35,
            words: ["color", "colour", "contrast", "accent", "background", "readable", "light", "dark", "red", "green", "blind"],
            explain: [
              "To read a text, people need a clear difference in lightness between the letters and what is behind them. That difference is called **contrast**.",
              "Contrast can be measured. 1 to 1 means there is no difference, and 21 to 1 is black on white. For websites, a common rule asks for at least 4.5 for normal text and 3 for large headings. It is a good goal for posters and slides too.",
              "Two colors can look very different and still be equally light. Red letters on a green background are a typical example. They seem to flicker, and they are hard to read.",
              "About one in twelve men has trouble telling some colors apart, most often red and green. So don't let color carry a message alone. Write *Full* on a sold-out event and don't only paint it red.",
              "Start with few colors: one dark, one light and one **accent color**. The accent is for the one thing people should do or notice. If you use it everywhere, it stops working.",
              "Text on a photo is hard to read, because the photo is light in one place and dark in another. Put a plain area behind the words, or choose a calm part of the picture."
            ],
            demo: {
              kind: "web",
              hideCode: true,
              text: "The same tickets, with two sets of colors:",
              files: {
                "index.html": page("Two tickets", code`
                  <div class="pair">
                    <article class="ticket before">
                      <p class="title">Summer concert</p>
                      <p class="when">June 21, 7 pm, in the park</p>
                      <p class="more">Bring a blanket. Children under 12 come in for free.</p>
                      <p class="button">Get a ticket</p>
                    </article>
                    <article class="ticket after">
                      <p class="title">Summer concert</p>
                      <p class="when">June 21, 7 pm, in the park</p>
                      <p class="more">Bring a blanket. Children under 12 come in for free.</p>
                      <p class="button">Get a ticket</p>
                    </article>
                  </div>
                `, "phone", "style"),
                "style.css": code`
                  body { margin: 18px; font-family: system-ui, sans-serif; }
                  .pair { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 18px; }
                  .ticket { padding: 26px; }
                  p { margin: 0 0 14px; line-height: 1.45; }
                  .title { font-size: 36px; font-weight: 800; line-height: 1.05; }
                  .when { font-size: 18px; font-weight: 700; }
                  .button { width: fit-content; margin: 22px 0 0; padding: 11px 18px; font-weight: 700; }

                  /* Five colors, and most of them are equally light */
                  .before { background: #ffe27a; }
                  .before .title { color: #ff9d5c; }
                  .before .when { color: #6fc6b0; }
                  .before .more { color: #ffffff; }
                  .before .button { background: #ffc9de; color: #ff7aa8; }

                  /* One light color, one dark color, and one accent for the button */
                  .after { background: #fff3c4; }
                  .after p { color: #221c08; }
                  .after .button { background: #b3261e; color: #ffffff; }
                `
              },
              notes: [
                "On the left, the explanation is white on yellow. Its contrast is only about 1.3.",
                "On the right, all texts share one dark color. Size and weight already show the order.",
                "The dark red appears once. You see at once what to press."
              ]
            },
            practice: {
              kind: "web",
              text: "The number on this sign is its contrast, measured live. `color` is the color of the letters, and `background` is what is behind them. In a code such as `#8fd0ff`, 0 is the darkest and f the lightest.",
              files: {
                "index.html": page("Contrast", code`
                  <article class="sign">
                    <p class="words">Boat rental</p>
                    <p>Contrast: <b id="number"></b></p>
                    <p id="verdict"></p>
                  </article>
                `, "phone", "style", "script"),
                "script.js": code`
                  // Measures the contrast the same way the rules for websites do
                  const sign = getComputedStyle(document.querySelector(".sign"));
                  const lightness = (color) => {
                    const [r, g, b] = color.match(/[\d.]+/g).map((n) => n / 255).map((n) => (n <= 0.03928 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4));
                    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
                  };
                  const [low, high] = [lightness(sign.color), lightness(sign.backgroundColor)].sort((a, b) => a - b);
                  const contrast = (high + 0.05) / (low + 0.05);

                  document.querySelector("#number").textContent = contrast.toFixed(1);
                  document.querySelector("#verdict").textContent =
                    contrast >= 4.5 ? "Good for every text" : contrast >= 3 ? "Only for large headings" : "Too low";
                `,
                "style.css": code`
                  .sign {
                    color: #ffffff;
                    background: #8fd0ff;
                  }

                  /* The rest is finished */
                  body { margin: 18px; font-family: system-ui, sans-serif; }
                  .sign { max-width: 380px; padding: 24px; }
                  .words { margin: 0 0 18px; font-size: 44px; font-weight: 800; line-height: 1.05; }
                  p { margin: 0 0 6px; font-size: 18px; }
                `
              },
              steps: [
                { task: "Run it and read the number. How does the sign look from two meters away?", answer: "The contrast is 1.7. The words melt into the background." },
                { task: "Keep the light blue and change the letters until the number is at least 4.5.", answer: "Any dark color works. A very dark blue fits well here.", language: "css", code: ".sign {\n  color: #06263d;\n  background: #8fd0ff;\n}" },
                { task: "Now do it the other way: white letters, and a background dark enough for them.", language: "css", code: ".sign {\n  color: #ffffff;\n  background: #0b5c94;\n}" },
                { task: "Try red letters on green: `#d00000` on `#008000`. Guess the number before you run it.", answer: "It is only 1.1. The two colors are completely different, but they are equally dark." },
                { task: "Find a background for black letters, and one for white letters, that you would like to use for your own poster. Write down both codes.", answer: "Keep them. Two pairs that work are enough for a whole series of posters." }
              ]
            },
            exercise: {
              kind: "web",
              task: [
                "Somebody chose six colors for this poster. Repair it by changing only the color codes at the top of `style.css`:",
                "- All texts have a contrast of at least 4.5.\n- The title, the date and the details share one color.\n- The button stands out from the poster (contrast of at least 3), and its words are easy to read.\n- The poster uses no more than four colors in total."
              ],
              files: {
                "index.html": page("Swim day", code`
                  <article class="poster">
                    <p class="title">Swim day</p>
                    <p class="date">Sunday, 10 am</p>
                    <p class="details">Races for all ages. Meet us at the outdoor pool.</p>
                    <p class="button">Join a race</p>
                  </article>
                `, "phone", "style"),
                "style.css": code`
                  .poster  { background: #b8ecff; }
                  .title   { color: #6fd3ff; }
                  .date    { color: #ffb347; }
                  .details { color: #8f9aa0; }
                  .button  { background: #d6f5a8; color: #ff8fa3; }

                  /* The rest is finished */
                  body { margin: 14px; font-family: system-ui, sans-serif; }
                  .poster { box-sizing: border-box; width: min(420px, 100%); padding: 26px; }
                  p { margin: 0 0 14px; font-size: 18px; line-height: 1.4; }
                  .title { font-size: 56px; font-weight: 800; line-height: 1; }
                  .date { font-size: 24px; font-weight: 700; }
                  .button { width: fit-content; margin: 24px 0 0; padding: 12px 20px; font-weight: 700; }
                `
              },
              tests: code`
                const round = (number) => Math.round(number * 10) / 10;
                const lightness = (color) => {
                  const [r, g, b] = color.match(/[\d.]+/g).map((n) => n / 255).map((n) => (n <= 0.03928 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4));
                  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
                };
                const between = (one, two) => {
                  const [low, high] = [lightness(one), lightness(two)].sort((a, b) => a - b);
                  return (high + 0.05) / (low + 0.05);
                };
                const texts = [["title", ".title"], ["date", ".date"], ["details", ".details"]];

                test("The title, the date and the details are easy to read", () => {
                  for (const [name, selector] of texts) check(contrast(selector) >= 4.5, \`The contrast of the \${name} is \${round(contrast(selector))}. It needs 4.5 or more.\`);
                });
                test("They share one color", () => {
                  const colors = new Set(texts.map(([, selector]) => style(selector, "color")));
                  check(colors.size === 1, \`These three texts use \${colors.size} different colors.\`);
                });
                test("The words on the button are easy to read", () => {
                  check(contrast(".button") >= 4.5, \`The contrast on the button is \${round(contrast(".button"))}. It needs 4.5 or more.\`);
                });
                test("The button stands out from the poster", () => {
                  const value = between(style(".button", "background-color"), style(".poster", "background-color"));
                  check(value >= 3, \`The contrast between the button and the poster is \${round(value)}. It needs 3 or more.\`);
                });
                test("The poster uses no more than four colors", () => {
                  const colors = new Set([".poster", ".button"].map((s) => style(s, "background-color")).concat([...texts.map(([, s]) => s), ".button"].map((s) => style(s, "color"))));
                  check(colors.size <= 4, \`I count \${colors.size} colors.\`);
                });
              `,
              hints: [
                "Begin with the poster and one very dark color for all three texts. The light blue background can stay.",
                "Now choose the accent for the button. On a light poster it has to be quite dark or very strong.",
                "White letters on the button count as a color too: poster, text, button, letters on the button. That makes four."
              ],
              solution: {
                "style.css": code`
                  .poster  { background: #b8ecff; }
                  .title   { color: #06263d; }
                  .date    { color: #06263d; }
                  .details { color: #06263d; }
                  .button  { background: #a3281f; color: #ffffff; }

                  /* The rest is finished */
                  body { margin: 14px; font-family: system-ui, sans-serif; }
                  .poster { box-sizing: border-box; width: min(420px, 100%); padding: 26px; }
                  p { margin: 0 0 14px; font-size: 18px; line-height: 1.4; }
                  .title { font-size: 56px; font-weight: 800; line-height: 1; }
                  .date { font-size: 24px; font-weight: 700; }
                  .button { width: fit-content; margin: 24px 0 0; padding: 12px 20px; font-weight: 700; }
                `
              }
            },
            quiz: [
              {
                ask: "Why are red letters on a green background hard to read, although the colors are so different?",
                options: [
                  { text: "Both are about equally dark", right: true, why: "The eye finds the edges of letters through lightness. Here there is almost no difference." },
                  { text: "Red is a color for warnings", why: "It is often used for warnings, but that doesn't make it hard to read." },
                  { text: "Green can't be printed well", why: "Printers have no trouble with green." }
                ]
              },
              {
                ask: "What is the best use of an accent color?",
                options: [
                  { text: "For all headings, texts and borders", why: "Then it is just another color, and nothing stands out." },
                  { text: "For the one thing people should do or notice", right: true, why: "The rarer it is, the stronger it works." },
                  { text: "For the background", why: "The background takes the most space. An accent should take the least." }
                ]
              },
              {
                ask: "On a list of courses, full courses have a red dot and open ones a green dot. How do you improve it?",
                options: [
                  { text: "Make the dots bigger", why: "People who can't tell red from green still see two equal dots." },
                  { text: "Use brighter colors", why: "They can still look alike to some people." },
                  { text: "Write *Full* or *Open* beside the dot", right: true, why: "Now everybody can read it, even on a black-and-white print." }
                ]
              }
            ],
            project: {
              title: "Three moods, three colors",
              brief: ["Take one poster or thumbnail and give it three different color sets: one calm, one energetic and one serious. Each set has one light color, one dark color and one accent."],
              steps: [
                "Choose a design with little text. [The poster from the last lesson](#/lesson/design-fundamentals/hierarchy/6) works well.",
                "Collect three photos, one for each mood, and pick the colors from them.",
                "Build the three versions. The layout stays the same.",
                "Check the contrast of every text. You can use the sign from step 3 of this lesson for that.",
                "Turn all three to black and white. Can you still read everything?",
                "Show them to five people and ask which mood they see. Write down the answers.",
                "Write one sentence about which version you would use, and for what."
              ]
            }
          }
        ]
      },
      {
        title: "Make it clear",
        lessons: [
          // ------------------------------------------------------------ LESSON 3
          {
            id: "alignment",
            title: "Line up and group",
            goal: "Show what belongs together with edges and space.",
            minutes: 35,
            words: ["alignment", "align", "space", "spacing", "group", "margin", "layout", "grid", "edge", "white space"],
            explain: [
              "When the edges of texts and pictures line up, the eye finds the next line without searching. That is called **alignment**. When every line starts somewhere else, even a good text looks careless.",
              "Choose one line, usually on the left, and let everything start there. Centered text works for two or three short lines, for example on an invitation. Longer texts are hard to read that way.",
              "Things that belong together stand close together. This is called **proximity**. A date that is near the title belongs to the title. A date that floats in the middle belongs to nothing.",
              "Use space to separate groups. The space between two groups should be at least twice as big as the space inside a group. Often you can then leave out lines and boxes.",
              "Work with a few fixed distances, such as 8, 16 and 32 pixels, and use the same one for the same purpose. Leave room at the edges as well. A text that touches the edge looks cut off."
            ],
            demo: {
              kind: "web",
              hideCode: true,
              text: "Same words, same sizes. Only the positions are different.",
              files: {
                "index.html": page("Two programs", code`
                  <div class="pair">
                    <article class="card before">
                      <p class="big">Sports day</p>
                      <p>Running track, Lake Road</p>
                      <p class="bold">Morning</p>
                      <p>9:00 Long jump</p>
                      <p>10:30 Relay</p>
                      <p class="bold">Afternoon</p>
                      <p>1:00 Tug of war</p>
                      <p>2:30 Prizes</p>
                    </article>
                    <article class="card after">
                      <p class="big">Sports day</p>
                      <p>Running track, Lake Road</p>
                      <p class="bold">Morning</p>
                      <p>9:00 Long jump</p>
                      <p>10:30 Relay</p>
                      <p class="bold">Afternoon</p>
                      <p>1:00 Tug of war</p>
                      <p>2:30 Prizes</p>
                    </article>
                  </div>
                `, "phone", "style"),
                "style.css": code`
                  body { margin: 18px; font-family: system-ui, sans-serif; }
                  .pair { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 18px; }
                  .card { box-sizing: border-box; min-height: 340px; border: 1px solid #0a0a0a; }
                  p { margin: 0; line-height: 1.3; }
                  .big { font-size: 30px; font-weight: 800; }
                  .bold { font-weight: 700; }

                  /* Every line starts somewhere else, and all gaps are equal */
                  .before { padding: 6px; }
                  .before p { margin-bottom: 14px; }
                  .before p:nth-child(2) { text-align: center; }
                  .before p:nth-child(3), .before p:nth-child(7) { margin-left: 74px; }
                  .before p:nth-child(4) { margin-left: 22px; }
                  .before p:nth-child(5) { text-align: right; }
                  .before p:nth-child(8) { margin-left: 118px; }

                  /* One left edge. Small gaps inside a group, big gaps between groups */
                  .after { padding: 26px; }
                  .after p { margin-top: 5px; }
                  .after .bold { margin-top: 28px; }
                `
              },
              notes: [
                "Look for the time of the relay on both cards. Which one is faster?",
                "On the right you see three groups at once, without a single line or box between them.",
                "The right card also has more room at the edges, so the text looks calm."
              ]
            },
            practice: {
              kind: "web",
              text: "Tidy up this visiting card. `margin-left` moves a line to the right, and `margin-top` is the space above it.",
              files: {
                "index.html": page("Visiting card", code`
                  <article class="card">
                    <p class="name">Mara Lind</p>
                    <p class="job">Bicycle repairs</p>
                    <p class="phone">555-0117</p>
                    <p class="mail">mara@example.com</p>
                  </article>
                `, "phone", "style"),
                "style.css": code`
                  .name  { margin-left: 60px; margin-top: 0; }
                  .job   { margin-left: 10px; margin-top: 30px; }
                  .phone { margin-left: 90px; margin-top: 8px; }
                  .mail  { margin-left: 30px; margin-top: 26px; }

                  /* The rest is finished */
                  body { margin: 18px; font-family: system-ui, sans-serif; }
                  .card { box-sizing: border-box; width: min(360px, 100%); padding: 26px; border: 1px solid #0a0a0a; }
                  p { margin: 0; font-size: 18px; line-height: 1.3; }
                  .name { font-size: 30px; font-weight: 800; }
                `
              },
              steps: [
                { task: "Which lines belong together? Make two groups.", answer: "The name and the job say who she is. The phone number and the email say how to reach her." },
                { task: "Give all four lines the same left edge.", answer: "Set every `margin-left` to 0.", language: "css", code: ".name  { margin-left: 0; margin-top: 0; }\n.job   { margin-left: 0; margin-top: 30px; }\n.phone { margin-left: 0; margin-top: 8px; }\n.mail  { margin-left: 0; margin-top: 26px; }" },
                { task: "Look at the gaps now. Which two lines seem to belong together?", answer: "The job and the phone number, because they are closest. That's the wrong pair." },
                { task: "Bring the lines of each group close together, and put a clear gap between the groups.", language: "css", code: ".name  { margin-left: 0; margin-top: 0; }\n.job   { margin-left: 0; margin-top: 4px; }\n.phone { margin-left: 0; margin-top: 32px; }\n.mail  { margin-left: 0; margin-top: 4px; }" },
                { task: "Change the big gap to 6px. Do you still see two groups?", answer: "Hardly. The big gap has to be at least twice the small one, and more is often better." }
              ]
            },
            exercise: {
              kind: "web",
              task: [
                "This flyer has three groups: what it is (the title and the line below it), when and where, and how to join. Right now nobody can see them. Change only the values at the top of `style.css`:",
                "- All six lines start at the same left edge.\n- There is at least 20px of space between the text and the edge of the flyer.\n- Inside a group, the lines are at most 8px apart.\n- Between the groups there is the same gap, and it is at least 24px."
              ],
              files: {
                "index.html": page("Choir", code`
                  <article class="flyer">
                    <p class="title">Sing with us</p>
                    <p class="about">A choir for people who have never sung before</p>
                    <p class="when">Wednesdays, 7 pm</p>
                    <p class="where">Music room, second floor</p>
                    <p class="join">Just come along</p>
                    <p class="contact">Questions? Ask Tomas: 555-0163</p>
                  </article>
                `, "phone", "style"),
                "style.css": code`
                  .flyer { padding: 4px; }

                  /* left = distance from the left edge, top = space above the line */
                  .title   { margin-left: 24px; margin-top: 0; }
                  .about   { margin-left: 0;    margin-top: 22px; }
                  .when    { margin-left: 70px; margin-top: 12px; }
                  .where   { margin-left: 12px; margin-top: 22px; }
                  .join    { margin-left: 48px; margin-top: 12px; }
                  .contact { margin-left: 6px;  margin-top: 22px; }

                  /* The rest is finished */
                  body { margin: 14px; font-family: system-ui, sans-serif; }
                  .flyer { box-sizing: border-box; width: min(420px, 100%); border: 1px solid #0a0a0a; }
                  p { margin: 0; font-size: 17px; line-height: 1.35; }
                  .title { font-size: 40px; font-weight: 800; line-height: 1.05; }
                  .when, .join { font-weight: 700; }
                `
              },
              tests: code`
                const names = [".title", ".about", ".when", ".where", ".join", ".contact"];
                const box = (selector) => find(selector).getBoundingClientRect();
                const gap = (upper, lower) => Math.round(box(lower).top - box(upper).bottom);

                test("All six lines start at the same left edge", () => {
                  const edges = new Set(names.map((name) => Math.round(box(name).left)));
                  check(edges.size === 1, \`The lines start at \${edges.size} different places.\`);
                });
                test("There are at least 20px between the text and the edge", () => {
                  const flyer = box(".flyer");
                  const sides = {
                    left: Math.min(...names.map((name) => box(name).left)) - flyer.left,
                    right: flyer.right - Math.max(...names.map((name) => box(name).right)),
                    top: box(".title").top - flyer.top,
                    bottom: flyer.bottom - box(".contact").bottom
                  };
                  for (const [side, space] of Object.entries(sides)) check(space >= 20, \`At the \${side} there are only \${Math.round(space)}px.\`);
                });
                test("Lines of the same group are at most 8px apart", () => {
                  for (const [upper, lower] of [[".title", ".about"], [".when", ".where"], [".join", ".contact"]]) {
                    check(gap(upper, lower) <= 8 && gap(upper, lower) >= 0, \`Between \${upper} and \${lower} there are \${gap(upper, lower)}px.\`);
                  }
                });
                test("The two gaps between the groups are equal and at least 24px", () => {
                  const first = gap(".about", ".when");
                  const second = gap(".where", ".join");
                  check(first >= 24 && second >= 24, \`The gaps are \${first}px and \${second}px.\`);
                  check(Math.abs(first - second) <= 1, \`The gaps are \${first}px and \${second}px. Use the same value for both.\`);
                });
              `,
              hints: [
                "Set every `margin-left` to 0. The space at the edges is the job of `padding` in `.flyer`.",
                "Inside a group: which lines need a small `margin-top`? They are the second lines of the groups.",
                "`.when` and `.join` start a new group. They need the big gap above them."
              ],
              solution: {
                "style.css": code`
                  .flyer { padding: 28px; }

                  /* left = distance from the left edge, top = space above the line */
                  .title   { margin-left: 0; margin-top: 0; }
                  .about   { margin-left: 0; margin-top: 6px; }
                  .when    { margin-left: 0; margin-top: 32px; }
                  .where   { margin-left: 0; margin-top: 4px; }
                  .join    { margin-left: 0; margin-top: 32px; }
                  .contact { margin-left: 0; margin-top: 4px; }

                  /* The rest is finished */
                  body { margin: 14px; font-family: system-ui, sans-serif; }
                  .flyer { box-sizing: border-box; width: min(420px, 100%); border: 1px solid #0a0a0a; }
                  p { margin: 0; font-size: 17px; line-height: 1.35; }
                  .title { font-size: 40px; font-weight: 800; line-height: 1.05; }
                  .when, .join { font-weight: 700; }
                `
              }
            },
            quiz: [
              {
                ask: "On a menu, each price stands exactly in the middle between two dishes. What happens?",
                options: [
                  { text: "Guests don't know which dish the price belongs to", right: true, why: "Being close means belonging together. The price must be much closer to its own dish." },
                  { text: "It looks balanced, so it is easy to read", why: "The distances are equal, and that is the problem. They show no groups." },
                  { text: "The prices look higher", why: "The position doesn't change the number, but it does cause wrong orders." }
                ]
              },
              {
                ask: "When does centered text work well?",
                options: [
                  { text: "For two or three short lines, such as on an invitation", right: true, why: "The eye has no trouble with a few short lines." },
                  { text: "For long paragraphs", why: "Each line starts somewhere else, so the eye has to search for the beginning every time." },
                  { text: "For everything, because it looks tidy", why: "With longer texts, a straight left edge looks tidier and is easier to read." }
                ]
              },
              {
                ask: "You want to separate two groups on a slide. What do you try first?",
                options: [
                  { text: "A colored box around each group", why: "Sometimes useful, but it adds more things to look at." },
                  { text: "More space between them", right: true, why: "Space alone is often enough. If it isn't, you can still add a line." },
                  { text: "A different typeface for each group", why: "That makes the slide restless and doesn't show clearly where a group ends." }
                ]
              }
            ],
            project: {
              title: "Redesign a messy notice",
              brief: ["Find a real notice, menu or timetable that is hard to read, and design it again. The words stay the same. You may only change positions, sizes and space."],
              steps: [
                "Take a photo of a messy notice at school, in a shop or at a bus stop.",
                "Copy the text. Put every group of lines that belong together into its own frame on paper.",
                "Choose one left edge and three distances: small, medium and large.",
                "Build the new version in any tool.",
                "Put the old and the new version side by side.",
                "Ask three people to find one piece of information on each. Measure the seconds.",
                "Write down which version was faster, and why you think so."
              ]
            }
          },
          // ------------------------------------------------------------ LESSON 4
          {
            id: "type",
            title: "Text that is good to read",
            goal: "Choose typefaces, line length and line spacing.",
            minutes: 35,
            words: ["type", "typeface", "font", "serif", "line", "length", "spacing", "paragraph", "capitals", "letters", "reading"],
            explain: [
              "Every **typeface** has a character. A **serif** typeface such as Georgia has small feet at the ends of its letters and reminds people of books. A **sans-serif** one such as Arial has none and looks plainer.",
              "One typeface is enough for most designs, and two are the limit. Create differences with size and weight.",
              "For paragraphs, 45 to 75 letters per line are comfortable. In much longer lines, the eye loses its way back to the beginning of the next one.",
              "**Line spacing** is the distance from one line to the next. Paragraphs need air: about 1.5 times the size of the letters. Big titles need less, about 1.1, or they fall apart.",
              "Write sentences in normal letters. In capitals, all words have the same rectangular shape, and a long text in capitals is tiring to read. For a short label, capitals are fine."
            ],
            demo: {
              kind: "web",
              hideCode: true,
              text: "The same paragraph, set in two ways:",
              files: {
                "index.html": page("Two paragraphs", code`
                  <article class="before">
                    <h2>How to read a trail map</h2>
                    <p>The thin brown lines on a trail map connect places of the same height. Where they are close together, the path is steep. Where they are far apart, you can walk without effort. Look for the numbers on the thicker lines, because they tell you how high you are.</p>
                  </article>
                  <article class="after">
                    <h2>How to read a trail map</h2>
                    <p>The thin brown lines on a trail map connect places of the same height. Where they are close together, the path is steep. Where they are far apart, you can walk without effort. Look for the numbers on the thicker lines, because they tell you how high you are.</p>
                  </article>
                `, "phone", "style"),
                "style.css": code`
                  body { margin: 20px; }
                  h2, p { margin: 0; }
                  article + article { margin-top: 26px; padding-top: 24px; border-top: 1px solid #0a0a0a; }

                  /* Two typefaces that don't fit, long lines, no air, all capitals */
                  .before h2 { font: 700 22px/1.9 "Courier New", monospace; }
                  .before p { font: 13px/1.1 Arial, sans-serif; text-transform: uppercase; }

                  /* One typeface, short lines, room between them */
                  .after { font-family: Georgia, serif; }
                  .after h2 { font-size: 30px; line-height: 1.1; }
                  .after p { max-width: 520px; margin-top: 12px; font-size: 18px; line-height: 1.55; }
                `
              },
              notes: [
                "Read both paragraphs. In the upper one, did you ever start the same line twice?",
                "The lower one takes more space. On a poster or a page, space for reading is well spent.",
                "The lower title is closer to its paragraph than to anything else, as in [the last lesson](#/lesson/design-fundamentals/alignment)."
              ]
            },
            practice: {
              kind: "web",
              text: "Make this recipe pleasant to read while cooking. `line-height` is the line spacing, and `max-width` limits how long the lines get.",
              files: {
                "index.html": page("Recipe", code`
                  <h1>Potato soup</h1>
                  <p>Peel the potatoes and cut them into small cubes. Fry an onion in a little oil until it is soft, then add the potatoes and cover everything with water. Let it cook for twenty minutes. Mash half of the potatoes in the pot, so the soup gets thick, and leave the other half as it is.</p>
                `, "phone", "style"),
                "style.css": code`
                  p {
                    font-size: 14px;
                    line-height: 1.1;
                    max-width: none;
                  }

                  h1 {
                    font-size: 32px;
                    line-height: 1.8;
                  }

                  /* The rest is finished */
                  body { margin: 20px; font-family: Georgia, serif; }
                  h1, p { margin: 0; }
                `
              },
              steps: [
                { task: "Imagine the recipe lies on the kitchen table while you stand and stir. Is 14px enough?", answer: "Hardly. For reading from further away, choose 18px or more.", language: "css", code: "p {\n  font-size: 19px;\n  line-height: 1.1;\n  max-width: none;\n}" },
                { task: "Give the lines more air.", language: "css", code: "p {\n  font-size: 19px;\n  line-height: 1.55;\n  max-width: none;\n}" },
                { task: "Make the browser window wide and count the letters in one line. Then limit the width to `540px` and count again.", answer: "With 540px there are about 60 letters in a line. That is in the comfortable range.", language: "css", code: "p {\n  font-size: 19px;\n  line-height: 1.55;\n  max-width: 540px;\n}" },
                { task: "The title floats far above its text. Bring its lines together.", answer: "Set its `line-height` to 1.1. On a phone, long titles need two lines, and then you see the difference even better.", language: "css", code: "h1 {\n  font-size: 32px;\n  line-height: 1.1;\n}" }
              ]
            },
            exercise: {
              kind: "web",
              task: [
                "This text is for the website of a youth club. Nobody gets to the end of it. Change only the values at the top of `style.css`:",
                "- The page uses one typeface.\n- The paragraphs are between 16px and 21px.\n- Their line spacing is between 1.4 and 1.7.\n- A line has between 45 and 75 letters on a wide screen.\n- The paragraphs aren't in capitals."
              ],
              files: {
                "index.html": page("Workshop", code`
                  <h1>Build your own radio</h1>
                  <p>In this workshop you build a small radio that works without a battery. You wind a coil from copper wire, connect it to an antenna, and listen through an earphone. The radio gets its power from the signal itself.</p>
                  <p class="note">You don't need any experience. We work in pairs, and all the parts are there. Bring a cardboard tube if you have one at home, because the coil is wound around it.</p>
                `, "phone", "style"),
                "style.css": code`
                  h1 {
                    font-family: "Courier New", monospace;
                  }

                  p {
                    font-family: Georgia, serif;
                    font-size: 13px;
                    line-height: 1.05;
                    max-width: none;
                    text-transform: uppercase;
                  }

                  .note {
                    font-family: "Comic Sans MS", cursive;
                  }

                  /* The rest is finished */
                  body { margin: 20px; }
                  h1 { margin: 0 0 14px; font-size: 32px; line-height: 1.1; }
                  p { margin: 0 0 16px; }
                `
              },
              tests: code`
                const paragraphs = () => findAll("p");
                const of = (node, name) => getComputedStyle(node).getPropertyValue(name);

                test("The page uses one typeface", () => {
                  const faces = new Set(findAll("h1, p").map((node) => of(node, "font-family").split(",")[0].replace(/["']/g, "").trim().toLowerCase()));
                  check(faces.size === 1, \`I count \${faces.size} typefaces: \${[...faces].join(", ")}.\`);
                });
                test("The paragraphs are between 16px and 21px", () => {
                  for (const node of paragraphs()) {
                    const px = parseFloat(of(node, "font-size"));
                    check(px >= 16 && px <= 21, \`A paragraph has \${px}px.\`);
                  }
                });
                test("Their line spacing is between 1.4 and 1.7", () => {
                  for (const node of paragraphs()) {
                    const ratio = parseFloat(of(node, "line-height")) / parseFloat(of(node, "font-size"));
                    check(ratio >= 1.395 && ratio <= 1.705, \`The line spacing is \${Math.round(ratio * 100) / 100 || "not set as a number"}.\`);
                  }
                });
                test("A line has between 45 and 75 letters", () => {
                  for (const node of paragraphs()) {
                    // How wide would the text be in one single line? That gives the width of an average letter.
                    const ruler = node.cloneNode(true);
                    ruler.style.cssText = "position:absolute; visibility:hidden; max-width:none; width:auto; white-space:nowrap";
                    node.after(ruler);
                    const letter = ruler.getBoundingClientRect().width / ruler.textContent.length;
                    ruler.remove();
                    const letters = Math.round(node.clientWidth / letter);
                    check(letters <= 77, \`There are about \${letters} letters in a line. Limit the width with max-width, for example 700px or less.\`);
                    check(letters >= 44 || innerWidth < 560, \`There are only about \${letters} letters in a line. Make the paragraphs wider.\`);
                  }
                });
                test("The paragraphs aren't in capitals", () => {
                  check(paragraphs().every((node) => of(node, "text-transform") !== "uppercase"), "Take out text-transform: uppercase, or set it to none.");
                });
              `,
              hints: [
                "Choose the typeface you like best and write the same one in all three places.",
                "Set the size first, then the line spacing. The width comes last, because it depends on the size.",
                "Try `max-width: 540px` with letters of 18px. If the check counts too many letters, make it smaller."
              ],
              solution: {
                "style.css": code`
                  h1 {
                    font-family: Georgia, serif;
                  }

                  p {
                    font-family: Georgia, serif;
                    font-size: 18px;
                    line-height: 1.55;
                    max-width: 540px;
                    text-transform: none;
                  }

                  .note {
                    font-family: Georgia, serif;
                  }

                  /* The rest is finished */
                  body { margin: 20px; }
                  h1 { margin: 0 0 14px; font-size: 32px; line-height: 1.1; }
                  p { margin: 0 0 16px; }
                `
              }
            },
            quiz: [
              {
                ask: "A text runs across the whole width of a big screen, with 180 letters per line. What do you change?",
                options: [
                  { text: "Limit the width, so a line has 45 to 75 letters", right: true, why: "The eye then finds the start of the next line easily. The empty space at the side is fine." },
                  { text: "Make the text bold", why: "The lines stay just as long." },
                  { text: "Write it in capitals", why: "Capitals are even wider and more tiring to read." }
                ]
              },
              {
                ask: "Your poster uses four typefaces. How do you simplify it?",
                options: [
                  { text: "Use one, and make differences with size and weight", right: true, why: "One family with a normal and a bold weight is enough for almost everything." },
                  { text: "Add a fifth one that connects the others", why: "Every new typeface adds more unrest." },
                  { text: "Give each of them its own color", why: "Then the poster is restless in two ways." }
                ]
              },
              {
                ask: "Which line spacing fits a big title with two lines?",
                options: [
                  { text: "About 2", why: "The two lines would look like two separate titles." },
                  { text: "About 1.1", right: true, why: "Big letters bring enough space of their own. Close together, the lines read as one title." },
                  { text: "The same 1.5 as in the paragraphs", why: "With big letters, the same number leaves a much bigger gap." }
                ]
              }
            ],
            project: {
              title: "A one-page guide",
              brief: ["Design one page that explains something in 150 to 250 words, for example how to feed the class hamster, how to tie a climbing knot or how your team works. Use everything from this course."],
              steps: [
                "Write the text first. Read it aloud and cut what isn't needed.",
                "Choose one typeface and three sizes: title, headings, text.",
                "Set the lines to 45 to 75 letters, with a line spacing of about 1.5.",
                "Line everything up on one left edge, and give the groups clear gaps.",
                "Choose a dark and a light color, and one accent for the most important spot.",
                "Print it or look at it on a phone. Can you read it at arm's length?",
                "Give it to somebody who has to use it, and watch where they stop."
              ]
            }
          }
        ]
      }
    ]
  });
})();
