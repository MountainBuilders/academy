// level-4.js = Electronics, level 4: Microcontrollers.
// The programs run on two pretend boards: js/services/pico.js (Python) and js/services/arduino.js (C++).
// "world" says what is connected to the pins: buttons, sensors, knobs. Python boards get it in Python, Arduinos in JavaScript.
(() => {
  const { code, lessonCircuit: circuit, lessonChart: chart } = MB;

  MB.addLevel("electronics", {
    title: "Microcontrollers",
    text: "Your circuits learn to think. You program two boards, a Raspberry Pi Pico in Python and an Arduino Uno in C++. They read buttons, knobs and sensors and switch lights and motors. Everything runs on this page, even if you don't own a board yet.",
    skills: ["Programming a Raspberry Pi Pico in Python", "Programming an Arduino in C++", "Reading buttons, knobs and sensors", "Switching motors and other strong loads", "Doing several things at the same time"],
    project: "no-delay",
    lessons: [
      // ------------------------------------------------------------ LESSON 4.1
      {
        id: "first-microcontroller",
        title: "A tiny computer that follows orders",
        goal: "Understand what a microcontroller is, and make its pins do what you want.",
        minutes: 50,
        words: ["microcontroller", "raspberry pi pico", "pico", "arduino", "gpio", "pin", "micropython", "python", "blink", "output", "board", "thonny"],
        explain: [
          "A **microcontroller** is a complete computer in one chip, with a processor, memory and pins. It has no screen and no keyboard. It runs one program, starts it as soon as it gets power, and repeats it until the battery is empty. There's one in your toothbrush, dozens in every car, and soon there'll be one in your projects.",
          "Its connection to the world is its **GPIO** pins, short for *general purpose input/output*. Your program decides what each one is:",
          "- As an **output**, a pin is either on (it has 3.3 V or 5 V) or off (0 V). It can light an LED or control a transistor.\n- As an **input**, it tells your program whether there's voltage or not. That's how it notices a button.",
          "In this level you'll use the two most popular boards:",
          "| | Raspberry Pi Pico | Arduino Uno |\n|---|---|---|\n| Language here | Python | C++ |\n| Voltage of the pins | **3.3 V** | **5 V** |\n| Current per pin, at most | 12 mA | 20 mA |\n| Memory for your program's data | 264 KB | 2 KB |\n| Speed | 133 MHz | 16 MHz |\n| Good for | calculating, many projects, small price | learning, robust, parts for 5 V |",
          circuit`
            title Some pins of the Pico, with one LED connected to GP15
            chip 8,0 5,7 U1 "Pico" left=GND:1,GP13:2,GP14:3,GP15:6 right=5V:1,3V3:2,GND:3,GP26:5
            resistor 7,6 3.5,6 R1 220
            led 3.5,6 3.5,8.5 D1 red
            ground 3.5,8.5
            text 14.4,1 "from the USB plug" small left
            text 14.4,2 "for your parts" small left
            text 14.4,5 "can read voltages" small left
          `,
          "**From this page to a real board.** Install the free program [Thonny](https://thonny.org). Hold the BOOTSEL button of the Pico while you plug it in, and let Thonny install MicroPython on it (that's Python for small boards). Then you can run your programs with one click. If you save one on the Pico as `main.py`, it starts by itself, without a computer.",
          "New to programming? The first lessons of [Python Foundations](#/course/python-foundations) make this level much easier. But you can also start right here. Every line has a note."
        ],
        why: "A circuit with ten parts can do one thing. The same ten parts with a microcontroller can do a thousand things, and you change your mind by typing instead of soldering.",
        safety: ["The pins of the Pico are made for 3.3 V. **5 V on a pin can destroy it.** Connect sensors to 3V3, not to 5V.", "Every LED still needs its resistor. Pull out the USB plug before you change a wire."],
        demo: {
          text: "The first program on every new board is a blinking LED. Run it. The board on this page is a pretend one: its time runs faster, and afterward you see a recording of what each pin did.",
          kind: "python",
          files: {
            "main.py": code`
              from machine import Pin      # lets Python control the pins
              import time

              led = Pin(15, Pin.OUT)       # GP15 is an output, and we call it led

              while True:                  # repeat forever
                  led.on()                 # 3.3 V at the pin
                  time.sleep(0.5)          # wait half a second
                  led.off()                # 0 V at the pin
                  time.sleep(0.5)
            `
          },
          world: code`
            world.name(15, "LED")
            world.seconds(5)
          `,
          notes: [
            "`while True` never ends, and on a board that's right. A device shouldn't stop after one round. The pretend board stops after 5 seconds, so you can look at the recording.",
            "`led.on()` only switches the pin. It stays on until another line switches it off. The pause in between is what makes it visible.",
            "Without the last `sleep`, the LED would go off and on again within a millionth of a second. You'd think it's always on."
          ]
        },
        practice: {
          text: "Change the program step by step, and run it after each step.",
          kind: "python",
          files: {
            "main.py": code`
              from machine import Pin
              import time

              led = Pin(15, Pin.OUT)

              while True:
                  led.on()
                  time.sleep(0.5)
                  led.off()
                  time.sleep(0.5)
            `
          },
          world: code`
            world.name(14, "Second LED")
            world.name(15, "LED")
            world.seconds(6)
          `,
          steps: [
            { task: "Make the LED flash: on for 0.1 seconds, off for 0.9 seconds. How many times does it flash in 6 seconds?", answer: "Six times. One round takes `0.1 + 0.9 = 1` second.", code: "    led.on()\n    time.sleep(0.1)\n    led.off()\n    time.sleep(0.9)" },
            { task: "Turn it into a heartbeat: two short flashes, then a longer pause.", answer: "Repeat the first four lines and change the last pause.", code: "    led.on()\n    time.sleep(0.1)\n    led.off()\n    time.sleep(0.15)\n    led.on()\n    time.sleep(0.1)\n    led.off()\n    time.sleep(0.8)" },
            { task: "You wrote the 0.1 twice. Give it a name at the top of the program, so you only have to change it in one place.", answer: "Names like this are called variables. Names in capital letters tell people: this is a setting, it doesn't change while the program runs.", code: "FLASH = 0.1\n\nwhile True:\n    led.on()\n    time.sleep(FLASH)" },
            { task: "Add a second LED at GP14. It should be on whenever the first one is off.", answer: "Create it like the first one. Then switch both, one line after the other.", code: "other = Pin(14, Pin.OUT)\n\nwhile True:\n    led.on()\n    other.off()\n    time.sleep(0.5)\n    led.off()\n    other.on()\n    time.sleep(0.5)" }
          ]
        },
        exercise: {
          kind: "python",
          task: ["Program a **traffic light**: red is on for 4 seconds, then green for 3 seconds, then yellow for 1 second. Then it starts again with red.", "The LEDs are at GP13 (red), GP14 (yellow) and GP15 (green). Two of them must never be on at the same time."],
          files: {
            "main.py": code`
              from machine import Pin
              import time

              red = Pin(13, Pin.OUT)
              yellow = Pin(14, Pin.OUT)
              green = Pin(15, Pin.OUT)

              while True:
                  red.on()
                  time.sleep(4)
                  # Now it's green's turn, and then yellow's
            `
          },
          world: code`
            world.name(13, "Red")
            world.name(14, "Yellow")
            world.name(15, "Green")
            world.seconds(17)
          `,
          tests: code`
            def _lights(at):
                on = [name for name, pin in (("red", 13), ("yellow", 14), ("green", 15)) if board.value(pin, at)]
                return " and ".join(on) or "nothing"

            def _expect(at, color):
                assert _lights(at) == color, f"After {at} seconds only {color} should be on, but I see {_lights(at)}."

            def test_red():
                """Red is on for the first 4 seconds"""
                _expect(0.5, "red")
                _expect(3.8, "red")

            def test_green():
                """Then green is on for 3 seconds"""
                _expect(4.3, "green")
                _expect(6.8, "green")

            def test_yellow():
                """Then yellow is on for 1 second"""
                _expect(7.5, "yellow")

            def test_again():
                """After 8 seconds it starts again"""
                _expect(9, "red")
                _expect(13, "green")
                _expect(15.5, "yellow")
          `,
          hints: [
            "Each color needs the same three lines: switch it on, wait, switch it off.",
            "In the starter program, red is never switched off. A pin keeps its state until you change it.",
            "The order inside the loop: red on, 4 seconds, red off, green on, 3 seconds, green off, yellow on, 1 second, yellow off."
          ],
          solution: {
            "main.py": code`
              from machine import Pin
              import time

              red = Pin(13, Pin.OUT)
              yellow = Pin(14, Pin.OUT)
              green = Pin(15, Pin.OUT)

              # Switches one light on for some seconds, and off again
              def shine(light, seconds):
                  light.on()
                  time.sleep(seconds)
                  light.off()

              while True:
                  shine(red, 4)
                  shine(green, 3)
                  shine(yellow, 1)
            `
          }
        },
        quiz: [
          { ask: "Your program has no `while True`. What happens on a real board?", options: [
            { text: "It runs once, and then nothing happens anymore", right: true, why: "The program ends. The board waits until it's restarted." },
            { text: "It repeats by itself, because boards always do that", why: "An Arduino repeats its loop() by itself. In Python, you have to write the loop." },
            { text: "The board reports an error", why: "A program that ends isn't an error." }
          ] },
          { ask: "A sensor gives out 5 V. May you connect it to a pin of the Pico?", options: [
            { text: "Yes, a pin only takes the voltage it needs", why: "That's true for current, not for voltage. 5 V get pushed into a chip made for 3.3 V." },
            { text: "Yes, if it's only for a short time", why: "Too much voltage can do its damage within a moment." },
            { text: "No, the voltage has to be lowered to 3.3 V first", right: true, why: "Two resistors as a voltage divider are enough. You'll do that in level 6." }
          ] },
          { ask: "You switch a pin on and off a million times per second. What do you see at the LED?", options: [
            { text: "It flickers", why: "Your eye can't follow anything faster than about 50 to 100 times per second." },
            { text: "It shines steadily, but dimmer", right: true, why: "The eye sees the average. In lesson 4 you use that trick to dim LEDs." },
            { text: "It breaks", why: "LEDs don't mind being switched. Their lifetime depends on current and heat." }
          ] }
        ],
        project: {
          title: "A light that says something",
          brief: ["Build your first device with a microcontroller: a light that sends a message by its rhythm. It could be your initials in Morse code, a heartbeat, or a signal that tells your family whether you want to be disturbed."],
          kind: "python",
          files: {
            "main.py": code`
              # Your light. First it only blinks. Turn it into a message.
              from machine import Pin
              from time import sleep

              light = Pin(15, Pin.OUT)

              while True:
                  light.on()
                  sleep(0.5)
                  light.off()
                  sleep(0.5)
            `,
            "world.py": code`
              # What is connected to the pretend Pico. A real board doesn't need this file.
              world.name(15, "Light")
              world.seconds(8)          # how long the program runs
            `
          },
          parts: ["Raspberry Pi Pico with pins, and a USB cable that can transfer data", "Breadboard", "One to three LEDs, each with a resistor of 220 or 330 Ω", "Wires"],
          simulate: "Press *Open code* in your project. The program runs on a pretend Pico, and the recording shows you the rhythm of your light. [Wokwi](https://wokwi.com) has a Pico too.",
          steps: [
            "Work out the current: the Pico gives 3.3 V, and a red LED takes 2 V. Is 220 Ω okay for 12 mA at most?",
            "Install Thonny and MicroPython, and make the LED on the board blink first: `Pin(\"LED\", Pin.OUT)`.",
            "Connect one LED to GP15 through its resistor. Check it, then plug in the USB cable.",
            "Write your rhythm on paper, in tenths of a second. Then program it.",
            "Show it to somebody who doesn't know what it means. Can they tell the patterns apart?",
            "Save it as `main.py` and run it from a power bank, without a computer."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 4.2
      {
        id: "arduino-cpp",
        title: "Arduino and C++",
        goal: "Write, read and repair small programs in C++, the language most devices are programmed in.",
        minutes: 60,
        words: ["arduino", "c++", "cpp", "sketch", "setup", "loop", "variable", "int", "float", "serial monitor", "compiler", "function"],
        explain: [
          "The **Arduino Uno** is the board that made electronics popular. Its programs are called **sketches**, and they're written in **C++**. Most devices around you are programmed in C or C++, because these languages are fast and need very little memory.",
          "You already know what the lines do. They only look different:",
          "| Python on the Pico | C++ on the Arduino |\n|---|---|\n| `led = Pin(13, Pin.OUT)` | `pinMode(13, OUTPUT);` |\n| `led.on()` | `digitalWrite(13, HIGH);` |\n| `time.sleep(0.5)` | `delay(500);` in milliseconds |\n| `while True:` | `void loop() { ... }` |\n| `print(x)` | `Serial.println(x);` |\n| `x = 5` | `int x = 5;` |",
          "**Three rules of C++:** every instruction ends with a semicolon. What belongs together goes in curly brackets `{ }`. And each variable needs a **type** that says what it can hold.",
          "| Type | Holds | Use it for |\n|---|---|---|\n| `int` | whole numbers from −32,768 to 32,767 | counting, sensor values |\n| `unsigned long` | whole numbers up to 4 billion | time in milliseconds |\n| `float` | numbers with a decimal point | volts, degrees |\n| `bool` | `true` or `false` | is it on? |",
          "Every sketch has two parts. `setup()` runs once at the start. After that, `loop()` runs again and again, until the power is gone.",
          "Before your sketch goes to the board, a **compiler** translates it. It's strict, and that's good for you. It finds spelling mistakes before anything can happen. Read its first message and ignore the others. One forgotten bracket can cause ten of them.",
          "**Two traps that every beginner falls into once.** `7 / 2` is 3, because whole numbers stay whole. Write `7 / 2.0` if you want 3.5. And `60 * 1000` is −5536 on an Uno, because the result doesn't fit into an `int`. Write `60 * 1000UL`, and it's calculated as an `unsigned long`."
        ],
        why: "Libraries, examples and jobs in electronics are full of C++. If you can read it, thousands of finished projects are open to you.",
        demo: {
          text: "This sketch has a command of its own, called `blink`. Press Run. What it prints with `Serial` would appear in the Serial Monitor of the Arduino software.",
          kind: "arduino",
          files: {
            "sketch.ino": code`
              const int LED = 13;            // const: this number never changes

              void setup() {                 // runs once
                pinMode(LED, OUTPUT);
                Serial.begin(9600);          // opens the connection to your computer
              }

              // Our own command. "times" is the number in the brackets.
              void blink(int times) {
                for (int i = 0; i < times; i++) {    // repeats what's inside, that many times
                  digitalWrite(LED, HIGH);
                  delay(150);
                  digitalWrite(LED, LOW);
                  delay(150);
                }
              }

              void loop() {                  // runs again and again
                blink(3);
                Serial.println("Three blinks");
                delay(1000);
              }
            `
          },
          world: "world.name(13, \"LED\"); world.seconds(6);",
          notes: [
            "`for (int i = 0; i < times; i++)` has three parts: start at 0, go on while i is smaller than times, add 1 after every round.",
            "`blink(3)` makes the loop easy to read. Later you can change how blinking works in one single place.",
            "The LED on pin 13 is built into the board, so this sketch runs on a new Uno without a single wire."
          ]
        },
        practice: {
          text: "This sketch has four faults. The compiler finds three of them. The last one is yours. Run it, read the message, fix one thing, and run it again.",
          kind: "arduino", repair: true,
          files: {
            "sketch.ino": code`
              const int LED = 13

              void setup() {
                pinMode(LED, OUTPUT);
                Serial.begin(9600);
              }

              void loop() {
                digitalwrite(LED, HIGH);
                delay(500);
                digitalWrite(LED, LOW);
                Serial.printLn("blink");
                delay(60 * 1000);
              }
            `
          },
          world: "world.name(13, \"LED\"); world.seconds(130);",
          steps: [
            { task: "The first message complains about line 3. But is the mistake really there?", answer: "No, it's in line 1. The semicolon is missing. The compiler only notices it when the next word doesn't fit. So always look at the line above, too.", code: "const int LED = 13;" },
            { task: "The next one says that something was not declared. What does that mean?", answer: "It doesn't know that word. C++ cares about capital letters: `digitalWrite`, not `digitalwrite`.", code: "digitalWrite(LED, HIGH);" },
            { task: "Now there's a word it doesn't know in `Serial`.", answer: "It's `println` with a small l. It means *print line*.", code: "Serial.println(\"blink\");" },
            { task: "It runs. It should blink once a minute, for two minutes. How often does it blink?", answer: "Only once. `60 * 1000` doesn't fit into an `int`. The result is −5536, and delay turns that into about 50 days. The compiler didn't stop you, because the sentence was correct. Only its meaning was wrong.", code: "delay(60 * 1000UL);" }
          ]
        },
        exercise: {
          kind: "arduino",
          task: ["Program a **countdown** for a rocket launch.", "- It prints 5, 4, 3, 2 and 1, one number per second, each on its own line.\n- With every number, the LED at pin 13 flashes for 200 milliseconds.\n- One second after the 1, it prints `Liftoff!`, and the LED goes on and stays on.", "All of that happens only once, so it belongs in `setup()`."],
          files: {
            "sketch.ino": code`
              const int LED = 13;

              void setup() {
                pinMode(LED, OUTPUT);
                Serial.begin(9600);

                // Your countdown goes here
              }

              void loop() {
                // Nothing to do here. The rocket is gone.
              }
            `
          },
          world: "world.name(13, \"LED\"); world.seconds(8);",
          tests: code`
            test("It prints 5, 4, 3, 2, 1 and Liftoff!", () => {
              equal(board.lines.join(" "), "5 4 3 2 1 Liftoff!");
            });
            test("The LED goes on six times: five flashes, then the launch", () => {
              equal(board.rises(13).length, 6);
            });
            test("The numbers come one second apart", () => {
              const times = board.rises(13).slice(0, 6);
              check(times.length === 6 && times.every((t, i) => !i || Math.abs(t - times[i - 1] - 1) < 0.06), "From one flash to the next it should take 1 second. A flash of 200 ms leaves 800 ms for the pause.");
            });
            test("Each flash takes 200 milliseconds", () => {
              const [on, off] = [board.rises(13)[0], board.falls(13)[0]];
              check(off - on > 0.18 && off - on < 0.23, "The first flash takes " + Math.round((off - on) * 1000) + " ms.");
            });
            test("The LED stays on at the end", () => {
              check(board.value(13, 7.9) === 1, "After the launch, the LED should stay on.");
            });
          `,
          hints: [
            "A `for` loop can also count down: `for (int i = 5; i > 0; i--)`.",
            "Inside the loop, you need five things: print i, LED on, wait 200, LED off, wait 800.",
            "Liftoff comes after the loop, so it goes behind the closing bracket of `for`. No `digitalWrite(LED, LOW)` after that."
          ],
          solution: {
            "sketch.ino": code`
              const int LED = 13;

              void setup() {
                pinMode(LED, OUTPUT);
                Serial.begin(9600);

                for (int i = 5; i > 0; i--) {    // 5, 4, 3, 2, 1
                  Serial.println(i);
                  digitalWrite(LED, HIGH);
                  delay(200);
                  digitalWrite(LED, LOW);
                  delay(800);                    // the rest of the second
                }
                Serial.println("Liftoff!");
                digitalWrite(LED, HIGH);
              }

              void loop() {
              }
            `
          }
        },
        quiz: [
          { ask: "What does `Serial.println(9 / 4);` print?", options: [
            { text: "2.25", why: "That's what 9 / 4.0 would give. With two whole numbers, the result is whole too." },
            { text: "2", right: true, why: "C++ cuts off everything after the point. It doesn't even round." },
            { text: "3", why: "It never rounds up. It cuts off." }
          ] },
          { ask: "The compiler shows eleven messages. What do you do?", options: [
            { text: "Fix the first one and compile again", right: true, why: "Many of the others are often only results of the first one." },
            { text: "Start with the last one, because it's the newest", why: "The last ones are often caused by a mistake further up." },
            { text: "Delete the lines with errors", why: "Then the messages are gone, and your program too." }
          ] },
          { ask: "Where do you put `pinMode(LED, OUTPUT);`?", options: [
            { text: "In loop(), so it's always correct", why: "It would work, but it's repeated thousands of times for nothing." },
            { text: "Above setup(), at the very top", why: "Instructions can't stand outside of functions. Only variables and functions can." },
            { text: "In setup(), because once is enough", right: true, why: "The pin remembers its job until the power is gone." }
          ] }
        ],
        project: {
          title: "Morse beacon",
          brief: ["Build a beacon that sends a word in Morse code, as if you were on a mountain without a phone. The point is to use functions of your own, so that the program reads like a sentence."],
          kind: "arduino",
          parts: ["Arduino Uno or a compatible board, with a USB cable", "Nothing else. Pin 13 has an LED on the board.", "Extra: a buzzer, so the message can be heard"],
          simulate: "Run it right here in your project, or in Tinkercad Circuits with an Arduino Uno.",
          steps: [
            "Install the free Arduino software from [arduino.cc](https://www.arduino.cc/en/software) and upload the example *Blink*. If that works, your board, cable and settings are fine.",
            "Look up the rules: a dash is as long as three dots. The pause inside a letter is one dot, between letters three, between words seven.",
            "Write two functions, `dot()` and `dash()`, with one constant for the length of a dot.",
            "Send SOS. Then write a function for each letter that you need for your own word.",
            "Read the recording of the pin and compare it with the rules.",
            "Ask somebody to write down the dots and dashes. Is it too fast? Change the one constant.",
            "Extra: print the letters with `Serial` while they're being sent."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 4.3
      {
        id: "digital-inputs",
        title: "Buttons: harder than they look",
        goal: "Read a button reliably, so that one press counts as exactly one press.",
        minutes: 55,
        words: ["button", "input", "pull-up", "pullup", "floating", "debounce", "bounce", "digitalRead", "edge", "digital signal"],
        explain: [
          "A digital input knows only two answers: **HIGH** (there's voltage) and **LOW** (there's none). On an Uno, everything above 3 V is HIGH and everything below 1.5 V is LOW. In between, it's a coin toss.",
          "**Problem 1: a pin that's connected to nothing.** If a button is open, the pin hangs in the air. It catches noise from everywhere, even from your hand, and jumps between HIGH and LOW. Such a pin is **floating**.",
          "The cure is a **pull-up resistor**. It ties the pin to plus, so it's HIGH as long as nobody presses. The button then connects it to ground. Every microcontroller has such resistors inside. You only have to switch them on.",
          circuit`
            title With INPUT_PULLUP, the resistor is already inside the chip
            chip 0,0 5,6 U1 "Arduino" right=5V:1,2:3,GND:5
            text 6.4,1 "inside: about 30 kΩ between 5V and 2" small left
            button 6,3 10,3 S1
            wire 10,3 10,5 6,5
          `,
          "So with a pull-up, everything is upside down: **pressed means LOW**. You get used to it.",
          "**Problem 2: contacts bounce.** Two pieces of metal hit each other and jump apart a few times, like a ball. It only takes a few milliseconds, but your program looks thousands of times per second and sees every bounce.",
          chart({
            title: "One press, seen by a fast microcontroller",
            x: { label: "Milliseconds", unit: "ms", max: 8 }, y: { label: "Voltage at the pin", unit: "V", max: 6 },
            lines: [{ name: "Pin 2", points: [[0, 5], [1, 5], [1, 0], [2.2, 0], [2.2, 5], [3.1, 5], [3.1, 0], [3.7, 0], [3.7, 5], [5.1, 5], [5.1, 0], [8, 0]] }]
          }),
          "The cure is **debouncing**: when something changes, wait about 20 milliseconds and look again. By then the contact is quiet.",
          "**Problem 3: state or change?** *The button is down* and *the button has just been pressed* are two different things. For a doorbell, you need the first one. For a counter or a light switch, you need the second. So your program has to remember how it was the last time: `if (now != last)`."
        ],
        why: "Almost every device has a button. If yours counts twice or misses a press, people don't trust it, even if everything else is perfect.",
        safety: "Never connect an *output* directly to ground through a button. If the program sets the pin HIGH and somebody presses, the pin is shorted. Check that the pin is set to INPUT_PULLUP before you wire it.",
        demo: {
          text: "This sketch counts presses. Somebody presses the button exactly **three times**, at 1, 2 and 3 seconds. Run it and look at the count.",
          kind: "arduino",
          files: {
            "sketch.ino": code`
              const int BUTTON = 2;
              int last = HIGH;               // HIGH means: not pressed
              int count = 0;

              void setup() {
                pinMode(BUTTON, INPUT_PULLUP);
                Serial.begin(9600);
              }

              void loop() {
                int now = digitalRead(BUTTON);
                if (now == LOW && last == HIGH) {   // it wasn't pressed, and now it is
                  count++;
                  Serial.println(count);
                }
                last = now;                         // remember it for the next round
              }
            `
          },
          world: "world.name(2, \"Button\"); world.press(2, [1, 1.5], [2, 2.5], [3, 3.5], { bounce: true }); world.seconds(4);",
          notes: [
            "The sketch is logically correct, and still it counts four times as many presses. The button bounces when it closes, and when it opens too.",
            "In the recording, you see three clean presses. The bounces are only a few thousandths of a second long, far too short to see.",
            "In the practice, you fix it with three lines."
          ]
        },
        practice: {
          text: "First make it worse, then repair it.",
          kind: "arduino",
          files: {
            "sketch.ino": code`
              const int BUTTON = 2;
              int last = HIGH;
              int count = 0;

              void setup() {
                pinMode(BUTTON, INPUT_PULLUP);
                Serial.begin(9600);
              }

              void loop() {
                int now = digitalRead(BUTTON);
                if (now == LOW && last == HIGH) {
                  count++;
                  Serial.println(count);
                }
                last = now;
              }
            `
          },
          world: "world.name(2, \"Button\"); world.press(2, [1, 1.5], [2, 2.5], [3, 3.5], { bounce: true }); world.seconds(4);",
          steps: [
            { task: "Replace `INPUT_PULLUP` by `INPUT` and run it. What happens?", answer: "It counts hundreds of presses, although nobody touches the button. The pin is floating and catches noise. Change it back." },
            { task: "Now debounce it. When something has changed, wait 20 milliseconds and read again.", answer: "The two new lines go between reading and checking.", code: "  int now = digitalRead(BUTTON);\n  if (now != last) {               // something has changed\n    delay(20);                     // wait until the contact is quiet\n    now = digitalRead(BUTTON);     // and look again\n  }" },
            { task: "Run it. How many presses does it count now?", answer: "Three. All the bouncing happens during the 20 milliseconds, and nobody is looking." },
            { task: "Why not wait 500 milliseconds, just to be safe?", answer: "Because then quick presses get lost, and the device feels slow. 10 to 50 milliseconds is right: longer than the bouncing, and shorter than a finger." }
          ]
        },
        exercise: {
          kind: "arduino",
          task: ["Program a **light switch with one button**, like the one of a desk lamp. The first press switches the LED on, the next one off, and so on.", "- The button is at pin 2 and connects it to ground.\n- The LED is at pin 13.\n- Holding the button down for a long time counts as one press.\n- The button bounces."],
          files: {
            "sketch.ino": code`
              const int BUTTON = 2;
              const int LED = 13;

              void setup() {
                pinMode(BUTTON, INPUT_PULLUP);
                pinMode(LED, OUTPUT);
              }

              void loop() {
                // This only shines while the button is held down. Turn it into a switch.
                if (digitalRead(BUTTON) == LOW) {
                  digitalWrite(LED, HIGH);
                } else {
                  digitalWrite(LED, LOW);
                }
              }
            `
          },
          world: "world.name(2, \"Button\"); world.name(13, \"LED\"); world.press(2, [1, 1.3], [2, 2.2], [3, 4.5], { bounce: true }); world.seconds(6);",
          tests: code`
            test("The LED is off at the beginning", () => check(board.value(13, 0.8) === 0, "Nobody has pressed the button yet."));
            test("The first press switches it on, and it stays on", () => check(board.value(13, 1.2) === 1 && board.value(13, 1.8) === 1, "After the first press at second 1, the LED should be on, also after you let go."));
            test("The second press switches it off", () => check(board.value(13, 2.6) === 0, "After the second press at second 2, the LED should be off."));
            test("A long press counts once", () => check(board.value(13, 4) === 1 && board.value(13, 5.8) === 1, "The third press is held for 1.5 seconds. The LED should go on and stay on."));
            test("It also works with five quick presses", () => {
              const other = board.run((world) => { world.press(2, [0.5, 0.6], [0.8, 0.9], [1.1, 1.2], [1.4, 1.5], [1.7, 1.8], { bounce: true }); world.seconds(3); });
              equal(other.rises(13).length, 3);
              equal(other.value(13, 2.9), 1);
            });
            test("The pin isn't floating", () => check(board.isPullup(2), "Use INPUT_PULLUP for pin 2."));
          `,
          hints: [
            "You need two variables above `setup()`: how the button was the last time, and whether the light is on.",
            "Start with the counter from the practice. Instead of counting, turn the light around: `on = !on;`. The `!` means *not*.",
            "Then `digitalWrite(LED, on);`. Don't forget to debounce, and to remember `last = now;` at the end."
          ],
          solution: {
            "sketch.ino": code`
              const int BUTTON = 2;
              const int LED = 13;
              int last = HIGH;       // how the button was the last time
              bool on = false;       // is the light on?

              void setup() {
                pinMode(BUTTON, INPUT_PULLUP);
                pinMode(LED, OUTPUT);
              }

              void loop() {
                int now = digitalRead(BUTTON);
                if (now != last) {                   // something has changed
                  delay(20);                         // wait until the contact is quiet
                  now = digitalRead(BUTTON);
                  if (now == LOW && last == HIGH) {  // it has just been pressed
                    on = !on;                        // on becomes off, off becomes on
                    digitalWrite(LED, on);
                  }
                  last = now;
                }
              }
            `
          }
        },
        quiz: [
          { ask: "With `INPUT_PULLUP`, `digitalRead` gives you LOW. What does that mean?", options: [
            { text: "Nobody presses the button", why: "Then the resistor pulls the pin up to HIGH." },
            { text: "The button is pressed", right: true, why: "It connects the pin to ground." },
            { text: "The button is broken", why: "It could also be a wire that touches ground, but the normal meaning is: pressed." }
          ] },
          { ask: "Your device reacts when you only move your hand close to it. What's the reason?", options: [
            { text: "The microcontroller has a motion sensor", why: "It hasn't. But a floating pin works a little like an antenna." },
            { text: "The button is too sensitive", why: "Buttons don't feel anything until they're pressed." },
            { text: "An input is floating", right: true, why: "Give it a pull-up, and it's quiet." }
          ] },
          { ask: "A volume button should change the volume as long as it's held. What does the program have to check?", options: [
            { text: "The state: is it down now?", right: true, why: "As long as it's down, something happens in every round. A small pause keeps it from going too fast." },
            { text: "The change: has it just been pressed?", why: "Then each press would only be one step." },
            { text: "Neither, that only works with a knob", why: "Holding a button works fine for that." }
          ] }
        ],
        project: {
          title: "Reaction timer",
          brief: ["Build a game that measures how fast you are. A light goes on after a random time. You press the button, and the device tells you how many milliseconds you needed. People will want to beat each other, so it has to be fair."],
          kind: "arduino",
          parts: ["Arduino Uno", "Push button, LED with 330 Ω", "Breadboard and wires", "Extra: a buzzer, or a second button for two players"],
          simulate: "Run it in your project here. In the file `world.js` you can press the pretend button at any time you like. Or build it in Tinkercad.",
          steps: [
            "Write the requirements. What happens if somebody presses too early? What does it show?",
            "Program it step by step: first the light after a fixed time, then the measurement with `millis()`, then a random time with `random(2000, 5000)`.",
            "At the start, call `randomSeed(analogRead(A0))`, or the times will be the same every time. Can you explain why an open pin is useful here?",
            "Handle the early press: it has to be recognized as a foul.",
            "Test it with ten rounds and write down the results. Is there one that can't be true?",
            "Let three people play. What did they do that you hadn't thought of?"
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 4.4
      {
        id: "analog-pwm",
        title: "Between on and off",
        goal: "Read a voltage as a number, and dim a light or slow down a motor with PWM.",
        minutes: 55,
        words: ["analog", "adc", "pwm", "duty cycle", "dimmer", "potentiometer", "knob", "read_u16", "analogRead", "analogWrite", "resolution", "signal"],
        explain: [
          "The world isn't only on and off. A knob, a light sensor or a microphone gives you **any voltage in between**. That's an analog signal. A computer only knows numbers, so somebody has to translate.",
          "**In: the ADC.** The *analog to digital converter* measures a voltage and gives you a number. Only a few pins can do that: GP26, GP27 and GP28 on the Pico, A0 to A5 on the Uno.",
          "| | Lowest | Highest | Smallest step |\n|---|---|---|---|\n| Pico, `read_u16()` | 0 at 0 V | 65535 at 3.3 V | 0.8 mV |\n| Uno, `analogRead()` | 0 at 0 V | 1023 at 5 V | 4.9 mV |",
          "To get back to volts: `volts = number / 65535 * 3.3` on the Pico, and `volts = number * 5.0 / 1023` on the Uno.",
          "**Out: PWM.** A normal pin can't give you half of its voltage. But it can switch on and off very quickly. If it's on for half of the time, an LED looks half as bright, because your eye sees the average. A motor runs slower, because it's too heavy to follow. The trick is called **pulse width modulation**, and the part of the time it's on is the **duty cycle**.",
          "```\nled = PWM(Pin(15), freq=1000)   # 1000 times per second\nled.duty_u16(16384)             # on for a quarter of the time (65536 would be always)\n```",
          "On the Uno, `analogWrite(9, 64)` does the same, with numbers from 0 to 255. It works on the pins with a ~ sign.",
          "**One surprise:** half the duty cycle doesn't *look* like half the brightness. Your eye is very sensitive in the dark and much less in bright light. If a dimmer should feel even, square the value: 0.5 of the knob becomes `0.5 × 0.5 = 0.25` of the light."
        ],
        why: "Dimming, motor speed, servo positions, sound, chargers: nearly everything that isn't just on or off is made with PWM.",
        safety: "PWM doesn't lower the voltage. At every *on*, the full voltage arrives. A 3 V motor on 12 V with 25 % duty may run at the right speed, but its insulation and the transistor still get 12 V.",
        demo: {
          text: "This is what a pin does during 4 milliseconds. Change the duty cycle and the frequency, and watch the average.",
          explorer: {
            sliders: [
              { id: "duty", label: "Duty cycle", min: 0, max: 100, step: 5, value: 25, unit: "%" },
              { id: "speed", label: "Frequency", min: 250, max: 2000, step: 250, value: 1000, unit: "Hz" }
            ],
            chart: ({ duty, speed }) => {
              const length = 1000 / speed, points = [];
              for (let time = 0; time < 4 - 1e-9; time += length) if (duty === 100) points.push([time, 3.3]); else if (duty > 0) points.push([time, 0], [time, 3.3], [time + length * duty / 100, 3.3], [time + length * duty / 100, 0]); else points.push([time, 0]);
              points.push([4, duty === 100 ? 3.3 : 0]);
              return {
                x: { label: "Time", unit: "ms", max: 4 }, y: { label: "Voltage at the pin", unit: "V", max: 4 },
                lines: [{ name: "Pin", points }, { name: "Average", points: [[0, 3.3 * duty / 100], [4, 3.3 * duty / 100]] }], table: false
              };
            },
            reads: ({ duty, speed }) => [["Average voltage", MB.circuit.amount(3.3 * duty / 100, "V")], ["On, each time", MB.circuit.amount(duty / 100 / speed, "s")], ["Value for duty_u16", String(Math.round(duty / 100 * 65535))]],
            say: ({ duty }) => (duty === 0 ? "Always off." : duty === 100 ? "Always on. That's the same as `led.on()`." : `The pin is on for ${duty} % of the time. A motor would run as if it had about ${(3.3 * duty / 100).toFixed(1)} V.`)
          },
          notes: [
            "The height never changes. There's always 0 V or 3.3 V, and never anything else.",
            "The frequency doesn't change the average. It only has to be fast enough that nobody sees or hears it. For LEDs, 200 Hz or more is fine. Motors often whine below 20,000 Hz.",
            "For an LED, average means brightness. For a motor, it means speed."
          ]
        },
        practice: {
          text: "A knob at GP26, an LED at GP15. While the program runs, somebody turns the knob slowly from one end to the other.",
          kind: "python",
          files: {
            "main.py": code`
              from machine import Pin, ADC, PWM
              import time

              knob = ADC(26)
              led = PWM(Pin(15), freq=1000)

              while True:
                  value = knob.read_u16()       # 0 to 65535
                  print(value)
                  time.sleep(0.5)
            `
          },
          world: code`
            world.name(26, "Knob")
            world.name(15, "LED")
            world.volts(26, lambda t: min(3.3, 3.3 * t / 5))
            world.seconds(6)
          `,
          steps: [
            { task: "Run it. The numbers are hard to imagine. Print volts instead.", answer: "Divide by the biggest number, then multiply by the biggest voltage. `round(..., 2)` keeps two digits after the point.", code: "    volts = value / 65535 * 3.3\n    print(round(volts, 2), \"V\")" },
            { task: "Let the LED follow the knob.", answer: "Both use the same range from 0 to 65535, so you can pass the value on directly. Make the pause shorter, or the light moves in jumps.", code: "    led.duty_u16(value)\n    time.sleep(0.02)" },
            { task: "Turn it around: the more you turn, the darker it gets.", answer: "Subtract the value from the maximum.", code: "    led.duty_u16(65535 - value)" },
            { task: "Print a small bar instead of a number, so you can see the knob move.", answer: "In Python you can multiply a text by a number. That's a nice tool for finding faults: patterns are easier to see than numbers.", code: "    print(\"#\" * (value // 2000))" }
          ]
        },
        exercise: {
          kind: "python",
          task: ["Build a **dimmer that feels natural**. The knob is at GP26, the LED at GP15.", "1. Turn the value of the knob into a number from 0 to 1.\n2. Below 2 % of the way, the LED is completely off. Old knobs often don't reach zero.\n3. Everywhere else, the brightness is the **square** of the position: half way gives 25 % duty.\n4. Read the knob at least 20 times per second."],
          files: {
            "main.py": code`
              from machine import Pin, ADC, PWM
              import time

              knob = ADC(26)
              led = PWM(Pin(15), freq=1000)

              while True:
                  position = knob.read_u16()
                  led.duty_u16(position)
                  time.sleep(0.2)
            `
          },
          world: code`
            world.name(26, "Knob")
            world.name(15, "LED")
            world.volts(26, lambda t: min(3.3, 3.3 * t / 5))
            world.seconds(6)
          `,
          tests: code`
            def _light(volts):
                """What the LED does when the knob gives this voltage, in percent"""
                return board.run(lambda world: world.volts(26, volts)).value(15, 1) * 100

            def _expect(volts, right, margin):
                got = _light(volts)
                assert abs(got - right) <= margin, f"With {volts} V at the knob, the LED should have about {right} % duty. It has {got:.1f} %."

            def test_half():
                """Half way gives about 25 %"""
                _expect(1.65, 25, 1)

            def test_full():
                """All the way gives 100 %"""
                _expect(3.3, 100, 0.5)

            def test_low():
                """A quarter of the way gives about 6 %"""
                _expect(0.825, 6.25, 0.7)

            def test_off():
                """At 1 % the LED is completely off"""
                got = _light(0.033)
                assert got == 0, f"With 0.033 V the LED still has {got:.3f} % duty. It should be 0."

            def test_fast():
                """It reads the knob at least 20 times per second"""
                quick = board.run(lambda world: world.volts(26, lambda t: 0 if t < 1 else 3.3))
                first = [when for when, value in quick.changes(15) if value > 0.9]
                assert first and first[0] < 1.055, "The knob jumps to the end after 1 second, and the LED follows too late. Make the pause shorter."
          `,
          hints: [
            "`position = knob.read_u16() / 65535` gives you a number from 0 to 1. That makes the rest easy.",
            "The square is `position * position`. At the end, multiply by 65535 again, and turn it into a whole number with `int(...)`.",
            "For the dead zone: `if position < 0.02:` set `position = 0`, before you square it. And 20 times per second means a pause of 0.05 or less."
          ],
          solution: {
            "main.py": code`
              from machine import Pin, ADC, PWM
              import time

              knob = ADC(26)
              led = PWM(Pin(15), freq=1000)

              while True:
                  position = knob.read_u16() / 65535      # 0 to 1
                  if position < 0.02:                     # the knob is almost at zero
                      position = 0
                  brightness = position * position        # feels even to the eye
                  led.duty_u16(int(brightness * 65535))
                  time.sleep(0.02)
            `
          }
        },
        quiz: [
          { ask: "`read_u16()` on the Pico gives you 32768. About what voltage is at the pin?", options: [
            { text: "1.65 V", right: true, why: "It's half of 65535, so it's half of 3.3 V." },
            { text: "2.5 V", why: "That would be half of 5 V, but the Pico measures up to 3.3 V." },
            { text: "3.3 V", why: "That would be the highest number, 65535." }
          ] },
          { ask: "A pin has 3.3 V and a duty cycle of 10 %. What does a slow multimeter show?", options: [
            { text: "3.3 V, because that's the voltage of the pin", why: "Only an oscilloscope would show you the peaks of 3.3 V." },
            { text: "It jumps between 0 and 3.3 V", why: "The switching is far too fast for a multimeter." },
            { text: "About 0.33 V", right: true, why: "It shows the average, like your eye and a motor do." }
          ] },
          { ask: "Your LED flickers when you film it with a phone, but not when you look at it. What helps?", options: [
            { text: "A higher PWM frequency", right: true, why: "The camera takes pictures faster than your eye. With several thousand hertz, it can't see it either." },
            { text: "A higher duty cycle", why: "It gets brighter, but it still goes on and off at the same speed." },
            { text: "A smaller resistor", why: "That only changes the current, and could damage the LED." }
          ] }
        ],
        project: {
          title: "Mood light with three knobs",
          brief: ["Build a lamp that can shine in any color. An RGB LED is three LEDs in one case: red, green and blue. You mix them with three knobs, just like the pixels of your screen."],
          kind: "python",
          files: {
            "main.py": code`
              # Mood light. One color works already. The other two are up to you.
              from machine import ADC, PWM, Pin
              from time import sleep

              knob = ADC(26)
              red = PWM(Pin(13))
              red.freq(1000)

              while True:
                  value = knob.read_u16()       # 0 to 65535
                  red.duty_u16(value)
                  print("red", round(value / 65535 * 100), "%")
                  sleep(0.5)
            `,
            "world.py": code`
              # Three pretend knobs. The number is the voltage in the middle leg: 0 to 3.3
              world.volts(26, 3.0)                              # red: almost all the way up
              world.volts(27, 1.0)                              # green: a third
              world.volts(28, lambda t: min(3.3, 0.8 * t))      # blue: somebody turns it up slowly

              world.name(13, "Red")
              world.name(14, "Green")
              world.name(15, "Blue")
              world.seconds(5)
            `
          },
          parts: ["Raspberry Pi Pico", "RGB LED (common cathode), three resistors of 220 Ω", "Three knobs of 10 kΩ, for GP26, GP27 and GP28", "Something that spreads the light: a frosted jar, paper or a ping-pong ball"],
          simulate: "Press *Open code* in your project. In `world.py`, you turn the three pretend knobs. Wokwi has the Pico, the RGB LED and potentiometers too.",
          steps: [
            "Look up the datasheet of your LED. Which leg is the common one? What voltage does each color need?",
            "Calculate the three resistors for 3.3 V. Why is blue difficult?",
            "Program one color, test it, then add the others with a list or a function instead of copying.",
            "Use the squared brightness from the exercise and compare it with the simple version.",
            "Find the three values for a white that looks white. They won't be equal. Write them down.",
            "Extra: let the lamp change its color slowly by itself when all three knobs are at zero."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 4.5
      {
        id: "read-sensors",
        title: "From a sensor to a number you can trust",
        goal: "Turn raw values into degrees, calm the noise, and notice when a sensor is broken.",
        minutes: 60,
        words: ["sensor", "temperature", "tmp36", "ntc", "dht22", "average", "noise", "calibration", "hysteresis", "threshold", "plausibility"],
        explain: [
          "A sensor doesn't give you degrees. It gives you a voltage, and your program has to make sense of it.",
          "That always goes through the same steps:",
          circuit`
            box 0,0 3.4,1.8 "Raw value|0 to 65535"
            arrow 3.4,0.9 4.6,0.9
            box 4.6,0 3.4,1.8 "Volts|0 to 3.3"
            arrow 8,0.9 9.2,0.9
            box 9.2,0 3.4,1.8 "Physics|degrees, lux"
            arrow 12.6,0.9 13.8,0.9
            box 13.8,0 3.4,1.8 "Decision|too warm?"
          `,
          "We use the **TMP36**, a small temperature sensor with three legs: supply, output, ground. Its datasheet says: *0.5 V at 0 °C, and 10 mV more for each degree*. So the formula is `degrees = (volts − 0.5) × 100`. At 0.73 V, it's 23 °C.",
          "**Noise.** If you read a sensor ten times, you get ten slightly different numbers. The easiest cure is an **average**: read it 20 times, add everything up, divide by 20.",
          "**Is it possible at all?** A wire can break, and then your program reads nonsense. Check the voltage before you believe it. The TMP36 works from −40 to 125 °C, so it never gives less than 0.1 V or more than 1.75 V. Anything outside of that isn't a temperature. It's a fault, and your device has to say so.",
          "**Deciding with a noisy number.** *Switch the fan on above 28 degrees* sounds clear. But around 28.0, the noise makes the fan go on and off all the time. Engineers use **two limits**: on above 28, off below 26. In between, nothing changes. That's called **hysteresis**, and every fridge has it.",
          chart({
            title: "With two limits, the fan switches twice and not twenty times",
            x: { label: "Time", unit: "min", max: 20 }, y: { label: "Temperature", unit: "°C", min: 24, max: 30 },
            lines: [{ name: "Temperature", of: (x) => 27 - 2.3 * Math.cos(x / 20 * 2 * Math.PI) + 0.25 * Math.sin(x * 7) + 0.18 * Math.sin(x * 17) }],
            marks: [{ y: 28, name: "on" }, { y: 26, name: "off" }]
          }),
          "**Digital sensors** such as the DHT22 or the BME280 do the first steps themselves and send you finished numbers. They're comfortable, but the last two questions stay yours: is it plausible, and what do I decide?"
        ],
        why: "A thermostat that trusts a broken wire heats the house all night. Good devices know when they don't know.",
        safety: "If a wrong value could do harm, decide what the device does when its sensor fails. Usually that means: heater off, motor off, light on, and a clear signal for a person.",
        demo: {
          text: "A TMP36 at GP26, with the kind of noise a real one has. The program prints one single reading next to the average of 20.",
          kind: "python",
          files: {
            "main.py": code`
              from machine import ADC
              import time

              sensor = ADC(26)

              def read_volts():
                  return sensor.read_u16() / 65535 * 3.3

              def to_degrees(volts):
                  return (volts - 0.5) * 100          # from the datasheet of the TMP36

              while True:
                  single = to_degrees(read_volts())

                  total = 0
                  for n in range(20):                 # 20 readings
                      total = total + read_volts()
                      time.sleep(0.005)
                  average = to_degrees(total / 20)

                  print(f"one reading: {single:5.1f}    average: {average:5.1f}")
                  time.sleep(0.9)
            `
          },
          world: code`
            world.name(26, "TMP36")
            world.volts(26, lambda t: 0.724 + 0.012 * math.sin(t * 977) + 0.007 * math.sin(t * 2311))
            world.seconds(8)
          `,
          notes: [
            "The single readings jump by a degree or more, although the temperature doesn't change. The averages hardly move.",
            "`{average:5.1f}` is Python's way of saying: five places wide, one digit after the point. More digits would only pretend to be exact.",
            "The formula is in its own function. If you change to another sensor, you change one line."
          ]
        },
        practice: {
          text: "Now make it more robust. In this world, the sensor gets unplugged after 4 seconds.",
          kind: "python",
          files: {
            "main.py": code`
              from machine import ADC
              import time

              sensor = ADC(26)

              def read_volts():
                  total = 0
                  for n in range(20):
                      total = total + sensor.read_u16() / 65535 * 3.3
                      time.sleep(0.005)
                  return total / 20

              while True:
                  volts = read_volts()
                  degrees = (volts - 0.5) * 100
                  print(round(degrees, 1), "degrees")
                  time.sleep(0.9)
            `
          },
          world: code`
            world.name(26, "TMP36")
            world.volts(26, lambda t: 0.74 + 0.006 * math.sin(t * 977) if t < 4 else 0.01)
            world.seconds(8)
          `,
          steps: [
            { task: "Run it. What does it say after 4 seconds, and why is that dangerous?", answer: "−49 degrees. A heater would now run at full power. The number looks like a temperature, but it's only a broken wire." },
            { task: "Check the voltage first, and print a warning instead of a wrong number.", answer: "The limits come from the datasheet: 0.1 V and 1.75 V.", code: "    if volts < 0.1 or volts > 1.75:\n        print(\"Sensor fault\")\n    else:\n        degrees = (volts - 0.5) * 100\n        print(round(degrees, 1), \"degrees\")" },
            { task: "A good thermometer next to your sensor shows 22.8, and your program says 24. Correct it.", answer: "That's a calibration. Give the difference a name and write down where it comes from.", code: "OFFSET = -1.2      # compared with the kitchen thermometer\n\ndegrees = (volts - 0.5) * 100 + OFFSET" },
            { task: "A fan should go on above 28 degrees and off below 26. Write that as a sentence for the program.", answer: "Between the two limits, neither of the lines is true, so nothing changes. That's the whole trick.", code: "        if degrees > 28:\n            fan.on()\n        elif degrees < 26:\n            fan.off()" }
          ]
        },
        exercise: {
          kind: "python",
          task: ["Program a **fan control** that can be trusted. The TMP36 is at GP26, the fan (with its transistor) at GP16.", "- The fan goes **on above 28 °C** and **off below 26 °C**. In between, it stays as it is.\n- Use the average of at least 10 readings.\n- If the voltage is below 0.1 V or above 1.75 V, the sensor is broken. Then the fan goes **on**, to be safe, and the program prints `Sensor fault`.\n- Check at least once per second."],
          files: {
            "main.py": code`
              from machine import ADC, Pin
              import time

              sensor = ADC(26)
              fan = Pin(16, Pin.OUT)

              def read_volts():
                  return sensor.read_u16() / 65535 * 3.3      # only one reading so far

              while True:
                  degrees = (read_volts() - 0.5) * 100
                  if degrees > 28:
                      fan.on()
                  else:
                      fan.off()
                  time.sleep(0.5)
            `
          },
          world: code`
            world.name(26, "TMP36")
            world.name(16, "Fan")
            world.volts(26, lambda t: 0.5 + 0.01 * (27 - 3 * math.cos(t / 20 * 2 * math.pi)) + 0.004 * math.sin(t * 977))
            world.seconds(22)
          `,
          tests: code`
            import math

            def _fan(degrees, noise=0, seconds=6):
                return board.run(lambda world: (world.volts(26, lambda t: 0.5 + 0.01 * (degrees(t) if callable(degrees) else degrees) + noise * math.sin(t * 977)), world.seconds(seconds)))

            def test_cool():
                """At 24 degrees the fan is off"""
                assert not _fan(24).value(16, 5), "It's cool, but the fan is running."

            def test_warm():
                """At 30 degrees the fan is on"""
                assert _fan(30).value(16, 3), "It's warm, but the fan isn't running."

            def test_between():
                """From 30 down to 27 degrees it stays on, and at 25 it goes off"""
                run = _fan(lambda t: 30 if t < 3 else 27 if t < 6 else 25, seconds=9)
                assert run.value(16, 5.5), "At 27 degrees the fan should stay on, because it was on before."
                assert not run.value(16, 8.5), "At 25 degrees it should be off."

            def test_not_early():
                """From 24 up to 27 degrees it stays off"""
                assert not _fan(lambda t: 24 if t < 2 else 27).value(16, 5.5), "It only goes on above 28 degrees."

            def test_noise():
                """Noise around the limit doesn't make it switch all the time"""
                run = _fan(28, noise=0.006, seconds=12)
                assert len(run.changes(16)) <= 3, f"The fan switched {len(run.changes(16)) - 1} times in 12 seconds."

            def test_unplugged():
                """A broken wire: the fan is on, and it says Sensor fault"""
                run = board.run(lambda world: (world.volts(26, 0), world.seconds(4)))
                assert run.value(16, 3), "Without a sensor, the fan should run to be safe."
                assert "Sensor fault" in run.output, "Print: Sensor fault"

            def test_short():
                """The same with a short circuit to 3.3 V"""
                run = board.run(lambda world: (world.volts(26, 3.3), world.seconds(4)))
                assert run.value(16, 3) and "Sensor fault" in run.output, "3.3 V isn't a temperature either."

            def test_average():
                """It takes the average of several readings"""
                spikes = board.run(lambda world: (world.volts(26, lambda t: 0.75 if math.sin(t * 977) < 0.93 else 0.85), world.seconds(8)))
                assert not spikes.value(16, 7.5) and len(spikes.changes(16)) <= 2, "Short spikes switch the fan. Take the average of at least 10 readings."
          `,
          hints: [
            "Take the function `read_volts` from the practice. It already does the average.",
            "Decide in this order: first check whether the sensor is broken, then whether it's above 28, then whether it's below 26. Use `if`, `elif`, `elif`.",
            "There's no `else` at the end. Between 26 and 28 degrees, your program does nothing, and the fan keeps its state."
          ],
          solution: {
            "main.py": code`
              from machine import ADC, Pin
              import time

              sensor = ADC(26)
              fan = Pin(16, Pin.OUT)

              def read_volts():
                  total = 0
                  for n in range(20):                       # the average calms the noise
                      total = total + sensor.read_u16() / 65535 * 3.3
                      time.sleep(0.005)
                  return total / 20

              while True:
                  volts = read_volts()
                  degrees = (volts - 0.5) * 100
                  if volts < 0.1 or volts > 1.75:           # that can't be a temperature
                      print("Sensor fault")
                      fan.on()
                  elif degrees > 28:
                      fan.on()
                  elif degrees < 26:
                      fan.off()
                  time.sleep(0.5)
            `
          }
        },
        quiz: [
          { ask: "Your device shows −50 °C in the living room. What's the best reaction of the program?", options: [
            { text: "Show it, because the sensor knows best", why: "A sensor doesn't know anything. Your program has to check whether the value is possible." },
            { text: "Report a sensor fault and go into a safe state", right: true, why: "The value is outside of what's possible, so there's a fault and not a temperature." },
            { text: "Show 20 °C instead, because that's normal", why: "That hides the fault. Somebody would rely on a number that you invented." }
          ] },
          { ask: "A thermostat clicks on and off every second. What's missing?", options: [
            { text: "Hysteresis, so two limits instead of one", right: true, why: "The distance between the limits has to be bigger than the noise." },
            { text: "A faster microcontroller", why: "It would click even faster." },
            { text: "A sensor with more digits", why: "More digits show the noise even better." }
          ] },
          { ask: "Does the average of 20 readings correct a sensor that always shows 2 degrees too much?", options: [
            { text: "Yes, that's what averages are for", why: "An average only removes errors that go up *and* down." },
            { text: "Only if you take 100 readings", why: "A hundred readings that are all 2 degrees too high have an average that's 2 degrees too high." },
            { text: "No, for that you need a calibration", right: true, why: "The average helps against noise. A constant error has to be measured once and subtracted." }
          ] }
        ],
        project: {
          title: "Calibrate a thermometer",
          brief: ["Build a thermometer that you can really trust, and find out how good it is. In the end you can say: *it's accurate to half a degree*, and prove it."],
          kind: "python",
          files: {
            "main.py": code`
              # A thermometer that isn't calibrated yet
              from machine import ADC
              from time import sleep

              sensor = ADC(26)

              def degrees():
                  volts = sensor.read_u16() * 3.3 / 65535
                  return (volts - 0.5) * 100        # the formula from the datasheet of the TMP36

              while True:
                  print(round(degrees(), 1), "degrees")
                  sleep(1)
            `,
            "world.py": code`
              # A pretend thermometer. Like many real ones, it's a bit off.
              REAL = 0          # the real temperature: 0 for ice water, 35 for lukewarm water

              world.seconds(5)
              world.volts(26, 0.5 + (REAL * 1.03 + 1.5) / 100)
            `
          },
          parts: ["Raspberry Pi Pico", "TMP36 (check that it isn't a 2N2222, they look alike)", "A thermometer you trust", "A capacitor of 100 nF between the supply legs of the sensor", "A small plastic bag, to keep the sensor dry"],
          simulate: "Press *Open code* in your project. In `world.py`, you set the real temperature. The pretend sensor is a bit off, and you correct it with two known temperatures.",
          safety: "Never dip the sensor into water without a cover. For the warm point, use lukewarm water from the tap, not boiling water.",
          steps: [
            "Look at the pinout twice before you connect it. If plus and ground are swapped, a TMP36 gets very hot.",
            "Program it with the average and the fault check.",
            "Compare it at two temperatures: ice water (0 °C) and lukewarm water, with the sensor in the bag. Wait three minutes each time.",
            "Work out the correction. Is the error the same at both temperatures? If not, you need `degrees = a × value + b`.",
            "Test the corrected version at a third temperature that you didn't use for the calculation.",
            "Write down: range, accuracy, how long it needs to follow a change. That's the beginning of your own datasheet."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 4.6
      {
        id: "drive-loads",
        title: "Weak pins, strong loads",
        goal: "Control motors, pumps and light strips with a pin that can hardly light an LED.",
        minutes: 60,
        words: ["motor", "mosfet", "transistor", "driver", "load", "relay", "flyback diode", "common ground", "power supply", "stall current", "fan", "pump"],
        explain: [
          "A pin gives you a signal, not power. 12 mA from a Pico, 20 mA from an Uno. A small motor takes 200 mA while it's running, and five times as much at the moment it starts. If you connect it directly, the best thing that can happen is nothing.",
          "The rule for everything stronger than an LED: **the pin gives the order, and a transistor does the work.** The power comes from its own supply.",
          circuit`
            title The four helpers: gate resistor, pull-down, flyback diode, common ground
            chip 0,2 4,5 U1 "Board" right=9:2,GND:4
            resistor 5,4 9,4 R1 220
            nmos 9.5,4 10.5,3 10.5,5 Q1 power
            wire 9,4 9.5,4
            resistor 7,6 9,6 R2 10k show="10 kΩ" below
            wire 9,6 9,4
            wire 7,6 5,6
            wire 10.5,5 10.5,7.5
            wire 6,6 6,7.5 15.5,7.5
            battery 15.5,0 15.5,7.5 B1 6V
            wire 15.5,0 10.5,0
            motor 10.5,0 10.5,3 M1
            diode 13,3 13,0 D1
            wire 10.5,3 13,3
          `,
          "- **R1 (220 Ω)** protects the pin from the short gulp of current that the gate takes.\n- **R2 (10 kΩ)** keeps the motor off while the board is starting and its pins aren't set yet.\n- **D1** catches the voltage spike of the coil. Without it, Q1 dies sooner or later.\n- **Common ground:** the minus of the motor supply and the GND of the board are connected. Without that wire, the signal has no way back, and nothing works. It's the most common mistake of all.",
          "**How strong does everything have to be?** Look for the **stall current** in the datasheet of the motor. That's what it takes when it's blocked, and also at every start. The transistor, the wires and the supply have to survive it.",
          "| Load | Typical current | Driver |\n|---|---|---|\n| LED | 10 mA | pin with a resistor |\n| Buzzer, small relay | 30 to 80 mA | small transistor (2N2222) |\n| Small motor, pump, light strip | 0.2 to 2 A | logic level MOSFET |\n| Motor that has to go in both directions | 0.2 to 2 A | driver chip, see [Motors and the chips that drive them](#/lesson/electronics/motors-drivers) |",
          "**Why not power the motor from the board?** The motor pulls the voltage down when it starts. The microcontroller then restarts, and your program begins again. A device that restarts whenever the motor moves almost always has this problem."
        ],
        why: "Everything that moves, heats or shines brightly needs a driver. This one circuit works for thousands of projects. You only change the load.",
        safety: ["A motor supply can deliver several amperes. Check for short circuits before you connect it, and use a fuse near the battery.", "Keep fingers, hair and sleeves away from moving parts. A motor can start at any time while you're programming. Only use low voltages here, up to 12 V. For anything at the wall outlet, buy a finished, certified switch."],
        demo: {
          text: "S1 stands for the pin of the board. Close it, and compare the current of the pin with the current of the motor. Then try a stronger motor.",
          bench: {
            circuit: code`
              rail 0,2 V1 5V "pin on"
              switch 0,2 0,5 S1 open
              resistor 0,5 5,5 R1 220
              resistor 5,5 5,8 R2 10k
              nmos 5.5,5 6.5,4 6.5,6 Q1 power
              wire 5,5 5.5,5
              wire 6.5,6 6.5,8
              ground 5.75,8
              wire 5,8 12.5,8
              battery 12.5,0 12.5,8 B1 6V
              wire 6.5,0 12.5,0
              motor 6.5,0 6.5,4 M1 20
              diode 9.5,4 9.5,0 D1
              wire 6.5,4 9.5,4
            `,
            controls: [{ part: "M1", label: "Motor", options: [["60", "Tiny fan (60 Ω)"], ["20", "Small motor (20 Ω)"], ["6", "Small motor, blocked (6 Ω)"]] }],
            start: { M1: "20", S1: "closed" },
            reads: [["Current from the pin", (c) => c.amps("R1"), "A"], ["Current through the motor", (c) => c.amps("M1"), "A"], ["Heat in Q1", (c) => c.watts("Q1"), "W"]]
          },
          notes: [
            "The pin gives half a milliampere, and most of that only goes through R2. The motor gets hundreds of times as much.",
            "The blocked motor takes three times as much as the running one. That's the number you design for.",
            "Q1 stays cool, because a MOSFET that's completely open has almost no resistance."
          ]
        },
        practice: {
          text: "Plan the driver for a small water pump: 5 V, 220 mA while it's running, 900 mA when it's blocked. An Uno controls it.",
          steps: [
            { task: "Can the 5V pin of the Uno supply the pump, if the board gets its power by USB?", answer: "Better not. A USB port gives about 500 mA for everything, and the pump takes more than that at the start. Use a separate 5 V supply." },
            { task: "Which current does the transistor have to survive? Is a 2N2222 with 600 mA enough?", answer: "900 mA, because a stone in the pump can block it. The 2N2222 isn't enough. Take a logic level MOSFET made for several amperes." },
            { task: "The MOSFET has 0.05 Ω when it's open. How much heat does it make with 220 mA, and with 900 mA?", answer: "`P = R × I²`. That's `0.05 × 0.22² = 0.0024 W`, and `0.05 × 0.9² = 0.04 W`. It'll never even get warm." },
            { task: "You've built everything, and the pump doesn't run. The gate gets 5 V when it should. Which wire do you check first?", answer: "The common ground between the Uno and the pump supply. The gate needs its 5 V *against the source* of the MOSFET. If the grounds aren't connected, nobody knows what 5 V means." },
            { task: "It runs, but the Uno restarts each time the pump starts. What could be the reason?", answer: "Both still share a supply that's too weak, or the thin wires of the breadboard carry the pump current too. Give the pump its own wires straight from the supply, and put a big capacitor (470 µF) next to it." }
          ]
        },
        exercise: {
          kind: "arduino",
          task: ["Program the **speed control of a desk fan**. The knob is at A0, and the MOSFET of the motor is at pin 9.", "- Below 10 % of the knob (a value under 102), the fan is off.\n- Above that, the PWM value goes from **80** to **255**. Below 80, the motor would only hum and not turn.\n- When the fan starts, it first gets full power (255) for 300 milliseconds, so it starts reliably. Then it goes to its speed.", "The function `map(value, 102, 1023, 80, 255)` turns one range into another."],
          files: {
            "sketch.ino": code`
              const int KNOB = A0;
              const int MOTOR = 9;
              bool running = false;       // is the fan turning?

              void setup() {
                pinMode(MOTOR, OUTPUT);
              }

              void loop() {
                int value = analogRead(KNOB);      // 0 to 1023
                analogWrite(MOTOR, value / 4);     // simple, but the fan hums when the knob is low
                delay(20);
              }
            `
          },
          world: "world.name(\"A0\", \"Knob\"); world.name(9, \"Motor\"); world.volts(\"A0\", (t) => (t < 1 ? 0.2 : t < 4 ? 1.5 : t < 7 ? 5 : 0)); world.seconds(9);",
          tests: code`
            const at = (volts, t = 2) => Math.round(board.run((world) => { world.volts("A0", volts); world.seconds(3); }).value(9, t) * 255);
            test("Below 10 % the fan is off", () => {
              equal(at(0), 0);
              equal(at(0.4), 0);
            });
            test("At the end of the knob it runs at full speed", () => check(at(5) >= 254, "With 5 V at the knob, the motor gets " + at(5) + " and not 255."));
            test("Half way gives about 158", () => check(Math.abs(at(2.5) - 158) <= 4, "With 2.5 V at the knob, the motor gets " + at(2.5) + "."));
            test("It never runs below 80", () => check(at(0.55) >= 80 && at(0.55) < 90, "Just above 10 %, the motor gets " + at(0.55) + ". It should be a little more than 80."));
            test("It starts with full power for 0.3 seconds", () => {
              const run = board.run((world) => { world.volts("A0", (t) => (t < 1 ? 0 : 1)); world.seconds(3); });
              check(run.value(9, 1.15) > 0.99, "0.15 seconds after the start, the motor should get 255.");
              check(run.value(9, 1.6) < 0.5, "After the kick, it should go down to its normal speed.");
            });
            test("The kick comes only at the start, not when the speed changes", () => {
              const run = board.run((world) => { world.volts("A0", (t) => (t < 2 ? 1 : 1.5)); world.seconds(4); });
              check(run.highTime(9, 2, 4) < 1.1, "The fan was already running, so there shouldn't be another kick.");
            });
          `,
          hints: [
            "Three cases: the knob is below 102, or the fan is off and has to start, or it's already running.",
            "For the start: `if (!running)`, then `analogWrite(MOTOR, 255);`, `delay(300);` and `running = true;`.",
            "When the knob is below 102, set the motor to 0 and `running = false;`. Otherwise the next start has no kick."
          ],
          solution: {
            "sketch.ino": code`
              const int KNOB = A0;
              const int MOTOR = 9;
              bool running = false;       // is the fan turning?

              void setup() {
                pinMode(MOTOR, OUTPUT);
              }

              void loop() {
                int value = analogRead(KNOB);          // 0 to 1023
                if (value < 102) {                     // below 10 %: off
                  analogWrite(MOTOR, 0);
                  running = false;
                } else {
                  if (!running) {                      // it stands still, so give it a kick
                    analogWrite(MOTOR, 255);
                    delay(300);
                    running = true;
                  }
                  analogWrite(MOTOR, map(value, 102, 1023, 80, 255));
                }
                delay(20);
              }
            `
          }
        },
        quiz: [
          { ask: "Your motor has its own battery, and the board has USB. What do you have to connect?", options: [
            { text: "Both plus poles", why: "Never do that. Two different voltages would push current into each other." },
            { text: "Nothing, that's why there are two supplies", why: "Then the signal from the pin has no way back." },
            { text: "Both minus poles", right: true, why: "The common ground is what all voltages are measured against." }
          ] },
          { ask: "A motor takes 150 mA. In its datasheet you read: *stall current 1.2 A*. Which transistor do you choose?", options: [
            { text: "One for more than 1.2 A", right: true, why: "At every start, and whenever it's blocked, the motor takes that much." },
            { text: "One for 200 mA, because 150 mA is normal", why: "It'd die at the first start or a little later." },
            { text: "One for exactly 150 mA", why: "Never choose a part without a margin, and here it would be far too small." }
          ] },
          { ask: "While the board is starting, the motor turns for a moment. What's missing?", options: [
            { text: "The flyback diode", why: "It protects the transistor when switching off. It has nothing to do with the start." },
            { text: "The pull-down resistor at the gate", right: true, why: "While the board is starting, its pins are floating. R2 keeps the gate at 0 V." },
            { text: "A faster board", why: "Even a fast board needs a moment to start." }
          ] }
        ],
        project: {
          title: "Desk fan with a brain",
          brief: ["Build a fan for your desk with a speed knob. You combine a program, a driver and something that moves. It's the first project where a mistake can make parts hot, so test it in blocks."],
          kind: "arduino",
          parts: ["Arduino Uno or Pico", "Small DC motor (3 to 6 V) with a propeller that has soft blades, or a 5 V fan", "Logic level MOSFET, 220 Ω, 10 kΩ, diode 1N4007", "Knob of 10 kΩ", "Separate supply for the motor, for example three AA cells", "Capacitor of 470 µF next to the motor"],
          simulate: "Tinkercad has motors, MOSFETs and an Uno. It also shows you the current of the motor.",
          safety: "Fix the motor before you start it. Wear glasses when the propeller turns for the first time. Pull out the battery before you change a wire.",
          steps: [
            "Look up the data of your motor, above all the stall current. If you can't find it, measure the resistance of the motor and calculate it.",
            "Build the driver without the board. Connect the gate to plus with a wire: the motor runs. To minus: it stops.",
            "Then connect the board, with the common ground, and test it with a simple on and off.",
            "Load the program from the exercise and find the lowest value at which your motor still turns.",
            "Touch the MOSFET after five minutes. Is it as cool as you calculated?",
            "Block the fan for one second with a pencil. What do the current and the board do?",
            "Extra: add the temperature sensor from [the last lesson](#/lesson/electronics/read-sensors), so the fan starts by itself."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 4.7
      {
        id: "no-delay",
        title: "Do several things at once",
        goal: "Let one program blink, measure and react to a button at the same time.",
        minutes: 75,
        words: ["millis", "delay", "multitasking", "non-blocking", "timer", "interval", "loop", "temperature monitor", "alarm", "logger"],
        explain: [
          "`delay(2000)` means: for two seconds, do nothing at all. During that time, the board is blind and deaf. It doesn't notice a button, and it can't blink another LED. For a small test that's fine. For a device it isn't.",
          "Think of cooking. Nobody stands in front of the oven for 30 minutes and does nothing. You look at the clock, remember when you started, and chop vegetables. From time to time you check: are the 30 minutes over?",
          "The clock of the Arduino is `millis()`. It tells you how many milliseconds have passed since the start. With it, the pattern looks like this:",
          "```\nunsigned long lastBlink = 0;          // when did it happen the last time?\n\nvoid loop() {\n  if (millis() - lastBlink >= 500) {  // have 500 ms passed since then?\n    lastBlink = millis();             // remember the new time\n    digitalWrite(LED, !digitalRead(LED));\n  }\n  // the program goes on right away and can do other things\n}\n```",
          "The loop now runs thousands of times per second. Nearly every time, the answer is *not yet*, and it goes on. **Each task gets its own `last` variable and its own interval.** That way, one small processor does ten things, and it looks as if they all happened at once.",
          "**Two details that matter.** Use `unsigned long` for times, because an `int` is full after 32 seconds. And always write `millis() - last >= interval`, never `millis() >= last + interval`. After about 50 days, the clock starts again at 0. The first version survives that, and the second one doesn't.",
          "**Keep it tidy.** Write one function for each task, and call them all in the loop. Then `loop()` reads like a table of contents:",
          "```\nvoid loop() {\n  heartbeat();\n  measure();\n  checkButton();\n}\n```",
          "On the Pico it's the same idea, with `time.ticks_ms()` and `time.ticks_diff(now, last)`."
        ],
        why: "This is the step from a demo to a device. Your phone, a washing machine and a robot all work this way: look at everything quickly, never wait.",
        demo: {
          text: "Two LEDs blink in different rhythms, and a third one follows the button at once. With `delay`, that would be nearly impossible.",
          kind: "arduino",
          files: {
            "sketch.ino": code`
              const int FAST = 12, SLOW = 13, LAMP = 8, BUTTON = 2;

              unsigned long lastFast = 0;       // each task remembers its own time
              unsigned long lastSlow = 0;

              void setup() {
                pinMode(FAST, OUTPUT);
                pinMode(SLOW, OUTPUT);
                pinMode(LAMP, OUTPUT);
                pinMode(BUTTON, INPUT_PULLUP);
              }

              void loop() {
                unsigned long now = millis();

                if (now - lastFast >= 200) {                 // task 1: every 0.2 seconds
                  lastFast = now;
                  digitalWrite(FAST, !digitalRead(FAST));    // turn it around
                }
                if (now - lastSlow >= 700) {                 // task 2: every 0.7 seconds
                  lastSlow = now;
                  digitalWrite(SLOW, !digitalRead(SLOW));
                }
                digitalWrite(LAMP, !digitalRead(BUTTON));    // task 3: always. Pressed is LOW, so turn it around.
              }
            `
          },
          world: "world.name(12, \"Fast LED\"); world.name(13, \"Slow LED\"); world.name(8, \"Lamp\"); world.name(2, \"Button\"); world.press(2, [1.1, 1.6], [3.05, 3.15]); world.seconds(5);",
          notes: [
            "There isn't a single `delay` in it. The loop runs around a hundred thousand times in these 5 seconds.",
            "The lamp follows the button immediately, also for the short press at 3 seconds. With delays of 200 and 700 ms, that one would often get lost.",
            "The two rhythms don't disturb each other, although they never fit together."
          ]
        },
        practice: {
          text: "This program measures the temperature every 2 seconds, and a button should switch the light. But the button hardly ever works. Repair it.",
          kind: "arduino",
          files: {
            "sketch.ino": code`
              const int SENSOR = A0, BUTTON = 2, LIGHT = 8;

              void setup() {
                pinMode(BUTTON, INPUT_PULLUP);
                pinMode(LIGHT, OUTPUT);
                Serial.begin(9600);
              }

              void loop() {
                float volts = analogRead(SENSOR) * 5.0 / 1023;
                Serial.println((volts - 0.5) * 100, 1);      // TMP36, one digit after the point
                delay(2000);

                digitalWrite(LIGHT, !digitalRead(BUTTON));
              }
            `
          },
          world: "world.name(\"A0\", \"TMP36\"); world.name(2, \"Button\"); world.name(8, \"Light\"); world.volts(\"A0\", (t) => 0.71 + t * 0.002); world.press(2, [1, 1.5], [4.5, 5]); world.seconds(9);",
          steps: [
            { task: "Run it and look at the recording. When does the light react?", answer: "Not at all. The program looks at the button only once every 2 seconds, and at that moment nobody presses it." },
            { task: "Create a variable that remembers when it measured last.", answer: "Above `setup()`, so it survives from one round to the next.", code: "unsigned long lastMeasured = 0;" },
            { task: "Replace the `delay` by a question.", answer: "The two lines for measuring go inside. The `delay` disappears.", code: "  if (millis() - lastMeasured >= 2000) {\n    lastMeasured = millis();\n    float volts = analogRead(SENSOR) * 5.0 / 1023;\n    Serial.println((volts - 0.5) * 100, 1);\n  }" },
            { task: "Run it again. What has changed?", answer: "The light follows the button at once. And the temperature still comes every 2 seconds, starting after the first 2 seconds." },
            { task: "Why does the first value come only after 2 seconds, and how could you change that?", answer: "`lastMeasured` starts at 0, so 2 seconds have to pass first. You could call the measurement once in `setup()`. A function `measure()` makes that easy." }
          ]
        },
        exercise: {
          kind: "arduino",
          task: ["This is the heart of a temperature monitor. Three tasks have to run side by side, **without `delay`**:", "1. **Heartbeat:** the LED at pin 13 changes every 500 ms, so you can see that the program is alive.\n2. **Measuring:** every 2 seconds it prints the temperature with one digit, for example `23.4`. The function for that is finished.\n3. **Highest value:** when the button at pin 2 is pressed, it prints `max 25.1` at once, with the highest temperature that was measured so far. One press, one line. The button doesn't bounce this time."],
          files: {
            "sketch.ino": code`
              const int SENSOR = A0, BUTTON = 2, HEARTBEAT = 13;
              float highest = -100;                // every real value is higher
              int lastButton = HIGH;

              float readTemperature() {
                float volts = analogRead(SENSOR) * 5.0 / 1023;
                return (volts - 0.5) * 100;
              }

              void setup() {
                pinMode(BUTTON, INPUT_PULLUP);
                pinMode(HEARTBEAT, OUTPUT);
                Serial.begin(9600);
              }

              void loop() {
                float temperature = readTemperature();
                Serial.println(temperature, 1);
                digitalWrite(HEARTBEAT, !digitalRead(HEARTBEAT));
                delay(2000);
              }
            `
          },
          world: "world.name(\"A0\", \"TMP36\"); world.name(2, \"Button\"); world.name(13, \"Heartbeat\"); world.volts(\"A0\", (t) => 0.5 + 0.01 * (24 + 6 * Math.sin(t / 12 * 2 * Math.PI))); world.press(2, [5.2, 5.6], [9.3, 9.35]); world.seconds(11);",
          tests: code`
            const numbers = (lines) => lines.filter((line) => /^-?[0-9.]+$/.test(line)).map(Number);
            test("The heartbeat changes every 500 ms", () => {
              const changes = board.changes(13).slice(1).map(([t]) => t);
              check(changes.length >= 18, "In 11 seconds, pin 13 should change about 21 times. It changed " + changes.length + " times.");
              check(changes.every((t, i) => !i || Math.abs(t - changes[i - 1] - 0.5) < 0.03), "The heartbeat isn't even.");
            });
            test("A temperature comes every 2 seconds", () => {
              const count = numbers(board.lines).length;
              check(count >= 5 && count <= 6, "In 11 seconds, I expect 5 or 6 temperatures, and I see " + count + ".");
            });
            test("The button prints the highest value, once per press", () => {
              const max = board.lines.filter((line) => line.startsWith("max"));
              equal(max.length, 2);
              const before = board.lines.slice(0, board.lines.indexOf(max[0])).filter((line) => !line.startsWith("max"));
              check(Math.abs(Number(max[0].slice(4)) - Math.max(...numbers(before))) < 0.11, "The first press shows " + max[0] + ", but the highest value until then was " + Math.max(...numbers(before)) + ".");
            });
            test("Even a very short press is noticed", () => {
              const run = board.run((world) => { world.press(2, [3.61, 3.64]); world.seconds(5); });
              equal(run.lines.filter((line) => line.startsWith("max")).length, 1);
            });
            test("There's no delay in the loop", () => check(!/delay\s*\(\s*\d{3,}/.test(program.source), "A long delay makes the board blind. Use millis() instead."));
          `,
          hints: [
            "You need two variables of the type `unsigned long`: one for the heartbeat, one for measuring. Each task gets its own `if (millis() - last... >= ...)`.",
            "When you measure, also check: `if (temperature > highest) highest = temperature;`.",
            "For the button, compare with the last round: `int now = digitalRead(BUTTON);`, then `if (now == LOW && lastButton == HIGH)`. Print with `Serial.print(\"max \"); Serial.println(highest, 1);` and end with `lastButton = now;`."
          ],
          solution: {
            "sketch.ino": code`
              const int SENSOR = A0, BUTTON = 2, HEARTBEAT = 13;
              float highest = -100;
              int lastButton = HIGH;
              unsigned long lastBeat = 0;          // each task has its own time
              unsigned long lastMeasured = 0;

              float readTemperature() {
                float volts = analogRead(SENSOR) * 5.0 / 1023;
                return (volts - 0.5) * 100;
              }

              void setup() {
                pinMode(BUTTON, INPUT_PULLUP);
                pinMode(HEARTBEAT, OUTPUT);
                Serial.begin(9600);
              }

              void heartbeat() {
                if (millis() - lastBeat >= 500) {
                  lastBeat = millis();
                  digitalWrite(HEARTBEAT, !digitalRead(HEARTBEAT));
                }
              }

              void measure() {
                if (millis() - lastMeasured >= 2000) {
                  lastMeasured = millis();
                  float temperature = readTemperature();
                  if (temperature > highest) highest = temperature;
                  Serial.println(temperature, 1);
                }
              }

              void checkButton() {
                int now = digitalRead(BUTTON);
                if (now == LOW && lastButton == HIGH) {    // just pressed
                  Serial.print("max ");
                  Serial.println(highest, 1);
                }
                lastButton = now;
              }

              void loop() {
                heartbeat();
                measure();
                checkButton();
              }
            `
          }
        },
        quiz: [
          { ask: "Your program has a `delay(1000)`. Somebody presses a button for 0.2 seconds. What happens?", options: [
            { text: "The press waits until the delay is over", why: "Nobody writes it down. When the program looks again, the button is already released." },
            { text: "It often gets lost", right: true, why: "During the delay, the program doesn't look. It only works if you're lucky." },
            { text: "The delay ends early", why: "A delay doesn't care about buttons." }
          ] },
          { ask: "Why `millis() - last >= 500` and not `millis() >= last + 500`?", options: [
            { text: "Because the first version also works when the clock starts again at 0", right: true, why: "With unsigned numbers, the difference is still right, even across the jump after 50 days." },
            { text: "Because it's shorter", why: "It's shorter by a hair, but that's not the point." },
            { text: "There's no difference", why: "On most days that's true. After about 50 days, the second version goes wrong." }
          ] },
          { ask: "Which program structure fits a device with a display, two buttons and a sensor?", options: [
            { text: "A loop that handles one thing completely, then the next one, with pauses", why: "During each pause, everything else stands still." },
            { text: "Four separate programs", why: "A small microcontroller runs one program." },
            { text: "Four short functions that are called in every round and never wait", right: true, why: "Each one checks whether there's something to do, and gives the others their turn right away." }
          ] }
        ],
        project: {
          title: "Temperature monitoring device",
          brief: [
            "Build a device that watches over something: your room, a fish tank, a fridge, a greenhouse or a server. It measures all the time, remembers the extremes, and calls for help when something's wrong.",
            "The starter program already measures and prints. Everything else is up to you, one step at a time. The recording under the program shows you whether it does what it should."
          ],
          kind: "arduino",
          files: {
            "sketch.ino": code`
              // Temperature monitor. Build it step by step, and test it after every step.
              const int SENSOR = A0;        // TMP36
              const int ALARM = 8;          // red LED or buzzer
              const int HEARTBEAT = 13;     // shows that the program is alive
              const int BUTTON = 2;         // prints the highest and lowest value

              unsigned long lastMeasured = 0;

              // The average of 10 readings, in degrees
              float readTemperature() {
                long total = 0;
                for (int i = 0; i < 10; i++) total += analogRead(SENSOR);
                float volts = total / 10.0 * 5.0 / 1023;
                return (volts - 0.5) * 100;
              }

              void setup() {
                pinMode(ALARM, OUTPUT);
                pinMode(HEARTBEAT, OUTPUT);
                pinMode(BUTTON, INPUT_PULLUP);
                Serial.begin(9600);
              }

              void measure() {
                if (millis() - lastMeasured >= 2000) {
                  lastMeasured = millis();
                  float temperature = readTemperature();
                  Serial.println(temperature, 1);
                  // Step 1: remember the highest and the lowest value
                  // Step 2: alarm on above 30 degrees, off again below 28
                  // Step 3: what if the sensor is unplugged?
                }
              }

              void loop() {
                measure();
                // Step 4: the heartbeat
                // Step 5: the button
              }
            `,
            "world.js": code`
              // This is what's connected to the pretend Uno. Change it to test your device.
              world.seconds(50);
              world.name("A0", "Sensor");
              world.name(2, "Button");
              world.name(8, "Alarm");
              world.name(13, "Heartbeat");

              // 22 degrees at the beginning, 33 degrees after 20 seconds, unplugged after 44 seconds
              world.volts("A0", (t) => (t > 44 ? 0 : 0.5 + 0.01 * (27.5 - 5.5 * Math.cos(t / 20 * Math.PI))));
              world.press(2, [30, 30.3], [41, 41.2], { bounce: true });
            `
          },
          parts: ["Arduino Uno, or a Pico with Python", "TMP36 with 100 nF next to it", "Red LED with 330 Ω, and a buzzer", "Push button", "Breadboard, wires, a case", "Extra: a small I2C display (level 5 explains how it works)"],
          simulate: "Press *Open code* in your project. The pretend board gets warm, gets cool, and loses its sensor at the end. Change `world.js` for your own tests.",
          safety: "If your device watches over something important, such as medicine or animals, tell people clearly that it's a school project. Check it with a second thermometer.",
          steps: [
            "Decide what it watches over, and for whom. Write at least five requirements with numbers: range, accuracy, limits, how fast the alarm comes, what happens in case of a fault.",
            "Draw the block diagram and the circuit diagram. Calculate the current of the LED and the buzzer. Can the pins supply both?",
            "Program the five steps from the starter file, one after the other. Test each one before you start the next.",
            "Use two limits for the alarm, so it doesn't flicker.",
            "Test the faults on purpose: pull out the sensor, short it, press the button during an alarm, let it run for a night.",
            "Compare it with a good thermometer at two temperatures, and correct it.",
            "Build it into a case where air reaches the sensor, but not the heat of the board.",
            "Fill in the report: requirements, measured values, the faults you found, and what the next version should do better."
          ]
        }
      }
    ]
  });
})();
