# Mountain Builders Academy

A website where students learn by doing. Every lesson has the same six steps: Explain, Demonstrate, Practice together, Your turn, Evaluate and Build.

It has 15 courses with 277 lessons, and each course has a final project and a certificate. Four of them are the High School courses (Math, Science, English, Social Studies) with 19 classes and 101 lessons. The other 11 courses have a video from YouTube in every lesson. Three of those are big ones with levels: Electronics & Hardware Engineering (7 levels, 49 lessons, from the first LED to an own device), Financial Literacy (8 levels, 33 lessons, from the first budget to a complete financial plan) and Elevator Mechanics (9 levels, 45 lessons, from the first fraction to the application for an apprenticeship). There is also a coding workspace for Python, JavaScript, web pages and Arduino, a chat, an AI prompt toolkit, a guide to AI tools, team projects, a skill profile, a background editor, and pages for projects and progress. A new Weekly Quick Challenge starts every Monday, and there are pages for the student showcase and for joining the team. Quick Review, a weekly streak, badges and a first-week plan help students come back and finish.

Behind the pages stands a mountain. While you scroll down, it rises, the clouds pass by, and you arrive at the base camp.

## Open it

Double-click `index.html`. There is nothing to install.

Python needs the internet. The browser downloads about 6 MB the first time and keeps nearly all of it. Everything else works offline.

## What is finished, and what isn't

