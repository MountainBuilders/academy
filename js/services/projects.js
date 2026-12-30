// projects.js = everything that can happen to a project: create, change, finish, download.
// My Projects and the Coding Workspace show the same projects, so both use this file.
window.MB = window.MB || {};

(() => {
  const { code } = MB;

  // The files a new project starts with
  const starters = {
    python: {
      "main.py": code`
        # main.py is the file that runs when you press Run.

        name = "builder"
        print(f"Hello, {name}!")
      `
    },
    javascript: {
      "main.js": code`
        // main.js is the file that runs when you press Run.

        const name = "builder";
        console.log("Hello, " + name + "!");
      `
    },
    web: {
      "index.html": code`
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="utf-8">
          <title>My page</title>
          <link rel="stylesheet" href="style.css">
          <script src="script.js" defer></script>
        </head>
        <body>
          <h1>Hello, builder!</h1>
          <button id="greet">Click me</button>
        </body>
        </html>
      `,
      "style.css": code`
        body {
          font-family: sans-serif;
          margin: 40px;
        }
      `,
      "script.js": code`
        // Runs when the button is clicked
        document.querySelector("#greet").addEventListener("click", () => {
          document.querySelector("h1").textContent = "You clicked it!";
        });
      `
    },
    arduino: {
      "sketch.ino": code`
        // sketch.ino is the program for the board. Press Run to try it on the pretend Uno.

        const int LED = 13;

        void setup() {
          pinMode(LED, OUTPUT);
          Serial.begin(9600);
        }

        void loop() {
          digitalWrite(LED, HIGH);
          delay(500);
          digitalWrite(LED, LOW);
          delay(500);
          Serial.println("Blink");
        }
      `,
      "world.js": code`
        // What is connected to the pretend Uno. A real board doesn't need this file.
        //   world.seconds(8)                      how long the test run lasts
        //   world.press(2, [1, 1.5], [3, 3.2])    a button on pin 2, held from second 1 to 1.5 and from 3 to 3.2
        //   world.volts("A0", 2.5)                2.5 V on pin A0
        //   world.volts("A0", (t) => t / 2)       a voltage that rises by half a volt every second
        //   world.distance(9, 10, 40)             a distance sensor (trigger 9, echo 10) with a wall at 40 cm

        world.seconds(5);
        world.name(13, "LED");
      `
    },
    general: {}
  };

  // An example for people who want to test their own project
  MB.testExample = {
    python: code`
      # Every function whose name starts with test_ is one check.
      # "program" lets you look at main.py:
      #   program.output        everything it printed
      #   program.get("total")  a variable or function from main.py

      def test_it_says_hello():
          assert "Hello" in program.output, "main.py should print Hello"
    `,
    javascript: code`
      // Each test has a name and something that must be true.
      //   program.output                everything main.js printed
      //   check(something, "message")   fails if something isn't true
      //   equal(result, 5)              fails if they are different

      test("It says hello", () => {
        check(program.output.includes("Hello"), "main.js should print Hello");
      });
    `,
    web: code`
      // Each test looks at your finished page.
      //   find("h1")                    finds something, or fails if it isn't there
      //   check(something, "message")   fails if something isn't true
      //   equal(result, 5)              fails if they are different

      test("Clicking the button changes the title", () => {
        find("#greet").click();
        equal(find("h1").textContent, "You clicked it!");
      });
    `,
    arduino: code`
      // Each test looks at what the pretend Uno did.
      //   board.rises(13)               the seconds at which pin 13 went on
      //   board.value(13, 0.2)          what pin 13 was after 0.2 seconds
      //   board.lines                   every line it printed
      //   check(something, "message")   fails if something isn't true
      //   equal(result, 5)              fails if they are different

      test("The LED blinks", () => {
        check(board.rises(13).length > 2, "Pin 13 should go on again and again");
      });
    `
  };

  const find = (id) => MB.store.data.projects.find((project) => project.id === id);

  // Changes one project and saves. Gives back true if saving worked.
  const change = (id, edit) => MB.store.change((data) => {
    const project = data.projects.find((one) => one.id === id);
    if (!project) return;
    edit(project);
    project.updatedAt = Date.now();
  });

  // An electronics project also has a short engineering report, see js/components/engineering-report.js
  const emptyReport = () => ({ requirements: "", decisions: "", tests: Array.from({ length: 3 }, () => ({ what: "", expected: "", measured: "" })), faults: "", next: "" });

  const create = ({ name, description = "", category, kind, steps = [], files, lesson = null }) => {
    const project = {
      id: MB.newId(), name, description, category, kind,
      steps: steps.map((text) => ({ text, done: false })),
      learned: "", link: "",
      files: { ...(files || starters[kind]) }, folders: [], open: [], active: "",
      lesson, report: category === "electronics" ? emptyReport() : null, handedInAt: null,
      createdAt: Date.now(), updatedAt: Date.now(), completedAt: null
    };
    MB.store.change((data) => { data.projects.unshift(project); });
    MB.store.log("project", `Started the project "${name}"`, `#/projects/${project.id}`);
    return project;
  };

  // The files a project from a lesson starts with
  const filesFor = ({ kind, files }) => ({ ...(files || starters[kind]) });

  // The project that belongs to a lesson's Build step, if the student started it
  const forLesson = (courseId, lessonId) => MB.store.data.projects.find((project) => project.lesson?.courseId === courseId && project.lesson?.lessonId === lessonId);

  const complete = (id) => {
    change(id, (project) => { project.completedAt = Date.now(); });
    MB.habits.countThisWeek();
    MB.store.log("built", `Completed the project "${find(id).name}"`, `#/projects/${id}`);
    MB.toast("Project complete. Well built.");
  };

  // ---------- DOWNLOADING A PROJECT AS A .ZIP ----------
  // A zip file is: for every file a small label and its content, then a list of all files.
  // The checksum is a number that proves a file arrived undamaged.
  const checksum = (bytes) => {
    let sum = ~0;
    for (const byte of bytes) {
      sum ^= byte;
      for (let bit = 0; bit < 8; bit++) sum = (sum >>> 1) ^ (sum & 1 ? 0xedb88320 : 0);
    }
    return ~sum >>> 0;
  };
  const zip = (files) => {
    const parts = [];
    const listing = [];
    let position = 0;
    // Writes numbers with a fixed size: 2 or 4 bytes each, smallest part first
    const numbers = (...pairs) => {
      const view = new DataView(new ArrayBuffer(pairs.reduce((sum, [size]) => sum + size, 0)));
      let at = 0;
      for (const [size, value] of pairs) {
        if (size === 2) view.setUint16(at, value, true);
        else view.setUint32(at, value, true);
        at += size;
      }
      return new Uint8Array(view.buffer);
    };
    for (const [name, text] of Object.entries(files)) {
      const label = new TextEncoder().encode(name);
      const content = new TextEncoder().encode(text);
      // 0x0800 = names use normal text (UTF-8), 0 = not compressed, 0x5921 = a fixed date
      const facts = [[2, 20], [2, 0x0800], [2, 0], [2, 0], [2, 0x5921], [4, checksum(content)], [4, content.length], [4, content.length], [2, label.length], [2, 0]];
      parts.push(numbers([4, 0x04034b50], ...facts), label, content);
      listing.push(numbers([4, 0x02014b50], [2, 20], ...facts, [2, 0], [2, 0], [2, 0], [4, 0], [4, position]), label);
      position += 30 + label.length + content.length;
    }
    const listSize = listing.reduce((sum, part) => sum + part.length, 0);
    const count = Object.keys(files).length;
    return new Blob([...parts, ...listing, numbers([4, 0x06054b50], [2, 0], [2, 0], [2, count], [2, count], [4, listSize], [4, position], [2, 0])], { type: "application/zip" });
  };

  MB.projects = {
    find, change, create, forLesson, complete, emptyReport, filesFor,
    hasCode: (project) => project.kind !== "general",
    stepsDone: (project) => project.steps.filter((step) => step.done).length,
    reopen: (id) => change(id, (project) => { project.completedAt = null; }),
    remove: (id) => MB.store.change((data) => { data.projects = data.projects.filter((project) => project.id !== id); }),
    download(project) {
      const fileName = project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "project";
      MB.download(`${fileName}.zip`, zip(project.files));
    }
  };
})();
