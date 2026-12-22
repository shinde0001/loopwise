# How to write a lesson

Every lesson must be **correct, easy, deep and full of questions**. Readers are graduates and adults who have never coded. Never childish, never condescending.

## Files

`content/<language>/<level>/<lesson-id>/` with `lesson.yaml`, `lesson.mdx`, `example.c`, `demos/<name>.c`, `exercises/<id>.starter.c` and `exercises/<id>.solution.c`. The schema is `src/lib/content/schema.ts`. Read these lessons first and copy their structure, depth and tone: `variables-and-memory`, `sizes-and-limits`, `reading-errors`, `for-loops`.

## Language

- Simple, international English. Short sentences. Explain each new word when it first appears. No idioms that a learner must guess.
- Text that a student reads uses "order" or "statement", "place in memory", "seat" (for %d). Keep the words that earlier lessons introduced.
- No em dashes. No emojis. Use they/them for Mira, Tomas, customers and everybody else. Never "he" or "she".
- Story: the student is on the small team behind a bank's cash machines. Mira is the senior engineer (calm, precise, dry humour), Tomas is customer support (asks what the student would ask). No currency names: use plain numbers and "cents".

## The ten steps in lesson.mdx

`=== open | Title`, then `understand`, `inside`, `read`, `predict`, `write`, `solve`, `judge`, `prove`, `next`, each with its own title.

1. **open**: a real problem at work that the student cannot solve yet. One `<Ask>` for a guess.
2. **understand**: what it is, why it exists, an everyday comparison, a table or small code blocks, and questions in between.
3. **inside**: what the computer really does. A `<Trace name="..."/>` where watching helps. A `<Deeper title="For the curious: ...">`.
4. **read**: `<Read />` (line explanations from yaml) and a task with the example.
5. **predict**: 3 to 5 `<Ask>` (mostly `output`, also `choice` and `bug`).
6. **write**: `<Code name="write-it" title="..." edit />` with a `<Try>` list of experiments.
7. **solve**: three `<Exercise id="..."/>`: warm-up, core, stretch (`required: false`).
8. **judge**: when to use it and when not, 3 or 4 `<Trap title="...">` (with a runnable demo where useful), "Where you meet it outside this lesson", three `<Interview q="...">`, "What this connects to".
9. **prove**: `<OwnWords />` and `<Check />`.
10. **next**: the problem is solved, a new one appears that the next lesson solves ("**Next time:** ..."), `<Finish />`.

Tags: `Say who role`, `Note`, `Try`, `Trap title`, `Compare` (two `<Code>` side by side), `Deeper title`, `Interview q`, `Code name title edit`, `Trace name`, `Read`, `Ask id`, `Exercise id`, `OwnWords`, `Check`, `Finish`. Leave an empty line between a tag and the markdown inside it. In MDX, `{`, `}` and `<` in normal text must stand inside backticks.

## Numbers

11 to 15 asks, 7 check questions (from different types and concepts), 3 exercises with 3 hints each (question, direction, nearly the answer), 4 goals, 5 to 10 line explanations, 20 to 35 minutes.

## Rules the checker cannot see

- **Use only concepts from earlier lessons in the course map, plus the one being taught.** If something later is unavoidable, do not use it: find another example.
- Every fact must be true. Run real code for every claim about behaviour. Never say "always" about something the C standard leaves open. Distinguish undefined behaviour, unspecified and implementation-defined. Historical facts only if you are certain; check with a web search if you have one.
- A wrong option needs a `why` that makes the student think and does not give the answer away. `mistake` is a short slug of the misconception; reuse slugs for the same misconception.
- The correct option must not stand out: vary its place, and keep the options about equally long.
- Question prompts in one list must differ. Answers must be unambiguous: if two answers are defensible, change the question.
- `blank.accept` lists every right answer. All of them must behave the same.
- Exercises with input need at least 3 tests, one of them `hidden: true`, including edge cases. `about` must not reveal the hidden input. `mustUse.pattern` runs on the code with comments and text in quotes removed; accept all sensible solutions and test the patterns against two or three different correct ones.
- A starter compiles but does not pass, or has `broken: true` when repairing it is the exercise. Solutions and demos compile with no warnings, unless the demo has `warns: true` or `fails: <mistake id>` (ids are in `src/lib/diagnostics/explain.ts`).
- Programs run with gcc, C17, `-Wall -Wextra`, AddressSanitizer and UBSan.
- YAML: quote any text with `: `, `#`, a leading `*`, `&`, `%`, backtick or `[`. In double quotes write `\\n` for a visible `\n`.

