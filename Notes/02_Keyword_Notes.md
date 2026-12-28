# JavaScript Keywords — Complete Reference (Interview Q&A)

Example file: `chapter_02_JavaScript/keywords_demo.js`

```js
// Declaration keywords
let name = "Shankar";
const PI = 3.14;
var oldWay = "avoid";

// Control-flow keywords
if (name === "Shankar") {
  console.log("Hello");
} else {
  console.log("Bye");
}

// Loop keywords
for (let i = 0; i < 3; i++) {
  console.log(i);
}
```

## Comparison Table — Keyword Categories

| Category | Keywords | Purpose | Can be reassigned? | Hoisted? | Scoping | Example |
|---|---|---|---|---|---|---|
| **Declaration** | `var`, `let`, `const` | Declare variables/constants | `var`/`let` ✅, `const` ❌ | `var` ✅ (undefined), `let`/`const` ✅ (TDZ) | `var` = function, `let`/`const` = block | `let x = 10;` |
| **Function & Class** | `function`, `return`, `class`, `extends`, `super`, `yield`, `async`, `await`, `static`, `get`, `set` | Define functions, classes, generators, async code | — | `function` ✅ hoisted, `class` ❌ (TDZ) | Block / module | `function greet() { return "Hi"; }` |
| **Control Flow** | `if`, `else`, `switch`, `case`, `default`, `break`, `continue`, `do`, `while`, `for`, `in`, `of` | Branching and looping logic | — | — | Current block | `if (a > b) { ... }` |
| **Error Handling** | `try`, `catch`, `finally`, `throw` | Handle and throw exceptions | — | — | Block | `try { risky(); } catch (e) { ... }` |
| **Object / Operators** | `new`, `this`, `delete`, `typeof`, `instanceof`, `void`, `in`, `with` | Object creation, type checking, deletion | — | — | Expression context | `typeof 42 === "number"` |
| **Module System** | `import`, `export`, `from`, `as`, `default`, `*` | Share code across files | — | — | Module scope | `import fs from "fs";` |
| **Reserved (strict)** | `implements`, `interface`, `package`, `private`, `protected`, `public`, `static` | Reserved for future use (in strict mode) | — | — | — | Not usable yet |
| **Literals / Globals** | `true`, `false`, `null`, `undefined`, `NaN`, `Infinity` | Built-in primitive values & special numbers | — | — | Global | `let a = null;` |

## Walkthrough — What each declaration keyword does

```js
// 1. var — function-scoped, hoisted with undefined
console.log(a); // undefined (hoisted, not an error!)
var a = 5;

// 2. let — block-scoped, hoisted but in Temporal Dead Zone (TDZ)
// console.log(b); // ❌ ReferenceError: Cannot access before initialization
let b = 10;

// 3. const — block-scoped, TDZ, cannot be reassigned
const c = 15;
// c = 20; // ❌ TypeError: Assignment to constant variable

// 4. function — fully hoisted, can be called before definition
greet(); // "Hello!"
function greet() {
  console.log("Hello!");
}

// 5. class — hoisted but in TDZ, NOT callable before definition
// new Person(); // ❌ ReferenceError
class Person {
  constructor(name) {
    this.name = name;
  }
}
```

## Pipeline — How the engine processes keywords

```text
Source Code (.js)          Parser / Lexer           Execution Context
─────────────────    ──────────────────────    ─────────────────────
  var x = 10;    →    Tokenizes keywords:    →   Allocates "x" in
  let y = 20;         [Keyword: var]              VariableEnvironment
  const z = 30;       [Keyword: let]          →   Allocates "y" in
                      [Keyword: const]            LexicalEnvironment (TDZ)
                      [Identifier: x,y,z]     →   Allocates "z" in
                      [Punctuator: =, ;]          LexicalEnvironment (TDZ)
```

- `var` goes into **VariableEnvironment** → hoisted with `undefined`, attached to the nearest function scope.
- `let` / `const` go into **LexicalEnvironment** → hoisted but in **Temporal Dead Zone** until the actual declaration line runs.
- `function` declarations go into **VariableEnvironment** and are fully hoisted (body included).
- `class` declarations go into **LexicalEnvironment** (TDZ) — you cannot use a class before its definition.

## Interview one-liners

- **`var`** = function-scoped, hoisted as `undefined`, can redeclare; avoid in modern JS.
- **`let`** = block-scoped, hoisted in TDZ, cannot redeclare in the same scope.
- **`const`** = block-scoped, hoisted in TDZ, cannot reassign (but object properties can still change).
- **`function`** = fully hoisted (callable before definition).
- **`class`** = hoisted in TDZ, not callable before definition.
- **`import`/`export`** = static module keywords, resolved at parse time (before the code runs).
- **`async`/`await`** = syntactic sugar over Promises; `await` can only be used inside an `async` function.
- **`yield`** = pauses a generator function; can only be used inside a `function*`.
- **`throw`/`try`/`catch`/`finally`** = the complete error-handling mechanism; `finally` always runs even if `catch` rethrows.
- **`typeof`** = returns a string (`"number"`, `"string"`, `"undefined"`, etc.); `typeof null === "object"` (historical bug).
- **`instanceof`** = checks whether an object is in a prototype chain of a constructor.
- **`delete`** = removes a property from an object (does NOT delete variables — `delete x` fails in strict mode).
- **`debugger`** = invokes any available debugging functionality (breakpoint).
- **`void`** = evaluates an expression and returns `undefined` (`void 0` === `undefined`).
- **`new`** = creates an instance of a user-defined object type or one of the built-in object types.
- **`this`** = refers to the execution context (global, object, class instance, or `undefined` in strict-mode functions).