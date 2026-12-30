// code-runner.js = runs the code students write.
//
// Student code never runs inside our own page. It runs in a closed-off helper:
//   Python and JavaScript run in a "worker", a separate engine with no access to the page
//   Web pages run in a locked frame that can't see this site or its saved data
// That means an endless loop can't freeze the site, and Stop always works.
//
// Use it like this:
//   const job = MB.runner.start({ kind: "python", files: { "main.py": "print(1)" }, entry: "main.py",
//                                 on: { output, status, failure, tests, done } });
//   job.stop();
window.MB = window.MB || {};

(() => {
  const { el } = MB;

  // The main file of each kind of project
  MB.mainFile = { python: "main.py", javascript: "main.js", web: "index.html", arduino: "sketch.ino" };
  MB.testFile = { python: "tests.py", javascript: "tests.js", web: "tests.js", arduino: "tests.js" };
  // In a project, this file says what is connected to the pretend board (buttons, sensors)
  MB.worldFile = { arduino: "world.js", python: "world.py" };
  MB.kindNames = { python: "Python", javascript: "JavaScript", web: "Web page", arduino: "Arduino (C++)", general: "No code" };

  // Turns any value into readable text for the output, for example [1, 2, { name: "Ada" }]
  function describe(value, depth = 0, parents = []) {
    if (typeof value === "string") return JSON.stringify(value);
    if (typeof value === "function") return `[function ${value.name || "without a name"}]`;
    if (value === null || typeof value !== "object") return String(value);
    if (value instanceof Error) return `${value.name}: ${value.message}`;
    if (value instanceof Date) return value.toString();
    if (typeof Element !== "undefined" && value instanceof Element) return `<${value.tagName.toLowerCase()}${value.id ? ` id="${value.id}"` : ""}>`;
    if (parents.includes(value)) return "[itself]";
    if (depth > 3) return "...";
    const inside = (item) => describe(item, depth + 1, [...parents, value]);
    if (Array.isArray(value)) return `[${value.slice(0, 100).map(inside).join(", ")}${value.length > 100 ? ", ..." : ""}]`;
    if (value instanceof Map) return `Map {${[...value].map(([k, v]) => `${inside(k)} => ${inside(v)}`).join(", ")}}`;
    if (value instanceof Set) return `Set {${[...value].map(inside).join(", ")}}`;
    const entries = Object.entries(value).slice(0, 100);
    return entries.length ? `{ ${entries.map(([k, v]) => `${k}: ${inside(v)}`).join(", ")} }` : "{}";
  }

  // Puts a whole file into an address:  data:text/javascript;file=main.js;line=0;charset=utf-8,...
  // Browsers treat code from such an address as a stranger, so it can't do anything in the name of
  // this site. And errors mention the address, so we can say which file went wrong in every browser.
  // line = how many lines come before this code in its file
  const asAddress = (type, text, name, line = 0) =>
    `data:${type}${name ? `;file=${encodeURIComponent(name)};line=${line}` : ""};charset=utf-8,${encodeURIComponent(text)}`
      .replace(/['()]/g, (sign) => `%${sign.charCodeAt(0).toString(16)}`);

  // The way back: finds such an address in an error and gives back { file, line }
  function placeIn(text) {
    const [, name, before, line] = String(text).match(/data:text\/javascript;file=([^;]+);line=(\d+);[^\s:]*:(\d+)/) || [];
    return name ? { file: decodeURIComponent(name), line: Number(before) + Number(line) } : {};
  }

  // ---------------------------------------------------------------- JAVASCRIPT
  // This whole function is turned into text and sent to the worker. It runs over there,
  // so it can't use anything from this file except describe, which is sent along.
  function javascriptWorker(settings) {
    const send = (type, data) => self.postMessage({ type, data });

    // console.log and friends go to the output panel
    let printed = "";
    let quiet = false; // true while tests run, so their printing stays hidden
    const print = (stream) => (...values) => {
      if (quiet) return;
      if (printed.length > settings.printLimit) throw new Error("TooMuchOutput");
      const text = `${values.map((value) => (typeof value === "string" ? value : describe(value))).join(" ")}\n`;
      printed += text;
      send("output", { stream, text });
    };
    Object.assign(console, { log: print("out"), info: print("out"), debug: print("out"), table: print("out"), dir: print("out"), warn: print("err"), error: print("err") });
    // For the pretend Arduino (js/services/arduino.js): text without a new line at the end, and the recording of its pins
    self.screen = {
      write(text, stream = "out") {
        if (quiet) return;
        if (printed.length > settings.printLimit) throw new Error("TooMuchOutput");
        if (stream === "out") printed += text;
        send("output", { stream, text });
      },
      board: (picture) => send("output", { stream: "board", text: JSON.stringify(picture) })
    };

    // Count timers and downloads that are still going, to know when the program has ended
    const going = new Set();
    let started = false;
    let finished = false;
    let tests = "";
    const settle = () => realTimeout(() => {
      if (started && !finished && going.size === 0) {
        finished = true;
        runTests();
      }
    }, 20);
    const realTimeout = self.setTimeout.bind(self);
    const realInterval = self.setInterval.bind(self);
    const realClear = self.clearTimeout.bind(self);
    const realFetch = self.fetch.bind(self);
    self.setTimeout = (work, wait, ...extra) => {
      const id = realTimeout(() => {
        going.delete(id);
        try { work(...extra); } finally { settle(); }
      }, wait);
      going.add(id);
      return id;
    };
    self.setInterval = (work, wait, ...extra) => {
      const id = realInterval(work, wait, ...extra);
      going.add(id);
      return id;
    };
    self.clearTimeout = self.clearInterval = (id) => { realClear(id); going.delete(id); settle(); };
    self.fetch = (...request) => {
      const mark = {};
      going.add(mark);
      return realFetch(...request).finally(() => { going.delete(mark); settle(); });
    };
    self.addEventListener("unhandledrejection", (event) => {
      event.preventDefault();
      const problem = event.reason;
      send("failure", { message: problem instanceof Error ? `${problem.name}: ${problem.message}` : String(problem), stack: String(problem?.stack || "") });
    });

    // The tools tests can use. program.output holds everything the program printed.
    const runTests = async () => {
      if (tests) {
        const list = [];
        const source = settings.source;
        self.program = { output: printed, source, get: (name) => (0, eval)(`typeof ${name} === "undefined" ? undefined : ${name}`) };
        self.test = (name, work) => list.push({ name, work });
        self.check = (isTrue, message) => { if (!isTrue) throw new Error(message || "This is not true yet."); };
        self.equal = (actual, expected, message) => {
          if (describe(actual) !== describe(expected)) throw new Error(message || `Expected ${describe(expected)}, but got ${describe(actual)}.`);
        };
        try {
          importScripts(tests);
        } catch (problem) {
          return send("failure", { message: `${problem.name}: ${problem.message}`, file: settings.testFile, stack: problem.stack });
        }
        quiet = true;
        const results = [];
        for (const { name, work } of list) {
          try {
            await work();
            results.push({ name, passed: true });
          } catch (problem) {
            results.push({ name, passed: false, message: problem?.message || String(problem) });
          }
        }
        send("tests", results);
      }
      send("done");
    };

    self.onmessage = ({ data }) => {
      tests = data.tests;
      settings.source = data.source;
      settings.testFile = data.testFile;
      for (const address of data.files) importScripts(address); // an error here goes to worker.onerror
      started = true;
      settle();
    };
  }

  // Makes browser error text shorter and friendlier
  const cleanMessage = (message) => String(message)
    .replace(/^Uncaught (\(in promise\) )?/, "")
    .replace(/Failed to execute 'importScripts' on 'WorkerGlobalScope': /, "");

  const startJavaScript = ({ files, entry, tests, on, source = files[entry] }) => {
    // Other .js files run before the main one, so main.js can use their functions
    const others = Object.keys(files).filter((name) => /\.js$/.test(name) && name !== entry && !/(^|\/)tests?\.js$/.test(name)).sort();
    const script = (name, code) => asAddress("text/javascript", code, name);

    const code = `${describe}\n(${javascriptWorker})(${JSON.stringify({ printLimit: MB.config.printLimit })});`;
    const worker = new Worker(asAddress("text/javascript", code));
    let over = false;
    const end = (finish) => {
      if (over) return;
      over = true;
      clearTimeout(alarm);
      worker.terminate();
      finish?.();
    };
    const fail = (problem) => end(() => { on.failure(problem); on.done(); });
    const alarm = setTimeout(() => fail({ message: `TimeLimit: stopped after ${MB.config.javascriptSeconds} seconds` }), MB.config.javascriptSeconds * 1000);

    worker.onmessage = ({ data: { type, data } }) => {
      if (over) return;
      if (type === "output") on.output(data);
      else if (type === "tests") on.tests(data);
      else if (type === "failure") fail({ message: cleanMessage(data.message), file: data.file, ...placeIn(data.stack) });
      else if (type === "done") end(on.done);
    };
    worker.onerror = (event) => {
      event.preventDefault();
      const message = cleanMessage(event.message);
      if (/TooMuchOutput/.test(message)) fail({ message: "TooMuchOutput: stopped because the program printed too much" });
      else fail({ message, ...placeIn(`${event.filename}:${event.lineno}`) });
    };
    on.status("running");
    worker.postMessage({
      files: [...others, entry].map((name) => script(name, files[name])), source,
      tests: tests && script(MB.testFile.javascript, tests), testFile: MB.testFile.javascript
    });
    return { stop: () => end() };
  };

  // ------------------------------------------------------------------- ARDUINO
  // The sketch becomes JavaScript first (js/services/arduino.js), then it runs like any other JavaScript.
  // world = what is connected to the pretend board, as text:  world.press(2, [1, 1.5]);
  const startArduino = (job) => {
    const main = MB.mainFile.arduino;
    const fail = (message, line) => { job.on.failure({ message, file: main, line }); };
    let sketch;
    try {
      sketch = MB.arduino.translate(job.files[main]);
    } catch (problem) {
      fail(`CompileError: ${problem.message}`, problem.line);
      job.on.done();
      return { stop() {} };
    }
    return startJavaScript({
      ...job, source: job.files[main], entry: "start.js",
      files: { "a-board.js": `(${MB.arduino.board})();`, "b-world.js": `self.world = (world) => { ${job.world || ""}\n};`, "c-sketch.js": sketch.js, "start.js": `self.startBoard(${JSON.stringify(sketch.warnings)});` },
      // Errors carry the line of the sketch at the end: "DivideByZero: ... [line 12]"
      on: { ...job.on, failure(problem) { const [, line] = problem.message.match(/\[line (\d+)\]/) || []; if (problem.file === MB.testFile.arduino) job.on.failure(problem); else fail(problem.message.replace(/^Error: /, "").replace(/ \[line \d+\]/, ""), Number(line) || undefined); } }
    });
  };

  // -------------------------------------------------------------------- PYTHON
  // A small Python program that sits between the student's code and the page.
  // String.raw keeps every \n exactly as written, so Python receives it unchanged.
  const pythonHelper = String.raw`
import ast, builtins, contextlib, importlib, io, json, os, re, shutil, sys, time, traceback
from academy_page import send

HOME = "/project"


class TooMuchOutput(BaseException):
    pass


class NoAnswerLeft(BaseException):
    pass


class Screen(io.TextIOBase):
    """Stands in for the screen: passes printed text to the page and keeps a copy."""

    def __init__(self, stream, limit, show=True):
        self.stream, self.limit, self.show = stream, limit, show
        self.parts, self.waiting, self.size, self.last = [], [], 0, time.monotonic()

    def writable(self):
        return True

    def write(self, text):
        self.size += len(text)
        if self.size > self.limit:
            raise TooMuchOutput()
        self.parts.append(text)
        if self.show:
            self.waiting.append(text)
            # Send whole lines at once, which is much faster than letter by letter
            if "\n" in text or time.monotonic() - self.last > 0.05:
                self.flush()
        return len(text)

    def flush(self):
        if self.show and self.waiting:
            send(self.stream, "".join(self.waiting))
            self.waiting = []
        self.last = time.monotonic()

    def text(self):
        return "".join(self.parts)


def explain(problem, entry):
    """Turns an error into what the page needs: a message, a file, a line and the full report."""
    if isinstance(problem, TooMuchOutput):
        return {"message": "TooMuchOutput: stopped because the program printed too much"}
    if isinstance(problem, NoAnswerLeft):
        return {"message": "InputNeeded: the program asked for more answers than you typed"}
    report = traceback.TracebackException.from_exception(problem)
    # Keep only the lines about the student's own files
    mine = [f for f in report.stack if f.filename == entry or f.filename.startswith(HOME)]
    report.stack = traceback.StackSummary.from_list(mine)
    file, line = (mine[-1].filename, mine[-1].lineno) if mine else (None, None)
    if isinstance(problem, SyntaxError):
        file, line = problem.filename, problem.lineno
    return {
        "message": list(report.format_exception_only())[-1].strip(),
        "file": file.replace(HOME + "/", "") if file else None,
        "line": line,
        "trace": "".join(report.format()).replace(HOME + "/", "").strip(),
    }


WORLD = None  # what is connected to the pretend Pico, or None if this program doesn't use a board


def execute(source, entry, answers, screen, change=None):
    """Runs one program. Gives back its variables and, if it crashed, the error."""
    scope = {"__name__": "__main__", "__file__": entry, "__builtins__": builtins}
    on_board = contextlib.nullcontext() if WORLD is None else OnBoard(WORLD, change)
    answers = list(answers)

    def ask(prompt=""):
        screen.write(str(prompt))
        if not answers:
            raise NoAnswerLeft()
        answer = str(answers.pop(0))
        screen.write(answer + "\n")  # show the answer, as if it was typed on the screen
        return answer

    real_input, builtins.input = builtins.input, ask
    problem = None
    try:
        with contextlib.redirect_stdout(screen), contextlib.redirect_stderr(screen), on_board:
            exec(compile(source, entry, "exec"), scope)
    except (SystemExit, EndOfTime):
        pass
    except BaseException as error:
        problem = explain(error, entry)
    finally:
        builtins.input = real_input
        screen.flush()
    if WORLD is not None:
        scope["board"] = on_board.board
        on_board.board.output = screen.text()
    return scope, problem


class Program:
    """What tests can look at: program.output, program.source, program.get(), run() and run_with()."""

    def __init__(self, source, entry, scope, output, limit):
        self.source, self.output = source, output
        self._entry, self._scope, self._limit = entry, scope, limit

    def get(self, name):
        assert name in self._scope, f"I can't find anything called {name}. Check the spelling."
        return self._scope[name]

    def run(self, *answers):
        """Runs the program again with these typed answers and gives back what it printed."""
        screen = Screen("out", self._limit, show=False)
        _, problem = execute(self.source, self._entry, answers, screen)
        assert not problem, f"With the answers {', '.join(map(str, answers)) or 'left empty'}, your program stopped: {problem['message']}"
        return screen.text()

    def run_with(self, **values):
        """Runs the program again with other starting values: run_with(people=7) changes the line  people = ..."""
        source = self.source
        for name, value in values.items():
            source, found = re.subn(rf"(?m)^{name}[ \t]*=(?!=).*$", lambda _: f"{name} = {value!r}", source, count=1)
            assert found, f"I can't find a line that starts with {name} = "
        screen = Screen("out", self._limit, show=False)
        _, problem = execute(source, self._entry, [], screen)
        changed = " and ".join(f"{name} = {value!r}" for name, value in values.items())
        assert not problem, f"With {changed}, your program stopped: {problem['message']}"
        return screen.text()

    def printed(self, work, *values):
        """Calls one function and gives back what it printed."""
        screen = Screen("out", self._limit, show=False)
        with contextlib.redirect_stdout(screen):
            work(*values)
        return screen.text()


def run_tests(tests, scope, program, limit):
    results = []
    exec(compile(tests, "tests.py", "exec"), scope)
    # Every function whose name starts with "test" is one test, in the order they were written
    names = [n.name for n in ast.parse(tests).body if isinstance(n, ast.FunctionDef) and n.name.startswith("test")]
    for name in names:
        work = scope[name]
        label = (work.__doc__ or name.removeprefix("test").strip("_").replace("_", " ")).strip()
        try:
            with contextlib.redirect_stdout(Screen("out", limit, show=False)):
                work()
            results.append({"name": label, "passed": True})
        except AssertionError as error:
            results.append({"name": label, "passed": False, "message": str(error) or "This is not true yet."})
        except BaseException as error:
            results.append({"name": label, "passed": False, "message": f"{type(error).__name__}: {error}"})
    return results


def academy_run(files, entry, answers, tests, limit, world):
    global WORLD, PICO_AGAIN
    files = json.loads(files)
    uses_board = any(re.search(r"(?m)^\s*(from|import)\s+(machine|utime|dht)\b", text) for name, text in files.items() if name.endswith(".py"))
    WORLD = world if uses_board else None
    # Start every run with a clean folder and forget files imported last time
    os.chdir("/")
    shutil.rmtree(HOME, ignore_errors=True)
    os.makedirs(HOME)
    for name, text in files.items():
        path = os.path.join(HOME, name)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "w", encoding="utf-8") as file:
            file.write(text)
    for name, module in list(sys.modules.items()):
        if str(getattr(module, "__file__", "") or "").startswith(HOME):
            del sys.modules[name]
    importlib.invalidate_caches()
    os.chdir(HOME)
    if HOME not in sys.path:
        sys.path.insert(0, HOME)

    def again(change):
        """Lets tests run the program on the board once more, with other things connected to it."""
        for name, module in list(sys.modules.items()):  # the project's own files start fresh too
            if str(getattr(module, "__file__", "") or "").startswith(HOME):
                del sys.modules[name]
        quiet = Screen("out", limit, show=False)
        with contextlib.redirect_stdout(quiet):
            found, problem = execute(files[entry], entry, [], quiet, change)
        assert not problem, f"In another situation your program stopped: {problem['message']}"
        found["board"].get = found.get
        return found["board"]

    PICO_AGAIN = again
    screen = Screen("out", limit)
    scope, problem = execute(files[entry], entry, json.loads(answers), screen)
    if uses_board:
        send("board", json.dumps(scope["board"].picture()))
    results = []
    if tests and not problem:
        program = Program(files[entry], entry, scope, screen.text(), limit)
        scope["program"] = program
        try:
            results = run_tests(tests, scope, program, limit)
        except BaseException as error:
            problem = explain(error, "tests.py")
    return json.dumps({"problem": problem, "tests": results})
`;

  // The pretend Raspberry Pi Pico (js/services/pico.js) comes before the part that runs the programs
  const wholeHelper = pythonHelper.replace("\nWORLD = None", () => `${MB.pico}\nWORLD = None`);

  // This function also runs inside the worker, not here
  function pythonWorker(settings) {
    const send = (type, data) => self.postMessage({ type, data });

    // The page downloads Python's big files for us. Browsers keep what a page downloads, so the
    // next visit starts without downloading them again. Student code gets the normal fetch back.
    const waiting = new Map(); // address -> what to do when the file arrives
    const realFetch = self.fetch;
    const withPage = async (work) => {
      self.fetch = (address, options) => new Promise((resolve, reject) => {
        waiting.set(String(address), { resolve, reject });
        send("download", { address: String(address), integrity: options?.integrity || "" });
      });
      try { return await work(); } finally { self.fetch = realFetch; }
    };

    let python;
    const ready = withPage(async () => {
      const { loadPyodide } = await import(`${settings.address}pyodide.mjs`);
      python = await loadPyodide({ indexURL: settings.address });
      python.registerJsModule("academy_page", { send: (stream, text) => send("output", { stream, text }) });
      python.runPython(settings.helper);
      send("ready");
    });
    ready.catch((problem) => send("missing", String(problem)));

    self.onmessage = async ({ data }) => {
      if (data.address) { // a file we asked the page for
        const { resolve, reject } = waiting.get(data.address);
        if (data.body) resolve(new Response(data.body, { headers: { "Content-Type": data.type } }));
        else reject(new Error(data.problem));
        return;
      }
      try {
        await ready;
        // Fetches extra tools such as sqlite3 or numpy, only if the code imports them
        await withPage(() => python.loadPackagesFromImports(data.allCode, { messageCallback() {}, errorCallback() {} }));
        const report = python.globals.get("academy_run")(data.files, data.entry, data.answers, data.tests, settings.printLimit, data.world);
        send("report", JSON.parse(report));
      } catch (problem) {
        send("crash", String(problem?.message || problem));
      }
    };
  }

  // Starting Python takes a few seconds, so one worker is kept and used again
  let python = null; // { worker, ready }

  const wakePython = () => {
    if (python) return python;
    const settings = { address: MB.config.pythonAddress, helper: wholeHelper, printLimit: MB.config.printLimit };
    const code = `(${pythonWorker})(${JSON.stringify(settings)});`;
    // "module" is the newer kind of worker, the only kind Pyodide accepts
    const worker = new Worker(asAddress("text/javascript", code), { type: "module" });

    // Downloads a file the worker asks for, but only if it belongs to Python
    worker.addEventListener("message", async ({ data: { type, data } }) => {
      if (type !== "download") return;
      const { address, integrity } = data;
      try {
        if (!new URL(address).href.startsWith(MB.config.pythonAddress)) throw new Error("This file doesn't belong to Python.");
        // "no-store" = the browser keeps no copy, for people who didn't allow saving. Then Python has to be downloaded again next time.
        const answer = await fetch(address, { integrity, cache: MB.consent.allowed ? "default" : "no-store" });
        if (!answer.ok) throw new Error(`Error ${answer.status} for ${address}`);
        const body = await answer.arrayBuffer();
        worker.postMessage({ address, body, type: answer.headers.get("Content-Type") }, [body]);
      } catch (problem) {
        worker.postMessage({ address, problem: String(problem) });
      }
    });
    python = { worker, ready: false };
    return python;
  };
  const killPython = () => {
    python?.worker.terminate();
    python = null;
  };

  let stopOther = null; // ends the Python program that is running now, if there is one

  const startPython = ({ files, entry, tests, answers, world, on }) => {
    stopOther?.(); // there is one Python, so only one program can run at a time
    const engine = wakePython();
    let over = false;
    let alarm;
    const end = (finish) => {
      if (over) return;
      over = true;
      stopOther = null;
      clearTimeout(alarm);
      finish?.();
    };
    // Stops everything. The next run starts a new Python.
    const abort = (problem) => end(() => {
      killPython();
      if (problem) { on.failure(problem); on.done(); }
    });
    const begin = () => {
      on.status("running");
      alarm = setTimeout(() => abort({ message: `TimeLimit: stopped after ${MB.config.pythonSeconds} seconds` }), MB.config.pythonSeconds * 1000);
      engine.worker.postMessage({
        files: JSON.stringify(files), entry, tests: tests || "", world: world || "",
        answers: JSON.stringify(answers ? answers.split("\n") : []),
        allCode: Object.entries(files).filter(([name]) => /\.py$/.test(name)).map(([, code]) => code).join("\n")
      });
    };

    engine.worker.onmessage = ({ data: { type, data } }) => {
      if (type === "ready") engine.ready = true;
      if (over) return;
      if (type === "ready") begin();
      else if (type === "output") on.output(data);
      else if (type === "missing") abort({ message: "PythonMissing: Python could not be downloaded", trace: data });
      else if (type === "crash") abort({ message: cleanMessage(data) });
      else if (type === "report") end(() => {
        if (data.problem) on.failure(data.problem);
        else if (tests) on.tests(data.tests);
        on.done();
      });
    };
    engine.worker.onerror = () => abort({ message: "PythonMissing: Python could not be started" });

    const stop = () => {
      // Still loading? Let it finish loading for next time. Already running? End it now.
      if (engine.ready) abort();
      else end();
    };
    stopOther = () => { stop(); on.done(); };
    if (engine.ready) begin();
    else on.status("loading");
    return { stop };
  };

  // ----------------------------------------------------------------- WEB PAGES
  // Runs inside the preview, before the student's own page.
  function previewHelper(settings) {
    const send = (type, data) => parent.postMessage({ token: settings.token, type, data }, "*");

    let printed = 0;
    const print = (stream) => (...values) => {
      if (printed > settings.printLimit) return;
      const text = `${values.map((value) => (typeof value === "string" ? value : describe(value))).join(" ")}\n`;
      printed += text.length;
      send("output", { stream, text });
    };
    Object.assign(console, { log: print("out"), info: print("out"), debug: print("out"), table: print("out"), dir: print("out"), warn: print("err"), error: print("err") });
    const note = print("note");

    window.addEventListener("error", (event) => {
      if (event.target !== window) { // a picture or file that didn't load
        const address = event.target.getAttribute?.("src") || event.target.getAttribute?.("href") || "";
        if (!address.startsWith("data:")) console.error(`Could not load ${address}. Check the file name.`);
        return;
      }
      send("failure", { message: event.message, file: settings.entry, line: event.lineno || undefined, ...placeIn(`${event.filename}:${event.lineno}`) });
    }, true);
    window.addEventListener("unhandledrejection", (event) => send("failure", { message: String(event.reason) }));

    // The guard at the top of index.html blocks some things in the preview too. Say so, instead of doing nothing.
    document.addEventListener("securitypolicyviolation", ({ effectiveDirective, blockedURI }) => {
      if (effectiveDirective === "script-src-attr") note("Code inside a tag, such as onclick=\"...\", is switched off here. Use addEventListener in your JavaScript file.");
      else if (/^http/.test(blockedURI)) note(`The preview can't load ${blockedURI}. Put the file in your project instead.`);
    });

    // The locked frame has no localStorage. This stand-in works until the preview is closed.
    const pretendStorage = () => {
      const kept = new Map();
      return {
        getItem: (key) => (kept.has(String(key)) ? kept.get(String(key)) : null),
        setItem: (key, value) => { kept.set(String(key), String(value)); },
        removeItem: (key) => { kept.delete(String(key)); },
        clear: () => kept.clear(),
        key: (index) => [...kept.keys()][index] ?? null,
        get length() { return kept.size; }
      };
    };
    for (const name of ["localStorage", "sessionStorage"]) Object.defineProperty(window, name, { value: pretendStorage(), configurable: true });

    // Links: open the project's own pages, scroll to #places, and leave other sites alone
    window.addEventListener("click", (event) => {
      const link = event.target.closest?.("a[href]");
      if (!link || event.defaultPrevented) return;
      const address = link.getAttribute("href");
      event.preventDefault();
      if (address.startsWith("#")) document.getElementById(address.slice(1))?.scrollIntoView({ behavior: "smooth" });
      else if (/^([a-z]+:|\/\/)/i.test(address)) note(`This link goes to ${address}. Links to other sites are switched off in the preview.`);
      else send("open", address);
    });
    window.addEventListener("submit", (event) => {
      if (event.defaultPrevented) return;
      event.preventDefault();
      note("The form was sent. On a real site it would go to a server.");
    });

    // The tools tests can use on a page
    const runTests = async () => {
      const list = [];
      const find = (selector) => {
        const found = document.querySelector(selector);
        if (!found) throw new Error(`I can't find ${selector} on the page.`);
        return found;
      };
      const numbers = (color) => color.match(/[\d.]+/g).map(Number);
      const light = ([r, g, b]) => [r, g, b].map((n) => n / 255).map((n) => (n <= 0.03928 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4))
        .reduce((sum, n, i) => sum + n * [0.2126, 0.7152, 0.0722][i], 0);
      Object.assign(window, {
        test: (name, work) => list.push({ name, work }),
        check: (isTrue, message) => { if (!isTrue) throw new Error(message || "This is not true yet."); },
        equal: (actual, expected, message) => {
          if (describe(actual) !== describe(expected)) throw new Error(message || `Expected ${describe(expected)}, but got ${describe(actual)}.`);
        },
        find,
        findAll: (selector) => [...document.querySelectorAll(selector)],
        style: (selector, name) => getComputedStyle(find(selector)).getPropertyValue(name),
        size: (selector) => parseFloat(getComputedStyle(find(selector)).fontSize),
        wait: (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
        // How strongly text stands out from what is behind it, from 1 (invisible) to 21 (black on white)
        contrast: (selector) => {
          let node = find(selector);
          const front = numbers(getComputedStyle(node).color);
          let back = [255, 255, 255];
          for (; node; node = node.parentElement) {
            const color = numbers(getComputedStyle(node).backgroundColor);
            if (color.length < 4 || color[3] > 0) { back = color; break; }
          }
          const [high, low] = [light(front), light(back)].sort((a, b) => b - a);
          return (high + 0.05) / (low + 0.05);
        },
        program: { files: settings.allFiles }
      });
      await new Promise((resolve) => {
        const script = document.createElement("script");
        script.crossOrigin = "anonymous";
        script.src = settings.tests;
        script.onload = script.onerror = () => { script.remove(); resolve(); };
        document.head.append(script);
      });
      const results = [];
      for (const { name, work } of list) {
        try {
          await work();
          results.push({ name, passed: true });
        } catch (problem) {
          results.push({ name, passed: false, message: problem?.message || String(problem) });
        }
      }
      send("tests", results);
    };
    // Examples without code around them ask for exactly the height they need
    if (settings.fit) window.addEventListener("load", () => new ResizeObserver(() => {
      const { body } = document;
      send("size", Math.ceil(body.getBoundingClientRect().bottom + scrollY + parseFloat(getComputedStyle(body).marginBottom)));
    }).observe(document.body));

    window.addEventListener("load", () => setTimeout(async () => {
      if (settings.tests) await runTests();
      send("done");
    }, 80));
  }

  // Joins the project's files into one page: styles and scripts are placed inside the HTML
  const buildPage = (files, entry, settings) => {
    const folder = entry.includes("/") ? entry.slice(0, entry.lastIndexOf("/") + 1) : "";
    const isOutside = (address) => /^([a-z]+:|\/\/|#)/i.test(address);
    // "./css/../style.css" -> "style.css", or null if there is no such file
    const localFile = (address) => {
      const clean = [];
      for (const part of (address.startsWith("/") ? address : folder + address).split(/[?#]/)[0].split("/")) {
        if (part === "..") clean.pop();
        else if (part && part !== ".") clean.push(part);
      }
      const name = clean.join("/");
      return name in files ? name : null;
    };
    const read = (tag, setting) => (tag.match(new RegExp(`\\s${setting}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i")) || []).slice(1).find((value) => value !== undefined);
    const lost = [];

    let html = files[entry]
      .replace(/<link\b[^>]*>/gi, (tag) => {
        const address = read(tag, "href");
        if (!address || isOutside(address)) return tag;
        const name = localFile(address);
        if (!name) { lost.push(address); return tag; }
        return tag.replace(address, () => asAddress("text/css", files[name]));
      })
      .replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (all, tag, code, position, whole) => {
        const address = read(` ${tag}`, "src");
        const type = read(` ${tag}`, "type") || "text/javascript";
        if (address ? isOutside(address) : type !== "text/javascript") return all;
        const name = address ? localFile(address) : entry;
        if (!name) { lost.push(address); return ""; }
        // Code that is written in the HTML itself starts further down in its file
        const before = address ? 0 : whole.slice(0, position + all.indexOf(">")).split("\n").length - 1;
        const wait = address && /\sdefer\b|\stype\s*=\s*["']?module/i.test(` ${tag}`) ? " defer" : "";
        // Without crossorigin, Firefox hides the details of errors. The empty lines keep later line numbers right.
        return `<script${wait} crossorigin src="${asAddress("text/javascript", address ? files[name] : code, name, before)}"></script>${"\n".repeat(all.split("\n").length - 1)}`;
      })
      .replace(/<img\b[^>]*>/gi, (tag) => {
        const address = read(tag, "src");
        const name = address && !isOutside(address) && localFile(address);
        return name && /\.svg$/i.test(name) ? tag.replace(address, () => asAddress("image/svg+xml", files[name])) : tag;
      });

    const everything = { ...settings, entry, allFiles: files, tests: settings.tests && asAddress("text/javascript", settings.tests, MB.testFile.web) };
    // Our helper goes first. It adds no lines, so the line numbers in errors stay right.
    const helper = `<script src="${asAddress("text/javascript", `${describe}\n${placeIn}\n(${previewHelper})(${JSON.stringify(everything)});`)}"></script>`;
    const spot = html.match(/<head\b[^>]*>/i) || html.match(/<html\b[^>]*>/i) || html.match(/<!doctype[^>]*>/i);
    const at = spot ? spot.index + spot[0].length : 0;
    html = html.slice(0, at) + helper + html.slice(at);
    return { html, lost };
  };

  const startWeb = ({ files, entry, tests, holder, fit, on }) => {
    const token = MB.newId(); // proves that a message really comes from this preview
    const frame = el("iframe", { class: "preview-frame", sandbox: "allow-scripts allow-modals allow-forms", title: "Preview of the page" });
    let over = false;
    let alarm;
    const show = (name) => {
      const { html, lost } = buildPage(files, name, { token, fit, tests: tests || "", printLimit: MB.config.printLimit });
      frame.srcdoc = html;
      lost.forEach((address) => on.output({ stream: "err", text: `I can't find a file called ${address}. Check the name in ${name}.\n` }));
    };
    const finish = () => {
      if (over) return;
      over = true;
      clearTimeout(alarm);
      on.done();
    };
    const hear = (event) => {
      if (event.source !== frame.contentWindow || event.data?.token !== token) return;
      const { type, data } = event.data;
      if (type === "output") on.output(data);
      else if (type === "size") frame.style.height = `${Math.min(1000, Math.max(120, data))}px`;
      else if (type === "failure") on.failure({ ...data, message: cleanMessage(data.message) });
      else if (type === "tests") on.tests(data);
      else if (type === "done") finish();
      else if (type === "open") {
        const name = data.split(/[?#]/)[0].replace(/^\.?\//, "");
        if (name in files) show(name);
        else on.output({ stream: "err", text: `I can't find a page called ${name}. Check the link.\n` });
      }
    };
    window.addEventListener("message", hear);
    MB.fill(holder, frame);
    on.status("running");
    alarm = setTimeout(() => {
      if (over) return;
      on.failure({ message: `TimeLimit: the page did not finish loading in ${MB.config.javascriptSeconds} seconds` });
      finish();
    }, MB.config.javascriptSeconds * 1000);
    show(entry);
    return {
      stop: () => {
        over = true;
        clearTimeout(alarm);
        window.removeEventListener("message", hear);
        frame.remove();
      }
    };
  };

  // ------------------------------------------------------------------ THE DOOR
  // Everything else on the site only uses this part.
  MB.runner = {
    start(job) {
      if (!(job.entry in job.files)) {
        job.on.failure({ message: `FileMissing: this project needs a file called ${job.entry}` });
        job.on.done();
        return { stop() {} };
      }
      return { python: startPython, javascript: startJavaScript, web: startWeb, arduino: startArduino }[job.kind](job);
    }
  };
})();