## Interactive parts

Each module should have about one new interactive part per lesson where playing explains more than reading. Put them in `src/components/lesson/<module>.tsx` ("use client"), reuse `Goals` and `count` from `start.tsx` and the classes in `globals.css` (`box turn lab`, `head`, `pad`, `row`, `btn`, `lab-says`, `kept`, `two-places`, `bits`, `out`, `line newline`, `goals-list`). Look at `storing.tsx` for the style. Export the pure logic and test it in `tests/unit/<module>.test.ts`. Use buttons, labels and `aria-live`, so that it works by keyboard, on a phone of 360px and in the dark. Register the part in `src/app/learn/[language]/[level]/[lesson]/page.tsx`.

## Check

`npm run -s check:content -- <lesson-id> <lesson-id>` checks only these lessons. It compiles every program, runs every answer and solves every exercise.

## Learned while writing

- A program that reads input needs `<Talk name title />` (from `talking.tsx`) and not `<Code>`, because only `<Talk>` shows an input box.
- Questions do not show their `stdin`, so say in the prompt what the customer types.
- Blank answers ignore spaces. If a space matters, use a choice question.
- `mustUse` cannot see text in quotes. `fails` also accepts `endless-loop`.
- Every line of `example.c` needs an explanation, except the usual ones (include of stdio.h, `int main(void) {`, `return 0;`, `}` and empty lines).
- `**bold**` works in questions. Close every backtick and every `**`.
- Do not use these stories again: Patriot 1991, Ariane 5, Gangnam Style, 2038, Mars Climate Orbiter, USS Yorktown, Vancouver index, Linux 2003, goto fail, AT&T 1990. Look at the other lessons for more.
- gnu.org is often slow. Prefer cppreference, Wikipedia and Microsoft Learn for references.

## Projects and logic challenges

Each one is a single file: `content/<language>/<level>/tasks/<id>.yaml` (format: `taskSchema` in `src/lib/content/schema.ts`). `after` names the lesson that opens it. A project has several stages that all work on the same program. A challenge has one stage and a list of rules.

- `wrong` lists typical wrong versions. The check makes each one from the solution and fails if the tests let it pass, so every mistake needs a test that catches it.
- The solution of one stage must not pass the next stage.
- The debrief appears only when everything is solved. It explains how to think, not only what to type.

## What the sandbox allows (C Advanced)

Tested with the real runner (`tests/unit/advanced-runner.test.ts`). C programs are linked with `-lm -pthread`, and with `-lsqlite3` when the text contains `#include <sqlite3.h>`. Everything runs with AddressSanitizer and UBSan (ThreadSanitizer is not used).

- `fork()` + `wait()`, `pipe()`, `socketpair()`: work.
- `pthread_create`/`join`, mutexes: work.
- Limit: 32 tasks (processes plus threads) for the whole run, and the runtime itself uses some. About 20 extra tasks can exist at the same time; the next `fork` or `pthread_create` fails with an error, so check the return value. Finished and joined tasks free their place.
- Sockets: the loopback `127.0.0.1` is up inside the sandbox. `socket`/`bind`/`listen`/`accept`/`connect` work between threads or between parent and child of one program (bind port 0 and use `getsockname` to find the port). There is no way to the internet or the host: `connect` to an outside address fails at once with "Network is unreachable".
- SQLite: `":memory:"` and a file under `/work` (for example `/work/t.db`) both work. The file is thrown away after the run.
- Time limits are as for all programs (15 s wall time, 12 s CPU, 900 MB memory). Keep `sleep` short.

## Python lessons

Everything above is valid for Python too, with these differences. Where the C lessons say "compile", think again: Python has no such step for the student.

