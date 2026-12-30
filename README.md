# LearningPlaywright4x

A hands-on learning repository for Playwright — a modern end-to-end testing framework for web applications.

## Topics Covered

- **JavaScript Basics** — Fundamentals of JavaScript, V8 Engine, and Node.js
- **Playwright Automation** — End-to-end testing with Playwright
- **Web Testing Concepts** — Selectors, assertions, and test strategies

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/Cheeras/LearningPlaywright4x.git
   ```
2. Make sure Node.js is installed (`node -v`)
3. Run the first script:
   ```bash
   node chapter_01_Basics/01_Helloworld.js
   ```

Playwright setup and test examples will be added as the learning progresses.

## Project Structure

### Root

- `README.md` — This file (project overview, structure, and quick-start guide)

### `chapter_01_Basics/` — Basic concepts and setup

| File | Description |
|---|---|
| `01_Helloworld.js` | First Node.js hello world script |
| `02_let_concept.js` | JavaScript `let` variable and function examples |

### `chapter_02_JavaScript/` — JavaScript fundamentals (placeholder, coming soon)

- `.gitkeep` — Placeholder file to preserve the folder in Git

### `chapter_03_Identifier/` — JavaScript identifiers, naming rules, and conventions

| File | Description |
|---|---|
| `03_Identifier_rules.js` | Identifier rules (allowed characters, case sensitivity) |
| `04_Identifier_Rules_Part2.js` | Naming conventions (camelCase, PascalCase, snake_case, etc.) |
| `05_Comments.js` | Comment syntax and best practices in JavaScript |
| `06_Identifier_IQ.js` | Interview questions on identifiers |

### `chapter_04_Literal/` — JavaScript literals and data types

| File | Description |
|---|---|
| `07_Literal.js` | String literals and template literals |
| `08_null_undefined.js` | Null vs undefined comparison |
| `09_Null_IQ.js` | Null interview questions |
| `10_Literal.js` | Literal concepts and examples |
| `11_Number.js` | Number literals and methods |
| `12_Number_Part2.js` | Number methods continued |

### `chapter_05_Operator/` — JavaScript operators

| File | Description |
|---|---|
| `13_DataType.js` | Data type detection |
| `14_Assignment_Operator.js` | Assignment operators (=, +=, -=, etc.) |
| `15_Arithmetic_Operator.js` | Arithmetic operators (+, -, *, /, %, **) |
| `16_Comparision_Operator.js` | Comparison operators (==, ===, !=, !==, >, <, etc.) |
| `17_Logical_Operator.js` | Logical operators (&&, \|\|, !) |
| `18_Confusing_Comparision.js` | Tricky comparison cases |
| `19_Confusing_Comparision_Part2.js` | More tricky comparison cases |
| `20_Questions.js` | Operator practice questions |
| `21_String_Operator.js` | String concatenation operator |
| `22_Ternary_Op.js` | Ternary operator basics |
| `23_IQ.js` to `27_IQ5.js` | Interview questions on operators |
| `28_Nested_Ternary_Op.js` | Nested ternary operator (discount, ticket pricing) |
| `29_Nested_Ternary_Op_Part2.js` | Nested ternary (ATM, grade, experience level) |
| `30_IQ_NestedTernary.js` | HTTP status code categorization with nested ternary |
| `31_IQ_NestedTernary_Part2.js` | Temperature feel categorization with nested ternary |
| `32_Type_Of_Operator.js` | `typeof` operator and its quirks |
| `Datatypes_In_JavaScript.png` | Visual chart of JavaScript data types |
| `Operators_Int_String_using_let.png` | Visual guide to operators with `let` |

### `Notes/` — Study notes, reference material, and visual aids

| File | Description |
|---|---|
| `01_Identifier_Rules.md` | JavaScript identifier rules, naming conventions, and best practices |
| `02_Keyword_Notes.md` | Complete JavaScript keywords reference with comparison table |
| `Commands_Windows.md` | VS Code keyboard shortcuts and CLI commands for Windows |
| `Commands_Mac.md` | VS Code keyboard shortcuts and CLI commands for Mac |
| `JavaScriptBasics.txt` | Comprehensive JavaScript fundamentals notes |
| `JavaScriptBasic.md` | JavaScript basics in Markdown format |
| `JavascriptNotes.md` | Additional JavaScript notes and concepts |
| `SourceCode_ByteCode_BinaryCode_IQ.md` | Source code vs bytecode vs binary code |
| `TrainerNotes.docx` | Trainer's reference document |

#### Visual Aids

| File | Description |
|---|---|
| `01-JavaScript-Websites.png` | Websites that use JavaScript |
| `02-JS-Interepretaion-Compilation.png` | Interpretation vs compilation in JS |
| `03-InterpretationvsCompilation.png` | Interpretation vs compilation comparison |
| `04-HTML-CSS-JS.png` | HTML, CSS, JS relationship diagram |
| `05-V8Engine.png` | V8 Engine architecture overview |
| `06-V8EngineUnderstand.png` | How the V8 engine works |
| `07-JSvsTSAnlogy.png` | JavaScript vs TypeScript analogy |
| `08-NonBlockingIO.png` | Non-blocking I/O concept diagram |
| `ASTTree.png` | Abstract Syntax Tree visualization |
| `JS-V8-engine works.jpg` | V8 engine workings illustration |

### `Task/` — Practice tasks and exercises

| File | Description |
|---|---|
| `Task-Day1.txt` | Day 1 tasks (Hello World, user input, table printing) |
| `Task-Day2.txt` | Day 2 tasks |
| `Task-Day3.txt` | Day 3 tasks |
| `Task-Day4.txt` | Day 4 tasks (Hello World, user input, table print) |

### `.commandcode/` — Editor configuration

| File | Description |
|---|---|
| `taste/taste.md` | Editor taste configuration (empty) |

## Concept Explanation Prompt

Use this prompt to turn any question into a study note in `Notes/`:

```text
When I ask a question about a concept, create a Markdown study note in the `Notes` folder explaining it.

Rules:
- Filename: `<Concept>_IQ.md` (or `<Concept>.md` if more appropriate); don't overwrite existing files.
- Check `Notes/` first to match existing style and naming.
- Structure: short definition, comparison table where useful, a concrete example (use code from this repo if relevant), a simple text flow diagram, and "Interview one-liners".
- Keep it concise and accurate; verify technical details by running commands if possible.
- After saving, reply with the saved file path and a brief summary.
```

## Table-Driven Comparison Prompt

Use this prompt when you want a concept broken down into a structured table view with clear comparison columns, an example walkthrough, and a pipeline diagram:

```text
Explain [YOUR CONCEPT] in a table view with clear comparison columns. Use a simple code/file example to walk through each layer. Save it as a .md file inside the Notes folder. Follow the same visual style of SourceCode_ByteCode_BinaryCode_IQ.md — breakdown table, example walkthrough, pipeline diagram.
```
