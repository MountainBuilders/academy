// level-5.js = Electronics, level 5: Advanced Electronics.
// circuit`...` draws a diagram, code`...` holds the text of a circuit for the workbench or a program.
// The pictures of solder joints and circuit boards are circuits too, made of "shape" lines.
(() => {
  const { code, lessonCircuit: circuit } = MB;
  const amount = (value, unit) => MB.circuit.amount(value, unit);

  MB.addLevel("electronics", {
    title: "Advanced Electronics",
    text: "This is where simple circuits turn into devices. You design steady power supplies, clean up signals, let chips talk to each other, protect a circuit from people, find out how soldering works, track faults like a professional, and plan a circuit board.",
    skills: ["Designing a power supply", "Filtering signals", "Connecting chips with UART, I2C and SPI", "Protecting circuits", "Recognizing good solder joints", "Planning a circuit board", "Finding faults systematically"],
    project: "pcb-design",
    lessons: [
      // ------------------------------------------------------------ LESSON 5.1
      {
        id: "power-regulation",
        title: "A steady voltage from anything",
        goal: "Choose and calculate a voltage regulator that doesn't overheat.",
        minutes: 55,
        words: ["regulator", "7805", "ldo", "buck converter", "step-down", "boost", "power supply", "dropout", "efficiency", "heat sink", "3.3 v", "5 v"],
        explain: [
          "A 9 V battery starts at 9.5 V and ends at 6 V. A chip wants 5.0 V all the time, or 3.3 V, and not a volt more. The part in between is a **voltage regulator**. There are two families, and choosing the wrong one is the most common reason for a hot device.",
          "| | Linear regulator | Switching converter (buck) |\n|---|---|---|\n| How it works | burns what's too much | cuts the voltage into slices and smooths them |\n| Examples | 7805, AMS1117 | finished module with a small coil on it |\n| Efficiency | often only 30 to 60 % | 85 to 95 % |\n| Heat | a lot | a little |\n| Noise | very quiet | some ripple |\n| Good for | small currents, small differences | everything above about 200 mA |",
          "A linear regulator is easy to understand. The same current flows in and out. The volts that are too many stay in the regulator and turn into heat: `heat = (V in − V out) × I`.",
          circuit`
            title The classic: a 7805 with its two capacitors, close to its legs
            battery 0,0 0,5 B1 9V left
            wire 0,0 6,0
            capacitor 4,0 4,5 C1 330n
            chip 7,-1 5,2.5 U1 "7805" left=IN:1 right=OUT:1 bottom=GND:2.5
            wire 13,0 18,0
            capacitor 15,0 15,5 C2 100n
            resistor 18,0 18,5 RL 50 show="your circuit"
            wire 9.5,2.5 9.5,5
            wire 0,5 18,5
          `,
          "**How hot is too hot?** A regulator in the usual TO-220 case without a heat sink gets about **60 °C hotter for each watt**. Inside, it may reach 125 °C at most. In a room with 25 °C, that means: 1 W is fine, 1.5 W is the limit. Above that you need a heat sink, or better, a switching converter.",
          "**Dropout.** A linear regulator needs a little more at its input than it gives out. The old 7805 needs about 2 V more, so at least 7 V. If the battery falls below that, the output falls too. *LDO* regulators (low dropout) are happy with a few tenths of a volt.",
          "**Switching converters** also exist the other way round: a *boost* converter makes 5 V out of one 1.5 V cell. That's not free energy. The power stays the same, so the current at the input is higher. Engineers mostly use them as finished modules. Their circuit board is part of the design, and that's a science of its own."
        ],
        why: "Every device needs a power supply, and it decides about battery life, heat and reliability. If yours isn't stable, all the rest of your work isn't either.",
        safety: ["**Never open a power adapter**, not even one that's unplugged. Its capacitors can hold a deadly voltage.", "Real regulators get hot enough to burn skin. In the lab, you calculate the heat instead of feeling it."],
        demo: {
          text: "A device needs 5 V. Change the input voltage and the current, and compare how much heat both families make.",
          explorer: {
            sliders: [
              { id: "input", label: "Input voltage", min: 6, max: 15, step: 0.5, value: 9, unit: "V" },
              { id: "current", label: "Current of your circuit", min: 50, max: 1000, step: 50, value: 300, unit: "mA" }
            ],
            chart: ({ input, current }) => ({
              x: { label: "Current of your circuit", unit: "mA", max: 1000 }, y: { label: "Heat", unit: "W", max: 10 },
              lines: [
                { name: "Linear", points: Array.from({ length: 41 }, (_, i) => [i * 25, (input - 5) * i * 0.025]) },
                { name: "Switching", points: Array.from({ length: 41 }, (_, i) => [i * 25, 5 * i * 0.025 * (1 / 0.9 - 1)]) }
              ],
              marks: [{ y: 1.5, name: "limit without heat sink" }, { x: current, name: "you" }]
            }),
            reads: ({ input, current }) => {
              const heat = (input - 5) * current / 1000;
              return [["Heat, linear", MB.circuit.amount(heat, "W")], ["Heat, switching (90 %)", MB.circuit.amount(5 * current / 1000 * (1 / 0.9 - 1), "W")], ["Linear regulator gets", heat > 4 ? "far too hot" : `about ${Math.round(25 + heat * 60)} °C`], ["Efficiency, linear", `${Math.round(500 / input)} %`]];
            },
            say: ({ input, current }) => {
              const heat = (input - 5) * current / 1000;
              return input < 7 ? "**Careful:** a 7805 needs at least 7 V. Below that, its output is no longer 5 V. Here you'd need an LDO." : heat > 1.6 ? "**Too hot for a linear regulator** without a heat sink. Take a switching converter." : heat > 0.8 ? "It works, but it gets hot. Is there air around it?" : "A linear regulator is fine here: simple, cheap and quiet.";
            }
          },
          notes: [
            "The efficiency of a linear regulator only depends on the two voltages: 5 V out of 15 V is 33 %, no matter how good the part is.",
            "With 9 V and 300 mA, you already have 1.2 W and nearly 100 °C.",
            "The switching line hardly rises. That's why every phone charger uses this method."
          ]
        },
        practice: {
          text: "A small weather station needs 5 V and 100 mA. You have a 9 V block with 500 mAh.",
          steps: [
            { task: "How much heat does a 7805 make? How hot does it get in a room with 25 °C?", answer: "`(9 − 5) × 0.1 = 0.4 W`. That's `0.4 × 60 = 24 °C` more, so about 49 °C. No problem." },
            { task: "How long does the battery last?", answer: "The same 100 mA come out of the battery: `500 / 100 = 5 hours`. That's not much for a weather station." },
            { task: "And with a switching converter that's 90 % efficient?", answer: "The device needs `5 V × 0.1 A = 0.5 W`. The battery has to give `0.5 / 0.9 = 0.56 W`, and at 9 V that's 62 mA. So it lasts `500 / 62 = 8 hours`." },
            { task: "What happens with the 7805 when the battery is down to 6.5 V?", answer: "It needs about 7 V, so its output falls below 5 V. The chips may still work or do strange things. A clean design switches off before that, or uses an LDO." },
            { task: "What would you really do for a weather station?", answer: "Question the design. A 9 V block is expensive and small. Four AA cells cost less and hold about three times as much energy. And the program could sleep most of the time. You'll do that in level 7." }
          ]
        },
        exercise: {
          kind: "numbers",
          task: ["A robot has a **12 V** battery. Its electronics needs **5 V and 600 mA**. A friend suggests a 7805 because it's so simple. Check the idea with numbers.", "Use 60 °C for each watt, a room with 25 °C, and 90 % efficiency for the switching converter."],
          fields: [
            { label: "Heat in the 7805", answer: 4.2, margin: 0.02, unit: "W", help: "The volts that are too many, times the current in amperes." },
            { label: "Temperature it would reach without a heat sink", answer: 277, margin: 2, unit: "°C", help: "60 °C for each watt, and don't forget the 25 °C of the room." },
            { label: "Power that the electronics really uses", answer: 3, margin: 0.01, unit: "W", help: "5 V times 0.6 A." },
            { label: "Power that the switching converter takes from the battery", answer: 3.33, margin: 0.03, unit: "W", help: "Only 90 % of it arrive. So divide by 0.9." },
            { label: "Current from the battery with the switching converter", answer: 278, margin: 3, unit: "mA", help: "Its power, divided by 12 V." }
          ],
          hints: [
            "With the linear regulator, all 600 mA flow through it, and 7 V stay in it.",
            "The limit is 125 °C. Is your second answer above it? Then the idea doesn't work, whatever the part costs.",
            "For the converter, think in watts: what goes out, divided by the efficiency, is what goes in."
          ],
          solution: "1. `(12 − 5) × 0.6 = 4.2 W`\n2. `25 + 4.2 × 60 = 277 °C`. It would switch itself off or die long before that.\n3. `5 × 0.6 = 3 W`\n4. `3 / 0.9 = 3.33 W`, so only 0.33 W become heat.\n5. `3.33 / 12 = 0.278 A = 278 mA`. With the 7805 it would be 600 mA. So the converter also doubles the time the battery lasts."
        },
        quiz: [
          { ask: "Your 7805 gets 6 V at its input. What comes out?", options: [
            { text: "5 V, because that's what it's made for", why: "It needs about 2 V more than it gives out." },
            { text: "6 V, it just passes them on", why: "It always takes some volts for itself." },
            { text: "Something around 4 V, and not stable", right: true, why: "Below 7 V it can't regulate anymore. That's called dropout." }
          ] },
          { ask: "A boost converter makes 5 V and 200 mA out of 2.5 V. What flows at its input?", options: [
            { text: "200 mA, like at the output", why: "Then it would give out more power than it gets." },
            { text: "A little more than 400 mA", right: true, why: "Half the voltage needs twice the current, plus the losses." },
            { text: "100 mA, because the voltage doubles", why: "It's the other way round. Power has to come from somewhere." }
          ] },
          { ask: "When is a linear regulator the better choice?", options: [
            { text: "For a sensor with 5 mA that needs a very quiet supply", right: true, why: "The heat is tiny, and there's no ripple that could disturb the measurement." },
            { text: "For a light strip with 1 A on 12 V", why: "It would have to burn several watts." },
            { text: "Whenever the battery should last long", why: "It wastes everything above the output voltage." }
          ] }
        ],
        project: {
          title: "A power supply on the screen",
          brief: ["A regulator keeps the voltage steady, no matter how much current you take. Look inside the idea: in the [Circuit Lab](#/lab/electronics/power-regulation), a Zener diode and a transistor make about 4.5 V out of 9 V. Then measure how good it is, like the datasheet of a bought one."],
          lab: code`
            battery 1,1 1,9 B1 9V
            fuse 1,1 4,1 F1 500m
            wire 4,1 10,1
            resistor 6,1 6,5 R1 470
            zener 6,9 6,5 Z1 5.1V
            wire 6,5 9,5
            npn 9,5 10,4 10,6 Q1
            wire 10,4 10,1
            wire 10,6 14,6
            resistor 14,6 14,9 R2 1k
            wire 1,9 14,9
          `,
          steps: [
            "Find the parts: the fuse, the Zener diode with its resistor, the transistor, and the load R2. What does each one do?",
            "Measure the voltage at the Zener diode and at the load. The difference is what the transistor needs.",
            "Change the load to 470 Ω, 220 Ω and 100 Ω. Note volts and current each time. How steady is the output?",
            "Set the battery to 12 V. How much does the output change?",
            "Work out the heat in Q1 for each load: volts across it, times current. Which case makes the most?",
            "Try 47 Ω with the 12 V battery. What does the lab say, and why do real regulators need a heat sink?",
            "Now calculate a 7805 that gets 9 V and delivers 300 mA. How much heat is that?",
            "Write a small datasheet: output voltage, change under load, highest useful current, heat."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 5.2
      {
        id: "signals-filters",
        title: "Signals: finding the useful part",
        goal: "Separate a signal from its noise, with two parts or with one line of code.",
        minutes: 60,
        words: ["signal", "noise", "filter", "low-pass", "high-pass", "cutoff frequency", "frequency", "hertz", "sampling", "aliasing", "smoothing", "rc filter"],
        explain: [
          "A **signal** is a voltage that carries information: how warm it is, what somebody says, how fast a wheel turns. **Noise** is everything else that sits on top of it: hum from the wall wiring, crackling from motors, tiny errors of the converter.",
          "The trick for separating them: they usually change at different speeds. How often something repeats per second is its **frequency**, measured in hertz (Hz). The temperature of a room changes within minutes. The hum of the power grid has 60 Hz in North America and 50 Hz in Europe. Speech is between about 100 and 8000 Hz.",
          "A **low-pass filter** lets slow changes through and holds back fast ones. You already know its two parts:",
          circuit`
            title A low-pass filter: R and C, and nothing else
            text 0,-0.6 "sensor with noise" small left
            resistor 0,0 5,0 R1 10k
            wire 5,0 9,0
            capacitor 5,0 5,3 C1 1u
            ground 5,3
            text 9.2,0 "clean signal" small left
          `,
          "C1 has to be filled and emptied through R1. For slow changes, there's enough time. For fast ones, there isn't. The border between slow and fast is the **cutoff frequency**: `f = 1 / (2π × R × C)`. Here it's `1 / (6.28 × 10,000 × 0.000001) = 16 Hz`. Everything far above that hardly gets through.",
          "Swap the two parts, and you get a **high-pass**. It holds back what's slow and only passes on changes. Microphone circuits use that.",
          "**The same filter as a line of code:** `smooth = smooth + 0.1 * (new - smooth)`. The new value pulls the old one a tenth of the way toward itself. That's exactly what happens to the capacitor. If you make the 0.1 smaller, it gets calmer, but also slower.",
          "**How often do you have to measure?** At least twice as fast as the fastest thing in the signal, better ten times. If you measure too slowly, you see things that don't exist. In movies, wheels sometimes seem to turn backward for the same reason. It's called **aliasing**, and no program can repair it afterward."
        ],
        why: "Real sensors never give you a clean line. Whether your device works well or gets nervous often depends on a single resistor and a capacitor.",
        demo: {
          text: "A slow signal of 3 Hz, with a strong hum of 60 Hz on top. Move the cutoff frequency and look for the best place.",
          explorer: {
            sliders: [{ id: "cutoff", label: "Cutoff frequency of the filter", min: 1, max: 150, step: 1, value: 60, unit: "Hz" }],
            chart: ({ cutoff }) => {
              const pass = (f) => [1 / Math.hypot(1, f / cutoff), -Math.atan(f / cutoff)];
              const [[a, p], [b, q]] = [pass(3), pass(60)];
              const times = Array.from({ length: 401 }, (_, i) => i * 0.0015);
              return {
                x: { label: "Time", unit: "s", max: 0.6 }, y: { label: "Voltage", unit: "V", max: 3.3 }, table: false,
                lines: [
                  { name: "Before the filter", color: "quiet", points: times.map((t) => [t, 1.65 + Math.sin(18.85 * t) + 0.45 * Math.sin(377 * t)]) },
                  { name: "After the filter", color: 0, points: times.map((t) => [t, 1.65 + a * Math.sin(18.85 * t + p) + b * 0.45 * Math.sin(377 * t + q)]) }
                ]
              };
            },
            reads: ({ cutoff }) => [["Hum that's left", `${Math.round(100 / Math.hypot(1, 60 / cutoff))} %`], ["Signal that's left", `${Math.round(100 / Math.hypot(1, 3 / cutoff))} %`], ["R for a capacitor of 1 µF", MB.circuit.amount(1 / (2 * Math.PI * cutoff * 1e-6), "Ω")]],
            say: ({ cutoff }) => (cutoff > 40 ? "Too much of the hum still gets through." : cutoff > 5 ? "**A good place.** The signal passes, and most of the hum is gone. Look closely: it's also a little late." : "The hum is gone, but the signal gets smaller and later too. The filter is too slow.")
          },
          notes: [
            "The border isn't a wall. At the cutoff frequency itself, about 70 % still get through. Far above it, less and less.",
            "Every filter delays the signal. For a thermometer that doesn't matter. For a robot that has to keep its balance, it does.",
            "The further apart signal and noise are, the easier it gets. If both have the same speed, no filter of this kind can help."
          ]
        },
        practice: {
          text: "Now in software. The program reads a noisy sensor at GP26 every 5 milliseconds. It also puts the result out at GP15, only so you can see it in the recording.",
          kind: "python",
          files: {
            "main.py": code`
              from machine import ADC, PWM, Pin
              import time

              sensor = ADC(26)
              result = PWM(Pin(15), freq=1000)     # only for looking at it

              PART = 1.0       # 1.0 = no filter at all
              smooth = 1.6

              while True:
                  new = sensor.read_u16() / 65535 * 3.3
                  smooth = smooth + PART * (new - smooth)
                  result.duty_u16(int(smooth / 3.3 * 65535))
                  time.sleep(0.005)
            `
          },
          world: code`
            world.name(26, "Sensor")
            world.name(15, "Result")
            world.volts(26, lambda t: 1.6 + 0.9 * math.sin(t * 3.14) + 0.35 * math.sin(t * 407) + 0.2 * math.sin(t * 1009))
            world.seconds(4)
          `,
          steps: [
            { task: "Run it and compare both lines in the recording.", answer: "They look the same. With 1.0, the new value replaces the old one completely." },
            { task: "Change `PART` to 0.1 and run it again.", answer: "Much calmer. Each new value only counts for a tenth, so single jumps hardly matter." },
            { task: "Now try 0.01. What's the price?", answer: "The line is perfectly smooth, but it comes late and doesn't reach the top anymore. The filter is slower than the signal." },
            { task: "Work out how slow the filter is with 0.1: divide the pause of 0.005 s by 0.1.", answer: "0.05 seconds. That's its time constant, the same as R × C. A resistor of 50 kΩ with 1 µF would do the same." },
            { task: "One wild value of 3.3 V appears among many of 1.0 V. How far does `smooth` jump with 0.1? What would be even better against single wild values?", answer: "`0.1 × 2.3 = 0.23 V`. Against single outliers, the *median* is better: take five values, sort them and use the middle one. The wild one ends up at the edge and doesn't count at all." }
          ]
        },
        exercise: {
          kind: "python",
          task: ["Write the heart of a **step counter**. An acceleration sensor gives you 50 values per second. Standing still, it shows about 1.0. With each step, the value goes up for a moment, and there's noise on top.", "Write the function `count_steps(samples)`:", "1. Smooth the values: `smooth` starts at 1.0, and each new value counts for a fifth (0.2).\n2. A step begins when `smooth` rises above **1.2**.\n3. The next step can only be counted after `smooth` has fallen below **1.1**."],
          files: {
            "main.py": code`
              def count_steps(samples):
                  steps = 0
                  for value in samples:
                      if value > 1.2:          # counts every single value, also the noise
                          steps = steps + 1
                  return steps

              # A short test with two steps. What does it say now?
              still = [1.0, 1.05, 0.95, 1.0, 1.0] * 3
              step = [1.5, 1.9, 1.9, 1.6]
              print("Steps:", count_steps(still + step + still + step + still))
            `
          },
          tests: code`
            import math

            def _walk(steps, noise=0.0, speed=1.8, before=50):
                """Acceleration values for somebody who stands still, walks some steps and stands still again"""
                length = int(50 / speed)
                values = [1.0] * before
                for n in range(steps):
                    values += [1 + 0.6 * max(0, math.sin(2 * math.pi * i / length)) for i in range(length)]
                values += [1.0] * 30
                return [v + noise * (1 if i % 2 else -1) * (0.6 + 0.4 * math.sin(i * 1.7)) for i, v in enumerate(values)]

            def _expect(samples, right, what):
                got = program.get("count_steps")(samples)
                assert got == right, f"{what}: it should count {right}, and it counts {got}."

            def test_still():
                """Standing still with noise: 0 steps"""
                _expect([1 + (0.3 if i % 2 else -0.3) for i in range(200)], 0, "Nobody moves, there's only noise")

            def test_ten():
                """Ten clean steps"""
                _expect(_walk(10), 10, "Ten steps without noise")

            def test_noise():
                """25 steps with a lot of noise"""
                _expect(_walk(25, noise=0.3), 25, "25 steps with noise")

            def test_slow():
                """7 slow steps"""
                _expect(_walk(7, noise=0.2, speed=1.1), 7, "7 slow steps")

            def test_knock():
                """A knock on the table isn't a step"""
                _expect([1.0] * 40 + [1.8] + [1.0] * 40, 0, "One single high value")
          `,
          hints: [
            "You need three variables before the loop: `steps = 0`, `smooth = 1.0`, and one that remembers whether you're in the middle of a step, for example `up = False`.",
            "In the loop, first update `smooth`. After that, only look at `smooth`, and never at `value` again.",
            "Two cases: `if not up and smooth > 1.2:` a new step begins. `elif up and smooth < 1.1:` it's over, so set `up = False`."
          ],
          solution: {
            "main.py": code`
              def count_steps(samples):
                  steps = 0
                  smooth = 1.0
                  up = False                 # are we in the middle of a step?
                  for value in samples:
                      smooth = smooth + 0.2 * (value - smooth)   # low-pass filter
                      if not up and smooth > 1.2:                # a step begins
                          up = True
                          steps = steps + 1
                      elif up and smooth < 1.1:                  # it's over
                          up = False
                  return steps

              still = [1.0, 1.05, 0.95, 1.0, 1.0] * 3
              step = [1.5, 1.9, 1.9, 1.6]
              print("Steps:", count_steps(still + step + still + step + still))
            `
          }
        },
        quiz: [
          { ask: "Your temperature sensor picks up a hum of 60 Hz. Which filter helps?", options: [
            { text: "A high-pass at 60 Hz", why: "It would hold back the temperature, because that changes slowly, and let the hum through." },
            { text: "A low-pass at 1 Hz", right: true, why: "Temperatures change slowly. Everything faster than 1 Hz can only be noise here." },
            { text: "A low-pass at 600 Hz", why: "60 Hz is far below 600 Hz, so the hum gets through." }
          ] },
          { ask: "You measure a vibration of 100 Hz exactly 100 times per second. What do you see?", options: [
            { text: "A flat line, as if nothing were moving", right: true, why: "You always hit the same point of the wave. You have to measure at least twice as often, better ten times." },
            { text: "The vibration, exactly as it is", why: "One value per wave can't show its shape." },
            { text: "Only noise", why: "The values are clean, but they're misleading." }
          ] },
          { ask: "You make a filter much slower. What do you lose?", options: [
            { text: "Accuracy, because the average gets wrong", why: "For a constant value, a slow filter is even more accurate." },
            { text: "Nothing, calmer is always better", why: "The signal comes later and gets smaller if it changes quickly." },
            { text: "The device reacts later to real changes", right: true, why: "Calm and fast are opposites. You choose what the job needs." }
          ] }
        ],
        project: {
          title: "Clap switch",
          brief: ["Program a light that switches with two claps. That sounds like a toy, but it's real signal processing: a sound among other sounds, with noise, a threshold and a timing rule. The hard part isn't to notice the claps. It's to ignore everything else.", "The pretend room in `world.py` has a quiet hum, somebody who is talking, and four claps."],
          kind: "python",
          files: {
            "main.py": code`
              # Clap switch. First it only looks: what's the loudest value in each tenth of a second?
              from machine import ADC, Pin
              from time import sleep_ms, ticks_ms

              microphone = ADC(26)
              light = Pin(15, Pin.OUT)
              MIDDLE = 32768                        # silence is half of the voltage

              while True:
                  loudest = 0
                  for _ in range(50):
                      loudest = max(loudest, abs(microphone.read_u16() - MIDDLE))
                      sleep_ms(2)
                  print(ticks_ms(), loudest)
            `,
            "world.py": code`
              # A pretend room with noise, somebody who is talking, and claps
              from math import exp, sin

              CLAPS = [1.0, 1.4, 4.0, 4.5]          # two claps, a pause, and two more

              def sound(t):
                  volts = 1.65 + 0.04 * sin(377 * t)                    # a quiet hum
                  if 2.2 < t < 3.2:
                      volts += 0.35 * sin(900 * t) * sin(9 * t)         # talking
                  for clap in CLAPS:
                      if 0 <= t - clap < 0.05:
                          volts += 1.5 * exp(-60 * (t - clap)) * sin(6000 * t)
                  return volts

              world.volts(26, sound)
              world.name(15, "Light")
              world.seconds(6)
            `
          },
          steps: [
            "Run the program and read the values. What's different about a clap?",
            "How often do you have to measure to catch a clap of about 10 milliseconds?",
            "Work with the distance from the middle: `abs(value - middle)`. Find a threshold.",
            "Write the rule: two claps, at least 0.15 and at most 0.8 seconds apart. Then the light switches.",
            "Add more sounds to `world.py`: three claps in a row, one single clap, a clap that's far away, louder talking.",
            "Count the mistakes, change one number, and test again. Do it three times and note the results.",
            "Write down which mistake is worse for a user: missing a clap or a false alarm? Set the threshold with that in mind."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 5.3
      {
        id: "uart",
        title: "UART: two devices talk",
        goal: "Connect two devices with two wires, and design messages that can't be misunderstood.",
        minutes: 55,
        words: ["uart", "serial", "tx", "rx", "baud", "protocol", "command", "ascii", "communication", "gps", "bluetooth module", "level shifter"],
        explain: [
          "Two chips want to exchange information. The simplest way is **UART**, also called a serial connection. Your Arduino has used it all along, for `Serial.println`. GPS receivers, Bluetooth modules and many sensors speak it too.",
          circuit`
            title TX of one side goes to RX of the other. And they share the ground.
            chip 0,0 4.5,5 U1 "Arduino" right=TX:1,RX:2.5,GND:4
            chip 14,0 4.5,5 U2 "GPS" left=RX:1,TX:2.5,GND:4
            arrow 5.5,1 13,1
            arrow 13,2.5 5.5,2.5
            wire 5.5,4 13,4
          `,
          "**TX** means *transmit* and **RX** means *receive*. What one says, the other has to hear, so the wires cross. TX to TX is the most common mistake. Usually nothing breaks, but nothing arrives either.",
          "Nobody sends a clock. Both sides agree on a speed beforehand, the **baud rate**. 9600 baud means 9600 bits per second. If the two don't match, you see garbage like `ÿ¥ø`. Whenever you see that, check the baud rate first.",
          "Each letter travels as a small package. The line rests at HIGH. A **start bit** (LOW) says: *now it begins*. Then come 8 bits of data, and at the end a **stop bit** (HIGH).",
          circuit`
            title The letter A at 9600 baud. Each bit lasts 104 µs.
            text -0.4,0 "HIGH" small right
            text -0.4,2.5 "LOW" small right
            wire 0,0 1.6,0 1.6,2.5 3.2,2.5 3.2,0 4.8,0 4.8,2.5 12.8,2.5 12.8,0 14.4,0 14.4,2.5 16,2.5 16,0 19.2,0
            text 0.8,3.6 "rest" small
            text 2.4,3.6 "start" bold
            text 4,3.6 "1"
            text 5.6,3.6 "0"
            text 7.2,3.6 "0"
            text 8.8,3.6 "0"
            text 10.4,3.6 "0"
            text 12,3.6 "0"
            text 13.6,3.6 "1"
            text 15.2,3.6 "0"
            text 16.8,3.6 "stop" bold
            text 18.5,3.6 "rest" small
          `,
          "Every letter has a number, and A is 65. In bits, that's `01000001`. UART sends the last bit first, so on the wire you see it backward. With start and stop, each letter takes 10 bits. So 9600 baud carries 960 letters per second.",
          "**What do they say to each other?** You decide. The rules are called a **protocol**. A good one answers three questions: Where does a message end? (Often with a line break.) How do I notice that something got damaged? (With a check number at the end.) And what happens if a message makes no sense? (Never guess. Answer with an error.)",
          "**5 V meets 3.3 V.** An Arduino sends with 5 V, and that's too much for a Pico or a GPS module. Two resistors solve it: 1 kΩ in the wire, 2 kΩ to ground. That makes 3.3 V out of 5 V. In the other direction, you don't need anything, because an Uno already takes 3 V for HIGH."
        ],
        why: "As soon as two devices have to cooperate, somebody has to define the language. A clear protocol saves you more trouble than any faster chip.",
        safety: "In real devices, the grounds are connected first, and the signal wires after that. Two plus poles of devices with their own power supplies are never connected. One would push its current into the other.",
        demo: {
          text: "A person types into the Serial Monitor, and the sketch answers. It collects letters until a line break comes. Only then does it look at the message.",
          kind: "arduino",
          files: {
            "sketch.ino": code`
              const int LED = 13;

              void setup() {
                pinMode(LED, OUTPUT);
                Serial.begin(9600);                 // both sides need the same number
                Serial.println("Ready. Type on or off.");
              }

              void loop() {
                if (Serial.available() > 0) {                     // did anything arrive?
                  String message = Serial.readStringUntil('\n');  // everything up to the line break
                  message.trim();                                 // cuts off spaces at both ends

                  if (message == "on") {
                    digitalWrite(LED, HIGH);
                    Serial.println("ok");
                  } else if (message == "off") {
                    digitalWrite(LED, LOW);
                    Serial.println("ok");
                  } else {
                    Serial.println("error: I don't know " + message);
                  }
                }
              }
            `
          },
          world: "world.name(13, \"LED\"); world.type(\"on\\n\", 1); world.type(\"of\\n\", 2.5); world.type(\"off\\n\", 4); world.seconds(5);",
          notes: [
            "Every message gets an answer. The other side always knows whether it was understood.",
            "The second message has a typing mistake. The sketch doesn't guess. It says that it doesn't know the word, and the LED stays as it was.",
            "`'\\n'` is the line break, one single invisible letter. It says: my message is complete."
          ]
        },
        practice: {
          text: "You want to connect a GPS module (3.3 V, 9600 baud) to an Arduino Uno.",
          steps: [
            { task: "Which pins do you connect?", answer: "TX of the module to RX of the Uno, RX of the module to TX of the Uno, and GND to GND. The module gets its power according to its datasheet, often 3.3 V to 5 V." },
            { task: "One of the two signal wires needs resistors. Which one, and why?", answer: "The one from the Uno to the module, because the Uno sends 5 V. In the other direction, the 3.3 V of the module are enough for the Uno." },
            { task: "It only shows strange signs. What's your first idea?", answer: "The baud rate. Both sides need the same number. If it's right, check the ground wire next." },
            { task: "The module sends `$GPGLL,4916.45,N,12311.12,W,225444,A*31`. How would you find out where the message starts, and what the last number is for?", answer: "Every message starts with `$` and ends with a line break. The number after `*` is a check number. The receiver works it out from the letters and compares. If it doesn't match, the message was damaged and gets thrown away." },
            { task: "How long does a message with 48 letters take at 9600 baud?", answer: "48 letters with 10 bits are 480 bits. `480 / 9600 = 0.05 seconds`. So you can send 20 of them per second at most." }
          ]
        },
        exercise: {
          kind: "arduino",
          task: ["Program a **remote control** for a lamp at pin 9. The commands arrive over UART, one per line:", "- `on` switches the lamp fully on, `off` switches it off.\n- `level 120` sets the brightness from 0 to 255 with `analogWrite`.\n- Every valid command is answered with `ok`.\n- Everything else is answered with `error`, and the lamp stays as it is. That's also true for a level below 0 or above 255."],
          files: {
            "sketch.ino": code`
              const int LAMP = 9;

              void setup() {
                pinMode(LAMP, OUTPUT);
                Serial.begin(9600);
              }

              void loop() {
                if (Serial.available() > 0) {
                  String message = Serial.readStringUntil('\n');
                  message.trim();

                  if (message == "on") {
                    analogWrite(LAMP, 255);
                    Serial.println("ok");
                  }
                  // Now off, level and everything else
                }
              }
            `
          },
          world: "world.name(9, \"Lamp\"); world.type(\"on\\n\", 1); world.type(\"level 60\\n\", 2); world.type(\"off\\n\", 3); world.type(\"level 999\\n\", 4); world.seconds(5);",
          tests: code`
            // Sends the commands one second apart and tells you what the lamp did after the last one
            const talk = (...messages) => {
              const run = board.run((world) => { world.typed = []; messages.forEach((message, i) => world.type(message + "\n", i + 1)); world.seconds(messages.length + 2); });
              return { lamp: Math.round(run.value(9, messages.length + 1.5) * 255), answers: run.lines.join(" ") };
            };
            test("on and off work, and both say ok", () => {
              equal(talk("on").lamp, 255);
              const both = talk("on", "off");
              equal(both.lamp, 0);
              equal(both.answers, "ok ok");
            });
            test("level 120 sets the brightness", () => {
              const run = talk("level 120");
              equal(run.lamp, 120);
              equal(run.answers, "ok");
            });
            test("level 0 and level 255 are allowed", () => {
              equal(talk("on", "level 0").lamp, 0);
              equal(talk("level 255").answers, "ok");
            });
            test("level 999 is an error, and the lamp stays as it was", () => {
              const run = talk("level 50", "level 999");
              equal(run.answers, "ok error");
              equal(run.lamp, 50);
            });
            test("level -5 is an error too", () => equal(talk("level -5").answers, "error"));
            test("Unknown words are an error", () => {
              const run = talk("on", "banana", "ON!");
              equal(run.answers, "ok error error");
              equal(run.lamp, 255);
            });
          `,
          hints: [
            "`message.startsWith(\"level \")` tells you whether it's this command. The space at the end belongs to it.",
            "`message.substring(6)` is everything from the seventh letter on. `.toInt()` turns it into a number.",
            "Check the number before you use it: `if (level >= 0 && level <= 255)`. The error at the end belongs in the last `else`. Perhaps you need it twice."
          ],
          solution: {
            "sketch.ino": code`
              const int LAMP = 9;

              void setup() {
                pinMode(LAMP, OUTPUT);
                Serial.begin(9600);
              }

              // Does what the message says. Gives back whether it was understood.
              bool obey(String message) {
                if (message == "on") {
                  analogWrite(LAMP, 255);
                  return true;
                }
                if (message == "off") {
                  analogWrite(LAMP, 0);
                  return true;
                }
                if (message.startsWith("level ")) {
                  int level = message.substring(6).toInt();
                  if (level >= 0 && level <= 255) {      // check first, then use it
                    analogWrite(LAMP, level);
                    return true;
                  }
                }
                return false;
              }

              void loop() {
                if (Serial.available() > 0) {
                  String message = Serial.readStringUntil('\n');
                  message.trim();
                  if (obey(message)) Serial.println("ok");
                  else Serial.println("error");
                }
              }
            `
          }
        },
        quiz: [
          { ask: "Two boards are connected TX to TX and RX to RX. What happens?", options: [
            { text: "They get damaged", why: "Usually not. Two outputs of the same voltage that rest at HIGH survive that." },
            { text: "Nothing arrives, because both talk into the same wire and listen to the other one", right: true, why: "Cross the wires. What one side sends has to end at the receiver of the other." },
            { text: "It works, but only in one direction", why: "Neither direction works. No RX is connected to a TX." }
          ] },
          { ask: "The receiver shows `ÿ¥ø@` instead of words. What do you check first?", options: [
            { text: "Whether both sides use the same baud rate", right: true, why: "With the wrong speed, the bits are read at the wrong moments." },
            { text: "Whether the program has a typing mistake", why: "A typing mistake would give you wrong words, not strange signs." },
            { text: "Whether the wire is long enough", why: "The length only matters at several meters or at very high speeds." }
          ] },
          { ask: "Your robot receives `speed 9O` (with the letter O instead of a zero). What should it do?", options: [
            { text: "Drive at 90, that's surely what was meant", why: "Today it's right. Tomorrow it guesses wrong, and something heavy starts to move." },
            { text: "Drive at 9, because that's what it can read", why: "The number is damaged, so no part of it can be trusted." },
            { text: "Keep its speed and answer with an error", right: true, why: "A message that isn't clear must not move anything. The sender can repeat it." }
          ] }
        ],
        project: {
          title: "Weather messages that can't lie",
          brief: ["Two devices talk to each other. One measures the weather, the other one shows it. You program the receiver, so that it notices damaged messages and a broken cable.", "The file `world.js` plays the sender. A good message looks like `<T21.5;H48;78>`. The last number is the check: add up the codes of all characters before the last `;` (without `<`), and take the rest after dividing by 100."],
          kind: "arduino",
          files: {
            "sketch.ino": code`
              // The receiver. At the moment, it believes everything it hears.

              void setup() {
                Serial.begin(9600);
                Serial.println("Waiting for the weather");
              }

              void loop() {
                if (Serial.available() > 0) {
                  String message = Serial.readStringUntil('>');
                  Serial.println("Heard: " + message);
                  // Step 1: does it start with '<'?
                  // Step 2: cut it into temperature, humidity and check number
                  // Step 3: work out the check number yourself. Is it the same?
                  // Step 4: show the values, or say that the message was damaged
                }
                // Step 5: say so if nothing good has arrived for 10 seconds
              }
            `,
            "world.js": code`
              // The sender, and the cable between both boards
              const message = (words) => "<" + words + ";" + [...words].reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % 100 + ">";

              world.seconds(30);
              world.type(message("T21.5;H48"), 1);
              world.type(message("T21.6;H47"), 4);
              world.type(message("T21.6;H47").replace("6", "9"), 7);    // one digit got damaged on the way
              world.type("H47;x", 10);                                  // only a piece arrived
              world.type(message("T21.8;H46"), 13);                     // after that, the cable is broken
            `
          },
          steps: [
            "Press *Open code* and run it. Which of the five messages are good, and which would you throw away?",
            "Check one good message by hand: add up the codes of its characters. (A is 65, 0 is 48. A table of ASCII codes helps.)",
            "Program the receiver step by step, as the notes in the file say.",
            "Test it with the messages in `world.js`. Exactly three are good.",
            "What does it show when nothing has arrived for 10 seconds? It must not show old values as if they were new.",
            "Write three more damaged messages: two characters swapped, one missing, two messages glued together. Which one slips through?",
            "Write your protocol on one page, so that somebody else could program the sender."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 5.4
      {
        id: "i2c-spi",
        title: "I2C and SPI: many chips on a few wires",
        goal: "Read a sensor chip with the help of its datasheet, and put its bytes together into a number.",
        minutes: 60,
        words: ["i2c", "spi", "bus", "sda", "scl", "address", "register", "byte", "bit", "hexadecimal", "two's complement", "display", "bme280", "tmp102"],
        explain: [
          "UART connects two devices. But a weather station has five sensors, a clock and a display. That's what a **bus** is for: many chips share the same wires.",
          "**I2C** (say *I squared C*) needs only two wires, **SDA** for the data and **SCL** for the clock. Every chip has an **address**, like a house in a street. The microcontroller calls an address, and only that chip answers.",
          circuit`
            title Two chips on the same bus, with two pull-up resistors
            rail 7,0 V1 3.3V
            wire 7,0 9,0
            resistor 7,0 7,3 R1 4.7k left
            resistor 9,0 9,4.5 R2 4.7k
            chip 0,1.5 4,4 U1 "Pico" right=SDA:1.5,SCL:3
            wire 5,3 17.5,3 17.5,6
            wire 5,4.5 19.5,4.5 19.5,6
            wire 12,3 12,6
            wire 14,4.5 14,6
            chip 11,7 4,3 U2 "Sensor 0x48" top=SDA:1,SCL:3
            chip 16.5,7 4,3 U3 "Display 0x3C" top=SDA:1,SCL:3
          `,
          "All chips can only pull the wires down to 0 V. The resistors pull them up again. Without them, the bus is dead. Many finished modules have them on board.",
          "Addresses are usually written in **hexadecimal**, a way of counting with 16 digits: 0 to 9, then A to F. `0x48` is `4 × 16 + 8 = 72`. It's short, and two of these digits always make exactly one byte (8 bits).",
          "**Registers.** Inside a chip there are numbered drawers. In drawer 0 there may be the temperature, in drawer 1 the settings. The datasheet has the list. So reading a sensor means: *chip 0x48, give me 2 bytes from drawer 0*.",
          "**SPI** is the faster relative. It needs a clock, a wire in each direction, and one more *chip select* wire for each chip.",
          "| | UART | I2C | SPI |\n|---|---|---|---|\n| Signal wires | 2 | 2 | 3, plus 1 for each chip |\n| Chips | 2 | up to about 100 | a few |\n| Speed | about 0.1 Mbit/s | 0.1 to 0.4 Mbit/s | 10 Mbit/s and more |\n| Typical | GPS, Bluetooth, debugging | sensors, small displays, clocks | memory cards, big displays, radio |",
          "**From bytes to a number.** A byte only reaches 255, so chips send bigger numbers in two pieces. `high << 8 | low` moves the first one 8 places to the left and puts the second one behind it. It's like writing 4 and 2 next to each other to get 42."
        ],
        why: "Thousands of chips speak I2C or SPI: air quality, motion, distance, time, displays. Once you can read a register, all of them are open to you, even without a finished library.",
        demo: {
          text: "First the program asks who's there. Then it reads the raw bytes of a TMP102, a temperature sensor with the address 0x48.",
          kind: "python",
          files: {
            "main.py": code`
              from machine import I2C, Pin
              import time

              i2c = I2C(0, scl=Pin(1), sda=Pin(0), freq=400000)

              # Calls every address and lists the chips that answer
              for address in i2c.scan():
                  print("Found a chip at", hex(address))

              while True:
                  data = i2c.readfrom_mem(0x48, 0, 2)     # chip 0x48, drawer 0, 2 bytes
                  high, low = data[0], data[1]
                  raw = (high << 8 | low) >> 4            # the last 4 bits aren't used
                  print(f"bytes {high:3} {low:3}   raw {raw}   {raw * 0.0625} degrees")
                  time.sleep(1)
            `
          },
          world: code`
            world.i2c(0x48, lambda register, t: [(int((21 + t / 2) / 0.0625) & 0xFFF) >> 4, (int((21 + t / 2) / 0.0625) & 15) << 4])
            world.i2c(0x3C, lambda register, t: [0, 0])
            world.seconds(5)
          `,
          notes: [
            "The scan is always the first step with a new chip. If it doesn't show up, the fault is in the wiring, and no program can help.",
            "Where do the numbers come from? From the datasheet: *12 bits, one step is 0.0625 °C, the result is at the left end of the two bytes*.",
            "The second chip at 0x3C is a small display. Both use the same two pins."
          ]
        },
        practice: {
          text: "Do it by hand once, and you'll understand every datasheet. The TMP102 sends the bytes `0x17` and `0x40`.",
          steps: [
            { task: "Turn both into normal numbers.", answer: "`0x17 = 1 × 16 + 7 = 23` and `0x40 = 4 × 16 = 64`." },
            { task: "Put them together: the first one times 256, plus the second one.", answer: "`23 × 256 + 64 = 5952`. Moving 8 bits to the left is the same as multiplying by 256." },
            { task: "The datasheet says that the last 4 bits aren't used. Get rid of them.", answer: "Moving 4 bits to the right is the same as dividing by 16: `5952 / 16 = 372`." },
            { task: "One step is 0.0625 °C. How warm is it?", answer: "`372 × 0.0625 = 23.25 °C`." },
            { task: "Now the sensor is in the freezer and sends `0xE7` and `0x00`. By the same method you get 3696, and that would be 231 °C. What's wrong?", answer: "It's a negative number. In 12 bits, chips write negative numbers as `4096 − x`. So if the raw value is above 2047, subtract 4096: `3696 − 4096 = −400`. And `−400 × 0.0625 = −25 °C`. This way of writing is called *two's complement*." }
          ]
        },
        exercise: {
          kind: "python",
          task: ["Write a reliable driver for the TMP102 (address `0x48`, temperature in register 0, 2 bytes, 12 bits, 0.0625 °C per step).", "- Every second, print the temperature with **one digit** after the point, for example `23.2`.\n- It must also be right **below zero**.\n- If the sensor doesn't answer, print `Sensor fault`, and go on trying. When nobody answers, `readfrom_mem` raises an `OSError`."],
          files: {
            "main.py": code`
              from machine import I2C, Pin
              import time

              i2c = I2C(0, scl=Pin(1), sda=Pin(0))

              def read_temperature():
                  data = i2c.readfrom_mem(0x48, 0, 2)
                  raw = data[0]                    # only the first byte so far
                  return raw

              while True:
                  print(read_temperature())
                  time.sleep(1)
            `
          },
          world: code`
            world.i2c(0x48, lambda register, t: [(int((6 - 3 * t) / 0.0625) & 0xFFF) >> 4, (int((6 - 3 * t) / 0.0625) & 15) << 4])
            world.seconds(5)
          `,
          tests: code`
            def _shown(degrees):
                raw = int(degrees / 0.0625) & 0xFFF
                run = board.run(lambda world: (world.i2c(0x48, lambda register, t: [raw >> 4, (raw & 15) << 4] if register == 0 else [96, 160]), world.seconds(2.5)))
                return run.lines[0] if run.lines else "nothing"

            def _expect(degrees, words):
                got = _shown(degrees)
                assert got == words, f"At {degrees} degrees it should print {words}, and it prints {got}."

            def test_warm():
                """25 degrees"""
                _expect(25, "25.0")

            def test_exact():
                """23.25 degrees needs both bytes"""
                assert _shown(23.25) in ("23.2", "23.3"), f"At 23.25 degrees it prints {_shown(23.25)}."

            def test_cold():
                """25 degrees below zero"""
                _expect(-25, "-25.0")

            def test_little():
                """Half a degree below zero"""
                _expect(-0.5, "-0.5")

            def test_every_second():
                """A new value every second"""
                run = board.run(lambda world: world.seconds(4.5))
                assert 4 <= len(run.lines) <= 6, f"In 4.5 seconds I expect about 5 lines, and I see {len(run.lines)}."

            def test_missing():
                """Without a sensor it prints Sensor fault and goes on trying"""
                run = board.run(lambda world: (world.devices.clear(), world.seconds(3.5)))
                assert run.lines and all(line == "Sensor fault" for line in run.lines), "Catch the OSError and print: Sensor fault"
                assert len(run.lines) >= 3, "It should go on trying every second."
          `,
          hints: [
            "Follow the four steps of the practice: put both bytes together, move 4 bits to the right, repair negative numbers, multiply by 0.0625.",
            "`raw = (data[0] << 8 | data[1]) >> 4`, then `if raw > 2047: raw = raw - 4096`.",
            "Around the reading in the loop: `try:` and `except OSError:`. The pause comes after both, so it's the same in every case. One digit after the point: `f\"{value:.1f}\"`."
          ],
          solution: {
            "main.py": code`
              from machine import I2C, Pin
              import time

              i2c = I2C(0, scl=Pin(1), sda=Pin(0))

              def read_temperature():
                  data = i2c.readfrom_mem(0x48, 0, 2)
                  raw = (data[0] << 8 | data[1]) >> 4    # 12 bits from 2 bytes
                  if raw > 2047:                         # above the middle means: negative
                      raw = raw - 4096
                  return raw * 0.0625                    # from the datasheet

              while True:
                  try:
                      print(f"{read_temperature():.1f}")
                  except OSError:                        # nobody answered
                      print("Sensor fault")
                  time.sleep(1)
            `
          }
        },
        quiz: [
          { ask: "`i2c.scan()` finds nothing. What do you check first?", options: [
            { text: "Your formula for the temperature", why: "The program hasn't even got a byte yet." },
            { text: "Wiring: power, ground, SDA and SCL swapped, pull-ups", right: true, why: "The scan only needs working wires. As long as it's empty, the fault is in the hardware." },
            { text: "The library of the sensor", why: "The scan doesn't use one." }
          ] },
          { ask: "Two identical sensors have the same address. What can you do?", options: [
            { text: "Look in the datasheet for an address pin, and set one of them to another address", right: true, why: "Many chips have one or more pins for that. If yours doesn't, use the second I2C bus of the Pico." },
            { text: "Use longer wires for one of them", why: "The length doesn't change the address." },
            { text: "Ask one after the other, then it works", why: "Both would always answer at the same time." }
          ] },
          { ask: "What's `0x1F` as a normal number?", options: [
            { text: "115", why: "F isn't 15 behind the 1. Each place counts 16 times as much as the one after it." },
            { text: "16", why: "That's `0x10`. The F adds 15." },
            { text: "31", right: true, why: "`1 × 16 + 15 = 31`." }
          ] }
        ],
        project: {
          title: "Weather display",
          brief: ["Program a small weather station: it finds its chips on the I2C bus, checks that they're the right ones, and shows the weather as a tidy screen made of text.", "The pretend Pico has two pretend chips, a BME280 (sensor) and a display. Only the chip ID of the sensor is real here. The weather itself comes from a list that you write."],
          kind: "python",
          files: {
            "main.py": code`
              # Weather display. The first step: who's there, and are they the right chips?
              from machine import I2C, Pin

              bus = I2C(0, scl=Pin(5), sda=Pin(4), freq=400000)

              for address in bus.scan():
                  print("Somebody answers at", hex(address))

              # Your turn: read register 0xD0 of the BME280. The datasheet says it has to be 0x60.
            `,
            "world.py": code`
              # Two pretend chips: a BME280 at 0x76 and a display at 0x3C.
              # Only the chip ID is here. For real weather, you need the real sensor.
              world.i2c(0x76, lambda register, t: [0x60] if register == 0xD0 else [0])
              world.i2c(0x3C, lambda register, t: [0])

              # What does your program say when the sensor is unplugged? Then only the display is left:
              # world.devices.pop(0x76)
            `
          },
          steps: [
            "Run the scan. Which two addresses answer, and which chip is which?",
            "Read the chip ID of the BME280: register `0xD0` must give `0x60`. Why is this a clever first test?",
            "Write a function `read_weather()`. It takes the next line from a list with temperature, humidity and pressure.",
            "Write a function that prints the screen: 16 characters wide, 4 lines high. Make the most important value stand out.",
            "What does the program say when the sensor is unplugged? In `world.py`, a line for that is already prepared.",
            "Extra: air pressure falls before bad weather. Remember the last three values, and show an arrow up or down."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 5.5
      {
        id: "protection",
        title: "Circuits that survive people",
        goal: "Protect a device against swapped wires, short circuits, spikes and static electricity.",
        minutes: 50,
        words: ["protection", "fuse", "polyfuse", "reverse polarity", "schottky", "tvs", "esd", "static", "surge", "overvoltage", "short circuit", "current limit"],
        explain: [
          "Your circuit works. Now somebody puts the battery in backward, uses the wrong power adapter, drops a screw into it and touches a connector after walking over a carpet. That isn't bad luck. It's Tuesday. Good devices survive it.",
          "| Danger | What protects | How |\n|---|---|---|\n| Battery the wrong way round | diode in the plus wire | it blocks |\n| Short circuit | fuse, or a resettable fuse (polyfuse) | it opens before a wire burns |\n| Voltage too high, for a moment | TVS diode | it conducts above its limit and eats the spike |\n| Static electricity | TVS or ESD diode at the connector | leads the spark to ground |\n| Coils and motors | flyback diode | gives the current a way home |\n| Heat | distance, holes, a temperature switch | it doesn't get that far |",
          "At the input of a device, they stand in a row. The order matters:",
          circuit`
            title The entrance of a well-made device
            text 0,-0.7 "plus" small left
            fuse 0,0 4,0 F1 0.5
            wire 4,0 5,0
            zener 5,4 5,0 D1 show="TVS"
            diode 5,0 9.5,0 D2 schottky
            wire 9.5,0 11,0
            ecap 11,0 11,4 C1 100u
            wire 11,0 14,0
            resistor 14,0 14,4 RL 50 show="your circuit"
            wire 0,4 14,4
            text 0,3.3 "minus" small left
          `,
          "**The fuse** comes first, so everything behind it is protected. How big? It has to carry the normal current without getting tired, and still blow before the thinnest wire gets hot. A good start is **1.5 to 2 times the normal current**.",
          "**The diode against swapped wires** costs you some voltage: 0.7 V with a normal one, about 0.3 V with a **Schottky** diode. With a 3 V battery, that's a lot. Professionals then use a P-channel MOSFET, which only loses a few hundredths of a volt.",
          "**Static electricity.** When you get a small shock from a door handle, it had several thousand volts. A chip dies from a few hundred, and you wouldn't even feel those. So touch ground before you touch a board, keep chips in their black foam, and put an ESD diode at every connector that people can touch.",
          "**The cheapest protection of all** is a connector that only fits one way round, and a clear label next to it."
        ],
        why: "Most devices don't die of old age. They die on the first day in the hands of someone else. Ten cents for a fuse and a diode decide whether that's the end or just a lesson.",
        safety: "A fuse protects wires against fire. It doesn't protect people against electric shock. If a fuse blows in real life, something is wrong. A bigger fuse or a piece of foil instead of it has burned down houses.",
        demo: {
          text: "Two identical circuits hang on the same battery. The left one has no protection, the right one has a Schottky diode. Put the battery in backward.",
          bench: {
            circuit: code`
              battery 0,0 0,6 B1 9V left inside=0.1
              wire 0,0 6,0
              ecap 3,0 3,6 C1 100u max=16
              resistor 6,0 6,6 R1 470 show="circuit 1"
              diode 6,0 10,0 D1 schottky
              ecap 10,0 10,6 C2 100u max=16
              wire 10,0 13,0
              resistor 13,0 13,6 R2 470 show="circuit 2"
              wire 0,6 13,6
            `,
            controls: [{ part: "B1", label: "Battery", options: [["9", "The right way round"], ["-9", "The wrong way round"]] }, { part: "D1", label: "Diode D1", options: [["schottky", "Schottky (1N5817)"], ["silicon", "Normal (1N4007)"]] }],
            start: { B1: "9", D1: "schottky" },
            reads: [["Circuit 1 gets", (c) => c.volts("R1"), "V"], ["Circuit 2 gets", (c) => c.volts("R2"), "V"]]
          },
          notes: [
            "The right way round, the diode takes a few tenths of a volt. That's the price of the protection.",
            "Backward, circuit 1 gets −9 V. Its capacitor can burst, and chips die within a moment. Circuit 2 gets nothing at all and survives.",
            "Compare both diodes. The Schottky loses less than half as much."
          ]
        },
        practice: {
          text: "Look at five accidents. What would have prevented each one?",
          steps: [
            { task: "A child puts the 9 V block onto the clip the wrong way round, for one second. The device is dead.", answer: "A diode in the plus wire. One second is enough to destroy a chip, so *I'll be careful* isn't a protection." },
            { task: "A paper clip falls onto the back of the board. The wires of the battery begin to smoke.", answer: "A fuse close to the battery. A case would have helped too, or a layer of insulation under the board." },
            { task: "A device has worked for months. Since last winter, its USB connection is dead. Nobody dropped it.", answer: "Static electricity is likely: dry air, carpet, and a hand that touches the connector. An ESD diode at the plug leads it to ground." },
            { task: "The normal current is 300 mA. Somebody puts in a fuse of 300 mA. It blows every few days for no reason.", answer: "Fuses get tired if they always work at their limit, and every start needs more for a moment. 500 mA is the better value." },
            { task: "A sensor sits at the end of a cable of five meters. The input pin of the board has died twice.", answer: "Long cables catch spikes like antennas. Put a resistor of 1 kΩ in the signal wire and a small TVS diode at the board. Then the pin only gets what it can handle." }
          ]
        },
        exercise: {
          kind: "circuit",
          task: [
            "Protect a small board (RL). It takes about **300 mA**, runs from **three AA cells** (4.5 V), and needs at least **3.8 V**. S1 pretends to be a short circuit on the board.",
            "- In normal use, the board has 3.8 V or more.\n- The fuse survives normal use, and it's 1.5 to 2 times as big as the normal current.\n- With a short circuit, the fuse blows.\n- With the battery backward, the board gets nothing. The diode takes care of that."
          ],
          bench: {
            circuit: code`
              battery 0,0 0,6 B1 4.5V left inside=0.3 max=99
              fuse 0,0 4,0 F1 10
              diode 4,0 8,0 D1
              wire 8,0 11.5,0
              resistor 8,0 8,6 RL 14 show="board" watts=5
              switch 11.5,0 11.5,6 S1 open
              wire 0,6 11.5,6
            `,
            controls: [
              { part: "F1", label: "Fuse F1", options: [["0.1", "100 mA"], ["0.25", "250 mA"], ["0.5", "500 mA"], ["2", "2 A"], ["50", "50 A (a thick wire)"]] },
              { part: "D1", label: "Diode D1", options: [["silicon", "1N4007 (normal)"], ["schottky", "1N5817 (Schottky)"]] }
            ],
            start: { F1: "50", D1: "silicon" },
            reads: [["Voltage at the board", (c) => c.volts("RL"), "V"], ["Current from the battery", (c) => c.amps("B1"), "A"]]
          },
          goals: [
            ["The board gets 3.8 V or more", (c) => { const v = c.when({ S1: "open", F1: "50" }).volts("RL"); return v >= 3.8 || `It only gets ${amount(v, "V")}. The diode takes too much.`; }],
            ["The fuse survives normal use", (c) => !c.when({ S1: "open" }).find("F1").blown, "It blows as soon as you switch the board on."],
            ["The fuse is 1.5 to 2 times as big as the normal current", (c) => { const f = c.find("F1").value; return (f >= 0.44 && f <= 0.62) || `It's made for ${amount(f, "A")}, and the board takes about 300 mA.`; }],
            ["A short circuit blows the fuse", (c) => c.when({ S1: "closed" }).find("F1").blown === true, "With S1 closed, a huge current flows, and nothing stops it."]
          ],
          hints: [
            "Three AA cells have 4.5 V, and they lose 0.1 V inside at this current. The board needs 3.8 V. So how much may the diode take?",
            "`300 mA × 1.5 = 450 mA`, and `300 mA × 2 = 600 mA`. Which fuse lies in between?",
            "Try S1 after you've chosen. A fuse that's too big doesn't notice the short circuit, or only when the wires already glow."
          ],
          solution: {
            settings: { F1: "0.5", D1: "schottky", S1: "open" },
            text: "**F1 = 500 mA** and a **Schottky diode**. The normal diode takes almost 0.9 V here, so only 3.6 V would be left. The Schottky takes 0.4 V and leaves 4.0 V. The fuse carries the 300 mA with a margin and blows at once when S1 closes. The 2 A fuse would also blow here, but it would let a smaller fault with 1.5 A burn for hours."
          }
        },
        quiz: [
          { ask: "A fuse of 500 mA blows. You only have one of 2 A at home. What do you do?", options: [
            { text: "Put in the 2 A one until the shop opens", why: "Then the wires become the fuse. That's how fires start." },
            { text: "Look for the reason, and wait with the repair until you have the right one", right: true, why: "A fuse almost never blows without a reason." },
            { text: "Bridge it with foil, just to test it", why: "Then nothing protects you at the very moment when there's a fault." }
          ] },
          { ask: "Your device runs from a 3 V battery. Which protection against swapped wires loses the least?", options: [
            { text: "A normal silicon diode", why: "It loses about 0.7 V, nearly a quarter of your voltage." },
            { text: "A Schottky diode", why: "That's better, with about 0.3 V. But there's something that loses even less." },
            { text: "A P-channel MOSFET", right: true, why: "When it's open, it behaves like a very small resistor and only loses a few hundredths of a volt." }
          ] },
          { ask: "Where does the fuse belong?", options: [
            { text: "As close as possible to the battery, before everything else", right: true, why: "Then it protects the wires too. A short circuit before the fuse isn't covered." },
            { text: "At the end of the circuit, in the minus wire", why: "It'd work for some faults, but a short from plus to the case could go around it." },
            { text: "Next to the most expensive part", why: "It should protect against fire, and that starts in the wires." }
          ] }
        ],
        project: {
          title: "Make a circuit unbreakable",
          brief: ["Take a simple light and prepare it for people who make mistakes. Then make all those mistakes yourself, on the screen, in the [Circuit Lab](#/lab/electronics/protection)."],
          lab: code`
            battery 1,1 1,9 B1 9V
            wire 1,1 10,1
            resistor 10,1 10,5 R1 470
            led 10,5 10,9 D1 green
            wire 1,9 10,9
          `,
          steps: [
            "Write a list: what are five things that people could do wrong with this circuit?",
            "Sort them by how likely they are and how bad the result would be.",
            "Turn the battery around. What does the lab say? Turn it back.",
            "Put a wire from the upper line to the lower one: a short circuit. Read the warning, then undo it.",
            "Add two guards: a fuse behind the battery, and a diode right next to the LED that points the other way (the task [Survive a battery the wrong way round](#/lab/guard) has a hint). Measure the normal current first and choose the fuse.",
            "Make both mistakes again. What happens now?",
            "Set the battery to 12 V. Does everything still stay within its limits?",
            "Write down what you improved, and what your circuit still doesn't survive."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 5.6
      {
        id: "soldering",
        title: "How soldering works: joints that last",
        goal: "Understand how a good solder joint is made, recognize bad ones in pictures, and plan a board.",
        minutes: 60,
        words: ["solder", "soldering", "soldering iron", "solder joint", "flux", "cold joint", "bridge", "desolder", "lead-free", "perfboard", "stripboard"],
        explain: [
          "**Soldering** connects two pieces of metal with a third one that melts more easily. A good joint conducts for decades and holds a part in place. You **won't solder** in this course, because an iron has more than 300 °C. But you should know how it works: every device is full of joints, and many faults hide in them.",
          "**What professionals use:** an iron with adjustable temperature, thin solder with flux inside, a stand, brass wool to clean the tip, safety glasses, and an exhaust for the smoke. In factories, machines solder thousands of joints at once.",
          "| Solder | Melts at | Typical iron temperature |\n|---|---|---|\n| Lead-free (tin, silver, copper) | about 217 to 220 °C | 340 to 370 °C |\n| With lead (60/40) | about 183 to 190 °C | 320 to 350 °C |",
          "Lead solder flows more easily, but lead is poisonous. That's why many countries require lead-free solder in products that are sold.",
          "**How a joint is made.** A trained person needs about three seconds:",
          "1. The tip is cleaned and gets a tiny bit of fresh solder.\n2. It touches the **pad and the leg at the same time**, so both get hot.\n3. The solder goes to the joint, **not to the iron**. The hot metal melts it.\n4. When it has flowed around the leg, the solder is taken away first.\n5. Then the iron. Nothing may move for two seconds.",
          circuit`
            title A good joint, seen from the side: a small shiny mountain with hollow slopes
            shape 0,4 9,4 9,5.4 0,5.4 color=board
            shape 2.6,3.75 6.4,3.75 6.4,4 2.6,4 color=copper
            shape 4.2,0.8 4.8,0.8 4.8,6.6 4.2,6.6 color=metal
            shape 2.6,3.75 3.5,3.3 3.95,2.6 4.15,1.7 4.85,1.7 5.05,2.6 5.5,3.3 6.4,3.75 color=solder
            text 9.4,4.7 "board" small left
            text 9.4,3.8 "copper pad" small left
            text 9.4,2.6 "solder" small left
            text 9.4,1.1 "leg of the part" small left
          `,
          "**The secret is heat.** Solder flows to where it's hot. If only the leg is hot and the pad isn't, it sits on it like a drop of water on a waxed car. That's a **cold joint**. It looks connected, works today, and fails next week.",
          "**The right order:** flat parts first (resistors, diodes), then sockets for chips, then tall ones (capacitors, plugs). Often a socket is soldered and not the chip itself. Then heat can't damage the chip, and it can be exchanged."
        ],
        why: "A breadboard is for trying things out. Everything that's carried around or used for years has soldered joints. If you can recognize a bad one, you understand why a device works only on some days.",
        safety: [
          "**The iron has more than 300 °C.** Always put it back into its stand, never on the table. Hold it like a pen, at the plastic part. If it falls, let it fall. Never catch it.",
          "Open a window or use a fan. The smoke comes from the flux and irritates your lungs. Wear safety glasses, because solder and cut wires can fly. Wash your hands before you eat, above all with lead solder.",
          "If you're under 18, solder only together with an adult. Never solder on a circuit that has power, and **never solder directly onto a battery**. It can burst.",
          "First aid for a burn: cool it right away under cool running water, for 20 minutes. No ice. If it's bigger than a coin or blisters, see a doctor."
        ],
        demo: {
          text: "Four typical bad joints next to what caused them. The number of seconds isn't the only thing that matters. It's about where the heat goes.",
          before: { title: "This goes wrong", text: ["Solder melted on the tip of the iron and then dabbed onto the pad: the flux is already burned, and nothing flows.", "Only the leg is hot: the solder forms a ball and doesn't connect with the pad.", "The part moves while the solder is getting hard: the joint looks dull and has fine cracks.", "Ten seconds on the same spot: the pad comes off the board, and the part gets too hot."] },
          after: { title: "This works", text: ["The tip touches the pad and the leg, and the solder touches the joint on the other side.", "Two to three seconds, then away, in the right order: solder first, iron second.", "The part is fixed before you start: bend its legs a little, or use tape.", "It doesn't flow? Stop, let it cool, clean the tip, add some flux and try again."] },
          notes: [
            "Most problems come from a dirty tip. If it's black, it doesn't pass on any heat. That's why it's cleaned after every few joints.",
            "Lead-free joints look a little duller than those with lead, even when they're perfect. Judge the shape, not only the shine.",
            "A good joint uses less solder than you think. You should still see the shape of the leg."
          ]
        },
        practice: {
          text: "You're the inspector in a workshop. Somebody else solders, and you look at the results on the screen. What do you say?",
          steps: [
            { task: "Which things have to be ready before the iron gets hot?", answer: "The value of the part is checked, its legs are bent so it stays in place, the glasses are on, the smoke is taken away, and the table is clear. With a hot iron in the hand, it's too late for all of that." },
            { task: "The tip touches the pad and the leg, but the solder doesn't melt at the joint. What could be the reason?", answer: "The tip is dirty or touches with too small an area, the temperature is too low, or the pad belongs to a big copper area that carries the heat away." },
            { task: "Two neighboring joints have flowed together. What is that called, and why is it bad?", answer: "That's a bridge. It connects two nodes that don't belong together, so it can be a short circuit. A technician removes the extra solder with a braid of copper that soaks it up." },
            { task: "The board is finished. What has to happen before it gets power?", answer: "First, every joint is looked at with a magnifier. Then the meter shows whether plus and minus are connected by accident. Only then comes the power, with a current limit or a fuse." },
            { task: "Three days later, the device only works when somebody presses on one corner. What do you suspect?", answer: "A cold joint or a crack in that corner. Each joint there has to be heated again with a tiny bit of fresh solder and flux." }
          ]
        },
        exercise: {
          kind: "circuit",
          task: ["You check the work of a new colleague. Look at each joint from the side and decide what it is. Remember the picture of a good one: solder on the whole pad, hollow slopes, and the leg still visible."],
          bench: {
            circuit: code`
              text 2,-1.2 "Joint A" bold
              text 7,-1.2 "Joint B" bold
              text 12,-1.2 "Joint C" bold
              text 18,-1.2 "Joint D" bold
              shape 0,4 4,4 4,5 0,5 color=board
              shape 0.8,3.8 3.2,3.8 3.2,4 0.8,4 color=copper
              shape 1.8,0.8 2.2,0.8 2.2,6 1.8,6 color=metal
              shape 2,1.9 2.65,2.1 3,2.55 3,3.1 2.65,3.55 2.2,3.72 1.8,3.72 1.35,3.55 1,3.1 1,2.55 1.35,2.1 color=solder
              shape 5,4 9,4 9,5 5,5 color=board
              shape 5.8,3.8 8.2,3.8 8.2,4 5.8,4 color=copper
              shape 6.8,0.8 7.2,0.8 7.2,6 6.8,6 color=metal
              shape 5.8,3.8 6.35,3.45 6.65,2.8 6.78,2 7.22,2 7.35,2.8 7.65,3.45 8.2,3.8 color=solder
              shape 10,4 14,4 14,5 10,5 color=board
              shape 10.8,3.8 13.2,3.8 13.2,4 10.8,4 color=copper
              shape 11.8,0.8 12.2,0.8 12.2,6 11.8,6 color=metal
              shape 11.55,3.8 11.78,3.5 12.22,3.5 12.45,3.8 color=solder
              shape 15,4 21,4 21,5 15,5 color=board
              shape 15.6,3.8 17.4,3.8 17.4,4 15.6,4 color=copper
              shape 18.6,3.8 20.4,3.8 20.4,4 18.6,4 color=copper
              shape 16.3,0.8 16.7,0.8 16.7,6 16.3,6 color=metal
              shape 19.3,0.8 19.7,0.8 19.7,6 19.3,6 color=metal
              shape 15.6,3.8 16.1,2.9 16.5,2.2 17.5,2.1 18.5,2.1 19.5,2.2 19.9,2.9 20.4,3.8 color=solder
            `,
            controls: ["A", "B", "C", "D"].map((joint) => ({ pick: joint, label: `Joint ${joint}`, options: [["", "Choose one"], ["good", "A good joint"], ["cold", "Cold joint: a ball that doesn't connect with the pad"], ["little", "Too little solder"], ["bridge", "Bridge between two pads"]] })),
            quiet: true
          },
          goals: [
            ["Joint A", (c) => c.pick("A") === "cold" || "Look at the lower edge of the solder. Does it touch the whole pad?"],
            ["Joint B", (c) => c.pick("B") === "good" || "Compare it with the picture in the lesson."],
            ["Joint C", (c) => c.pick("C") === "little" || "How much of the pad is covered?"],
            ["Joint D", (c) => c.pick("D") === "bridge" || "How many legs are there, and what's between them?"]
          ],
          hints: [
            "Solder that has really flowed ends in a thin edge on the pad. A ball has a round edge and stands on the pad like a drop.",
            "Look at how much of the copper is still uncovered.",
            "One of the four is fine. Don't look for faults where there aren't any."
          ],
          solution: {
            settings: { A: "cold", B: "good", C: "little", D: "bridge" },
            text: "**A** is a cold joint. The solder sits on the pad as a ball, because the pad wasn't hot enough. Heat both parts again and add some flux. **B** is good. **C** has too little solder. It may conduct, but it breaks easily. **D** connects two pads that don't belong together. That's a short circuit, and it has to be removed before you connect the power."
          }
        },
        quiz: [
          { ask: "Where does the solder have to go?", options: [
            { text: "On the tip of the iron, then it's carried to the joint", why: "On the way, the flux burns off. The solder then doesn't flow anymore." },
            { text: "On the joint, opposite of the iron", right: true, why: "If the hot pad and leg melt it, you know that both are hot enough." },
            { text: "Next to the pad, so it can flow in", why: "It'd melt the plastic of the board or drop off." }
          ] },
          { ask: "A hot iron slips out of somebody's hand. What's the right reaction?", options: [
            { text: "Let it fall, step back, then pull the plug", right: true, why: "A mark on the floor is cheaper than a burned hand." },
            { text: "Catch it by the cable", why: "It swings, and the tip can hit your arm or leg." },
            { text: "Catch it quickly by the handle", why: "Nobody is that precise. The reflex is exactly what you have to unlearn." }
          ] },
          { ask: "A joint is dull and has a fine crack around the leg. What happened?", options: [
            { text: "The solder was too expensive", why: "The price doesn't matter here." },
            { text: "The iron was set too low by 5 degrees", why: "Such a small difference doesn't cause cracks." },
            { text: "The part moved while the solder was getting hard", right: true, why: "Fix the part first. Then heat the joint again, and hold still for two seconds." }
          ] }
        ],
        project: {
          title: "Plan a board, and let a program check it",
          brief: ["Before anybody solders a board, somebody has to plan it: where does each leg go, and which holes are connected below? A bridge or a missing connection on the plan becomes a fault on the board.", "You write the plan as a list in the Coding Workspace, and a small program looks for the faults. No iron, no smoke."],
          kind: "python",
          files: {
            "main.py": code`
              # The plan of a small board: a battery plug, a resistor and an LED.
              # Every leg has a name, a hole (column, row) and the node it belongs to.
              legs = [
                  ("battery +", (1, 1), "plus"),
                  ("battery -", (1, 5), "minus"),
                  ("R1 leg 1", (3, 1), "plus"),
                  ("R1 leg 2", (6, 1), "A"),
                  ("D1 long leg", (7, 1), "A"),
                  ("D1 short leg", (6, 1), "minus"),
              ]

              # Traces connect holes: node, from, to
              traces = [
                  ("plus", (1, 1), (3, 1)),
                  ("A", (6, 1), (7, 1)),
              ]

              # Check 1: two legs in the same hole
              for i, (name, hole, node) in enumerate(legs):
                  for other, place, other_node in legs[i + 1:]:
                      if hole == place:
                          print("FAULT:", name, "and", other, "want the same hole", hole)

              # Check 2 is yours: which legs have no trace of their own node?
              # Check 3 is yours: does a trace touch a leg of another node? That's a bridge.
            `
          },
          steps: [
            "Press *Open code* and run the program. It finds one fault. Move the leg to a free hole.",
            "Write check 2: every leg needs a trace of its own node that starts or ends at its hole. Which legs have none?",
            "Add the missing traces to the plan, and run the check again.",
            "Write check 3: a trace that starts or ends at a leg of another node is a bridge. Build one in on purpose to test your check.",
            "Plan a bigger board: the [night light from level 2](#/lesson/electronics/ics-datasheets/6). Write its legs and traces into the lists.",
            "Let the program print the board as a small map: one character per hole.",
            "Write down the order in which a professional would solder these parts, and why."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 5.7
      {
        id: "hardware-debugging",
        title: "Find the fault like a professional",
        goal: "Find any fault with a method, in hardware and in software, without guessing.",
        minutes: 60,
        words: ["debugging", "troubleshooting", "fault", "repair", "oscilloscope", "logic analyzer", "symptom", "method", "half-split", "intermittent", "reference"],
        explain: [
          "It doesn't work. That's not a disaster, it's the normal state of every new circuit. Beginners change things until it works by luck. Professionals ask questions until only one answer is left.",
          "1. **Stop and look.** Power off. Loose wires, parts the wrong way round, a strange value? In a workshop, burned spots and a smell count too.\n2. **What exactly happens, and when?** *It doesn't work* isn't a symptom. *The LED flashes once, then nothing* is.\n3. **What was the last thing that changed?** If it worked yesterday, the answer is usually there.\n4. **Power first.** Measure the supply directly at the legs of the chip, not at the battery. Half of all faults end here.\n5. **Hardware or software?** Load the smallest program that proves something: blink one pin. If that works, the board is alive.\n6. **Cut it in half.** Measure in the middle. Is it good up to there? Then the fault is behind it.\n7. **One change at a time.** And write down what you expected and what you saw.\n8. **Understand it.** A fault that disappears by itself comes back by itself.",
          "**Symptoms and usual suspects:**",
          "| What you see | Look here first |\n|---|---|\n| Nothing at all | power, fuse, polarity |\n| Something gets hot | short circuit, part the wrong way round |\n| It restarts again and again | supply too weak, motor without its own supply |\n| It works only when you touch it | floating input, missing ground, cold joint |\n| It works for ten minutes | heat |\n| Strange letters | baud rate, missing ground |\n| Values jump | noise, missing capacitor, loose wire |",
          "**The best trick of repair shops:** compare it with one that works. With two identical boards, they measure the same points on both. Where the numbers differ, you're close. That's why it pays to write down the voltages of a device while it still works.",
          "**Bigger tools.** A multimeter shows you averages. An **oscilloscope** shows how a voltage changes over time, down to millionths of a second. A **logic analyzer** (there are cheap ones for USB) records digital signals and translates I2C or UART into readable bytes. The recording of the pretend boards on this site is a simple logic analyzer."
        ],
        why: "Building takes a day. Finding the fault takes a week, or half an hour, and the difference is only the method. It's what companies pay experienced engineers for.",
        safety: "Never open or repair a real device because of this lesson, and leave everything that's connected to a wall outlet to professionals. You learn the method here, on circuits that can't hurt you.",
        demo: {
          text: "This board **works**. Measure every point against G and write the numbers down. That's your reference. In the exercise, you get a board of the same kind that's broken.",
          bench: {
            circuit: code`
              battery 0,0 0,9 B1 9V left inside=0.1
              diode 0,0 4,0 D1 schottky
              point P 4,0
              wire 4,0 15,0
              resistor 4,0 4,3.5 R1 680 show="680 Ω"
              point A 4,3.5 left
              led 4,3.5 4,9 D2 green
              resistor 8.5,0 8.5,6 R2 100k show="100 kΩ"
              point S 8.5,6 left
              resistor 8.5,6 8.5,9 R3 200k show="LDR, covered"
              wire 8.5,6 14,6
              npn 14,6 15,5 15,7 Q1
              resistor 15,0 15,2 R4 470 show="470 Ω"
              led 15,2 15,4 D3 white
              wire 15,4 15,5
              point C 15,4.6 left
              wire 15,7 15,9
              point G 2,9 below
              wire 0,9 15,9
            `,
            meter: true
          },
          notes: [
            "The board has three blocks behind the diode: the green status light, the light sensor (covered here, so it's dark), and the white night light with its transistor.",
            "Write down P, A, S and C. You'll need them.",
            "S has about 0.7 V, because the base of Q1 holds it there. C is near 0 V, because Q1 is open and pulls it down."
          ]
        },
        practice: {
          text: "You help somebody in a workshop who describes the symptoms to you. For each one, decide on the *next* step. Not the solution, only the next step.",
          steps: [
            { task: "A board with a Pico does nothing. The LED on the USB charger is on.", answer: "Measure 3.3 V directly at the 3V3 pin of the Pico. That tells you whether the board has power at all, before you think about the program." },
            { task: "3.3 V are there. Your program is 200 lines long. Is it the program or the wiring?", answer: "Load a program with five lines that blinks the LED on the board. If it blinks, the board, the cable and your tools are fine. Then add one part after the other." },
            { task: "A motor runs. When it starts, the display shows nonsense.", answer: "Measure the supply of the display while the motor starts, or give the motor its own battery as a test. If the nonsense stops, you know that it's the supply and not the display." },
            { task: "The device fails only once a day. You can't wait next to it.", answer: "Let it keep a diary: print the time, voltage and state every few seconds into a file. When it fails, the last lines tell you what happened before. And try to provoke it: warmer, colder, with a weaker battery, shaking the cable." },
            { task: "You've exchanged a sensor, and now it works. Are you done?", answer: "Not quite. Put the old sensor back in. If the fault comes back, it was the sensor. If not, it was only a loose contact that you moved, and it'll come back." }
          ]
        },
        exercise: {
          kind: "circuit",
          task: [
            "This is the same kind of board as in the demonstration, but a customer has sent it back: *The green light is on, but the night light stays dark, even in the dark.*",
            "Measure and compare with your reference. The parts look all right, and the labels on them are readable. But what's printed on a part isn't always what's inside. For ohms, remove the battery with S1. Decide about **each** block, also about those that are fine."
          ],
          bench: {
            circuit: code`
              battery 0,0 0,9 B1 9V left inside=0.1
              switch 0,0 2.5,0 S1 closed
              diode 2.5,0 5.5,0 D1 schottky
              point P 5.5,0
              wire 5.5,0 15,0
              resistor 5.5,0 5.5,3.5 R1 680 show="680 Ω"
              point A 5.5,3.5 left
              led 5.5,3.5 5.5,9 D2 green
              resistor 9.5,0 9.5,6 R2 100k show="100 kΩ"
              point S 9.5,6 left
              resistor 9.5,6 9.5,9 R3 200k show="LDR, covered"
              wire 9.5,6 14,6
              npn 14,6 15,5 15,7 Q1
              resistor 15,0 15,2 R4 470 show="470 Ω"
              led 15,2 15,4 D3 white
              wire 15,4 15,5
              point C 15,4.6 left
              wire 15,7 15,9
              point G 3,9 below
              wire 0,9 15,9
            `,
            controls: [
              { pick: "power", label: "Power (D1)", options: [["", "Choose one"], ["fine", "This block is fine"], ["D1", "D1 is broken"]] },
              { pick: "status", label: "Status light (R1, D2)", options: [["", "Choose one"], ["fine", "This block is fine"], ["R1", "R1 has the wrong value"], ["D2", "D2 is broken"]] },
              { pick: "sensor", label: "Sensor (R2, LDR)", options: [["", "Choose one"], ["fine", "This block is fine"], ["R2", "R2 has the wrong value"], ["LDR", "The LDR has a short circuit"]] },
              { pick: "output", label: "Night light (R4, D3, Q1)", options: [["", "Choose one"], ["fine", "This block is fine"], ["Q1", "Q1 doesn't open, although its base gets current"], ["D3", "D3 is broken inside, no connection"]] }
            ],
            meter: true, power: "S1", quiet: true,
            faults: { R3: "short" }
          },
          goals: [
            ["Power", (c) => c.pick("power") === "fine" || "Compare P with your reference."],
            ["Status light", (c) => c.pick("status") === "fine" || "The customer says it's on. Does A fit your reference?"],
            ["Sensor", (c) => c.pick("sensor") === "LDR" || "What does S have here, and what did it have on the good board? Then open S1 and measure ohms between S and G, and between P and S."],
            ["Night light", (c) => c.pick("output") === "fine" || "Can Q1 open at all, if nothing arrives at its base?"]
          ],
          hints: [
            "Measure P, A, S and C against G, and write them next to the numbers of the good board. Which one is the first that differs?",
            "S has 0 V here instead of 0.7 V. So the base of Q1 gets nothing. That Q1 stays closed is right in this situation. The block behind the fault often looks guilty and is innocent.",
            "Two explanations are left: R2 lets nothing through, or the LDR connects S to ground. Open S1 and measure ohms at both of them."
          ],
          solution: {
            settings: { power: "fine", status: "fine", sensor: "LDR", output: "fine", S1: "open" },
            text: "P and A are the same as on the good board, so the power and the status light are fine. **S has 0 V** instead of 0.7 V. With the power off, R2 measures 100 kΩ, but between S and G it beeps. **The LDR has a short circuit.** The night light itself is all right. It stays dark because it gets no order. If you had exchanged Q1 and D3 first, you'd have lost an hour and two good parts."
          }
        },
        quiz: [
          { ask: "Your new circuit doesn't work. What's the first measurement?", options: [
            { text: "The output, because that's where it fails", why: "It only tells you what you already know." },
            { text: "The supply voltage, directly at the chip", right: true, why: "Without the right supply, all other measurements are meaningless." },
            { text: "The most complicated part, because it's probably that", why: "The most complicated parts are usually well tested. Wires and contacts aren't." }
          ] },
          { ask: "The fault is gone after you moved some wires. What does that mean?", options: [
            { text: "It's repaired", why: "Nobody has repaired anything. It'll come back at the worst moment." },
            { text: "It was the software", why: "Software doesn't care whether you move a wire." },
            { text: "There's a bad contact, and you have to find it", right: true, why: "Wiggle one wire after the other while you measure. That's how it shows itself." }
          ] },
          { ask: "A chain of 16 blocks has one fault. How many measurements do you need, if you always measure in the middle?", options: [
            { text: "4", right: true, why: "Each measurement cuts the rest in half: 16, 8, 4, 2, 1." },
            { text: "16", why: "That's the slow way, from the beginning to the end." },
            { text: "8", why: "After the first measurement, 8 blocks are left. But you go on halving them." }
          ] }
        ],
        project: {
          title: "The customer sends it back",
          brief: ["This night light in the [Circuit Lab](#/lab/electronics/hardware-debugging) came back with a note: *It never shines.* There are **three faults** in it. Find them with the method from this lesson, one after the other, and write a repair report."],
          lab: code`
            battery 1,1 1,9 B1 9V
            switch 1,1 3,1 S1 closed
            wire 3,1 12,1
            resistor 5,1 5,5 R1 1M
            ldr 5,5 5,9 LDR1 200000 light=0
            wire 5,5 8,5
            npn 9,5 10,4 10,6 Q1
            resistor 10,1 10,2 R2 470
            led 10,4 10,2 D1 white
            wire 10,6 10,9
            wire 1,9 10,9
          `,
          steps: [
            "Describe the symptom in one exact sentence. When should it shine, and when not?",
            "Look first: does every line really reach the next part? Does every part point the right way?",
            "Measure the voltage at the plus line, at the base of Q1 and at both ends of the LED. Write down the expected value next to each one.",
            "Repair one fault, measure again, and only then look for the next one.",
            "The last fault isn't something missing. It's a value that doesn't fit. Compare it with the [task *A night light*](#/lab/night-light).",
            "Prove it: bright light, LED off. Dark, LED on with 5 to 20 mA.",
            "Write a repair report: symptom, measurements, cause, repair, how to prevent it. A stranger should be able to follow it."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 5.8
      {
        id: "pcb-design",
        title: "Design your own circuit board",
        goal: "Turn a circuit diagram into a board that a factory can make, and check it like a professional.",
        minutes: 80,
        words: ["pcb", "circuit board", "kicad", "layout", "footprint", "trace", "via", "ground plane", "gerber", "drc", "silkscreen", "design rules"],
        explain: [
          "A **printed circuit board** (PCB) replaces the wires by flat copper lines. You draw it on the computer, send the files to a factory, and a week or two later you hold five of them in your hands. For a small board, that often costs less than a pizza.",
          circuit`
            title A board from the side, much enlarged
            shape 0,1 17,1 17,1.35 0,1.35 color=mask
            shape 0,1.35 17,1.35 17,1.75 0,1.75 color=copper
            shape 0,1.75 17,1.75 17,4.25 0,4.25 color=gold
            shape 0,4.25 17,4.25 17,4.65 0,4.65 color=copper
            shape 0,4.65 17,4.65 17,5 0,5 color=mask
            shape 7.6,1.35 8.1,1.35 8.1,4.65 7.6,4.65 color=copper
            shape 8.7,1.35 9.2,1.35 9.2,4.65 8.7,4.65 color=copper
            shape 8.1,1 8.7,1 8.7,5 8.1,5 color=white
            text 8.4,0.3 "via" small
            text 17.4,1 "solder mask (the green paint)" small left
            text 17.4,1.8 "copper, 0.035 mm" small left
            text 17.4,3 "glass fiber, 1.6 mm" small left
            text 17.4,4.4 "copper on the other side" small left
          `,
          "**The words you need:** a **footprint** is the pattern of pads for one part. A **trace** is a copper line. A **via** is a hole with copper inside that connects both sides. The **silkscreen** is the white print. **Gerber** files are what the factory gets.",
          "**How companies get to a board.** They use special drawing programs. You do the planning part of it, with your own small program:",
          "1. **Diagram.** It's drawn, and the program checks it (ERC).\n2. **Footprints.** Every part gets one, with the measurements from its datasheet.\n3. **Placement.** This is 80 % of the work. Plugs at the edge, parts that belong together close together, hot ones away from sensors.\n4. **Traces.** First the power, then sensitive signals, then the rest.\n5. **Ground plane.** The free area is filled with copper that's connected to ground. It shortens every way back and calms the circuit.\n6. **Check** with the design rules (DRC), then with your own eyes, then with somebody else's.\n7. **Export.** Somebody looks at the Gerber files in a viewer before the factory gets them.",
          "**Rules that good boards follow:**",
          "| Rule | Why |\n|---|---|\n| 100 nF right next to the supply pin of each chip | it only helps when it's close |\n| Wide traces for power: about 0.3 mm for 1 A, 0.8 mm for 2 A | thin copper gets hot and loses voltage |\n| 0.2 mm or more between traces | every cheap factory can do that |\n| 0.5 mm distance to the edge | the board gets cut there |\n| Test points for the supply and the important signals | you'll be glad to have them |\n| Name, version and date on the silkscreen | in half a year, there will be three versions |"
        ],
        why: "A board turns a pile of wires into a product. It's smaller, survives a fall, and the tenth one is as good as the first.",
        safety: "Etching boards at home needs acids that are dangerous to skin and eyes. Companies make boards in closed machines. Boards for wall power follow distances that are regulated by law, so they aren't part of this course at all.",
        demo: {
          text: "How wide does a trace have to be? This calculator uses the formula from the IPC-2221 standard for copper of 0.035 mm on the outside of the board.",
          explorer: {
            sliders: [
              { id: "amps", label: "Current", min: 0.1, max: 5, step: 0.1, value: 1, unit: "A" },
              { id: "warm", label: "How much warmer it may get", min: 5, max: 30, step: 5, value: 10, unit: "°C" }
            ],
            chart: ({ amps, warm }) => ({
              x: { label: "Current", unit: "A", max: 5 }, y: { label: "Width of the trace", unit: "mm", max: 4 },
              lines: [{ name: "Smallest width", points: Array.from({ length: 51 }, (_, i) => [i / 10, (i / 10 / (0.048 * warm ** 0.44)) ** (1 / 0.725) / 1.378 * 0.0254]) }],
              marks: [{ x: amps, name: "you" }]
            }),
            reads: ({ amps, warm }) => {
              const width = Math.max(0.15, (amps / (0.048 * warm ** 0.44)) ** (1 / 0.725) / 1.378 * 0.0254);
              const ohms = 1.72e-8 * 0.05 / (width / 1000 * 35e-6);
              return [["Smallest width", `${width.toFixed(2)} mm`], ["Resistance of 5 cm", MB.circuit.amount(ohms, "Ω")], ["Voltage lost on 5 cm", MB.circuit.amount(ohms * amps, "V")]];
            },
            say: ({ amps }) => (amps <= 0.5 ? "Signals and small currents don't need more than 0.2 or 0.25 mm." : amps <= 2 ? "That's easy to do. Take more than the minimum if there's room. It costs nothing." : "For this much, use a whole copper area instead of a trace, or thicker copper.")
          },
          notes: [
            "Twice the current needs more than twice the width, because heat grows with the square of the current.",
            "Even a wide trace has some resistance. For a motor, 0.1 V doesn't matter. For the reference of a sensor, it does.",
            "The formula is a careful rule of thumb. Nobody will blame you for a trace that's too wide."
          ]
        },
        practice: {
          text: "You design a board for the [temperature monitor from level 4](#/lesson/electronics/no-delay/6). Go through it like a checklist.",
          steps: [
            { task: "Which three parts do you place first?", answer: "Those that can't choose their place: the USB plug at the edge, the mounting holes, and the button where a finger can reach it. Everything else follows." },
            { task: "Where does the temperature sensor go?", answer: "At the edge, far away from the regulator and the processor. Best with a slot in the board between them. Otherwise it measures the heat of your own circuit." },
            { task: "The footprint library offers *TO-92* and *TO-92 inline wide*. How do you find out which one fits?", answer: "Look at the drawing of the case in the datasheet, compare the distances, print the board at 100 % and push the real part through the paper. Wrong footprints are the most common reason for a second version." },
            { task: "Two traces have to cross, and you only have one layer left. What do you do?", answer: "Go through a via to the other side, pass under the other trace, and come up again. Crossing on the same side would be a short circuit." },
            { task: "The design check shows no faults. Can the factory start?", answer: "Not yet. It only checks distances and connections. It doesn't know whether your plug is upside down, whether a screw hits a trace, or whether the text is readable. Look at every side, and sleep on it for one night." }
          ]
        },
        exercise: {
          kind: "circuit",
          task: ["**Design review.** A colleague wants to order this board tomorrow. You see its upper side. The motor takes 2 A. Look at the five marked places and give your verdict on each one. Not everything is wrong."],
          bench: {
            circuit: code`
              shape 0,0 20,0 20,10 0,10 color=mask
              shape 0.4,3 2.2,3 2.2,6 0.4,6 color=metal
              text 1.3,6.6 "Power" small
              shape 17.6,1 19.4,1 19.4,3.4 17.6,3.4 color=metal
              text 18.5,0.4 "Motor, 2 A" small
              shape 2.2,3.4 6.1,3.4 6.1,2.1 17.6,2.1 17.6,2 6,2 6,3.3 2.2,3.3 color=copper
              shape 2.2,4.8 9.5,4.8 9.5,5.3 2.2,5.3 color=copper
              shape 3.2,5.6 4.4,5.6 4.4,6.2 3.2,6.2 color=solder
              shape 3.6,5.3 4,5.3 4,5.6 3.6,5.6 color=copper
              text 3.8,6.7 "C2 100 µF" small
              shape 9.5,4.4 12.5,4.4 12.5,8 9.5,8 color=metal
              text 11,6.2 "U1" bold
              shape 1.6,8.6 2.8,8.6 2.8,9.2 1.6,9.2 color=solder
              text 2.2,8 "C1 100 nF" small
              shape 2.8,8.85 8.6,8.85 8.6,7.1 9.5,7.1 9.5,7 8.5,7 8.5,8.75 2.8,8.75 color=copper
              shape 12.5,5 17.5,5 17.5,5.12 12.5,5.12 color=copper
              shape 15,3.8 15.12,3.8 15.12,8 15,8 color=copper
              shape 12.5,7.4 19.85,7.4 19.85,9.6 19.95,9.6 19.95,7.3 12.5,7.3 color=copper
              point A 11,2.05
              point B 3.8,5.3 right
              point C 5.6,8.8
              point D 15.06,5.06 right
              point E 19.9,8.6 left
            `,
            controls: [
              { pick: "A", label: "A: trace to the motor", options: [["", "Choose one"], ["fine", "Fine"], ["thin", "Far too thin for 2 A"], ["corner", "It must not have a corner"]] },
              { pick: "B", label: "B: C2 next to the power plug", options: [["", "Choose one"], ["fine", "Fine, it smooths the supply where it comes in"], ["far", "It has to be next to U1"], ["none", "It isn't needed"]] },
              { pick: "C", label: "C: C1, the 100 nF for U1", options: [["", "Choose one"], ["fine", "Fine"], ["far", "Too far away from U1 to help"], ["thin", "Its trace is too thin"]] },
              { pick: "D", label: "D: two signal traces", options: [["", "Choose one"], ["fine", "Fine, they only cross"], ["short", "Short circuit: they touch on the same side"], ["thin", "Too thin for signals"]] },
              { pick: "E", label: "E: signal trace on the right", options: [["", "Choose one"], ["fine", "Fine"], ["edge", "Too close to the edge of the board"], ["long", "Signals must not be that long"]] }
            ],
            quiet: true
          },
          goals: [
            ["Place A", (c) => c.pick("A") === "thin" || "Compare it with the power trace below it. How wide should it be for 2 A?"],
            ["Place B", (c) => c.pick("B") === "fine" || "A big capacitor catches what comes in from the cable. Where's the best place for that?"],
            ["Place C", (c) => c.pick("C") === "far" || "What's the rule for the small capacitor of a chip?"],
            ["Place D", (c) => c.pick("D") === "short" || "Both traces are on the same side of the board. What happens where copper meets copper?"],
            ["Place E", (c) => c.pick("E") === "edge" || "What happens to the board at the factory, and where?"]
          ],
          hints: [
            "Go through the table of rules in the lesson, one line after the other, and look for the place where it applies.",
            "A signal trace may be thin and quite long. A power trace may not be thin.",
            "Four of the five places have a problem. The good one belongs exactly where it is."
          ],
          solution: {
            settings: { A: "thin", B: "fine", C: "far", D: "short", E: "edge" },
            text: "**A:** The trace to the motor is as thin as a signal. For 2 A it needs at least 0.8 mm, better a wide area. **B** is fine: C2 catches the disturbances of the cable right at the entrance. **C:** The 100 nF only help if they sit next to the supply pin of U1. Here they're at the other end of the board. **D:** Two traces on the same side touch each other, so they're connected. One of them needs a via to the other side. **E:** The board gets cut at the edge. A trace needs 0.5 mm of distance. If you find this today, it costs ten minutes. Next week, it costs new boards."
          }
        },
        quiz: [
          { ask: "Which step takes the most time in a good design?", options: [
            { text: "Placing the parts", right: true, why: "If the parts are in the right places, the traces are almost easy." },
            { text: "Drawing the traces", why: "That goes quickly if the placement is good. If it's bad, no routing can save it." },
            { text: "Choosing the color", why: "It's the most popular step, but not the longest." }
          ] },
          { ask: "Why do you fill the free area with ground?", options: [
            { text: "So the board gets heavier", why: "The weight hardly changes." },
            { text: "So every current finds a short way back, and noise gets smaller", right: true, why: "It's the simplest improvement of all, and it even saves the factory some acid." },
            { text: "So nobody can copy the circuit", why: "It doesn't hide anything." }
          ] },
          { ask: "The first board has a mistake: one trace is missing. What do you do?", options: [
            { text: "Throw all five boards away", why: "With one wire, you can still test everything else." },
            { text: "Order again at once", why: "First find the other mistakes. There's rarely only one." },
            { text: "Solder a thin wire, test the rest of it, and collect all changes for version 2", right: true, why: "That's how everybody does it, also in big companies. Such wires are called *bodge wires*." }
          ] }
        ],
        project: {
          title: "Your own circuit board, as a plan",
          brief: [
            "Plan the board for one of your circuits, for example the temperature monitor or the night light. You don't order or build it. The plan is the project: widths, places, and a review that finds the mistakes before they cost money.",
            "Test the circuit in the [Circuit Lab](#/lab/electronics/pcb-design) first. Then a program in the Coding Workspace works out the traces."
          ],
          kind: "python",
          files: {
            "main.py": code`
              # Every trace of the board: name, current in amperes, length in millimeters
              traces = [
                  ("battery to switch", 0.5, 30),
                  ("LED", 0.015, 20),
                  ("sensor", 0.0001, 45),
              ]

              # How wide does a trace have to be, if it may get 10 degrees warmer?
              # The formula is an old industry rule (IPC-2221) for outside layers and normal copper.
              def width(amps, warmer=10):
                  area = (amps / (0.048 * warmer ** 0.44)) ** (1 / 0.725)     # in square mils
                  return max(0.15, area / 1.378 * 0.0254)                     # in mm. Below 0.15 mm it gets expensive

              for name, amps, length in traces:
                  print(f"{name}: at least {width(amps):.2f} mm wide")

              # Your turn: the resistance of each trace, the volts lost on it, and a warning above 0.1 V
            `
          },
          lab: "",
          steps: [
            "Choose a circuit and build it on the lab board. Never plan a board for a circuit that hasn't worked anywhere.",
            "Write the requirements: size, mounting holes, plugs, currents.",
            "Press *Open code* and write all traces of your circuit into the list, with the currents you measured.",
            "Work out the resistance of each trace: `0.0000172 * length / (width * 0.035)` ohms, all in millimeters. How many volts get lost?",
            "Write a parts list: name, value, size of the package, and where it stands (column and row).",
            "Print the board as a map made of characters. Are plugs at the edge? Are the small capacitors right at their chips?",
            "Do your own design review with the table from this lesson. Write down at least five questions and their answers.",
            "Fill in the report, and explain three decisions you made."
          ]
        }
      }
    ]
  });
})();