| Part | State |
|---|---|
| Courses, coding workspace, AI Prompt Toolkit, AI Tools, projects, progress, background editor, backups | Finished |
| Electronics & Hardware Engineering | Finished: 7 levels, each with a level project and its own certificate, and a final project. Circuits run in the site's own simulator, Arduino and Raspberry Pi Pico programs run on pretend boards. Everything was tested there, but not with real parts, and no engineer has reviewed the lessons yet. |
| Financial Literacy | Finished: 8 levels, each with a level project and its own certificate, and a financial plan as the final project. It uses the rules of the United States and the numbers of 2027. All exercises were recalculated, but nobody who works in finance has reviewed the lessons yet. **Once a year**, in November or December, update `js/content/money-facts.js`. |
| Elevator Mechanics | Finished: 9 levels, each with a test, a level project and its own certificate, and an application folder as the final project. A level opens when the test of the level before is passed. It prepares for the aptitude test, the interview and the first lessons. **It doesn't make anybody an elevator mechanic, so never advertise it that way.** All sums, circuits and programs were checked by the site, but no elevator mechanic has reviewed the lessons yet. **Once a year**, compare the facts about the apprenticeship in `js/courses/elevator-mechanics/level-9.js` with neiep.org. |
| High School | Finished: 19 classes, from Algebra 1 to Geography, each with its own test, class project and certificate. A class covers the main ideas and is shorter than a school year. **It gives no school credit, so never advertise it that way.** The site checked all sums and built every test 300 times, but no teacher has reviewed the lessons yet. There are no videos in these lessons yet. |
| Practice tests with a clock, "My performance" (in the menu), "More exercises" | Finished, for the elevator course and the high school classes. The questions are mixed anew every time. The real aptitude test has other questions, and its time limit isn't published. The 90 minutes are our own choice. |
| Health and Fitness | Finished: questions in six steps, training week, meal plans with recipes, shopping list with prices, food list, nutrition lessons, exercise library, progress and an assistant. Fixed rules, no AI. No doctor, trainer or dietitian has reviewed it yet. The safety rules are at the top of `js/content/fitness-data.js`. Open `tools/fitness-tests.html` after every change: it runs about 100 tests by itself. (The folder `tools` is only on the owner's computer.) The answers stay in the browser and never go into backups. Adults can save a copy in their account once you switch that on (`ACCOUNTS.md`). Prices are US averages from the month in `food-values.js`. |
| Project reports in electronics | Finished. Students write down requirements, tests, faults and improvements. Level projects and the final project only count with this report. One button starts an email to you with the whole report in it. |
| Weekly Quick Challenge | Finished, with 8 challenges. The site chooses the right one by the date and starts again after the last one. |
| Your own videos in lessons | Ready, but there are no videos yet. Add them in `js/content/lesson-videos.js`. |
| YouTube videos in every lesson | Finished. 183 videos by other people in 163 lessons, and the other 13 lessons have one from CS50. They were chosen by topic, maker and length, and nobody has watched all of them to the end yet. Videos can disappear from YouTube, so play a few now and then. The rules for using them are at the top of `js/content/youtube-videos.js`. |
| Videos from CS50 | Finished. 209 videos from Harvard's free computer science courses, in 23 lessons, next to our courses, and all together at `index.html#/cs50`. They play from YouTube, so YouTube has to stay reachable. Read the rules at the top of `js/content/cs50-videos.js`. |
| Quick Review | Finished. Questions from finished lessons come back after 2, 7, 21, 60 and 120 days. |
| Weekly streak, badges, first-week plan | Finished. One missed week is free. There is one badge for each part of a course, 45 in total. |
| "I already know some of this" | Finished. A short test finds the lesson to start with. It never marks lessons as done. |
| Sharing | Finished. Students copy a message for Discord and save a picture. The site itself posts nothing. |
| Search and notes | Finished. |
| "Was this lesson helpful?" | Ready. The answer is saved in the student's browser. A button starts an email to you with the answer in it, and it reaches you when the student presses send. |
| Showcase | Ready, but empty until you add real projects in `js/content/showcase.js`. |
| Join the Team | Finished. It lists the benefits, including No Homework, Yes Work. Students join by email and can attach their certificates. Change the benefits at `MB.joinBenefits` in `js/pages/community.js`. |
| AI Chat | Uses a practice helper that explains error messages, gives exercise hints and finds lessons. It becomes a real AI after the setup below. |
| Written exercises | Students check their own text against a list. Nobody grades it. |
| Results and certificates | Finished for learning, saved in the student's own browser. Somebody with technical knowledge could change them there, so they aren't proof for strangers yet. |
| Checking certificate numbers | Works only in the browser that made the certificate. A public check and taking a certificate back need a server. |
| Editing courses on the site, with a login for admins | Not built. It needs accounts and a server. Until then, change the files in `js/courses/`. |
| Accounts | Finished, and nobody needs one. Students can sign in with Google or an email address, and their work is then saved online with Firebase. `ACCOUNTS.md` explains the setup. |
| Working together | The team projects have roles and steps, but every member uses their own browser. Students can download a project as a zip file and send it to each other. |

An AI (Claude) wrote the lessons. All code and all circuits in them were run and pass their checks, but read a course yourself before you teach with it. For electronics, money and elevators, ask somebody with experience to look at it with you.

## Change it

Every file starts with a comment that says what it does. Save your change, then reload the page.

| To change | Open |
|---|---|
| Lessons | `js/courses/`, one file for each course. The big courses have one file for each level, in `js/courses/electronics/`, `js/courses/financial-literacy/` and `js/courses/elevator-mechanics/`. The high school classes have one file each in `js/courses/high-school/`. |
| Tests: how many questions, how much time, how many percent | `js/content/course-tests.js` |
| Questions for the tests | `js/content/trade-questions/`: `calculated.js` (sums with new numbers every time), `knowledge.js` (fixed questions) and `reading.js` (texts) |
| Tax rates, retirement limits and other money numbers that change every year | `js/content/money-facts.js`. Its first lines say where to look them up. |
| Exercises and goals in Health and Fitness | `js/content/fitness-data.js`, and the usual mistakes and drawings in `js/content/fitness/exercise-details.js` |
| Recipes and food swaps | `js/content/fitness/meals.js` |
| Food values and prices | Don't type them in. Run `tools/make-food-values.py` again, its first lines say how. New prices once or twice a year are enough. |
| How meals, costs and needs are calculated | `js/services/food.js` |
| What the Health and Fitness assistant answers | `js/services/fitness-ask.js` |
| When a fitness plan gets harder or easier | `js/services/fitness.js` |
| Weekly challenges and the Monday they start | `js/content/challenges.js` |
| Your videos in lessons | `js/content/lesson-videos.js` |
| YouTube videos by other people, and which lesson shows which one | `js/content/youtube-videos.js` |
| CS50 videos, and which lesson shows which one | `js/content/cs50-videos.js` |
| Projects in the showcase | `js/content/showcase.js` |
| Mission, values, Bible verse, your email address, your social media, and links to use instead of email | `js/config.js` |
| Prompts and tips in the AI Prompt Toolkit | `js/content/prompt-library.js` |
| AI tools, recommendations and the date they were checked | `js/content/ai-tools.js` |
| Final projects, "AI applications in this field", team projects, the weights of the result and the pass mark | `js/content/course-extras.js` |
| The picture people see when somebody shares the link | Replace `images/share.jpg` (1200 x 630). The words are at the top of `index.html`. |
| The "Start here" quiz | `js/pages/start.js` |
| "How this site works", with who made the lessons and what a certificate means | `js/pages/about.js` |
| How long Quick Review waits, and the rules of the streak and the first week | `js/services/habits.js` |
| The words and the picture students share | `js/components/share.js` |
| Words that search should understand, such as "stage fright" | `sameAs` in `js/pages/search.js` |
| The address of the site in shared messages | `site` in `js/config.js` |
| Ads and sponsors | `js/content/partners.js` (see "Ads" below) |
| What the privacy page says | `js/pages/privacy.js` |
| The logo | Replace `images/logo-192.png` (192 x 192, see-through corners) and `images/logo-64.png` (the same picture, 64 x 64). `js/content/logo-data.js` is the big one written as text, for certificates, and `images/share.jpg` shows it too. Ask Claude to renew those two. |
| The founder's photo | Replace `images/founder.jpg`. Phone photos can contain the place where they were taken, so save a smaller copy without that first. |
| The founder's words | the top of `js/pages/dashboard.js` |
| How a certificate looks | `js/services/certificate-file.js` |
| The list of subjects | `js/core/catalog.js` |
| Words and buttons on a page | `js/pages/`, one file for each page |
| Colors, type and shadows | the top of `css/base.css` |
| The color of the sky and the mountain | `background` in `js/config.js` (pick a number from the list) |
| How the mountain moves | the lists `layers` and `SOFTNESS` in `js/components/mountain.js` |
| Where pages leave room to see it | `css/scene.css` |
| How long programs may run | `js/config.js` |
| How the AI tutor behaves | `TEACHER` in `server/academy_server.py` |

The other folders:

- `js/core/` saves the student's work and holds small helpers.
- `js/services/` runs code, counts progress and talks to the AI.
- `js/components/` has pieces that several pages use, such as the code editor.
- `server/` is the AI server. You only need it for a real AI.
- `tools/` has the program that drew the mountain. You only need it if you want a different mountain.
- `vendor/` has the code editor and the font, made by others, with their licenses.

## Add a course

1. Save the example below as `js/courses/my-course.js` and change it.
2. In `index.html`, add this line below the other courses: `<script defer src="js/courses/my-course.js"></script>`
3. Open `index.html#/check` and press **Start checking**. It runs all the code in the lessons and lists what needs fixing.

```js
// my-course.js = a small example with one lesson
(() => {
  const { code } = MB; // code`...` lets you indent program code neatly

  MB.addCourse({
    id: "my-course",             // small letters, numbers and dashes. Don't change it later: progress is saved under it.
    category: "programming",     // an id from js/core/catalog.js
    title: "My Course",
    summary: "One or two sentences about what students will be able to do.",
    level: "Beginner",
    objectives: ["Write a function that gives back a result"],
    modules: [{
      title: "First steps",
      lessons: [{
        id: "functions",
        title: "Your first function",
        goal: "Write a function that gives back a result.",
        minutes: 20,
        words: ["function", "return"], // what students might type when they look for this lesson

        // Step 1. Each text is a paragraph. **bold**, *italic*, `code`, lists and tables work.
        explain: [
          "A function is like a small machine: you put something in, and it gives something back.",
          "`return` hands the result back."
        ],

        // Step 2. Code that runs, or a text, or a before and after (see below)
        demo: {
          kind: "javascript",
          files: { "main.js": code`
            function double(number) {
              return number * 2;
            }
            console.log(double(4));
          ` },
          notes: ["`number` stands for whatever you put in."]
        },

        // Step 3. One task at a time. Students try it before they open the answer.
        practice: {
          steps: [{ task: "What does `double(10)` give back?", answer: "20, because 10 * 2 is 20." }]
        },

        // Step 4. The tests decide whether it is solved.
        exercise: {
          kind: "javascript",
          task: "Write a function `seconds(minutes)` that gives back how many seconds that is.",
          files: { "main.js": code`
            function seconds(minutes) {
              // your code
            }
          ` },
          tests: code`
            test("2 minutes are 120 seconds", () => {
              equal(program.get("seconds")(2), 120, "One minute has 60 seconds.");
            });
          `,
          hints: ["How many seconds does one minute have?"],
          solution: { "main.js": code`
            function seconds(minutes) {
              return minutes * 60;
            }
          ` }
        },

        // Step 5. Each question has exactly one right answer.
        quiz: [{
          ask: "What does `return` do?",
          options: [
            { text: "It shows the result on the screen", why: "That is `console.log`." },
            { text: "It gives the result back", right: true, why: "The rest of the program can now use it." }
          ]
        }],

        // Step 6. A project of their own
        project: {
          title: "A unit converter",
          kind: "javascript",
          brief: ["Write a program that converts something you use yourself, such as miles or cups."],
          steps: ["Choose what to convert", "Write the function", "Test it with three numbers you checked by hand"]
        }
      }]
    }]
  });
})();
```

`index.html#/check` also finds typing mistakes in your challenges, videos and showcase projects.

### A big course with levels

The electronics course has `levels: true` and an empty list of modules. Each level is its own file and adds itself:

```js
MB.addLevel("electronics", { title, text, skills: ["..."], project: "id-of-the-lesson-with-the-level-project", lessons: [ ... ] });
```

A level gives a certificate when all its lessons and its level project are finished. Every new file needs its own line in `index.html`, below the course.

With `gate: true`, as in the elevator course, a level stays closed until the test of the level before is passed. Such a course needs a test with `level: 1`, `level: 2` and so on in `js/content/course-tests.js`.

### A high school class

The four high school courses have `classes: true`, so the site says "class" and not "level", and all classes are open from the start. A class is one file in `js/courses/high-school/`, written in a shorter form that is explained at the top of `js/courses/high-school.js`:

```js
MB.schoolClass("high-school-math", { id, title, text, skills: ["..."], project: "id-of-the-lesson-with-the-class-project", resources }, [ lesson, lesson ]);
```

It makes the lessons, the class test and the extra exercises by itself. Quote only literature that is old enough to be in the public domain.

### Drawings for trades

In a lesson, ``` ```trade ``` draws gears, pulleys, ropes, levers, boxes and measurements, and ``` ```ladder ``` draws a ladder diagram. The first lines of `js/components/trade-drawing.js` and `js/components/ladder-logic.js` list every word they know. `js/components/elevator-sim.js` is the elevator to play with.

### Circuits, boards and charts

Drawings are written as text, so you can change them without a drawing program:

```js
explain: [
  "The lamp only shines when the loop is closed.",
  circuit`
    title One loop
    battery 0,4 0,0 B1 9V
    switch 0,0 6,0 S1 open
    lamp 6,0 6,4 L1 100
    wire 6,4 0,4
  `
]
```

Each line is a part with its place on squared paper: `x,y` of one end, `x,y` of the other end, a name and a value. All parts are listed at the top of these files:

- `js/services/circuit-solver.js`: circuit diagrams, and how the simulator calculates them
- `js/components/circuit-bench.js`: the workbench, where students change parts and measure
- `js/components/breadboard.js`: breadboards
- `js/components/charts.js`: charts and sliders

Programs for boards run without hardware. `js/services/arduino.js` is a pretend Arduino Uno, `js/services/pico.js` a pretend Raspberry Pi Pico. What is connected to the board stands in `world`, for example `world.press(2, [1, 1.5]);` for a button that is pressed from second 1 to 1.5. The top of both files lists everything a world can do.

Every module is one part of the course and gives a badge. If your modules have only one lesson each, join them with `parts`, as in `js/courses/ai-basics.js`. A course needs at least two lessons.

A course that should have a final project, a result and a certificate also needs an entry with its id in `js/content/course-extras.js`. Without one, it works as a course without a certificate.

### Demos

A demo can have a `bench` (a circuit to play with), an `explorer` (sliders and a chart), a `ladder` (a ladder diagram with switches), an `elevator` (the model elevator), a `text`, a `before` and an `after` (each with `title` and `text`), or code with `kind` and `files`. With code you can also use `notes`, `answers` (what gets typed for `input()`), `open` (the file shown first) and `hideCode: true`.

### Exercises

| `kind` | What students do | What it needs |
|---|---|---|
| `python`, `javascript`, `web` | Write code | `files`, `tests`, `solution`. The main file is `main.py`, `main.js` or `index.html`. |
| `written` | Write a text and check it against a list | `minWords`, `checklist` and `sample`, an example answer. `speaking: true` shows how long the text takes to say. |
| `arduino` | Write a program for the pretend Arduino | `files` with `sketch.ino`, `world`, `tests`, `solution` |
| `circuit` | Build, change or repair a circuit, or choose from lists | `bench`, `goals` (each with words and a function that checks the circuit) and `solution` with `settings` and `text` |
| `ladder` | Complete a ladder diagram for a PLC | `ladder` (inputs and outputs), `rungs` to start with, `tests` and `solution` with `rungs` and `text` |
| `numbers` | Type in numbers | `fields`, each with `label`, `answer`, `help` and maybe `unit` and `margin`. `solution` explains the sums. |

Every exercise also needs a `task` and `hints`. If the code in step 3 has mistakes on purpose, add `repair: true` to `practice`.

### Tests

In JavaScript and web pages, use `check(isTrue, "tip")` and `equal(value, wanted, "tip")` as in the example. In Python, a test is a function. Students see the text in its first line:

```python
def test_total():
    "The total is 12"
    assert program.get("total") == 12, "Add up all the prices."
```

What tests can look at:

- **Python and JavaScript:** `program.output` (everything it printed), `program.source` (the code) and `program.get("name")` (a variable or function).
- **Only Python:** `program.run("Ana", "4")` runs it again with these answers for `input()`. `program.run_with(price=5)` runs it with another starting value. `program.printed(greet, "Ana")` calls a function. All three give back what was printed.
- **Boards:** `board.value(13, 2)` (the pin after 2 seconds), `board.rises(13)` (when it went on), `board.lines` (what it printed) and `board.run(...)`, which runs it again in another world. See the top of `js/services/arduino.js` and `js/services/pico.js`.
- **Web pages:** `find("h1")`, `findAll("li")`, `style("h1", "color")`, `size("p")` (text size in pixels), `contrast("p")`, `await wait(500)` and `program.files["style.css"]`.

`js/courses/first-web-page.js` shows how to write web lessons.

## Connect a real AI

The included server connects the chat to Claude, an AI from Anthropic. You pay Anthropic for every question, roughly 2 to 10 cents each. That is an estimate from the prices of December 2026, not a measurement.

1. Install [Python](https://www.python.org/downloads/) 3.10 or newer.
2. Create an account at [platform.claude.com](https://platform.claude.com) and buy a small amount of credits. Leave auto-reload off. When the credits run out, the AI stops answering and you aren't charged again. Credits expire after a year and can't be refunded.
3. Sign in on this computer:

   ```
   ant auth login   # or set ANTHROPIC_API_KEY, ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart
   ```

   To use a key instead, create one at [platform.claude.com/keys/api-keys](https://platform.claude.com/keys/api-keys), open PowerShell and type `setx ANTHROPIC_API_KEY "your key"`. A key works like a password. Never put it into the files of this site, a chat or a video.
4. Double-click `server/start-with-ai.bat`. The first start takes a few minutes. Then the site opens at `http://127.0.0.1:8765/`, and AI Chat says that an AI is connected.

On a Mac or Linux, use this for step 4:

```
cd server
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/python academy_server.py
```

Good to know:

- **Only this computer can use it.** Offering the AI to students online needs accounts, limits and a protected server. That isn't built.
- **Cost:** the server stops after 60 questions an hour (`QUESTIONS_PER_HOUR` in `server/academy_server.py`). Setting `MODEL` to `claude-sonnet-5-6` costs about half as much.
- **Privacy:** Anthropic keeps the questions and answers of this model for 30 days. Students shouldn't type private things into the chat.
- **Students under 18:** read [Anthropic's rules](https://support.claude.com/en/articles/9307344-responsible-use-of-anthropic-s-models-guidelines-for-organizations-serving-minors) first. They ask for safety measures such as age checks, content filters and monitoring, and for following children's privacy laws. The chat already tells students that they are talking to an AI, which is also required. The rest isn't built.
- **Safety checks:** if one stops a harmless question by mistake, another Claude model answers it (`fallbacks` in `server/academy_server.py`).
- **Claude Code:** if you use it on this computer, keep it signed in with `/login`. Otherwise it may use the same sign-in or key and bill the same account.
- **Your progress seems to be gone?** Browsers save separately for each address, so the double-clicked site and `127.0.0.1` don't share it. Move it with the backup buttons in Settings.
- **The server stopped working?** Delete the folder `server/.venv` and start again.

## Put it online

GitHub Pages is free and works with the site as it is.

1. Create an account at [github.com](https://github.com) and sign in.
2. Press **+** at the top, then **New repository**. Call it `academy`, choose **Public** and press **Create repository**.
3. Press **uploading an existing file**. Open this folder on your computer, select everything except `server` and `tools`, and drag it into the page. Wait until all files are listed, then press **Commit changes**.
4. Open **Settings**, then **Pages**. Under **Branch**, choose `main` and `/ (root)`, and press **Save**.
5. After a few minutes, the address appears at the top of that page. It looks like `https://YOUR-NAME.github.io/academy/`.

Good to know:

- **Everything you upload is public**, also the founder's photo and full name. If you're under 18, ask a parent or guardian first.
- **Read the lessons first**, at least the course you want to start with.
- **To change something later**, upload the changed file again in the same folder of the repository.
- The chat uses the practice helper there. Keep the empty file `.nojekyll`. It tells GitHub Pages to show every file as it is.

### If the mountain doesn't move

Some phones and computers ask websites for less movement. On Windows, the setting is Settings > Accessibility > Visual effects > Animation effects. The site follows it, because moving backgrounds make some people dizzy. The dashboard then shows a button, **Let it move**. The choice can be changed in the site's Settings.

## Ads

The site has places for ads, but they are switched off. Open the site with `?spaces` at the end of the address to see where they are. Everything is set in `js/content/partners.js`.

**Your own sponsors** work right away: add a sponsor, change `on` to `true`, and upload the file. They use no cookies and no tracking.

Pages with videos by other people never show your ads. That means the first step of every lesson and the CS50 pages. YouTube can still show its own ads inside its player. You can't switch them off, and you earn nothing from them. CS50, Khan Academy and TED-Ed share their videos only for things that don't earn money, so ask the makers before this site earns anything, or take the videos out.

**Google AdSense** needs more:

1. You have to be 18 or older. If you aren't, a parent or guardian can sign up with their own Google account, and the money goes to them.
2. Google checks the site and may say no, especially while it has few visitors. A domain of your own is the safer choice, because GitHub Pages isn't meant for running a business.
3. In AdSense, set the site's age treatment for children or teens if they are your visitors. That can be a legal duty, so let an adult decide it with you.
4. In AdSense, open "Privacy & messaging" and switch on the consent messages. Visitors in some countries must be asked first.
5. AdSense gives you a line for a file called `ads.txt`. It has to be at the start of your address (`your-domain.com/ads.txt`), not inside `/academy/`.
6. Put both numbers in `js/content/partners.js`, change `on` to `true`, and upload the file. The privacy page then changes its words by itself.

Never click your own ads and never ask others to. Google closes accounts for that.

## Made by others

CodeMirror 5.65 (code editor), Lucide (icons) and Archivo and Great Vibes (fonts) are in this folder with their licenses in `vendor/`. Python for browsers is called Pyodide and comes from cdn.jsdelivr.net.

The YouTube videos in the lessons belong to the people who made them. Their names stand next to each video and in `js/content/youtube-videos.js`. Mountain Builders isn't connected with them.

The CS50 videos belong to CS50 at Harvard University and its teachers. They are under the license [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) and play from YouTube. Mountain Builders isn't connected with Harvard or CS50.
