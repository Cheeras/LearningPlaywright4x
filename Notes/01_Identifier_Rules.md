# JavaScript Identifier Rules (Interview Q&A)

Example files:
- `chapter_03_Identifier/03_Identifier_rules.js`
- `chapter_03_Identifier/04_Identifier_Rules_Part2.js`

```js
var $ = 20;       // ✅ valid — starts with $
var _ = 39;       // ✅ valid — starts with _
var ab123 = 40;   // ✅ valid — digits after first char
// var 23 = 45;   // ❌ invalid — starts with digit
var Name = "A";
var name = "b";   // ✅ valid — case-sensitive, different from Name
// var che sa = "x"; // ❌ invalid — contains space
```

## Comparison Table — Valid vs Invalid Identifiers

| Rule | Valid Example | Invalid Example | Explanation |
|---|---|---|---|
| **Must begin with a letter, `_`, or `$`** | `var name = "Shankar"` | `var 23 = 45` | Cannot start with a digit |
| **Subsequent chars can include digits** | `var ab123 = 40` | `var 123ab = 40` | Digits allowed after the first character only |
| **Cannot be a reserved keyword** | `var user = "A"` | `var let = 10` | `let`, `if`, `class`, etc. are reserved |
| **Case-sensitive** | `var Name` vs `var name` | — | `Name` and `name` are two different variables |
| **No spaces or hyphens** | `var user_name = "A"` | `var user name = "A"` | Only `_` and `$` special characters allowed |
| **No special characters (except `_` and `$`)** | `var $price = 10` | `var @price = 10` | `@`, `#`, `%`, `^`, `&`, `*` etc. are not allowed |
| **Unicode letters allowed** | `var 名前 = "Taro"` | — | JS supports Unicode escape sequences in identifiers |

## Walkthrough — Identifier rules in action

```js
// =============================================
// Rule 1: Must begin with letter, _, or $
// =============================================
var a = 10;       // ✅ letter
var $ = 20;       // ✅ dollar sign
var _ = 39;       // ✅ underscore
// var 23 = 45;   // ❌ SyntaxError: Unexpected number

// =============================================
// Rule 2: Subsequent chars can include digits
// =============================================
var ab123 = 40;   // ✅ digits after first char
var pp = 35;      // ✅ letters only

// =============================================
// Rule 3: Cannot be a reserved keyword
// =============================================
// var let = 10;  // ❌ SyntaxError: Unexpected strict mode reserved word
// var if = 5;    // ❌ SyntaxError: Unexpected token 'if'
// var class = 1; // ❌ SyntaxError: Unexpected token 'class'

// =============================================
// Rule 4: Case-sensitive
// =============================================
var Name = "Shankar";
var name = "Sagar";
console.log(Name); // "Shankar"
console.log(name); // "Sagar"
// Both are completely different variables!

// =============================================
// Rule 5: No spaces or hyphens
// =============================================
// var che sa = "Greet";  // ❌ SyntaxError
var ch_sh = "Hello";      // ✅ underscore is fine

// =============================================
// Rule 6: Only _ and $ as special characters
// =============================================
var sha_che = "hello";    // ✅ underscore
var pramod$dutta = "hello"; // ✅ dollar sign
// var pramod@dutta = "hello"; // ❌ SyntaxError
```

## Naming Conventions (Best Practices)

| Convention | Pattern | Used For | Example |
|---|---|---|---|
| **camelCase** | `firstSecondThird` | Variables, functions, object properties | `let userName = "Shankar"` |
| **PascalCase** | `FirstSecondThird` | Classes, constructors, React components | `class UserProfile { }` |
| **snake_case** | `first_second_third` | Rare in JS; sometimes for config keys | `let user_name = "Shankar"` |
| **SCREAMING_SNAKE_CASE** | `FIRST_SECOND_THIRD` | Constants (compile-time known values) | `const MAX_SIZE = 100` |
| **Hungarian Notation** | `typePrefix + Name` | Older style; prefix indicates type | `strName`, `bActive`, `nCount` |

## Pipeline — How the engine validates an identifier

```text
Source Code:  var  firstName = "Shankar"
                    ↓
          Lexer / Tokenizer
                    ↓
    ┌──────────────────────────────┐
    │ Token 1: Keyword (var)       │
    │ Token 2: Identifier (firstName) ← validated against rules
    │ Token 3: Punctuator (=)      │
    │ Token 4: String ("Shankar")  │
    │ Token 5: Punctuator (;)      │
    └──────────────────────────────┘
                    ↓
          Parser checks:
          • Starts with letter/_/$?  ✅ f
          • Contains only allowed chars? ✅
          • Not a reserved keyword? ✅
          • Not a duplicate in scope? ✅
                    ↓
          AST Node: VariableDeclarator
                    ↓
          Execution: allocates firstName in memory
```

## Interview one-liners

- **Identifier** = the name given to a variable, function, class, or property.
- **Must start with** a letter (`a-z`, `A-Z`), underscore (`_`), or dollar sign (`$`).
- **Can contain** letters, digits, `_`, `$`, and Unicode characters after the first char.
- **Cannot start with** a digit.
- **Cannot be** a reserved keyword (`let`, `if`, `class`, `return`, etc.).
- **Case-sensitive** — `Name` and `name` are two different identifiers.
- **No spaces, hyphens, or special characters** — only `_` and `$` are allowed as non-alphanumeric.
- **Hungarian Notation** (`strName`, `bActive`) is an older convention; modern JS prefers camelCase.
- **camelCase** is the standard for variables and functions in JavaScript.
- **PascalCase** is the standard for classes and constructor functions.
- **SCREAMING_SNAKE_CASE** is used for constants whose value never changes.