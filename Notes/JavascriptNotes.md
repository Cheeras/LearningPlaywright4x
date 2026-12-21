# JavaScript Notes — Basics to Advanced

> Study notes for the Playwright + AI learning path: **JavaScript → TypeScript → Playwright (with TypeScript)**
>
> Compiled from the `Notes` folder references:
> `JavaScriptBasics.txt`, `TrainerNotes.docx`, and the diagrams listed in [References](#references).

---

## Table of Contents

1. [What is JavaScript?](#1-what-is-javascript)
2. [Java vs JavaScript vs TypeScript](#2-java-vs-javascript-vs-typescript)
3. [How JavaScript Works — Compiled or Interpreted?](#3-how-javascript-works--compiled-or-interpreted)
4. [The V8 Engine and Other JS Engines](#4-the-v8-engine-and-other-js-engines)
5. [Node.js](#5-nodejs)
6. [Setup & Tools](#6-setup--tools)
7. [JavaScript Basics (Core Language)](#7-javascript-basics-core-language)
8. [Functions, Scope & Hoisting](#8-functions-scope--hoisting)
9. [Arrays & Objects](#9-arrays--objects)
10. [DOM & Events (Browser APIs)](#10-dom--events-browser-apis)
11. [Intermediate: Closures, `this`, Prototypes & Classes](#11-intermediate-closures-this-prototypes--classes)
12. [Modules, Collections & Iterators](#12-modules-collections--iterators)
13. [Asynchronous JavaScript](#13-asynchronous-javascript)
14. [Advanced: Execution Context, Memory & Patterns](#14-advanced-execution-context-memory--patterns)
15. [Error Handling](#15-error-handling)
16. [Modern JavaScript / ES Features](#16-modern-javascript--es-features)
17. [Tooling & Ecosystem](#17-tooling--ecosystem)
18. [TypeScript Bridge](#18-typescript-bridge)
19. [Interview Questions & Output Puzzles](#19-interview-questions--output-puzzles)
20. [JavaScript for Playwright (Quick Map)](#20-javascript-for-playwright-quick-map)
21. [References](#references)

---

## 1. What is JavaScript?

### The three core technologies of a website

A website is built with three technologies:

| Technology | Role |
|---|---|
| **HTML** | Structure / Content |
| **CSS** | Styling / Appearance |
| **JavaScript** | Behavior / Interactivity |

![HTML, CSS, JS roles](HTML-CSS-JS.png)

### Where JavaScript runs

- Originally designed to run **only in web browsers**.
- Now also runs on:
  - **Servers** — via Node.js (and Deno, Bun)
  - **Mobile apps** — React Native, Ionic, Capacitor
  - **Desktop apps** — Electron, Tauri
  - **IoT devices** — embedded runtimes

### Core features

- Supports **object-oriented**, **functional**, and **event-driven** programming styles.
- **Dynamically typed** — you do not declare variable types explicitly.
- **The DOM** — can manipulate the Document Object Model to change a webpage's content, structure, and styling in real time without reloading.
- **Asynchronous programming** — callbacks, Promises, and `async/await` make API calls and file handling efficient.
- **Massive ecosystem** — libraries/frameworks such as React, Angular, Vue.js (frontend) and Express, Next.js (backend), backed by the **npm** package manager.
- **Universal adoption** — the most widely used programming language in the world; supported by every modern browser.

### Important facts

- Created by **Brendan Eich** in **1995** (in ~10 days) at Netscape.
- Standardized as **ECMAScript (ECMA-262)** — ES1 in 1997; **ES6 / ES2015** was the biggest update; yearly releases since.
- JavaScript is **not** related to Java (name was a marketing choice).
- Same name as Java is purely historical; syntax resembles C/Java.

---

## 2. Java vs JavaScript vs TypeScript

### Java vs JavaScript

| | Java | JavaScript |
|---|---|---|
| Typing | Statically typed | Dynamically typed |
| Strictness | Very strict | Lenient / forgiving |
| Memory | `int a = 10;` — 100% sure `a` is an integer | `let a = 10;` — `a` can later become `"shankar"` |
| Relationship | — | No relationship with Java |

- **Java** is like a strict mother: declares the type and enforces it.
- **JavaScript** is like the naughty student / lenient aunty: makes mistakes but "no worries".

```java
// Java
int a = 10;
a = "Pramod";   // ERROR
```

```javascript
// JavaScript
let a = 10;
a = "Pramod";   // OK
```

### JavaScript vs TypeScript

TypeScript is **JavaScript + Rules** (static type checking). TypeScript is compiled (transpiled) down to JavaScript so browsers/Node can run it.

```javascript
// JavaScript — type not declared
let a = 10;
```

```typescript
// TypeScript — explicit type
let a: number = 10;
```

![JS vs TS analogy](JSvsTSAnlogy.png)

> Learning order: **JavaScript → TypeScript → Playwright (using TypeScript)**.

---

## 3. How JavaScript Works — Compiled or Interpreted?

### The classic interview question

> **Is JavaScript compiled or interpreted?**

**Simple answer:** JavaScript is a **runtime (interpreted) language that uses JIT compilation internally for performance**.

- Traditionally, JavaScript code is executed **line by line at runtime** by the browser's JS engine.
- Internally, engines parse/compile the code and then **just-in-time (JIT)** compile hot code to machine code for speed.

So JavaScript is **both** in practice:

1. **Parse/compile phase** — code is read, parsed into an Abstract Syntax Tree (AST), and prepared.
2. **Runtime phase** — code executes; hot functions are compiled from bytecode to optimized machine code by the JIT compiler.

### Compiled vs Interpreted — comparison

| Compiled language | Interpreted language |
|---|---|
| Whole program translated to machine code before running | Executed line by line at runtime |
| Errors caught mostly at compile time | Errors caught at runtime |
| Usually faster execution (e.g., C, C++, Rust) | Slower raw execution, but flexible |
| Java, C#, JavaScript/Python (in practice both) | JavaScript, Python, Ruby |

- **Java, JavaScript, and Python** are both compiled and interpreted in practice (bytecode + runtime).
- **JavaScript** = runtime language with **JIT compilation** inside the engine.

![Interpretation vs compilation](InterpretationvsCompilation.png)
![JS interpretation and compilation](JS-Interepretaion-Compilation.png)

### Timeline: from source code to execution

```
JavaScript code
      │
      ▼
 Parser ──► AST (Abstract Syntax Tree)
      │
      ▼
 Interpreter (Ignition in V8) ──► bytecode ──► execute
      │
      └── hot code ──► JIT Optimizing Compiler (TurboFan) ──► machine code
```

---

## 4. The V8 Engine and Other JS Engines

### What is a JavaScript engine?

A JavaScript engine is the program that **reads, compiles, and executes JavaScript code** inside a browser or runtime.

```
console.log("Hi")  ──►  JS Engine  ──►  Machine Code (010101...)  ──►  CPU
```

![V8 engine](V8Engine.png)
![Understanding V8](V8EngineUnderstand.png)

### V8

- **Google's open-source, high-performance engine**, written in **C++**.
- Website: <https://v8.dev/>
- Used in: **Google Chrome, Microsoft Edge, Opera, Brave, Samsung Internet, Node.js, Deno**.

### JavaScript engines across browsers/runtimes

| Browser / Runtime | JavaScript Engine |
|---|---|
| Google Chrome | **V8** |
| Microsoft Edge | **V8** (Chromium) |
| Opera, Brave, Samsung Internet | **V8** |
| Node.js, Deno | **V8** |
| Mozilla Firefox | **SpiderMonkey** |
| Apple Safari | **JavaScriptCore / Nitro** |
| Bun | **JavaScriptCore** |
| Internet Explorer (legacy) | **Chakra** (Microsoft) |
| React Native | **Hermes** |

### How V8 works internally (high-level)

1. **Parser** — parses source code into an AST.
2. **Ignition** — baseline interpreter; converts AST to bytecode and runs it.
3. **Sparkplug** — fast baseline compiler (bytecode → machine code, minimal optimization).
4. **Maglev** — mid-tier optimizing JIT compiler.
5. **TurboFan** — optimizing JIT compiler; produces highly optimized machine code for hot code paths.
6. **Garbage Collector (Orinoco)** — frees memory; generational, mark-sweep/compact.

Key ideas V8 uses: **single call stack**, **memory heap**, **JIT compilation**, **inline caches**, **hidden classes**.

---

## 5. Node.js

- JavaScript was only available in browsers initially.
- **Ryan Dahl** (American software engineer) created **Node.js in 2009**.
- He pulled **V8 out of the browser** and built a **runtime environment** around it, allowing JavaScript to run outside the browser — primarily on servers.
- Node.js = **V8 engine + libuv (event loop, async I/O) + Node APIs + npm**.

```
JavaScript code ──► Node.js runtime (V8 + libuv + Node APIs) ──► OS / Machine
```

### Key features of Node.js

| Feature | Description |
|---|---|
| **Server-side JS** | Run JavaScript on servers, not just in browsers |
| **V8 engine** | Uses Google's fast V8 for high performance |
| **Non-blocking I/O** | Handles multiple requests asynchronously without waiting |
| **Single-threaded** | One main thread with an event loop for concurrency |
| **Event-driven** | Responds to events (requests, file reads) efficiently |
| **npm** | World's largest ecosystem of open-source libraries |
| **Cross-platform** | Runs on Windows, macOS, Linux |

![Non-blocking I/O](NonBlockingIO.png)

### Example

```bash
node hello.js
```

```javascript
console.log("Hello from Node.js!");
```

---

## 6. Setup & Tools

### Install Node.js

<https://nodejs.org/en/download> (LTS recommended). Verify with:

```bash
node -v
npm -v
```

### Editors / IDEs / ADEs

| Level | Tools |
|---|---|
| **Normal dev env** | Notepad, Notepad++, Sublime Text |
| **Advanced IDE** | VS Code, WebStorm, IntelliJ, Eclipse |
| **Agentic Development Environment (ADE)** | VS Code + GitHub Copilot, VS Code + Command Code, Cursor, Windsurf, Kiro IDE |
| **Advanced ADE** | Claude Code, Codex, Antigravity, Gemini Studio |

### VS Code setup

- Download: <https://code.visualstudio.com/>
- Recommended extension: **Code Runner** — <https://marketplace.visualstudio.com/items?itemName=formulahendry.code-runner>
- Run a `.js` file: `node file.js` in terminal, or Code Runner.

### GitHub / AI setup

- Create GitHub account: <https://github.com/signup>
- GitHub Copilot (GHCP) vs **Command Code** (`npm i -g command-code@latest`, run `cmdc`).
- Browser DevTools (F12) → **Console** tab to run JS directly.

---

## 7. JavaScript Basics (Core Language)

### 7.1 Variables — `var`, `let`, `const`

| Feature | `var` | `let` | `const` |
|---|---|---|---|
| Scope | Function-scoped | Block-scoped | Block-scoped |
| Hoisting | Hoisted → `undefined` | Hoisted but in **TDZ** | Hoisted but in **TDZ** |
| Reassignable | Yes | Yes | No |
| Redeclarable | Yes | No | No |
| Must initialize | No | No | Yes (at declaration) |

```javascript
var a = 1;        // old style
let b = 2;        // preferred, reassignable
const c = 3;      // preferred, cannot be reassigned
```

- **Prefer `const`**; use `let` only when reassignment is needed; avoid `var`.
- `const` prevents **reassignment**, not mutation:

```javascript
const user = { name: "Pramod" };
user.name = "Shankar";   // OK — mutating property
// user = {};            // TypeError — reassigning binding
```

- Naming conventions: `camelCase` for variables/functions, `PascalCase` for classes/constructors, `UPPER_SNAKE_CASE` for constants (convention).

### 7.2 Data Types

JavaScript has **8 data types**: 7 primitives + object.

| Type | Examples | Notes |
|---|---|---|
| `string` | `"Hi"`, `'Hi'`, `` `Hi ${name}` `` | Immutable |
| `number` | `10`, `3.14`, `-5`, `NaN`, `Infinity` | 64-bit floating point; no separate int/float |
| `bigint` | `9007199254740993n` | Arbitrary precision integers |
| `boolean` | `true`, `false` | |
| `undefined` | `undefined` | Variable declared but no value |
| `null` | `null` | Intentional "empty" value |
| `symbol` | `Symbol("id")` | Unique identifier |
| `object` | `{}`, `[]`, functions, dates, maps | Reference type |

```javascript
typeof "hello";     // "string"
typeof 42;          // "number"
typeof true;        // "boolean"
typeof undefined;   // "undefined"
typeof null;        // "object"  ← famous quirk (historical bug)
typeof Symbol();    // "symbol"
typeof 10n;         // "bigint"
typeof {};          // "object"
typeof [];          // "object"
typeof function(){}; // "function"
```

- **Dynamic typing** — types belong to values, not variables:

```javascript
let x = 10;       // number
x = "hello";      // now string — allowed
x = true;         // now boolean — allowed
```

- **`undefined` vs `null`**

| | `undefined` | `null` |
|---|---|---|
| Meaning | Value not assigned / missing | Intentional absence of value |
| Default | Uninitialized variables, missing params, missing object properties | Never assigned automatically |
| `typeof` | `"undefined"` | `"object"` |
| Equality | `undefined == null` → `true` | `undefined === null` → `false` |

- **Numbers:**
  - `NaN` — "Not a Number"; `NaN === NaN` is `false`; use `Number.isNaN(x)`.
  - `Infinity` / `-Infinity`.
  - `Number.MAX_SAFE_INTEGER` = `9007199254740991` (2^53 − 1); beyond that use `BigInt`.
  - Floating point precision: `0.1 + 0.2 === 0.3` → `false` (`0.30000000000000004`).

### 7.3 Type Conversion & Coercion

```javascript
// Explicit conversion
Number("42");        // 42
String(42);          // "42"
Boolean(0);          // false
parseInt("42px");    // 42
parseFloat("3.14");  // 3.14
Number("abc");       // NaN
+"42";               // 42 (unary plus)

// Implicit coercion
"5" + 5;             // "55"   (string concatenation wins)
"5" - 5;             // 0      (numeric conversion)
true + 1;            // 2
null + 1;            // 1
undefined + 1;       // NaN
[] + {};             // "[object Object]"
```

### 7.4 `==` vs `===`

```javascript
5 == "5";          // true  — loose equality (coerces types)
5 === "5";         // false — strict equality (type + value)
null == undefined; // true
null === undefined;// false
NaN == NaN;        // false
0 == false;        // true
"" == false;       // true
-0 === 0;          // true
Object.is(-0, 0);  // false
Object.is(NaN, NaN);// true
```

> **Always use `===` / `!==`** unless you specifically need loose equality.

### 7.5 Truthy and Falsy

**Falsy values (only 8):** `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`

Everything else is **truthy**, including `"0"`, `"false"`, `[]`, `{}`, `-1`, `Infinity`.

```javascript
if ("0") console.log("truthy");  // runs
if ([])  console.log("truthy");  // runs
```

### 7.6 Operators

| Category | Operators |
|---|---|
| Arithmetic | `+ - * / % ** ++ --` |
| Assignment | `= += -= *= /= %=` |
| Comparison | `== === != !== > < >= <=` |
| Logical | `&& \|\| ! ??` |
| Ternary | `condition ? expr1 : expr2` |
| Nullish coalescing | `a ?? b` — right side if `a` is `null`/`undefined` only |
| Optional chaining | `obj?.prop`, `fn?.()`, `arr?.[i]` |
| Bitwise | `& \| ^ ~ << >> >>>` |
| Other | `typeof`, `instanceof`, `in`, `delete`, `void` |

```javascript
const name = user?.profile?.name ?? "Anonymous";
```

### 7.7 Strings

```javascript
const s = "Hello World";

s.length;              // 11
s.toUpperCase();       // "HELLO WORLD"
s.toLowerCase();       // "hello world"
s.trim();              // remove surrounding whitespace
s.includes("World");   // true
s.startsWith("Hello"); // true
s.endsWith("World");   // true
s.indexOf("o");        // 4
s.lastIndexOf("o");    // 7
s.slice(0, 5);         // "Hello"
s.substring(1, 4);     // "ell"
s.split(" ");          // ["Hello", "World"]
s.replace("World", "JS"); // "Hello JS"
s.replaceAll("l", "L");   // "HeLLo WorLd"
s.charAt(0);           // "H"
s.at(-1);              // "d" (negative index)
s.padStart(5, "*");    // "*****..." style
s.repeat(2);           // "Hello WorldHello World"
```

Strings are **immutable** — methods return new strings.

**Template literals** (ES6):

```javascript
const name = "Pramod";
const msg = `Hello, ${name}! 2 + 2 = ${2 + 2}`;
const multi = `line 1
line 2`;
```

### 7.8 Conditionals

```javascript
if (x > 0) {
  // ...
} else if (x < 0) {
  // ...
} else {
  // ...
}

// Ternary
const status = age >= 18 ? "adult" : "minor";

// switch (strict comparison)
switch (day) {
  case "Mon":
  case "Tue":
    console.log("Early week");
    break;               // without break → fallthrough
  default:
    console.log("Other day");
}
```

### 7.9 Loops

```javascript
for (let i = 0; i < 5; i++) { console.log(i); }

let i = 0;
while (i < 5) { i++; }

do {
  i--;
} while (i > 0);

// for...of — values of an iterable (arrays, strings, Maps, Sets)
for (const value of [10, 20, 30]) { console.log(value); }

// for...in — enumerable property KEYS (objects; avoid on arrays)
for (const key in obj) { console.log(key); }

// Array iteration methods
arr.forEach((item, index) => console.log(item, index));

// break / continue, labeled loops
outer: for (let r = 0; r < 3; r++) {
  for (let c = 0; c < 3; c++) {
    if (c === 1) continue outer;
    if (r === 2) break outer;
  }
}
```

Key distinctions:

| Loop | Iterates over | Use for |
|---|---|---|
| `for...in` | enumerable **keys** (incl. inherited) | plain objects |
| `for...of` | **values** of iterables | arrays, strings, Map, Set |
| `forEach` | array values, cannot `break` | simple array iteration |

### 7.10 Numbers, Math & Dates

```javascript
// Number methods
(3.14159).toFixed(2);      // "3.14"
(255).toString(16);        // "ff"
Number.isNaN(NaN);         // true
Number.isInteger(5.0);     // true
Number.isFinite(Infinity); // false
parseInt("101", 2);        // 5
parseInt("0x1A", 16);      // 26

// Math
Math.max(1, 9, 3);         // 9
Math.min(1, 9, 3);         // 1
Math.round(4.6);           // 5
Math.floor(4.9);           // 4
Math.ceil(4.1);            // 5
Math.abs(-5);              // 5
Math.pow(2, 3);            // 8
Math.sqrt(16);             // 4
Math.random();             // 0 ≤ x < 1
```

**Date:**

```javascript
const now = new Date();
const iso = new Date("2026-12-21T10:00:00Z");
Date.now();                  // milliseconds since 1970-01-01 UTC
now.getFullYear();
now.getMonth();              // 0 = January ... 11 = December
now.getDate();               // day of month (1–31)
now.getDay();                // 0 = Sunday
now.toISOString();
now.toLocaleDateString("en-IN");
```

### 7.11 Regular Expressions (basics)

```javascript
const re = /hello/i;             // literal with flags
const re2 = new RegExp("hello", "i");

re.test("Hello World");          // true
"Hello World".match(/world/i);   // ["World"]
"a1b2c3".replace(/\d/g, "#");    // "a#b#c#"
"one,two,three".split(/,/);      // ["one", "two", "three"]

// Flags: g (global)  i (ignore case)  m (multiline)  s (dotAll)  u (unicode)  y (sticky)
// Character classes: \d digit, \w word, \s whitespace, \b word boundary
// Quantifiers: + * ? {n} {n,m}
// Groups: (abc), (?:non-capturing), (?<name>named), lookahead (?=...), (?!...)
```

---

## 8. Functions, Scope & Hoisting

### 8.1 Ways to define functions

```javascript
// 1. Function declaration — hoisted
function add(a, b) {
  return a + b;
}

// 2. Function expression — not hoisted
const add2 = function (a, b) {
  return a + b;
};

// 3. Arrow function (ES6) — no own this/arguments, cannot be a constructor
const add3 = (a, b) => a + b;
const square = x => x * x;
const greet = () => "Hello";

// 4. Method shorthand (in objects)
const obj = {
  add(a, b) { return a + b; }
};

// 5. IIFE — runs immediately
(function () { console.log("run now"); })();
(() => console.log("arrow IIFE"))();
```

### 8.2 Parameters

```javascript
// Default parameters
function greet(name = "Guest") { return `Hi ${name}`; }

// Rest parameters — collect remaining args into an array
function sum(...nums) { return nums.reduce((a, b) => a + b, 0); }
sum(1, 2, 3, 4);          // 10

// Spread — expand array/iterable into arguments
const nums = [1, 2, 3];
Math.max(...nums);        // 3
```

- Arrow functions have **no own `arguments`** — use rest params, or `arguments` exists in regular functions.
- Arrow functions cannot be used as constructors (`new` throws) and don't have their own `this`.

### 8.3 Scope

| Scope type | Where declared | Visible to |
|---|---|---|
| **Global** | Outside any function | Everywhere |
| **Function** | Inside a function (`var`, params) | That function (+ inner functions) |
| **Block** | Inside `{ }` (`let`, `const`) | That block only |

```javascript
var g = "global";          // global scope

function outer() {
  var f = "function-scoped";
  let l = "outer block";
  if (true) {
    let inner = "block-scoped";
    // inner NOT visible outside this if-block
  }
}
```

**Lexical scoping** — inner functions can access variables of their outer (enclosing) scopes; the scope chain is decided at **write time**, not call time.

### 8.4 Hoisting

JavaScript **hoists declarations** to the top of their scope during the creation phase:

```javascript
console.log(a);     // undefined (var hoisted, value not assigned yet)
var a = 10;

console.log(b);     // ReferenceError: Cannot access 'b' before initialization (TDZ)
let b = 10;

console.log(c);     // TDZ
const c = 10;

sayHi();            // works — function declarations are fully hoisted
function sayHi() { console.log("hi"); }

sayBye();           // TypeError: sayBye is not a function — only the var is hoisted
var sayBye = function () { console.log("bye"); };

// Class declarations are hoisted but stay in TDZ
// new MyClass();   // ReferenceError
class MyClass {}
```

Summary:

| Declaration | Hoisted? | Initial value before line runs |
|---|---|---|
| `var` | Yes (declaration) | `undefined` |
| `function` declaration | Yes (fully) | function itself |
| `function` expression / arrow (assigned to `var`) | Only `var` binding | `undefined` |
| `let` / `const` | Yes but **TDZ** | ReferenceError if accessed |
| `class` | Yes but **TDZ** | ReferenceError if accessed |

### 8.5 Functions as first-class values

```javascript
// Higher-order function — takes or returns a function
function applyTwice(fn, x) { return fn(fn(x)); }
applyTwice(n => n * 2, 3);   // 12

// Callback — function passed to another function
[1, 2, 3].forEach(n => console.log(n));

// Pure function — same input → same output, no side effects
function pureAdd(a, b) { return a + b; }
```

### 8.6 Recursion

```javascript
function factorial(n) {
  if (n <= 1) return 1;       // base case
  return n * factorial(n - 1); // recursive call
}
factorial(5);   // 120
```

---

## 9. Arrays & Objects

### 9.1 Arrays

```javascript
const arr = [10, 20, 30];
const mixed = [1, "two", true, null, { a: 1 }, [2, 3]];
const empty = new Array(3);     // [empty × 3]
const fromLiteral = Array.of(1, 2, 3);
const fromIterable = Array.from("abc"); // ["a", "b", "c"]

arr[0];             // 10
arr.length;         // 3
arr.at(-1);         // 30
Array.isArray(arr); // true
```

#### Mutating array methods

```javascript
const a = [1, 2, 3];
a.push(4);          // [1,2,3,4]        add at end, returns length
a.pop();            // [1,2,3]          remove last, returns it
a.unshift(0);       // [0,1,2,3]        add at start, returns length
a.shift();          // [1,2,3]          remove first, returns it
a.splice(1, 1, 9);  // [1,9,3]          remove/insert in place
a.sort((x, y) => x - y);   // numeric sort (default sort is lexicographic!)
a.reverse();        // in place
a.fill(0, 1);       // fill with value
```

#### Non-mutating / returning new arrays

```javascript
[1, 2, 3].map(x => x * 2);             // [2, 4, 6]
[1, 2, 3].filter(x => x > 1);          // [2, 3]
[1, 2, 3].reduce((acc, x) => acc + x, 0); // 6
[1, 2, 3].concat([4, 5]);              // [1, 2, 3, 4, 5]
[1, 2, 3, 4].slice(1, 3);              // [2, 3]
[[1, [2]], [3]].flat(2);               // [1, 2, 3]
[1, 2, 3].join("-");                   // "1-2-3"
[...a, ...b];                          // spread merge
```

#### Search / test / iterate

```javascript
const nums = [1, 2, 3, 4, 5];

nums.find(x => x > 3);          // 4
nums.findIndex(x => x > 3);     // 3
nums.includes(3);               // true
nums.indexOf(3);                // 2
nums.some(x => x > 4);          // true  — at least one matches
nums.every(x => x > 0);         // true  — all match
nums.filter(x => x % 2 === 0);  // [2, 4]
nums.forEach(x => x * 2);       // returns undefined (use map to build a new array)
nums.flatMap(x => [x, x * 10]);
nums.reduceRight((acc, x) => acc + x, 0);
```

#### `map` vs `forEach` vs `filter` vs `reduce`

| Method | Returns | Purpose |
|---|---|---|
| `forEach` | `undefined` | Perform side effect for each item |
| `map` | New array (same length) | Transform each item |
| `filter` | New array (subset) | Keep items matching condition |
| `reduce` | Single accumulated value | Boil array down to one value |
| `find` | First matching item | Search |
| `some` / `every` | Boolean | Test condition |

```javascript
// reduce examples
[1, 2, 3, 4].reduce((sum, n) => sum + n);          // 10 (acc defaults to first)
[1, 2, 3, 4].reduce((sum, n) => sum + n, 0);        // 10 (explicit initial)
["a","b","c"].reduce((obj, k, i) => ({ ...obj, [k]: i }), {}); // { a:0, b:1, c:2 }
```

#### Copying arrays

```javascript
const original = [1, 2, [3]];
const shallow = [...original];                // shallow copy
const alsoShallow = original.slice();
const deep = structuredClone(original);       // deep copy (modern)
const deepJSON = JSON.parse(JSON.stringify(original)); // loses functions/undefined
```

- **Shallow copy**: nested objects are still shared.
- **Deep copy**: nested objects are cloned too.

### 9.2 Objects

```javascript
const user = {
  name: "Pramod",
  age: 30,
  "full name": "Pramod Dutta",       // quoted key
  greet() { return "Hi " + this.name; },
  [dynamicKey]: "computed"           // computed property
};

user.name;             // dot access
user["full name"];     // bracket access
user?.address?.city;   // optional chaining
delete user.age;       // remove property
"name" in user;        // true (own or inherited)
```

#### Shorthand & destructuring

```javascript
const name = "Pramod", age = 30;
const obj = { name, age };                 // property shorthand

const { name: userName, age = 0 } = obj;   // rename + default

const profile = {
  user: { name: "Pramod", meta: { active: true } }
};
const { user: { name, meta: { active } } } = profile;  // nested

// Array destructuring
const [first, second, ...rest] = [1, 2, 3, 4];
// first=1, second=2, rest=[3,4]

// Swap
let a = 1, b = 2;
[a, b] = [b, a];
```

#### Rest & spread

```javascript
const { name: n, ...others } = { name: "P", age: 30, city: "Delhi" };
// others = { age: 30, city: "Delhi" }

const copy = { ...user, city: "Delhi" };   // shallow clone + override
const merged = { ...a, ...b };             // shallow merge
```

#### `this` in object methods

```javascript
const person = {
  name: "Pramod",
  greet() { return `Hi ${this.name}`; },  // this = person (called as person.greet())
  arrowGreet: () => `Hi ${this.name}`,    // NaN / undefined — arrow has no own this
};
```

#### Useful `Object` static methods

```javascript
Object.keys(user);                  // ["name", "age", ...]
Object.values(user);                // ["Pramod", 30, ...]
Object.entries(user);               // [["name","Pramod"], ["age",30], ...]

Object.assign({}, a, b);            // shallow copy/merge
Object.freeze(obj);                 // cannot modify/delete properties
Object.seal(obj);                   // can modify existing, cannot add/delete
Object.create(proto);               // create object with given prototype
Object.getPrototypeOf(obj);
Object.hasOwn(obj, "name");         // own property check (not inherited)
Object.fromEntries(new Map([["a", 1]])); // { a: 1 }
Object.groupBy(items, x => x.type); // ES2024
```

#### Getter / setter in objects

```javascript
const box = {
  width: 100,
  get area() { return this.width * this.width; },
  set area(value) { this.width = Math.sqrt(value); },
};
box.area;       // 10000 (looks like a property, runs getter)
box.area = 400; // sets width = 20
```

### 9.3 JSON

```javascript
const obj = { name: "Pramod", age: 30, tags: ["js", "ts"] };

const json = JSON.stringify(obj);               // '{"name":"Pramod",...}'
const pretty = JSON.stringify(obj, null, 2);     // formatted
const parsed = JSON.parse(json);                // back to object

// Limitations: functions, undefined, Symbol values are omitted; Date → string; circular refs throw.
JSON.stringify({ a: 1, b: undefined, f() {} });  // '{"a":1}'
```

- JSON keys must be double-quoted strings; no comments; no trailing commas.
- `structuredClone()` (modern) is better than JSON round-trip for deep clone (supports Dates, Maps, Sets, etc.).

---

## 10. DOM & Events (Browser APIs)

> The DOM is **not core JavaScript** — it's a browser Web API that JavaScript can use. (Node.js has no DOM.)

### Selecting elements

```javascript
document.getElementById("app");
document.querySelector(".card");          // first match
document.querySelectorAll(".card");       // NodeList
document.getElementsByClassName("card");
document.getElementsByTagName("div");
```

### Reading & changing content

```javascript
el.textContent;        // text only, ignores HTML, safe
el.innerText;          // visible rendered text
el.innerHTML;          // HTML string (be careful with user input → XSS)
el.style.color = "red";
el.classList.add("active");
el.classList.remove("active");
el.classList.toggle("hidden");
el.classList.replace("a", "b");
el.getAttribute("href");
el.setAttribute("href", "#");
el.dataset.userId;     // data-user-id attribute
el.removeAttribute("disabled");
```

### Creating & modifying nodes

```javascript
const div = document.createElement("div");
div.textContent = "Hello";
document.body.appendChild(div);
parent.append(div, "text");       // supports strings & multiple nodes
div.remove();
div.replaceWith(other);
el.before(node);
el.after(node);
```

### Events

```javascript
// add / remove listener
button.addEventListener("click", (event) => {
  console.log("clicked", event.target);
  event.preventDefault();     // stop default behavior (form submit, link nav)
  event.stopPropagation();    // stop bubbling
});

// remove needs the same function reference
function handler() { /* ... */ }
button.addEventListener("click", handler);
button.removeEventListener("click", handler);

// Event delegation — listen on parent, use event.target
list.addEventListener("click", (event) => {
  if (event.target.matches("li")) {
    console.log("clicked item:", event.target.textContent);
  }
});
```

### Event flow: capture → target → bubble

- By default listeners run during the **bubble** phase (target → ancestors).
- Pass `true` (or `{ capture: true }`) to listen during the **capture** phase (ancestors → target).
- **Delegation** takes advantage of bubbling: attach one listener on a container instead of many on children.

```javascript
parent.addEventListener("click", handler, { capture: true });
el.addEventListener("click", handler, { once: true, passive: true });
```

### Common events

`click`, `dblclick`, `input`, `change`, `submit`, `keydown`, `keyup`, `keypress`, `mouseover`, `mouseout`, `mouseenter`, `mouseleave`, `focus`, `blur`, `load`, `DOMContentLoaded`, `scroll`, `resize`.

```javascript
document.addEventListener("DOMContentLoaded", () => {
  // DOM is ready (scripts run before images/styles finish loading)
});
window.addEventListener("load", () => { /* everything loaded */ });
```

### Forms

```javascript
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());
});
```

### Browser storage

```javascript
localStorage.setItem("key", "value");    // persists across sessions (strings only)
localStorage.getItem("key");             // string or null
localStorage.removeItem("key");
localStorage.clear();

sessionStorage.setItem("key", "value");  // cleared when tab closes
JSON.parse(localStorage.getItem("user"));
JSON.stringify(user);
```

- `cookies` — small key-value pairs sent with HTTP requests; read/write via `document.cookie`.

---

## 11. Intermediate: Closures, `this`, Prototypes & Classes

### 11.1 Closures

> A **closure** is a function together with its **lexical environment** — it keeps access to variables from the scope where it was defined, even after that scope has finished executing.

```javascript
function makeCounter() {
  let count = 0;               // captured variable
  return function increment() {
    count++;
    return count;
  };
}

const counter = makeCounter();
counter();   // 1
counter();   // 2 — count persists between calls
```

**Why they matter:**

- **Data privacy** — `count` is not accessible from outside.
- **Function factories** — creating specialized functions.
- **Loop pitfall** — `var` in loops shares one binding; `let` creates a new binding per iteration:

```javascript
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);   // 3 3 3
}
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log(j), 0);   // 0 1 2
}
```

- **Module pattern / memoization** — state hidden inside closure.

### 11.2 `this` binding

`this` depends on **how a function is called**, not where it is defined.

| Call style | `this` value |
|---|---|
| Plain function call (sloppy mode) | `globalThis` (window in browser) |
| Plain function call (strict mode) | `undefined` |
| Method call `obj.method()` | `obj` |
| `call` / `apply` / `bind` | The passed object |
| `new Fn()` | The newly created object |
| Arrow function | **Lexically inherited** from enclosing scope (cannot be changed) |

```javascript
const user = {
  name: "Pramod",
  regular() { return this.name; },    // "Pramod" when called as user.regular()
  arrow: () => this.name,             // NOT "Pramod" — inherits outer/global this
};

const fn = user.regular;
fn();                 // undefined (this is lost when extracted)

user.regular.call({ name: "X" });   // "X"
user.regular.apply({ name: "Y" });  // "Y"
const bound = user.regular.bind({ name: "Z" });
bound();                            // "Z"
```

### 11.3 Prototypes & inheritance

- Every object has a hidden link to another object: its **prototype** (`[[Prototype]]`, accessed via `Object.getPrototypeOf()` / `.__proto__`).
- JavaScript implements **inheritance through the prototype chain**.
- When you access a property, JS looks on the object first, then its prototype, then the prototype's prototype, up to `Object.prototype` (→ `null`).

```javascript
const animal = {
  speak() { return `${this.name} makes a noise`; }
};

const dog = Object.create(animal);
dog.name = "Rex";
dog.speak();                      // "Rex makes a noise"
Object.getPrototypeOf(dog) === animal;       // true
animal.isPrototypeOf(dog);                   // true

// Constructor functions
function Person(name) {
  this.name = name;
}
Person.prototype.greet = function () {
  return `Hi ${this.name}`;
};

const p1 = new Person("Pramod");
p1.greet();                        // "Hi Pramod"
p1 instanceof Person;              // true
```

| Term | Meaning |
|---|---|
| `prototype` | Property **on constructor functions** — the object used as prototype for instances |
| `__proto__` / `[[Prototype]]` | The **actual prototype link** of an object instance |
| `Object.getPrototypeOf(obj)` | Safe way to read the prototype |
| `instanceof` | Checks constructor's prototype in the object's chain |

### 11.4 Classes (ES6 syntax over prototypes)

```javascript
class Person {
  #secret = "hidden";              // private field
  static species = "Homo sapiens"; // static field

  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {                        // prototype method
    return `Hi ${this.name}`;
  }

  get info() { return `${this.name}, ${this.age}`; }
  set info(value) { this.age = Number(value); }

  static create(name) { return new Person(name, 0); }

  #privateMethod() { return this.#secret; }
}

class Employee extends Person {
  constructor(name, age, role) {
    super(name, age);              // must call super before this
    this.role = role;
  }

  greet() {
    return `${super.greet()} — ${this.role}`;  // override + super call
  }
}

const emp = new Employee("Pramod", 30, "SDET");
emp.greet();                  // "Hi Pramod — SDET"
Person.create("Guest");       // static factory
emp instanceof Employee;      // true
emp instanceof Person;        // true (prototype chain)
```

- Class declarations are **hoisted but in TDZ** (not usable before declaration).
- Class bodies run in **strict mode** automatically.
- Use `#field` for private members (ES2022).

---

## 12. Modules, Collections & Iterators

### 12.1 Modules — ES Modules vs CommonJS

**ES Modules (ESM)** — modern standard:

```javascript
// math.js
export const PI = 3.14;
export function add(a, b) { return a + b; }
export default function main() { /* ... */ }

// app.js
import main, { PI, add } from "./math.js";
import * as math from "./math.js";            // namespace import
const mod = await import("./dynamic.js");     // dynamic import (returns Promise)
```

**CommonJS (CJS)** — Node.js classic:

```javascript
// math.js
module.exports = { add, PI };

// app.js
const { add } = require("./math.js");
```

| | ES Modules | CommonJS |
|---|---|---|
| Syntax | `import` / `export` | `require` / `module.exports` |
| Loading | Static / async-friendly, tree-shakeable | Synchronous |
| `this` at top level | `undefined` | `module.exports` |
| Strict mode | Always on | Opt-in |
| Browser support | Native (`<script type="module">`) | Needs bundler |

- ESM files: `.mjs` or project `"type": "module"` in `package.json`.
- Top-level `await` is allowed in ESM modules.

### 12.2 `Map` & `Set`

```javascript
// Map — key-value pairs; keys can be ANY type; preserves insertion order
const map = new Map();
map.set("name", "Pramod");
map.set(42, "number key");
map.get("name");        // "Pramod"
map.has(42);            // true
map.delete(42);
map.size;               // number of entries
map.clear();
for (const [key, value] of map) { /* ... */ }
map.forEach((value, key) => { /* ... */ });

// Set — collection of unique values
const set = new Set([1, 2, 2, 3]);
set.size;               // 3
set.add(4);
set.has(2);             // true
[...set];               // [1, 2, 3]
new Set([...set]);      // remove duplicates
```

`WeakMap` / `WeakSet`: keys must be objects; weak references → eligible for garbage collection; not iterable; used for private data / caches.

```javascript
const vm = new WeakMap();
vm.set(keyObj, "metadata");   // automatically freed when keyObj is gone
```

### 12.3 `Symbol`

```javascript
const id = Symbol("id");            // unique, cannot collide
const a = Symbol("id");
id === a;                           // false

const obj = { [id]: 123 };          // symbol key
Object.keys(obj);                   // [] — symbols not in keys()
Object.getOwnPropertySymbols(obj);  // [id]

Symbol.iterator;                    // well-known symbol for iteration
```

### 12.4 Iterators & Generators

**Iterator protocol** — an object with a `next()` method returning `{ value, done }`.

```javascript
const iterable = {
  [Symbol.iterator]() {
    let i = 0;
    return {
      next() {
        return i < 3 ? { value: i++, done: false } : { value: undefined, done: true };
      }
    };
  }
};
[...iterable];     // [0, 1, 2]
for (const x of iterable) console.log(x);
```

**Generators** — functions that pause with `yield`:

```javascript
function* range(start, end) {
  for (let i = start; i < end; i++) {
    yield i;
  }
}

const gen = range(1, 4);
gen.next();        // { value: 1, done: false }
[...gen];          // [2, 3] (gen already advanced once)
[...range(1, 4)];  // [1, 2, 3]

// Infinite generator
function* naturals() { let i = 0; while (true) yield i++; }

// yield* delegates to another iterable
function* combine() { yield* [1, 2]; yield 3; }

// Async generators
async function* fetchPages() {
  yield await fetch("/page1");
}
for await (const page of fetchPages()) { /* ... */ }
```

Generators are commonly used for lazy sequences, IDs, and async iteration.

---

## 13. Asynchronous JavaScript

### 13.1 Synchronous vs asynchronous

- **Synchronous** — one operation at a time; the next line waits for the previous to finish.
- **Asynchronous** — long tasks run in the background; the main thread continues; results arrive later via callbacks / Promises / `async-await`.

```javascript
console.log("1");
setTimeout(() => console.log("2"), 0);
console.log("3");
// Output: 1, 3, 2
```

### 13.2 Callbacks → Promise → async/await

```javascript
// Callback (old style, can get nested = "callback hell")
setTimeout(() => console.log("done"), 100);

// Promise
const promise = new Promise((resolve, reject) => {
  const ok = true;
  if (ok) resolve("success");
  else reject(new Error("failed"));
});

promise
  .then(result => console.log(result))
  .catch(err => console.error(err.message))
  .finally(() => console.log("cleanup"));

// async/await (sugar over Promises)
async function loadUser() {
  try {
    const res = await fetch("https://api.example.com/user");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error("Error:", err.message);
  } finally {
    console.log("done");
  }
}

loadUser().then(user => console.log(user));
```

**Promise states:** `pending` → `fulfilled` or `rejected` (settled once, state never changes again).

### 13.3 Promise combinators

| Method | Resolves when | Rejects when |
|---|---|---|
| `Promise.all([...])` | All fulfill | Any rejects (fail-fast) |
| `Promise.allSettled([...])` | All settle (fulfilled or rejected) | Never |
| `Promise.race([...])` | First settles (either) | First rejects |
| `Promise.any([...])` | First fulfills | All reject (AggregateError) |

```javascript
const [users, posts] = await Promise.all([
  fetch("/users").then(r => r.json()),
  fetch("/posts").then(r => r.json()),
]);

const results = await Promise.allSettled([p1, p2, p3]);
// [{ status: "fulfilled", value }, { status: "rejected", reason }, ...]

const first = await Promise.race([fetchFast(), timeout(3000)]);
```

`Promise.resolve(v)` / `Promise.reject(e)` create already-settled promises. `Promise.withResolvers()` (ES2024) returns `{ promise, resolve, reject }`.

### 13.4 Event loop (browser)

```
 ┌──────────────┐     ┌───────────┐     ┌──────────────────┐
 │   Call stack │ ──► │ Web APIs  │ ──► │ Task / Microtask │
 │  (sync code) │     │ setTimeout│     │     queues       │
 └──────────────┘     │ fetch/DOM │     └────────┬─────────┘
                      └───────────┘              │
              Event loop picks work when stack is empty
```

**Order of execution:**

1. Run synchronous code (call stack) to completion.
2. Run **all microtasks** (`Promise` callbacks, `queueMicrotask`, `MutationObserver`).
3. Take **one macrotask** (`setTimeout`, `setInterval`, I/O, UI events), run it.
4. Drain microtasks again.
5. Repeat (with rendering between cycles as needed).

```javascript
console.log("1");                                   // sync
setTimeout(() => console.log("timeout"), 0);        // macrotask
Promise.resolve().then(() => console.log("promise")); // microtask
queueMicrotask(() => console.log("microtask"));
console.log("2");                                   // sync

// Output: 1, 2, promise, microtask, timeout
```

- **Microtasks always run before the next macrotask.**
- A `setTimeout(fn, 0)` is not "immediately after the current line" — it waits for the stack and all microtasks.

### 13.5 Node.js event loop & non-blocking I/O

Node.js event loop phases (simplified order):

1. **Timers** — `setTimeout`, `setInterval`
2. **Pending callbacks** — deferred system callbacks
3. **Idle / prepare** — internal
4. **Poll** — retrieve new I/O events; execute I/O callbacks
5. **Check** — `setImmediate`
6. **Close callbacks** — e.g. socket close

- Between each phase, Node processes **`process.nextTick` queue** and then **microtasks**.
- `setImmediate` (check phase) vs `setTimeout(0)` (timers phase) order can vary depending on context.
- Expensive blocking work (e.g. `fs.readFileSync` for large files, CPU loops) blocks the event loop; async I/O uses libuv's worker pool and callbacks → **non-blocking I/O**.

![Non-blocking I/O](NonBlockingIO.png)

### 13.6 `fetch` API

```javascript
// GET
const res = await fetch("https://api.example.com/users");
// fetch does NOT reject on HTTP error status (404, 500) — check res.ok
if (!res.ok) throw new Error(`HTTP error ${res.status}`);
const data = await res.json();

// POST JSON
const res2 = await fetch("https://api.example.com/users", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: "Pramod" }),
});

// With abort / timeout
const controller = new AbortController();
const timeout = setTimeout(() => controller.abort(), 5000);
try {
  const res3 = await fetch(url, { signal: controller.signal });
} finally {
  clearTimeout(timeout);
}
```

- `fetch` only rejects on **network errors** — HTTP errors are successful responses with `res.ok === false`.
- In browsers, cross-origin requests need **CORS** headers from the server.

### 13.7 Timers & async utilities

```javascript
setTimeout(() => console.log("later"), 1000);
setInterval(() => console.log("every second"), 1000);
clearTimeout(id);
clearInterval(id);
queueMicrotask(() => console.log("microtask"));
// Node-only: setImmediate(fn), process.nextTick(fn)
```

**Debounce** — run after user stops triggering:

```javascript
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}
```

**Throttle** — run at most once per interval:

```javascript
function throttle(fn, interval) {
  let last = 0;
  return (...args) => {
    const now = Date.now();
    if (now - last >= interval) {
      last = now;
      fn(...args);
    }
  };
}
```

### 13.8 Sequential vs parallel

```javascript
// Sequential (each waits for the previous) — slower
for (const id of ids) {
  const data = await fetch(`/api/${id}`);
}

// Parallel — much faster
const results = await Promise.all(
  ids.map(id => fetch(`/api/${id}`).then(r => r.json()))
);

// Avoid: forEach does NOT await async functions
ids.forEach(async (id) => { await fetch(`/api/${id}`); }); // fires all concurrently, not awaited
```

---

## 14. Advanced: Execution Context, Memory & Patterns

### 14.1 Execution context & call stack

An **execution context** is the environment in which code runs. Types:

1. **Global** execution context — created for the script/module.
2. **Function** execution context — created on every function call.
3. (Eval context — rarely relevant.)

Each context has two phases:

- **Creation phase** — `this` binding, lexical environment (scope chain), variable environment; declarations hoisted.
- **Execution phase** — code runs line by line.

The **call stack** tracks active contexts (LIFO). Recursion too deep → `RangeError: Maximum call stack size exceeded`.

```javascript
function a() { b(); }
function b() { c(); }
function c() { console.log(new Error().stack); }
a();   // stack: c ← b ← a ← file
```

### 14.2 Memory: stack vs heap

- **Primitives** (string, number, boolean, null, undefined, symbol, bigint) are stored by **value**.
- **Objects / arrays / functions** are stored in the **heap**; variables hold a **reference** (address).

```javascript
let x = 10;
let y = x;      // copies the value
y = 20;         // x is still 10

const obj1 = { a: 1 };
const obj2 = obj1;   // same reference
obj2.a = 99;
obj1.a;              // 99 — both point to the same object

obj1 === obj2;       // true (same reference)
{ a: 1 } === { a: 1 };// false (different objects)

// Shallow vs deep copy
const shallow = { ...obj1 };                  // nested shared
const deep = structuredClone(obj1);           // nested cloned
```

### 14.3 Garbage collection

- JS engines automatically free memory no longer **reachable** from roots (global object, stack variables).
- V8 uses **mark-and-sweep + generational GC** (young/old generation).
- Common leak sources:
  - Accidental **globals**
  - **Timers / intervals** never cleared
  - **Event listeners** never removed
  - **Detached DOM** nodes kept in arrays
  - Closures holding large scopes longer than needed
  - Growing caches / unbounded arrays or Maps

### 14.4 Scope chain & lexical environment (deep dive)

```javascript
const globalVar = "global";

function outer() {
  const outerVar = "outer";
  function inner() {
    const innerVar = "inner";
    console.log(innerVar, outerVar, globalVar); // inner → outer → global
  }
  return inner;
}
const fn = outer();
fn();    // still works — closure keeps outer's environment alive
```

- **Shadowing**: inner variable with the same name as outer hides outer.
- **TDZ**: `let`/`const`/`class` exist in a temporal dead zone from scope start until declaration is evaluated.

### 14.5 Functional programming patterns

```javascript
// Pure function + immutability
const addItem = (list, item) => [...list, item];

// Currying
const multiply = a => b => a * b;
multiply(2)(3);               // 6

// Compose / pipe
const compose = (...fns) => x => fns.reduceRight((v, f) => f(v), x);
const pipe = (...fns) => x => fns.reduce((v, f) => f(v), x);
const double = x => x * 2;
const square = x => x * x;
compose(square, double)(3);   // 36
pipe(double, square)(3);      // 36

// Memoization (uses closure)
function memoize(fn) {
  const cache = new Map();
  return (...args) => {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
}
```

### 14.6 Design patterns (common)

| Pattern | Idea |
|---|---|
| **Module** | Encapsulate state/functions; expose only public API (IIFE or ESM) |
| **Singleton** | Exactly one instance (module-level object, or cached instance) |
| **Factory** | Function that creates objects without `new` |
| **Observer / Pub-Sub** | Objects subscribe to events and are notified on change |
| **Strategy** | Pass different algorithms (functions) into a function |
| **Decorator** | Wrap a function to add behavior (logging, caching, auth) |

```javascript
// Factory
function createUser(name, role = "user") {
  return { name, role, greet() { return `Hi ${this.name}`; } };
}

// Pub-Sub
class EventBus {
  #listeners = new Map();
  on(event, cb) {
    if (!this.#listeners.has(event)) this.#listeners.set(event, new Set());
    this.#listeners.get(event).add(cb);
    return () => this.#listeners.get(event).delete(cb);
  }
  emit(event, payload) {
    this.#listeners.get(event)?.forEach(cb => cb(payload));
  }
}

// Decorator
function withLogging(fn) {
  return (...args) => {
    console.log("called with", args);
    return fn(...args);
  };
}
```

### 14.7 `Proxy` & `Reflect` (meta-programming)

```javascript
const target = { name: "Pramod" };
const proxy = new Proxy(target, {
  get(obj, prop) {
    return prop in obj ? obj[prop] : "not found";
  },
  set(obj, prop, value) {
    obj[prop] = value;
    return true;
  },
});

proxy.name;    // "Pramod"
proxy.missing; // "not found"
```

Used by frameworks (Vue reactivity, validation wrappers, etc.).

### 14.8 Performance tips

- Prefer `const`/`let` and small pure functions; avoid accidental globals.
- Use `Map`/`Set` for frequent lookups/deduping; avoid O(n²) loops where possible.
- Batch DOM reads/writes to avoid layout thrashing; use `requestAnimationFrame` for animations.
- Debounce/throttle high-frequency events (scroll, resize, input).
- Lazy-load heavy assets; use `loading="lazy"` on images; dynamic `import()` for code splitting.
- Use V8-friendly patterns: consistent object shapes (hidden classes), avoid `delete` on hot objects (use `Map` or set to `undefined`).
- Measure before optimizing: DevTools Performance tab, Node `console.time()` / `performance.now()`.

---

## 15. Error Handling

### 15.1 `try / catch / finally`

```javascript
try {
  riskyOperation();
} catch (err) {
  console.error(err.name, err.message);
} finally {
  cleanup();             // always runs (even after return/throw)
}
```

```javascript
// Throw anything, but prefer Error objects
throw new Error("Something went wrong");
throw new TypeError("Expected string");
```

### 15.2 Built-in error types

| Error type | When it happens |
|---|---|
| `SyntaxError` | Invalid syntax (also `JSON.parse` errors) |
| `ReferenceError` | Accessing undeclared variable; TDZ |
| `TypeError` | Wrong type, calling non-function, null property access |
| `RangeError` | Number out of range / invalid array length / stack overflow |
| `URIError` | Malformed URI in `encodeURIComponent` etc. |
| `EvalError` | Misuse of `eval` (rare) |
| `AggregateError` | `Promise.any` all rejected (ES2021) |

Error object properties: `name`, `message`, `stack` (stack trace), `cause` (ES2022, with `{ cause }` option).

### 15.3 Custom errors

```javascript
class ValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

try {
  throw new ValidationError("Invalid email", "email");
} catch (err) {
  if (err instanceof ValidationError) {
    console.log(err.field, err.message);
  }
}
```

### 15.4 Async error handling

```javascript
// Promise style
fetchData()
  .then(handle)
  .catch(handleError)
  .finally(cleanup);

// async/await style
async function run() {
  try {
    const data = await fetchData();
  } catch (err) {
    // handle
  }
}

// Don't throw inside unawaited code:
async function bad() {
  setTimeout(() => { throw new Error("boom"); }, 100); // NOT caught by outer try
}
```

- `throw` inside a `.then` rejects the promise chain; `.catch` catches it.
- In `async` functions, a `throw` returns a rejected Promise.
- Unhandled rejections: `window.addEventListener("unhandledrejection", ...)`, Node `process.on("unhandledRejection", ...)`.

---

## 16. Modern JavaScript / ES Features

| Version | Key features |
|---|---|
| **ES5 (2009)** | `strict` mode, JSON, `Array` methods (`map`, `filter`, `reduce`, `forEach`), `Object.defineProperty` |
| **ES6 / ES2015** | `let`/`const`, arrow functions, template literals, destructuring, default/rest/spread, classes, modules, `Promise`, `Map`/`Set`, `Symbol`, iterators/generators, `for...of`, computed properties, shorthand |
| **ES2016** | `Array.prototype.includes`, exponentiation `**` |
| **ES2017** | `async`/`await`, `Object.entries/values`, trailing commas in params, `padStart`/`padEnd` |
| **ES2018** | object spread/rest `{...obj}`, `Promise.finally`, async iteration (`for await`), regex lookbehind, named groups, `s` flag |
| **ES2019** | `Array.flat/flatMap`, `Object.fromEntries`, `String.trimStart/trimEnd`, optional catch binding |
| **ES2020** | optional chaining `?.`, nullish coalescing `??`, `BigInt`, `Promise.allSettled`, dynamic `import()`, `globalThis`, `matchAll` |
| **ES2021** | logical assignment `&&=`, `||=`, `??=`, `replaceAll`, `Promise.any`, numeric separators `1_000_000`, `WeakRef`, `FinalizationRegistry` |
| **ES2022** | class fields & private `#`, static blocks, top-level `await`, `Error.cause`, `Array.at()`, `Object.hasOwn`, regex `d` flag |
| **ES2023** | `Array.findLast/findLastIndex`, `toSorted/toReversed/toSpliced/with` (immutable array methods) |
| **ES2024** | `Object.groupBy`, `Map.groupBy`, `Promise.withResolvers`, `structuredClone`-adjacent improvements, `Atomics.waitAsync` |
| **ES2025** | `Set` methods (`union`, `intersection`, `difference`, `symmetricDifference`, `isSubsetOf`, `isSupersetOf`, `isDisjointFrom`), iterator helpers (`map`, `filter`, `take`, `drop`, `toArray`), `RegExp.escape`, `Promise.try`, JSON modules |

Handy newer syntax:

```javascript
// Optional chaining + nullish coalescing
const city = user?.address?.city ?? "Unknown";

// Logical assignment
a ??= defaultVal;
b ||= fallback;
c &&= condition && value;

// Numeric separators
const million = 1_000_000;

// Immutable array methods (ES2023)
const sorted = [3, 1, 2].toSorted();       // [1, 2, 3] — original unchanged
const item = [1, 2, 3].at(-1);             // 3

// findLast
[1, 2, 3, 4].findLast(x => x % 2 === 0);   // 4

// Set methods (ES2025)
new Set([1, 2]).union(new Set([2, 3]));    // Set {1, 2, 3}
```

---

## 17. Tooling & Ecosystem

### npm basics

```bash
npm init -y                     # create package.json
npm install <pkg>               # runtime dependency
npm install -D <pkg>            # dev dependency
npm install                     # install from package.json
npm uninstall <pkg>
npm run <script>                # run script from package.json
npx <tool>                      # run a package binary without global install
npm outdated
npm update
```

```json
{
  "name": "learning-playwright",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node index.js",
    "test": "playwright test"
  },
  "dependencies": {},
  "devDependencies": {}
}
```

- **Semver**: `MAJOR.MINOR.PATCH` — `^1.2.3` allows minor/patch updates; `~1.2.3` allows patch updates; `1.2.3` exact.
- **`node_modules/`** holds installed packages; **`package-lock.json`** locks exact versions.
- **npx** — runs CLI tools; **`npm ci`** — clean install in CI.

### Common tools

| Category | Tools |
|---|---|
| Linting | ESLint |
| Formatting | Prettier |
| Testing | Jest, Vitest, Mocha, Playwright Test |
| Bundlers / dev servers | Vite, webpack, esbuild, Parcel |
| Runtime / package manager | Node.js, npm, pnpm, yarn, Bun, Deno |
| Debugging | Browser DevTools, VS Code debugger, Node `--inspect` |

### Debugging & checking code quickly

```javascript
console.log("value:", value);
console.table([{ a: 1 }, { a: 2 }]);
console.error("error message");
console.time("loop");
console.timeEnd("loop");
console.trace();
debugger;   // pause in DevTools
```

```bash
node --check file.js      # syntax check
node file.js              # run
node --watch file.js      # auto-restart on changes (Node 18+)
```

### Strict mode

```javascript
"use strict";
// or module code is strict by default
```

Effects: undeclared variable assignment throws, `this` is `undefined` in plain function calls, silent errors become throws, duplicate params disallowed, `delete` on variables throws, `eval` restrictions.

---

## 18. TypeScript Bridge

TypeScript = **JavaScript + static types** — it compiles (transpiles) to plain JavaScript.

```typescript
let a: number = 10;
let name: string = "Pramod";
let isActive: boolean = true;
let value: string | null = null;

function add(x: number, y: number): number {
  return x + y;
}

interface User {
  id: number;
  name: string;
  email?: string;             // optional
  readonly role: string;      // cannot modify
}

type Status = "active" | "inactive";

const user: User = { id: 1, name: "Pramod", role: "admin" };

// Generics
function identity<T>(arg: T): T { return arg; }

// Enums
enum Direction { Up, Down, Left, Right }

// Type narrowing / any / unknown / never
```

- Install: `npm install -D typescript`, run `npx tsc` or `npx tsc --init`.
- Types exist only at **compile time** — erased in the emitted JS.
- Benefits: catches bugs early, better autocomplete, safer refactors.
- Next: **Playwright with TypeScript** — use TS for tests, fixtures, page objects.

---

## 19. Interview Questions & Output Puzzles

### Q1. Is JavaScript compiled or interpreted?
JavaScript is primarily an **interpreted (runtime) language** that uses **JIT (Just-In-Time) compilation** internally for performance. Code is parsed, executed as bytecode (e.g., V8's Ignition), and hot paths are optimized to machine code (TurboFan).

### Q2. What is the difference between `var`, `let`, and `const`?
`var` — function-scoped, hoisted → `undefined`, redeclarable. `let`/`const` — block-scoped, hoisted but in TDZ, not redeclarable. `const` — cannot be reassigned (but objects/arrays can be mutated).

### Q3. What is hoisting?
Declarations are moved to the top of their scope during the creation phase. `var` → `undefined`; function declarations → fully available; `let`/`const`/`class` → stay in **Temporal Dead Zone** until evaluated.

### Q4. `==` vs `===`?
`==` loose equality performs type coercion; `===` strict equality compares type and value without coercion. Always prefer `===`.

### Q5. What are falsy values?
`false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`. Everything else is truthy.

### Q6. What is a closure?
A function that remembers variables from its lexical scope even after the outer function has returned. Used for data privacy, function factories, memoization. Example: counter function.

### Q7. `null` vs `undefined`?
`undefined` = declared but not assigned (default). `null` = explicit empty value. `typeof undefined` = `"undefined"`, `typeof null` = `"object"`. `null == undefined` → true; `null === undefined` → false.

### Q8. `this` in arrow vs regular functions?
Arrow functions **do not have their own `this`** — they capture `this` lexically from the enclosing scope. Regular functions get `this` based on call site (object method, `new`, call/apply/bind, or global/undefined).

### Q9. Explain the prototype chain.
Each object links to a prototype object. Property lookup walks: object → its prototype → prototype's prototype → `Object.prototype` → `null`. Classes and `Object.create` are built on this.

### Q10. What is the event loop?
JS is single-threaded: sync code runs on the call stack; async callbacks go through Web APIs (browser) / libuv (Node). When the stack is empty, microtasks (Promises) run first, then one macrotask (`setTimeout`, I/O). Repeats.

### Q11. What are microtasks vs macrotasks?
Microtasks: Promise callbacks, `queueMicrotask`, `MutationObserver`. Macrotasks: `setTimeout`, `setInterval`, I/O, UI events. All microtasks are drained before the next macrotask.

### Q12. Promise combinators?
`Promise.all` (all fulfill / fail-fast), `Promise.allSettled` (all settle), `Promise.race` (first settled), `Promise.any` (first fulfilled).

### Q13. `map` vs `forEach`?
`map` returns a new array with transformed items; `forEach` returns `undefined` and is for side effects. `forEach` cannot `break`.

### Q14. Shallow vs deep copy?
Shallow copy copies only top-level references (nested objects shared): `{...obj}`, `Object.assign`, `slice`. Deep copy clones everything recursively: `structuredClone`, JSON round-trip (limited).

### Q15. `typeof null`?
`"object"` — a historical bug kept for backward compatibility.

### Q16. `NaN === NaN`?
`false`. Use `Number.isNaN(x)` or `Object.is(NaN, NaN)` (true).

### Q17. What is TDZ?
Temporal Dead Zone — the period from block start until a `let`/`const`/`class` declaration is evaluated, during which accessing it throws `ReferenceError`.

### Q18. What is strict mode?
Opt-in stricter parsing/execution: no accidental globals, `this` is `undefined` in plain calls, silent errors throw, disallows duplicate params.

### Q19. Synchronous vs asynchronous code?
Sync blocks until complete; async schedules work and continues (`Promise`, `async/await`). Example: `fetch` returns a Promise; `await` pauses the function (not the whole program).

### Q20. Common output puzzle

```javascript
console.log("start");

setTimeout(() => console.log("timeout"), 0);

Promise.resolve()
  .then(() => console.log("promise 1"))
  .then(() => console.log("promise 2"));

console.log("end");

/* Output:
start
end
promise 1
promise 2
timeout
*/
```

```javascript
console.log(a);   // undefined
var a = 1;

// console.log(b); // ReferenceError (TDZ)
let b = 2;

// hoisted function
greet();          // "hi"
function greet() { console.log("hi"); }

// var + function expression
// bye();          // TypeError: bye is not a function
var bye = function () { console.log("bye"); };
```

---

## 20. JavaScript for Playwright (Quick Map)

| JS concept | Where it shows up in Playwright |
|---|---|
| `async/await` + Promises | Every Playwright action (`await page.click()`, `await page.goto()`) |
| Arrow functions / callbacks | Locators, `expect.poll`, `page.on("console", ...)` |
| `const` + destructuring | Fixtures: `async ({ page }) => {}` |
| Template literals | Dynamic selectors: ``page.locator(`text=${user}`)`` |
| Objects & arrays | Page objects, test data, `Object.entries` for data-driven tests |
| Closures | Page Object factories, helper functions, beforeEach setup |
| Classes & modules | POM classes, base classes, `export` test files |
| Error handling | `try/catch`, `expect().toThrow()`, retries, timeouts |
| `Promise.all` | Parallel browser contexts / pages |
| `Map` / `Set` | Test data deduplication, result tracking |

---

## References

All reference files live in the `Notes` folder:

| File | What it contains |
|---|---|
| [JavaScriptBasics.txt](JavaScriptBasics.txt) | Raw basics notes: what is JS, Java vs JS, JS vs TS, compiled vs interpreted, V8, Node.js, setup |
| [TrainerNotes.docx](TrainerNotes.docx) | Trainer's course notes & roadmap, JS basics, prompt engineering reference |
| [HTML-CSS-JS.png](HTML-CSS-JS.png) | Roles of HTML, CSS, JavaScript |
| [JSvsTSAnlogy.png](JSvsTSAnlogy.png) | JavaScript vs TypeScript analogy |
| [InterpretationvsCompilation.png](InterpretationvsCompilation.png) | Compiled vs interpreted languages |
| [JS-Interepretaion-Compilation.png](JS-Interepretaion-Compilation.png) | How JS is interpreted + compiled (JIT) |
| [JavaScript-Websites.png](JavaScript-Websites.png) | Where JavaScript is used on the web |
| [V8Engine.png](V8Engine.png) | V8 engine overview |
| [V8EngineUnderstand.png](V8EngineUnderstand.png) | Understanding how V8 works |
| [NonBlockingIO.png](NonBlockingIO.png) | Node.js non-blocking I/O |
| [JavascriptNotes.md](JavascriptNotes.md) | This file |

External:
- MDN Web Docs — JavaScript: <https://developer.mozilla.org/en-US/docs/Web/JavaScript>
- Node.js: <https://nodejs.org/>
- V8: <https://v8.dev/>
- ECMAScript spec: <https://tc39.es/ecma262/>
