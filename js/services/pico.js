// pico.js = a pretend Raspberry Pi Pico. It is a piece of Python that js/services/code-runner.js adds to its helper.
// As soon as a program says "import machine" or "from machine import Pin", it runs on this board:
//   time is pretend too, so time.sleep(1) lets a second pass on the board without making anybody wait
//   what the pins did is recorded, and drawn below the program (MB.pinTimeline in js/components/charts.js)
//   the lesson says what is connected to the pins:  world.press(14, (1, 1.5))   world.volts(26, 1.2)
window.MB = window.MB || {};

// String.raw keeps every \n exactly as written, so Python receives it unchanged
MB.pico = String.raw`
import inspect, math, types


class EndOfTime(BaseException):
    """The pretend time is over. This ends programs with an endless loop, which is what boards usually have."""


def span_time(changes, start, end):
    """Adds up how many seconds a pin was on between two moments."""
    total = 0
    for i, (when, value) in enumerate(changes):
        until = changes[i + 1][0] if i + 1 < len(changes) else end
        total += value * max(0, min(end, until) - max(start, when))
    return total


class World:
    """What is connected to the board. Lessons and tests describe it with these functions."""

    def __init__(self):
        self.time, self.pins, self.names, self.devices = 5, {}, {}, {}
        self.incoming, self.echoes, self.climate, self.board = [], [], {}, None

    def seconds(self, amount):
        self.time = amount

    def name(self, pin, words):
        self.names[pin] = words

    def press(self, pin, *times, to="GND", bounce=False):
        """A push button, pressed from second 1 to 1.5: press(14, (1, 1.5))"""
        spans = []
        for start, end in times:
            spans += [(start, start + 0.0012), (start + 0.0021, start + 0.0027), (start + 0.0041, end), (end + 0.0009, end + 0.0016)] if bounce else [(start, end)]
        pressed = 0 if to == "GND" else 1
        self.pins[pin] = {"level": lambda t: pressed if any(a <= t < b for a, b in spans) else None, "edges": sorted(x for span in spans for x in span)}

    def signal(self, pin, work):
        self.pins[pin] = {"level": lambda t: 1 if work(t) else 0}

    def volts(self, pin, value):
        self.pins[pin] = {"volts": value if callable(value) else lambda t: value}

    def distance(self, trigger, echo, cm):
        self.echoes.append((trigger, echo, cm if callable(cm) else lambda t: cm))

    def i2c(self, address, read, write=None):
        self.devices[address] = (read, write)

    def serial(self, words, at=0):
        self.incoming.append((at, words))

    def dht(self, pin, temperature, humidity):
        self.climate[pin] = (temperature if callable(temperature) else lambda t: temperature, humidity if callable(humidity) else lambda t: humidity)

    # The world may react to the board, for example a plant pot that gets wet while the pump runs
    def output(self, pin):
        self.board.asked = True
        return self.board.changes(pin)[-1][1]

    def on_time(self, pin):
        self.board.asked = True
        return span_time(self.board.changes(pin), 0, self.board.now)


class Board:
    """One run of the pretend Pico: its clock, its pins and a recording of what happened."""

    def __init__(self, world):
        self.world, self.now, self.end = world, 0.0, world.time
        world.board = self
        self.modes, self.pulls, self.history, self.used = {}, {}, {}, set()
        self.handlers, self.timers, self.echo, self.raised = {}, [], {}, {}
        self.watchdog, self.busy, self.sent, self.output = None, False, "", ""
        self.live, self.asked, self.next_look = {}, False, math.inf
        self.serial = [(at + i * 0.001, letter) for at, words in world.incoming for i, letter in enumerate(words)]

    # ---------- time ----------
    def wait(self, seconds):
        until = self.now + seconds
        while not self.busy and (self.timers or self.handlers):
            going_off = [(timer.due, 0, timer) for timer in self.timers]
            for pin, handler in self.handlers.items():
                edge = next((x for x in self.world.pins.get(pin, {}).get("edges", ()) if x > handler["seen"]), None)
                if edge is not None:
                    going_off.append((edge, 1, (pin, handler)))
            due = min(going_off, key=lambda one: one[0], default=None)
            if due is None or due[0] > min(until, self.end):
                break
            self.now = max(self.now, due[0])
            self.busy = True
            try:
                if due[1] == 0:
                    due[2].go_off()
                else:
                    self.edge(*due[2], due[0])
            finally:
                self.busy = False
        while self.next_look <= until and self.next_look < self.end:
            self.now = max(self.now, self.next_look)
            self.next_look += self.end / 400
            for pin in self.live:
                self.ask(pin, self.now)
        self.now = max(self.now, until)
        if self.watchdog and self.now - self.watchdog[1] > self.watchdog[0]:
            print(f"[The watchdog restarted the board at {self.watchdog[1] + self.watchdog[0]:.1f} s, because nobody fed it]")
            self.end = self.now
        if self.now >= self.end:
            self.now = min(self.now, self.end)
            raise EndOfTime()

    def edge(self, pin, handler, when):
        handler["seen"] = when
        level = self.level(pin, when + 1e-9)
        if (level and not handler["level"] and handler["trigger"] & 8) or (not level and handler["level"] and handler["trigger"] & 4):
            handler["work"](handler["pin"])
        handler["level"] = level

    # ---------- pins ----------
    def ask(self, pin, t):
        """Asks the outside world about an input. Some worlds react to the board: soil gets wet while the pump runs.
        Nobody can work out such a value later, so these inputs are recorded while the program is running."""
        outside = self.world.pins[pin]
        self.asked = False
        value = float(outside["volts"](t)) if "volts" in outside else outside["level"](t)
        if self.asked and pin not in self.live:
            self.live[pin] = [(0, value)]
            self.next_look = min(self.next_look, self.now + self.end / 400)
        if pin in self.live:
            last = self.live[pin][-1]
            if last[1] != value and ("volts" not in outside or t - last[0] >= self.end / 800):
                self.live[pin].append((t, value))
        return value

    def record(self, pin, kind, value, **more):
        mine = self.history.setdefault(pin, {"kind": kind, "changes": [(0, 0)]})
        if kind != "digital":
            mine["kind"] = kind
        mine.update(more)
        if mine["changes"][-1][1] != value and len(mine["changes"]) < 6000:
            mine["changes"].append((self.now, value))

    def level(self, pin, t=None):
        t = self.now if t is None else t
        if self.modes.get(pin) == 1:
            return 1 if self.changes(pin)[-1][1] else 0
        if any(echo == pin for _, echo, _ in self.world.echoes):
            start, end = self.echo.get(pin, (0, 0))
            return 1 if start <= self.now < end else 0
        outside = self.world.pins.get(pin)
        if outside and "volts" in outside:
            return 1 if self.ask(pin, t) > 1.65 else 0
        level = self.ask(pin, t) if outside else None
        if level is not None:
            return level
        pull = self.pulls.get(pin)
        if pull in (1, 2):
            return 1 if pull == 1 else 0
        return 1 if abs(math.sin(math.floor(t * 700) * 12.9898) * 43758.5453) % 1 > 0.5 else 0  # connected to nothing: noise

    def changes(self, pin):
        return self.history.get(number_of(pin), {"changes": [(0, 0)]})["changes"]

    # ---------- what tests can ask ----------
    def value(self, pin, at):
        """What a pin was at one moment. PWM is a number from 0 to 1."""
        return [value for when, value in self.changes(pin) if when <= at][-1]

    def rises(self, pin):
        """The seconds at which a pin went on."""
        changes = self.changes(pin)
        return [when for i, (when, value) in enumerate(changes) if i and value > 0 and not changes[i - 1][1]]

    def falls(self, pin):
        changes = self.changes(pin)
        return [when for i, (when, value) in enumerate(changes) if i and not value and changes[i - 1][1] > 0]

    def on_time(self, pin, start=0, end=None):
        return span_time(self.changes(pin), start, self.now if end is None else end)

    @property
    def lines(self):
        return [line.strip() for line in self.output.splitlines() if line.strip()]

    def run(self, change=None):
        """Runs the program again in another world: board.run(lambda world: world.volts(26, 3))"""
        return pico_again(change)

    def picture(self):
        """The recording for the page."""
        pins = []
        thin = lambda changes: changes if len(changes) < 1500 else changes[::len(changes) // 750 + 1] + changes[-1:]  # a drawing doesn't need more
        for pin in sorted(set(self.history) | self.used):
            name = "LED" if pin == 25 else f"GP{pin}"
            about = self.world.names.get(pin) or self.world.names.get("LED" if pin == 25 else pin)
            if self.modes.get(pin) == 1:
                one = self.history.get(pin, {"kind": "digital", "changes": [(0, 0)]})
                pins.append({"name": name, "about": about, "kind": one["kind"], "unit": one.get("unit"), "max": one.get("max"), "changes": thin(one["changes"])})
            elif pin in self.world.pins:
                outside, volts = self.world.pins[pin], "volts" in self.world.pins[pin]
                times = sorted([i / 400 * self.now for i in range(401)] + [x + d for x in outside.get("edges", ()) if 0 < x < self.now for d in (-1e-6, 1e-6)])
                changes = self.live.get(pin, [])
                for t in [] if pin in self.live else times:
                    value = float(outside["volts"](t)) if volts else self.level(pin, t)
                    if not changes or changes[-1][1] != value:
                        changes.append((t, value))
                pins.append({"name": name, "about": about, "kind": "analog" if volts else "digital", "unit": "V" if volts else "", "max": 3.3, "input": True, "changes": changes})
        return {"seconds": self.now, "pins": pins}


BOARD = None      # the board that is running now
PICO_AGAIN = None  # set by the runner, so tests can run the program again
pico_again = lambda change: PICO_AGAIN(change)


def number_of(pin):
    if isinstance(pin, Pin):
        return pin.id
    return 25 if pin == "LED" else pin


# ---------- THE MODULE "machine" ----------
class Pin:
    IN, OUT, OPEN_DRAIN, PULL_UP, PULL_DOWN, IRQ_FALLING, IRQ_RISING = 0, 1, 2, 1, 2, 4, 8

    def __init__(self, id, mode=-1, pull=-1, value=None):
        self.id = number_of(id)
        if not isinstance(self.id, int) or not 0 <= self.id <= 28:
            raise ValueError(f"invalid pin: the Pico has no pin {id!r}. Use GP numbers from 0 to 28, or 'LED'")
        if mode != -1:
            BOARD.modes[self.id] = mode
        if pull != -1:
            BOARD.pulls[self.id] = pull
        if BOARD.modes.get(self.id) == 1:
            BOARD.record(self.id, "digital", 0)
        if value is not None:
            self.value(value)

    def init(self, mode=-1, pull=-1, value=None):
        self.__init__(self.id, mode, pull, value)

    def value(self, new=None):
        waiting = any(self.id in one[:2] for one in BOARD.world.echoes)
        BOARD.wait(5e-6 if waiting else 1e-4 if new is None else 2e-5)
        if new is None:
            BOARD.used.add(self.id)
            return BOARD.level(self.id)
        if BOARD.modes.get(self.id) != 1:
            print(f"[GP{self.id} is not an output, so this has no effect. Write Pin({self.id}, Pin.OUT)]")
            return None
        level = 1 if new else 0
        for trigger, echo, cm in BOARD.world.echoes:
            if trigger == self.id:
                if level:
                    BOARD.raised[self.id] = BOARD.now
                elif BOARD.changes(self.id)[-1][1] and BOARD.now - BOARD.raised[self.id] >= 9e-6:
                    far = cm(BOARD.now)
                    BOARD.echo[echo] = (BOARD.now + 450e-6, BOARD.now + 450e-6 + (far * 58.3e-6 if 0 < far <= 400 else 38e-3))
        BOARD.record(self.id, "digital", level)

    __call__ = value

    def on(self):
        self.value(1)

    def off(self):
        self.value(0)

    high, low = on, off

    def toggle(self):
        self.value(not BOARD.changes(self.id)[-1][1])

    def irq(self, handler=None, trigger=12):
        BOARD.used.add(self.id)
        if handler is None:
            BOARD.handlers.pop(self.id, None)
        else:
            BOARD.handlers[self.id] = {"work": handler, "trigger": trigger, "pin": self, "seen": BOARD.now, "level": BOARD.level(self.id)}


class ADC:
    CORE_TEMP = 4

    def __init__(self, pin):
        pin = number_of(pin)
        self.id = pin + 26 if pin in (0, 1, 2) else pin
        if self.id not in (4, 26, 27, 28):
            raise ValueError(f"Pin(GP{pin}) doesn't have ADC capabilities. Analog values can be read on GP26, GP27 and GP28")

    def read_u16(self):
        BOARD.wait(1e-4)
        BOARD.used.add(self.id)
        outside = BOARD.world.pins.get(self.id)
        if outside and "volts" in outside:
            volts = BOARD.ask(self.id, BOARD.now)
        else:
            volts = 0.7095 if self.id == 4 else 1.1 + 0.4 * math.sin(BOARD.now * 300)  # nothing connected: it drifts
        steps = min(4095, max(0, int(volts / 3.3 * 4095 + 0.5)))
        return steps << 4 | steps >> 8


class PWM:
    def __init__(self, pin, freq=None, duty_u16=None, duty_ns=None):
        self.id = number_of(pin)
        self._freq, self._duty = 0, 0
        BOARD.modes[self.id] = 1
        BOARD.record(self.id, "level", 0)
        if freq is not None:
            self.freq(freq)
        if duty_u16 is not None:
            self.duty_u16(duty_u16)
        if duty_ns is not None:
            self.duty_ns(duty_ns)

    def freq(self, value=None):
        if value is None:
            return self._freq
        if value < 8:
            raise ValueError("freq too small. The Pico starts at 8 Hz")
        self._freq = value

    def duty_u16(self, value=None):
        if value is None:
            return self._duty
        BOARD.wait(1e-5)
        self._duty = min(65535, max(0, int(value)))
        BOARD.record(self.id, "level", self._duty / 65535 if self._freq else 0)

    def duty_ns(self, value=None):
        if value is None:
            return int(self._duty / 65535 * 1e9 / (self._freq or 1))
        self.duty_u16(value * (self._freq or 0) / 1e9 * 65535)

    def deinit(self):
        BOARD.record(self.id, "level", 0)


class I2C:
    def __init__(self, id=0, *, scl=None, sda=None, freq=400000):
        self.freq, self.pointers = freq, {}

    def device(self, address, count):
        BOARD.wait((count + 2) * 9 / self.freq)
        if address not in BOARD.world.devices:
            raise OSError(5, "EIO")  # nobody answered at this address
        return BOARD.world.devices[address]

    def scan(self):
        BOARD.wait(112 * 9 / self.freq)
        return sorted(BOARD.world.devices)

    def readfrom_mem(self, address, register, count, addrsize=8):
        return bytes(self.device(address, count)[0](register, BOARD.now))[:count]

    def writeto_mem(self, address, register, data, addrsize=8):
        write = self.device(address, len(data))[1]
        if write:
            write(register, bytes(data), BOARD.now)

    def writeto(self, address, data, stop=True):
        write = self.device(address, len(data))[1]
        self.pointers[address] = data[0] if len(data) else 0
        if write and len(data) > 1:
            write(data[0], bytes(data[1:]), BOARD.now)
        return len(data)

    def readfrom(self, address, count, stop=True):
        return bytes(self.device(address, count)[0](self.pointers.get(address, 0), BOARD.now))[:count]


class UART:
    def __init__(self, id=0, baudrate=9600, **settings):
        self.baudrate = baudrate

    def init(self, baudrate=9600, **settings):
        self.baudrate = baudrate

    def write(self, data):
        words = data if isinstance(data, str) else bytes(data).decode("latin-1")
        BOARD.wait(len(words) * 10 / self.baudrate)
        BOARD.sent += words
        return len(words)

    def any(self):
        BOARD.wait(1e-4)
        return sum(1 for at, _ in BOARD.serial if at <= BOARD.now)

    def read(self, count=None):
        ready = self.any()
        count = ready if count is None else min(count, ready)
        words, BOARD.serial = "".join(letter for _, letter in BOARD.serial[:count]), BOARD.serial[count:]
        return words.encode("latin-1") or None

    def readline(self):
        words = b""
        while self.any() and not words.endswith(b"\n"):
            words += self.read(1)
        return words or None


class Timer:
    ONE_SHOT, PERIODIC = 0, 1

    def __init__(self, id=-1, **settings):
        self.due = None
        if settings:
            self.init(**settings)

    def init(self, *, mode=1, period=-1, freq=None, callback=None):
        self.every = 1 / freq if freq else period / 1000
        self.mode, self.callback, self.due = mode, callback, BOARD.now + self.every
        if self not in BOARD.timers:
            BOARD.timers.append(self)

    def go_off(self):
        if self.mode == 1:
            self.due += self.every
        else:
            self.deinit()
        self.callback(self)

    def deinit(self):
        if self in BOARD.timers:
            BOARD.timers.remove(self)


class WDT:
    def __init__(self, id=0, timeout=5000):
        BOARD.watchdog = [timeout / 1000, BOARD.now]

    def feed(self):
        BOARD.watchdog[1] = BOARD.now


def time_pulse_us(pin, level, timeout=1000000):
    start = BOARD.now
    BOARD.used.add(pin.id)
    while BOARD.level(pin.id) != level:
        BOARD.wait(5e-6)
        if BOARD.now - start > timeout / 1e6:
            return -2
    begin = BOARD.now
    while BOARD.level(pin.id) == level:
        BOARD.wait(5e-6)
        if BOARD.now - begin > timeout / 1e6:
            return -1
    return round((BOARD.now - begin) * 1e6)


def restart():
    print("[The program restarted the board]")
    raise EndOfTime()


pico_machine = types.ModuleType("machine")
for thing in (Pin, ADC, PWM, I2C, UART, Timer, WDT, time_pulse_us):
    setattr(pico_machine, thing.__name__, thing)
pico_machine.SoftI2C, pico_machine.reset, pico_machine.freq = I2C, restart, lambda speed=None: 125000000
pico_machine.lightsleep = pico_machine.deepsleep = lambda ms=0: BOARD.wait(ms / 1000)
sys.modules["machine"] = pico_machine


class DHT22:
    """The temperature and humidity sensor."""

    def __init__(self, pin):
        self.id, self.last = pin.id, -2
        self.values = (0, 0)

    def measure(self):
        if self.id not in BOARD.world.climate:
            raise OSError(110, "ETIMEDOUT")  # no sensor answered
        BOARD.wait(0.02)
        if BOARD.now - self.last >= 2:  # a real one gives a new value only every 2 seconds
            self.last, self.values = BOARD.now, tuple(round(work(BOARD.now), 1) for work in BOARD.world.climate[self.id])

    def temperature(self):
        return self.values[0]

    def humidity(self):
        return self.values[1]


sys.modules["dht"] = types.ModuleType("dht")
sys.modules["dht"].DHT22 = sys.modules["dht"].DHT11 = DHT22

# ---------- THE MODULE "time", as on a Pico ----------
real_time = sys.modules["time"]
pico_time = types.ModuleType("time")
pico_time.__dict__.update({name: getattr(real_time, name) for name in dir(real_time) if not name.startswith("__")})


def ticks(per_second):
    BOARD.wait(1e-5)
    return int(BOARD.now * per_second) % (1 << 30)


pico_time.sleep = lambda seconds: BOARD.wait(max(0, seconds))
pico_time.sleep_ms = lambda ms: BOARD.wait(max(0, ms) / 1000)
pico_time.sleep_us = lambda us: BOARD.wait(max(0, us) / 1e6)
pico_time.ticks_ms, pico_time.ticks_us = lambda: ticks(1000), lambda: ticks(1000000)
pico_time.ticks_diff = lambda new, old: ((new - old + (1 << 29)) % (1 << 30)) - (1 << 29)
pico_time.ticks_add = lambda ticks, more: (ticks + more) % (1 << 30)
pico_time.time = pico_time.monotonic = lambda: BOARD.now
sys.modules["utime"] = pico_time


class OnBoard:
    """While this is open, a program runs on the pretend Pico instead of the normal Python."""

    def __init__(self, describe, change=None):
        world = World()
        if describe:
            exec(describe, {"world": world, "math": math})
        if change:
            change(world)
        self.board = Board(world)

    def __enter__(self):
        global BOARD
        self.before, BOARD = BOARD, self.board
        sys.modules["time"] = pico_time
        return self.board

    def __exit__(self, *problem):
        global BOARD
        BOARD = self.before
        sys.modules["time"] = real_time
`;
