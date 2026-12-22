# Loopwise

A place to learn C, C++, Python and Bash by understanding, not by clicking Next.

**Ready now:**

| Course | Lessons | Projects | Logic challenges |
|---|---|---|---|
| C Beginner, Intermediate, Advanced | 41 · 35 · 31 | 12 | 5 |
| Python Beginner, Intermediate | 42 · 38 | 8 | 10 |
| Bash Beginner, Intermediate | 33 · 33 | 8 | 10 |
| C++ Beginner | 41 | 4 | 5 |

C++ Intermediate and every other level have a plan, but no lessons yet.

## Start

```
npm install
npm run dev
```

Open http://127.0.0.1:3000 and start learning. There is no sign-in: your progress is saved on this computer, in `data/`.

To let several people use it with their own accounts, start it with `LOOPWISE_ACCOUNTS=1 npm run dev`.

You need Linux with Node 20.9 or newer, `gcc`, `g++`, `gdb`, `python3`, `bash`, `shellcheck` (to check Bash lessons), `jq` (one Bash lesson), `bwrap` (bubblewrap), the SQLite headers (`libsqlite3-dev`) and a systemd user session.

## The AI teacher

It is optional. Each student adds their own free Gemini key in Settings. The key stays in that browser: the server passes it on with each request, and never saves or logs it. With a key there are hints, explanations, feedback on your own words, and extra exercises that are shown only after they have passed their own tests. Without a key, everything else works.

## Check that all is well

| Command | What it proves |
|---|---|
| `npm test` | Code runs safely, the visualizer shows true values, mistakes are explained correctly |
| `npm run check:content` | Every example compiles and prints what the lesson says, every answer is right, every exercise can be solved |
| `npm run test:e2e` | A student can complete every lesson in a real browser. Every page fits a phone and passes the accessibility rules |

The browser tests run three at a time. With little memory, use `E2E_JOBS=1 npm run test:e2e`. To check only some lessons: `npm run check:content -- for-loops arrays`.

## Write a lesson

Read `content/AUTHORING.md` (it has a section for each language), then copy `content/c/beginner/for-loops`. Text is in `lesson.mdx`, questions and exercises are in `lesson.yaml`, and programs are in their own files. The lesson must be listed in `content/maps`. Then run `npm run check:content`.

## Before this goes on the internet

The code runner is made for one computer that you trust. A public site needs the runner on a separate, strongly isolated machine (implement `Runner` in `src/lib/runner/types.ts`), plus rate limits, email verification, backups and a supported Node version.
