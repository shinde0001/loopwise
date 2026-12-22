# Loopwise

A place to learn C, C++, Python and Bash by understanding, not by clicking Next.

**Ready now:** the complete C course: Beginner (41 lessons), Intermediate (35) and Advanced (31), with 12 projects and 5 logic challenges. C++ and Python have a plan, but no lessons yet. Their code already runs in the playground.

## Start

```
npm install
npm run dev
```

Open http://127.0.0.1:3000 and start learning. There is no sign-in: your progress is saved on this computer, in `data/`.

To let several people use it with their own accounts, start it with `LOOPWISE_ACCOUNTS=1 npm run dev`.

You need Linux with Node 20.9 or newer, `gcc`, `g++`, `gdb`, `python3`, `bwrap` (bubblewrap), the SQLite headers (`libsqlite3-dev`) and a systemd user session.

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

Read `content/AUTHORING.md`, then copy `content/c/beginner/for-loops`. Text is in `lesson.mdx`, questions and exercises are in `lesson.yaml`, and programs are in their own files. The lesson must be listed in `content/maps`. Then run `npm run check:content`.

## Before this goes on the internet

The code runner is made for one computer that you trust. A public site needs the runner on a separate, strongly isolated machine (implement `Runner` in `src/lib/runner/types.ts`), plus rate limits, email verification, backups and a supported Node version.
