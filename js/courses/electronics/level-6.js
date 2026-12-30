// level-6.js = Electronics, level 6: Robotics and Automation.
// Many programs here run in a small pretend world that reacts to them: a door that opens, soil that gets wet,
// a robot in a room. The worlds are the texts called "world". They ask the pretend board how long a pin was on.
(() => {
  const { code, lessonCircuit: circuit } = MB;

  // The pretend door from the lesson about embedded programming. Its project uses it too.
  const DOOR = code`
    // The pretend door needs 1.5 seconds from one end to the other
    const place = () => Math.max(0, Math.min(1, (world.onTime(5) - world.onTime(6)) / 1.5));
    world.signal(3, () => place() < 0.98);
    world.signal(4, () => place() > 0.02);
    world.signal(2, (t) => (t >= 1 && t < 1.8) || (t >= 5.6 && t < 6));
    world.name(2, "Person");
    world.name(3, "Not open");
    world.name(4, "Not closed");
    world.name(5, "Motor: open");
    world.name(6, "Motor: close");
    world.name(13, "Alarm");
    world.seconds(13);
  `;

  // A pretend robot wheel for the lesson about control loops. The motor is a little slow (0.3 s), the encoder
  // reports late (0.1 s), and after 3 seconds a hill takes away 12 cm/s. Gives back [time, speed] points.
  const wheel = ({ kp, ki }) => {
    const points = [[0, 0]], seen = [0, 0];
    let speed = 0, total = 0;
    for (let i = 0; i < 120; i++) {
      seen.push(speed);
      const error = 30 - seen.shift(), next = total + error * 0.05;
      const wanted = kp * error + ki * next;
      if (wanted >= 0 && wanted <= 100) total = next; // the sum stops growing when the motor is at its limit
      const power = Math.min(100, Math.max(0, wanted));
      for (let n = 0; n < 5; n++) speed = Math.max(0, speed + (0.6 * power - (i >= 60 ? 12 : 0) - speed) / 0.3 * 0.01);
      points.push([(i + 1) * 0.05, speed]);
    }
    return points;
  };
  // What matters about such a run: the speed before and on the hill, the highest speed, and how much it shakes
  const judge = (points) => {
    const part = (from, to) => points.filter(([time]) => time >= from && time <= to).map(([, speed]) => speed);
    const middle = (list) => list.reduce((sum, one) => sum + one, 0) / list.length;
    const [before, end] = [part(2.2, 2.95), part(5, 6)];
    return { before: middle(before), end: middle(end), peak: Math.max(...points.map(([, speed]) => speed)), shake: Math.max(...end) - Math.min(...end) };
  };

  // A room of 200 x 140 cm with a robot in it. The robot moves the way its wheels turn.
  const ROOM = code`
    const robot = { x: 40, y: 70, angle: 0, seen: [0, 0, 0, 0] };

    // How far is the wall, straight ahead? First it moves the robot by what the wheels did since the last time.
    const ahead = () => {
      const now = [5, 6, 9, 10].map((pin) => world.onTime(pin));
      const [leftF, leftB, rightF, rightB] = now.map((time, i) => time - robot.seen[i]);
      robot.seen = now;
      robot.angle += (leftF - leftB - rightF + rightB) * 1.6;
      const way = (leftF - leftB + rightF - rightB) / 2 * 30;       // 30 cm per second
      const [dx, dy] = [Math.cos(robot.angle), Math.sin(robot.angle)];
      robot.x = Math.min(199, Math.max(1, robot.x + dx * way));
      robot.y = Math.min(139, Math.max(1, robot.y + dy * way));
      return Math.min(dx > 0 ? (200 - robot.x) / dx : dx < 0 ? -robot.x / dx : 999, dy > 0 ? (140 - robot.y) / dy : dy < 0 ? -robot.y / dy : 999);
    };
    world.distance(3, 4, ahead);
    world.signal(2, () => ahead() > 4);        // the bumper: LOW when it touches a wall

    world.name(2, "Bumper");
    world.name(3, "Trigger");
    world.name(4, "Echo");
    world.name(5, "Left forward");
    world.name(6, "Left backward");
    world.name(9, "Right forward");
    world.name(10, "Right backward");
    world.seconds(20);
  `;

  MB.addLevel("electronics", {
    title: "Robotics and Automation",
    text: "Now things start to move. You drive motors, give machines senses, teach them to correct themselves, and write programs that keep their head when something goes wrong. At the end, a robot drives through a room on your screen.",
    skills: ["Choosing and driving motors", "Reading robot sensors", "Control loops", "State machines", "Fail-safe automation", "Bringing hardware and software together"],
    project: "integrate-robot",
    lessons: [
      // ------------------------------------------------------------ LESSON 6.1
      {
        id: "motors-drivers",
        title: "Motors and the chips that drive them",
        goal: "Choose a motor for a job, and drive it forward and backward at any speed.",
        minutes: 60,
        words: ["motor", "h-bridge", "motor driver", "tb6612", "l298n", "servo", "stepper", "torque", "stall current", "gear", "actuator", "direction"],
        explain: [
          "**Actuators** are the muscles of a machine: everything that turns electricity into movement. The motor is the most important one, and it comes in three kinds.",
          "| | Motor with gearbox | Servo | Stepper motor |\n|---|---|---|---|\n| What it does | turns while it gets power | goes to an angle and holds it | turns in exact steps |\n| You control | speed and direction | the angle, 0 to 180° | each step, often 200 per turn |\n| Good for | wheels, pumps, fans | arms, flaps, steering | printers, plotters |",
          "**Three numbers from the datasheet** decide whether a motor fits:",
          "- **Speed without load**, in turns per minute.\n- **Torque**, the strength of the turn. 0.8 kg·cm means that it can lift 0.8 kg on a drum with a radius of 1 cm.\n- **Stall current**, what it takes when it's blocked. That's often five to ten times the normal current, and it also flows for a moment at every start.",
          "A **gearbox** trades speed for torque. With a ratio of 1:48, the wheel turns 48 times slower and pulls almost 48 times harder. Some of it gets lost as friction.",
          "**Forward and backward.** A motor changes its direction when you swap plus and minus. Four switches can do that. On paper, they look like the letter H.",
          circuit`
            title The H-bridge. S1 and S4 are closed: the current flows through the motor from left to right.
            rail 8,-1 V1 6V
            wire 8,-1 8,0
            wire 4,0 12,0
            switch 4,0 4,3 S1 closed left
            wire 4,3 4,6
            switch 4,6 4,9 S2 open left
            switch 12,0 12,3 S3 open
            wire 12,3 12,6
            switch 12,6 12,9 S4 closed
            motor 4,4.5 12,4.5 M1 20
            arrow 5,5.7 11,5.7 "current"
            wire 4,9 12,9
            ground 8,9
          `,
          "S3 and S2 together turn it the other way. But **S1 and S2 at the same time are a short circuit**, straight through the bridge. That's called *shoot-through*, and it kills transistors within a moment.",
          "So nobody builds this from single parts. A **motor driver** is a chip with all the transistors inside, and it never closes the wrong two. Two of them are in nearly every hobby project:",
          "| | L298N | TB6612FNG |\n|---|---|---|\n| Current for each motor | 2 A, with a heat sink | 1.2 A, and 3.2 A for a moment |\n| Lost inside the chip | 1.4 to 3 V | about 0.5 V at 1 A |\n| From 6 V, the motor gets | 3 to 4.6 V | about 5.5 V |\n| Verdict | old and big, still in many kits | the better one for small robots |",
          "You control a driver with two pins for the direction and one PWM pin for the speed. The datasheet has a table like this:",
          "| IN1 | IN2 | The motor |\n|---|---|---|\n| HIGH | LOW | turns forward |\n| LOW | HIGH | turns backward |\n| LOW | LOW | rolls to a stop |\n| HIGH | HIGH | brakes |"
        ],
        why: "Nearly everything that moves by itself has this circuit inside: robots, printers, car windows, toys, camera lenses.",
        safety: ["Gears are stronger than fingers. They catch hair, sleeves and cables, so real machines have covers and a switch that cuts the power.", "People who build robots put them on a box for the first test, so the wheels hang in the air. A robot often starts when nobody expects it. Yours only drives on the screen."],
        demo: {
          text: "Click the four switches and find out what each combination does. One mistake is allowed here. In a real bridge, it wouldn't be.",
          bench: {
            circuit: code`
              battery 0,0 0,9 B1 6V left inside=0.3
              wire 0,0 12,0
              switch 4,0 4,3 S1 open left
              wire 4,3 4,6
              switch 4,6 4,9 S2 open left
              switch 12,0 12,3 S3 open
              wire 12,3 12,6
              switch 12,6 12,9 S4 open
              motor 4,4.5 12,4.5 M1 20
              wire 0,9 12,9
            `,
            start: { S1: "closed", S4: "closed" },
            reads: [
              ["The motor", (c) => { const volts = c.volts("M1"), on = (name) => c.find(name).closed; return volts > 0.5 ? "turns right" : volts < -0.5 ? "turns left" : (on("S1") && on("S3")) || (on("S2") && on("S4")) ? "brakes" : "is off"; }],
              ["Current from the battery", (c) => c.amps("B1"), "A"]
            ]
          },
          notes: [
            "S1 and S4 turn it to the right, S3 and S2 to the left. Always one at the top and one at the bottom, on opposite sides.",
            "Close S1 and S2. The current takes the shortcut past the motor. That's the shoot-through.",
            "S2 and S4 connect both ends of the motor. A turning motor is also a generator. Now it has to work against itself, so it brakes."
          ]
        },
        practice: {
          text: "You're building a small robot with two wheels of 6.5 cm in diameter. Each one has a gear motor for 6 V: 200 turns per minute, 160 mA while driving, 1 A when it's blocked.",
          steps: [
            { task: "How fast will the robot be, at most?", answer: "One turn moves it by `3.14 × 6.5 = 20.4 cm`. 200 turns per minute are 3.3 per second, so `3.3 × 20.4 = 68 cm` per second. With its own weight to carry, count on about 50." },
            { task: "Which current does the driver have to survive?", answer: "1 A for each motor, the stall current. It flows whenever the robot starts or runs into a wall. The TB6612FNG can take 1.2 A all the time, so it fits." },
            { task: "Would the L298N do it too?", answer: "It can take the current. But it keeps 1.4 V or more for itself, so only about 4 V of the 6 V arrive. The robot would be a third slower, and the lost power heats the chip." },
            { task: "With a small PWM value, the motor hums and doesn't turn. What's going on?", answer: "The average voltage isn't enough to overcome the friction. Each motor has a smallest useful value, often between 60 and 100 of 255. Measure it, and never go below it, except to 0." },
            { task: "Both motors get the same PWM value, but the robot drifts to the left. Is something broken?", answer: "No. Two motors are never exactly the same. You could give the left one a little more. Even better: measure both wheels and let the robot correct itself. That's what the lesson after next is about." }
          ]
        },
        exercise: {
          kind: "arduino",
          task: [
            "A lever (a potentiometer at A0) drives a motor through a TB6612FNG. Lever up means forward, lever down means backward.",
            "- The speed is at pin 5 (PWM), IN1 at pin 7, IN2 at pin 8.\n- Finish `drive(int speed)`. It takes −255 to 255. Positive means forward (IN1 HIGH, IN2 LOW), negative means backward (IN1 LOW, IN2 HIGH), and 0 means off (both LOW).\n- In `loop()`, turn the lever into a speed: all the way down is −255, all the way up is 255.\n- A hand is never perfectly still. So in the middle there's a **dead zone**: everything between −30 and 30 counts as 0."
          ],
          files: {
            "sketch.ino": code`
              const int SPEED = 5;     // has to be a pin with ~
              const int IN1 = 7;
              const int IN2 = 8;

              void setup() {
                pinMode(SPEED, OUTPUT);
                pinMode(IN1, OUTPUT);
                pinMode(IN2, OUTPUT);
              }

              // -255 = full speed backward, 0 = off, 255 = full speed forward
              void drive(int speed) {
                digitalWrite(IN1, HIGH);
                digitalWrite(IN2, LOW);
                analogWrite(SPEED, speed);     // this can't handle negative numbers
              }

              void loop() {
                int lever = analogRead(A0);    // 0 to 1023
                drive(lever / 4);              // only forward so far
                delay(20);
              }
            `
          },
          world: "world.name(\"A0\", \"Lever\"); world.name(5, \"Speed\"); world.name(7, \"IN1\"); world.name(8, \"IN2\"); world.volts(\"A0\", (t) => 2.5 + 2.5 * Math.sin(t * 1.3)); world.seconds(5);",
          tests: code`
            const lever = (volts) => { const run = board.run((world) => { world.volts("A0", volts); world.seconds(1); }); return { speed: Math.round(run.value(5, 0.9) * 255), in1: run.value(7, 0.9), in2: run.value(8, 0.9) }; };
            test("Lever all the way up: full speed forward", () => {
              const now = lever(5);
              check(now.speed >= 250, "The speed should be 255, and it's " + now.speed + ".");
              check(now.in1 === 1 && now.in2 === 0, "For forward, IN1 is HIGH and IN2 is LOW.");
            });
            test("Lever all the way down: full speed backward", () => {
              const now = lever(0);
              check(now.speed >= 250, "The speed should be 255, and it's " + now.speed + ". analogWrite needs a positive number. abs() helps.");
              check(now.in1 === 0 && now.in2 === 1, "For backward, IN1 is LOW and IN2 is HIGH.");
            });
            test("Halfway up: half the speed", () => {
              const now = lever(3.75);
              check(now.speed > 110 && now.speed < 145 && now.in1 === 1, "Expected about 127 forward, and I see " + now.speed + ".");
            });
            test("Halfway down: half the speed", () => {
              const now = lever(1.25);
              check(now.speed > 110 && now.speed < 145 && now.in2 === 1, "Expected about 128 backward, and I see " + now.speed + ".");
            });
            test("In the middle, everything is off", () => {
              const now = lever(2.5);
              equal([now.speed, now.in1, now.in2], [0, 0, 0]);
            });
            test("The dead zone: a little next to the middle is off too", () => {
              equal([lever(2.65).speed, lever(2.35).speed], [0, 0]);
              check(lever(3).speed > 30, "At 3 V, the motor should already turn.");
            });
          `,
          hints: [
            "`map(lever, 0, 1023, -255, 255)` does the whole conversion.",
            "The dead zone fits into one line: `if (abs(speed) < 30) speed = 0;`",
            "In `drive`, the direction pins only depend on the sign: `digitalWrite(IN1, speed > 0 ? HIGH : LOW);`. The speed pin gets `abs(speed)`."
          ],
          solution: {
            "sketch.ino": code`
              const int SPEED = 5;     // has to be a pin with ~
              const int IN1 = 7;
              const int IN2 = 8;

              void setup() {
                pinMode(SPEED, OUTPUT);
                pinMode(IN1, OUTPUT);
                pinMode(IN2, OUTPUT);
              }

              // -255 = full speed backward, 0 = off, 255 = full speed forward
              void drive(int speed) {
                digitalWrite(IN1, speed > 0 ? HIGH : LOW);
                digitalWrite(IN2, speed < 0 ? HIGH : LOW);
                analogWrite(SPEED, abs(speed));
              }

              void loop() {
                int lever = analogRead(A0);                     // 0 to 1023
                int speed = map(lever, 0, 1023, -255, 255);
                if (abs(speed) < 30) speed = 0;                 // dead zone
                drive(speed);
                delay(20);
              }
            `
          }
        },
        quiz: [
          { ask: "Your motor takes 200 mA while driving and 1.5 A when it's blocked. Which driver do you need?", options: [
            { text: "One for 200 mA, because that's the normal case", why: "Every start needs the stall current for a moment. This driver would die on the first day." },
            { text: "One that survives 1.5 A", right: true, why: "The worst case decides. It'll come, at the latest when the robot meets a wall." },
            { text: "One for 30 A, to be on the safe side", why: "It'd work, but it's big and expensive, and many of them need more than 6 V." }
          ] },
          { ask: "In the H-bridge, S1 and S2 are on the same side. What happens if both are closed?", options: [
            { text: "A short circuit from plus to minus", right: true, why: "The current goes past the motor. A driver chip makes sure that this never happens." },
            { text: "The motor turns twice as fast", why: "The motor gets nothing at all. The current takes the shortcut." },
            { text: "The motor brakes", why: "For braking, both ends of the motor are connected to the *same* wire: S2 and S4." }
          ] },
          { ask: "A flap has to open to exactly 40 degrees and stay there. Which motor do you take?", options: [
            { text: "A gear motor", why: "It doesn't know its angle. You'd need a sensor and a control loop." },
            { text: "A fan motor, very slowly", why: "It has hardly any torque and no idea where it is." },
            { text: "A servo", right: true, why: "It has a sensor and a control loop inside. You only tell it the angle." }
          ] }
        ],
        project: {
          title: "Motor test bench",
          brief: ["Cheap motors come without a datasheet. So you make one yourself, for a pretend motor. A sensor at its wheel gives 4 pulses per turn. Your program tries different PWM values, counts, and prints the curve.", "The stall current you find in the [Circuit Lab](#/lab/electronics/motors-drivers)."],
          kind: "arduino",
          files: {
            "sketch.ino": code`
              // Motor test bench. At the moment, it only measures one single PWM value.
              const int MOTOR = 5;
              const int WHEEL = 2;       // 4 pulses for each turn

              // Runs the motor for one second and counts the pulses
              int countPulses(int pwm) {
                analogWrite(MOTOR, pwm);
                delay(300);                       // the motor needs a moment to get up to speed
                int pulses = 0;
                int before = digitalRead(WHEEL);
                unsigned long start = millis();
                while (millis() - start < 1000) {
                  int now = digitalRead(WHEEL);
                  if (now == HIGH && before == LOW) pulses++;
                  before = now;
                  delay(2);
                }
                analogWrite(MOTOR, 0);
                return pulses;
              }

              void setup() {
                pinMode(MOTOR, OUTPUT);
                pinMode(WHEEL, INPUT);
                Serial.begin(9600);
                Serial.print("PWM 200: ");
                Serial.println(countPulses(200));
              }

              void loop() {
              }
            `,
            "world.js": code`
              // A pretend motor: it doesn't move below a certain power, and it's a bit slow
              let turns = 0, speed = 0, last = 0;
              const wheel = (t) => {
                const wanted = Math.max(0, world.output(5) - 0.22) * 6;      // turns per second
                const passed = Math.max(0, t - last);
                last = t;
                speed += (wanted - speed) * Math.min(1, passed / 0.1);
                turns += speed * passed;
                return turns;
              };
              world.signal(2, (t) => wheel(t) * 4 % 1 < 0.5);
              world.name(5, "Motor");
              world.name(2, "Wheel");
              world.seconds(20);
            `
          },
          lab: code`
            battery 2,1 2,9 B1 4.5V
            ammeter 2,1 7,1 A1
            wire 7,1 12,1
            motor 12,1 12,9 M1 100
            wire 2,9 12,9
          `,
          steps: [
            "Run the program. How many turns per second does the motor make at PWM 200?",
            "Measure it at 50, 100, 150, 200 and 255, with a loop. Print a table.",
            "Is the curve a straight line? Where does it start?",
            "Find the smallest PWM value at which the wheel turns. Let the program search for it.",
            "In the lab, 100 Ω stands for a motor that runs freely, 50 Ω for one that's slowed down, and 30 Ω for one that's blocked. Measure the current each time.",
            "Which driver would you choose for the blocked motor, and how much reserve does it need?",
            "Write your datasheet: one page with a table, the smallest PWM value and the limits you'd give to others."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 6.2
      {
        id: "robot-sensors",
        title: "What a robot knows about the world",
        goal: "Measure distance and movement, and get a reliable answer out of unreliable measurements.",
        minutes: 60,
        words: ["ultrasonic", "hc-sr04", "distance", "echo", "encoder", "line sensor", "infrared", "imu", "gyroscope", "accelerometer", "median", "outlier", "bumper", "voltage divider"],
        explain: [
          "A robot has no idea where it is, what's in front of it, or whether its wheels really turn. It only knows what its sensors tell it, and every sensor is wrong now and then. A good robot expects that.",
          "| Question | Sensor | Where it fails |\n|---|---|---|\n| Is something ahead? | ultrasonic: sends a click and waits for the echo | soft or slanted surfaces |\n| Where's the line? | infrared: dark reflects less light | sunlight, shiny floors |\n| How far did the wheel turn? | encoder: counts slots or magnets | when the wheel slips |\n| Which way is down? How fast do I turn? | motion sensor (IMU): tiny weights on a chip | vibration, slow drift |\n| Did I touch something? | bumper: a push button | it only answers when it's too late |",
          "**The ultrasonic sensor.** You give its trigger pin a pulse of 10 microseconds, and it sends a click that you can't hear. Then its echo pin stays HIGH until the echo is back. Sound travels 343 meters per second, so it needs 29 µs for a centimeter. There and back makes **58 µs for each centimeter**: `distance = time / 58`.",
          circuit`
            title The echo passes two resistors before it reaches the Pico
            chip 0,0 5.5,8 U1 "HC-SR04" right=VCC:1,TRIG:2.5,ECHO:4,GND:7
            chip 15,0 4,8 U2 "Pico" left=VBUS:1,GP2:2.5,GP3:4,GND:7
            wire 6.5,1 14,1
            text 10,0.5 "5 V" small
            wire 6.5,2.5 14,2.5
            resistor 6.5,4 10.5,4 R1 1k
            wire 10.5,4 14,4
            resistor 10.5,4 10.5,7 R2 2k
            wire 6.5,7 14,7
          `,
          "**Two worlds meet here.** The HC-SR04 runs on 5 V, and so does its echo signal. A pin of the Pico only survives 3.3 V. R1 and R2 divide it: `5 V × 2 / (1 + 2) = 3.3 V`. In the other direction, you don't need anything. 3.3 V from the Pico are enough for the sensor to see HIGH.",
          "**One measurement isn't enough.** Sometimes the click hits a chair leg and flies away, or a second echo arrives. Then you get 3 cm or nothing at all, although the wall is 80 cm away. An average gets ruined by a single wrong value: `(80 + 81 + 400) / 3 = 187`. The **median** is smarter. Sort the values and take the one in the middle: `80, 81, 400` gives 81.",
          "**Wheels that count.** A disc with 20 slots turns with the wheel, and a small light sensor sees each slot. With a wheel of 6.5 cm in diameter, one slot means `20.4 / 20 = 1.02 cm`. So the robot knows how far it has driven, as long as the wheel doesn't slip."
        ],
        why: "Without sensors, a robot repeats a movie. With them, it reacts to what's really there. And how it handles wrong values decides whether you can trust it.",
        safety: "The echo pin of this sensor gives 5 V, and a Pico can take only 3.3 V. Two resistors solve that. An engineer measures the divided voltage before anything is connected. You calculate it and check it in the lab.",
        demo: {
          text: "Something comes closer to the robot, then it goes away again. The stars show the distance. Two of the lines can't be true.",
          kind: "python",
          files: {
            "main.py": code`
              from machine import Pin, time_pulse_us
              import time

              trigger = Pin(2, Pin.OUT)
              echo = Pin(3, Pin.IN)

              def measure():
                  trigger.on()
                  time.sleep_us(10)                        # a very short click
                  trigger.off()
                  length = time_pulse_us(echo, 1, 30000)   # how long was the echo pin HIGH?
                  if length < 0:
                      return None                          # nothing came back in time
                  return length / 58

              while True:
                  cm = measure()
                  if cm is None:
                      print("no echo")
                  else:
                      print(f"{cm:3.0f} cm", "*" * int(cm / 3))
                  time.sleep(0.4)
            `
          },
          world: code`
            world.name(2, "Trigger")
            world.name(3, "Echo")
            world.distance(2, 3, lambda t: 3 if 1.1 < t < 1.4 else 500 if 3.5 < t < 3.8 else 65 + 45 * math.cos(t * 1.1))
            world.seconds(5.5)
          `,
          notes: [
            "Nothing jumps from 80 cm to 3 cm and back within a second. And the lost echo doesn't mean that the wall is gone.",
            "`time_pulse_us` waits 30,000 µs at most. That would be an echo from 5 meters away. Without this limit, the robot could stand still and wait for a click that never comes back.",
            "Without an echo, the function returns `None`. Nobody can mistake that for a distance."
          ]
        },
        practice: {
          text: "Think like the robot for a few minutes.",
          steps: [
            { task: "The echo pin was HIGH for 1450 µs. How far away is the wall?", answer: "`1450 / 58 = 25 cm`." },
            { task: "Your robot drives 50 cm per second and measures 5 times per second. How far does it drive between two measurements, and what does that mean for the smallest safe distance?", answer: "`50 / 5 = 10 cm`. It also needs some room to stop. So a limit of 10 cm is too small. 25 cm is reasonable. If you want to go closer, drive slower or measure more often." },
            { task: "The robot runs into a sofa, although the sensor works. Why?", answer: "Soft fabric swallows the sound, and slanted surfaces send it somewhere else. A second kind of sensor helps, such as infrared or a bumper. Two different sensors rarely fail in the same place." },
            { task: "Within one second, the left wheel counts 24 slots and the right one 21. What happens, and what can you do?", answer: "The robot curves to the right, because the right wheel is slower. Give the right motor a bit more power until the numbers match. A program can do that many times per second. That's the next lesson." },
            { task: "Someone wrote `if cm == 25:` to stop the robot. What's wrong with that?", answer: "It'll hardly ever be exactly 25. It jumps from 26.3 to 24.1, and the robot drives on. With measured values, always use `<` or `>`." }
          ]
        },
        exercise: {
          kind: "python",
          task: [
            "Turn the nervous sensor into a reliable one. Trigger at GP2, echo at GP3, a warning light at GP15.",
            "- `distance()` takes **five measurements** and returns their **median**. Measurements without an echo don't count. If fewer than three are left, it returns `None`.\n- The main loop prints the distance as a whole number, for example `42 cm`, or `no echo`.\n- The warning light is on when something is closer than **20 cm**. It's also on when the robot doesn't know the distance. Not knowing counts as danger."
          ],
          files: {
            "main.py": code`
              from machine import Pin, time_pulse_us
              import time

              trigger = Pin(2, Pin.OUT)
              echo = Pin(3, Pin.IN)
              light = Pin(15, Pin.OUT)

              def measure():
                  """One measurement in cm, or None without an echo"""
                  trigger.on()
                  time.sleep_us(10)
                  trigger.off()
                  length = time_pulse_us(echo, 1, 30000)
                  time.sleep(0.02)                 # the old echo has to die away
                  return None if length < 0 else length / 58

              def distance():
                  """The median of five measurements, or None"""
                  return measure()                 # only one so far

              while True:
                  cm = distance()
                  print(f"{cm:.0f} cm")
                  time.sleep(0.1)
            `
          },
          world: code`
            count = [0]
            def cm(t):
                count[0] += 1
                return 3 if count[0] % 6 == 0 else 500 if count[0] % 7 == 0 else max(8, 70 - 15 * t)
            world.distance(2, 3, cm)
            world.name(2, "Trigger")
            world.name(3, "Echo")
            world.name(15, "Light")
            world.seconds(6)
          `,
          tests: code`
            def _watch(cm):
                return board.run(lambda world: (world.distance(2, 3, cm), world.seconds(4)))

            def _spoiled(right, wrong, every):
                """A wall that is measured wrong now and then"""
                count = [0]
                def cm(t):
                    count[0] += 1
                    return wrong if count[0] % every == 0 else right
                return cm

            def _all_say(run, cm):
                assert run.lines, "The program should print the distance again and again."
                for line in run.lines:
                    words = line.split()
                    assert len(words) == 2 and words[1] == "cm" and words[0].isdigit() and abs(int(words[0]) - cm) <= 1, f"Every line should say {cm} cm. One of them says: {line}"

            def test_wall():
                """A wall at 42 cm: it says 42 cm, and the light is off"""
                run = _watch(42)
                _all_say(run, 42)
                assert run.value(15, 3) == 0, "At 42 cm, the light should be off."

            def test_wrong_values():
                """Every fourth measurement says 3 cm. The answer is still 80 cm"""
                run = _watch(_spoiled(80, 3, 4))
                _all_say(run, 80)
                assert not run.rises(15), "The light flickered. A single wrong value must not switch it on."

            def test_lost_echoes():
                """Every third echo gets lost. The answer is still 60 cm"""
                _all_say(_watch(_spoiled(60, 500, 3)), 60)

            def test_blind():
                """Never an echo: it says so, and the light is on"""
                run = _watch(500)
                assert run.lines and all(line == "no echo" for line in run.lines), "Without an echo, print: no echo"
                assert run.value(15, 3) == 1, "The robot doesn't know the distance, so the light has to be on."

            def test_close():
                """At 12 cm the light is on, at 25 cm it's off"""
                assert _watch(12).value(15, 3) == 1, "At 12 cm, the light should be on."
                assert _watch(25).value(15, 3) == 0, "At 25 cm, the light should be off."
          `,
          hints: [
            "Collect the good values in a list: `values = []`, then five times `cm = measure()` and `if cm is not None: values.append(cm)`.",
            "The median: `values.sort()`, then `values[len(values) // 2]`. Check first whether at least three are left.",
            "In the loop, ask for `None` first, before you compare or print: `light.value(cm is None or cm < 20)`. `None < 20` would be an error."
          ],
          solution: {
            "main.py": code`
              from machine import Pin, time_pulse_us
              import time

              trigger = Pin(2, Pin.OUT)
              echo = Pin(3, Pin.IN)
              light = Pin(15, Pin.OUT)

              def measure():
                  """One measurement in cm, or None without an echo"""
                  trigger.on()
                  time.sleep_us(10)
                  trigger.off()
                  length = time_pulse_us(echo, 1, 30000)
                  time.sleep(0.02)                 # the old echo has to die away
                  return None if length < 0 else length / 58

              def distance():
                  """The median of five measurements, or None"""
                  values = []
                  for _ in range(5):
                      cm = measure()
                      if cm is not None:
                          values.append(cm)
                  if len(values) < 3:
                      return None
                  values.sort()
                  return values[len(values) // 2]  # the one in the middle

              while True:
                  cm = distance()
                  light.value(cm is None or cm < 20)   # not knowing counts as danger
                  if cm is None:
                      print("no echo")
                  else:
                      print(f"{cm:.0f} cm")
                  time.sleep(0.1)
            `
          }
        },
        quiz: [
          { ask: "You measure 80, 79, 3, 81 and 80 cm. What's the median?", options: [
            { text: "64.6 cm", why: "That's the average. The wrong value has pulled it down." },
            { text: "3 cm", why: "That's the one in the middle of the *unsorted* list. Sort first: 3, 79, 80, 80, 81." },
            { text: "80 cm", right: true, why: "Sorted, it's in the middle. The 3 stands at the edge and has no influence." }
          ] },
          { ask: "You connect the echo pin of an HC-SR04 directly to a Pico. What happens?", options: [
            { text: "Nothing special, inputs can take any voltage", why: "Each input has a limit. For the Pico, it's 3.3 V." },
            { text: "5 V reach a pin that's made for 3.3 V, and it can die", right: true, why: "Sometimes at once, sometimes after weeks. Two resistors for a few cents prevent it." },
            { text: "All distances are a third too long", why: "The voltage doesn't change how long the pulse is." }
          ] },
          { ask: "The encoders say 100 cm, but the robot has only moved 80 cm. What's the most likely reason?", options: [
            { text: "The wheels have slipped", right: true, why: "The encoder only sees the wheel, not the floor. That's why robots like to combine it with another sensor." },
            { text: "The encoder counts each slot twice", why: "Then it would say twice as much, and not a quarter more." },
            { text: "The battery is weak", why: "Then the robot is slower, but it still counts right." }
          ] }
        ],
        project: {
          title: "Robot radar",
          brief: ["Put a pretend distance sensor on a pretend servo. It turns from left to right, measures at each angle and draws a map of what's in front of it. That's the eye of your robot, and you'll need it again at the end of this level.", "The file `world.py` has a room around your radar, with a box and a chair in it. Does your map show both?"],
          kind: "python",
          files: {
            "main.py": code`
              # Robot radar. It starts with one single measurement, straight ahead.
              from machine import PWM, Pin, time_pulse_us
              import time

              trigger = Pin(2, Pin.OUT)
              echo = Pin(3, Pin.IN)
              servo = PWM(Pin(15))
              servo.freq(50)                        # one pulse every 20 ms

              def point_to(angle):
                  # 0 to 180 degrees are pulses of 0.5 to 2.5 ms
                  servo.duty_u16(int((0.5 + angle / 180 * 2) / 20 * 65535))

              point_to(90)
              time.sleep(0.5)                       # a real servo needs time to get there

              trigger.on()
              time.sleep_us(10)
              trigger.off()
              print(round(time_pulse_us(echo, 1, 30000) / 58), "cm")
            `,
            "world.py": code`
              # A pretend room around your radar. What it sees depends on where the servo points.
              def room(angle):
                  if 30 <= angle <= 55:
                      return 40                     # a box
                  if 110 <= angle <= 125:
                      return 75                     # a chair
                  return 160                        # the wall

              def angle():
                  return (world.output(15) * 20 - 0.5) / 2 * 180

              world.distance(2, 3, lambda t: room(angle()))
              world.name(15, "Servo")
              world.seconds(30)
            `
          },
          steps: [
            "Run the program. It measures straight ahead. What does it see?",
            "Calculate the two resistors that turn the 5 V of the echo into 3.3 V, and check them in the [Circuit Lab](#/lab): 5 V, 1 kΩ and 2.2 kΩ.",
            "Move the servo: which pulse length belongs to 0, 90 and 180 degrees?",
            "Combine both: go to an angle, wait until the servo has arrived, measure the median, go on.",
            "Print one line for each angle, with stars for the distance. Turn your head, and you see a map.",
            "Move the box in `world.py`, and add a second one. Does the map follow?",
            "Find the direction with the most free space, and let the servo point to it. Your robot will use exactly that."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 6.3
      {
        id: "control-loops",
        title: "Machines that correct themselves",
        goal: "Program a control loop that reaches its goal and holds it, even when something disturbs it.",
        minutes: 70,
        words: ["control loop", "feedback", "pid", "p controller", "integral", "error", "overshoot", "oscillation", "closed loop", "open loop", "cruise control", "thermostat", "windup"],
        explain: [
          "Close your eyes and walk ten steps straight ahead. You'll end up somewhere else. With open eyes it's easy, because you notice every small mistake and correct it right away. That's the whole idea of control.",
          "**Open loop** means: the robot gives its motor 60 % and hopes for the best. **Closed loop** means: it measures the speed, compares it with the goal, and corrects. The way back from the result to the decision is called **feedback**.",
          circuit`
            title A control loop. It goes around 20 times per second or more.
            box 0,1 3.6,2 "Goal|30 cm/s"
            arrow 3.6,2 5.4,2
            box 5.4,1 3.6,2 "Error|goal - actual"
            arrow 9,2 10.8,2
            box 10.8,1 3.6,2 "Controller|error to power"
            arrow 14.4,2 16.2,2
            box 16.2,1 3.6,2 "Motor|and wheel"
            arrow 18,3 18,5 7.2,5 7.2,3 "the encoder measures the real speed"
          `,
          "**P, the simple part.** `power = KP * error`. A big error gets a strong correction, a small one gets a gentle one. KP is a number that you choose. P alone has a weakness: when the error gets small, so does the power. So the wheel gets stuck a little below its goal, above all uphill.",
          "**I, the patient part.** It adds up the error over time: `total = total + error * dt`, where `dt` is the time since the last round. Then `power = KP * error + KI * total`. As long as a tiny error is left, the sum keeps growing, until the goal is really reached.",
          "**D, the careful part.** It looks at how fast the error is shrinking, and brakes in time. It needs a clean signal, because noise looks like fast changes. All three together are called **PID**. You find it in drones, ovens and 3D printers. For many jobs, P and I are enough.",
          "**Two traps.** If KP is too big, the machine overreacts. It shoots past the goal, turns around, shoots past it again. That's an **oscillation**. The second trap is the limit of the motor: it can't give more than 100 %. If the sum goes on growing while the motor is already at its limit, it takes forever to come down again. So stop adding when you've reached the limit. That's called **anti-windup**."
        ],
        why: "Cruise control in a car, a drone that hovers, an oven that holds 180 degrees, a camera that stays steady: they all use this loop. Once you understand it, you can make shaky things calm.",
        safety: "A control loop with a wrong sign doesn't correct an error, it makes it bigger, up to full power. In a real machine that breaks things and hurts people. Here you can watch it safely, and learn to recognize it.",
        demo: {
          text: "A wheel should turn at 30 cm per second. After 3 seconds, the robot drives up a hill. You're the engineer: find values for KP and KI.",
          explorer: {
            sliders: [
              { id: "kp", label: "KP, how strongly it reacts", min: 0, max: 10, step: 0.5, value: 2 },
              { id: "ki", label: "KI, how patiently it closes the gap", min: 0, max: 20, step: 1, value: 0 }
            ],
            chart: (values) => ({
              x: { label: "Time", unit: "s", max: 6 }, y: { label: "Speed", unit: "cm/s", max: 50 },
              lines: [{ name: "Goal", color: "quiet", points: [[0, 30], [6, 30]] }, { name: "Wheel", color: 0, points: wheel(values).map(([time, speed]) => [time, Math.min(50, speed)]) }],
              marks: [{ x: 3, name: "hill" }], table: false
            }),
            reads: (values) => { const run = judge(wheel(values)); return [["Before the hill", `${run.before.toFixed(1)} cm/s`], ["On the hill", `${run.end.toFixed(1)} cm/s`], ["Highest speed", `${run.peak.toFixed(1)} cm/s`]]; },
            say: (values) => {
              const run = judge(wheel(values)), gap = 30 - run.end;
              if (run.shake > 4) return "**It shakes.** The correction is so strong that the wheel shoots past its goal again and again. Make KP smaller.";
              if (gap > 1.5) return `On the hill, ${gap.toFixed(0)} cm/s are missing. ${values.ki ? "KI is working on it, but too slowly." : "That's the weakness of P alone. Give it some KI."}`;
              if (run.peak > 33) return "It gets there, but it shoots past its goal first. A robot could bump into something. Try less KI or a little more KP.";
              return "**A good choice.** The wheel reaches its goal, doesn't shoot past it, and recovers from the hill.";
            }
          },
          notes: [
            "With KI at 0, something is always missing. A bigger KP makes the gap smaller, but from about 7 on, the wheel starts to shake.",
            "KP = 2 and KI = 5 is a good pair. Of course you may find a better one.",
            "A recipe for real machines: leave KI at 0 and raise KP until it just starts to shake. Take half of that. Then raise KI in small steps."
          ]
        },
        practice: {
          text: "A small heated box, for example for a bread dough that has to rise. One round of the loop is one second. The heater can do 0 to 100 %, and the room cools the box all the time.",
          kind: "python",
          files: {
            "main.py": code`
              GOAL = 40.0
              KP = 5.0

              temperature = 20.0

              for second in range(601):
                  error = GOAL - temperature
                  power = KP * error
                  power = max(0, min(100, power))        # a heater can't do more than 100 %

                  # The pretend box: the heater warms it, the room cools it
                  temperature = temperature + power * 0.006 - (temperature - 20) * 0.01

                  if second % 30 == 0:
                      print(f"{second:3} s  {temperature:4.1f} °C  power {power:3.0f} %  " + "#" * round(temperature - 18))
            `
          },
          steps: [
            { task: "Run it. Where does the temperature end, and why doesn't it reach 40?", answer: "It stays at 35.0 °C. There, the error is 5, so the heater runs at 25 %. That's exactly what the box loses to the room. If it got any warmer, the power would drop, and it would cool down again." },
            { task: "Set `KP` to 20. What's better, and what isn't?", answer: "It ends at 38.5 °C. The gap is smaller, but it doesn't go away. P always needs a small error to do anything at all." },
            { task: "Set `KP` back to 5 and add the I part with `KI = 0.05`.", answer: "Before the loop, add `KI = 0.05` and `total = 0.0`. In the loop, after the error: `total = total + error`, and `power = KP * error + KI * total`. One round is one second, so `dt` is 1. After about four minutes, it stands at exactly 40.0 °C, with 33 % power.", code: "    error = GOAL - temperature\n    total = total + error\n    power = KP * error + KI * total" },
            { task: "Be impatient: `KI = 0.2`. What happens?", answer: "It gets there sooner, but it shoots up to 44 °C and then swings back and forth. A dough survives that. For hatching eggs, it would be a disaster." },
            { task: "Set `KI` back to 0.05. Now somebody opens the lid after 300 seconds: add `if second == 300: temperature = temperature - 10` in the loop. How does it react?", answer: "It drops to 30 °C, and about a minute later it's back at 40. It even gets one degree too warm for a while. Nobody told the program about the lid. It just saw an error and corrected it. That's the strength of feedback." }
          ]
        },
        exercise: {
          kind: "python",
          task: [
            "Write the control loop for the robot wheel from the demonstration. The file `wheel.py` is the pretend wheel. You don't have to change it.",
            "Finish the class `SpeedControl`. Its function `update(goal, actual, dt)` is called 20 times per second and returns the power for the motor:",
            "1. The P part: `kp` times the error.\n2. The I part: add up `error * dt`, and multiply the sum by `ki`.\n3. The power always stays between **0 and 100**.\n4. Anti-windup: while the power would be outside of these limits, the sum doesn't change.",
            "Then choose `KP` and `KI` so that the wheel reaches 30 cm/s within 2 seconds, holds it on the hill (±1.5), and never gets faster than 36."
          ],
          files: {
            "main.py": code`
              from wheel import drive

              # Your two numbers
              KP = 2.0
              KI = 0.0

              class SpeedControl:
                  def __init__(self, kp, ki):
                      self.kp = kp
                      self.ki = ki

                  def update(self, goal, actual, dt):
                      """Gets the speeds in cm/s and the time since the last call. Returns the power, 0 to 100."""
                      error = goal - actual
                      power = self.kp * error        # only P so far
                      return power

              drive(SpeedControl(KP, KI))
            `,
            "wheel.py": code`
              """A pretend robot wheel. It has to drive up a hill after 3 seconds."""

              def run(control, goal=30, seconds=6):
                  """Lets the control drive the wheel. Returns a list with the time and the speed."""
                  speed, seen, line = 0.0, [0.0, 0.0], []
                  for i in range(int(seconds * 20)):
                      seen.append(speed)                          # the encoder reports a little late
                      power = control.update(goal, seen.pop(0), 0.05)
                      power = max(0, min(100, power))             # that's all the motor can do
                      hill = 12 if i >= 60 else 0
                      for _ in range(5):                          # the motor needs a moment to react
                          speed = max(0, speed + (0.6 * power - hill - speed) / 0.3 * 0.01)
                      line.append(((i + 1) * 0.05, speed))
                  return line

              def drive(control):
                  """Shows the run as a picture made of letters"""
                  for time, speed in run(control)[3::4]:
                      print(f"{time:3.1f} s {speed:5.1f} cm/s " + "#" * round(speed) + ("  <- the hill" if 3 < time < 3.3 else ""))
            `
          },
          tests: code`
            def _control(kp, ki):
                return program.get("SpeedControl")(kp, ki)

            def _run(control):
                speed, seen, line = 0.0, [0.0, 0.0], []
                for i in range(120):
                    seen.append(speed)
                    power = max(0, min(100, control.update(30, seen.pop(0), 0.05)))
                    for _ in range(5):
                        speed = max(0, speed + (0.6 * power - (12 if i >= 60 else 0) - speed) / 0.3 * 0.01)
                    line.append(((i + 1) * 0.05, speed))
                return line

            def test_p():
                """P: twice the error, twice the power"""
                one, two = _control(2, 0).update(30, 20, 0.05), _control(2, 0).update(30, 10, 0.05)
                assert abs(one - 20) < 0.01 and abs(two - 40) < 0.01, f"With KP = 2, an error of 10 should give 20, and an error of 20 should give 40. I got {one} and {two}."

            def test_sum():
                """I: it adds up the error over time"""
                control = _control(0, 10)
                values = [control.update(30, 20, 0.1) for _ in range(4)]
                steps = [round(b - a, 6) for a, b in zip(values, values[1:])]
                assert steps == [10, 10, 10], f"With KI = 10 and an error of 10, each call with dt = 0.1 should add 10 to the power. I got {[round(v, 2) for v in values]}."

            def test_limits():
                """The power stays between 0 and 100"""
                high, low = _control(10, 0).update(30, 0, 0.05), _control(10, 0).update(30, 60, 0.05)
                assert high == 100, f"KP = 10 and an error of 30 should give 100, not {high}."
                assert low == 0, f"If the wheel is much too fast, the power should be 0, not {low}."

            def test_windup():
                """Anti-windup: after a long time at the limit, the sum isn't huge"""
                control = _control(2, 5)
                for _ in range(200):
                    control.update(90, 0, 0.05)
                after = control.update(30, 30, 0.05)
                assert after < 50, f"The motor was at its limit for 10 seconds. After that, the error is 0, and it still gives {after:.0f} %. The sum has kept growing."

            def test_drive():
                """Your KP and KI: 30 cm/s after 2 seconds, also on the hill, and never above 36"""
                line = _run(_control(program.get("KP"), program.get("KI")))
                early, hill = [v for t, v in line if 2 <= t < 3], [v for t, v in line if t >= 5]
                assert all(28.5 <= v <= 31.5 for v in early), f"Between 2 and 3 seconds, the speed is {min(early):.1f} to {max(early):.1f} cm/s."
                assert all(28.5 <= v <= 31.5 for v in hill), f"On the hill, the speed is {min(hill):.1f} to {max(hill):.1f} cm/s."
                assert max(v for _, v in line) <= 36, f"The wheel gets as fast as {max(v for _, v in line):.1f} cm/s."
          `,
          hints: [
            "The sum has to survive from one call to the next. So it belongs into the object: `self.total = 0.0` in `__init__`.",
            "First work out a new sum without storing it: `total = self.total + error * dt`. Then the power. Only store the new sum if the power is between 0 and 100.",
            "For the last test, go back to the demonstration and play with the sliders until the text is happy. The same numbers work here."
          ],
          solution: {
            "main.py": code`
              from wheel import drive

              KP = 2.0
              KI = 5.0

              class SpeedControl:
                  def __init__(self, kp, ki):
                      self.kp = kp
                      self.ki = ki
                      self.total = 0.0               # the sum of all errors so far

                  def update(self, goal, actual, dt):
                      """Gets the speeds in cm/s and the time since the last call. Returns the power, 0 to 100."""
                      error = goal - actual
                      total = self.total + error * dt
                      power = self.kp * error + self.ki * total
                      if 0 <= power <= 100:          # at the limit, the sum stops growing
                          self.total = total
                      return max(0, min(100, power))

              drive(SpeedControl(KP, KI))
            `
          }
        },
        quiz: [
          { ask: "A robot should keep a distance of 20 cm from a wall. It measures 26 cm. What's the error, if error = goal − actual?", options: [
            { text: "6 cm", why: "Careful with the sign. `20 − 26` is negative, and the sign tells the robot in which direction to correct." },
            { text: "−6 cm", right: true, why: "`20 − 26 = −6`. The minus says: you're too far away." },
            { text: "26 cm", why: "That's the measured value. The error is the difference from the goal." }
          ] },
          { ask: "A wheel stays 4 cm/s below its goal and never gets there. What helps?", options: [
            { text: "Measure more often", why: "It already knows the error exactly. It just doesn't do enough about it." },
            { text: "Make KP smaller", why: "Then the gap gets even bigger." },
            { text: "Add an I part", right: true, why: "It adds up the small error until the power is enough." }
          ] },
          { ask: "Your drone swings up and down, more and more. What do you try first?", options: [
            { text: "Make KP smaller", right: true, why: "It overreacts. A gentler correction gives the drone time to react." },
            { text: "Make KP bigger, so that it reacts faster", why: "It already reacts too strongly. That would make it worse." },
            { text: "Make KI much bigger", why: "The I part makes a system even more restless when it's too big." }
          ] }
        ],
        project: {
          title: "The robot that keeps its distance",
          brief: ["Program a vehicle that always stays 20 cm away from a hand. If the hand comes closer, it backs away. If it goes away, it follows. That's a control loop, and you'll see each of your numbers in its behavior.", "The robot and the hand are in the file `world.js`. The hand moves twice."],
          kind: "arduino",
          files: {
            "sketch.ino": code`
              // Keep 20 cm distance. At the moment, the robot only looks.
              const int TRIGGER = 3;
              const int ECHO = 4;
              const int FORWARD = 5;
              const int BACKWARD = 6;
              const float GOAL = 20.0;     // cm
              const float KP = 0.0;        // your turn: how strongly does it react?

              float distance() {
                digitalWrite(TRIGGER, HIGH);
                delayMicroseconds(10);
                digitalWrite(TRIGGER, LOW);
                return pulseIn(ECHO, HIGH, 30000) / 58.0;
              }

              // power: -255 (full speed backward) to 255 (full speed forward)
              void drive(int power) {
                power = constrain(power, -255, 255);
                analogWrite(FORWARD, power > 0 ? power : 0);
                analogWrite(BACKWARD, power < 0 ? -power : 0);
              }

              void setup() {
                pinMode(TRIGGER, OUTPUT);
                pinMode(ECHO, INPUT);
                pinMode(FORWARD, OUTPUT);
                pinMode(BACKWARD, OUTPUT);
                Serial.begin(9600);
              }

              void loop() {
                float cm = distance();
                float error = cm - GOAL;      // more than 0: the hand is too far away
                drive(KP * error);
                Serial.println(cm, 1);
                delay(50);
              }
            `,
            "world.js": code`
              // A pretend robot and a hand. All numbers are centimeters.
              let place = 0, speed = 0, last = 0;
              const hand = (t) => (t < 5 ? 40 : t < 10 ? 60 : 30);
              const gap = (t) => {
                const passed = Math.max(0, t - last);
                last = t;
                const wanted = (world.output(5) - world.output(6)) * 60;     // full power is 60 cm per second
                speed += (wanted - speed) * Math.min(1, passed / 0.4);       // the motor needs time to get faster
                place += speed * passed;
                return Math.max(2, hand(t) - place);
              };
              world.distance(3, 4, gap);
              world.name(5, "Forward");
              world.name(6, "Backward");
              world.seconds(15);
            `
          },
          steps: [
            "Run it. The robot doesn't move. What does the sensor say at second 1, 6 and 11?",
            "Write down: what's the goal, what's measured, what's the error, and what does the motor do when the error is negative?",
            "Set `KP` to 2. Does the robot reach 20 cm each time?",
            "Swap plus and minus in the error once. What happens? In real life, that's the moment for the emergency switch.",
            "Raise `KP` step by step (5, 10, 20, 40), until the distance shoots past the goal and swings. Note the value, and take half of it.",
            "Make a table with five values: how long until it's within 2 cm, how far does it overshoot, does it swing?",
            "Let the motors stay off while the error is smaller than 1 cm. What's better now, and what's worse?",
            "Make the motor in `world.js` slower (1.0 instead of 0.4). Which `KP` works now, and why?"
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 6.4
      {
        id: "embedded-programming",
        title: "State machines: programs that keep their head",
        goal: "Program a machine with clear states, time limits and an emergency stop.",
        minutes: 65,
        words: ["state machine", "enum", "switch", "case", "emergency stop", "timeout", "watchdog", "embedded", "firmware", "fail-safe", "interrupt", "automatic door"],
        explain: [
          "A program on your laptop ends when it's done. A program inside a machine never ends. It runs for months, nobody is watching, and it has to know what to do in every situation. That's called **embedded programming**.",
          "The best tool for it is a **state machine**. You list all states that your machine can be in, and for each one the events that lead to another. The machine is always in exactly one of them.",
          circuit`
            title A robot with a bumper. Each box is a state, each arrow an event.
            box 0,0 4.4,2 "DRIVE|both forward"
            box 9.6,0 4.4,2 "BACK|both backward"
            box 9.6,5 4.4,2 "TURN|on the spot"
            box 0,5 4.4,2 "STOPPED|motors off"
            arrow 4.4,0.6 9.6,0.6 "bumper"
            arrow 11.8,2 11.8,5 "after 0.5 s"
            arrow 9.6,6 7,6 7,1.5 4.4,1.5 "after 0.4 s"
            arrow 2.2,2 2.2,5 "stop button"
          `,
          "In C++, an `enum` gives the states their names, and one variable remembers the current one:",
          "```cpp\nenum State { DRIVE, BACK, TURN, STOPPED };\nState state = DRIVE;\nunsigned long since = 0;      // when did this state begin?\n\nvoid go(State next) {\n  state = next;\n  since = millis();\n}\n```",
          "In `loop()`, there's one `switch (state)` with a block for each state. Each block answers two questions: what do the motors do now, and which event ends this state?",
          "**Each state needs a way out.** Ask for each one: what if the event never comes? A door that waits forever for its end switch burns its motor. So every movement gets a **time limit**.",
          "**The emergency stop** comes before everything else, in the first line of `loop()`. And it's wired backward on purpose: the button *opens* a circuit that's normally closed. If its cable breaks, that means stop as well. This way of thinking is called **fail-safe**: when something fails, it fails to the safe side.",
          "**The watchdog** is a small clock in the chip that your program has to reset regularly. If the program hangs, nobody resets it, and the watchdog restarts the board."
        ],
        why: "With lots of nested ifs, a program works on your table and fails in real life, because nobody thought of the 17th combination. With states, the whole behavior fits on one page, and you can check every arrow.",
        safety: "A machine that can hurt somebody needs an emergency switch that really cuts the power of its motors, no matter what the program is doing. A stop that exists only in the program isn't enough.",
        demo: {
          text: "The robot from the picture. It hits something after 1.5 seconds, and again later. Read the code block by block, and compare it with the recording.",
          kind: "arduino",
          files: {
            "sketch.ino": code`
              enum State { DRIVE, BACK, TURN };
              State state = DRIVE;
              unsigned long since = 0;                  // when did this state begin?

              const int BUMPER = 2;

              void go(State next) {
                state = next;
                since = millis();
              }

              // 1 = forward, -1 = backward, 0 = off
              void wheels(int left, int right) {
                digitalWrite(5, left > 0);
                digitalWrite(6, left < 0);
                digitalWrite(9, right > 0);
                digitalWrite(10, right < 0);
              }

              void setup() {
                pinMode(BUMPER, INPUT_PULLUP);
                pinMode(5, OUTPUT);
                pinMode(6, OUTPUT);
                pinMode(9, OUTPUT);
                pinMode(10, OUTPUT);
              }

              void loop() {
                unsigned long time = millis() - since;  // how long are we in this state?

                switch (state) {
                  case DRIVE:
                    wheels(1, 1);
                    if (digitalRead(BUMPER) == LOW) go(BACK);
                    break;
                  case BACK:
                    wheels(-1, -1);
                    if (time > 500) go(TURN);
                    break;
                  case TURN:
                    wheels(1, -1);
                    if (time > 400) go(DRIVE);
                    break;
                }
              }
            `
          },
          world: "world.name(2, \"Bumper\"); world.name(5, \"Left forward\"); world.name(6, \"Left backward\"); world.name(9, \"Right forward\"); world.name(10, \"Right backward\"); world.press(2, [1.5, 1.7], [4, 4.1]); world.seconds(6);",
          notes: [
            "There's no `delay`. The loop runs thousands of times per second, so the robot can react at any moment, even in the middle of a turn.",
            "Only `go()` changes the state, and it remembers the time. Add a `Serial.println` there, and your robot writes a diary.",
            "While it's backing up, the bumper doesn't matter. That was a decision, not an accident. In a state machine, you can see such decisions."
          ]
        },
        practice: {
          text: "Plan an automatic sliding door, like the one at a supermarket. Pen and paper are enough. Draw the picture as you go.",
          steps: [
            { task: "Which states does it have?", answer: "CLOSED, OPENING, OPEN and CLOSING. And one that beginners forget: FAULT, for the day when something goes wrong." },
            { task: "Which event leads from OPENING to OPEN?", answer: "An end switch at the end of the rail. It says that the door has really arrived. A fixed time would only be a guess, because an old door moves more slowly." },
            { task: "The end switch is broken. What happens if there's no time limit?", answer: "The motor pulls against the frame until a belt breaks or it burns. With a limit of a few seconds, the door goes to FAULT, switches the motor off and calls for help." },
            { task: "The door is closing, and a child runs in. What has to happen?", answer: "Straight from CLOSING back to OPENING, at once. This arrow is the most important one in the whole picture." },
            { task: "After a power failure, the program starts again. Where's the door?", answer: "Nobody knows. So the program can't simply begin with CLOSED. It has to look at the end switches first. If none of them is pressed, it opens slowly until it finds one." }
          ]
        },
        exercise: {
          kind: "arduino",
          task: [
            "Now program this door. A motion sensor says HIGH while somebody is there. The two end switches give LOW when the door has arrived.",
            "1. **CLOSED**: motors off. Somebody comes: OPENING.\n2. **OPENING**: the opening motor runs. End switch *open*: OPEN.\n3. **OPEN**: motors off. After **2 seconds without a person**: CLOSING.\n4. **CLOSING**: the closing motor runs. End switch *closed*: CLOSED. Somebody comes: OPENING, at once.\n5. **FAULT**: if a movement takes more than **4 seconds**, both motors go off, the alarm light goes on, and it stays that way."
          ],
          files: {
            "sketch.ino": code`
              const int PERSON = 2;         // HIGH while somebody is there
              const int END_OPEN = 3;       // LOW when the door is open
              const int END_CLOSED = 4;     // LOW when the door is closed
              const int MOTOR_OPEN = 5;
              const int MOTOR_CLOSE = 6;
              const int ALARM = 13;

              enum State { CLOSED, OPENING, OPEN, CLOSING, FAULT };
              State state = CLOSED;
              unsigned long since = 0;

              void go(State next) {
                state = next;
                since = millis();
              }

              void setup() {
                pinMode(PERSON, INPUT);
                pinMode(END_OPEN, INPUT_PULLUP);
                pinMode(END_CLOSED, INPUT_PULLUP);
                pinMode(MOTOR_OPEN, OUTPUT);
                pinMode(MOTOR_CLOSE, OUTPUT);
                pinMode(ALARM, OUTPUT);
              }

              void loop() {
                unsigned long time = millis() - since;
                bool person = digitalRead(PERSON) == HIGH;

                switch (state) {
                  case CLOSED:
                    if (person) go(OPENING);
                    break;
                  case OPENING:
                    digitalWrite(MOTOR_OPEN, HIGH);     // and when does it stop?
                    break;
                }
              }
            `
          },
          world: DOOR,
          tests: code`
            // people = when somebody stands at the door. jammed = it doesn't move at all.
            const door = (people, seconds, jammed) => board.run((world) => {
              const place = () => (jammed ? 0 : Math.max(0, Math.min(1, (world.onTime(5) - world.onTime(6)) / 1.5)));
              world.signal(2, (t) => people.some(([from, to]) => t >= from && t < to));
              world.signal(3, () => place() < 0.98);
              world.signal(4, () => place() > 0.02);
              world.seconds(seconds);
            });
            const about = (value, right, by, words) => check(value !== undefined && Math.abs(value - right) <= by, words + (value === undefined ? " It never happened." : " I see " + value.toFixed(2) + " s."));

            test("Nobody comes: nothing moves", () => {
              const run = door([], 3);
              equal([run.rises(5).length, run.rises(6).length], [0, 0]);
            });
            test("Somebody comes: the door opens and stops at its end switch", () => {
              const run = door([[1, 1.5]], 3.5);
              about(run.rises(5)[0], 1, 0.1, "The motor should start when the person comes, after 1 second.");
              about(run.falls(5)[0], 2.5, 0.1, "The door is open after 2.5 seconds. The motor should stop there.");
            });
            test("It closes after 2 seconds without a person", () => {
              const run = door([[1, 1.5]], 8);
              about(run.rises(6)[0], 4.5, 0.25, "It should start to close after about 4.5 seconds.");
              about(run.falls(6)[0], 6, 0.35, "It should stop when it's closed, after about 6 seconds.");
            });
            test("It stays open while somebody is standing there", () => {
              const run = door([[1, 7]], 8.5);
              equal(run.rises(6).length, 0);
              check(run.value(13, 8) === 0, "Standing in an open door isn't a fault.");
            });
            test("Somebody comes while it's closing: it opens again at once", () => {
              const run = door([[1, 1.5], [5, 5.3]], 9);
              about(run.falls(6)[0], 5, 0.1, "The closing motor should stop when the second person comes, after 5 seconds.");
              about(run.rises(5)[1], 5, 0.1, "The opening motor should start again after 5 seconds.");
            });
            test("The two motors never run at the same time", () => {
              const run = door([[1, 1.5], [5, 5.3]], 9);
              for (let t = 0.5; t < 9; t += 0.01) if (run.value(5, t) && run.value(6, t)) check(false, "After " + t.toFixed(2) + " s, both motors are on.");
            });
            test("A jammed door: after 4 seconds the motor goes off and the alarm goes on", () => {
              const run = door([[1, 1.5], [7, 7.5]], 9, true);
              about(run.falls(5)[0], 5, 0.2, "The motor started after 1 second, so it should give up after 5 seconds.");
              check(run.value(13, 6) === 1, "The alarm light should be on.");
              equal(run.rises(5).length, 1);
            });
          `,
          hints: [
            "Work through the list state by state. In each `case`, first set **both** motors, then check the events. That way, an old motor never stays on.",
            "A small function `motors(bool open, bool close)` with two `digitalWrite` lines keeps the blocks short.",
            "In OPEN, a person starts the time again: `if (person) since = millis(); else if (time > 2000) go(CLOSING);`. The limit in OPENING and CLOSING: `else if (time > 4000) go(FAULT);`."
          ],
          solution: {
            "sketch.ino": code`
              const int PERSON = 2;         // HIGH while somebody is there
              const int END_OPEN = 3;       // LOW when the door is open
              const int END_CLOSED = 4;     // LOW when the door is closed
              const int MOTOR_OPEN = 5;
              const int MOTOR_CLOSE = 6;
              const int ALARM = 13;

              enum State { CLOSED, OPENING, OPEN, CLOSING, FAULT };
              State state = CLOSED;
              unsigned long since = 0;

              void go(State next) {
                state = next;
                since = millis();
              }

              void motors(bool open, bool close) {
                digitalWrite(MOTOR_OPEN, open);
                digitalWrite(MOTOR_CLOSE, close);
              }

              void setup() {
                pinMode(PERSON, INPUT);
                pinMode(END_OPEN, INPUT_PULLUP);
                pinMode(END_CLOSED, INPUT_PULLUP);
                pinMode(MOTOR_OPEN, OUTPUT);
                pinMode(MOTOR_CLOSE, OUTPUT);
                pinMode(ALARM, OUTPUT);
              }

              void loop() {
                unsigned long time = millis() - since;
                bool person = digitalRead(PERSON) == HIGH;

                switch (state) {
                  case CLOSED:
                    motors(false, false);
                    if (person) go(OPENING);
                    break;

                  case OPENING:
                    motors(true, false);
                    if (digitalRead(END_OPEN) == LOW) go(OPEN);
                    else if (time > 4000) go(FAULT);
                    break;

                  case OPEN:
                    motors(false, false);
                    if (person) since = millis();          // the 2 seconds start again
                    else if (time > 2000) go(CLOSING);
                    break;

                  case CLOSING:
                    motors(false, true);
                    if (person) go(OPENING);               // people come first
                    else if (digitalRead(END_CLOSED) == LOW) go(CLOSED);
                    else if (time > 4000) go(FAULT);
                    break;

                  case FAULT:
                    motors(false, false);
                    digitalWrite(ALARM, HIGH);             // stays like this until somebody repairs it
                    break;
                }
              }
            `
          }
        },
        quiz: [
          { ask: "A robot drives backward with `delay(500)`. In this half second, somebody presses the stop button. What happens?", options: [
            { text: "Nothing, until the half second is over", right: true, why: "During a `delay`, the program doesn't look at anything. That's why machines work with states and `millis()`." },
            { text: "The program leaves the delay early", why: "`delay` can't be interrupted by a button." },
            { text: "The press is remembered and handled later", why: "Nobody wrote it down. If the button is released before the delay ends, the press is lost." }
          ] },
          { ask: "Why does every movement need a time limit?", options: [
            { text: "So that the program runs faster", why: "The limit doesn't change the speed of the program." },
            { text: "To save battery power", why: "In normal use, the limit is never reached." },
            { text: "Because switches and belts break, and then the motor would run forever", right: true, why: "Always ask: what if the event I'm waiting for never comes?" }
          ] },
          { ask: "An emergency stop button opens a circuit that's normally closed. Why this way round?", options: [
            { text: "It saves power", why: "A closed circuit even needs a tiny bit more." },
            { text: "If the cable breaks, the machine stops as well", right: true, why: "A broken cable and a pressed button look the same. So the fault leads to the safe side." },
            { text: "Because such buttons are cheaper", why: "The price is about the same. It's about what happens in case of a fault." }
          ] }
        ],
        project: {
          title: "An automatic door",
          brief: ["Program the door of a shop so that it survives everything: ten people in a row, a switch that fails, and something that's stuck in the gap.", "The pretend door is in the file `world.js`. At its end, you can break things."],
          kind: "arduino",
          files: {
            "sketch.ino": code`
              // The automatic door. Put your program from the exercise in here.
              const int PERSON = 2;         // HIGH while somebody is there
              const int END_OPEN = 3;       // LOW when the door is open
              const int END_CLOSED = 4;     // LOW when the door is closed
              const int MOTOR_OPEN = 5;
              const int MOTOR_CLOSE = 6;
              const int ALARM = 13;

              void setup() {
                pinMode(PERSON, INPUT);
                pinMode(END_OPEN, INPUT_PULLUP);
                pinMode(END_CLOSED, INPUT_PULLUP);
                pinMode(MOTOR_OPEN, OUTPUT);
                pinMode(MOTOR_CLOSE, OUTPUT);
                pinMode(ALARM, OUTPUT);
              }

              void loop() {
              }
            `,
            "world.js": `${DOOR}\n\n${code`
              // Break something: take away the two slashes in front of a line
              // world.signal(3, () => true);                 // the switch "open" never reacts
              // world.signal(4, () => place() > 0.02 || world.onTime(6) > 0.5);     // something is stuck in the door
            `}`
          },
          steps: [
            "Draw the state picture as a note at the top of your program: every state, and what leads to the next one.",
            "Put in your program from the exercise. Print every change of state with its time.",
            "Add a start after a power failure: the program doesn't know where the door is. What does it do first?",
            "Write a test plan with ten situations: what happens in the world, and what should the door do? Include at least four faults.",
            "Do the tests by changing `world.js`, and note what really happened.",
            "Repair, and repeat **all** of the tests. A repair often breaks something else.",
            "Write down what surprised you."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 6.5
      {
        id: "automation",
        title: "The plant that waters itself",
        goal: "Build an automatic system that works for weeks without you, and does no harm when something breaks.",
        minutes: 65,
        words: ["automation", "plant", "soil moisture", "pump", "watering", "irrigation", "calibration", "fail-safe", "logging", "siphon", "smart home", "greenhouse"],
        explain: [
          "You're away for two weeks, and your plants get thirsty. That's a classic first automation, and it's a better teacher than you'd think. A pump that doesn't start kills the plant. A pump that doesn't stop floods your room.",
          circuit`
            title The soil closes the loop. But it's slow: the water needs minutes to reach the sensor.
            box 0,0 4.4,2 "Soil sensor|how wet is it?"
            arrow 4.4,1 6.8,1
            box 6.8,0 4.4,2 "Pico|decides"
            arrow 11.2,1 13.6,1
            box 13.6,0 4.4,2 "Pump|with a MOSFET"
            arrow 15.8,2 15.8,4 2.2,4 2.2,2 "water"
          `,
          "**The parts.** A *capacitive* soil sensor gives you a voltage: high when it's dry, low when it's wet. The cheaper ones with two bare metal legs rust away within weeks. The small 5 V pump hangs on a MOSFET with a flyback diode, just like [the motor in level 4](#/lesson/electronics/drive-loads).",
          "**Calibrate first.** Write down what your sensor shows in dry air and in a glass of water, for example 2.6 V and 1.1 V. Everything in between becomes a percentage: `percent = (2.6 - volts) / (2.6 - 1.1) * 100`. No two sensors are alike, so nobody can give you these numbers.",
          "**Rule 1: pour, then wait.** If you pump until the sensor says *wet*, you've already poured far too much. So give a small portion, wait some minutes, and measure again.",
          "**Rule 2: never trust a single number.** What if the sensor falls out of the pot? It hangs in dry air and reports *bone dry*, forever. A simple program would pump until the container is empty, onto your floor. So check two things: can this value be true at all? And did the last portions change anything?",
          "**Rule 3: limit the damage.** Suppose everything fails. How much water can come out? Never fill in more than your tray can hold. This protection works even when the program crashes, because it doesn't need one.",
          "**Keep a diary.** Write down the time, the moisture and each portion. After a week, you know how much your plant really drinks, and you notice when something changes."
        ],
        why: "Heating, greenhouses, aquariums, factories: automatic means that nobody is watching. The normal case is easy. The work is in everything that can go wrong.",
        safety: ["Water and electricity are dangerous together. That's why your plant lives in a file here, and nobody waters real electronics.", "Designers also watch out for the **siphon**: if the end of the hose is lower than the water in the container, the water keeps flowing after the pump has stopped. They fix the end above the water level."],
        demo: {
          text: "The simple version: too dry means a portion, then a pause. The world here is a real loop: when the pump runs, the soil gets wetter. One second stands for about a minute.",
          kind: "python",
          files: {
            "main.py": code`
              from machine import ADC, Pin
              import time

              sensor = ADC(26)
              pump = Pin(16, Pin.OUT)

              DRY, WET = 2.6, 1.1              # measured: in air, in a glass of water

              def moisture():
                  volts = sensor.read_u16() / 65535 * 3.3
                  return (DRY - volts) / (DRY - WET) * 100

              while True:
                  percent = moisture()
                  print(f"{percent:3.0f} %  " + "=" * int(percent / 2))
                  if percent < 35:
                      print("       one portion")
                      pump.on()
                      time.sleep(2)
                      pump.off()
                  time.sleep(8)                # let it soak in, then look again
            `
          },
          world: code`
            soil = lambda t: max(0, min(1, 0.45 - 0.004 * t + 0.07 * world.on_time(16)))
            world.volts(26, lambda t: 2.6 - 1.5 * soil(t))
            world.name(26, "Sensor")
            world.name(16, "Pump")
            world.seconds(90)
          `,
          notes: [
            "The voltage goes down when it gets wetter. That's normal for these sensors. The formula turns it around.",
            "The pump runs for 2 seconds and rests for a long time. Most of an automation is waiting.",
            "Think about it before you go on: what would this program do if the sensor were hanging in the air?"
          ]
        },
        practice: {
          text: "Plan the system with numbers, before you write a single line of code.",
          steps: [
            { task: "Your pump moves 100 liters per hour. A portion should be 50 ml. How long does it have to run?", answer: "100 liters per hour are 100,000 ml in 3600 seconds, so 28 ml per second. `50 / 28 = 1.8 seconds`. Then measure it with a cup. The number in the datasheet is for a pump that doesn't have to lift the water." },
            { task: "The plant needs 150 ml per day, and you're away for 14 days. How much water do you need? And what if all of it comes out at once?", answer: "`150 × 14 = 2100 ml`, so a bit more than 2 liters. The pot and the container have to stand in a tray that can hold all of it. If you don't have one that big, use two smaller systems." },
            { task: "The Pico needs 30 mA all the time. The pump takes 220 mA for 6 seconds a day. Which one empties the battery?", answer: "The Pico: `30 mA × 24 h = 720 mAh` per day. The pump: `220 mA × 6 s / 3600 = 0.4 mAh`. So the pump hardly matters. In level 7, you'll learn how to put the board to sleep." },
            { task: "The sensor shows 2.6 V. What are the two possible reasons, and how can a program tell them apart?", answer: "The soil is bone dry, or the sensor hangs in the air. Give a portion and wait. Soil gets wetter, air doesn't." },
            { task: "The sensor's cable breaks, and the pin shows 0.0 V. What would the demo program do, and what should it do?", answer: "The formula gives 173 %, so it would never water again and never say a word. The plant dies quietly. A good program knows that 0.0 V can't be true, and calls for help." }
          ]
        },
        exercise: {
          kind: "python",
          task: [
            "Make the watering system safe enough to leave it alone for two weeks. Sensor at GP26, pump at GP16, warning light at GP15. Measure about every 10 seconds:",
            "1. **Below 35 %**: one portion, so the pump runs for **2 seconds**.\n2. **Below 0.8 V or above 2.9 V** can't be true. Don't water, and switch the warning light on. If the values are fine again, go on as usual.\n3. If it's still below 35 % after **3 portions in a row**, something's wrong. Stop watering, and switch the warning light on.\n4. As soon as the soil is at 35 % or more, everything is fine: the light goes off, and the counter starts again at zero."
          ],
          files: {
            "main.py": code`
              from machine import ADC, Pin
              import time

              sensor = ADC(26)
              pump = Pin(16, Pin.OUT)
              warning = Pin(15, Pin.OUT)

              DRY, WET = 2.6, 1.1              # measured: in air, in a glass of water

              while True:
                  volts = sensor.read_u16() / 65535 * 3.3
                  percent = (DRY - volts) / (DRY - WET) * 100
                  if percent < 35:
                      pump.on()
                      time.sleep(2)
                      pump.off()
                  time.sleep(8)
            `
          },
          world: code`
            # Somebody pulls the sensor out of the pot after 40 seconds and puts it back after 100
            soil = lambda t: max(0, min(1, 0.45 - 0.004 * t + 0.07 * world.on_time(16)))
            world.volts(26, lambda t: 2.6 if 40 < t < 100 else 2.6 - 1.5 * soil(t))
            world.name(26, "Sensor")
            world.name(16, "Pump")
            world.name(15, "Warning")
            world.seconds(150)
          `,
          tests: code`
            def _pot(start, dries=0.004, gain=0.07, seconds=100):
                """A flower pot that gets wet while the pump runs, and dries up slowly"""
                return board.run(lambda world: (world.volts(26, lambda t: 2.6 - 1.5 * max(0, min(1, start - dries * t + gain * world.on_time(16)))), world.seconds(seconds)))

            def _sensor(volts, seconds=100):
                return board.run(lambda world: (world.volts(26, volts), world.seconds(seconds)))

            def test_wet():
                """Wet soil: no water, no warning"""
                run = _pot(0.8, dries=0.001)
                assert not run.rises(16), "The soil is at 80 %, but the pump ran."
                assert not run.rises(15), "Everything is fine, but the warning light went on."

            def test_dry():
                """Dry soil: one portion of 2 seconds is enough here"""
                run = _pot(0.3, dries=0.0001)
                assert len(run.rises(16)) == 1, f"One portion brings it to 44 %. The pump ran {len(run.rises(16))} times."
                on = run.on_time(16)
                assert 1.8 <= on <= 2.2, f"A portion should last 2 seconds, and it lasted {on:.1f}."

            def test_weeks():
                """It goes on watering for a long time, without a warning"""
                run = _pot(0.4, dries=0.006, seconds=300)
                assert len(run.rises(16)) >= 9, f"The soil dries up again and again. The pump only ran {len(run.rises(16))} times. Does the counter go back to zero?"
                assert not run.rises(15), "There was no fault, but the warning light went on."

            def test_air():
                """The sensor hangs in the air: 3 portions, then it stops and calls for help"""
                run = _sensor(2.6)
                assert len(run.rises(16)) == 3, f"It should give up after 3 portions. The pump ran {len(run.rises(16))} times."
                assert run.value(15, 95) == 1, "The warning light should be on."

            def test_cable():
                """A broken cable, 0 V: no water, and the warning light is on"""
                run = _sensor(0.0, 40)
                assert not run.rises(16), "The pump ran, although the value can't be true."
                assert run.value(15, 35) == 1, "The warning light should be on."

            def test_too_high():
                """3.2 V can't be true either"""
                run = _sensor(3.2, 40)
                assert not run.rises(16), "The pump ran, although the value can't be true."
                assert run.value(15, 35) == 1, "The warning light should be on."

            def test_repaired():
                """Somebody plugs the cable in again: the light goes off, and it works as usual"""
                run = board.run(lambda world: (world.volts(26, lambda t: 0.0 if t < 30 else 2.6 - 1.5 * min(1, 0.3 + 0.07 * world.on_time(16))), world.seconds(90)))
                assert run.value(15, 25) == 1, "At first, the warning light should be on."
                assert run.value(15, 85) == 0, "The sensor works again, so the warning light should be off."
                assert len(run.rises(16)) == 1, "After the repair, the soil needs one portion."
          `,
          hints: [
            "You need a counter before the loop: `portions = 0`. Then four cases with `if`, `elif`, `elif`, `else`.",
            "The order matters. First the impossible values, then *wet enough*, then *dry, and fewer than 3 portions*. What's left is the fault.",
            "In the case *wet enough*, set the counter to 0 and switch the light off. In the case *dry*, switch the light off, pump for 2 seconds and add 1 to the counter."
          ],
          solution: {
            "main.py": code`
              from machine import ADC, Pin
              import time

              sensor = ADC(26)
              pump = Pin(16, Pin.OUT)
              warning = Pin(15, Pin.OUT)

              DRY, WET = 2.6, 1.1              # measured: in air, in a glass of water
              portions = 0                     # how many in a row without success

              while True:
                  volts = sensor.read_u16() / 65535 * 3.3
                  percent = (DRY - volts) / (DRY - WET) * 100

                  if volts < 0.8 or volts > 2.9:       # that can't be true
                      warning.on()
                  elif percent >= 35:                  # wet enough
                      portions = 0
                      warning.off()
                  elif portions < 3:                   # dry: one portion
                      warning.off()
                      pump.on()
                      time.sleep(2)
                      pump.off()
                      portions = portions + 1
                  else:                                # three portions, and nothing has changed
                      warning.on()

                  time.sleep(8)
            `
          }
        },
        quiz: [
          { ask: "Why doesn't the program simply pump until the sensor says *wet*?", options: [
            { text: "Because the pump would get too hot", why: "It could run for minutes. The plant is the problem here." },
            { text: "Because the water needs time to reach the sensor", right: true, why: "When the sensor finally notices it, far too much has been poured. That's the same as overshooting in a control loop." },
            { text: "Because the sensor can't measure while the pump is running", why: "It can. It just doesn't see the water yet." }
          ] },
          { ask: "The sensor has fallen out of the pot. How can the program notice that?", options: [
            { text: "It can't. Only a person can", why: "The value alone doesn't tell you. But its reaction does." },
            { text: "The sensor shows 100 %", why: "In the air it's dry, so it shows 0 %." },
            { text: "After several portions, the value still hasn't changed", right: true, why: "Checking whether your action had an effect is one of the most useful tricks in automation." }
          ] },
          { ask: "The program crashes at the worst moment: the pump is on. Which protection still works?", options: [
            { text: "The container only holds as much water as the tray can take", right: true, why: "The best protection doesn't need a program, power or luck." },
            { text: "The limit of three portions", why: "It's part of the program that has just crashed." },
            { text: "The warning light", why: "Nobody switches it on anymore. And a light doesn't stop any water." }
          ] }
        ],
        project: {
          title: "Automatic plant care",
          brief: ["Program a device that takes care of a plant. It measures, waters, keeps a diary and calls for help. Water and electricity don't meet here: the pot, the pump and the plant are in the file `world.py`."],
          kind: "python",
          files: {
            "main.py": code`
              # Automatic plant care. Start with your program from the exercise.
              from machine import ADC, Pin
              import time

              sensor = ADC(26)
              pump = Pin(16, Pin.OUT)
              warning = Pin(15, Pin.OUT)

              # Your own two values: in dry air, in a glass of water
              DRY, WET = 2.6, 1.1

              # 1. Measure the moisture (the median of several values)
              # 2. Water in portions, with a limit
              # 3. Recognize faults
              # 4. Keep a diary: time, moisture, portions

              print("Ready to start")
            `,
            "world.py": code`
              # A pretend flower pot. One second stands for about a minute.
              soil = lambda t: max(0, min(1, 0.45 - 0.004 * t + 0.07 * world.on_time(16)))
              world.volts(26, lambda t: 2.6 - 1.5 * soil(t))
              world.name(26, "Sensor")
              world.name(16, "Pump")
              world.name(15, "Warning")
              world.seconds(150)

              # Try other situations: the sensor in the air, a broken cable, an empty container
              # world.volts(26, 2.6)
            `
          },
          steps: [
            "Write the requirements: how wet should the soil be, how much water per portion, how many portions at most per hour?",
            "Run the program with a sensor in dry air and in water: change `world.py` and note both values. That's your calibration.",
            "Program it block by block: first only measuring, then the pump with a limit, then the faults.",
            "Let it write a diary: time, moisture, portions. What do you learn from the curve?",
            "Test the faults: a sensor in the air, a broken cable, an empty container. Each one needs a warning, and the pump has to stop.",
            "What happens if the program starts again in the middle of a portion? Make sure that it can't water twice.",
            "Write the manual for somebody who knows nothing about it. One page, no technical words."
          ]
        }
      },
      // ------------------------------------------------------------ LESSON 6.6
      {
        id: "integrate-robot",
        title: "Your first robot",
        goal: "Bring mechanics, electronics and software together, one block at a time.",
        minutes: 75,
        words: ["robot", "integration", "power budget", "pin plan", "brownout", "chassis", "obstacle", "self-test", "bring-up", "wiring"],
        explain: [
          "Every part works on its own. You put them all together, and nothing works anymore. That's normal, and it has a name: **integration**. Companies plan weeks for it. With the right order, a small robot takes you an afternoon.",
          circuit`
            title The robot as blocks. Draw this before you pick up the first wire.
            box 0,0 4.4,2 "Battery|switch and fuse"
            arrow 4.4,1 7,1 "6 V"
            box 7,0 4.4,2 "Motor driver|TB6612FNG"
            arrow 11.4,1 14,1
            box 14,0 4.4,2 "Two motors|with wheels"
            arrow 2.2,2 2.2,5
            box 0,5 4.4,2 "Regulator|makes 5 V"
            arrow 4.4,6 7,6 "5 V"
            box 7,5 4.4,2 "Arduino|the brain"
            arrow 9.2,5 9.2,2 "signals"
            box 14,5 4.4,2 "Sensors|distance, bumper"
            arrow 14,6 11.4,6
          `,
          "**1. The power budget.** List each part with its normal and its highest current. The battery and the wires have to survive the highest sum.",
          "| Part | Normal | Highest |\n|---|---|---|\n| Two motors | 320 mA | 2000 mA, both blocked |\n| Arduino Uno | 50 mA | 50 mA |\n| Distance sensor | 15 mA | 15 mA |\n| Servo | 100 mA | 650 mA |\n| **Sum** | **485 mA** | **2715 mA** |",
          "**2. The pin plan.** Write down which pin does what, before the first wire. Look for pins with special talents, such as PWM or I2C. In the program, use the same names as in your plan.",
          "**3. One block at a time.** First only the power. Then the board with a blinking LED. Then one motor, then both, then the sensor. After every step, test again what worked before. If something breaks, it was the last step.",
          "**4. Keep the motors quiet.** They make the voltage jump. Three things help: 100 nF directly at each motor, 100 to 470 µF at the driver, and short, thick wires from the battery. If the board restarts whenever the motors start, the voltage has collapsed for a moment. That's called a **brownout**.",
          "**5. Mechanics count too.** The heavy battery goes low and between the wheels. Two driven wheels and a ball as the third foot are the simplest robot that can turn on the spot: one wheel forward, the other one backward."
        ],
        why: "Making parts work together that somebody else has built is what engineers do all day. Whoever can do that calmly is worth more than somebody who knows every part by heart.",
        safety: ["Real robots bump into things. A damaged lithium battery in them can catch fire, and a wheel can catch a finger or a tail.", "That's why every real robot has a main switch on top and is never left alone. Yours drives through a room on the screen, where the only thing that can get hurt is a wall made of numbers."],
        demo: {
          text: "A self-test. Before the robot drives, it checks every block and tells you what's wrong. Here, one wire is loose.",
          kind: "arduino",
          files: {
            "sketch.ino": code`
              const int BUMPER = 2;
              const int TRIG = 3;
              const int ECHO = 4;
              const int LEFT_F = 5;
              const int RIGHT_F = 9;

              void report(String what, bool ok) {
                Serial.print(ok ? "ok      " : "FAULT   ");
                Serial.println(what);
              }

              float distance() {
                digitalWrite(TRIG, HIGH);
                delayMicroseconds(10);
                digitalWrite(TRIG, LOW);
                return pulseIn(ECHO, HIGH, 30000) / 58.0;       // 0 means: no echo
              }

              void setup() {
                Serial.begin(9600);
                pinMode(BUMPER, INPUT_PULLUP);
                pinMode(TRIG, OUTPUT);
                pinMode(ECHO, INPUT);
                pinMode(LEFT_F, OUTPUT);
                pinMode(RIGHT_F, OUTPUT);

                float volts = analogRead(A0) * 5.0 / 1023 * 2;  // two equal resistors halve the battery voltage
                report("battery, " + String(volts, 1) + " V", volts > 4.6);
                report("bumper isn't pressed", digitalRead(BUMPER) == HIGH);
                report("distance sensor answers", distance() > 0);

                Serial.println("Now watch the wheels: left, then right.");
                digitalWrite(LEFT_F, HIGH);
                delay(500);
                digitalWrite(LEFT_F, LOW);
                delay(300);
                digitalWrite(RIGHT_F, HIGH);
                delay(500);
                digitalWrite(RIGHT_F, LOW);
              }

              void loop() {
              }
            `
          },
          world: "world.name(\"A0\", \"Battery / 2\"); world.volts(\"A0\", 2.95); world.name(2, \"Bumper\"); world.press(2); world.name(3, \"Trigger\"); world.name(4, \"Echo\"); world.distance(3, 4, 0); world.name(5, \"Left forward\"); world.name(9, \"Right forward\"); world.seconds(2);",
          notes: [
            "One line says FAULT. Without this test, you'd have looked for the mistake in the driving program, maybe for an hour.",
            "Each test is tiny and checks exactly one block. That's the same idea as cutting a problem in half.",
            "Professionals do that too. Your car checks its lamps and brakes each time you start it."
          ]
        },
        practice: {
          text: "Go through the plan for your robot. The numbers are in the table of the first step.",
          steps: [
            { task: "How long do four NiMH cells with 2000 mAh last?", answer: "`2000 mAh / 485 mA = 4.1 hours` on paper. The cells are never quite full, and the motors work harder on a carpet. Count on 3 hours." },
            { task: "Which fuse do you take?", answer: "Normal is about 0.5 A, so 1.5 to 2 times that: **1 A**. The 2.7 A only flow for a moment. A slow fuse or a polyfuse survives that, and still blows if a wire has a short circuit." },
            { task: "Four NiMH cells give 4.8 V. You connect them to the VIN pin of the Uno. Why does it act strangely?", answer: "Behind VIN, there's a linear regulator that needs at least 7 V to make 5 V. With 4.8 V, the board only gets about 4 V. Use six cells (7.2 V) and drive the motors a bit slower with PWM. Or put a small step-up module in between and use the 5V pin." },
            { task: "The Uno restarts whenever both motors start. What do you try, and in which order?", answer: "First measure: does the 5 V drop at that moment? Then the cheap things: a bigger capacitor at the driver, short wires, fresh batteries. Then in software: let the motors start one after the other, or slowly. If that isn't enough, give the board its own battery." },
            { task: "Everything works on the table. On the floor, the robot turns left instead of going straight. How do you find the reason?", answer: "Cut the problem in half. Swap the two motors at the driver. Does it turn right now? Then it's the motor or its wheel. Does it still turn left? Then it's the driver or the program." }
          ]
        },
        exercise: {
          kind: "arduino",
          task: [
            "Bring it to life. The robot drives through a pretend room of 2 × 1.4 meters, and the room reacts to its wheels. The functions for the wheels and the distance are finished.",
            "- The way is free: both wheels forward.\n- Something is closer than **25 cm**, or the bumper is pressed: drive **backward for 0.4 seconds**, then **turn right for 0.5 seconds** (left wheel forward, right wheel backward), then go on.\n- `distance()` gives **0 when there's no echo**. In a big room, that's normal. So 0 counts as free, and the bumper is there as a second protection."
          ],
          files: {
            "sketch.ino": code`
              const int BUMPER = 2;        // LOW when it's pressed
              const int TRIG = 3;
              const int ECHO = 4;
              const int LEFT_F = 5;
              const int LEFT_B = 6;
              const int RIGHT_F = 9;
              const int RIGHT_B = 10;

              void setup() {
                pinMode(BUMPER, INPUT_PULLUP);
                pinMode(TRIG, OUTPUT);
                pinMode(ECHO, INPUT);
                pinMode(LEFT_F, OUTPUT);
                pinMode(LEFT_B, OUTPUT);
                pinMode(RIGHT_F, OUTPUT);
                pinMode(RIGHT_B, OUTPUT);
              }

              // 1 = forward, -1 = backward, 0 = off
              void wheels(int left, int right) {
                digitalWrite(LEFT_F, left > 0);
                digitalWrite(LEFT_B, left < 0);
                digitalWrite(RIGHT_F, right > 0);
                digitalWrite(RIGHT_B, right < 0);
              }

              // In cm. 0 means: no echo.
              float distance() {
                digitalWrite(TRIG, HIGH);
                delayMicroseconds(10);
                digitalWrite(TRIG, LOW);
                return pulseIn(ECHO, HIGH, 30000) / 58.0;
              }

              void loop() {
                wheels(1, 1);              // straight into the wall
              }
            `
          },
          world: ROOM,
          tests: code`
            // The same room as in the lesson. It remembers how far the robot drove and how close it came to a wall.
            const room = (seconds) => {
              const robot = { x: 40, y: 70, angle: 0, way: 0, closest: 999, seen: [0, 0, 0, 0] };
              board.run((world) => {
                const ahead = () => {
                  const now = [5, 6, 9, 10].map((pin) => world.onTime(pin));
                  const [leftF, leftB, rightF, rightB] = now.map((time, i) => time - robot.seen[i]);
                  robot.seen = now;
                  robot.angle += (leftF - leftB - rightF + rightB) * 1.6;
                  const way = (leftF - leftB + rightF - rightB) / 2 * 30;
                  const [dx, dy] = [Math.cos(robot.angle), Math.sin(robot.angle)];
                  const [x, y] = [Math.min(199, Math.max(1, robot.x + dx * way)), Math.min(139, Math.max(1, robot.y + dy * way))];
                  robot.way += Math.hypot(x - robot.x, y - robot.y);
                  [robot.x, robot.y] = [x, y];
                  robot.closest = Math.min(robot.closest, x, 200 - x, y, 140 - y);
                  return Math.min(dx > 0 ? (200 - x) / dx : dx < 0 ? -x / dx : 999, dy > 0 ? (140 - y) / dy : dy < 0 ? -y / dy : 999);
                };
                world.distance(3, 4, ahead);
                world.signal(2, () => ahead() > 4);
                world.seconds(seconds);
              });
              return robot;
            };
            const drive = (cm, bumper, seconds = 3) => board.run((world) => { world.distance(3, 4, cm); world.signal(2, (t) => !bumper || t < bumper[0] || t >= bumper[1]); world.seconds(seconds); });
            const doing = (run, t) => { const [a, b, c, d] = [5, 6, 9, 10].map((pin) => run.value(pin, t)); return (a && !b ? "forward" : b && !a ? "backward" : a ? "both" : "off") + "/" + (c && !d ? "forward" : d && !c ? "backward" : c ? "both" : "off"); };

            test("The way is free: both wheels forward", () => equal(doing(drive(150), 2), "forward/forward"));
            test("No echo counts as free", () => equal(doing(drive(0), 2), "forward/forward"));
            test("Something at 20 cm: back, turn right, go on", () => {
              const run = drive((t) => (t >= 1 && t < 1.3 ? 20 : 120));
              equal(doing(run, 1.25), "backward/backward");
              equal(doing(run, 1.7), "forward/backward");
              equal(doing(run, 2.3), "forward/forward");
            });
            test("At 30 cm, it simply drives on", () => equal(doing(drive(30), 2), "forward/forward"));
            test("The bumper does the same, even if the sensor sees nothing", () => {
              const run = drive(0, [1, 1.2]);
              equal(doing(run, 1.25), "backward/backward");
              equal(doing(run, 1.7), "forward/backward");
              equal(doing(run, 2.3), "forward/forward");
            });
            test("20 seconds in the room: it keeps driving and never touches a wall", () => {
              const robot = room(20);
              check(robot.closest > 5, "It came as close as " + robot.closest.toFixed(0) + " cm to a wall.");
              check(robot.way > 250, "It only drove " + robot.way.toFixed(0) + " cm. Did it get stuck?");
            });
          `,
          hints: [
            "You've already seen this robot in [the lesson about state machines](#/lesson/electronics/embedded-programming): DRIVE, BACK and TURN. Take that structure.",
            "Work out one value at the beginning of `loop()`: `bool blocked = digitalRead(BUMPER) == LOW || (cm > 0 && cm < 25);`",
            "It only matters in DRIVE whether the way is blocked. BACK ends after 400 ms, TURN after 500 ms."
          ],
          solution: {
            "sketch.ino": code`
              const int BUMPER = 2;        // LOW when it's pressed
              const int TRIG = 3;
              const int ECHO = 4;
              const int LEFT_F = 5;
              const int LEFT_B = 6;
              const int RIGHT_F = 9;
              const int RIGHT_B = 10;

              enum State { DRIVE, BACK, TURN };
              State state = DRIVE;
              unsigned long since = 0;

              void go(State next) {
                state = next;
                since = millis();
              }

              void setup() {
                pinMode(BUMPER, INPUT_PULLUP);
                pinMode(TRIG, OUTPUT);
                pinMode(ECHO, INPUT);
                pinMode(LEFT_F, OUTPUT);
                pinMode(LEFT_B, OUTPUT);
                pinMode(RIGHT_F, OUTPUT);
                pinMode(RIGHT_B, OUTPUT);
              }

              // 1 = forward, -1 = backward, 0 = off
              void wheels(int left, int right) {
                digitalWrite(LEFT_F, left > 0);
                digitalWrite(LEFT_B, left < 0);
                digitalWrite(RIGHT_F, right > 0);
                digitalWrite(RIGHT_B, right < 0);
              }

              // In cm. 0 means: no echo.
              float distance() {
                digitalWrite(TRIG, HIGH);
                delayMicroseconds(10);
                digitalWrite(TRIG, LOW);
                return pulseIn(ECHO, HIGH, 30000) / 58.0;
              }

              void loop() {
                float cm = distance();
                bool blocked = digitalRead(BUMPER) == LOW || (cm > 0 && cm < 25);
                unsigned long time = millis() - since;

                switch (state) {
                  case DRIVE:
                    wheels(1, 1);
                    if (blocked) go(BACK);
                    break;
                  case BACK:
                    wheels(-1, -1);
                    if (time > 400) go(TURN);
                    break;
                  case TURN:
                    wheels(1, -1);
                    if (time > 500) go(DRIVE);
                    break;
                }
              }
            `
          }
        },
        quiz: [
          { ask: "You've built everything at once, and nothing works. What now?", options: [
            { text: "Separate the blocks and test one after the other, starting with the power", right: true, why: "That's the way you should have built it. It still works afterward." },
            { text: "Buy a new Arduino", why: "It's rarely the board. And without a test, you won't even know." },
            { text: "Rewrite the program from the beginning", why: "You don't know yet whether the program is the problem at all." }
          ] },
          { ask: "The Arduino restarts every time the motors start. What's the most likely reason?", options: [
            { text: "There's a mistake in `setup()`", why: "Then it'd happen without the motors too." },
            { text: "The Arduino is too slow for two motors", why: "Being too slow doesn't cause a restart." },
            { text: "The motors pull so much current that the voltage collapses for a moment", right: true, why: "That's a brownout. Capacitors, short wires or a separate battery for the board help." }
          ] },
          { ask: "The left wheel turns forward, the right one backward. What does the robot do?", options: [
            { text: "It drives a wide curve to the left", why: "For a curve, both wheels turn forward at different speeds." },
            { text: "It turns right on the spot", right: true, why: "The left side pushes forward, the right side pulls back. So the front swings to the right." },
            { text: "It stands still, because they cancel each other out", why: "It doesn't move forward, but it does turn." }
          ] }
        ],
        project: {
          title: "Your own small robot",
          brief: [
            "Program a robot that finds its way through a room by itself. It avoids obstacles, frees itself from corners and stops when you want it to.",
            "It drives through the pretend room in the file `world.js`, and the recording shows you every wheel. This is a complete engineering project: plan, blocks, tests, faults and a report."
          ],
          kind: "arduino",
          files: {
            "sketch.ino": code`
              // My robot. Start with the pin plan, and keep it up to date.
              const int BUMPER = 2;        // LOW when it's pressed
              const int TRIG = 3;
              const int ECHO = 4;
              const int LEFT_F = 5;
              const int LEFT_B = 6;
              const int RIGHT_F = 9;
              const int RIGHT_B = 10;

              // 1. Self-test: battery, bumper, distance, both wheels
              // 2. Wait for a start button
              // 3. Drive, with states: DRIVE, BACK, TURN, STOPPED
              // 4. Get out of corners: what if it turns five times in a row?

              void setup() {
                Serial.begin(9600);
                Serial.println("Robot, version 1");
              }

              void loop() {
              }
            `,
            "world.js": `// The pretend room, 200 x 140 cm. Change the start, the speed or the room.\n${ROOM}`
          },
          steps: [
            "Write the requirements: how close may it come to a wall, how long may it be stuck? What must it never do?",
            "Make the power budget for two motors with 200 mA each, a board with 50 mA and a sensor with 15 mA. How long would batteries with 2000 mAh last?",
            "Bring it up block by block: left motor, right motor, sensor, bumper. Test each one alone, and note what you saw.",
            "Write a self-test, and let it run at every start.",
            "Write the driving program with states: DRIVE, BACK, TURN, STOPPED. Print every change.",
            "Test drive: how often does it touch a wall in 60 seconds? Improve one thing, then repeat the test.",
            "Change the room and the starting place. Does it still work, or did it only learn one room by heart?",
            "Fill in the report: requirements, tests, faults, and what version 2 will do better."
          ]
        }
      }
    ]
  });
})();
