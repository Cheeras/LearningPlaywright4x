# JavaScript Basics

## What is JavaScript?

**JavaScript** is a high-level, interpreted programming language primarily used to make web pages interactive. It runs on the client side (in the browser) and allows developers to:

- Manipulate HTML and CSS (DOM manipulation)
- Handle user events (clicks, keypresses, form submissions)
- Make asynchronous requests (AJAX / Fetch API)
- Build full applications (both frontend and backend)

JavaScript follows the **ECMAScript** specification and is one of the three core technologies of the web alongside HTML and CSS.

---

## What is the V8 Engine?

**V8** is Google's open-source, high-performance JavaScript engine written in C++. It compiles JavaScript directly to native machine code before executing it, rather than interpreting it line-by-line.

Key facts about V8:

- Developed by Google for the **Chrome** browser
- Written in C++
- Compiles JavaScript to native machine code using **Just-In-Time (JIT)** compilation
- Manages memory through garbage collection
- Designed for speed and efficiency

---

## Where does V8 sit inside browsers?

The V8 engine sits inside the **browser's rendering engine** as its JavaScript execution core. Here's how it fits:

```
┌─────────────────────────────────────────────┐
│                  Browser                     │
│  ┌─────────────────────────────────────┐    │
│  │        Rendering Engine             │    │
│  │  (e.g., Blink in Chrome)            │    │
│  │                                     │    │
│  │  ┌──────────────────────────────┐   │    │
│  │  │       V8 Engine              │   │    │
│  │  │  (JavaScript Engine)         │   │    │
│  │  └──────────────────────────────┘   │    │
│  └─────────────────────────────────────┘    │
└─────────────────────────────────────────────┘
```

In Chrome, V8 works alongside **Blink** (the rendering engine). Blink handles HTML/CSS parsing and rendering, while V8 handles all JavaScript execution.

---

## What is Node.js? How did it come out?

**Node.js** is an open-source, cross-platform runtime environment that allows JavaScript to run **outside the browser** — on servers, desktops, or IoT devices.

### How it came about:

In 2009, **Ryan Dahl** took the V8 JavaScript engine and **pulled it out of the Chrome browser**, wrapping it with additional capabilities:

- File system access (`fs` module)
- Networking (HTTP, TCP, UDP)
- Operating system utilities (`os`, `path` modules)
- A built-in package manager (`npm`)

```
┌──────────────────┐          ┌──────────────────────┐
│    Browser       │          │     Node.js          │
│  ┌────────────┐  │          │  ┌────────────────┐  │
│  │   V8       │  │  Pulled  │  │      V8        │  │
│  │  Engine    │──┼──────────┼─▶│    Engine       │  │
│  └────────────┘  │          │  └────────────────┘  │
│                  │          │  ┌────────────────┐  │
│  + Browser APIs  │          │  │  Node APIs     │  │
│  (DOM, window)   │          │  │  (fs, http,    │  │
│                  │          │  │   path, os)     │  │
└──────────────────┘          │  └────────────────┘  │
                              └──────────────────────┘
```

This meant developers could now use JavaScript for **server-side programming** — something previously only possible with languages like PHP, Python, Ruby, or Java.

---

## Features of Node.js

| Feature                               | Description                                                                                                                            |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **Asynchronous & Event-Driven** | All I/O operations are non-blocking. Node uses an event loop to handle multiple requests without waiting for any single one to finish. |
| **Single-Threaded**             | Uses a single thread with event looping to handle thousands of concurrent connections efficiently.                                     |
| **Fast Execution**              | Built on V8, which compiles JavaScript to native machine code for high performance.                                                    |
| **NPM (Node Package Manager)**  | The largest ecosystem of open-source libraries. Over 2 million packages available.                                                     |
| **Cross-Platform**              | Runs on Windows, macOS, and Linux.                                                                                                     |
| **Scalable**                    | Ideal for building scalable network applications like real-time chat, APIs, and streaming services.                                    |
| **Streams**                     | Handles data streams (files, HTTP requests) efficiently without loading everything into memory at once.                                |
| **No Buffering**                | Node.js applications never buffer data; they output data in chunks.                                                                    |

---

## How to Set Up Node.js

### Windows

1. Go to [https://nodejs.org](https://nodejs.org)
2. Download the **LTS (Long Term Support)** installer for Windows
3. Run the downloaded `.msi` installer
4. Follow the setup wizard (default settings are fine)
5. **Verify installation** by opening Command Prompt or PowerShell:

```bash
node --version
npm --version
```

You should see version numbers like `v20.x.x` and `10.x.x`.

### macOS

#### Option 1: Download from Website

1. Go to [https://nodejs.org](https://nodejs.org)
2. Download the **LTS** installer for macOS
3. Run the downloaded `.pkg` file and follow the instructions
4. Verify installation:

```bash
node --version
npm --version
```

#### Option 2: Using Homebrew (recommended)

1. Install Homebrew if not already installed:

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

2. Install Node.js via Homebrew:

```bash
brew install node
```

3. Verify installation:

```bash
node --version
npm --version
```

---

### Test Your Installation

Create a file called `hello.js` with the following content:

```javascript
console.log("Hello, Node.js!");
```

Run it:

```bash
node hello.js
```

Output:

```
Hello, Node.js!
```
