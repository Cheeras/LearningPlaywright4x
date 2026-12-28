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

- `chapter_01_Basics/` — Basic concepts and setup
  - `01_Helloworld.js` — First Node.js hello world script
  - `02_let_concept.js` — JavaScript `let` variable and function examples
- `chapter_02_JavaScript/` — JavaScript fundamentals
- `chapter_03_Identifier/` — JavaScript identifiers, naming rules, and conventions
  - `03_Identifier_rules.js` — Identifier rules (allowed characters, case sensitivity)
  - `04_Identifier_Rules_Part2.js` — Naming conventions (camelCase, PascalCase, snake_case, etc.)
- `Notes/` — Study notes, reference material, and visual aids
  - `SourceCode_ByteCode_BinaryCode_IQ.md` — Source code vs bytecode vs binary code
  - `01_Identifier_Rules.md` — JavaScript identifier rules, naming conventions, and best practices
  - `02_Keyword_Notes.md` — Complete JavaScript keywords reference with comparison table
  - `Commands_Windows.md` — VS Code keyboard shortcuts and CLI commands for Windows
  - `Commands_Mac.md` — VS Code keyboard shortcuts and CLI commands for Mac
- `Task/` — Practice tasks and exercises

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
