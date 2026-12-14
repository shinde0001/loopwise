# Loopwise

A place to learn C, C++ and Python by understanding, not by clicking Next.

## Start

```
npm install
npm run dev
```

Open http://127.0.0.1:3000 and start learning. There is no sign-in: your progress is saved on this computer, in `data/`.

To let several people use it with their own accounts, start it with `LOOPWISE_ACCOUNTS=1 npm run dev`.

You need Linux with Node 20.9 or newer, `gcc`, `g++`, `gdb`, `python3`, `bwrap` (bubblewrap) and a systemd user session.

## Check that all is well

| Command | What it proves |
|---|---|
| `npm test` | Code runs safely, the visualizer shows true values, mistakes are explained correctly |
| `npm run check:content` | Every example compiles and prints what the lesson says, every answer is right, every exercise can be solved |
| `npm run test:e2e` | A student can complete a lesson in a real browser |

## Write a lesson

Copy `content/c/beginner/for-loops`. Text is in `lesson.mdx`, questions and exercises are in `lesson.yaml`, and programs are in their own files. The lesson must be listed in `content/maps`. Then run `npm run check:content`.

## Before this goes on the internet

The code runner is made for one computer that you trust. A public site needs the runner on a separate, strongly isolated machine (implement `Runner` in `src/lib/runner/types.ts`), plus rate limits, email verification, backups and a supported Node version.
