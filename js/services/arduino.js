// arduino.js = a pretend Arduino Uno. It runs real Arduino sketches (C++) in the browser.
//
// Part 1 reads the sketch and turns it into JavaScript, with the number rules of a real Uno:
// an int is only 16 bits, 7 / 2 is 3, and millis() starts again after about 50 days.
// Part 2 is the board itself: its pins, its clock and whatever is connected to it.
// Time is pretend too. delay(1000) lets a second pass on the board, but you don't have to wait for it.
//
// It knows the part of C++ that beginners and most small projects need. Pointers, templates and
// most libraries are missing. Then the message says so, instead of doing something wrong.
window.MB = window.MB || {};

(() => {
  // ==================== PART 1: FROM C++ TO JAVASCRIPT ====================
  class SketchError extends Error {
    constructor(message, line) { super(message); this.line = line; }
  }
  const fail = (message, line) => { throw new SketchError(message, line); };

  // ---------- CUTTING THE TEXT INTO WORDS AND SIGNS ----------
  const pattern = /(\s+)|(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(#[^\n]*)|("(?:[^"\\\n]|\\.)*")|('(?:[^'\\\n]|\\.)+')|(0[xX][\da-fA-F]+[uUlL]*|0[bB][01]+[uUlL]*|(?:\d+\.\d*|\.\d+|\d+)(?:[eE][+-]?\d+)?[uUlLfF]*)|([A-Za-z_]\w*)|(<<=|>>=|\+\+|--|->|::|&&|\|\||[-+*/%&|^=!<>]=|<<|>>|[-+*/%&|^~!<>=?:;,.(){}[\]])/y;
  const libraries = new Set(["Arduino.h", "Servo.h", "Wire.h", "math.h", "stdint.h", "string.h"]);

  const cut = (source) => {
    let line = 1;
    const tokens = [];
    const names = new Map(); // from #define
    const split = (text, list, lineOf) => {
      pattern.lastIndex = 0;
      while (pattern.lastIndex < text.length) {
        const from = pattern.lastIndex;
        const found = pattern.exec(text);
        if (!found) fail(text[from] === '"' ? "missing terminating \" character" : text[from] === "'" ? "missing terminating ' character" : `stray '${text[from]}' in program`, lineOf());
        const [all, , , hash, string, char, number, name] = found;
        const at = lineOf();
        if (hash) command(hash, at);
        else if (string) list.push({ type: "string", value: string, line: at });
        else if (char) list.push({ type: "char", value: char, line: at });
        else if (number || /^B[01]{1,8}$/.test(name)) list.push({ type: "number", value: number || `0b${name.slice(1)}`, line: at });
        else if (name) { if (names.has(name)) list.push(...names.get(name).map((token) => ({ ...token, line: at }))); else list.push({ type: "name", value: name, line: at }); }
        else if (found[8]) list.push({ type: "sign", value: found[8], line: at });
        if (list === tokens) line += all.split("\n").length - 1;
        if (hash) pattern.lastIndex = from + all.length; // reading the command moved it
      }
    };
    const command = (text, at) => {
      const [, define, brackets, value = ""] = text.match(/^#\s*define\s+(\w+)(\()?\s*(.*)$/) || [];
      const [, library] = text.match(/^#\s*include\s*[<"]([^>"]+)[>"]/) || [];
      if (brackets) fail("this pretend Uno doesn't know #define with brackets. Write a small function instead", at);
      if (define) {
        const list = [];
        split(value.replace(/\/\/.*$/, ""), list, () => at);
        names.set(define, list);
      } else if (library && !libraries.has(library)) fail(`${library}: No such file or directory`, at);
    };
    split(source, tokens, () => line);
    tokens.push({ type: "end", value: "", line });
    return tokens;
  };

  // ---------- TYPES ----------
  const simple = { void: "void", bool: "bool", boolean: "bool", byte: "byte", uint8_t: "byte", int8_t: "int8", int16_t: "int", word: "uint", uint16_t: "uint", size_t: "uint", int32_t: "long", uint32_t: "ulong", float: "float", double: "float", String: "String" };
  const parts = new Set(["unsigned", "signed", "long", "short", "int", "char"]); // these can be combined: unsigned long int
  const rank = { bool: 1, char: 1, int8: 1, byte: 1, int: 2, uint: 3, long: 4, ulong: 5, float: 6 };
  const sizeOf = { bool: 1, char: 1, int8: 1, byte: 1, int: 2, uint: 2, long: 4, ulong: 4, float: 4, String: 6, text: 2 };
  const limits = { int: [-32768, 32767], uint: [0, 65535], long: [-2147483648, 2147483647], ulong: [0, 4294967295] };
  const cName = (type) => (type?.array ? `${cName(type.array)}*` : type?.struct || { byte: "unsigned char", int8: "signed char", uint: "unsigned int", ulong: "long unsigned int", text: "const char*" }[type] || type);
  const isNumber = (type) => type in rank;
  const common = (a, b) => { const top = rank[a] >= rank[b] ? a : b; return rank[top] < 2 ? "int" : top; };
  // Cuts a number to the size its type has on an Uno. Bigger numbers wrap around, like the counter in a car.
  const wrap = (type, js) => ({ bool: `(${js} ? 1 : 0)`, char: `(${js} << 24 >> 24)`, int8: `(${js} << 24 >> 24)`, byte: `(${js} & 255)`, int: `(${js} << 16 >> 16)`, uint: `(${js} & 65535)`, long: `(${js} | 0)`, ulong: `(${js} >>> 0)`, float: `Math.fround(${js})` })[type];
  // Pairs where every value of the first type fits into the second, so nothing has to be cut
  const fits = new Set("bool>char bool>int8 bool>byte bool>int bool>uint bool>long bool>ulong bool>float char>int char>long char>float int8>int int8>long int8>float byte>int byte>uint byte>long byte>ulong byte>float int>long int>float uint>long uint>ulong uint>float char>int8 int8>char".split(" "));

  // Everything a sketch can use without writing it itself: what it gives back, then what it needs. ? = may be left out
  const tools = Object.fromEntries(Object.entries({
    pinMode: "void byte byte", digitalWrite: "void byte byte", digitalRead: "int byte", analogRead: "int byte", analogWrite: "void byte int", analogReference: "void int",
    millis: "ulong", micros: "ulong", delay: "void ulong", delayMicroseconds: "void uint", tone: "void byte uint ulong?", noTone: "void byte", pulseIn: "ulong byte byte ulong?",
    map: "long long long long long long", random: "long long long?", randomSeed: "void ulong", attachInterrupt: "void int function int", detachInterrupt: "void int", digitalPinToInterrupt: "int int",
    noInterrupts: "void", interrupts: "void", sin: "float float", cos: "float float", tan: "float float", atan2: "float float float", sqrt: "float float", pow: "float float float", exp: "float float", log: "float float", floor: "float float", ceil: "float float", fabs: "float float",
    isnan: "bool float", bit: "ulong int", bitRead: "int ulong int", lowByte: "byte ulong", highByte: "byte ulong", shiftOut: "void byte byte byte byte", isDigit: "bool char", isAlpha: "bool char"
  }).map(([name, words]) => { const [type, ...needs] = words.split(" "); return [name, { type, needs }]; }));
  const signs = {
    HIGH: ["int", 1], LOW: ["int", 0], true: ["bool", 1], false: ["bool", 0], INPUT: ["int", 0], OUTPUT: ["int", 1], INPUT_PULLUP: ["int", 2], LED_BUILTIN: ["int", 13],
    A0: ["int", 14], A1: ["int", 15], A2: ["int", 16], A3: ["int", 17], A4: ["int", 18], A5: ["int", 19], CHANGE: ["int", 1], FALLING: ["int", 2], RISING: ["int", 3],
    DEC: ["int", 10], HEX: ["int", 16], OCT: ["int", 8], BIN: ["int", 2], MSBFIRST: ["int", 1], LSBFIRST: ["int", 0], PI: ["float", Math.PI], TWO_PI: ["float", 2 * Math.PI], HALF_PI: ["float", Math.PI / 2], DEFAULT: ["int", 1], INTERNAL: ["int", 3]
  };
  const stringTools = { length: "uint", toInt: "long", toFloat: "float", indexOf: "int", substring: "String", startsWith: "bool", endsWith: "bool", charAt: "char", equals: "bool", trim: "void", toUpperCase: "void", toLowerCase: "void" };
  const serialTools = { begin: "void", end: "void", available: "int", read: "int", peek: "int", parseInt: "long", parseFloat: "float", readString: "String", readStringUntil: "String", flush: "void", setTimeout: "void", print: "uint", println: "uint", write: "uint" };
  const wireTools = { begin: "void", setClock: "void", beginTransmission: "void", write: "uint", endTransmission: "byte", requestFrom: "byte", available: "int", read: "int" };
  const servoTools = { attach: "byte", detach: "void", write: "void", writeMicroseconds: "void", read: "int", attached: "bool" };

  // Finds the most similar name, for "did you mean ...?"
  const nearest = (word, names) => {
    const distance = (a, b) => {
      const row = Array.from({ length: b.length + 1 }, (_, i) => i);
      for (let i = 1; i <= a.length; i++) for (let j = 1, corner = row[0]++; j <= b.length; j++) { const old = row[j]; row[j] = Math.min(row[j] + 1, row[j - 1] + 1, corner + (a[i - 1] === b[j - 1] ? 0 : 1)); corner = old; }
      return row[b.length];
    };
    const same = names.find((name) => name.toLowerCase() === word.toLowerCase());
    return same || names.map((name) => [distance(word, name), name]).filter(([far]) => far <= Math.max(1, word.length / 4)).sort((a, b) => a[0] - b[0])[0]?.[1];
  };

  const translate = (source) => {
    const tokens = cut(source);
    const warnings = [];
    const scopes = [new Map()];
    const structs = new Map();     // name -> { fields: [{ name, type, start }], methods: Map }
    const choices = new Map();     // names of enums, which are really whole numbers
    const kept = [];               // "static" variables of functions live outside, so they keep their value
    let at = 0;
    let gives = null;              // what the function we are in gives back
    let number = 0;

    // ---------- looking at the words ----------
    const here = () => tokens[at];
    const isSign = (token, value) => token.type !== "string" && token.type !== "char" && token.value === value;
    const is = (value) => isSign(here(), value);
    const take = (value) => (is(value) ? tokens[at++] : null);
    const shown = (token) => (token.type === "end" ? "at end of input" : `before ${token.type === "string" ? "string constant" : `'${token.value}'`}`);
    const need = (value) => take(value) || fail(`expected '${value}' ${shown(here())}`, value === ";" || value === ")" ? tokens[Math.max(0, at - 1)].line : here().line);
    const needName = () => (here().type === "name" ? tokens[at++] : fail(`expected a name ${shown(here())}`, here().line));

    // ---------- names ----------
    const find = (name) => { for (let i = scopes.length - 1; i >= 0; i--) if (scopes[i].has(name)) return scopes[i].get(name); return null; };
    const declare = (token, info) => {
      const scope = scopes.at(-1);
      if (scope.has(token.value) && scope.get(token.value).kind !== "function") fail(`redeclaration of '${token.value}'. Two variables can't have the same name here`, token.line);
      scope.set(token.value, info);
      return info;
    };
    const unknown = (token) => {
      const guess = nearest(token.value, [...scopes.flatMap((scope) => [...scope.keys()]), ...Object.keys(tools), ...Object.keys(signs), "Serial", "Servo", "Wire", "String"]);
      fail(`'${token.value}' was not declared in this scope${guess ? `; did you mean '${guess}'?` : ""}`, token.line);
    };

    // ---------- types ----------
    // Reads something like "const unsigned long". Gives back null if there is no type here.
    const readType = () => {
      const start = at;
      const words = [];
      let [fixed, stays] = [false, false];
      for (;;) {
        const { type, value } = here();
        if (type !== "name") break;
        if (value === "const" || value === "constexpr") fixed = true;
        else if (value === "static") stays = true;
        else if (["volatile", "inline", "register", "struct"].includes(value) && !words.length) { /* no effect here */ }
        else if (parts.has(value)) words.push(value);
        else if (!words.length && (value in simple || structs.has(value) || choices.has(value) || value === "Servo" || value === "auto")) { words.push(value); at++; break; }
        else break;
        at++;
      }
      if (!words.length || (is("(") && words.length === 1)) { at = start; return null; } // int(5) is a value, not a type
      if (take("const")) fixed = true;
      const has = (word) => words.includes(word);
      const [first] = words;
      let type = simple[first] || (structs.has(first) ? { struct: first } : choices.has(first) ? "int" : first === "Servo" || first === "auto" ? first : null);
      if (!type) type = has("char") ? (has("unsigned") ? "byte" : "char") : has("long") ? (has("unsigned") ? "ulong" : "long") : has("unsigned") ? "uint" : "int";
      if (take("*")) type = type === "char" ? "text" : { array: type };
      const shared = Boolean(take("&"));
      return { type, fixed, stays, shared };
    };
    const zero = (type) => (type === "String" || type === "text" ? '""' : type === "Servo" ? "rt.servo()" : type.struct ? `new $${type.struct}()` : type.array ? "[]" : "0");

    // ---------- turning one type into another ----------
    const asText = ({ js, type }) => (type === "String" || type === "text" ? js : `rt.text(${js}, "${type}")`);
    const convert = (one, type, line) => {
      if (type === "auto" || type === one.type) return type.struct ? `rt.copy(${one.js})` : one.js;
      if (type === "String" && (isNumber(one.type) || one.type === "text")) return asText(one);
      if (type === "text" && one.type === "text") return one.js;
      if (isNumber(type) && isNumber(one.type)) {
        if (one.value !== undefined && limits[type] && Number.isInteger(one.value) && (one.value > limits[type][1] || (one.value < limits[type][0] && type !== "uint" && type !== "ulong"))) warn(`${one.value} doesn't fit into ${cName(type) === "int" ? "an" : "a"} ${cName(type)}. The biggest number is ${limits[type][1]}.`, line);
        return fits.has(`${one.type}>${type}`) ? one.js : wrap(type, one.js);
      }
      if (type?.array && one.type?.array) return one.js;
      if (type?.struct && one.type?.struct === type.struct) return `rt.copy(${one.js})`;
      return fail(`cannot convert '${cName(one.type)}' to '${cName(type)}'`, line);
    };
    const warn = (message, line) => { if (!warnings.some((one) => one.line === line && one.message === message)) warnings.push({ message, line }); };

    // ---------- calculating ----------
    const levels = [["||"], ["&&"], ["|"], ["^"], ["&"], ["==", "!="], ["<", ">", "<=", ">="], ["<<", ">>"], ["+", "-"], ["*", "/", "%"]];
    const calculate = (op, left, right, line) => {
      const yes = (js) => ({ type: "bool", js: `(${js} ? 1 : 0)` });
      const strict = { "==": "===", "!=": "!==" }[op] || op;
      const compares = ["==", "!=", "<", ">", "<=", ">="].includes(op);
      if (left.type === "String" || right.type === "String") {
        if (left.type?.struct || right.type?.struct || left.type?.array || right.type?.array) fail(`no match for 'operator${op}'`, line);
        if (op === "+") return { type: "String", js: `(${asText(left)} + ${asText(right)})` };
        if (compares) return yes(`${asText(left)} ${strict} ${asText(right)}`);
      }
      if (left.type === "text" || right.type === "text") fail(op === "+" ? "a text in quotes can't be joined with + like this. Write String(\"...\") + for the first part" : `texts in quotes can't be used with ${op}. Put them into a String variable first`, line);
      if (!isNumber(left.type) || !isNumber(right.type)) fail(`invalid operands of types '${cName(left.type)}' and '${cName(right.type)}' to binary 'operator${op}'`, line);
      if (op === "&&" || op === "||") return yes(`${left.js} ${op} ${right.js}`);
      const type = op === "<<" || op === ">>" ? common(left.type, "int") : common(left.type, right.type);
      const [a, b] = [convert({ ...left, value: undefined }, type, line), op === "<<" || op === ">>" ? right.js : convert({ ...right, value: undefined }, type, line)];
      if (compares) return yes(`${a} ${strict} ${b}`);
      let value;
      if (left.value !== undefined && right.value !== undefined && "+-*".includes(op)) {
        const exact = op === "+" ? left.value + right.value : op === "-" ? left.value - right.value : left.value * right.value;
        if (limits[type] && (exact > limits[type][1] || exact < limits[type][0])) {
          if (type !== "uint" && type !== "ulong") warn(`${left.value} ${op} ${right.value} is ${exact}, but this sum is made with ${cName(type)} numbers, which end at ${limits[type][1]}. Write ${left.value}UL to calculate with bigger numbers.`, line);
        } else value = exact;
      }
      if (type === "float") {
        if (!"+-*/".includes(op)) fail(`invalid operands of types '${cName(left.type)}' and '${cName(right.type)}' to binary 'operator${op}'`, line);
        return { type, js: `Math.fround(${a} ${op} ${b})` };
      }
      if (op === "/" || op === "%") return { type, js: wrap(type, `rt.${op === "/" ? "divide" : "rest"}(${a}, ${b}, ${line})`) };
      if (op === "*" && rank[type] > 3) return { type, js: wrap(type, `Math.imul(${a}, ${b})`), value };
      return { type, js: wrap(type, op === ">>" && type === "ulong" ? `(${a} >>> ${b})` : `(${a} ${op} ${b})`), value };
    };

    const binary = (level) => {
      if (level === levels.length) return unary();
      let left = binary(level + 1);
      while (here().type === "sign" && levels[level].includes(here().value)) {
        const op = tokens[at++];
        left = calculate(op.value, left, binary(level + 1), op.line);
      }
      return left;
    };
    const ternary = () => {
      const test = binary(0);
      if (!take("?")) return test;
      const yes = assignment();
      const { line } = need(":");
      const no = assignment();
      const type = isNumber(yes.type) && isNumber(no.type) ? (yes.type === no.type ? yes.type : common(yes.type, no.type)) : yes.type === "String" || no.type === "String" ? "String" : yes.type;
      return { type, js: `(${test.js} ? ${convert(yes, type, line)} : ${convert(no, type, line)})` };
    };
    const assignment = () => {
      const left = ternary();
      const op = here();
      if (op.type !== "sign" || !/^([-+*/%&|^]|<<|>>)?=$/.test(op.value)) return left;
      at++;
      const right = assignment();
      if (!left.place) fail("lvalue required as left operand of assignment. Only a variable can get a new value", op.line);
      if (left.fixed) fail(`assignment of read-only variable '${left.name}'`, op.line);
      const value = op.value === "=" ? right : calculate(op.value.slice(0, -1), { ...left, value: undefined }, right, op.line);
      return { type: left.type, js: `(${left.js} = ${convert(value, left.type, op.line)})`, stores: op.value === "=" };
    };
    const expression = () => {
      let one = assignment();
      while (is(",")) { at++; const next = assignment(); one = { ...next, js: `(${one.js}, ${next.js})` }; }
      return one;
    };
    // The question in an if or while. One = instead of two is the most common mistake there.
    const condition = () => {
      const { line } = need("(");
      const one = expression();
      need(")");
      if (one.stores) warn("a single = puts a value into the variable. To compare two values, write ==", line);
      if (!isNumber(one.type)) fail(`could not convert from '${cName(one.type)}' to 'bool'`, line);
      return one.js;
    };

    const step = (one, sign, line, first) => {
      if (!one.place) fail(`lvalue required as ${sign === "++" ? "increment" : "decrement"} operand`, line);
      if (one.fixed) fail(`increment of read-only variable '${one.name}'`, line);
      const change = `${one.js} = ${convert(calculate(sign[0], { ...one, value: undefined }, { type: "int", js: "1" }, line), one.type, line)}`;
      return { type: one.type, js: first ? `(${change})` : `[${one.js}, ${change}][0]` }; // i++ gives back the old value, ++i the new one
    };
    const unary = () => {
      const token = here();
      if (token.type === "sign") {
        if (take("!")) return { type: "bool", js: `(${unary().js} ? 0 : 1)` };
        if (take("-")) { const one = unary(); return { ...calculate("-", { type: "int", js: "0" }, one, token.line), value: one.value === undefined ? undefined : -one.value }; }
        if (take("+")) return unary();
        if (take("~")) { const one = unary(); const type = common(one.type, "int"); return { type, js: wrap(type, `(~${one.js})`) }; }
        if (is("++") || is("--")) { at++; return step(unary(), token.value, token.line, true); }
        if (is("&") || is("*")) fail("this pretend Uno doesn't know pointers (& and *). Use a variable or an array instead", token.line);
        if (is("(")) { // maybe a cast: (float) x
          const start = at++;
          const kind = readType();
          if (kind && take(")")) return cast(kind.type, unary(), token.line);
          at = start;
        }
      }
      if (take("sizeof")) {
        need("(");
        const kind = readType();
        const one = kind || unary();
        need(")");
        return { type: "uint", js: one.type?.array ? `rt.size(${one.js}, ${sizeOf[one.type.array] || 0})` : String(sizeOf[one.type] || 2) };
      }
      let one = primary();
      for (;;) {
        const { line } = here();
        if (take("[")) {
          const index = expression();
          need("]");
          if (one.type === "String" || one.type === "text") one = { type: "char", js: `rt.letter(${one.js}, ${index.js})` };
          else if (one.type?.array) one = { type: one.type.array, js: `${one.js}[rt.at(${one.js}, ${index.js}, ${line})]`, place: true, fixed: one.fixed, name: one.name };
          else fail(`invalid types '${cName(one.type)}[int]' for array subscript`, line);
        } else if (is(".") || is("->")) { at++; one = member(one, needName()); }
        else if (is("++") || is("--")) one = step(one, tokens[at++].value, line, false);
        else return one;
      }
    };
    const cast = (type, one, line) => {
      if (type === "String") return { type, js: asText(one) };
      return { type, js: convert({ ...one, value: undefined }, type, line), value: isNumber(type) && type !== "float" && limits[type] && one.value >= limits[type][0] && one.value <= limits[type][1] ? Math.trunc(one.value) : undefined };
    };

    const list = () => { // the values between the brackets of a call
      const values = [];
      need("(");
      if (take(")")) return values;
      do values.push(assignment()); while (take(","));
      need(")");
      return values;
    };
    const fitArguments = (name, needs, values, line) => {
      const least = needs.filter((one) => !one.free).length;
      if (values.length < least) fail(`too few arguments to function '${name}'. It needs ${least}`, line);
      if (values.length > needs.length) fail(`too many arguments to function '${name}'. It takes ${needs.length || "none"}`, line);
      return values.map((value, i) => (needs[i].type === "function" ? value.js : needs[i].shared && value.type?.struct ? value.js : convert(value, needs[i].type, line)));
    };

    // Something after a dot: Serial.print, myServo.write, name.length, motor.speed
    const member = (one, token) => {
      const { value: name, line } = token;
      const missing = (kind) => fail(`'${kind}' has no member named '${name}'`, line);
      if (one.type === "Serial") {
        if (!(name in serialTools)) missing("class HardwareSerial");
        const values = list();
        if (name === "print" || name === "println") {
          const [what, format] = values;
          if (what && (what.type?.array || what.type?.struct)) fail(`Serial can't print a whole '${cName(what.type)}'. Print its parts one by one`, line);
          return { type: "uint", js: `rt.print(${what ? what.js : '""'}, "${what ? what.type : "text"}", ${format ? format.js : "undefined"}, ${name === "println"})` };
        }
        return { type: serialTools[name], js: `rt.serial.${name}(${values.map((value) => value.js).join(", ")})` };
      }
      if (one.type === "Wire") { if (!(name in wireTools)) missing("class TwoWire"); return { type: wireTools[name], js: `rt.wire.${name}(${list().map((value) => value.js).join(", ")})` }; }
      if (one.type === "Servo") { if (!(name in servoTools)) missing("class Servo"); return { type: servoTools[name], js: `${one.js}.${name}(${list().map((value) => value.js).join(", ")})` }; }
      if (one.type === "String") {
        if (!(name in stringTools)) missing("class String");
        const js = `rt.strings.${name}(${[one.js, ...list().map((value) => (value.type === "char" ? asText(value) : value.js))].join(", ")})`;
        return { type: stringTools[name], js: stringTools[name] === "void" ? `(${one.js} = ${js})` : js }; // trim() changes the variable itself
      }
      const struct = structs.get(one.type?.struct);
      if (!struct) fail(`request for member '${name}' in something that is of non-class type '${cName(one.type)}'`, line);
      const field = struct.fields.find((other) => other.name === name);
      if (field) return { type: field.type, js: `${one.js}.$${name}`, place: true, fixed: one.fixed, name };
      const method = struct.methods.get(name);
      if (!method) missing(`struct ${one.type.struct}`);
      return { type: method.type, js: `${one.js}.$${name}(${fitArguments(name, method.needs, list(), line).join(", ")})` };
    };

    const readChars = (text) => JSON.stringify(text.slice(1, -1).replace(/\\(x[\da-fA-F]{1,2}|[0-7]{1,3}|.)/g, (_, code) => ({ n: "\n", t: "\t", r: "\r" }[code] || (/^x/.test(code) ? String.fromCharCode(parseInt(code.slice(1), 16)) : /^[0-7]/.test(code) ? String.fromCharCode(parseInt(code, 8)) : code))));
    const primary = () => {
      const token = tokens[at++];
      const { type, value, line } = token;
      if (type === "number") {
        const whole = /^0[xb]/i.test(value) || !/[.eEfF]/.test(value);
        const end = value.match(/[uUlL]*$/)[0].toLowerCase();
        const amount = Number(whole ? value.replace(/[uUlL]+$/, "") : value.replace(/[fF]$/, ""));
        if (!whole) return { type: "float", js: `${Math.fround(amount)}` };
        const based = /^0[xb]/i.test(value);
        const kind = end.includes("l") ? (end.includes("u") || amount > limits.long[1] ? "ulong" : "long") : end === "u" ? (amount > 65535 ? "ulong" : "uint") : amount <= 32767 ? "int" : based && amount <= 65535 ? "uint" : amount <= limits.long[1] ? "long" : "ulong";
        if (amount > limits.ulong[1]) fail("integer constant is too large for its type", line);
        return { type: kind, js: String(amount), value: amount };
      }
      if (type === "string") { let js = readChars(value); while (here().type === "string") js = JSON.stringify(JSON.parse(js) + JSON.parse(readChars(tokens[at++].value))); return { type: "text", js }; }
      if (type === "char") return { type: "char", js: String(JSON.parse(readChars(value)).charCodeAt(0)) };
      if (value === "(" && type === "sign") { const one = expression(); need(")"); return { ...one, stores: false }; }
      if (type !== "name") fail(`expected a value ${shown(token)}`, line);

      const known = find(value);
      if (known) {
        if (known.kind === "function") {
          if (!is("(")) return { type: "function", js: known.js };
          return { type: known.type, js: `${known.js}(${fitArguments(value, known.needs, list(), line).join(", ")})` };
        }
        if (is("(")) fail(`'${value}' cannot be used as a function`, line);
        return { type: known.type, js: known.js, place: known.kind === "variable", fixed: known.fixed, name: value, value: known.value };
      }
      if (choices.has(value) && take("::")) { const name = needName(); const number = choices.get(value).get(name.value); if (number === undefined) fail(`'${name.value}' is not a member of '${value}'`, name.line); return { type: "int", js: String(number), value: number }; }
      if (value === "Serial" || value === "Wire") return is(".") ? { type: value, js: "" } : { type: "bool", js: "1" };
      if (value in signs) return { type: signs[value][0], js: String(signs[value][1]), value: signs[value][0] === "int" ? signs[value][1] : undefined };
      if (value === "F" && is("(")) { at++; const one = expression(); need(")"); return one; }
      if ((value in simple || parts.has(value)) && is("(")) { // int(x), String(x), String(x, 2)
        const values = list();
        const kind = simple[value] || (value === "char" ? "char" : value === "long" ? "long" : "int");
        if (kind === "String" && values.length > 1) return { type: kind, js: `rt.text(${values[0].js}, "${values[0].type}", ${values[1].js})` };
        return values.length ? cast(kind, values[0], line) : { type: kind, js: zero(kind) };
      }
      if (is("(") && ["min", "max", "abs", "constrain", "sq", "round"].includes(value)) {
        const values = list();
        const count = { min: 2, max: 2, constrain: 3 }[value] || 1;
        if (values.length !== count) fail(`too ${values.length < count ? "few" : "many"} arguments to '${value}'. It needs ${count}`, line);
        if (!values.every((one) => isNumber(one.type))) fail(`${value} works with numbers, not with '${cName(values.find((one) => !isNumber(one.type)).type)}'`, line);
        const kind = value === "round" ? "long" : values.slice(1).reduce((sum, one) => common(sum, one.type), common(values[0].type, "int"));
        return { type: kind, js: wrap(kind, `rt.${value}(${values.map((one) => one.js).join(", ")})`) };
      }
      if (is("(") && ["bitSet", "bitClear", "bitWrite"].includes(value)) {
        const values = list();
        const [one] = values;
        if (!one?.place) fail(`${value} needs a variable as its first value`, line);
        return { type: "void", js: `(${one.js} = ${wrap(one.type, `rt.${value}(${values.map((other) => other.js).join(", ")})`)})` };
      }
      if (value in tools) {
        if (!is("(")) fail(`'${value}' is a function. Write brackets behind it: ${value}(...)`, line);
        const needs = tools[value].needs.map((word) => ({ type: word.replace("?", ""), free: word.endsWith("?") }));
        const values = list();
        if (value === "attachInterrupt" && values[1]?.type !== "function") fail("attachInterrupt needs the name of a function without brackets, such as onPress", line);
        return { type: tools[value].type, js: `rt.${value}(${fitArguments(value, needs, values, line).join(", ")})` };
      }
      at--;
      return unknown(token);
    };

    // ---------- variables ----------
    const readList = (type, sizes, line) => { // { 1, 2, 3 }
      need("{");
      if (type.struct) {
        const { fields } = structs.get(type.struct);
        const values = [];
        while (!is("}")) { const field = fields[values.length] || fail(`too many initializers for '${type.struct}'`, line); values.push(is("{") ? readList(field.type, [], line) : convert(assignment(), field.type, line)); if (!take(",")) break; }
        need("}");
        return `new $${type.struct}(${values.join(", ")})`;
      }
      if (!type.array) { const one = is("}") ? zero(type) : convert(assignment(), type, line); need("}"); return one; } // int x{5};
      const values = [];
      while (!is("}")) { values.push(is("{") ? readList(type.array, sizes.slice(1), line) : convert(assignment(), type.array, line)); if (!take(",")) break; }
      need("}");
      return `rt.list([${values.join(", ")}], [${sizes.map((size) => size ?? "null").join(", ")}], () => ${zero(deepest(type))}, ${line})`;
    };
    const deepest = (type) => (type.array ? deepest(type.array) : type);
    const readVariables = ({ type: base, fixed, stays }, asField) => {
      const made = [];
      do {
        let type = base;
        if (take("*")) type = type === "char" ? "text" : { array: type };
        const token = needName();
        const sizes = [];
        while (take("[")) { sizes.push(is("]") ? null : convert(expression(), "int", token.line)); need("]"); }
        if (type === "char" && sizes.length === 1 && is("=") && tokens[at + 1].type === "string") { type = "text"; sizes.length = 0; }
        for (let i = 0; i < sizes.length; i++) type = { array: type };
        if (type === "void") fail(`variable or field '${token.value}' declared void`, token.line);
        let start, value;
        const isEqual = take("=");
        if (is("{")) start = readList(type, sizes, token.line);
        else if (isEqual) {
          const one = assignment();
          if (type === "auto") type = one.type;
          if (type.array && !one.type?.array) fail(`array must be initialized with values in curly brackets`, token.line);
          start = convert(one, type, token.line);
          if (fixed && limits[type] && one.value !== undefined) value = one.value;
        } else if (is("(") && type.struct) { const { fields } = structs.get(type.struct); start = `new $${type.struct}(${list().map((one, i) => convert(one, fields[i]?.type || one.type, token.line)).join(", ")})`; }
        else if (fixed && !asField && !type.struct) fail(`uninitialized const '${token.value}'`, token.line);
        else if (sizes.length) { if (sizes.includes(null)) fail(`storage size of '${token.value}' isn't known. Write how many places it has`, token.line); start = `rt.list([], [${sizes.join(", ")}], () => ${zero(deepest(type))}, ${token.line})`; }
        else start = zero(type);
        if (asField) made.push({ name: token.value, type, start });
        else if (stays && gives) {
          const js = `$${token.value}$${++number}`;
          declare(token, { kind: "variable", type, fixed, js, value });
          kept.push(`let ${js} = ${start};`);
        } else {
          declare(token, { kind: "variable", type, fixed, js: `$${token.value}`, value });
          made.push(`let $${token.value} = ${start};`);
        }
      } while (take(","));
      need(";");
      return made;
    };

    // ---------- functions ----------
    const readNeeds = () => {
      const needs = [];
      need("(");
      if (is("void") && isSign(tokens[at + 1], ")")) at++;
      while (!is(")")) {
        const kind = readType() || fail(`'${here().value}' does not name a type. Every value a function takes needs a type, such as int ${here().value}`, here().line);
        const token = needName();
        let { type } = kind;
        while (take("[")) { if (!is("]")) expression(); need("]"); type = type === "char" ? "text" : { array: type }; }
        if (kind.shared && !type.struct && !type.array && !kind.fixed) fail("this pretend Uno can't change a variable through &. Let the function give the new value back with return", token.line);
        let start;
        if (take("=")) start = convert(assignment(), type, token.line);
        needs.push({ token, type, shared: kind.shared, free: start !== undefined, start });
        if (!take(",")) break;
      }
      need(")");
      return needs;
    };
    const readBody = (type, needs) => {
      scopes.push(new Map());
      needs.forEach(({ token, type: kind }) => declare(token, { kind: "variable", type: kind, js: `$${token.value}` }));
      const before = gives;
      gives = type;
      need("{");
      const lines = [];
      while (!is("}")) { if (here().type === "end") fail("expected '}' at end of input. A curly bracket was opened and never closed", here().line); lines.push(statement()); }
      at++;
      gives = before;
      scopes.pop();
      return `{ ${lines.join("\n")} }`;
    };
    const heading = (needs) => `(${needs.map(({ token, start }) => `$${token.value}${start === undefined ? "" : ` = ${start}`}`).join(", ")})`;

    const readStruct = () => {
      const name = needName();
      if (is(";")) { at++; return ""; }
      const struct = { fields: [], methods: new Map() };
      structs.set(name.value, struct);
      const start = at;
      const bodies = [];
      // Twice: first the fields and the names of all functions, then what is inside the functions
      for (const round of [1, 2]) {
        at = start;
        need("{");
        scopes.push(new Map());
        if (round === 2) {
          struct.fields.forEach((field) => scopes.at(-1).set(field.name, { kind: "variable", type: field.type, js: `this.$${field.name}` }));
          struct.methods.forEach((method, key) => scopes.at(-1).set(key, { kind: "function", type: method.type, needs: method.needs, js: `this.$${key}` }));
        }
        while (!is("}")) {
          if ((is("public") || is("private")) && isSign(tokens[at + 1], ":")) { at += 2; continue; }
          const { line } = here();
          const kind = readType() || fail(`'${here().value}' does not name a type`, line);
          if (tokens[at].type === "name" && isSign(tokens[at + 1], "(")) {
            const method = needName().value;
            const needs = readNeeds();
            take("const");
            if (round === 1) { struct.methods.set(method, { type: kind.type, needs }); skipBlock(); }
            else bodies.push(`$${method}${heading(needs)} ${readBody(kind.type, needs)}`);
          } else {
            const fields = readVariables(kind, true);
            if (round === 1) struct.fields.push(...fields);
          }
        }
        scopes.pop();
        at++;
      }
      need(";");
      return `class $${name.value} { constructor(${struct.fields.map((field) => `$${field.name} = ${field.start}`).join(", ")}) { ${struct.fields.map((field) => `this.$${field.name} = $${field.name};`).join(" ")} }\n${bodies.join("\n")} }`;
    };
    const readEnum = () => {
      const separate = take("class") || take("struct");
      const name = here().type === "name" ? tokens[at++].value : `enum${++number}`;
      if (take(":")) readType();
      const values = new Map();
      need("{");
      let next = 0;
      while (!is("}")) {
        const token = needName();
        if (take("=")) next = assignment().value ?? next;
        values.set(token.value, next);
        if (!separate) declare(token, { kind: "constant", type: "int", js: String(next), value: next });
        next += 1;
        if (!take(",")) break;
      }
      need("}");
      need(";");
      choices.set(name, values);
      return "";
    };
    const skipBlock = () => { need("{"); for (let depth = 1; depth > 0;) { if (here().type === "end") fail("expected '}' at end of input. A curly bracket was opened and never closed", here().line); if (is("{")) depth++; else if (is("}")) depth--; at++; } };

    // ---------- one instruction ----------
    const block = () => { scopes.push(new Map()); const js = is("{") ? statement() : `{ ${statement()} }`; scopes.pop(); return js; };
    const loopBlock = () => `{ rt.tick(); ${block()} }`;
    const statement = () => {
      const token = here();
      const { line } = token;
      if (take(";")) return "";
      if (take("{")) {
        scopes.push(new Map());
        const lines = [];
        while (!is("}")) { if (here().type === "end") fail("expected '}' at end of input. A curly bracket was opened and never closed", here().line); lines.push(statement()); }
        at++;
        scopes.pop();
        return `{ ${lines.join("\n")} }`;
      }
      if (take("if")) { const js = condition(); if (is(";")) warn("the ; behind this if ends it at once, so the lines below always run. Delete it", line); const yes = block(); return `if (${js}) ${yes}${take("else") ? ` else ${block()}` : ""}`; }
      if (take("while")) return `while (${condition()}) ${loopBlock()}`;
      if (take("do")) { const body = loopBlock(); need("while"); const js = condition(); need(";"); return `do ${body} while (${js});`; }
      if (take("for")) {
        need("(");
        scopes.push(new Map());
        let head;
        const start = at;
        const kind = readType();
        if (kind && here().type === "name" && isSign(tokens[at + 1], ":")) { // for (int pin : pins)
          const name = needName();
          at++;
          const all = expression();
          if (!all.type?.array) fail(`'${cName(all.type)}' isn't a list, so for can't go through it`, line);
          declare(name, { kind: "variable", type: kind.type === "auto" ? all.type.array : kind.type, js: `$${name.value}` });
          head = `let $${name.value} of ${all.js}`;
        } else {
          at = start;
          const first = is(";") ? (at++, "") : kind ? readVariables(readType()).join(" ").replace(/;$/, "").replace(/; let /g, ", ") : (() => { const one = expression().js; need(";"); return one; })();
          const test = is(";") ? "" : expression().js;
          need(";");
          head = `${first}; ${test}; ${is(")") ? "" : expression().js}`;
        }
        need(")");
        if (is(";")) warn("the ; behind this for ends it at once, so the lines below run only one time. Delete it", line);
        const body = loopBlock();
        scopes.pop();
        return `for (${head}) ${body}`;
      }
      if (take("switch")) {
        const what = condition();
        need("{");
        scopes.push(new Map());
        const lines = [];
        while (!is("}")) {
          if (here().type === "end") fail("expected '}' at end of input. A curly bracket was opened and never closed", here().line);
          if (take("case")) { lines.push(`case ${ternary().js}:`); need(":"); } else if (take("default")) { need(":"); lines.push("default:"); } else lines.push(statement());
        }
        at++;
        scopes.pop();
        return `switch (${what}) { ${lines.join("\n")} }`;
      }
      if (take("break")) { need(";"); return "break;"; }
      if (take("continue")) { need(";"); return "continue;"; }
      if (take("return")) {
        if (take(";")) return "return;";
        const one = expression();
        need(";");
        if (gives === "void") fail("return-statement with a value, in function returning 'void'. Write the type of the value in front of the function's name instead of void", line);
        return `return ${convert(one, gives, line)};`;
      }
      if (is("else")) fail("'else' without a previous 'if'", line);
      if (is("case") || is("default")) fail(`'${token.value}' label not within a switch statement`, line);
      if (take("enum")) return readEnum();
      if (take("struct") && isSign(tokens[at + 1], "{")) return readStruct();
      const kind = readType();
      if (kind) {
        if (here().type === "name" && isSign(tokens[at + 1], "(") && !kind.type.struct) fail("a function can't be written inside another function. Is a } missing above?", line);
        return readVariables(kind).join(" ");
      }
      if (token.type === "name" && tokens[at + 1].type === "name" && !find(token.value)) fail(`'${token.value}' does not name a type`, line);
      const one = expression();
      if (one.type === "function") fail(`'${token.value}' is only the name of the function. To run it, write brackets behind it: ${token.value}();`, line);
      need(";");
      return `${one.js};`;
    };

    // ---------- the whole sketch ----------
    // First look: which functions are there? On an Arduino you may use a function above the place where it's written.
    for (let depth = 0; here().type !== "end"; at++) if (is("{")) depth++; else if (is("}")) depth--; else if (!depth && (is("struct") || is("class")) && tokens[at + 1].type === "name") structs.set(tokens[at + 1].value, { fields: [], methods: new Map() }); else if (!depth && is("enum")) { const name = tokens[at + (["class", "struct"].includes(tokens[at + 1].value) ? 2 : 1)]; if (name.type === "name") choices.set(name.value, new Map()); }
    at = 0;
    while (here().type !== "end") {
      if (is("{")) { skipBlock(); continue; }
      const kind = readType();
      if (kind && here().type === "name" && isSign(tokens[at + 1], "(")) {
        const name = needName();
        const start = at;
        // Values such as (int times = LIMIT) are read later, when LIMIT is known
        const needs = [];
        try { needs.push(...readNeeds()); } catch (problem) { if (!/was not declared/.test(problem.message)) throw problem; at = start; for (let depth = 0; ;) { if (is("(")) depth++; if (is(")")) depth--; at++; if (!depth) break; } }
        scopes[0].set(name.value, { kind: "function", type: kind.type, needs, js: `$${name.value}` });
      } else if (!kind) at++;
      else if (here().type === "name") at++;
    }
    at = 0;
    const lines = [];
    while (here().type !== "end") {
      const token = here();
      if (take(";")) continue;
      if (take("enum")) { lines.push(readEnum()); continue; }
      if ((is("struct") || is("class")) && (isSign(tokens[at + 2], "{") || isSign(tokens[at + 2], ";"))) { at++; lines.push(readStruct()); continue; }
      const kind = readType();
      if (!kind) fail(token.type === "name" && isSign(tokens[at + 1], "(") ? `expected constructor, destructor, or type conversion before '('. Instructions such as ${token.value}(...) belong inside setup() or loop()` : token.type === "name" ? `'${token.value}' does not name a type` : `expected declaration ${shown(token)}${is("}") ? ". There is one } too many" : ""}`, token.line);
      if (here().type === "name" && isSign(tokens[at + 1], "(") && !kind.type.struct) {
        const name = needName();
        const needs = readNeeds();
        Object.assign(scopes[0].get(name.value), { needs });
        if (take(";")) continue; // only an announcement
        if (!is("{")) fail(`expected '{' ${shown(here())}`, here().line);
        lines.push(`function $${name.value}${heading(needs)} ${readBody(kind.type, needs)}`);
      } else lines.push(...readVariables(kind));
    }
    for (const name of ["setup", "loop"]) if (scopes[0].get(name)?.kind !== "function") fail(`undefined reference to '${name}'. Every sketch needs a function void ${name}()`, tokens.at(-1).line);
    const look = [...scopes[0]].filter(([, info]) => info.kind === "variable").map(([name, info]) => `${name}: () => ${info.js}`);
    return { js: `self.sketch = (rt) => {\n${lines.join("\n")}\n${kept.join("\n")}\nreturn { setup: $setup, loop: $loop, look: { ${look.join(", ")} } };\n};`, warnings };
  };

  // ==================== PART 2: THE BOARD ====================
  // This function is sent to the worker as text (see js/services/code-runner.js), so it can't use anything from above.
  function board() {
    const STOP = { stop: true }; // thrown when the pretend time is over
    const pinOf = (pin) => (/^A[0-5]$/.test(pin) ? 14 + Number(pin[1]) : Number(pin));
    const nameOf = (pin) => (pin >= 14 ? `A${pin - 14}` : `Pin ${pin}`);

    // ---------- WHAT IS CONNECTED TO THE BOARD ----------
    // The lessons describe it with these functions, for example  world.press(2, [1, 1.5])
    const newWorld = () => {
      const world = { time: 5, pins: {}, names: {}, typed: [], echoes: [], devices: {} };
      return Object.assign(world, {
        seconds: (n) => { world.time = n; },                       // how long the board runs
        name: (pin, words) => { world.names[pinOf(pin)] = words; }, // for the recording
        // A push button that connects the pin to ground, pressed from second 1 to 1.5. to: "5V" turns it round.
        press: (pin, ...times) => {
          const { to = "GND", bounce = false } = typeof times.at(-1) === "object" && !Array.isArray(times.at(-1)) ? times.pop() : {};
          const spans = times.flatMap(([from, until]) => (bounce ? [[from, from + 0.0012], [from + 0.0021, from + 0.0027], [from + 0.0041, until], [until + 0.0009, until + 0.0016]] : [[from, until]]));
          world.pins[pinOf(pin)] = { level: (t) => (spans.some(([from, until]) => t >= from && t < until) ? (to === "GND" ? 0 : 1) : null), edges: spans.flat().sort((a, b) => a - b) };
        },
        signal: (pin, work) => { world.pins[pinOf(pin)] = { level: (t) => (work(t) ? 1 : 0) }; },
        volts: (pin, value) => { world.pins[pinOf(pin)] = { volts: typeof value === "function" ? value : () => value }; },
        type: (words, at = 0) => { world.typed.push({ words, at }); }, // what a person types into the Serial Monitor
        distance: (trigger, echo, cm) => { world.echoes.push({ trigger: pinOf(trigger), echo: pinOf(echo), cm: typeof cm === "function" ? cm : () => cm }); },
        i2c: (address, read, write) => { world.devices[address] = { read, write }; }
      });
    };

    // ---------- ONE RUN OF THE BOARD ----------
    const run = (makeSketch, describe, show) => {
      const world = newWorld();
      describe(world);
      const end = world.time * 1e6;
      const seconds = () => now / 1e6;
      let now = 0;              // pretend time in microseconds
      let output = "";
      let sentAt = 0;           // when the last letter has left through the USB cable
      let baud = 0;
      let quiet = false;        // true while an interrupt runs
      const [modes, levels, history, handlers, used, warned, trigger, echo] = [{}, {}, {}, {}, new Set(), new Set(), {}, {}];
      // Some worlds react to the board: soil gets wet while the pump runs. Nobody can work out such a value later,
      // so these inputs are recorded while the sketch is running. asked = the world has just looked at an output.
      const live = {};
      let [asked, nextLook] = [false, Infinity];
      const ask = (pin, t) => {
        const outside = world.pins[pin];
        asked = false;
        const value = outside.volts ? outside.volts(t) : outside.level(t);
        if (asked && !live[pin]) { live[pin] = [[0, value]]; nextLook = Math.min(nextLook, now + end / 400); }
        const last = live[pin]?.at(-1);
        if (last && last[1] !== value && (!outside.volts || t - last[0] >= end / 8e8)) live[pin].push([t, value]);
        return value;
      };
      // How many seconds a pin was on between two moments
      const highTime = (changes, from, to) => changes.reduce((sum, [t, value], i) => sum + value * Math.max(0, Math.min(to, changes[i + 1]?.[0] ?? to) - Math.max(from, t)), 0);
      const typed = world.typed.flatMap(({ words, at }) => [...words].map((letter, i) => ({ letter, at: at * 1e6 + i * 1000 })));

      const say = (text, stream = "out") => { output += stream === "out" ? text : ""; show?.(text, stream); };
      const warn = (words) => { if (!warned.has(words)) { warned.add(words); show?.(`${words}\n`, "err"); } };
      const record = (pin, kind, value, about) => {
        const mine = history[pin] ||= { kind, changes: [[0, 0]], about };
        if (kind !== "digital") mine.kind = kind;
        while (mine.changes.at(-1)[0] > seconds()) mine.changes.pop();
        if (mine.changes.at(-1)[1] !== value && mine.changes.length < 6000) mine.changes.push([seconds(), value]);
      };

      // Lets time pass, and calls interrupt functions at exactly the right moment
      const wait = (us) => {
        const until = now + us;
        if (!quiet) for (;;) {
          let next = null;
          for (const [pin, one] of Object.entries(handlers)) {
            const time = world.pins[pin]?.edges?.find((edge) => edge * 1e6 > one.seen);
            if (time !== undefined && time * 1e6 <= until && (!next || time * 1e6 < next.at)) next = { at: time * 1e6, pin, one };
          }
          if (!next || next.at > end) break;
          const { pin, one, at } = next;
          now = Math.max(now, at);
          one.seen = at;
          const level = readLevel(Number(pin), at / 1e6 + 1e-9);
          const wanted = one.mode === 1 ? level !== one.level : one.mode === 2 ? !level && one.level : level && !one.level;
          one.level = level;
          if (wanted) { quiet = true; try { one.work(); } finally { quiet = false; } }
        }
        for (; nextLook <= until && nextLook < end; nextLook += end / 400) { now = Math.max(now, nextLook); Object.keys(live).forEach((pin) => ask(pin, seconds())); }
        now = Math.max(now, until);
        if (now >= end) { now = end; throw STOP; }
      };
      const readLevel = (pin, t = seconds()) => {
        if (modes[pin] === 1) return levels[pin] ? 1 : 0;
        const pulse = echo[pin];
        if (world.echoes.some((one) => one.echo === pin)) return pulse && now >= pulse[0] && now < pulse[1] ? 1 : 0;
        const outside = world.pins[pin];
        if (outside?.volts) return ask(pin, t) > 2.5 ? 1 : 0;
        const level = outside ? ask(pin, t) : null;
        if (level !== null) return level;
        return modes[pin] === 2 ? 1 : Math.abs(Math.sin(Math.floor(t * 700) * 12.9898) * 43758.5453) % 1 > 0.5 ? 1 : 0; // connected to nothing: it picks up noise
      };
      const checkPin = (pin) => { if (!(pin >= 0 && pin <= 19)) throw new Error(`NoSuchPin: the Uno has no pin ${pin}. Its pins are 0 to 13 and A0 to A5`); };

      const text = (value, type, format) => {
        if (type === "String" || type === "text") return value;
        if (type === "char" && format === undefined) return String.fromCharCode(value & 255);
        if (type === "float") return Number.isNaN(value) ? "nan" : Number.isFinite(value) ? value.toFixed(format ?? 2) : value > 0 ? "inf" : "-inf";
        return format && format !== 10 ? (value < 0 ? value >>> 0 : value).toString(format).toUpperCase() : String(value);
      };
      const send = (words) => {
        if (!baud) { warn("Nothing was printed, because Serial.begin(9600) is missing in setup()."); return 0; }
        say(words);
        // The board keeps 64 letters in a waiting room. If it's full, the sketch has to wait.
        const letter = 1e7 / baud;
        sentAt = Math.max(sentAt, now) + words.length * letter;
        wait(Math.max(4, sentAt - now - 64 * letter));
        return words.length;
      };
      const arrived = () => typed.filter((one) => one.at <= now);
      const readUntil = (stop) => { let words = ""; const limit = now + 1e6; while (now < limit) { if (arrived().length) { const { letter } = typed.shift(); if (letter === stop) break; words += letter; } else wait(100); } return words; };
      let seed = 12345;
      const chance = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
      let transfer = null, received = [];
      const registers = {};

      const rt = {
        // ----- pins -----
        pinMode(pin, mode) { checkPin(pin); modes[pin] = mode; if (mode === 1) record(pin, "digital", levels[pin] ? 1 : 0); wait(3); },
        digitalWrite(pin, value) {
          checkPin(pin);
          if (modes[pin] !== 1) warn(`${nameOf(pin)} isn't set to OUTPUT, so digitalWrite can't really switch it. Write pinMode(${pin >= 14 ? nameOf(pin) : pin}, OUTPUT); in setup().`);
          else record(pin, "digital", value ? 1 : 0);
          for (const one of world.echoes) if (one.trigger === pin) {
            if (value) trigger[pin] = now;
            else if (levels[pin] && now - trigger[pin] >= 9) { const cm = one.cm(seconds()); echo[one.echo] = [now + 450, now + 450 + (cm > 0 && cm <= 400 ? cm * 58.3 : 38000)]; }
          }
          levels[pin] = value ? 1 : 0;
          wait(4);
        },
        digitalRead(pin) { checkPin(pin); used.add(pin); wait(4); return readLevel(pin); },
        analogRead(pin) {
          const real = pin < 14 ? pin + 14 : pin; // analogRead(0) means A0
          checkPin(real); used.add(real); wait(112);
          const volts = world.pins[real]?.volts ? ask(real, seconds()) : world.pins[real] ? readLevel(real) * 5 : 1.4 + Math.sin(now / 9e3) * 0.5;
          return Math.min(1023, Math.max(0, Math.floor(volts / 5 * 1024)));
        },
        analogWrite(pin, value) {
          checkPin(pin);
          modes[pin] = 1;
          if (![3, 5, 6, 9, 10, 11].includes(pin)) { warn(`${nameOf(pin)} can't dim. analogWrite works on the pins with a ~ sign: 3, 5, 6, 9, 10 and 11.`); return rt.digitalWrite(pin, value > 127 ? 1 : 0); }
          if (value > 255 || value < 0) warn(`analogWrite got ${value}. It only knows 0 to 255 and starts again at 0 after that. Use constrain(value, 0, 255).`);
          levels[pin] = value & 255 ? 1 : 0;
          record(pin, "level", (value & 255) / 255);
          wait(6);
        },
        analogReference() {},
        tone(pin, hertz, ms) { record(pin, "analog", hertz, "sound"); history[pin].unit = "Hz"; if (ms) history[pin].changes.push([seconds() + ms / 1000, 0]); wait(10); },
        noTone(pin) { record(pin, "analog", 0, "sound"); wait(5); },
        pulseIn(pin, level, limit = 1000000) {
          const start = now;
          used.add(pin);
          while (readLevel(pin) !== level) { wait(5); if (now - start > limit) return 0; }
          const from = now;
          while (readLevel(pin) === level) { wait(5); if (now - start > limit) return 0; }
          return Math.round(now - from);
        },
        shiftOut(data, clock, order, value) { for (let i = 0; i < 8; i++) { rt.digitalWrite(data, (value >> (order ? 7 - i : i)) & 1); rt.digitalWrite(clock, 1); rt.digitalWrite(clock, 0); } },
        digitalPinToInterrupt: (pin) => (pin === 2 ? 0 : pin === 3 ? 1 : -1),
        attachInterrupt(which, work, mode) {
          const pin = { 0: 2, 1: 3 }[which];
          if (!pin) throw new Error("NoInterrupt: on the Uno only pins 2 and 3 can interrupt. Use digitalPinToInterrupt(2) or digitalPinToInterrupt(3)");
          used.add(pin);
          handlers[pin] = { work, mode, seen: now, level: readLevel(pin) };
        },
        detachInterrupt(which) { delete handlers[{ 0: 2, 1: 3 }[which]]; },
        noInterrupts() { quiet = true; }, interrupts() { quiet = false; },
        // ----- time -----
        millis() { wait(2); return Math.floor(now / 1000) >>> 0; },
        micros() { wait(2); return (Math.floor(now / 4) * 4) >>> 0; },
        delay(ms) { wait(ms * 1000); }, delayMicroseconds(us) { wait(us); }, tick() { wait(1); },
        // ----- numbers -----
        divide(a, b, line) { if (b === 0) throw new Error(`DivideByZero: you can't divide by 0. A real Uno would give you a wrong number without a warning [line ${line}]`); return a / b; },
        rest(a, b, line) { if (b === 0) throw new Error(`DivideByZero: % by 0 has no answer [line ${line}]`); return a % b; },
        map: (x, a, b, c, d) => (b === a ? -1 : (Math.trunc((x - a) * (d - c) / (b - a)) + c) | 0),
        min: (a, b) => Math.min(a, b), max: (a, b) => Math.max(a, b), abs: (a) => Math.abs(a), sq: (a) => a * a, round: (a) => Math.trunc(a >= 0 ? a + 0.5 : a - 0.5), constrain: (x, a, b) => Math.min(b, Math.max(a, x)),
        random: (a, b) => { const [from, to] = b === undefined ? [0, a] : [a, b]; return to <= from ? from : from + Math.floor(chance() * (to - from)); }, randomSeed: (value) => { seed = value || 1; },
        sin: Math.sin, cos: Math.cos, tan: Math.tan, atan2: Math.atan2, sqrt: Math.sqrt, pow: Math.pow, exp: Math.exp, log: Math.log, floor: Math.floor, ceil: Math.ceil, fabs: Math.abs, isnan: (a) => (Number.isNaN(a) ? 1 : 0),
        bit: (n) => (1 << n) >>> 0, bitRead: (x, n) => (x >>> n) & 1, bitSet: (x, n) => x | (1 << n), bitClear: (x, n) => x & ~(1 << n), bitWrite: (x, n, v) => (v ? x | (1 << n) : x & ~(1 << n)), lowByte: (x) => x & 255, highByte: (x) => (x >>> 8) & 255,
        isDigit: (c) => (c >= 48 && c <= 57 ? 1 : 0), isAlpha: (c) => (/[a-z]/i.test(String.fromCharCode(c)) ? 1 : 0),
        // ----- lists and texts -----
        at(list, i, line) {
          if (!(i >= 0 && i < list.length)) throw new Error(`OutsideTheList: place ${i} doesn't exist. This list has ${list.length} places, numbered 0 to ${list.length - 1}. A real Uno wouldn't warn you and would damage other data [line ${line}]`);
          return i;
        },
        list(values, sizes, zero, line) {
          const size = sizes[0] ?? values.length;
          if (values.length > size) throw new Error(`OutsideTheList: ${values.length} values don't fit into a list with ${size} places [line ${line}]`);
          return Array.from({ length: size }, (_, i) => values[i] ?? (sizes.length > 1 ? rt.list([], sizes.slice(1), zero, line) : zero()));
        },
        size: (list, each) => list.length * (Array.isArray(list[0]) ? list[0].length * each : each),
        copy: (one) => Object.assign(Object.create(Object.getPrototypeOf(one)), one),
        letter: (words, i) => words.charCodeAt(i) || 0,
        text,
        strings: {
          length: (s) => s.length, toInt: (s) => parseInt(s, 10) | 0, toFloat: (s) => parseFloat(s) || 0, indexOf: (s, x, from) => s.indexOf(x, from), substring: (s, a, b) => s.substring(a, b), startsWith: (s, x) => (s.startsWith(x) ? 1 : 0), endsWith: (s, x) => (s.endsWith(x) ? 1 : 0),
          charAt: (s, i) => s.charCodeAt(i) || 0, equals: (s, x) => (s === x ? 1 : 0), trim: (s) => s.trim(), toUpperCase: (s) => s.toUpperCase(), toLowerCase: (s) => s.toLowerCase()
        },
        // ----- the Serial Monitor -----
        print: (value, type, format, newLine) => send(text(value, type, format) + (newLine ? "\n" : "")),
        serial: {
          begin(speed) { baud = speed; }, end() { baud = 0; }, flush() { if (sentAt > now) wait(sentAt - now); }, setTimeout() {},
          available: () => { wait(4); return arrived().length; }, peek: () => (arrived().length ? typed[0].letter.charCodeAt(0) : -1), read: () => { wait(4); return arrived().length ? typed.shift().letter.charCodeAt(0) : -1; },
          readString: () => readUntil(null), readStringUntil: (stop) => readUntil(String.fromCharCode(stop)), parseInt: () => parseInt(readUntil("\n").match(/-?\d+/)?.[0] || 0, 10), parseFloat: () => parseFloat(readUntil("\n").match(/-?[\d.]+/)?.[0] || 0),
          write: (value) => send(typeof value === "string" ? value : String.fromCharCode(value & 255))
        },
        // ----- libraries -----
        servo: () => {
          let pin = -1, angle = 90;
          return {
            attach(to) { pin = to; record(pin, "analog", angle, "servo"); Object.assign(history[pin], { unit: "°", max: 180 }); return 1; }, detach() { pin = -1; }, attached: () => (pin >= 0 ? 1 : 0), read: () => angle,
            write(value) { angle = Math.min(180, Math.max(0, value)); if (pin < 0) warn("The servo isn't attached to a pin yet. Write myServo.attach(9); in setup()."); else record(pin, "analog", angle, "servo"); wait(5); },
            writeMicroseconds(us) { this.write(Math.round((us - 544) / (2400 - 544) * 180)); }
          };
        },
        wire: {
          begin() {}, setClock() {},
          beginTransmission(address) { transfer = { address, bytes: [] }; },
          write(value) { transfer?.bytes.push(value & 255); return 1; },
          endTransmission() {
            const { address, bytes } = transfer;
            wait(100 * (bytes.length + 1));
            const device = world.devices[address];
            if (!device) return 2; // nobody answered
            registers[address] = bytes[0] ?? registers[address];
            if (bytes.length > 1) device.write?.(bytes[0], bytes.slice(1), seconds());
            return 0;
          },
          requestFrom(address, count) { wait(100 * (count + 1)); const device = world.devices[address]; received = device ? [...device.read(registers[address] || 0, seconds())].slice(0, count) : []; return received.length; },
          available: () => received.length, read: () => (received.length ? received.shift() : -1)
        }
      };
      // The outside world may react to the board, for example a plant pot that gets wet while the pump runs
      world.output = (pin) => { asked = true; const one = history[pinOf(pin)]; return one ? one.changes.at(-1)[1] : 0; };
      world.onTime = (pin) => { asked = true; return highTime(history[pinOf(pin)]?.changes || [[0, 0]], 0, seconds()); };

      let sketch = null, problem = null;
      try {
        sketch = makeSketch(rt);
        sketch.setup();
        for (;;) { sketch.loop(); wait(20); }
      } catch (error) { if (error !== STOP) problem = error; }

      // ---------- WHAT HAPPENED ----------
      const pinsUsed = [...new Set([...Object.keys(history).map(Number), ...used])].sort((a, b) => a - b);
      const inputChanges = (pin) => {
        const outside = world.pins[pin];
        if (!outside) return null;
        if (live[pin]) return live[pin];
        const last = seconds();
        const value = (t) => (outside.volts ? outside.volts(t) : readLevel(pin, t));
        const times = [...Array.from({ length: 401 }, (_, i) => i / 400 * last), ...(outside.edges || []).filter((t) => t < last).flatMap((t) => [Math.max(0, t - 1e-6), t + 1e-6])].sort((a, b) => a - b);
        return times.map((t) => [t, value(t)]).filter(([, one], i, all) => !i || one !== all[i - 1][1]);
      };
      const thin = (changes) => (changes.length < 1500 ? changes : changes.filter((_, i) => i % Math.ceil(changes.length / 750) === 0 || i === changes.length - 1)); // a drawing doesn't need more
      const picture = { seconds: seconds(), pins: pinsUsed.flatMap((pin) => {
        const out = history[pin];
        if (out && modes[pin] !== 0 && modes[pin] !== 2) return [{ name: nameOf(pin), about: world.names[pin] || out.about, kind: out.kind, unit: out.unit, max: out.max, changes: thin(out.changes) }];
        const changes = inputChanges(pin);
        return changes ? [{ name: nameOf(pin), about: world.names[pin], kind: world.pins[pin].volts ? "analog" : "digital", unit: world.pins[pin].volts ? "V" : "", max: 5, input: true, changes }] : [];
      }) };
      const changesOf = (pin) => history[pinOf(pin)]?.changes || [[0, 0]];
      return {
        output, problem, picture, seconds: seconds(), warnings: [...warned],
        lines: output.split("\n").map((line) => line.trim()).filter(Boolean),
        changes: changesOf,                                                                      // every change of a pin: [[second, value], ...]
        value: (pin, t) => changesOf(pin).filter(([time]) => time <= t).at(-1)?.[1] ?? 0,         // what a pin was at second t. PWM is 0 to 1.
        rises: (pin) => changesOf(pin).filter(([, value], i, all) => i && value > 0 && !all[i - 1][1]).map(([t]) => t), // when it went on
        falls: (pin) => changesOf(pin).filter(([, value], i, all) => i && !value && all[i - 1][1] > 0).map(([t]) => t), // when it went off
        highTime: (pin, from = 0, to = seconds()) => highTime(changesOf(pin), from, to),           // how many seconds it was on
        isOutput: (pin) => modes[pinOf(pin)] === 1, isPullup: (pin) => modes[pinOf(pin)] === 2,
        get: (name) => sketch?.look[name]?.()
      };
    };

    // ---------- START ----------
    // self.world comes from the lesson. Tests can run the sketch again in another world: board.run((world) => { ... })
    self.startBoard = (warnings) => {
      const describe = self.world || (() => {});
      warnings.forEach(({ message, line }) => self.screen.write(`Warning, line ${line}: ${message}\n`, "err"));
      const result = run(self.sketch, describe, self.screen.write);
      self.screen.board(result.picture);
      if (result.problem) throw result.problem;
      self.board = Object.assign(result, {
        run(change) {
          const again = run(self.sketch, (world) => { describe(world); change?.(world); });
          if (again.problem) throw new Error(`The sketch stopped: ${again.problem.message.replace(/^\w+: | \[line \d+\]$/g, "")}`);
          return again;
        }
      });
    };
  }

  MB.arduino = { translate, board: String(board) };
})();
