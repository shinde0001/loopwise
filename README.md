# Loopwise

**Learn programming by understanding it, not by clicking Next.**

Loopwise is a learning platform for C, C++, Python, Bash and Rust. It is made for people who have never written code: graduates, career changers and curious adults. Every lesson shows what the computer really does, lets you predict before you run, and checks your own code with real tests.

---

## Courses

| Language | Beginner | Intermediate | Advanced | AI & Real Work | Projects and challenges |
|---|---|---|---|---|---|
| **C** | 41 lessons | 36 lessons | 31 lessons | 35 lessons | 19 |
| **C++** | 41 lessons | 37 lessons | 36 lessons | *planned* | 18 |
| **Python** | 42 lessons | 38 lessons | 31 lessons | *planned* | 22 |
| **Bash** | 33 lessons | 33 lessons | 23 lessons | *planned* | 21 |
| **Rust** | 40 lessons | 36 lessons | 30 lessons | *planned* | 11 |

**563 lessons** in total. Every example, answer and exercise is run and checked automatically.

### AI & Real Work

A 4th level for every language: machine learning from raw data to a working program, with the work before, during and after training explained in full.

- **C is finished:** 35 lessons and 2 projects. A small neural network built from nothing but numbers, arrays and loops, from the first neuron to saving, testing, fairness and how models like ChatGPT work.
- **C++, Python, Rust and Bash:** the topics are on the site; the lessons are not written yet. See [content/plans/ai.md](content/plans/ai.md).

---

## How a lesson works

Every lesson follows the same ten steps, so learners always know where they are:

| Step | What happens |
|---|---|
| 1. The problem | A real situation from work that needs the new idea |
| 2. The idea | The idea in plain words, ending with "the idea in three lines" |
| 3. Look inside | A visual lab that shows memory, values and steps as the program runs |
| 4. Read it | Read real code and explain what it does |
| 5. Predict it | Say what the program will print before running it |
| 6. Write it | Write code yourself in the editor |
| 7. Solve it | A small task with real tests |
| 8. Use it well | Good habits, and the mistakes nearly everyone makes |
| 9. Prove it | A short quiz that unlocks the next lesson |
| 10. What comes next | How this idea connects to the next one |

### Features

- **Real code, run safely:** programs compile and run on the server inside a sandbox (bubblewrap).
- **Step-through visualizer:** watch variables and memory change one line at a time.
- **Errors explained:** compiler and runtime errors are translated into plain words.
- **Projects:** multi-stage projects at the end of each module, checked by tests.
- **Spaced review:** a review page brings back what you are about to forget.
- **Playground:** a free editor for every language.
- **Progress:** saved automatically; optional accounts for several users.
- **Optional AI tutor:** hints, explanations and extra exercises with your own Gemini key.
- **Accessible:** keyboard friendly, light and dark mode, adjustable text size, fits phones.

---

## Getting started

### Requirements

- Linux with a systemd user session
- Node.js 20.9 or newer
- `gcc`, `g++`, `gdb`, `python3`, `bash`
- `bwrap` (bubblewrap), for the sandbox
- `libsqlite3-dev`, the SQLite headers
- `shellcheck` (Bash lessons) and `jq` (one Bash lesson)
- Rust through rustup (`rustc`), for the Rust course

### Install and run

```bash
npm install
npm run dev
```

Open http://127.0.0.1:3000. There is no sign-in by default, and progress is saved on this computer in `data/`.

To let several people use it with their own accounts:

```bash
LOOPWISE_ACCOUNTS=1 npm run dev
```

### The AI tutor (optional)

Each learner can add their own free Gemini key in **Settings**. The key stays in the browser: the server passes it on with each request, and never stores or logs it. Without a key, everything else works.

---

## Quality checks

| Command | What it proves |
|---|---|
| `npm test` | The runner is safe, the visualizer shows true values, and errors are explained correctly |
| `npm run check:content` | Every example compiles and prints what the lesson says, every answer is right, and every exercise can be solved |
| `npm run test:e2e` | A learner can complete every lesson in a real browser, and every page fits a phone and passes accessibility rules |
| `npm run typecheck` | The TypeScript code has no type errors |

Tips:
- To check only some lessons: `npm run check:content -- for-loops arrays`
- On a machine with little memory: `E2E_JOBS=1 npm run test:e2e`

---

## Project structure

```
content/
  <language>/<level>/<lesson>/   lesson.mdx (text), lesson.yaml (questions, exercises), code files
  <language>/<level>/tasks/      projects and logic challenges
  maps/                          the order of modules and lessons for each course
  plans/                         plans for upcoming courses
  AUTHORING.md                   the rules for writing lessons
src/
  app/                           pages (Next.js App Router)
  components/                    the editor, visualizer and interactive labs
  lib/runner/                    the sandboxed code runner
  lib/content/                   loading, grading and checking lessons
  lib/diagnostics/               plain-word explanations of errors
scripts/                         content checker and browser test runner
tests/                           unit tests and browser tests
```

### Tech stack

Next.js · React · TypeScript · CodeMirror · MDX · SQLite (better-sqlite3, Drizzle) · Better Auth · Vitest · Playwright · bubblewrap

---

## Writing a lesson

1. Read [content/AUTHORING.md](content/AUTHORING.md). It has a section for each language.
2. Copy an existing lesson, for example `content/c/beginner/for-loops`.
3. Write the text in `lesson.mdx`, and the questions and exercises in `lesson.yaml`. Put programs in their own files.
4. Add the lesson to the course map in `content/maps/`.
5. Run `npm run check:content -- <lesson-id>` until it reports 0 problems.

---

## Before running it on the internet

The code runner is built for a single computer that you trust. A public deployment needs:

- the runner on a separate, strongly isolated machine (implement `Runner` in `src/lib/runner/types.ts`)
- rate limits and email verification
- backups
- a supported Node.js version
