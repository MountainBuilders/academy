// first-web-page.js = a course about HTML, CSS and JavaScript.
// What every part of a lesson means is explained in README.md, under "Add a course".
(() => {
  const { code, webPage: page } = MB; // page() puts <html>, <head> and <body> around a lesson's code

  MB.addCourse({
    id: "first-web-page",
    category: "web-development",
    title: "Your First Web Page",
    summary: "Build a page from an empty file: first the structure, then the style, then something that reacts to a click.",
    level: "Beginner",
    objectives: [
      "Structure a page with headings, lists, links and pictures",
      "Change colors, sizes and spacing with CSS",
      "Check that text is easy to read",
      "Arrange a page so it works on phones and big screens",
      "Make a page react to clicks with JavaScript"
    ],
    modules: [
      {
        title: "Structure and style",
        lessons: [
          // ------------------------------------------------------------ LESSON 1
          {
            id: "html",
            title: "What a page is made of",
            goal: "Write a page with headings, a list and a link.",
            minutes: 30,
            words: ["html", "tag", "heading", "link", "list", "picture", "image", "alt", "structure"],
            explain: [
              "A web page is a text file. **HTML** tells the browser what each part of the text is: a heading, a paragraph, a list, a link, a picture.",
              "You mark a part with **tags**. In `<h1>Hello</h1>`, the first tag starts the heading and the second one ends it. The tag that ends something has a `/`.",
              "Some tags carry extra information, called an **attribute**. In `<a href=\"https://example.com\">Visit us</a>`, the attribute `href` holds the address the link goes to.",
              "Every page has the same frame. The `<head>` holds information about the page, such as its title. The `<body>` holds everything you see.",
              "Choose a tag for what the text is. `<h1>` is the main heading of the page, and `<h2>` starts a section below it. Search engines and screen readers use the headings to find their way. You'll change how things look in the next lesson."
            ],
            demo: {
              kind: "web",
              files: {
                "index.html": page("Ridge Walkers", code`
                  <h1>Ridge Walkers</h1>
                  <p>We walk every Saturday, whatever the weather.</p>
                  <img src="mountain.svg" alt="Drawing of two mountain peaks" width="220">

                  <h2>What to bring</h2>
                  <ul>
                    <li>Good shoes</li>
                    <li>Water</li>
                    <li>A rain jacket</li>
                  </ul>

                  <h2>Find a trail</h2>
                  <p>We plan our walks on <a href="https://www.openstreetmap.org">OpenStreetMap</a>.</p>
                `),
                "mountain.svg": code`
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 110">
                    <path d="M10 100 L80 20 L115 62 L145 35 L210 100 Z" fill="#0a0a0a"/>
                    <path d="M80 20 L62 41 L74 47 L84 40 L96 47 L98 42 Z" fill="#ffffff"/>
                  </svg>
                `
              },
              notes: [
                "`<title>` doesn't appear on the page. It is the name on the browser tab.",
                "`<ul>` is the list, and every `<li>` is one item in it.",
                "`alt` describes the picture in words. A screen reader reads it out, and it appears if the picture can't be loaded.",
                "The preview blocks links to other sites, so clicking the link only shows a note."
              ]
            },
            practice: {
              kind: "web",
              files: { "index.html": page("Practice", "\n") },
              steps: [
                { task: "Between `<body>` and `</body>`, write a main heading with the name of a hobby. Press Run.", code: code`
                  <h1>Climbing</h1>
                ` },
                { task: "Below it, add a paragraph that says why you like it.", code: code`
                  <p>Every wall is a puzzle you solve with your hands.</p>
                ` },
                { task: "Add a section heading, `What you need`, and a list with three things.", code: code`
                  <h2>What you need</h2>
                  <ul>
                    <li>Climbing shoes</li>
                    <li>Chalk</li>
                    <li>A friend who holds the rope</li>
                  </ul>
                ` },
                { task: "Break it on purpose: delete `</h1>` and run it again. What happened to your paragraph?", answer: "The browser doesn't complain. It guesses where the heading ends, and here it guesses wrong: the paragraph is now part of the heading. When a page looks strange, look for a tag that isn't closed. Put `</h1>` back before you go on." }
              ]
            },
            exercise: {
              kind: "web",
              task: [
                "Write the page for a film night. It needs:",
                "- one main heading with the name of the event\n- a paragraph that describes it in at least 5 words\n- a section heading: `When and where`\n- below that, a list with at least three facts\n- a link to a website. Its words say where it leads"
              ],
              files: { "index.html": page("Film night", "<!-- Write your page here -->\n") },
              tests: code`
                test("There is one main heading, with text in it", () => {
                  equal(findAll("h1").length, 1, "Use <h1> exactly once, for the name of the event.");
                  check(find("h1").textContent.trim().length > 2, "Write the name of the event between <h1> and </h1>.");
                });
                test("A paragraph describes the event", () => {
                  const words = findAll("p").map((p) => p.textContent.trim().split(/\s+/).length);
                  check(words.some((count) => count >= 5), "Write at least 5 words between <p> and </p>.");
                });
                test("There is a section heading: When and where", () => {
                  check(findAll("h2").some((h) => /when and where/i.test(h.textContent)), "Add <h2>When and where</h2>.");
                });
                test("The list has at least three facts", () => {
                  const lists = findAll("ul, ol");
                  check(lists.length > 0, "Start a list with <ul> and end it with </ul>.");
                  const items = lists.map((list) => [...list.children].filter((item) => item.tagName === "LI" && item.textContent.trim()).length);
                  check(items.some((count) => count >= 3), "Put every fact in its own <li>...</li>, at least three of them.");
                });
                test("The words of the link say where it leads", () => {
                  const links = findAll("a[href]").filter((link) => /^https?:\/\/[^/]+\.[^/]+/.test(link.getAttribute("href")));
                  check(links.length > 0, "Add a link whose href starts with https://");
                  check(links.some((link) => link.textContent.trim().length > 3 && !/^(click )?here$/i.test(link.textContent.trim())), "Write more than 'here'. Where does the link go?");
                });
              `,
              hints: [
                "Write the text first, without tags. Then ask about each line: what is it? A heading, a paragraph, a fact in a list?",
                "A list is `<ul>` around several `<li>` items, like in the example with the rain jacket.",
                "A link looks like this: `<a href=\"https://...\">Words people click</a>`"
              ],
              solution: {
                "index.html": page("Film night", code`
                  <h1>Film night in the garden</h1>
                  <p>We watch a film about mountaineers under the open sky.</p>

                  <h2>When and where</h2>
                  <ul>
                    <li>Friday at 8 pm</li>
                    <li>The garden behind the library</li>
                    <li>Bring a blanket and a warm sweater</li>
                  </ul>

                  <p><a href="https://www.openstreetmap.org">Find the library on the map</a></p>
                `)
              }
            },
            quiz: [
              {
                ask: "Why use `<h2>` for a section heading, and not a paragraph with big letters?",
                options: [
                  { text: "It tells browsers and screen readers that a section starts here", right: true, why: "People who use a screen reader can jump from heading to heading. The size of the letters is a job for CSS." },
                  { text: "It makes the page load faster", why: "The speed is the same." },
                  { text: "Paragraphs can't have big letters", why: "With CSS they can. But then nobody can tell that it is a heading, except by looking." }
                ]
              },
              {
                ask: "What is wrong with `<p>Hello<p>`?",
                options: [
                  { text: "The second tag needs a slash: `</p>`", right: true, why: "Without it, the browser starts a second paragraph." },
                  { text: "Tags must be written in capital letters", why: "Small letters are normal in HTML." },
                  { text: "Nothing", why: "The browser shows something, because it guesses. But you now have two paragraphs, and one is empty." }
                ]
              },
              {
                ask: "What is `alt=\"Two hikers at a lake\"` for?",
                options: [
                  { text: "It is the name of the picture file", why: "The file name goes into `src`." },
                  { text: "It describes the picture in words", right: true, why: "People who can't see the picture still learn what it shows." },
                  { text: "It makes the picture bigger", why: "The size is set with `width` or with CSS." }
                ]
              }
            ],
            project: {
              title: "A page about something you know",
              kind: "web",
              brief: ["Write a page that teaches a stranger something you know well: a game, a recipe, a sport, or how to repair a bike tire. Use only HTML for now."],
              steps: [
                "Write down what a beginner needs to know, in the right order.",
                "Give the page one main heading and at least three section headings.",
                "Use a numbered list (`<ol>`) for steps, and a bullet list (`<ul>`) for things.",
                "Add a link to a website you trust on this topic.",
                "Read only the headings. Do they already tell the story?",
                "Let somebody read it who knows nothing about the topic. Where do they have a question?"
              ],
              files: { "index.html": page("...", "<h1>...</h1>\n") }
            }
          },
          // ------------------------------------------------------------ LESSON 2
          {
            id: "css",
            title: "Style it with CSS",
            goal: "Change colors, sizes and spacing.",
            minutes: 40,
            words: ["css", "style", "class", "color", "colour", "padding", "margin", "border", "size", "background"],
            explain: [
              "HTML says what something is. **CSS** says how it looks. It has its own file, and the page loads it with `<link rel=\"stylesheet\" href=\"style.css\">`.",
              "A CSS **rule** says who it is for and what to change. `h1 { color: navy; }` makes every main heading dark blue.",
              "To style one special part, give it a **class** in the HTML: `<div class=\"card\">`. In the CSS, write a dot in front of the name: `.card { ... }`. Many elements can share a class.",
              "Every element is a box. `padding` is the space inside the box, between its edge and the text. `margin` is the space around the outside. `border` is the edge itself.",
              "Colors have names, such as `white`, or codes, such as `#1a1a1a`. Text must stand out from what is behind it. That difference is called **contrast**, and it should be at least 4.5 to 1 for normal text.",
              "Sizes in `px` are fixed. `rem` stands for the normal text size, so `2rem` is twice as big. If somebody sets larger letters in their browser, everything in `rem` grows with them."
            ],
            demo: {
              kind: "web",
              open: "style.css",
              files: {
                "index.html": page("Trail card", code`
                  <div class="card">
                    <h1>Lake Loop</h1>
                    <p class="facts">6 km, 2 hours, easy</p>
                    <p>A flat path around the lake. Good for a first hike.</p>
                  </div>
                `, "style"),
                "style.css": code`
                  body {
                    background: #e9ecef;
                    font-family: sans-serif;
                  }

                  .card {
                    max-width: 320px;
                    padding: 24px;
                    background: white;
                    border: 1px solid #b8bec4;
                    border-radius: 6px;
                  }

                  h1 {
                    margin: 0;
                    font-size: 1.75rem;
                  }

                  /* The dot means: everything with class="facts" */
                  .facts {
                    color: #1f5f3b;
                    font-weight: bold;
                  }
                `
              },
              notes: [
                "Look at both files. The HTML contains no colors and no sizes.",
                "Without `padding`, the words would touch the edge of the card.",
                "`max-width` lets the card shrink on a small phone, but it never gets wider than 320 pixels.",
                "Text between `/*` and `*/` is a comment. The browser skips it."
              ]
            },
            practice: {
              kind: "web",
              text: "This price sign has no style yet. Work in the file `style.css`.",
              files: {
                "index.html": page("Price sign", code`
                  <div class="sign">
                    <h1>Boat rental</h1>
                    <p class="price">$12 per hour</p>
                    <p>Life jackets are included.</p>
                  </div>
                `, "style"),
                "style.css": code`
                  body {
                    font-family: sans-serif;
                  }
                `
              },
              steps: [
                { task: "Give the page a light grey background: add a line to the `body` rule.", language: "css", code: "body {\n  font-family: sans-serif;\n  background: #eeeeee;\n}" },
                { task: "Add a rule for the class `sign`: a white background and 24px of space inside.", language: "css", code: ".sign {\n  background: white;\n  padding: 24px;\n}" },
                { task: "The sign is as wide as the page. Limit it to 360px.", language: "css", code: ".sign {\n  background: white;\n  padding: 24px;\n  max-width: 360px;\n}" },
                { task: "The price is what people look for. Make it bigger and bold.", language: "css", code: ".price {\n  font-size: 1.75rem;\n  font-weight: bold;\n}" },
                { task: "Set the color of the price to `#cccccc`. Now look at it from two meters away.", answer: "Light grey on white has too little contrast. In bright sun you couldn't read it at all. Choose a dark color again." }
              ]
            },
            exercise: {
              kind: "web",
              task: [
                "This warning is almost impossible to read. Repair it by changing only `style.css`:",
                "- the text is at least 16px and stands out from the background (contrast 4.5 or more)\n- the heading is at least 1.5 times as big as the text\n- the notice has at least 16px of space inside\n- the notice is never wider than 600px\n- the words on the button are easy to read"
              ],
              files: {
                "index.html": page("Trail closed", code`
                  <div class="notice">
                    <h1>Trail closed</h1>
                    <p>The bridge near the waterfall is broken. Take the path along the river until Friday.</p>
                    <a class="button" href="#map">Open the map</a>
                  </div>
                `, "style"),
                "style.css": code`
                  body {
                    font-family: sans-serif;
                    font-size: 11px;
                    color: #b5b5b5;
                  }

                  h1 {
                    font-size: 12px;
                  }

                  .notice {
                    background: white;
                  }

                  .button {
                    background: #d9d9d9;
                    color: #f2f2f2;
                  }
                `
              },
              tests: code`
                const round = (number) => Math.round(number * 10) / 10;

                test("The text is at least 16px", () => {
                  check(size("p") >= 16, \`The text is \${round(size("p"))}px now.\`);
                });
                test("The text stands out from the background", () => {
                  check(contrast("p") >= 4.5, \`The contrast of the text is \${round(contrast("p"))}. It needs 4.5 or more, so make the letters darker.\`);
                });
                test("The heading is at least 1.5 times as big as the text", () => {
                  check(size("h1") >= size("p") * 1.5, \`The heading is \${round(size("h1"))}px and the text is \${round(size("p"))}px.\`);
                });
                test("The notice has at least 16px of space inside", () => {
                  for (const side of ["top", "right", "bottom", "left"]) {
                    const space = parseFloat(style(".notice", "padding-" + side));
                    check(space >= 16, \`There are \${space}px of space at the \${side}.\`);
                  }
                });
                test("The notice is never wider than 600px", () => {
                  const limit = parseFloat(style(".notice", "max-width"));
                  check(limit <= 600, "Give .notice a max-width of 600px or less.");
                });
                test("The words on the button are easy to read", () => {
                  check(contrast(".button") >= 4.5, \`The contrast on the button is \${round(contrast(".button"))}. It needs 4.5 or more.\`);
                });
              `,
              hints: [
                "Start with the `body` rule. The size and the color you set there also reach the paragraph.",
                "Space inside a box is `padding`. A limit for the width is `max-width`.",
                "For the button, use two colors that are far apart: very dark and very light."
              ],
              solution: {
                "style.css": code`
                  body {
                    font-family: sans-serif;
                    font-size: 17px;
                    color: #222222;
                  }

                  h1 {
                    font-size: 34px;
                  }

                  .notice {
                    max-width: 560px;
                    padding: 24px;
                    background: white;
                  }

                  .button {
                    background: #0a0a0a;
                    color: white;
                  }
                `
              }
            },
            quiz: [
              {
                ask: "Which rule changes everything with `class=\"hint\"`?",
                options: [
                  { text: "`hint { ... }`", why: "Without a dot, CSS looks for a tag called hint." },
                  { text: "`.hint { ... }`", right: true, why: "The dot stands for a class." },
                  { text: "`#hint { ... }`", why: "A `#` looks for an `id`, which belongs to one single element." }
                ]
              },
              {
                ask: "The text touches the edge of its colored box. What do you change?",
                options: [
                  { text: "`margin`", why: "That is the space outside the box. It moves the box away from its neighbors." },
                  { text: "`padding`", right: true, why: "That is the space between the edge and the text." },
                  { text: "`border`", why: "A thicker edge doesn't move the text away from it." }
                ]
              },
              {
                ask: "Your page looks fine to you, with light grey text on white. Why should you change it?",
                options: [
                  { text: "Others may not be able to read it", right: true, why: "Think of older eyes, a cheap screen, or a phone in the sun. Good contrast helps all of them." },
                  { text: "Grey is not allowed on websites", why: "Grey is fine if it is dark enough." },
                  { text: "Browsers show grey more slowly", why: "Colors don't change the speed." }
                ]
              }
            ],
            project: {
              title: "A style for your page",
              kind: "web",
              brief: ["Take [the page you wrote in the last lesson](#/lesson/first-web-page/html/6), or start a new one, and give it a look that fits the topic."],
              steps: [
                "Copy your HTML into `index.html`, and keep the line that loads `style.css`.",
                "Choose one font, one dark color, one light color and one accent color.",
                "Set the size of the text and the headings. Can you see at once which one is the main heading?",
                "Give the page space: a limit for its width, and `padding` around the text.",
                "Use the accent color only for the one thing people should notice.",
                "Look at the page on a phone, or in a narrow window. Write down what doesn't work yet."
              ],
              files: {
                "index.html": page("...", "<h1>...</h1>\n<p>...</p>\n", "style"),
                "style.css": "body {\n  font-family: sans-serif;\n}\n"
              }
            }
          }
        ]
      },
      {
        title: "Pages that work everywhere",
        lessons: [
          // ------------------------------------------------------------ LESSON 3
          {
            id: "layout",
            title: "Layout for every screen",
            goal: "Arrange a page in columns that adapt to phones.",
            minutes: 40,
            words: ["layout", "grid", "flex", "column", "phone", "mobile", "responsive", "media", "screen", "gap", "row", "box", "beside"],
            explain: [
              "Blocks normally stand below each other. With `display: grid`, the things inside an element stand in columns.",
              "`grid-template-columns: 1fr 1fr` makes two equal columns. `fr` means a share of the free space, so with `2fr 1fr` the first column is twice as wide. `gap` is the space between the columns and rows.",
              "`display: flex` puts things in one line, which is handy for a menu or a row of buttons. With `flex-wrap: wrap`, they continue on the next line when there is no more room.",
              "Many people will open your page on a phone. Start with that: one column. Then add columns for wider screens with a **media query**: `@media (min-width: 600px) { ... }`. The rules inside it count only if the screen is at least 600 pixels wide.",
              "Every page also needs this line in its `<head>`: `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">`. Without it, a phone pretends to be a wide screen and shows everything tiny."
            ],
            demo: {
              kind: "web",
              open: "style.css",
              files: {
                "index.html": page("Three hikes", code`
                  <h1>Three hikes for beginners</h1>
                  <div class="hikes">
                    <div class="hike"><h2>Lake Loop</h2><p>6 km, flat</p></div>
                    <div class="hike"><h2>Pine Ridge</h2><p>9 km, some hills</p></div>
                    <div class="hike"><h2>Old Tower</h2><p>4 km, steep at the end</p></div>
                  </div>
                `, "phone", "style"),
                "style.css": code`
                  body {
                    margin: 20px;
                    font-family: sans-serif;
                  }

                  /* Phones: one column */
                  .hikes {
                    display: grid;
                    gap: 16px;
                  }

                  .hike {
                    padding: 16px;
                    border: 1px solid #0a0a0a;
                  }

                  /* Wider screens: three columns */
                  @media (min-width: 600px) {
                    .hikes {
                      grid-template-columns: 1fr 1fr 1fr;
                    }
                  }
                `
              },
              notes: [
                "Make your browser window narrow and watch the preview. The cards move below each other.",
                "The media query contains only what changes. The `gap` and the `display: grid` still count.",
                "`gap` puts space between the cards, but not around the outside."
              ]
            },
            practice: {
              kind: "web",
              text: "Turn a plain list of links into a menu, and put a page next to a sidebar.",
              files: {
                "index.html": page("Club news", code`
                  <nav class="menu">
                    <a href="#news">News</a>
                    <a href="#photos">Photos</a>
                    <a href="#contact">Contact</a>
                  </nav>
                  <div class="page">
                    <main>
                      <h1>Our first winter hike</h1>
                      <p>Fourteen people came along, and nobody got lost.</p>
                    </main>
                    <aside>
                      <h2>Next dates</h2>
                      <p>Every second Sunday at 9 am.</p>
                    </aside>
                  </div>
                `, "phone", "style"),
                "style.css": code`
                  body {
                    margin: 20px;
                    font-family: sans-serif;
                  }

                  aside {
                    padding: 16px;
                    background: #eeeeee;
                  }
                `
              },
              steps: [
                { task: "Put the three links in one line with 16px between them. Which `display` fits a single row?", language: "css", code: ".menu {\n  display: flex;\n  gap: 16px;\n}" },
                { task: "Make `.page` a grid with a `gap` of 24px. What changes?", answer: "Only the space between the two parts. There is still one column, and that's what we want on a phone.", language: "css", code: ".page {\n  display: grid;\n  gap: 24px;\n}" },
                { task: "On screens from 600px, give the page two columns, with the news twice as wide as the dates.", language: "css", code: "@media (min-width: 600px) {\n  .page {\n    grid-template-columns: 2fr 1fr;\n  }\n}" },
                { task: "Make your browser window very narrow. Is anything cut off?", answer: "If you can scroll sideways, something has a fixed width that is too big. Look for a `width` in `px` and use `max-width` for it." }
              ]
            },
            exercise: {
              kind: "web",
              task: [
                "This team page was made for one big screen. On a phone, you have to scroll sideways to read it. Repair it:",
                "- `index.html` has the viewport line for phones\n- `.team` is a grid with one column, and at least 12px between the cards\n- in a media query with `min-width`, it gets two or more columns\n- nothing sticks out at the side"
              ],
              files: {
                "index.html": page("Our team", code`
                  <h1>Our team</h1>
                  <div class="team">
                    <div class="person"><h2>Ana</h2><p>Plans the videos</p></div>
                    <div class="person"><h2>Ben</h2><p>Draws the storyboards</p></div>
                    <div class="person"><h2>Chi</h2><p>Edits and adds the sound</p></div>
                    <div class="person"><h2>Dev</h2><p>Builds the website</p></div>
                  </div>
                `, "style"),
                "style.css": code`
                  body {
                    margin: 20px;
                    font-family: sans-serif;
                  }

                  .team {
                    width: 1400px;
                  }

                  .person {
                    padding: 16px;
                    border: 1px solid #0a0a0a;
                  }
                `
              },
              tests: code`
                const css = program.files["style.css"].replace(/\/\*[\s\S]*?\*\//g, "");
                const media = css.match(/@media[^{]*min-width[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/);
                const columnsIn = (text) => (text.match(/grid-template-columns\s*:\s*([^;}]+)/) || [])[1];

                test("The page has the viewport line", () => {
                  const line = document.querySelector('meta[name="viewport"]');
                  check(line && /width=device-width/.test(line.content), 'Add <meta name="viewport" content="width=device-width, initial-scale=1"> to the <head>.');
                });
                test("The team is a grid with space between the cards", () => {
                  equal(style(".team", "display"), "grid", "Give .team display: grid.");
                  check(parseFloat(style(".team", "row-gap")) >= 12, "Give .team a gap of 12px or more.");
                });
                test("Small screens get one column", () => {
                  const columns = columnsIn(css.replace(media ? media[0] : "", ""));
                  check(!columns || columns.trim().split(/\s+(?![^(]*\))/).length === 1 && !/repeat/.test(columns), "Outside the media query, use only one column.");
                });
                test("Wider screens get two or more columns", () => {
                  check(media, "Add a media query: @media (min-width: 600px) { ... }");
                  check(columnsIn(media[0]), "Set grid-template-columns for .team inside the media query.");
                  const width = parseFloat(media[0].match(/min-width\s*:\s*([\d.]+)/)?.[1]);
                  if (innerWidth >= width) check(style(".team", "grid-template-columns").split(" ").length >= 2, "I still see only one column on this wide preview.");
                });
                test("Nothing sticks out at the side", () => {
                  check(document.documentElement.scrollWidth <= innerWidth + 1, \`The page is \${document.documentElement.scrollWidth}px wide, but the screen has only \${innerWidth}px. Look for a fixed width.\`);
                });
              `,
              hints: [
                "First find out why the page is too wide. One line in `style.css` is to blame.",
                "Give `.team` the lines `display: grid;` and `gap: 16px;`. Without any columns, a grid has one.",
                "At the end of the file, add `@media (min-width: 600px) { ... }` and repeat `.team { ... }` inside it, this time with `grid-template-columns`."
              ],
              solution: {
                "index.html": page("Our team", code`
                  <h1>Our team</h1>
                  <div class="team">
                    <div class="person"><h2>Ana</h2><p>Plans the videos</p></div>
                    <div class="person"><h2>Ben</h2><p>Draws the storyboards</p></div>
                    <div class="person"><h2>Chi</h2><p>Edits and adds the sound</p></div>
                    <div class="person"><h2>Dev</h2><p>Builds the website</p></div>
                  </div>
                `, "phone", "style"),
                "style.css": code`
                  body {
                    margin: 20px;
                    font-family: sans-serif;
                  }

                  .team {
                    display: grid;
                    gap: 16px;
                  }

                  .person {
                    padding: 16px;
                    border: 1px solid #0a0a0a;
                  }

                  @media (min-width: 600px) {
                    .team {
                      grid-template-columns: 1fr 1fr;
                    }
                  }
                `
              }
            },
            quiz: [
              {
                ask: "What does `grid-template-columns: 2fr 1fr` do?",
                options: [
                  { text: "It makes two columns, and the first is twice as wide", right: true, why: "The space is split into three shares: two for the first column and one for the second." },
                  { text: "It makes two rows and one column", why: "`fr` is about width here. Each value stands for one column." },
                  { text: "It makes three columns", why: "There are two values, so there are two columns." }
                ]
              },
              {
                ask: "When do the rules inside `@media (min-width: 800px)` count?",
                options: [
                  { text: "On screens that are 800 pixels wide or more", right: true, why: "`min-width` is the smallest width that counts." },
                  { text: "On screens that are narrower than 800 pixels", why: "That would be `max-width`." },
                  { text: "Only on computers", why: "The width decides, not the device. A tablet can be 800 pixels wide too." }
                ]
              },
              {
                ask: "On a phone, you can scroll your page sideways. What do you look for first?",
                options: [
                  { text: "Text that is too small", why: "Small text doesn't make a page wider." },
                  { text: "Something with a fixed width, such as `width: 900px`", right: true, why: "It is wider than the phone and pushes the page open. `max-width` solves it." },
                  { text: "A missing color", why: "Colors don't change the width." }
                ]
              }
            ],
            project: {
              title: "A page for phone and computer",
              kind: "web",
              brief: ["Build a page with at least four cards or pictures that looks right on a phone and on a big screen. It could show your drawings, a team, recipes or places."],
              steps: [
                "Draw the page twice on paper: once for a phone, once for a wide screen.",
                "Write the HTML, with the viewport line in the `<head>`.",
                "Build the phone version first: one column, letters that are easy to read, enough space.",
                "Add a media query for wider screens.",
                "Drag your browser window slowly from narrow to wide. Repair the widths where it looks wrong.",
                "Ask somebody to open it and find one piece of information. Watch where they look first."
              ],
              files: {
                "index.html": page("...", "<h1>...</h1>\n<div class=\"cards\">\n  <div class=\"card\">...</div>\n</div>\n", "phone", "style"),
                "style.css": "body {\n  margin: 20px;\n  font-family: sans-serif;\n}\n\n.cards {\n  display: grid;\n  gap: 16px;\n}\n"
              }
            }
          },
          // ------------------------------------------------------------ LESSON 4
          {
            id: "javascript",
            title: "React to a click",
            goal: "Change a page while somebody uses it.",
            minutes: 45,
            words: ["javascript", "click", "event", "button", "queryselector", "const", "let", "listener"],
            explain: [
              "**JavaScript** is the programming language of web pages. It can change a page while somebody is using it. The page loads it with `<script src=\"script.js\" defer></script>`. The word `defer` tells it to wait until the page is ready.",
              "`document.querySelector(\"#total\")` finds an element. It uses the same signs as CSS: `#total` is the element with `id=\"total\"`, and `.card` is the first one with that class.",
              "Store what you found under a name: `const total = document.querySelector(\"#total\");`. Use `const` for a name that keeps its value, and `let` for a value that changes.",
              "`total.textContent = \"5\"` changes the text. `total.classList.toggle(\"dark\")` switches a class on or off, and your CSS decides what that class looks like.",
              "An **event** is something that happens, such as a click. `button.addEventListener(\"click\", () => { ... })` means: every time somebody clicks this button, run the lines between the curly brackets."
            ],
            demo: {
              kind: "web",
              open: "script.js",
              files: {
                "index.html": page("Sign up", code`
                  <h1>Who is coming?</h1>
                  <p>Climbers so far: <strong id="count">0</strong></p>
                  <button id="join">I'm coming</button>
                `, "phone", "style", "script"),
                "style.css": code`
                  body {
                    margin: 20px;
                    font-family: sans-serif;
                  }

                  button {
                    padding: 12px 20px;
                    font-size: 1rem;
                  }
                `,
                "script.js": code`
                  const button = document.querySelector("#join");
                  const count = document.querySelector("#count");
                  let climbers = 0;

                  button.addEventListener("click", () => {
                    climbers = climbers + 1;
                    count.textContent = climbers;
                    console.log("Clicked. Climbers:", climbers);
                  });
                `
              },
              notes: [
                "Click the button in the preview a few times, then read `script.js` from top to bottom.",
                "`climbers` uses `let`, because it changes with every click. The other two names use `const`.",
                "The first three lines run once, when the page opens. The lines inside the curly brackets wait for a click.",
                "`console.log` writes to the output below the page. Visitors don't see it. Use it to check what a value is."
              ]
            },
            practice: {
              kind: "web",
              text: "Build a switch between day and night. Work in `script.js`.",
              files: {
                "index.html": page("Day and night", code`
                  <h1>Base camp</h1>
                  <p id="state">It is day.</p>
                  <button id="switch">Switch</button>
                `, "phone", "style", "script"),
                "style.css": code`
                  body {
                    margin: 20px;
                    font-family: sans-serif;
                  }

                  .night {
                    background: #15151a;
                    color: white;
                  }
                `,
                "script.js": "// Your code goes here\n"
              },
              steps: [
                { task: "Find the button, store it under the name `button`, and print it with `console.log`.", answer: "The output shows `<button id=\"switch\">`. If it shows `null`, the name in the brackets doesn't match the HTML.", language: "javascript", code: "const button = document.querySelector(\"#switch\");\nconsole.log(button);" },
                { task: "When somebody clicks the button, switch the class `night` on the whole page. The page is `document.body`.", language: "javascript", code: "button.addEventListener(\"click\", () => {\n  document.body.classList.toggle(\"night\");\n});" },
                { task: "Change the sentence too: `It is night.` or `It is day.` `document.body.classList.contains(\"night\")` tells you which one is right.", language: "javascript", code: "const state = document.querySelector(\"#state\");\n\nbutton.addEventListener(\"click\", () => {\n  document.body.classList.toggle(\"night\");\n  if (document.body.classList.contains(\"night\")) {\n    state.textContent = \"It is night.\";\n  } else {\n    state.textContent = \"It is day.\";\n  }\n});" },
                { task: "In `index.html`, delete the word `defer` and run it. Read the error, then put `defer` back.", answer: "Without `defer`, the script runs before the button exists. `querySelector` finds nothing and gives back `null`, and you can't add a listener to nothing." }
              ]
            },
            exercise: {
              kind: "web",
              task: [
                "Finish this water counter. The HTML and CSS are ready. Write `script.js` so that:",
                "- **Plus** adds one glass, and **Minus** takes one away\n- the number never goes below 0\n- from 8 glasses on, the page says `Goal reached`\n- below 8 glasses, that message is gone"
              ],
              files: {
                "index.html": page("Water counter", code`
                  <h1>Water today</h1>
                  <p><strong id="glasses">0</strong> of 8 glasses</p>
                  <button id="minus">Minus</button>
                  <button id="plus">Plus</button>
                  <p id="message"></p>
                `, "phone", "style", "script"),
                "style.css": code`
                  body {
                    margin: 20px;
                    font-family: sans-serif;
                  }

                  strong {
                    font-size: 3rem;
                  }

                  button {
                    padding: 12px 20px;
                    font-size: 1rem;
                  }
                `,
                "script.js": code`
                  const glasses = document.querySelector("#glasses");
                  const message = document.querySelector("#message");
                  let number = 0;

                  // What happens when somebody clicks Plus? And Minus?

                `
              },
              tests: code`
                const shown = () => Number(find("#glasses").textContent);
                const press = (button, times) => { for (let i = 0; i < times; i++) find(button).click(); };

                test("Plus adds one glass", () => {
                  const before = shown();
                  press("#plus", 1);
                  equal(shown(), before + 1, \`Before the click it showed \${before}, and after it \${shown()}.\`);
                });
                test("Minus takes one glass away", () => {
                  press("#plus", 2);
                  const before = shown();
                  press("#minus", 1);
                  equal(shown(), before - 1, \`Before the click it showed \${before}, and after it \${shown()}.\`);
                });
                test("The number never goes below 0", () => {
                  press("#plus", 1);
                  press("#minus", 20);
                  equal(shown(), 0, \`After many clicks on Minus it shows \${shown()}.\`);
                });
                test("It says Goal reached at 8 glasses", () => {
                  press("#minus", 20);
                  press("#plus", 7);
                  check(!/goal reached/i.test(find("#message").textContent), "The message appears too early. There are only 7 glasses.");
                  press("#plus", 1);
                  equal(shown(), 8, \`After 8 clicks on Plus it shows \${shown()}.\`);
                  check(/goal reached/i.test(find("#message").textContent), "At 8 glasses, the message should say: Goal reached");
                });
                test("The message is gone below 8 glasses", () => {
                  press("#plus", 10);
                  press("#minus", 20);
                  check(!/goal reached/i.test(find("#message").textContent), "The message still says Goal reached, but there are fewer than 8 glasses.");
                });
              `,
              hints: [
                "You need two listeners: one for `#plus` and one for `#minus`. Each one changes `number` and then shows it.",
                "Minus may only work if there is something to take away: `if (number > 0) { ... }`",
                "Both buttons have to update the text and the message. Write a function `show()` for that, and call it in both listeners."
              ],
              solution: {
                "script.js": code`
                  const glasses = document.querySelector("#glasses");
                  const message = document.querySelector("#message");
                  let number = 0;

                  // Puts the number and the right message on the page
                  function show() {
                    glasses.textContent = number;
                    if (number >= 8) {
                      message.textContent = "Goal reached";
                    } else {
                      message.textContent = "";
                    }
                  }

                  document.querySelector("#plus").addEventListener("click", () => {
                    number = number + 1;
                    show();
                  });

                  document.querySelector("#minus").addEventListener("click", () => {
                    if (number > 0) {
                      number = number - 1;
                    }
                    show();
                  });
                `
              }
            },
            quiz: [
              {
                ask: "`document.querySelector(\"#menu\")` gives back `null`. What is the most likely reason?",
                options: [
                  { text: "Nothing on the page has `id=\"menu\"`, or the script ran too early", right: true, why: "`null` means nothing was found. Compare the name with your HTML, and check that the script has `defer`." },
                  { text: "The menu is empty", why: "An empty element is still found." },
                  { text: "JavaScript is switched off", why: "Then the line wouldn't run at all." }
                ]
              },
              {
                ask: "When do the lines inside `button.addEventListener(\"click\", () => { ... })` run?",
                options: [
                  { text: "Once, when the page opens", why: "When the page opens, the browser only remembers what to do later." },
                  { text: "Every time somebody clicks the button", right: true, why: "The browser runs them again for each click." },
                  { text: "Only for the first click", why: "The listener stays until the page is closed." }
                ]
              },
              {
                ask: "A click should hide a box and a second click should bring it back. What works best?",
                options: [
                  { text: "Switch a class with `classList.toggle`, and hide the box in CSS", right: true, why: "One line of JavaScript does both directions, and the looks stay in the CSS file." },
                  { text: "Delete the box from the page", why: "Then the second click has nothing to bring back." },
                  { text: "Set its text to nothing", why: "The text is lost, and the empty box is still there." }
                ]
              }
            ],
            project: {
              title: "A page that does something",
              kind: "web",
              brief: ["Build a small tool that runs on a page. For example: a counter for a board game, a quiz with one question, a button that suggests a random drawing idea, or a checklist that counts what is left."],
              steps: [
                "Write one sentence that says what the tool does and who uses it.",
                "Build the HTML with all buttons and texts, without any JavaScript.",
                "Make the first button work. Test it before you go on to the next.",
                "Use `console.log` when something doesn't do what you expect.",
                "Think of three ways to break it, such as clicking very fast or leaving a box empty. Try them.",
                "Let a friend use it without an explanation. Improve the first thing that confuses them."
              ]
            }
          }
        ]
      }
    ]
  });
})();
