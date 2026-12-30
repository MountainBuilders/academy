// level-7.js = Electronics, level 7: Advanced Engineering.
// Some exercises here are decisions, not circuits: the student picks parts or places from lists ("pick"),
// and the functions in "reads" and "goals" work out what the choice means.
(() => {
  const { code, lessonCircuit: circuit, lessonChart: chart } = MB;
  const amount = (value, unit) => MB.circuit.amount(value, unit);

  // Lesson 1: the parts of the trail counter, with their average current in mA and their price in dollars
  const COUNTER = {
    pi: [600, 60], pico: [20, 4], avr: [0.02, 3],
    camera: [200, 25], sonic: [15, 3], pir: [0.05, 2],
    wifi: [50, 3], lora: [0.03, 9], card: [0.01, 4],
    nine: [500, 3], aa: [2500, 4], bank: [6000, 20] // batteries: charge in mAh, price
  };
  const counterNumbers = (c) => {
    const [brain, sensor, data, battery] = ["brain", "sensor", "data", "battery"].map((name) => COUNTER[c.pick(name)]);
    const current = (brain?.[0] || 0) + (sensor?.[0] || 0) + (data?.[0] || 0);
    const asleep = c.pick("battery") === "bank" && current < 50; // power banks switch themselves off when almost nothing flows
    return { current, asleep, complete: Boolean(brain && sensor && data && battery), price: 10 + [brain, sensor, data, battery].reduce((sum, one) => sum + (one?.[1] || 0), 0), days: battery && current && !asleep ? battery[0] / current / 24 : 0 };
  };
  const inWords = (days) => (days >= 730 ? `${(days / 365).toFixed(1)} years` : days >= 2 ? `${Math.round(days)} days` : `${(days * 24).toFixed(0)} hours`);

  // Lesson 6: in which zone of the board is a block?
  const zoneOf = (c, block) => ["A", "B", "C", "D", "E"].find((zone) => c.pick(zone) === block);

  MB.addLevel("electronics", {
    title: "Advanced Engineering",
    text: "The last step from maker to engineer. You plan whole systems, stretch a battery to years, send data by radio, design boards that stay calm, and find out how a device can fail before its users do.",
    skills: ["System architecture", "Embedded systems", "Battery-powered design", "Wireless and IoT", "Board architecture", "Product prototyping", "Reliability testing"],
    project: "reliability-testing",
    lessons: [
      // ------------------------------------------------------------ LESSON 7.1
      {
        id: "system-architecture",
        title: "From an idea to a system",
        goal: "Turn a vague idea into requirements, blocks and decisions that you can explain.",
        minutes: 60,
        words: ["architecture", "requirements", "block diagram", "interface", "trade-off", "decision matrix", "specification", "system", "concept", "risk"],
        explain: [
          "\"I want to build something that counts the hikers on a trail.\" That's an idea, but nobody could build it yet. The way from there to a device has four steps, and none of them needs a soldering iron.",
          "**1. Requirements.** Write sentences with numbers that you can test. *The battery should last long* is a wish. *It runs for 180 days on one set of batteries* is a requirement. Separate what it **must** do from what would be **nice**.",
          "**2. Blocks.** Which jobs are there? Sensing, deciding, sending, power. Each job becomes a box. Leave out the part numbers at first, or you'll only see the solutions that you already know.",
          circuit`
            title The trail counter as blocks. What goes through each arrow?
            box 0,0 4.4,2 "Sensor|somebody there?"
            arrow 4.4,1 7.2,1 "1 pulse"
            box 7.2,0 4.4,2 "Controller|counts"
            arrow 11.6,1 14.4,1 "a number"
            box 14.4,0 4.4,2 "Radio|once an hour"
            box 7.2,4.5 4.4,2 "Power|batteries"
            arrow 7.2,5.5 2.2,5.5 2.2,2
            arrow 9.4,4.5 9.4,2
            arrow 11.6,5.5 16.6,5.5 16.6,2
          `,
          "**3. Interfaces.** Write on every arrow what goes through it: voltage, current, signal, how often. Most mistakes in big projects happen between the boxes. Once the arrows are clear, two people can work on two boxes at the same time.",
          "**4. Decisions.** For each box, compare two or three solutions with points from 1 to 5. Multiply each one by its weight.",
          "| | Weight | Motion sensor | Ultrasonic | Camera |\n|---|---|---|---|---|\n| Needs little current | 3 | 5 | 2 | 1 |\n| Respects privacy | 3 | 5 | 5 | 1 |\n| Counts exactly | 2 | 3 | 4 | 5 |\n| Low price | 1 | 5 | 5 | 2 |\n| **Sum** | | **41** | **34** | **18** |",
          "The table doesn't decide for you. But it shows others how you decided, and you see which number the result depends on.",
          "**The riskiest thing first.** Which part of your plan could kill the whole project? Test that one first, with the ugliest prototype in the world. If the radio doesn't reach the valley, a beautiful case won't save it."
        ],
        why: "Changing a line in a drawing costs a minute. Changing a finished board costs two weeks. That's why experienced engineers think for so long before they build.",
        safety: "Write at least one requirement about safety. What must the device never do? How hot may it get? What happens when it falls into water, or into the hands of a small child?",
        demo: {
          text: "The same device, described twice. Which version could you test? And which one could you argue about for hours?",
          before: { title: "Wishes", text: ["The battery should last long.", "It should be weatherproof.", "It has to count correctly.", "It shouldn't be too expensive.", "The data should be easy to get."] },
          after: { title: "Requirements", text: ["It runs for 180 days on one set of batteries, from −10 to 40 °C.", "It survives an hour under a garden sprinkler.", "Of 100 people who walk past one by one, it counts 95 to 105.", "The parts cost $40 at most.", "The number of the last day arrives in the valley every morning."] },
          notes: [
            "Each requirement on the right already contains its test. You can start writing the test plan before you've built anything.",
            "\"One by one\" is an honest limit. The simple sensor can't tell a group from a single person. It's better to write that down than to hide it.",
            "Some numbers are guesses at first. That's fine. A guess that's written down can be corrected."
          ]
        },
        practice: {
          text: "Somebody wants a device that tells them when the mail has come. The mailbox stands at the road, 40 meters from the house.",
          steps: [
            { task: "Turn the wish into three requirements with numbers.", answer: "For example: *At most one minute after the mailbox was opened, a light goes on in the house. It runs for a year on one set of batteries. It works from −20 to 50 °C.* Yours may look different. Can you test each of them?" },
            { task: "Which blocks does it need?", answer: "In the mailbox: a sensor for the door, a controller, a radio, a battery. In the house: a receiver, a light, a button to reset it, and a power supply." },
            { task: "What belongs on the arrow between the two radios?", answer: "Which radio and which frequency, how far it has to reach, what the message says (*opened*, battery voltage), how it's confirmed, and what happens if it doesn't arrive." },
            { task: "What's the riskiest part, and how do you test it in one afternoon?", answer: "The radio. A mailbox is often made of metal, and metal blocks radio waves. Put a finished transmitter into the closed box and walk to the house with the receiver. If it doesn't work, the antenna has to go outside." },
            { task: "Is there a solution without any electronics?", answer: "Yes: a small flag that jumps up when the door opens. It costs a dollar and needs no battery. If you can see the mailbox from the window, it's the better solution. A good engineer says so." }
          ]
        },
        exercise: {
          kind: "circuit",
          task: [
            "Design the trail counter for a mountain path. There's no power outlet and no Wi-Fi, and the station in the valley is 3 km away. Choose a solution for each block, and watch the numbers.",
            "- It has to run for **180 days**, with a reserve of at least **50 %**, because batteries suffer in the cold.\n- All parts together cost **$40** at most. The case and small parts are already included with $10.\n- The number arrives in the valley every day, **without anybody walking there**.\n- It must not take **pictures of people**."
          ],
          bench: {
            circuit: code`
              box 0,0 4.4,2 "Sensor|somebody there?"
              arrow 4.4,1 7.2,1
              box 7.2,0 4.4,2 "Controller|counts"
              arrow 11.6,1 14.4,1
              box 14.4,0 4.4,2 "Data|to the valley"
              box 7.2,4 4.4,2 "Power|for all"
              arrow 9.4,4 9.4,2
            `,
            controls: [
              { pick: "sensor", label: "Sensor", options: [["", "Choose one"], ["camera", "Camera: 200 mA, $25"], ["sonic", "Ultrasonic, always measuring: 15 mA, $3"], ["pir", "Motion sensor (PIR): 0.05 mA, $2"]] },
              { pick: "brain", label: "Controller", options: [["", "Choose one"], ["pi", "Raspberry Pi 5: 600 mA, $60"], ["pico", "Pico, always awake: 20 mA, $4"], ["avr", "ATmega328P that sleeps: 0.02 mA, $3"]] },
              { pick: "data", label: "Data", options: [["", "Choose one"], ["wifi", "Wi-Fi: 50 mA, $3"], ["lora", "LoRa radio, once an hour: 0.03 mA, $9"], ["card", "Memory card in the device: 0.01 mA, $4"]] },
              { pick: "battery", label: "Power", options: [["", "Choose one"], ["nine", "9 V block: 500 mAh, $3"], ["aa", "Pack of AA cells: 2500 mAh, $4"], ["bank", "Power bank: 6000 mAh, $20"]] }
            ],
            reads: [
              ["Average current", (c) => counterNumbers(c).current / 1000, "A"],
              ["Runs for", (c) => { const now = counterNumbers(c); return !now.complete ? "choose all four" : now.asleep ? "it switches itself off" : inWords(now.days); }],
              ["Costs", (c) => `$${counterNumbers(c).price}`]
            ],
            quiet: true
          },
          goals: [
            ["180 days with 50 % reserve", (c) => { const now = counterNumbers(c); return !now.complete ? "Choose a solution for each block first." : now.asleep ? "Most power banks switch themselves off when less than about 50 mA flow. They think that nothing is connected." : now.days >= 270 || `It runs for ${inWords(now.days)}. With the reserve, it should be 270 days or more.`; }],
            ["At most $40", (c) => { const now = counterNumbers(c); return !now.complete ? "Choose a solution for each block first." : now.price <= 40 || `It costs $${now.price}.`; }],
            ["The number arrives by itself", (c) => c.pick("data") === "lora" || (c.pick("data") === "wifi" ? "There's no Wi-Fi on the mountain, and it wouldn't reach 3 km." : c.pick("data") === "card" ? "Somebody would have to walk up the mountain to get the card." : "Choose how the data travels.")],
            ["No pictures of people", (c) => ["pir", "sonic"].includes(c.pick("sensor")) || (c.pick("sensor") === "camera" ? "A camera takes pictures of everybody who walks past." : "Choose a sensor.")]
          ],
          hints: [
            "First look for the biggest eater of current. As long as one part takes 15 mA or more, the others don't matter.",
            "Hours = charge divided by current. 180 days are 4320 hours. Which average current is allowed for a 2500 mAh pack?",
            "The 9 V block almost fits. But read the first requirement to the end. The power bank has a habit that ruins it here."
          ],
          solution: {
            settings: { sensor: "pir", brain: "avr", data: "lora", battery: "aa" },
            text: "**Motion sensor, sleeping ATmega328P, LoRa and AA cells.** Together they take 0.05 + 0.02 + 0.03 = 0.1 mA. `2500 mAh / 0.1 mA = 25,000 hours`, so almost three years on paper. In reality, the cells age and the cold takes its share, but there's plenty of reserve. It costs $28. The 9 V block would last for 208 days, and that's less than 270. The price for the low current: the motion sensor counts a group as one person. That belongs in the documentation."
          }
        },
        quiz: [
          { ask: "Which of these is a good requirement?", options: [
            { text: "The device should be user-friendly.", why: "How would you test that? Everybody understands something different by it." },
            { text: "The device uses an ESP32.", why: "That's already a solution. It belongs in the decisions, with a reason." },
            { text: "A new user can switch it on within 10 seconds, without a manual.", right: true, why: "You can test it with three people and a stopwatch." }
          ] },
          { ask: "What do you test first in a new project?", options: [
            { text: "The part that's easiest, for a quick success", why: "It feels good, but you learn nothing about whether the project can work." },
            { text: "The part that could kill the whole project", right: true, why: "If it fails, you've lost a day. If you test it last, you've lost everything." },
            { text: "The case, because everybody sees it", why: "It can change ten times until the inside is ready." }
          ] },
          { ask: "Two people build two blocks of a device. What do they have to agree on first?", options: [
            { text: "The interface: voltage, signal, data and timing between the blocks", right: true, why: "Then each block can be built and tested alone, and they fit together in the end." },
            { text: "Which programming language is the best", why: "As long as the interface is clear, each block may use its own." },
            { text: "Who's the boss", why: "It may help, but it doesn't make two plugs fit together." }
          ] }
        ],
        project: {
          title: "Concept for your own product",
          brief: ["Write the concept for a device that you'd like to exist. You don't build it. At the end, another person should be able to understand from your file what it does, why, and how you'd know that it works.", "You write it in the Coding Workspace, because then a program can check your budgets. You can use this concept for your [final project](#/final/electronics)."],
          kind: "python",
          files: {
            "main.py": code`
              # The concept of my product. Text goes behind the # signs, numbers go into the lists.
              #
              # WHO has WHICH problem?
              # MUST 1: ...
              # MUST 2: ...
              # NICE 1: ...

              # Every block: name, current in mA, price, pins it needs
              blocks = [
                  ("microcontroller", 25, 5.00, 0),
                  ("temperature sensor", 0.1, 1.50, 1),
                  ("display", 20, 4.00, 2),
              ]

              current = sum(block[1] for block in blocks)
              print("Current:", current, "mA")
              print("Runs for", round(2000 / current), "hours with 2000 mAh")

              # Your turn: the price, the pins, and a warning when a budget is broken
            `
          },
          steps: [
            "Think of a person who has the problem. Write down what they do today, and what bothers them. No solution yet.",
            "Write eight requirements with numbers into the notes of the file, five *must* and three *nice*. At least one is about safety.",
            "Write all blocks into the list, with current, price and pins.",
            "Add the budgets for price and pins, and a warning when your limit is broken.",
            "Find two solutions for the most important block, and compare them in a table with weights.",
            "Find the riskiest part and describe a test for it that would work in the [Circuit Lab](#/lab) or in the Coding Workspace.",
            "Read your file again tomorrow, as if somebody else had written it. Correct what isn't clear."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 7.2
      {
        id: "embedded-systems",
        title: "Inside very small computers",
        goal: "Choose the right controller, and handle its memory and its bits with care.",
        minutes: 65,
        words: ["embedded system", "microcontroller", "flash", "ram", "eeprom", "bit", "byte", "bitmask", "shift", "interrupt", "volatile", "firmware", "update", "memory"],
        explain: [
          "A washing machine, a toothbrush, a car key: each one contains a tiny computer that does a single job for years. That's an **embedded system**. It has little memory, little power, and nobody who presses *restart*.",
          "| | ATmega328P (Uno) | RP2040 (Pico) | Raspberry Pi 5 |\n|---|---|---|---|\n| Speed | 16 MHz, 8 bits | 133 MHz, 32 bits | 2400 MHz, 64 bits |\n| Memory for variables | 2 KB | 264 KB | several GB |\n| Memory for programs | 32 KB | 2 MB | a memory card |\n| Is ready | after a moment | after a moment | after many seconds |\n| Reacts to a pin | within microseconds | within microseconds | when Linux finds the time |\n| Good for | sleeping sensors | most projects, fast signals | cameras, websites, AI |",
          "**Three kinds of memory.** *Flash* holds the program and survives without power. *RAM* holds the variables and forgets everything when the power goes. *EEPROM* is a small notebook for settings. It survives too, but each cell only takes about 100,000 writes. If you write once per second, it's worn out after a bit more than a day.",
          "**Interrupts.** Some events are so short that a loop misses them. An interrupt stops the program for a moment, runs a small function, and goes back. The rules: keep it short, no `delay`, no printing. Each variable that it changes gets the word `volatile`. That tells the compiler: this can change at any moment.",
          "**Thinking in bits.** A number is a row of switches. Four signs are enough to work with single ones:",
          "| Sign | What it does | Example |\n|---|---|---|\n| `x << 3` | moves everything 3 places to the left | `5 << 3` is 40 |\n| `x >> 3` | moves everything 3 places to the right | `40 >> 3` is 5 |\n| `a \\| b` | puts both together | `0b100 \\| 0b001` is `0b101` |\n| `x & 0b111` | keeps only the last 3 switches | `0b10110 & 0b111` is `0b110` |",
          "You need that for the registers of chips. And you can pack several values into a few bytes. For a radio, fewer bytes mean less energy.",
          "**Updates.** Every program in a device needs a version number and a way to be replaced. It has to survive a power failure in the middle of it: the old version stays until the new one is complete and checked."
        ],
        why: "Your laptop forgives waste. A sensor with 2 KB of memory doesn't. If you know what happens inside, a controller for three dollars is enough where others need a computer for sixty.",
        demo: {
          text: "A small magnet on a bicycle wheel gives a pulse of 4 milliseconds with each turn. The same pulses get counted in two ways: by an interrupt, and by a loop that's also busy with other work.",
          kind: "arduino",
          files: {
            "sketch.ino": code`
              volatile int counted = 0;      // changed by the interrupt
              int seen = 0;                  // counted by looking now and then
              int before = HIGH;
              unsigned long next = 1000;

              void tick() {                  // short, and nothing else
                counted++;
              }

              void setup() {
                Serial.begin(9600);
                pinMode(2, INPUT_PULLUP);
                attachInterrupt(digitalPinToInterrupt(2), tick, FALLING);
              }

              void loop() {
                int now = digitalRead(2);
                if (before == HIGH && now == LOW) seen++;
                before = now;

                delay(15);                   // the display and the radio need some time

                if (millis() > next) {
                  Serial.print("interrupt: ");
                  Serial.print(counted);
                  Serial.print("   loop: ");
                  Serial.println(seen);
                  next = next + 1000;
                }
              }
            `
          },
          world: "const pulses = []; for (let t = 0.3; t < 5; t += 0.217) pulses.push([t, t + 0.004]); world.press(2, ...pulses); world.name(2, \"Magnet\"); world.seconds(5.2);",
          notes: [
            "The loop misses most of the pulses. They happen while the program is busy with something else.",
            "The interrupt gets every single one, no matter what the program is doing.",
            "It would be tempting to put everything into the interrupt. Don't. While it runs, nothing else does, and other interrupts have to wait."
          ]
        },
        practice: {
          text: "Work with bits by hand. After five small steps, the exercise will be easy.",
          steps: [
            { task: "Write 13 as a row of switches (8, 4, 2, 1).", answer: "`13 = 8 + 4 + 1`, so `0b1101`." },
            { task: "What's `0b1101 >> 2`? And what's `0b11 << 4`?", answer: "`0b1101 >> 2` is `0b11`, so 3. The two places at the right fall off. `0b11 << 4` is `0b110000`, so 48." },
            { task: "A device stores its settings in one byte. Bit 0 is the light, bit 1 the sound, bit 2 the radio. How do you switch the sound on without changing the rest? And off again?", answer: "On: `settings | 0b010`. Off: `settings & ~0b010`. The `~` turns all switches around, so everything stays except for bit 1." },
            { task: "A temperature goes from −40.0 to 60.0 °C in steps of 0.1. How many bits do you need?", answer: "That's 1001 different values. 9 bits can hold 512 of them, 10 bits can hold 1024. So 10 bits." },
            { task: "How do you get rid of the minus sign before you pack it?", answer: "Shift everything up by 40: `(temperature + 40) * 10`. Then −40.0 becomes 0, and 21.7 becomes 617. The receiver does the opposite." }
          ]
        },
        exercise: {
          kind: "python",
          task: [
            "A radio sensor sends its values as text, for example `5;21.7;48;0`. That's 11 bytes. Pack the same information into **3 bytes**, and unpack it again.",
            "| Value | Range | Bits |\n|---|---|---|\n| number of the device | 0 to 63 | 6 |\n| temperature | −40.0 to 62.3 °C, in steps of 0.1 | 10 |\n| humidity | 0 to 100 % | 7 |\n| battery low? | yes or no | 1 |",
            "- `pack(device, temperature, humidity, low)` returns 3 bytes. The device stands at the very left, then the temperature, the humidity, and the battery at the right end.\n- The temperature is packed as `round((temperature + 40) * 10)`. If it's outside of its range, take the nearest possible value.\n- `unpack(data)` returns the four values `(device, temperature, humidity, low)`."
          ],
          files: {
            "main.py": code`
              def pack(device, temperature, humidity, low):
                  text = f"{device};{temperature};{humidity};{1 if low else 0}"
                  return text.encode()                    # works, but it's far too long

              def unpack(data):
                  device, temperature, humidity, low = data.decode().split(";")
                  return int(device), float(temperature), int(humidity), low == "1"

              message = pack(5, 21.7, 48, False)
              print(len(message), "bytes:", message.hex(" "))
              print(unpack(message))
            `
          },
          tests: code`
            def _pack(*values):
                data = program.get("pack")(*values)
                assert isinstance(data, (bytes, bytearray)), "pack should return bytes. bytes([1, 2, 3]) makes three of them."
                return bytes(data)

            def test_length():
                """It's exactly 3 bytes long"""
                assert len(_pack(5, 21.7, 48, False)) == 3, f"It's {len(_pack(5, 21.7, 48, False))} bytes long."

            def test_layout():
                """The bits are in the right places"""
                data = _pack(5, 21.7, 48, False)
                assert data == bytes([0x16, 0x69, 0x60]), f"pack(5, 21.7, 48, False) should be 16 69 60, and it's {data.hex(' ')}."
                assert _pack(0, -40, 0, True) == bytes([0, 0, 1]), "With everything at its smallest value and a low battery, only the last bit is set."

            def test_back():
                """unpack gives back what pack got"""
                for values in [(5, 21.7, 48, False), (63, 62.3, 100, True), (0, -40.0, 0, False), (31, -7.4, 99, True), (12, 0.0, 50, False)]:
                    device, temperature, humidity, low = program.get("unpack")(_pack(*values))
                    assert (device, humidity, bool(low)) == (values[0], values[2], values[3]) and abs(temperature - values[1]) < 0.051, f"I packed {values} and got back {(device, temperature, humidity, low)}."

            def test_range():
                """Temperatures outside of the range don't disturb the neighbors"""
                hot = program.get("unpack")(_pack(3, 85.0, 20, False))
                cold = program.get("unpack")(_pack(3, -55.0, 20, False))
                assert hot[0] == 3 and hot[2] == 20 and abs(hot[1] - 62.3) < 0.06, f"85 degrees should arrive as 62.3, and the rest unchanged. I got {hot}."
                assert cold[0] == 3 and cold[2] == 20 and abs(cold[1] + 40) < 0.06, f"-55 degrees should arrive as -40, and the rest unchanged. I got {cold}."
          `,
          hints: [
            "First make one big number out of the four values. How many places does each one have to move to the left? Count the bits to the right of it: 1 for the humidity, 8 for the temperature, 18 for the device.",
            "`number = device << 18 | steps << 8 | humidity << 1 | (1 if low else 0)`. Then cut it into bytes: `bytes([number >> 16, number >> 8 & 255, number & 255])`.",
            "Unpacking is the same way back: put the number together again, move it to the right, and keep only the bits you need. For the temperature, that's `number >> 8 & 0b1111111111`."
          ],
          solution: {
            "main.py": code`
              def pack(device, temperature, humidity, low):
                  steps = round((temperature + 40) * 10)        # never negative
                  steps = max(0, min(1023, steps))              # stays inside its 10 bits
                  number = device << 18 | steps << 8 | humidity << 1 | (1 if low else 0)
                  return bytes([number >> 16, number >> 8 & 255, number & 255])

              def unpack(data):
                  number = data[0] << 16 | data[1] << 8 | data[2]
                  device = number >> 18
                  steps = number >> 8 & 0b1111111111            # 10 bits
                  humidity = number >> 1 & 0b1111111            # 7 bits
                  low = (number & 1) == 1
                  return device, round(steps / 10 - 40, 1), humidity, low

              message = pack(5, 21.7, 48, False)
              print(len(message), "bytes:", message.hex(" "))
              print(unpack(message))
            `
          }
        },
        quiz: [
          { ask: "Your device stores its state in the EEPROM once per second. What happens?", options: [
            { text: "It wears out after a bit more than a day", right: true, why: "100,000 writes are 100,000 seconds, so about 28 hours. Only write when something has changed, and rarely." },
            { text: "Nothing, that's what it's made for", why: "It's made for settings that change now and then." },
            { text: "The program gets lost", why: "The program is in the flash. The EEPROM is a separate memory." }
          ] },
          { ask: "What belongs in an interrupt function?", options: [
            { text: "Everything that has to do with this event", why: "While it's running, the rest of the program stands still." },
            { text: "As little as possible: count something or remember that it happened", right: true, why: "The loop does the rest as soon as it has time." },
            { text: "A `delay`, so that the button stops bouncing", why: "`delay` doesn't work in there, because the clock itself needs interrupts." }
          ] },
          { ask: "You need a device that recognizes birds in a camera picture. Which board?", options: [
            { text: "An Arduino Uno", why: "A single picture is hundreds of times bigger than its memory." },
            { text: "A bare ATmega328P, because it saves power", why: "It saves power, but it can't hold a picture." },
            { text: "A Raspberry Pi 5 or something similar", right: true, why: "Pictures and AI need a lot of memory and speed. The price is a high current, so it needs a big battery or an outlet." }
          ] }
        ],
        project: {
          title: "Bicycle computer",
          brief: ["Program a computer for a bicycle: speed, distance today, and total distance. A magnet at the wheel gives the pulses.", "In the file `world.js`, a pretend bicycle rides for 30 seconds and stops at a red light. The total has to be about 105 meters."],
          kind: "arduino",
          files: {
            "sketch.ino": code`
              // Bicycle computer. It starts with counting the turns of the wheel.
              volatile unsigned int turns = 0;

              void tick() {
                turns++;
              }

              void setup() {
                Serial.begin(9600);
                pinMode(2, INPUT_PULLUP);
                attachInterrupt(digitalPinToInterrupt(2), tick, FALLING);
              }

              void loop() {
                delay(1000);
                noInterrupts();                // nobody may change the number while we copy it
                unsigned int now = turns;
                interrupts();
                Serial.println(now);
              }
            `,
            "world.js": code`
              // A pretend ride of 30 seconds: speeding up, a steady part, a red light, and on again.
              // With each turn of the wheel, the bicycle moves 2.1 meters.
              const speed = (t) => (t < 8 ? t * 0.75 : t < 15 ? 6 : t < 20 ? 0 : 4);   // meters per second

              const magnet = [];
              let way = 0, next = 2.1;
              for (let t = 0; t < 30; t += 0.001) {
                way += speed(t) * 0.001;
                if (way >= next) {
                  magnet.push([t, t + 0.004]);
                  next += 2.1;
                }
              }

              world.press(2, ...magnet);
              world.name(2, "Magnet");
              world.seconds(30);
            `
          },
          steps: [
            "Run the program. It counts the turns of the wheel. How many are there, and how many meters is that with 2.1 m per turn?",
            "How much time is there between two pulses at 40 km/h? Is an interrupt a good idea here?",
            "Calculate the speed from the time between two pulses. What does it show when the bicycle stops?",
            "Ignore pulses that come impossibly soon after the last one. That's how you get rid of bouncing.",
            "Print a screen once per second: speed, average, distance.",
            "The total has to survive an empty battery. The pretend board has no EEPROM, so work it out on paper: how often would you write, and how many years does the memory last with 100,000 writes? Show the sum.",
            "Change the ride in `world.js`: a hill, a longer stop, 60 km/h. Is every number still right?"
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 7.3
      {
        id: "battery-devices",
        title: "A year on one battery",
        goal: "Calculate how long a battery lasts, and stretch it from days to years.",
        minutes: 60,
        words: ["battery life", "sleep", "deep sleep", "mah", "average current", "lithium", "lipo", "18650", "charging", "coin cell", "cr2032", "self-discharge", "power consumption"],
        explain: [
          "An Arduino Uno takes about 50 mA. From a pack of AA cells, it runs for two days. A TV remote works for years on the same cells. The difference is called **sleep**.",
          "**The average counts.** A sensor that measures every ten minutes is awake for two seconds and asleep for 598. So you need the average current: `(awake current × awake time + sleep current × sleep time) / whole time`.",
          chart({
            title: "The current of a sensor that wakes up every 10 minutes",
            x: { label: "Time", unit: "min", max: 30 }, y: { label: "Current", unit: "mA", max: 50 }, table: false,
            lines: [{ name: "Current", points: [[0, 0], [2, 0], [2, 40], [2.15, 40], [2.15, 0], [12, 0], [12, 40], [12.15, 40], [12.15, 0], [22, 0], [22, 40], [22.15, 40], [22.15, 0], [30, 0]] }]
          }),
          "**Not everything can sleep well.** On a finished board, there are other parts that stay awake: the USB chip, the regulator, a small LED.",
          "| | Awake | Asleep |\n|---|---|---|\n| Arduino Uno, the whole board | 50 mA | about 35 mA |\n| Raspberry Pi Pico, the whole board | 20 mA | about 1 mA |\n| ATmega328P, only the chip | 10 mA | about 0.006 mA |",
          "**Which battery?**",
          "| | Voltage | Charge | Good to know |\n|---|---|---|---|\n| AA, alkaline | 1.5 V, falls to 1 V | about 2500 mAh | keeps for 7 to 10 years |\n| AA, NiMH | 1.2 V | about 2000 mAh | rechargeable and robust |\n| Coin cell CR2032 | 3 V | about 220 mAh | only for tiny currents and short pulses |\n| Lithium, rechargeable | 3.7 V | 500 to 3500 mAh | light and strong, but dangerous when treated badly |",
          "**Count everything.** A power LED with 2 mA eats 48 mAh per day. A voltage divider of 2 × 10 kΩ on a 6 V battery takes 0.3 mA all the time. That's fifty times as much as the sleeping chip. Switch such things off with a transistor, or leave them out."
        ],
        why: "Changing the batteries of one device is easy. With a hundred sensors on a mountain, the battery decides whether your idea works at all.",
        safety: [
          "**Rechargeable lithium cells can burn.** Finished packs have a protection circuit inside, and they belong only on their own charger. Building packs out of single cells is a job for trained people. In this course, you only calculate with batteries.",
          "Never pierce, crush, heat or short a lithium battery. Don't charge it below 0 °C, while you're asleep, or on anything that can burn. If it's swollen or damaged, don't use it anymore. Take it to a collection point.",
          "Coin cells are deadly for small children when swallowed. The battery compartment has to be closed with a screw."
        ],
        demo: {
          text: "A sensor with a pack of AA cells (2500 mAh). While it measures and sends, it takes 40 mA. Find out what really makes it last longer.",
          explorer: {
            sliders: [
              { id: "minutes", label: "Time between two measurements", min: 1, max: 60, step: 1, value: 10, unit: "min" },
              { id: "awake", label: "Awake each time", min: 0.5, max: 10, step: 0.5, value: 2, unit: "s" },
              { id: "asleep", label: "Current while asleep", min: 0.01, max: 2, step: 0.01, value: 1, unit: "mA" }
            ],
            chart: ({ minutes, awake, asleep }) => {
              const days = (every, sleep) => Math.min(1095, 2500 / ((40 * awake + sleep * (every * 60 - awake)) / (every * 60)) / 24);
              const line = (sleep) => Array.from({ length: 60 }, (_, i) => [i + 1, days(i + 1, sleep)]);
              return { x: { label: "Time between two measurements", unit: "min", max: 60 }, y: { label: "Battery life", unit: "days", max: 1200 }, lines: [{ name: "Your device", points: line(asleep) }, { name: "With the best sleep (0.006 mA)", points: line(0.006) }], marks: [{ x: minutes, name: "you" }] };
            },
            reads: ({ minutes, awake, asleep }) => {
              const all = minutes * 60, average = (40 * awake + asleep * (all - awake)) / all;
              return [["Average current", MB.circuit.amount(average / 1000, "A")], ["Battery life", 2500 / average / 24 > 1095 ? "more than 3 years" : inWords(2500 / average / 24)], ["Used while asleep", `${Math.round(100 * asleep * (all - awake) / (average * all))} %`]];
            },
            say: ({ minutes, awake, asleep }) => {
              const all = minutes * 60, share = asleep * (all - awake) / (40 * awake + asleep * (all - awake));
              return share > 0.7 ? "**Most of the charge disappears while it's asleep.** Measuring less often hardly helps. You need a better way to sleep." : share < 0.3 ? "**Most of the charge is used while it's awake.** Measure less often, or finish faster." : "Both parts matter here. Which one is easier to improve?";
            }
          },
          notes: [
            "At the beginning, sleeping takes about nine tenths of the charge, although the current is so small. It just lasts so long.",
            "Lower the sleep current first. After that, the time between two measurements suddenly makes a big difference.",
            "The curve is cut off at three years on purpose. On paper, it goes on. But cells also age when nobody uses them, so don't promise more than a few years."
          ]
        },
        practice: {
          text: "A weather sensor with a Pico measures every 5 minutes. For that it's awake for 3 seconds and takes 60 mA. Asleep, it takes 1.3 mA. It has AA cells with 2500 mAh.",
          steps: [
            { task: "What's the average current?", answer: "`(60 × 3 + 1.3 × 297) / 300 = (180 + 386) / 300 = 1.89 mA`." },
            { task: "How long does it run?", answer: "`2500 / 1.89 = 1323 hours`, so 55 days." },
            { task: "Now it only measures every 30 minutes. That's six times less work. How long does it run?", answer: "`(180 + 1.3 × 1797) / 1800 = 1.4 mA`, so 74 days. That's a third more, and not six times as much. The sleep current is the problem." },
            { task: "Instead of letting the board sleep, you switch it off completely. A small timer chip, such as the TPL5110, needs almost nothing itself and turns the power on every 30 minutes. And now?", answer: "Only the awake part is left: `60 × 3 / 1800 = 0.1 mA`. `2500 / 0.1 = 25,000 hours`, almost three years. The same board, the same battery." },
            { task: "Why shouldn't you promise your customers three years?", answer: "The cells lose charge by themselves, they're weaker in the cold, and the last part can't be used because the voltage gets too low. Take 70 % of the calculated value, so two years. Then you'll be right." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "A window sensor uses a bare ATmega328P and a coin cell with **220 mAh**. Asleep, it takes **0.006 mA**. Every **5 minutes**, it wakes up for **0.5 seconds** and takes **5 mA**.",
            "Then a colleague has an idea: a small power LED that's always on and takes 2 mA. \"It's only an LED.\""
          ],
          fields: [
            { label: "Average current without the LED", answer: 14.3, margin: 0.3, unit: "µA", help: "Awake: 5 mA for 0.5 s. Asleep: 0.006 mA for 299.5 s. Divide the sum by 300 s. 1 mA is 1000 µA." },
            { label: "Battery life without the LED", answer: 640, margin: 15, unit: "days", help: "220 mAh divided by the average current in mA gives hours." },
            { label: "Part of the charge that's used while asleep", answer: 42, margin: 1.5, unit: "%", help: "The part from sleeping, divided by both parts together." },
            { label: "Battery life with the LED", answer: 4.55, margin: 0.15, unit: "days", help: "Now 2 mA are added to the average." }
          ],
          hints: [
            "Work out both parts in mA·s: `5 × 0.5` and `0.006 × 299.5`.",
            "Watch the units. 14.3 µA are 0.0143 mA. With mAh and mA, you get hours. Then divide by 24.",
            "For the last one, you can nearly forget the sensor. 2 mA are 140 times as much as everything else together."
          ],
          solution: "1. `5 × 0.5 = 2.5` and `0.006 × 299.5 = 1.8`, together 4.3 mA·s. `4.3 / 300 = 0.0143 mA = 14.3 µA`\n2. `220 / 0.0143 = 15,360 h`, and that's **640 days**.\n3. `1.8 / 4.3 = 42 %`\n4. `220 / 2.014 = 109 h`, so **4.5 days**. *Only an LED* turns almost two years into less than a week. If you want a sign of life, let it flash for 10 milliseconds every ten seconds. That costs 0.002 mA on average."
        },
        quiz: [
          { ask: "Your sensor uses 95 % of its charge while it's asleep. What helps the most?", options: [
            { text: "Measure half as often", why: "That only touches the other 5 %." },
            { text: "Lower the sleep current", right: true, why: "Always improve the biggest part first. Everything else is hard work for nothing." },
            { text: "A faster program", why: "It'd be awake for a shorter time, but that's only 5 % of the charge." }
          ] },
          { ask: "You want to run a small motor with 300 mA from a CR2032 coin cell. Does that work?", options: [
            { text: "Yes, 220 mAh are enough for 44 minutes", why: "On paper. But the cell can't deliver so much current. Its voltage collapses at once." },
            { text: "Yes, if you put a resistor in front of it", why: "Then the motor gets even less." },
            { text: "No, coin cells are only made for tiny currents", right: true, why: "The charge in mAh doesn't tell you how fast it can come out. That's in the datasheet too." }
          ] },
          { ask: "A rechargeable lithium battery is slightly swollen, but it still works. What do you do?", options: [
            { text: "Stop using it, keep it away from things that burn, and take it to a collection point", right: true, why: "Gas has formed inside. It can catch fire without any warning." },
            { text: "Go on using it, but don't charge it fully", why: "The damage is already done. It doesn't get better." },
            { text: "Pierce it carefully to let the gas out", why: "Never. That's how it starts to burn, and the smoke is poisonous." }
          ] }
        ],
        project: {
          title: "A sensor that runs for a year",
          brief: ["Design a sensor for a door or a window that runs for a year on one set of AA cells. Nobody can wait a year for the proof. So you calculate it, compare designs, and convince others with numbers.", "Your program in the Coding Workspace does the calculating."],
          kind: "python",
          files: {
            "main.py": code`
              # How long does it run? Compare designs.
              # awake = mA while it works, asleep = mA while it sleeps, work = seconds awake, every = seconds between two starts
              designs = {
                  "Uno, never asleep": dict(awake=45, asleep=45, work=1, every=60),
                  "bare chip, sleeps": dict(awake=6, asleep=0.006, work=0.05, every=60),
              }
              CHARGE = 2000 * 0.7          # mAh, and only 70 % of it can really be used

              def average(awake, asleep, work, every):
                  return (awake * work + asleep * (every - work)) / every

              for name, design in designs.items():
                  days = CHARGE / average(**design) / 24
                  print(f"{name}: {days:.0f} days")

              # Your turn: which design runs for a year, and what eats the most?
            `
          },
          steps: [
            "Write the requirements: how often does it have to look, and how fast does it have to react?",
            "Run the program. How far away is each design from one year?",
            "Add a design of your own with the numbers of a real datasheet (search for *ATmega328P power-down current*).",
            "Add a power LED with 2 mA that's always on. What does this one LED do to your year?",
            "Batteries also lose charge by themselves, about 3 % per year. Put it into the calculation.",
            "Let the program print the three biggest eaters of your design.",
            "At which voltage does the warning for a weak battery have to come? Give a reason.",
            "Write a page that convinces a customer: how do you know that it runs for a year?"
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 7.4
      {
        id: "wireless",
        title: "Radio: information without wires",
        goal: "Choose the right radio for a job, and make sure that no message gets lost.",
        minutes: 60,
        words: ["wireless", "radio", "wi-fi", "wifi", "bluetooth", "ble", "lora", "nfc", "rfid", "antenna", "frequency", "range", "packet", "acknowledgment", "decibel"],
        explain: [
          "An antenna turns a fast alternating current into a wave. Another antenna turns the wave back into a tiny current. In between, it travels at the speed of light, 300,000 kilometers per second.",
          "**Frequency and size.** `wavelength = speed of light / frequency`. At 2.4 GHz, that's 12.5 cm. A simple antenna is a quarter of that, so about 3 cm. You can see it on every Wi-Fi module: a strange zigzag line at the edge.",
          "**Far, fast, and with little energy: you can have two of the three.**",
          "| | Reaches | Speed | Energy | Typical |\n|---|---|---|---|---|\n| NFC | 4 cm | slow | comes from the reader | cards, tickets |\n| Bluetooth LE | 10 to 100 m | medium | very little | sensors near a phone |\n| Wi-Fi | 30 to 100 m | very fast | a lot | cameras, things with a plug |\n| LoRa | 2 to 10 km | very slow | little | fields, mountains, meters |",
          "**Decibels.** Engineers count the strength of signals in steps of ten. 10 dB less means a tenth of the power, 20 dB less means a hundredth. In the open, twice the distance costs 6 dB. Between houses and trees, it's more like 9. A brick wall costs about 10.",
          "**Radio is unreliable.** Somebody walks through the room, a microwave oven runs, two devices send at the same moment. So a message travels as a **packet** with a number and a checksum. The receiver answers with a confirmation, the **acknowledgment**. If none comes, the sender tries again.",
          "And here's the trap: maybe the message arrived, and only the confirmation got lost. Then the same message comes twice. That's what the number is for.",
          "**The air belongs to everybody.** Small devices may use some bands without a license: 2.4 GHz almost everywhere, 868 MHz in Europe, 915 MHz in North America. Each band has its rules. In Europe, a LoRa sensor is often allowed to send only 1 % of the time. In the US, it's at most 0.4 seconds at a stretch on most channels. Use finished, certified modules for your region, with the antenna that belongs to them."
        ],
        why: "Cables are expensive, break and get in the way. Whoever understands radio can put a sensor on a mountain, into a wall or onto a moving wheel.",
        safety: "Changing a radio module or its antenna to get more power is illegal, and it can disturb others, even emergency radio. And where people could get hurt, engineers never rely on radio alone. If the link is gone, the machine has to stop by itself.",
        demo: {
          text: "How much signal is left? Above 0 dB, the connection works. Below that, it's gone. The numbers are typical values for a town, not a promise.",
          explorer: {
            sliders: [
              { id: "distance", label: "Distance", min: 1, max: 500, step: 1, value: 20, unit: "m" },
              { id: "walls", label: "Walls in between", min: 0, max: 6, step: 1, value: 1, unit: "" }
            ],
            chart: ({ distance, walls }) => ({
              x: { label: "Distance", unit: "m", min: 0, max: 500 }, y: { label: "Reserve", unit: "dB", min: -100, max: 120 }, table: false,
              lines: [["LoRa", 113, 7], ["Bluetooth LE", 58, 10], ["Wi-Fi", 58, 10]].slice(0, 2).map(([name, budget, wall]) => ({ name: name === "Bluetooth LE" ? "Wi-Fi and Bluetooth" : name, points: Array.from({ length: 100 }, (_, i) => 1 + i * 5.04).map((m) => [m, budget - 30 * Math.log10(m) - wall * walls]) })),
              marks: [{ y: 0, name: "connection lost" }, { x: distance, name: "you" }]
            }),
            reads: ({ distance, walls }) => [["Wi-Fi and Bluetooth", `${Math.round(58 - 30 * Math.log10(distance) - 10 * walls)} dB`], ["LoRa", `${Math.round(113 - 30 * Math.log10(distance) - 7 * walls)} dB`]],
            say: ({ distance, walls }) => {
              const near = 58 - 30 * Math.log10(distance) - 10 * walls;
              return near > 15 ? "**Both work, with a reserve.** Then choose by speed and energy." : near > 0 ? "Wi-Fi and Bluetooth still work here, but one more person in the way could end it. Plan with 10 to 20 dB of reserve." : "**Only LoRa is left.** It's extremely slow, and that's why it can still hear signals that are far too weak for the others.";
            }
          },
          notes: [
            "The first meters cost the most. From 1 to 10 meters, you lose as much as from 50 to 500.",
            "Every wall pushes the whole line down. Inside a house, walls matter more than meters.",
            "LoRa has 55 dB more reserve. That's more than 300,000 times the power."
          ]
        },
        practice: {
          text: "Five small decisions from the daily life of a radio engineer.",
          steps: [
            { task: "Which radio for each: a wristband that shows your pulse on the phone, a camera at the front door, a soil sensor on a field 3 km away, a card that opens a door?", answer: "Bluetooth LE, Wi-Fi, LoRa, NFC. Always ask three questions: how far, how much data, and where does the energy come from?" },
            { task: "How long is a quarter-wave antenna for 915 MHz?", answer: "`300,000,000 / 915,000,000 = 0.328 m`. A quarter of that is **8.2 cm**." },
            { task: "At a distance of 10 meters, you still have 30 dB of reserve. How far could you go in the open?", answer: "Every doubling costs 6 dB, so there are 5 doublings: 20, 40, 80, 160, **320 meters**. Between houses, it's much less." },
            { task: "A LoRa sensor sends 20 bytes per minute, at 1000 bits per second. Does it respect the 1 % rule?", answer: "`20 × 8 = 160 bits`, so 0.16 seconds per minute. `0.16 / 60 = 0.27 %`. Yes. Extra bytes for the address and the checksum fit as well." },
            { task: "A garage door gets the command `toggle`. The confirmation is lost, so the command comes twice. What happens, and what would be better?", answer: "The door opens and closes again. Commands should name the goal: `open`. If that arrives twice, nothing bad happens. This idea is worth remembering for everything that sends commands." }
          ]
        },
        exercise: {
          kind: "python",
          task: [
            "Make a bad radio link reliable. The file `radio.py` is a pretend radio that loses packets, and sometimes only the confirmation.",
            "- `Sender.send(text)`: every message gets a new number: 1, 2, 3 and so on. Send it until the radio returns its number as the confirmation, but **5 times at most**. Return `True` if it was confirmed, otherwise `False`. All tries of one message have the same number.\n- `Receiver.arrived(number, text)`: put the text into `self.messages`, but each number **only once**.\n- Two messages with the same text, such as `left` and `left`, are two messages."
          ],
          files: {
            "main.py": code`
              from radio import Radio

              class Sender:
                  def __init__(self, radio):
                      self.radio = radio
                      self.number = 0

                  def send(self, text):
                      """Returns True as soon as the receiver has confirmed the message"""
                      self.radio.transmit(1, text)       # sent once, and hoping for the best
                      return True

              class Receiver:
                  def __init__(self):
                      self.messages = []

                  def arrived(self, number, text):
                      """The radio calls this for every packet that gets through"""
                      self.messages.append(text)

              receiver = Receiver()
              sender = Sender(Radio(receiver))

              for text in ["start", "left", "left", "stop"]:
                  print(f"{text:6}", "confirmed" if sender.send(text) else "LOST")
              print("The receiver got:", receiver.messages)
            `,
            "radio.py": code`
              """A pretend radio link. You don't have to change anything here."""

              class Radio:
                  # What happens to the packets, one after the other:
                  # ok = arrives, lost = never arrives, noack = arrives, but the confirmation gets lost
                  def __init__(self, receiver, plan="lost ok noack ok noack noack ok lost lost ok"):
                      self.receiver, self.plan, self.sent = receiver, plan.split(), 0

                  def transmit(self, number, text):
                      """Sends one packet. Returns its number if a confirmation came back, otherwise None."""
                      luck = self.plan[self.sent % len(self.plan)]
                      self.sent += 1
                      if luck == "lost":
                          return None
                      self.receiver.arrived(number, text)
                      return number if luck == "ok" else None
            `
          },
          tests: code`
            class _Radio:
                def __init__(self, receiver, plan):
                    self.receiver, self.plan, self.numbers = receiver, plan.split(), []

                def transmit(self, number, text):
                    luck = self.plan[len(self.numbers) % len(self.plan)]
                    self.numbers.append(number)
                    if luck == "lost":
                        return None
                    self.receiver.arrived(number, text)
                    return number if luck == "ok" else None

            def _talk(plan, *texts):
                receiver = program.get("Receiver")()
                radio = _Radio(receiver, plan)
                sender = program.get("Sender")(radio)
                return [sender.send(text) for text in texts], receiver.messages, radio.numbers

            def test_good():
                """A perfect link: every message is sent once, with the numbers 1, 2, 3"""
                answers, messages, numbers = _talk("ok", "a", "b", "c")
                assert (answers, messages, numbers) == ([True, True, True], ["a", "b", "c"], [1, 2, 3]), f"I got {messages} with the numbers {numbers}."

            def test_lost():
                """Two packets get lost, the third one arrives"""
                answers, messages, numbers = _talk("lost lost ok", "hello")
                assert messages == ["hello"], f"The message should arrive on the third try. The receiver has {messages}."
                assert numbers == [1, 1, 1], f"All tries of one message have the same number. I saw {numbers}."

            def test_noack():
                """Only the confirmation gets lost: the message is there once, not twice"""
                answers, messages, numbers = _talk("noack ok", "open")
                assert messages == ["open"], f"The receiver has {messages}. It should recognize the repeated number."
                assert answers == [True], "In the end, it was confirmed."

            def test_same():
                """left, left: two messages with the same text both count"""
                _, messages, _ = _talk("ok noack ok", "left", "left", "stop")
                assert messages == ["left", "left", "stop"], f"The receiver has {messages}."

            def test_dead():
                """A dead link: 5 tries, then False"""
                answers, messages, numbers = _talk("lost", "help")
                assert len(numbers) == 5, f"It should try 5 times. I counted {len(numbers)}."
                assert answers == [False], "It should return False."

            def test_after():
                """After a failure, the next message works again"""
                answers, messages, numbers = _talk("lost lost lost lost lost ok", "one", "two")
                assert (answers, messages) == ([False, True], ["two"]), f"I got {answers} and {messages}."
                assert numbers[-1] == 2, "The second message should have the number 2."
          `,
          hints: [
            "In `send`, first count up: `self.number = self.number + 1`. Then comes a loop: `for attempt in range(5):`",
            "Compare the answer with the number: `if self.radio.transmit(self.number, text) == self.number: return True`. After the loop, `return False`.",
            "The receiver needs to remember the last number: `self.last = 0`. If `number` is the same, it's a repetition, and nothing gets added."
          ],
          solution: {
            "main.py": code`
              from radio import Radio

              class Sender:
                  def __init__(self, radio):
                      self.radio = radio
                      self.number = 0

                  def send(self, text):
                      """Returns True as soon as the receiver has confirmed the message"""
                      self.number = self.number + 1
                      for attempt in range(5):
                          if self.radio.transmit(self.number, text) == self.number:
                              return True
                      return False                       # the caller has to know that it failed

              class Receiver:
                  def __init__(self):
                      self.messages = []
                      self.last = 0

                  def arrived(self, number, text):
                      """The radio calls this for every packet that gets through"""
                      if number == self.last:            # a repetition: only the confirmation was lost
                          return
                      self.last = number
                      self.messages.append(text)

              receiver = Receiver()
              sender = Sender(Radio(receiver))

              for text in ["start", "left", "left", "stop"]:
                  print(f"{text:6}", "confirmed" if sender.send(text) else "LOST")
              print("The receiver got:", receiver.messages)
            `
          }
        },
        quiz: [
          { ask: "A sensor stands in a field, 4 km away, and sends a temperature every 15 minutes. What do you use?", options: [
            { text: "Wi-Fi, because it's the fastest", why: "Speed isn't the problem here. Wi-Fi ends after about 100 meters." },
            { text: "Bluetooth LE, because it saves energy", why: "It does, but it doesn't reach 4 km." },
            { text: "LoRa, because it reaches far with little energy", right: true, why: "A few bytes every 15 minutes are exactly what it's made for." }
          ] },
          { ask: "The sender doesn't get a confirmation. What does it know?", options: [
            { text: "That the message didn't arrive", why: "It may have arrived, and only the confirmation was lost." },
            { text: "Nothing for sure. So it repeats the message with the same number", right: true, why: "The receiver recognizes the number and doesn't do the same thing twice." },
            { text: "That the receiver is broken", why: "Perhaps somebody just walked through the room." }
          ] },
          { ask: "Where on the board does the antenna of a Wi-Fi module go?", options: [
            { text: "At the edge, with no copper around it", right: true, why: "Metal nearby swallows or bends the waves. The datasheet shows how much space has to stay free." },
            { text: "In the middle, protected by the other parts", why: "There, the copper of the board blocks it from all sides." },
            { text: "It doesn't matter, radio goes through everything", why: "It goes through plastic and wood, but not through metal." }
          ] }
        ],
        project: {
          title: "How far does it reach?",
          brief: ["Test a radio link like an engineer: with 100 packets for each distance, and with a curve at the end. The radio is pretend. It loses more packets with every meter and every wall."],
          kind: "python",
          files: {
            "main.py": code`
              # How far does it reach? 100 packets for each distance.
              from radio import Radio

              class Receiver:
                  def __init__(self):
                      self.numbers = []

                  def arrived(self, number, text):
                      self.numbers.append(number)

              for meters in (10, 20, 40, 80, 160):
                  receiver = Receiver()
                  radio = Radio(receiver, meters, walls=0)
                  for number in range(1, 101):
                      radio.transmit(number, "test")
                  print(f"{meters:4} m: {len(receiver.numbers)} of 100 arrived")
            `,
            "radio.py": code`
              # A pretend radio link. With every meter and every wall, more packets get lost.
              from math import exp, log10
              from random import random

              class Radio:
                  def __init__(self, receiver, meters, walls=0):
                      self.receiver = receiver
                      self.reserve = 58 - 30 * log10(max(1, meters)) - 10 * walls      # in dB

                  def lucky(self):
                      return random() < 1 / (1 + exp(-self.reserve / 3))

                  def transmit(self, number, text):
                      # Returns the number if a confirmation came back, otherwise None
                      if not self.lucky():
                          return None                      # the packet got lost
                      self.receiver.arrived(number, text)
                      return number if self.lucky() else None    # the confirmation can get lost too
            `
          },
          steps: [
            "Run the program. At which distance do the first packets get lost?",
            "Put in your `Sender` and `Receiver` from the exercise: numbers, confirmations and repetitions.",
            "How many tries does a message need on average at 10, 50 and 100 meters?",
            "Print the curve with stars: one line for each distance, one star for each 5 packets that arrived.",
            "Test one, two and three walls at the same distance. How many meters does a wall cost?",
            "Run everything three times. How much do the results differ, and how many packets do you need for a fair result?",
            "Imagine a house with five rooms in a row and a wall between each two. Where would you place a second station?",
            "Look up which radio band is allowed for such devices in your country, and how often they may send. Write it down."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 7.5
      {
        id: "iot-systems",
        title: "Devices on the internet",
        goal: "Connect a device to the internet so that it survives a lost connection and stays closed to strangers.",
        minutes: 60,
        words: ["iot", "internet of things", "mqtt", "broker", "topic", "publish", "subscribe", "server", "cloud", "json", "dashboard", "security", "encryption", "tls", "update", "privacy", "pico w", "esp32"],
        explain: [
          "**IoT** means *Internet of Things*: devices that send their data somewhere and get commands back. The electronics is the smaller part of it. The bigger questions are: what happens when the internet is gone, and who else can listen?",
          circuit`
            title The way of a measured value. Each arrow can fail.
            box 0,0 3.8,2 "Device|measures"
            arrow 3.8,1 6,1 "radio"
            box 6,0 3.8,2 "Router|at home"
            arrow 9.8,1 12,1
            box 12,0 3.8,2 "Broker|a server"
            arrow 15.8,1 18,1
            box 18,0 3.8,2 "Your phone|shows it"
            arrow 13.9,2 13.9,4
            box 12,4 3.8,2 "Database|remembers it"
          `,
          "**MQTT** is the most common language for this. It works like a notice board. A device **publishes** a message under a **topic**, such as `home/basement/water`. Everybody who has **subscribed** to this topic gets it. The notice board in the middle is the **broker**. The devices don't know each other. So you can add a new one without changing the others.",
          "The message itself is often **JSON**, a text that people and programs can both read: `{\"celsius\": 21.5, \"battery\": 2.9}`.",
          "**Local first.** A light switch has to work without the internet. Let the device decide what it can decide on its own. Use the network for looking, storing and comparing. Values that can't be sent right now are kept and sent later.",
          "**Security isn't an extra.** A badly protected camera is a window for strangers. Five rules cover most of it:",
          "1. No common password for all devices. Each one gets its own.\n2. Encrypt everything that leaves your house. The keyword is TLS.\n3. Passwords and keys don't belong in code that you share. Keep them in a separate file that stays with you.\n4. Every device needs updates for as long as it's in use.\n5. Collect only what you really need. What you don't store can't be stolen."
        ],
        why: "The idea is simple, and the damage can be big. Networks of hijacked cameras have already taken down large websites. A good engineer builds devices that people can trust in their bedroom.",
        safety: "A command from the internet must never directly switch something that can hurt people or burn: heaters, machines, locks. A good device checks whether it's safe right now, and it has a switch on the spot.",
        demo: {
          text: "A tiny broker in a few lines of Python. A greenhouse publishes values, and two others are listening. A real broker does the same, only over the network.",
          kind: "python",
          files: {
            "main.py": code`
              class Broker:
                  """The notice board. It knows who wants to hear about which topic."""

                  def __init__(self):
                      self.listeners = {}

                  def subscribe(self, topic, function):
                      self.listeners.setdefault(topic, []).append(function)

                  def publish(self, topic, message):
                      print(topic, message)
                      for function in self.listeners.get(topic, []):
                          function(message)

              def heater(message):
                  print("    heater:", "on" if message["celsius"] < 8 else "off")

              def phone(message):
                  if message["celsius"] < 5:
                      print("    phone:  frost warning!")

              broker = Broker()
              broker.subscribe("greenhouse/air", heater)
              broker.subscribe("greenhouse/air", phone)

              broker.publish("greenhouse/air", {"celsius": 12.5})
              broker.publish("greenhouse/air", {"celsius": 4.0})
              broker.publish("greenhouse/soil", {"percent": 40})
            `
          },
          notes: [
            "The thermometer doesn't know the heater, and the heater doesn't know the thermometer. Both only know the topic.",
            "Nobody has subscribed to `greenhouse/soil`. The message disappears, and that's fine. Tomorrow, you add something that listens.",
            "The heater depends on the broker here. If the network fails in winter, that's a problem. A good heater also has its own thermometer."
          ]
        },
        practice: {
          text: "Plan a smart greenhouse, and look at it through the eyes of a burglar.",
          steps: [
            { task: "Choose topics for two greenhouses with air, soil and a door each.", answer: "From big to small: `garden/north/air`, `garden/north/soil`, `garden/north/door`, `garden/south/air` and so on. Many brokers let you subscribe to `garden/north/#`, and that means everything below it." },
            { task: "Which decision has to be made in the greenhouse itself, and not on a server?", answer: "Frost protection. It has to work without the internet. The server may change the limits and draw charts, but it's not allowed to be necessary." },
            { task: "A student publishes this on GitHub: `WIFI = \"Home24\"`, `PASSWORD = \"sunshine1\"`, `url = \"http://example.com/door?open=1\"`. What's wrong?", answer: "The Wi-Fi password is now public, and it stays in the history even after deleting it. So it has to be changed. The address uses `http`, so everybody on the way can read along. And whoever knows the address can open the door, because nobody asks who they are." },
            { task: "Your sensor knows when the door is opened. What could a stranger learn from this data?", answer: "When nobody is home. Harmless values turn into a schedule of your life when somebody collects them for weeks. So store as little as possible, for as short as possible." },
            { task: "The company behind a smart lamp closes down, and its server goes offline. What happens to the lamps? What would you do differently?", answer: "If they only work through the server, they're electronic waste. Good devices work locally, use open standards such as MQTT, and have a normal switch." }
          ]
        },
        exercise: {
          kind: "python",
          task: [
            "A weather station often loses its connection. Write the class `Station` so that as little as possible gets lost. `send(text)` returns `True` if the message got through, and `False` if not.",
            "1. Every measurement becomes a JSON text like this one: `{\"time\": 3, \"value\": 21.5}`.\n2. The oldest message is always sent first. If it doesn't get through, it stays, and the others aren't even tried in this round.\n3. As soon as the connection is back, everything that's waiting is sent, in the right order.\n4. The memory is small. If more than **5** messages are still waiting after the attempt, the oldest one is thrown away."
          ],
          files: {
            "main.py": code`
              import json

              class Station:
                  def __init__(self, send):
                      self.send = send
                      self.waiting = []

                  def measured(self, time, value):
                      """Called for every new measurement"""
                      self.send(f"{time}: {value}")      # and if it doesn't get through?

              # A pretend connection. It's gone from time 3 to 6.
              now = 0

              def send(text):
                  online = not 3 <= now <= 6
                  print("   ", "sent  " if online else "failed", text)
                  return online

              station = Station(send)
              for now in range(1, 10):
                  print("time", now)
                  station.measured(now, 20 + now / 2)
            `
          },
          tests: code`
            import json

            class _Net:
                """A connection that can be switched on and off. It remembers what arrived."""
                def __init__(self):
                    self.online, self.got, self.tries = True, [], 0

                def send(self, text):
                    self.tries += 1
                    if self.online:
                        self.got.append(text)
                    return self.online

                @property
                def times(self):
                    return [json.loads(text)["time"] for text in self.got]

            def _station():
                net = _Net()
                return net, program.get("Station")(net.send)

            def test_json():
                """A measurement arrives as JSON"""
                net, station = _station()
                station.measured(3, 21.5)
                assert net.got, "Nothing was sent."
                try:
                    message = json.loads(net.got[0])
                except ValueError:
                    message = net.got[0]
                assert message == {"time": 3, "value": 21.5}, f"Expected the time and the value as JSON, and I got: {net.got[0]}"

            def test_online():
                """With a good connection, each one is sent exactly once"""
                net, station = _station()
                for t in range(1, 5):
                    station.measured(t, 20)
                assert net.times == [1, 2, 3, 4], f"I got the times {net.times}."

            def test_offline():
                """After an interruption, everything arrives in the right order"""
                net, station = _station()
                station.measured(1, 20)
                net.online = False
                for t in (2, 3, 4):
                    station.measured(t, 20)
                net.online = True
                station.measured(5, 20)
                assert net.times == [1, 2, 3, 4, 5], f"I got the times {net.times}."

            def test_one_try():
                """While it's offline, there's only one try per measurement"""
                net, station = _station()
                net.online = False
                for t in (1, 2, 3, 4):
                    station.measured(t, 20)
                assert net.tries == 4, f"4 measurements should give 4 tries, and I counted {net.tries}. When the first one fails, the others would fail too."

            def test_limit():
                """A long interruption: the 5 newest are kept, plus the new one"""
                net, station = _station()
                net.online = False
                for t in range(1, 21):
                    station.measured(t, 20)
                net.online = True
                station.measured(21, 20)
                assert net.times == [16, 17, 18, 19, 20, 21], f"I got the times {net.times}."

            def test_again():
                """It goes on in the middle of the queue if the connection breaks again"""
                net, station = _station()
                net.online = False
                for t in (1, 2, 3):
                    station.measured(t, 20)
                def shaky(text, normal=net.send):
                    net.online = len(net.got) < 2
                    return normal(text)
                station.send = shaky
                station.measured(4, 20)
                assert net.times == [1, 2], f"Only two got through, 1 and 2. I saw {net.times}."
                station.send = net.send
                net.online = True
                station.measured(5, 20)
                assert net.times == [1, 2, 3, 4, 5], f"I got the times {net.times}."
          `,
          hints: [
            "Every measurement first goes into the queue, even when the connection is good: `self.waiting.append(json.dumps({...}))`. After that, you only work with the queue.",
            "`while self.waiting:` send the first one, `self.waiting[0]`. If it got through, remove it with `self.waiting.pop(0)`. If not, `break`.",
            "The limit comes at the very end: `if len(self.waiting) > 5: self.waiting.pop(0)`. If you do it before sending, you throw away a message that could still have been sent."
          ],
          solution: {
            "main.py": code`
              import json

              class Station:
                  LIMIT = 5

                  def __init__(self, send):
                      self.send = send
                      self.waiting = []          # the oldest one is at the front

                  def measured(self, time, value):
                      """Called for every new measurement"""
                      self.waiting.append(json.dumps({"time": time, "value": value}))
                      while self.waiting:
                          if not self.send(self.waiting[0]):
                              break              # no connection: the rest can wait
                          self.waiting.pop(0)    # only now is it really gone
                      if len(self.waiting) > self.LIMIT:
                          self.waiting.pop(0)

              # A pretend connection. It's gone from time 3 to 6.
              now = 0

              def send(text):
                  online = not 3 <= now <= 6
                  print("   ", "sent  " if online else "failed", text)
                  return online

              station = Station(send)
              for now in range(1, 10):
                  print("time", now)
                  station.measured(now, 20 + now / 2)
            `
          }
        },
        quiz: [
          { ask: "What's the job of the broker in MQTT?", options: [
            { text: "It measures the values", why: "The devices do that." },
            { text: "It passes each message on to everybody who has subscribed to its topic", right: true, why: "That way, sender and receiver don't need to know each other." },
            { text: "It stores the Wi-Fi password", why: "It doesn't know it, and it doesn't need it." }
          ] },
          { ask: "You've uploaded a password to GitHub by accident. What do you do?", options: [
            { text: "Change the password at once, then remove it from the code", right: true, why: "Programs search public code for passwords around the clock. Deleting it isn't enough, because the old version stays in the history." },
            { text: "Delete the line and hope that nobody has seen it", why: "The history still shows it, and copies may already exist." },
            { text: "Make the code harder to read", why: "That doesn't stop anybody who's looking for it." }
          ] },
          { ask: "Where should the frost protection of a greenhouse be decided?", options: [
            { text: "In the cloud, because there's more computing power", why: "Comparing two numbers doesn't need any power. But it needs a connection there." },
            { text: "On the phone, because the owner is always there", why: "Not at three in the morning, with an empty battery." },
            { text: "In the device itself, right at the heater", right: true, why: "Then it works even without the internet. The network is only for watching and adjusting." }
          ] }
        ],
        project: {
          title: "Weather station with a dashboard",
          brief: ["Program a weather station that sends its values to a server, and a page that shows the last ones. It keeps working when the connection fails.", "The small server (the *broker*) and the bad connection are part of the program. Nothing leaves your browser."],
          kind: "python",
          files: {
            "main.py": code`
              # A small broker, a connection that sometimes fails, and a dashboard that only prints
              import json
              from random import random

              class Broker:
                  def __init__(self):
                      self.listeners = {}

                  def subscribe(self, topic, function):
                      self.listeners.setdefault(topic, []).append(function)

                  def publish(self, topic, message):
                      for function in self.listeners.get(topic, []):
                          function(message)

              broker = Broker()
              broker.subscribe("garden/air", lambda message: print("dashboard:", message))

              def send(text):
                  if random() < 0.3:                # the connection is gone right now
                      return False
                  broker.publish("garden/air", json.loads(text))
                  return True

              # Your class Station from the exercise goes here. It uses send.
              for time in range(1, 11):
                  if not send(json.dumps({"time": time, "value": 20 + time / 2})):
                      print("lost:", time)
            `
          },
          steps: [
            "Write down the way of a value, from the sensor to the screen. What happens at each arrow when it fails?",
            "Run the program. How many values get lost?",
            "Choose the topics and the format of your messages. Write them down like a small standard.",
            "Put in your `Station` class from the exercise, so that nothing gets lost.",
            "Test it with a much worse connection: change `0.3` to `0.8`. Does every value still arrive, and in the right order?",
            "Write a function that draws the last values as a chart made of characters. Show how old the latest value is.",
            "Go through the five security rules, and write one sentence about how a real version would handle each one."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 7.6
      {
        id: "pcb-architecture",
        title: "Boards that stay calm",
        goal: "Plan a board so that power, sensors and radio don't disturb each other.",
        minutes: 60,
        words: ["pcb", "layers", "four layers", "ground plane", "return current", "emc", "interference", "antenna", "thermal", "floor plan", "decoupling", "inductance", "zones", "placement"],
        explain: [
          "In level 5, you learned [how to make a board](#/lesson/electronics/pcb-design). Now it's about **where things go**. Two boards can have exactly the same circuit. One works perfectly, and the other one crashes whenever a motor starts.",
          "**Every current goes back.** What flows out has to return to its source. If there's an area of copper below, the current returns right under the trace, because that's the easiest way for fast signals. If somebody has cut the area there, it has to make a detour.",
          circuit`
            title Left: the way back is right below. Right: a cut in the ground forces it into a big loop.
            shape 0,0 9,0 9,6 0,6 color=copper
            shape 1,1.4 1.8,1.4 1.8,2.2 1,2.2 color=solder
            shape 7.2,1.4 8,1.4 8,2.2 7.2,2.2 color=solder
            arrow 1.8,1.6 7.2,1.6 "signal"
            arrow 7.2,2.4 1.8,2.4 "way back" below
            shape 11,0 20,0 20,6 11,6 color=copper
            shape 15.2,-0.1 15.8,-0.1 15.8,4 15.2,4 color=paper
            shape 12,1.4 12.8,1.4 12.8,2.2 12,2.2 color=solder
            shape 18.2,1.4 19,1.4 19,2.2 18.2,2.2 color=solder
            arrow 12.8,1.6 18.2,1.6
            arrow 18.6,2.4 18.6,5 12.4,5 12.4,2.4 "way back"
          `,
          "The area between both ways works like an antenna. It sends out noise and catches noise from others. So the most important rule is: **one ground area without cuts, and no trace across a gap**.",
          "**Zones.** Before you draw a single trace, divide the board like a house:",
          "- **Power** at the entrance: plug, fuse, regulator.\n- **Loud** parts, such as motor drivers and switching converters, right next to the power and their plugs, with short, wide traces.\n- The **controller** in the middle, because everybody wants to talk to it.\n- **Quiet** parts, such as sensors, far away from noise and heat.\n- **Radio** in a corner, with the antenna at the edge and no copper around it.",
          "**How many layers?** With two layers, you put the parts and traces on top and the ground below. That's enough for most projects. Four layers add a ground area and a supply area inside. They make sense for radio, fast chips and very small boards, and they cost noticeably more.",
          "**Heat goes into the copper.** A small regulator gets rid of its heat through the big pad below it. A few vias carry it to the other side.",
          "**Think about the day it doesn't work.** Test points for every voltage, a connector for programming, readable names, and parts that you can still solder by hand (size 0805 or bigger)."
        ],
        why: "Strange, rare crashes are the most expensive faults of all. Many of them are decided in the first ten minutes, when the parts are placed.",
        safety: "Above about 50 V, other rules for distances and insulation apply. This course stays far below that, and your plans should too.",
        demo: {
          text: "Why does the small capacitor have to be right next to the chip? A trace is also a tiny coil, about 1 nH for each millimeter. When the chip suddenly needs current, within 5 billionths of a second, the coil gets in the way.",
          explorer: {
            sliders: [
              { id: "far", label: "Distance from the capacitor to the chip", min: 1, max: 60, step: 1, value: 40, unit: "mm" },
              { id: "jump", label: "Sudden current of the chip", min: 10, max: 150, step: 10, value: 50, unit: "mA" }
            ],
            chart: ({ far, jump }) => ({
              x: { label: "Distance", unit: "mm", max: 60 }, y: { label: "Voltage that's missing at the chip", unit: "V", max: 3.3 },
              lines: [{ name: "Missing voltage", points: Array.from({ length: 61 }, (_, mm) => [mm, Math.min(3.3, 2 * mm * 1e-9 * jump / 1000 / 5e-9)]) }],
              marks: [{ y: 0.33, name: "10 % of 3.3 V" }, { x: far, name: "you" }]
            }),
            reads: ({ far, jump }) => { const missing = 2 * far * 1e-9 * jump / 1000 / 5e-9; return [["There and back", `${2 * far} nH`], ["Missing for a moment", MB.circuit.amount(missing, "V")], ["What's left of 3.3 V", MB.circuit.amount(Math.max(0, 3.3 - missing), "V")]]; },
            say: ({ far, jump }) => { const missing = 2 * far * jump / 5000; return missing < 0.17 ? "**That's how it should be.** The chip hardly notices anything." : missing <= 0.33 ? "It just about works. With a weaker battery, it won't." : "**Too far away.** For a few billionths of a second, the voltage collapses. The chip can crash, and no line of your program explains why."; }
          },
          notes: [
            "The formula is `V = L × change of current / time`. Fast changes make even a short trace matter.",
            "A multimeter never shows you this. The drop is over after some billionths of a second.",
            "It costs nothing to do it right. You only have to put the capacitor in the right place."
          ]
        },
        practice: {
          text: "Look at five decisions on a board with a motor, a radio module and a temperature sensor.",
          steps: [
            { task: "The plug for the battery is on the left, the plug for the motor on the right. The motor driver sits in between, right next to the controller. What would you change?", answer: "Put both plugs on the same side, and the driver next to them. The big current then takes a short way and never crosses the quiet half." },
            { task: "Somebody has separated the ground into a *clean* and a *dirty* half, with one thin bridge between them. Sounds smart. Why does it usually make things worse?", answer: "All signals between the two halves lose their way back below the trace. The current has to go around over the bridge, and that makes a big loop. One area without cuts, with a clever placement, is almost always better." },
            { task: "The temperature sensor always shows 4 degrees too much. It sits 8 mm away from the regulator. What helps?", answer: "Distance, and a slot in the board between them, because copper and board carry the heat. Correcting it in the program would only be right for one load." },
            { task: "The radio module only reaches 5 meters. Its antenna points to the middle of the board.", answer: "The ground area shields it. The antenna belongs at the edge, and the datasheet shows an area where no copper is allowed, on any layer." },
            { task: "The first boards arrive. The controller doesn't start, and there's no point where you can put your probe. What do you do in version 2?", answer: "Add test points: ground, battery, 5 V, 3.3 V, reset and the data lines. They're only bare copper dots and cost nothing. Also a small LED at each voltage that you can see at once." }
          ]
        },
        exercise: {
          kind: "circuit",
          task: [
            "**Make the floor plan.** The board controls a motor, measures the temperature and sends the values by radio. The two plugs on the left are fixed, because the case has its openings there.",
            "Put each of the five blocks into a zone, and decide about the ground area. Each block is needed exactly once."
          ],
          bench: {
            circuit: code`
              shape 0,0 21,0 21,11 0,11 color=mask
              shape -0.8,1.6 0.8,1.6 0.8,4 -0.8,4 color=metal
              shape -0.8,7 0.8,7 0.8,9.4 -0.8,9.4 color=metal
              text -1.2,2.8 "Battery" small right
              text -1.2,8.2 "Motor" small right
              shape 1.8,1 6.8,1 6.8,4.8 1.8,4.8 color=paper
              shape 1.8,6.2 6.8,6.2 6.8,10 1.8,10 color=paper
              shape 8.2,3.4 13.2,3.4 13.2,7.6 8.2,7.6 color=paper
              shape 15.6,0.3 20.7,0.3 20.7,4 15.6,4 color=paper
              shape 14.8,6 19.4,6 19.4,9.4 14.8,9.4 color=paper
              text 4.3,2.6 "A" bold
              text 4.3,3.4 "next to the battery" small
              text 4.3,7.8 "B" bold
              text 4.3,8.6 "next to the motor" small
              text 10.7,5.2 "C" bold
              text 10.7,6 "middle" small
              text 18.1,1.9 "D" bold
              text 18.1,2.7 "corner, no copper" small
              text 17.1,7.4 "E" bold
              text 17.1,8.2 "calm and cool" small
            `,
            controls: [
              ...["A", "B", "C", "D", "E"].map((zone) => ({ pick: zone, label: `Zone ${zone}`, options: [["", "Choose one"], ["controller", "Controller"], ["motor", "Motor driver"], ["radio", "Radio module"], ["power", "Regulator and fuse"], ["sensor", "Temperature sensor"]] })),
              { pick: "ground", label: "Ground area", options: [["", "Choose one"], ["cut", "Two halves, loud and quiet"], ["one", "One piece, except at the antenna"], ["none", "Only thin traces"]] }
            ],
            quiet: true
          },
          goals: [
            ["Regulator and fuse", (c) => zoneOf(c, "power") === "A" || (zoneOf(c, "power") ? "The fuse should be the first thing after the battery plug." : "It doesn't have a place yet.")],
            ["Motor driver", (c) => zoneOf(c, "motor") === "B" || (zoneOf(c, "motor") ? "Its big current has to take the shortest way to its plug." : "It doesn't have a place yet.")],
            ["Controller", (c) => zoneOf(c, "controller") === "C" || (zoneOf(c, "controller") ? "Everybody has to talk to it. Where are the ways to all others short?" : "It doesn't have a place yet.")],
            ["Radio module", (c) => zoneOf(c, "radio") === "D" || (zoneOf(c, "radio") ? "The antenna needs an edge and no copper around it." : "It doesn't have a place yet.")],
            ["Temperature sensor", (c) => zoneOf(c, "sensor") === "E" || (zoneOf(c, "sensor") ? "It should measure the air, and not the heat of your board. The corner is needed for something else." : "It doesn't have a place yet.")],
            ["Ground area", (c) => c.pick("ground") === "one" || "Where does the current of each signal flow back?"]
          ],
          hints: [
            "Begin with the blocks that have no choice: what belongs directly next to the battery plug, and what next to the motor plug?",
            "Zone D has no copper around it. Only one block wants that.",
            "After that, two blocks and two zones are left. One of them talks to everybody, the other one wants to be left alone."
          ],
          solution: {
            settings: { A: "power", B: "motor", C: "controller", D: "radio", E: "sensor", ground: "one" },
            text: "**A:** regulator and fuse, right behind the battery plug. **B:** motor driver, next to its plug, so the big current stays in the left part. **C:** the controller, with short ways to all others. **D:** the radio module, with its antenna at the edge and no copper around it. **E:** the temperature sensor, far away from everything that gets warm. **The ground** is one piece, so each signal has its way back right below it. You haven't drawn a single trace yet, and the most important decisions are already made."
          }
        },
        quiz: [
          { ask: "Where does the current of a fast signal flow back?", options: [
            { text: "Right below its trace, if there's an area of copper", right: true, why: "That's the way with the smallest loop. That's why the area below must not have any cuts." },
            { text: "The shortest way in a straight line, no matter where the trace is", why: "Slow currents do that. Fast ones stay close to their trace." },
            { text: "It doesn't flow back, it's used up", why: "Current is never used up. You've known that since level 1." }
          ] },
          { ask: "Why does the 100 nF capacitor have to be so close to the chip?", options: [
            { text: "So that it stays cool", why: "It hardly gets warm anyway." },
            { text: "Because it looks tidier", why: "It does. But there's a reason that you can calculate." },
            { text: "Because each millimeter of trace slows down a sudden current", right: true, why: "The trace is a small coil. From far away, the help comes too late." }
          ] },
          { ask: "When are four layers worth the money?", options: [
            { text: "Always, more is better", why: "For a simple board with a slow chip, you'd pay more for nothing." },
            { text: "With radio, fast chips or very little space", right: true, why: "The areas inside give every signal its way back and a calm supply." },
            { text: "When the board gets warm", why: "More copper helps with the heat, but a bigger area or a better regulator is the cheaper way." }
          ] }
        ],
        project: {
          title: "A floor plan for a board",
          brief: ["Plan where the blocks of a board go before a single trace is drawn: loud, quiet, hot, radio. A program in the Coding Workspace checks the distances for you. Use the [plan from level 5](#/lesson/electronics/pcb-design/6), or the example."],
          kind: "python",
          files: {
            "main.py": code`
              # The blocks of the board: kind, and the middle of the block in millimeters
              blocks = {
                  "motor driver": ("loud", 10, 10),
                  "power plug": ("loud", 5, 25),
                  "regulator": ("hot", 20, 25),
                  "microcontroller": ("normal", 40, 20),
                  "microphone": ("quiet", 22, 12),
                  "antenna": ("radio", 60, 35),
              }

              # Who has to stay away from whom, and how far in millimeters
              rules = [("loud", "quiet", 30), ("hot", "quiet", 20), ("loud", "radio", 25)]

              def distance(a, b):
                  return ((a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2) ** 0.5

              names = list(blocks)
              for i, one in enumerate(names):
                  for two in names[i + 1:]:
                      for first, second, least in rules:
                          if {blocks[one][0], blocks[two][0]} == {first, second} and distance(blocks[one], blocks[two]) < least:
                              print(f"TOO CLOSE: {one} and {two}, {distance(blocks[one], blocks[two]):.0f} mm instead of {least}")
            `
          },
          steps: [
            "Run the program. Which block stands in the wrong place, and why does it matter?",
            "Move it until all rules are kept. The board is 70 by 40 mm.",
            "Add a rule of your own, for example: the motor driver has to stand close to the power plug.",
            "Write a second and a third floor plan as lists of their own. Let the program compare all three.",
            "Work out the way of the biggest current, there and back: add up the distances. Which plan has the shortest one?",
            "Print the best plan as a map made of characters.",
            "Do a design review: write down five questions that a colleague would ask, and your answers."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 7.7
      {
        id: "prototyping",
        title: "From a prototype to a product",
        goal: "Take a device from your desk into other people's hands, with a case, a price and a plan.",
        minutes: 60,
        words: ["prototype", "product", "case", "enclosure", "3d printing", "bom", "bill of materials", "cost", "price", "user test", "version", "certification", "ce", "fcc", "manual", "pilot"],
        explain: [
          "A prototype answers a **question**. *Does the radio reach the garden? Do people understand the button?* If you can't say which question yours answers, stop building for a moment.",
          "| Stage | The question | What it looks like |\n|---|---|---|\n| Proof of concept | Can it work at all? | breadboard and wires |\n| Works like the product | Does it do the whole job? | first board, no case |\n| Looks like the product | Does it feel right in the hand? | cardboard or 3D print, often empty |\n| Pilot series | Can others build it too? | 5 to 20 pieces, made like the real thing |",
          "**Test with people, and early.** Give it to three people who've never seen it. Give them a task and no explanation. Then keep quiet and watch. Where they hesitate, the device has a problem, and not the people.",
          "**The case** protects, guides and explains. How do you change the battery? Where does the heat go? Can water get in? What comes loose when it falls? For a few pieces, 3D printing is ideal. For more, there are finished cases that only need a few holes.",
          "**What it costs.** There are costs for every piece: parts, board, case, work, packaging. And there are costs that you pay once: tools, tests, approvals. Spread these over all pieces: `cost = per piece + once / number of pieces`. In a shop, the price is often three to four times the cost of a piece, because transport, the dealer, returns and taxes want their share too.",
          "**Selling has rules.** For yourself and for school, you're mostly free. If you sell electronics, you're responsible for its safety, and it must not disturb other devices. In the US that's the job of the FCC rules, in Europe of the CE mark. A certified radio module helps a lot, but the finished device still needs its own tests. Ask a test lab before you design, because afterward it gets expensive.",
          "**Versions.** Everything gets a number: board, program, case, manual. Write down what changed and why. When somebody says *it doesn't work*, the first question is always: which version?"
        ],
        why: "Many good ideas stay in a drawer, because the last fifth of the way looks boring. That fifth decides whether your device helps anybody besides you.",
        safety: "Whatever people use has to be safe even when it's used the wrong way: no sharp edges, no small parts for small children, a battery that can't be put in backward, and a warning for everything that isn't obvious. Selling electronics needs an expert for approval and liability.",
        demo: {
          text: "Why are the first devices so expensive? Change the numbers and watch the curve.",
          explorer: {
            sliders: [
              { id: "pieces", label: "Number of pieces", min: 5, max: 500, step: 5, value: 20 },
              { id: "each", label: "Costs for each piece", min: 5, max: 60, step: 1, value: 20, show: (dollars) => `$${dollars}` },
              { id: "once", label: "Costs that you pay once", min: 0, max: 5000, step: 100, value: 1500, show: (dollars) => `$${dollars.toLocaleString("en-US")}` }
            ],
            chart: ({ pieces, each, once }) => ({
              x: { label: "Number of pieces", unit: "", max: 500 }, y: { label: "Cost per piece", unit: "$", max: 200 },
              lines: [{ name: "Cost per piece", points: Array.from({ length: 100 }, (_, i) => [(i + 1) * 5, Math.min(200, each + once / ((i + 1) * 5))]) }],
              marks: [{ x: pieces, name: "you" }]
            }),
            reads: ({ pieces, each, once }) => [["One piece costs", `$${(each + once / pieces).toFixed(2)}`], ["Part of the one-time costs", `$${(once / pieces).toFixed(2)}`], ["Price in a shop, about", `$${Math.round((each + once / pieces) * 3.5)}`]],
            say: ({ pieces, each, once }) => (once / pieces > each ? "The one-time costs are bigger than the device itself. With so few pieces, avoid everything that you have to pay once: use finished modules and finished cases." : once / pieces > each / 4 ? "Both parts matter now. More pieces help, and so does every part that you can leave out." : "From here on, only the piece itself counts. Now it's worth fighting for every cent in the parts list.")
          },
          notes: [
            "At 5 pieces, almost everything is one-time cost. At 500, it hardly matters.",
            "That's why the right design depends on the number. For 10 pieces, a finished module for $8 is cheaper than your own board for $2.",
            "Your own hours aren't in here yet. Be honest and write them down as well."
          ]
        },
        practice: {
          text: "Your plant monitor works on the desk. Three friends want one too.",
          steps: [
            { task: "Which question should the next prototype answer?", answer: "Probably not whether it measures correctly, because you already know that. Rather: does somebody without any knowledge get it running with their own plant?" },
            { task: "Your friend puts the sensor into the pot upside down. Whose mistake is that, and what do you do?", answer: "The device's mistake. Mark the depth with a line and an arrow, or shape it so that it only goes in one way. A sentence in the manual is the weakest solution, because nobody reads it." },
            { task: "The case is 3D printed and takes 4 hours of printing. You need 3 of them. And what if you needed 300?", answer: "For 3, it's perfect. 300 would take 1200 hours, so 50 days without a break. Then a finished case with two drilled holes is better, or a mold that costs a lot once and little for each piece." },
            { task: "Somebody writes: \"Mine shows 0 %.\" Which information do you need?", answer: "The version of the board and the program, what exactly it shows since when, a photo, and which battery is in it. A small sticker with the version and a serial number saves you half of the questions." },
            { task: "You'd like to sell 50 of them at a market. What do you have to find out first?", answer: "Which rules apply in your country for electronic devices, whether your radio and power supply need tests, who's liable for damage, and how old batteries and devices get taken back. A test lab or your local business office can tell you where to start." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: [
            "You want to build a small series of your plant monitor. This is your list for **one piece**:",
            "| | Cost |\n|---|---|\n| Parts | $11.40 |\n| Board | $1.80 |\n| Case | $2.60 |\n| Packaging and manual | $0.70 |\n| Work | 15 minutes at $20 per hour |",
            "In addition, you pay **$1,200 once** for tools and tests. You'd sell it for **$59**. Shipping and fees take **$9** of that each time."
          ],
          fields: [
            { label: "Cost of one piece, without the one-time costs", answer: 21.5, margin: 0.01, unit: "$", help: "Add up the five lines. 15 minutes are a quarter of an hour." },
            { label: "Cost of one piece if you build 100", answer: 33.5, margin: 0.02, unit: "$", help: "The $1,200 get spread over 100 pieces." },
            { label: "Cost of one piece if you build 500", answer: 23.9, margin: 0.02, unit: "$", help: "The same with 500 pieces." },
            { label: "What's left from each one sold, before the one-time costs", answer: 28.5, margin: 0.02, unit: "$", help: "Price, minus shipping and fees, minus the cost of the piece." },
            { label: "Pieces you have to sell until the $1,200 are paid back", answer: 43, margin: 0.4, unit: "", help: "Divide, and round up. You can't sell half a device." }
          ],
          hints: [
            "The work costs `20 × 15 / 60`.",
            "`once / number` is the part that each piece has to carry.",
            "For the last question, each device sold brings back a part of the $1,200. How many of these parts do you need?"
          ],
          solution: "1. `11.40 + 1.80 + 2.60 + 0.70 + 5.00 = $21.50`\n2. `21.50 + 1200 / 100 = $33.50`\n3. `21.50 + 1200 / 500 = $23.90`\n4. `59 − 9 − 21.50 = $28.50`\n5. `1200 / 28.50 = 42.1`, so **43 pieces**. Only from number 44 on do you earn something. And your development hours aren't paid yet. That's what a real product calculation looks like, and it's good to know it before you order 500 cases."
        },
        quiz: [
          { ask: "You watch somebody testing your device. They look for the switch and don't find it. What do you do?", options: [
            { text: "Show them where it is", why: "Then you've lost the most valuable moment of the test." },
            { text: "Keep quiet, watch and take notes", right: true, why: "In real life, you won't be standing next to them either." },
            { text: "Explain that it's obvious", why: "It obviously isn't." }
          ] },
          { ask: "You need 10 devices. An own board would cost $2 instead of $8 for the finished module, but $300 for the development. What's cheaper?", options: [
            { text: "Your own board, because it saves $6 for each piece", why: "`10 × 6 = $60` saved, and $300 paid for it." },
            { text: "Both cost the same", why: "The module costs $80. Your own board costs `300 + 20 = $320`." },
            { text: "The finished module", right: true, why: "$80 instead of $320. Your own board pays off from 50 pieces on." }
          ] },
          { ask: "Your device uses a certified radio module. Can you sell it right away?", options: [
            { text: "No, the finished device still has to follow the rules and be tested", right: true, why: "The module makes the radio part easier. For the whole device, you're responsible." },
            { text: "Yes, the module already has a certificate", why: "That only covers the module, and only with its own antenna and in its own way of use." },
            { text: "Yes, if you sell fewer than 100", why: "The rules don't depend on the number in this simple way. Ask before you sell." }
          ] }
        ],
        project: {
          title: "A prototype people can click",
          brief: ["Before a company builds a case, it tests the controls. Build the front of your device as a web page in the Coding Workspace: display, buttons and lights, all in the right size. It isn't a drawing. It reacts.", "Choose the plant care, the temperature monitor or your own concept."],
          kind: "web",
          steps: [
            "Write down the question that this prototype should answer, for example: *does somebody understand the alarm without a manual?*",
            "List what the person can see and what they can do. Leave out everything that doesn't need to be there.",
            "Build the front as a page: a display, two or three buttons, a light.",
            "Let it react: every button changes the display, and one button plays a fault, such as an empty water container.",
            "Write a task for a tester, for example *find out whether the plant needs water*, and go through it yourself, click by click. Where do you hesitate?",
            "Correct the most important problem.",
            "Write the manual as a second page: one page, simple words.",
            "Write a parts list with prices for 1 and for 100 pieces, and start a version list: number, date, what has changed, and why."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 7.8
      {
        id: "reliability-testing",
        title: "Will it still work in five years?",
        goal: "Find out how your device can fail, before somebody else does.",
        minutes: 75,
        words: ["reliability", "testing", "fmea", "derating", "test plan", "lifetime", "burn-in", "failure", "quality", "yield", "stress test", "statistics"],
        explain: [
          "Your device works today, on your desk, in your hands. **Reliability** is the chance that it still works in five years, in a cold garage, with somebody who drops it now and then.",
          chart({
            title: "How often devices fail in the course of their life. This is the typical shape, not measured data.",
            x: { label: "Age", unit: "months", max: 72 }, y: { label: "Failures per month", unit: "%", max: 5 }, table: false,
            lines: [{ name: "Failures", points: Array.from({ length: 145 }, (_, i) => { const age = i / 2; return [age, Math.min(5, 4 * Math.exp(-age / 2.2) + 0.3 + (age > 48 ? ((age - 48) / 12.5) ** 2 : 0))]; }) }]
          }),
          "**The bathtub curve.** Some devices fail in their first days, because of a bad joint or a weak part. Then comes a long, quiet time. In the end, things wear out: batteries, switches, capacitors. So let every device run for a day or two before you hand it over. That's called **burn-in**, and it catches the early failures.",
          "**Derating** means: don't use a part at its limit. At half of its power, a resistor stays much cooler. On 9 V, a capacitor for 25 V lives longer than one for 10 V. For electrolytic capacitors, there's a famous rule of thumb: **10 °C less doubles their life**.",
          "**FMEA** is a long name for a simple table. You look for failures before they happen. For each one, you give points from 1 to 10 for three questions: how *bad* is it, how *often* will it happen, and how *hard* is it to notice? Then you multiply.",
          "| What fails | Bad | Often | Hard to notice | Product |\n|---|---|---|---|---|\n| Sensor falls out of the pot | 8 | 4 | 7 | **224** |\n| Battery is empty | 5 | 9 | 3 | **135** |\n| Power LED is broken | 2 | 2 | 2 | **8** |",
          "You start with the biggest number. The best cure makes the failure impossible. The second best makes it harmless. The weakest is a sentence in the manual.",
          "**Test like life, only harder.** Cold and warmth, damp air, shaking, a fall from the table, a thousand presses of the button, an empty battery, the wrong plug. Each test has three lines: what do I do, what do I measure, and when has it passed?",
          "**What does a passed test prove?** Ten devices, and none failed. Is that good? The *rule of three* says: after n devices without a failure, you can be 95 % sure that at most about `3 / n` of all devices fail. With 10 devices, that's 30 %. With 300, it's 1 %. So *it worked for me* proves very little."
        ],
        why: "Trust grows slowly and is lost with one failure. Whoever tests honestly sleeps better, and has customers who come back.",
        safety: "Companies test heat, cold and falls in special rooms. Don't try that at home: heated batteries can burn or explode, and no device belongs into an oven or a microwave. Your faults are lines in a file.",
        demo: {
          text: "The rule of 10 degrees. An electrolytic capacitor is made for a certain number of hours at its highest temperature, 105 °C. How long does it live in your device?",
          explorer: {
            sliders: [
              { id: "heat", label: "Temperature of the capacitor", min: 35, max: 105, step: 5, value: 75, unit: "°C" },
              { id: "hours", label: "Life at 105 °C, from the datasheet", min: 1000, max: 10000, step: 1000, value: 2000, unit: "h" }
            ],
            chart: ({ heat, hours }) => ({
              x: { label: "Temperature", unit: "°C", min: 35, max: 105 }, y: { label: "Life in years", unit: "years", max: 15 },
              lines: [{ name: "Running day and night", points: Array.from({ length: 71 }, (_, i) => [35 + i, Math.min(15, hours * 2 ** ((70 - i) / 10) / 8766)]) }],
              marks: [{ x: heat, name: "you" }]
            }),
            reads: ({ heat, hours }) => { const life = hours * 2 ** ((105 - heat) / 10); return [["Life", life > 131000 ? "more than 15 years" : `${Math.round(life / 100) * 100} hours`], ["That's, day and night", life > 131000 ? "a very long time" : `${(life / 8766).toFixed(1)} years`]]; },
            say: ({ heat, hours }) => { const years = hours * 2 ** ((105 - heat) / 10) / 8766; return years < 2 ? "**This part will be the first one to die.** Move it away from the heat, or take a better one." : years < 10 ? "Fine for a device that's switched off at night. For day and night, it should be cooler." : "**Good.** Something else will wear out first."; }
          },
          notes: [
            "From 75 to 65 °C, the life doubles. A few holes in the case can do that.",
            "Old power supplies and TVs often die because of exactly these capacitors, sitting next to something hot.",
            "It's a rule of thumb. Above 15 years, other things decide, such as the rubber seal."
          ]
        },
        practice: {
          text: "Make an FMEA for the [automatic plant care from level 6](#/lesson/electronics/automation/6).",
          steps: [
            { task: "Name three failures that could happen, and what each one would cause.", answer: "For example: the pump doesn't switch off (flood), the container is empty (the plant dries up), the sensor's cable breaks (no watering or too much), the program hangs, the hose slips out of the pot." },
            { task: "The pump doesn't stop: bad 9, often 2, hard to notice 8. The container is empty: bad 6, often 8, hard to notice 5. Which one comes first?", answer: "`9 × 2 × 8 = 144` and `6 × 8 × 5 = 240`. The empty container comes first, although the flood sounds worse. But everything with a 9 or 10 for *bad* needs a cure in any case, whatever the product is." },
            { task: "Find a cure for the flood that makes it harmless, even if the program crashes.", answer: "Only as much water in the container as the tray can hold. Or a second, independent limit: a small timer circuit that cuts the power of the pump after 5 seconds." },
            { task: "How do you test the pump for a whole year within one weekend?", answer: "It runs twice a day for 2 seconds, so about 730 times a year. Let it run every 10 seconds. After two hours, you've done a year. Measure before and after: how many ml per portion?" },
            { task: "You've tested 5 devices for a month, and none failed. What may you tell your customers?", answer: "The truth: *5 devices ran for a month without a failure.* That doesn't prove much. The rule of three is only rough for so few devices, and the exact limit is 45 %. So even a pretty bad device could pass this test by luck." }
          ]
        },
        exercise: {
          kind: "python",
          task: [
            "You've built 12 boards, and a test station has measured each one. The values are in `measurements.csv`. Write the program that evaluates them.",
            "| Column | Allowed |\n|---|---|\n| `volts` | 4.9 to 5.1 |\n| `idle_ma` | 10 to 20 |\n| `celsius` | 19 to 24 |",
            "- `check(row)` gets one line as a dictionary, for example `{\"board\": \"3\", \"volts\": \"5.01\", \"idle_ma\": \"92.5\", \"celsius\": \"21.2\"}`. It returns a list with the names of the columns that aren't fine: `[\"idle_ma\"]`. The limits themselves are still allowed.\n- A value that's missing or isn't a number isn't fine either. **A test that didn't happen isn't a passed test.**\n- `share(rows)` returns how many percent of the boards have passed, as a whole number. Without any boards, it's 0."
          ],
          files: {
            "main.py": code`
              import csv

              LIMITS = {"volts": (4.9, 5.1), "idle_ma": (10, 20), "celsius": (19, 24)}

              def check(row):
                  """Returns the names of all columns that aren't fine"""
                  faults = []
                  if float(row["volts"]) < 4.9:       # only one of six limits so far
                      faults.append("volts")
                  return faults

              def share(rows):
                  """How many percent of the boards have passed?"""
                  return 100

              with open("measurements.csv") as file:
                  rows = list(csv.DictReader(file))

              for row in rows:
                  print("Board", row["board"], check(row) or "ok")
              print(share(rows), "% passed")
            `,
            "measurements.csv": "board,volts,idle_ma,celsius\n1,5.02,14.8,21.4\n2,4.97,15.1,21.9\n3,5.01,92.5,21.2\n4,5.00,14.6,21.7\n5,3.91,11.2,21.5\n6,5.03,15.3,-40.0\n7,4.98,14.9,21.8\n8,5.01,,21.6\n9,5.10,15.0,22.3\n10,4.99,15.2,21.1\n11,5.00,14.7,error\n12,5.02,14.9,21.5\n"
          },
          tests: code`
            def _row(volts="5.0", idle="15", celsius="21"):
                return {"board": "1", "volts": volts, "idle_ma": idle, "celsius": celsius}

            def _faults(*values):
                return sorted(program.get("check")(_row(*values)))

            def test_good():
                """A good board has no faults"""
                assert _faults() == [], f"I got {_faults()}."

            def test_each():
                """Too low and too high, in every column"""
                for values, name in [(("4.8",), "volts"), (("5.2",), "volts"), (("5.0", "9.5"), "idle_ma"), (("5.0", "92.5"), "idle_ma"), (("5.0", "15", "-40.0"), "celsius"), (("5.0", "15", "30"), "celsius")]:
                    assert _faults(*values) == [name], f"With the values {_row(*values)}, only {name} should be reported. I got {_faults(*values)}."

            def test_limits():
                """Exactly at the limit is still fine"""
                assert _faults("4.9", "10", "19") == [] and _faults("5.1", "20", "24") == [], "4.9 and 5.1 volts, 10 and 20 mA, 19 and 24 degrees are allowed."

            def test_missing():
                """Missing values and words count as faults"""
                assert _faults("5.0", "") == ["idle_ma"], "An empty value should be reported."
                assert _faults("5.0", "15", "error") == ["celsius"], "The word error should be reported."

            def test_several():
                """Several faults on one board"""
                assert _faults("3.1", "", "80") == ["celsius", "idle_ma", "volts"], f"All three columns are bad. I got {_faults('3.1', '', '80')}."

            def test_share():
                """The share of good boards"""
                share = program.get("share")
                assert share([_row(), _row(), _row(), _row("3")]) == 75, f"3 of 4 boards are good, so 75. I got {share([_row(), _row(), _row(), _row('3')])}."
                assert share([_row("3")]) == 0, "If the only board is bad, it's 0."
                assert share([_row(), _row(), _row("3")]) == 67, "2 of 3 are 66.7 percent, rounded 67."

            def test_none():
                """No boards at all: 0, and no crash"""
                assert program.get("share")([]) == 0, "Without boards, nothing has passed. The answer should be 0."
          `,
          hints: [
            "Go through the limits with a loop: `for name, (low, high) in LIMITS.items():`. Then you need the comparison only once.",
            "`float(\"\")` and `float(\"error\")` raise a `ValueError`. Put `try:` and `except ValueError:` around it, and report the column in this case.",
            "A board has passed if its list is empty: `good = sum(1 for row in rows if not check(row))`. Handle the empty list before you divide."
          ],
          solution: {
            "main.py": code`
              import csv

              LIMITS = {"volts": (4.9, 5.1), "idle_ma": (10, 20), "celsius": (19, 24)}

              def check(row):
                  """Returns the names of all columns that aren't fine"""
                  faults = []
                  for name, (low, high) in LIMITS.items():
                      try:
                          fine = low <= float(row[name]) <= high
                      except ValueError:              # empty, or not a number
                          fine = False
                      if not fine:
                          faults.append(name)
                  return faults

              def share(rows):
                  """How many percent of the boards have passed?"""
                  if not rows:
                      return 0
                  good = sum(1 for row in rows if not check(row))
                  return round(100 * good / len(rows))

              with open("measurements.csv") as file:
                  rows = list(csv.DictReader(file))

              for row in rows:
                  print("Board", row["board"], check(row) or "ok")
              print(share(rows), "% passed")
            `
          }
        },
        quiz: [
          { ask: "You've tested 30 devices, and none failed. What do you know?", options: [
            { text: "That no device will fail", why: "You've only seen 30. The 31st could be the first one." },
            { text: "That probably at most about 10 % would fail in this test", right: true, why: "That's the rule of three: `3 / 30`. If you want to promise 1 %, you have to test 300." },
            { text: "Nothing at all", why: "It's less than most people think, but it isn't nothing." }
          ] },
          { ask: "A capacitor sits next to a hot regulator, at 85 °C. You move it, and now it's at 65 °C. What does that change?", options: [
            { text: "It lives about four times as long", right: true, why: "Twice 10 °C less, so twice the double." },
            { text: "It lives about 20 % longer", why: "The effect is much stronger. Each 10 °C doubles the life." },
            { text: "Nothing, because it's made for 105 °C", why: "It survives 105 °C, but only for the number of hours in the datasheet." }
          ] },
          { ask: "Your FMEA shows that a battery could be put in backward. Which cure is the best?", options: [
            { text: "A warning in the manual", why: "It's the weakest one. Hardly anybody reads it, and nobody remembers it." },
            { text: "A diode, so that nothing gets broken", why: "That's the second best. The mistake still happens, but it does no harm." },
            { text: "A battery compartment in which it only fits one way round", right: true, why: "What can't happen doesn't need a warning. The best devices have both, the shape and the diode." }
          ] }
        ],
        project: {
          title: "A product you can trust",
          brief: [
            "Bring a device to a state that you'd put your name on. You find out how it can fail, build all these faults on the screen, repair what breaks, and prove with a report that it's reliable.",
            "This is the last project before your final one. The device is a frost alarm on the pretend Uno, and it has weak points on purpose. If you like, use your own [temperature monitor from level 4](#/lesson/electronics/no-delay/6) instead."
          ],
          kind: "arduino",
          files: {
            "sketch.ino": code`
              // A frost alarm. It works, as long as nothing goes wrong.
              const int SENSOR = A0;       // TMP36
              const int ALARM = 8;

              void setup() {
                pinMode(ALARM, OUTPUT);
                Serial.begin(9600);
              }

              void loop() {
                float degrees = (analogRead(SENSOR) * 5.0 / 1024.0 - 0.5) * 100.0;
                digitalWrite(ALARM, degrees < 3.0 ? HIGH : LOW);
                Serial.println(degrees, 1);
                delay(500);
              }
            `,
            "world.js": code`
              // A night of 40 seconds. The temperature falls from 10 to -2 degrees and rises again.
              const degrees = (t) => 4 + 6 * Math.cos(t / 40 * 2 * Math.PI);
              world.seconds(40);
              world.name("A0", "Sensor");
              world.name(8, "Alarm");
              world.volts("A0", (t) => 0.5 + degrees(t) / 100);

              // FAULTS: take away the slashes in front of one line at a time
              // world.volts("A0", 0);                                                                    // the cable is broken
              // world.volts("A0", 5);                                                                    // the sensor is shorted to 5 V
              // world.volts("A0", (t) => 0.5 + degrees(t) / 100 + (Math.sin(t * 97) > 0.95 ? 0.4 : 0));  // noise
              // world.volts("A0", (t) => (t > 12 && t < 14 ? 0 : 0.5 + degrees(t) / 100));               // a loose contact
              // world.volts("A0", 0.57);                                                                 // it's frozen at 7 degrees
            `
          },
          steps: [
            "Run it without a fault. When does the alarm come on, and when does it go off?",
            "Make the FMEA: at least ten possible failures with points. Choose the five biggest.",
            "Switch on the five faults in `world.js`, one after the other. Note what the device does, and what it should do.",
            "Find a cure for each one. First try to make the failure impossible, then harmless.",
            "Which fault is the most dangerous, because nobody notices it? How could the device notice it?",
            "Write the test plan: at least eight tests, each with *what do I do*, *what do I look at* and *passed if*.",
            "After your last change, repeat all tests. Write down both results, before and after.",
            "Run it for a long time: 600 seconds. Does anything change?",
            "Write the test report: what you tested, what failed, what you changed, and what you still can't promise."
          ]
        }
      }
    ]
  });
})();