- Files end in `.py`: `example.py`, `demos/<name>.py`, `exercises/<id>.starter.py`, `exercises/<id>.solution.py`. Programs run with Python 3.10, standard library only, no network. Do not use anything newer than 3.10.
- Follow PEP 8: 4 spaces, `lower_case` names, two empty lines around functions in longer programs. No type hints, classes or comprehensions in Beginner.
- **Story:** the student joins the small office team of a city's bike hire service. **Noor** leads the data work (calm, precise, dry humour). **Sam** works at the hire desk (asks what the student would ask). They/them for everybody. Prices are plain numbers and "cents", without a currency name. No bank and no cash machine: that is the story of the C course.
- The student has never coded. Do not compare with C or other languages, except in a short `Deeper`.
- Words: a **name** refers to a **value** (also say "variable"). Avoid "box" as a picture for a variable: it goes wrong with lists. A label on a value is right. `list` positions start at 0.
- Every line of `example.py` that is not empty needs an explanation. There are no usual lines.
- A `fails:` demo names a mistake from `pythonRules` in `src/lib/diagnostics/explain.ts`. A program that Python cannot even read (missing colon) also counts as failing when it runs, so the student sees no output at all from it.
- Order questions run as a complete program, so the lines must work together, including their spaces at the start. If two orders work, change the question.
- Never print a `set` directly, and never print memory addresses: the order or number changes. Use `sorted(...)`. No `random` without a fixed seed, no dates or times of now.
- `input("text")` prints its text without a new line, so the expected output has the prompts and the answers glued together on one line. In exercises, use `input()` without a prompt and say so.
- The step view (`<Trace>`) shows lists and dictionaries with their items, and says when two names share one list. Loops of comprehensions are not shown.
- `mustUse` patterns: comments and texts are removed, but the parts in `{...}` of an f-string stay.
- References: docs.python.org/3.10 (tutorial and library), Wikipedia, peps.python.org, realpython.com only if nothing else fits.

## Bash lessons

Everything above is valid for Bash too, with these differences. Where the C lessons say "compile", think again: Bash reads a script and carries it out line by line.

- Files end in `.sh`: `example.sh`, `demos/<name>.sh`, `exercises/<id>.starter.sh`, `exercises/<id>.solution.sh`. Programs run with Bash 5.1 and the usual GNU tools. No network, no `sudo`, no editor or other program that waits for keys (`vim`, `less`, `top`).
- **Practice folder:** every run starts in a fresh copy of `src/lib/runner/world/` (the home folder `/home/student`, user `student`). Read those files before you write. A script can create, change and remove files, and the next run has everything back. Say this to the student: nothing can be broken.
- **Screen:** error messages appear on the screen together with the normal output, as in a real terminal. A script whose command fails goes on with the next line, and the run still counts as a run: tests compare only what is on the screen.
- **Story:** the student helps to look after the computer of a city library. **Ines** is the system administrator (calm, careful, dry humour). **Bo** works at the library desk (asks what the student would ask). They/them for everybody. No bank (C course) and no bike hire (Python course).
- The student has never typed a command. Do not compare with other languages, except in a short `Deeper`. In a real terminal you type one command after another; on Loopwise you write them into a script and run it. Say this early and keep the words "command" and "script" apart.
- Every line of `example.sh` that is not empty needs an explanation. There are no usual lines.
- A `fails:` demo names a mistake from `bashRules` in `src/lib/diagnostics/explain.ts`.
- Order questions run as a complete script, so the lines must work together. If two orders work, change the question.
- Nothing that changes from run to run: no date or time of now, `$RANDOM`, process ids, `ls -l` dates, sizes of folders. `find` and unsorted globs: pipe into `sort` when the order matters. Sorting uses the `C.UTF-8` order (capitals come before small letters).
- Tests give only text on standard input. A script that is taught with arguments can write a second script into a file and run it, or use `set -- one two` to show what `$1` is.
- The content check runs `shellcheck` on every example, demo and solution (warnings and errors). Quote variables (`"$name"`) everywhere, also before quoting has its own lesson. A demo that shows a bad habit on purpose sets `warns: true`.
- The step view (`<Trace>`) shows the current line and the variables of the script. Commands inside a pipe are not shown one by one.
- `mustUse` patterns: comments and texts in quotes are removed before the pattern is tried. Test it with your solution and with another correct one.
- References: the Bash manual (gnu.org/software/bash/manual), GNU coreutils and grep manuals (gnu.org), man7.org, shellcheck.net/wiki, Wikipedia.
