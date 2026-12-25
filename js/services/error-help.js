// error-help.js = explains error messages in plain words.
// Each entry has:  fits = a pattern to look for,  means = what happened,  tips = what to try.
// The first entry that fits is used, so special cases come before general ones.
// To explain a new error, copy an entry and change its three parts.
window.MB = window.MB || {};

(() => {
  const entries = [
    // ---------- from our own runner ----------
    { fits: /^TimeLimit/, means: "The program was still busy when time ran out. The usual reason is a loop that never ends.",
      tips: ["Find your `while` loop and check that something inside it changes the condition.", "Print the value the loop depends on, to see if it moves."] },
    { fits: /^TooMuchOutput/, means: "The program printed so much text that it was stopped.",
      tips: ["Look for a `print` or `console.log` inside a loop that never ends.", "Try the loop with a small number first, such as 5."] },
    { fits: /^InputNeeded/, means: "Your program used `input()` more times than there were answers for it.",
      tips: ["Type the answers in the **Answers for input()** box, one per line, then run it again."] },
    { fits: /^PythonMissing/, means: "Python is loaded from the internet, and that didn't work.",
      tips: ["Check your internet connection, then press Run again.", "On a school or work network, the site cdn.jsdelivr.net may be blocked."] },
    { fits: /^FileMissing/, means: "Every project starts from one main file, and it isn't there.",
      tips: ["Create the file named in the message, or rename an existing file to that name."] },

    // ---------- Arduino (C++) ----------
    // These come from js/services/arduino.js and use the same words as the real Arduino compiler
    { fits: /^CompileError: expected ';'/, means: "In C++ every instruction ends with a semicolon, and one is missing.",
      tips: ["Add `;` at the end of the line above the marked one, or on the marked line itself.", "The compiler notices it late, so the marked line itself is often fine."] },
    { fits: /^CompileError: '.*' was not declared in this scope/, means: "The compiler found a name it doesn't know here.",
      tips: ["Check the spelling. Capital letters count: `digitalWrite` works, `digitalwrite` doesn't.", "A variable that `setup()` and `loop()` both use must be created above both of them."] },
    { fits: /^CompileError: expected '}' at end of input/, means: "A `{` was opened and never closed, so the sketch ended too early.",
      tips: ["Put the cursor behind each `{`. The editor shows you its partner.", "Count: `setup()`, `loop()` and every `if` and `for` need their own `}`."] },
    { fits: /^CompileError: .*(does not name a type|expected constructor)/, means: "This line stands outside of every function, or a type such as `int` is missing.",
      tips: ["Instructions belong inside the `{ }` of `setup()` or `loop()`.", "A new variable needs its type first: `int counter = 0;`", "One `}` too many further up ends the function too early."] },
    { fits: /^CompileError: undefined reference/, means: "Every sketch needs both `void setup()` and `void loop()`, even if one of them is empty.",
      tips: ["Add the missing one: `void loop() { }`", "Check its spelling. It's written with small letters."] },
    { fits: /^CompileError: .*(cannot convert|could not convert|invalid operands|no match for|texts? in quotes)/, means: "You're combining or storing two kinds of values that don't fit together, such as a text in a number variable.",
      tips: ["Compare the type of the variable with the value you give it.", "To join a text and a number, write `String(\"Light: \") + light`, or print them in two steps."] },
    { fits: /^CompileError: .*(lvalue required|read-only variable)/, means: "Only a normal variable can get a new value. The thing on the left of `=` can't change.",
      tips: ["To compare, use two signs: `==`.", "If the value must change, remove `const` in front of its type."] },
    { fits: /^CompileError: .*(too few|too many) arguments|^CompileError: .*(too few|too many) .*arguments/, means: "The function got a different number of values than it needs.",
      tips: ["Count the values between the brackets, for example `digitalWrite(pin, value)` needs two."] },
    { fits: /^CompileError: 'else' without/, means: "There is an `else` without an `if` right in front of it.",
      tips: ["Look for a `;` directly behind the brackets of the `if`. It ends the `if` too early.", "Check that the `}` of the `if` stands right before `else`."] },
    { fits: /^CompileError: redeclaration/, means: "Two variables have the same name in the same place.", tips: ["To change a variable later, leave out the type: `counter = 5;`", "Otherwise rename one of them."] },
    { fits: /^CompileError: .*No such file or directory/, means: "The sketch asks for a library that this pretend Uno doesn't have.",
      tips: ["Servo.h and Wire.h work here. Other libraries need the real Arduino program."] },
    { fits: /^CompileError: .*pretend Uno/, means: "This is real C++, but the small pretend Uno on this page can't do it.", tips: ["Do what the message suggests. The other way works on a real Arduino too."] },
    { fits: /^CompileError/, means: "The compiler couldn't translate this line for the chip. Something is missing or in the wrong place.",
      tips: ["Look for a missing `;`, `)` or `}` on this line and on the line above it.", "Fix the first error only, then try again. Later errors often disappear with it."] },
    { fits: /^OutsideTheList/, means: "The sketch used a place in an array that doesn't exist.",
      tips: ["Counting starts at 0, so an array with 5 places has the places 0 to 4.", "In the loop, write `i < 5` and not `i <= 5`."] },
    { fits: /^DivideByZero/, means: "You divided by zero, which has no answer.", tips: ["Check the number with an `if` before you divide by it."] },
    { fits: /^NoSuchPin/, means: "The sketch uses a pin that isn't on an Arduino Uno.", tips: ["Use the numbers 0 to 13, or `A0` to `A5` for the analog inputs."] },
    { fits: /^NoInterrupt/, means: "On an Arduino Uno only pins 2 and 3 can interrupt the program.", tips: ["Connect the button or sensor to pin 2 or 3 and write `digitalPinToInterrupt(2)`."] },

    // ---------- Raspberry Pi Pico (MicroPython) ----------
    { fits: /ADC capabilities/, means: "This pin can only read on and off. Only three pins of the Pico can measure a voltage.",
      tips: ["Connect the sensor to GP26, GP27 or GP28 and use that number."] },
    { fits: /ValueError: invalid pin/, means: "The Pico has no pin with that number.", tips: ["Use the GP numbers from the pinout drawing, not the numbers you get by counting the legs.", "The LED on the board is `Pin(\"LED\", Pin.OUT)`."] },
    { fits: /EIO/, means: "The Pico called a chip on the I2C bus and nobody answered.",
      tips: ["Print `i2c.scan()`. It lists the addresses of all chips that answer.", "Check that SDA and SCL aren't swapped, and that the chip has power and ground."] },
    { fits: /ETIMEDOUT/, means: "The sensor didn't answer in time.", tips: ["Check its power, its ground and the pin number in the code.", "Look up which leg is the data leg in the datasheet."] },

    // ---------- Python: mistakes in how the code is written ----------
    { fits: /IndentationError: expected an indented block/, means: "The line above ends with `:`, so Python expects the next line to be moved to the right.",
      tips: ["Put 4 spaces in front of the line that belongs inside the `if`, `for`, `while` or `def`."] },
    { fits: /IndentationError: unexpected indent/, means: "This line starts further to the right than Python expected.",
      tips: ["Remove the extra spaces at the start of the line.", "Lines in the same block must start at the same place."] },
    { fits: /IndentationError|TabError/, means: "The spaces at the start of your lines don't match.",
      tips: ["Use 4 spaces for each level, and check that lines in one block line up exactly."] },
    { fits: /SyntaxError: expected ':'/, means: "Lines that start with `if`, `for`, `while`, `def` or `else` must end with a colon.",
      tips: ["Add `:` at the end of the line."] },
    { fits: /SyntaxError: .*unterminated (triple-quoted )?(f-)?string/, means: "A text started with a quote mark and never ended.",
      tips: ["Add the missing quote mark at the end of the text.", "If the text has an apostrophe in it, put double quotes around the whole text."] },
    { fits: /SyntaxError: .*was never closed/, means: "A bracket was opened and never closed.",
      tips: ["Count the brackets on the marked line. Every `(` needs a `)`, and every `[` needs a `]`."] },
    { fits: /SyntaxError: .*(unmatched|does not match)/, means: "There is a closing bracket without a matching opening one.",
      tips: ["Remove the extra bracket, or add the missing opening one."] },
    { fits: /SyntaxError: .*(Maybe you meant '=='|cannot assign to)/, means: "One `=` stores a value. To compare two values you need two: `==`.",
      tips: ["In an `if`, write `==` when you want to ask \"are these the same?\""] },
    { fits: /SyntaxError: Missing parentheses in call to 'print'/, means: "`print` needs brackets around what it prints.",
      tips: ["Write `print(\"hello\")` with the brackets."] },
    { fits: /SyntaxError: .*(perhaps you forgot a comma|invalid syntax)/i, means: "Python couldn't read this line. Something is missing or in the wrong place.",
      tips: ["Look for a missing comma, quote mark, bracket or colon on this line.", "If this line looks fine, check the line above it."] },

    // ---------- Python: mistakes while it runs ----------
    { fits: /UnboundLocalError/, means: "The function uses a variable before giving it a value inside that function.",
      tips: ["Give the variable a value at the top of the function, or pass it in between the brackets."] },
    { fits: /NameError/, means: "Python found a name it doesn't know.",
      tips: ["Check the spelling. Capital letters count: `Name` and `name` are different.", "Make sure the variable gets its value above this line.", "If it is meant to be text, put quote marks around it."] },
    { fits: /TypeError: (can only concatenate str|unsupported operand)/, means: "You are combining two different kinds of values, such as text and a number.",
      tips: ["Turn the number into text with `str(number)`, or the text into a number with `int(text)`.", "An f-string mixes them for you: `f\"Total: {total}\"`."] },
    { fits: /TypeError: .*missing \d+ required/, means: "The function needs more values than you gave it.",
      tips: ["Look at the `def` line and count the names in the brackets. Give one value for each."] },
    { fits: /TypeError: .*takes .* positional argument/, means: "The function got a different number of values than it accepts.",
      tips: ["Compare the brackets where you call it with the brackets on its `def` line."] },
    { fits: /TypeError: .*object is not callable/, means: "You put `()` after something that isn't a function.",
      tips: ["Check whether you gave a variable the same name as a function, such as `print` or `list`.", "To read from a list, use square brackets: `items[0]`."] },
    { fits: /TypeError: .*not (subscriptable|iterable)/, means: "You used a single value as if it were a list.",
      tips: ["Print the variable to see what it really holds.", "To repeat something a number of times, use `range(number)`."] },
    { fits: /ValueError: invalid literal for int|ValueError: could not convert string to float/, means: "You asked Python to turn a text into a number, but the text isn't a number.",
      tips: ["Print the text first to see what is in it.", "`int(\"12\")` works. `int(\"twelve\")` and `int(\"\")` don't."] },
    { fits: /ValueError/, means: "The value has the right type, but it can't be used here.", tips: ["Print the value just before this line to see what it is."] },
    { fits: /IndexError/, means: "You asked for a place in the list that doesn't exist.",
      tips: ["Counting starts at 0, so a list with 3 items has places 0, 1 and 2.", "Print `len(your_list)` to see how long it is."] },
    { fits: /KeyError/, means: "The dictionary has no entry with that name.",
      tips: ["Check the spelling of the key, including capital letters.", "Use `your_dict.get(\"key\")` if it may be missing."] },
    { fits: /AttributeError: 'NoneType'/, means: "The value is `None`, which means \"nothing\". Often a function forgot to `return` something.",
      tips: ["Check that the function you called ends with `return`.", "Print the value on the line before."] },
    { fits: /AttributeError/, means: "This kind of value doesn't have what you wrote after the dot.",
      tips: ["Check the spelling after the dot.", "Print `type(your_value)` to see what kind of value it is."] },
    { fits: /ZeroDivisionError/, means: "You divided by zero, which has no answer.",
      tips: ["Check the number with an `if` before you divide by it."] },
    { fits: /ModuleNotFoundError|ImportError/, means: "Python can't find the thing you are importing.",
      tips: ["If it is your own file, check its name and that it is in this project.", "Not every Python package works in the browser."] },
    { fits: /FileNotFoundError/, means: "Your program tried to open a file that isn't in this project.",
      tips: ["Check the file name in the list on the left, including capital letters."] },
    { fits: /RecursionError|Maximum call stack|too much recursion/, means: "A function kept calling itself until the computer gave up.",
      tips: ["Make sure the function has a case where it stops calling itself."] },

    // ---------- JavaScript ----------
    // Chrome, Firefox and Safari describe the same mistake in different words, so some patterns have several parts
    { fits: /before initialization|uninitialized variable/, means: "The variable is used above the line that creates it.",
      tips: ["Move the `let` or `const` line above the place where you use it."] },
    { fits: /ReferenceError|is not defined/, means: "JavaScript found a name it doesn't know.",
      tips: ["Check the spelling. Capital letters count.", "Make sure it was created with `let`, `const` or `function`.", "If it is meant to be text, put quote marks around it."] },
    { fits: /Cannot (read|set) propert.* of null|null is not an object| is null\b/, means: "The page element you looked for wasn't found, so you got `null` (\"nothing\").",
      tips: ["Compare the name in `querySelector` with your HTML. Use `#` for an id and `.` for a class.", "Add `defer` to the script tag, so the script waits for the page: `<script src=\"script.js\" defer></script>`."] },
    { fits: /Cannot (read|set) propert.* of undefined|undefined is not an object| is undefined\b/, means: "The part before the dot has no value yet.",
      tips: ["Use `console.log` to print the part before the dot."] },
    { fits: /is not a function(?! \(near)/, means: "You put `()` after something that isn't a function.",
      tips: ["Check the spelling of the function name.", "Print it with `console.log` to see what it is."] },
    { fits: /Assignment to constant variable|assignment to const |readonly property/, means: "A `const` can't get a new value later.", tips: ["Use `let` for values that change."] },
    { fits: /is not iterable|is not a function \(near/, means: "You tried to go through a single value as if it were a list.", tips: ["Print the value to check that it is a list."] },
    { fits: /has already been declared|redeclaration of|Cannot declare .* twice/, means: "Two variables have the same name.", tips: ["Rename one, or remove the second `let` or `const`."] },
    { fits: /Cannot use import statement|import declarations may only|import call expects/, means: "Files in this workspace share their functions automatically, so `import` isn't needed.",
      tips: ["Delete the `import` line and use the function directly."] },
    { fits: /missing [)}\]]|Unexpected token '[;{]'\. Expected (either a closing )?'[)}\]]'|Unexpected end of (input|script)|got end of script/, means: "A bracket was opened and never closed.",
      tips: ["Count your brackets. Every `(` needs a `)`, and every `{` needs a `}`."] },
    { fits: /Invalid or unexpected token|(illegal|Invalid) character|string literal|Unexpected EOF/, means: "JavaScript found a character it can't read. Often a quote mark is missing.",
      tips: ["Check that every text starts and ends with the same quote mark."] },
    { fits: /^Script error/, means: "Something in the page's script went wrong, but the browser hides the details.",
      tips: ["This happens with code from other sites, and with code inside a tag, such as `onclick`. Put your code into a .js file to see the details."] },
    { fits: /SyntaxError|Unexpected (token|identifier|string|number)/, means: "The computer couldn't read this line. Something is missing or in the wrong place.",
      tips: ["Look for a missing comma, quote mark or bracket.", "If this line looks fine, check the line above it."] },
    { fits: /TypeError/, means: "A value was used in a way its type doesn't allow.", tips: ["Print the value just before this line to see what it is."] }
  ];

  // Gives back { means, tips }, or null if we don't know this error
  MB.explainError = (message) => entries.find((entry) => entry.fits.test(message)) || null;

  // Error names people type into the chat, such as "what is an IndexError?"
  const samples = {
    indentationerror: "IndentationError", syntaxerror: "SyntaxError: invalid syntax", nameerror: "NameError",
    typeerror: "TypeError: unsupported operand", valueerror: "ValueError: invalid literal for int", indexerror: "IndexError",
    keyerror: "KeyError", attributeerror: "AttributeError", zerodivisionerror: "ZeroDivisionError",
    modulenotfounderror: "ModuleNotFoundError", filenotfounderror: "FileNotFoundError", recursionerror: "RecursionError",
    referenceerror: "ReferenceError", unboundlocalerror: "UnboundLocalError"
  };

  // Looks for an error inside a longer text, such as a chat message
  MB.findErrorIn = (text) => {
    const name = (text.match(/\b([A-Za-z]+Error)\b/) || [])[1];
    const withDetails = text.split("\n").map((line) => line.trim()).find((line) => /\b[A-Za-z]+Error: /.test(line)) || "";
    // The details give a better answer. Without them, use a typical example of that error.
    const help = (withDetails && MB.explainError(withDetails)) || (name && samples[name.toLowerCase()] && MB.explainError(samples[name.toLowerCase()]));
    if (help) return { name: name || "", ...help };
    const other = text.split("\n").find((line) => /is not defined|is not a function|Cannot read propert|is not an object|access property|before initialization|already been declared/.test(line));
    return other ? { name: "", ...MB.explainError(other) } : null;
  };
})();
