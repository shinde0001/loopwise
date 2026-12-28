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
2. **understand**: what it is, why it exists, an everyday comparison, a table or small code blocks, and questions in between. It ends with `<Note>` and **The idea in three lines**: three short, plain sentences that a newcomer can remember. Extras that the lesson does not need (build tools, rare rules) go into a `<Deeper>`.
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

### C AI & Real Work

The 4th level (`content/c/ai`, level id `ai`). The student has finished C Advanced, but knows **nothing** about AI and may be afraid of the maths. Every idea starts with a number that can be calculated by hand.

- **Story:** the bank's cash machine team, with Mira (senior engineer) and Tomas (customer support). Two jobs: read digits that customers write by hand on paying-in slips, and notice a cash machine sensor that behaves strangely. No other new characters.
- **No library, no download, no internet:** plain C17 with `math.h`. Never say that a big model runs here. Python, PyTorch and GPUs only as one sentence in a `Deeper`.
- **Maths:** no formula without the same thing in words and with real numbers next to it. Say "slope: how much the loss changes when this weight goes up a little", never "derivative" without that. No Greek letters. Sums are written as loops.
- **The same names everywhere:** `x` the inputs, `y` the label (the right answer), `p` the prediction, `weights`, `bias`, `z` the weighted sum, `loss`, `rate` (learning rate), `epoch`, `sigmoid`. Numbers are `float`, with `f` constants and `expf`, `sqrtf`, `fabsf`. Tables are row by row: `float weights[OUTPUTS][INPUTS]`.
- **The line** (training lessons): `x` = customers of a day in hundreds, `y` = boxes of notes that the machine needs. The clean data is (1, 3), (2, 5), (3, 7), (4, 9), so the perfect line is `p = 2 * x + 1`. The start is always weight 0 and bias 0. Loss is the mean of the squared errors.
- **The digits:** pictures of 5 by 5 pixels, 1 for ink and 0 for paper, written in the code as five strings of `#` and `.`. The digits used are 0, 1 and 7. Labels are 0, 1, 7; the outputs of the network have the places 0, 1, 2. The network: 25 inputs, a few hidden neurons (at most 8), 3 outputs, all with sigmoid; the answer is the place of the biggest output.
- **The sensor:** the temperature inside the machine, in degrees, one value a minute, normally about 30.
- **The same result on every run:** never `rand()` or the clock. Start weights come from our own generator:
  `static unsigned seed = 1; float random_weight(void) { seed = seed * 1103515245u + 12345u; return ((seed >> 16) & 0x7fff) / 32768.0f - 0.5f; }`
  Print with `%.2f` or `%.3f`, and never a value that lies near a rounding edge. A program trains in less than a second.
- **Honest numbers:** every accuracy or loss in a text comes from a real run of the program shown. A result on a handful of pictures proves nothing about real customers: say so where it matters.
- **Shared ideas:** the lessons on data, training, testing and use after training will be reused for other languages. So the step `understand` explains the idea without C; the C comes in `inside` and later.
- "Building logic from bits" is a lesson of C Intermediate. Refer back to it, do not repeat it.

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

### Python Intermediate

- The student has finished Python Beginner (content/maps/python-beginner.yaml) and nothing more. The office has grown: twelve stations, data in files, colleagues who use the student's code. **Noor** and **Sam** stay. New: **Priyanka**, who will maintain the code after the student (asks "how will I know that this still works?").
- The bar is higher: say why an idea exists, what it costs, when it is wrong. Show the program before and after. Exercises are small real tasks, with bad data in the tests.
- Classes, comprehensions and type hints are allowed from the lesson that teaches them.
- **Files:** a program can bring its files. The first line is `# file: main.py`, then its text, then `# file: trips.csv` (also `.txt`, `.json`, `.py`) and its text. The program starts in `main.py`, in a folder where it may read and write. Every run begins again with fresh files. Say this to the student. `<Trace>` works only for a program without such marks. A data file has no explanations, so keep the files of `example.py` out of it if you can: write the file at the start of the program, or use a demo.
- Tests of an exercise give only standard input and compare the screen. The starter holds the files, and the student's text contains them too.
- No network, no `pip install`, no third-party packages in a program that runs. Show `python3 -m venv` and `pip` as text in the environments lesson.
- An own exception ends in `Error`. Never catch everything with a bare `except:`.

### Python Advanced

- The student has finished Python Beginner and Intermediate and nothing more. The bike hire service now runs a city-wide system with an app and partner companies. **Noor**, **Sam** and **Priyanka** stay. New: **Amara**, who runs the servers (asks "what happens when a thousand people use it at once, and who is allowed to?").
- Simple language stays the rule: every new word explained, one idea per section, "The idea in three lines" at the end of understand. SQL is taught from zero.
- Standard library only, Python 3.10: `sqlite3` (`":memory:"` or a file in the working folder), `threading`, `queue`, `multiprocessing` (small pools, guard with `if __name__ == "__main__":`), `asyncio`, `http.server` and `urllib.request` between two parts of one program on `127.0.0.1` (bind port 0, start the server in a thread), `hashlib`, `hmac`, `secrets`, `heapq`, `bisect`, `collections`, `timeit`, `cProfile`, `tracemalloc`, `unittest`. No outside network, no `pip install`: show packaging and third-party tools (pytest, FastAPI, requests) as text.
- Nothing that changes between runs on the screen: no measured times (count steps, or print only comparisons that are always true), no ports, no random tokens (use a fixed `secrets`-free example or print only the length), threads and tasks print after they are joined, or in an order the program fixes.

### Python AI & Real Work

The 4th level (`content/python/ai`, level id `ai`). The student has finished Python Advanced but knows **nothing** about AI and may fear the maths. Every idea starts with numbers that can be worked out by hand, then NumPy or scikit-learn does the same at scale. The libraries available are listed in "Python AI & Real Work: the libraries" (set by the platform work); use only those.

- **Story:** the bike hire service from Python Beginner to Advanced. **Noor** leads the data work, **Sam** is at the hire desk and knows the customers, **Priyanka** maintains the code, **Amara** runs the servers. No new characters. Questions: how many bikes will a station need tomorrow? which members are about to leave? The three projects go to "other offices" (house prices, unwanted mail), told in one sentence of the project story.
- **The shared names** (the C and later AI levels use the same words): `x` the inputs, `y` the label (the right answer), `p` the prediction, `weights`, `bias`, `loss`, `rate` (learning rate), `epoch`. The miss is `p - y`: negative means too little. Say "slope: how much the loss changes when this weight goes up a little" before any word like derivative. No Greek letters; sums are loops or `sum()`.
- **The shared line** (training lessons): `x` = customers of a day in hundreds, `y` = boxes of notes the station needs: (1, 3), (2, 5), (3, 7), (4, 9), so `p = 2 * x + 1`. Training starts at weight 0 and bias 0, loss is the mean of the squared misses.
- **The four datasets are fixed** in `content/plans/python-ai-data.py` (run `python3 content/plans/python-ai-data.py trips|trips_dirty|members|messages|houses`): `trips` (180 rows), `trips_dirty` (the same with missing, impossible and duplicate rows, for the cleaning lesson), `members` (200), `messages` (120), `houses` (150). Use exactly these; a lesson that needs one copies its CSV text into its own folder as a data file. Never invent another table with the same name.
- **Data:** every dataset is made inside the lesson by a short, fixed program (`random.Random(0)` or `numpy.random.default_rng(0)`) or is a small CSV that belongs to the lesson (maximum 300 rows). Never real personal data, never a download. Datasets are named alike across lessons: `trips` (date, station, weather, temperature, trips), `members` (member, months, rides_per_month, complaints, left), `messages` (text, spam), `houses` (size, rooms, age, price).
- **Determinism:** fixed seeds everywhere (`random_state=0`), print with rounding (`round`, `:.2f`), sort anything that comes from a set or dict, never print times, memory or file sizes, no multithreading. A program runs in a few seconds at most (importing scikit-learn alone costs time: do not run it in loops of many runs). Never use `torch`, `tensorflow`, `cv2`, or anything not on the list.
- **Honest numbers:** every accuracy, loss or count in a text comes from a real run of the program shown. A model trained on made-up data proves nothing about the real world: say so where it matters.
- **Install lessons** (`pip-and-environments`, `installing-ai-libraries`, `versions-and-install-errors`): pip, venv and the network cannot run in the sandbox. Teach them as text, choice, order and bug questions on real commands and real error messages (copied from real failures where possible), and run only what can run: `sys.version_info`, `import x` with a version check, reading `numpy.__version__`. Say plainly at the top that the lesson shows commands the student will type on their own computer.
- **Charts:** a picture cannot be shown. Teach charts with the numbers behind them (counts per bin, a text histogram with `#`) and say what the picture would show; do not claim a picture appears.
- **Shared ideas with the C level:** the C AI & Real Work lessons (`content/c/ai`) teach the same ideas on a tiny network (digits 0, 1 and 7 on a 5 by 5 grid). Python lessons use the Python tools and bike hire data; do not copy the C story, but the numbers of the idea steps (for example the shared line) and the words must match. Python has MORE lessons on data work and scikit-learn and does not repeat the from-scratch network.

### Python AI & Real Work: the libraries

Tested with the real runner (`tests/unit/pyai-runner.test.ts`). Read-only, importable: **numpy 1.26.4, pandas 2.3.3, scikit-learn 1.7.2, joblib 1.5.3, threadpoolctl 3.6.0, scipy 1.8.0, matplotlib 3.5.1** (Agg, no display), and what they need (pytz, dateutil, tzdata, six, PIL, packaging). Nothing else: `import torch` (or opencv, requests, ...) gives a plain `ModuleNotFoundError: No module named 'torch'`.

- **Limits** for a program that imports numpy, pandas, sklearn, scipy, matplotlib or joblib at the start of a line: 20 s wall, 15 s CPU, 900 MB, 24 tasks. Other Python programs keep 5 s, 3 s, 256 MB. Load times: numpy 0.15 s, pandas 0.35 s, scikit-learn 0.65 s; a program with 3 models, cross-validation and a grid search takes about 1.2 s and 125 MB. `import matplotlib.pyplot` takes 2 s (it builds the font list every run): use it rarely.
- **Files:** a lesson brings a CSV with `# file: trips.csv` (see "Python Intermediate"); `read_csv`, `to_csv`, `joblib.dump/load` and `plt.savefig` work under `/work`. A picture is never shown to the student.
- **Same numbers on every run:** one thread is forced (`OMP_NUM_THREADS`, `OPENBLAS_NUM_THREADS`, `MKL_NUM_THREADS`), so runs side by side give identical output. Always fix seeds: `random_state=0`, `np.random.seed(0)` or `np.random.default_rng(0)`; no seed means different numbers each run. Print with rounding (`round(x, 3)`, `np.round`, `df.round(2)`), never near a rounding edge. Print `sorted(...)` of any set; dictionary order is the order of insertion. No timing, no dates of now, no `n_jobs` other than 1, no memory addresses.
- **Fragile:** matplotlib 3.5 cannot plot a pandas Series directly (`ValueError: Multi-dimensional indexing`): use `.to_numpy()`. scipy 1.8 is older than numpy 1.26 expects; its version warning is silenced, but use only basic scipy (`stats`, `optimize`). Do not use pandas/sklearn features newer than their versions say, and check any plotting helper with a real run (matplotlib is old). `<Trace>` cannot follow a program that imports numpy (it ends with an ImportError): use plain Python in traced examples.

### C++ AI & Real Work: the libraries

Tested with the real runner (`tests/unit/cppai-runner.test.ts`). **Eigen 3 and OpenCV 4.5.4** work when the program has `#include <Eigen/...>` or `#include <opencv2/...>`; the runner then adds the include paths and links only `opencv_core`, `opencv_imgproc`, `opencv_imgcodecs` (plus lapack/blas, which OpenCV needs). So use only `<opencv2/core.hpp>`, `<opencv2/imgproc.hpp>`, `<opencv2/imgcodecs.hpp>` (decode/encode of in-memory buffers); `highgui`/`imshow`/`VideoCapture`/`dnn` do not link. Nothing needs installing in the sandbox (the libraries sit under `/usr`). If the machine lacks them, the run shows the plain missing-header error. **ONNX Runtime is not available to C++** (no headers, no C library; only the Python wheel exists), so no lesson may include `<onnxruntime_cxx_api.h>`.

- **Time and limits:** a program with Eigen or OpenCV compiles in about 1.5-3 s (a few more under load), built `-O0` with ASan/UBSan. Compile limit 60 s wall, 50 s CPU, 2 GB; run limit 20 s wall, 15 s CPU, 900 MB (other C++ keeps 15 s / 5 s). Debug info is `-g1` for these programs (the 32 MB file limit would break a full `-g` Eigen object). Keep Eigen programs small: a lesson with many different template instances compiles slowly. Never rely on speed: `-O0` Eigen is slow, so use matrices of tens, not thousands.
- **No pictures:** headless, no window, no files other than under `/work`. An image comes from numbers in the program (`cv::Mat_<uchar>(3,3) << ...`, loops, `cv::randu` with `cv::theRNG().state = 0`) or from a byte array embedded in the code; never from a download or a path. Say plainly that the student's computer would show a window.
- **Deterministic printing:** `std::cout << matrix` prints Eigen with aligned columns and about 6 significant digits; set `std::cout << std::fixed << std::setprecision(3)` (or `m.format(Eigen::IOFormat(3, 0, ", ", "\n", "[", "]"))`) and avoid values near a rounding edge, `-0`, and `nan`. For `cv::Mat` use `std::cout << cv::format(m, cv::Formatter::FMT_CSV)` or `FMT_NUMPY`, or loop with `m.at<uchar>(r, c)` (cast `uchar` to `int`, or it prints a character). `cv::blur` and `GaussianBlur` borders use reflect-101 (a corner counts its inner neighbours more than once). One thread is forced (`OMP_NUM_THREADS=1`); fix seeds (`Eigen::MatrixXd::Random` uses `std::rand`: call `std::srand(0)` first; avoid it, it differs between systems). Never print addresses, `m.data`, times or `cv::getBuildInformation()`.
- **Errors:** explain.ts knows missing `Eigen/` and `opencv2/` headers, `Eigen`/`cv` not declared, and Eigen's static asserts (`YOU_MIXED_MATRICES_OF_DIFFERENT_SIZES`). Other Eigen errors are long template messages; the platform shows the first line only, so let a lesson teach "read the first line and the line with your own file name".

### Python Deep Learning & Modern AI

The fifth Python level (map: content/maps/python-deep.yaml, folder content/python/deep). It continues the bike hire story of Python AI & Real Work: the same company, the same people (Noor, Sam, Priyanka, Amara), the same shared line (1,3),(2,5),(3,7),(4,9) with p = 2x + 1, the same names (x, y, p, weights, bias, loss, rate, epoch, miss = p - y). New work: photos of returned bikes, forms filled in by hand, and questions from members.

- **From nothing to the library.** Every idea is first built by hand with plain Python or NumPy, on numbers small enough to check on paper (one neuron, one layer, one slope). Only then the same thing in PyTorch, and the lesson shows that both give the same numbers.
- **Data that is always there.** Handwritten digits: `sklearn.datasets.load_digits()` (1797 pictures of 8x8 pixels, values 0 to 16; it ships with scikit-learn, no download). Photos: made by the program with NumPy or OpenCV drawing calls (a wheel is a circle, a crack is a line), from fixed numbers. Text: short member messages written into the program. Nothing is downloaded: the sandbox has no internet.
- **The ready-made text model.** all-MiniLM-L6-v2 (a small sentence model: 6 layers, 384 numbers per text) is in the sandbox at /models/minilm (tokenizer.json, model.safetensors, config.json). Read it with `tokenizers` and `safetensors`. It is the one real trained model of the level: use it for tokens, embeddings and search by meaning.
- **Determinism.** `torch.manual_seed(0)` (and NumPy seeds) before anything random; print rounded numbers (2 to 4 decimals) or counts; one thread is already set. Every number in a text comes from a real run in the sandbox.
- **Small and fast.** One program runs at most 45 s and 1.5 GB, and such programs run one at a time on the site. Keep each training run under about 5 seconds: few epochs, small networks, the 8x8 digits instead of large photos. A lesson says honestly when a real network would be larger and train for hours on special hardware.
- **No pictures.** Images are printed as small grids of numbers or characters, as in the C++ OpenCV lessons. matplotlib can save a file, but the student sees nothing.
- **Services on the internet** (AI through an API): the real client code (for example the official Python package of a provider) is shown as text, marked "not run here: needs the internet and a paid key". The running programs use a small stand-in function written in the lesson, that behaves like the service (answers, counts tokens and cost, sometimes fails) and is named as a stand-in. Prices and limits are given as made-up round numbers, labelled as examples: real ones change often.
- **Honest about big models.** ChatGPT-size models cannot run here. They are explained with the same parts at a tiny size (a few tokens, 4 numbers per embedding, one attention step by hand), and then with MiniLM.

### Python Deep Learning & Modern AI: the libraries

A Python program that imports torch, torchvision, cv2, onnx, onnxruntime, tokenizers or safetensors (at the start of a line) gets PyTorch 2.13 (CPU only: `torch.cuda.is_available()` is False), torchvision 0.28, OpenCV 5.0 (`cv2`, headless: no `imshow`), onnx 1.22, onnxruntime 1.23, tokenizers and safetensors, next to NumPy, pandas and scikit-learn. Such a program has 45 s, 35 s of CPU and 1.5 GB; the first `import torch` takes about 2 s. transformers and sentence_transformers are NOT available (too large): MiniLM is read and, where needed, run with your own code. Files that a program writes (a saved model, an .onnx file) stay in its working folder for that run only.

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

### Bash Intermediate

- The student has finished Bash Beginner (content/maps/bash-beginner.yaml) and nothing more. The library has opened two branches (Harbour and Hill). **Ines** and **Bo** stay. New: **Tariq**, who runs the student's scripts at the Hill branch (asks "what happens if I start it twice?").
- The bar is higher: say why an idea exists, what it costs, when it is wrong. Show what breaks first: a name with a space, an empty file, a missing folder, a second start. Exercises are small real tasks with such data in the tests.
- The practice folder is the same. If a lesson needs other files, the script makes them at its start (`cat > file <<'END'`). Exercises bring them in the starter.
- `awk` is mawk: no `gensub`, no `asort`, no `length(array)`. The order of `for (k in a)` is not fixed: pipe into `sort`. The order of the keys of an associative array is not fixed either.
- Background jobs finish in any order: collect the results and print them after `wait`. `sleep` at most 0.3 seconds. A run may take 5 seconds.
- No process ids, dates of now or random names on the screen. `mktemp` works. `cron`, `ssh` and `systemd` are shown as text only.
- Every script of an exercise passes shellcheck. A shellcheck number may be switched off only in a demo that explains why.

### Bash Advanced

- The student has finished Bash Beginner and Intermediate and nothing more. The library has five branches and a small server room. **Ines**, **Bo** and **Tariq** stay. New: **Wren**, the auditor (asks "how do you know it worked, and who else could run this?").
- Simple language stays the rule: every new word explained, one idea per section, "The idea in three lines" at the end of understand.
- The practice folder and the rules of Bash Intermediate stay. `cron`, `systemd` timers, `ssh`, `rsync` and remote machines do not exist in the sandbox: show their files and commands as text, and practise the parts that run here (a crontab line checked by a script, `flock`, logs written to files, `ssh` simulated by a function, copying with `cp -u`, `find -newer`, `cmp`, `sha256sum`). Check with a test run that a tool exists before you use it.
- No times of now, no process ids, no sizes that change. Fake the clock with a variable or a fixed `date -d` value.

## C++ lessons

Everything above is valid for C++ too, with these differences.

- Files end in `.cpp`. Programs are compiled with g++ 11, C++20, `-Wall -Wextra` and memory checks, one file per program. No `std::format`, `std::print` or modules: g++ 11 does not have them.
- **Modern C++ from the first day:** `std::string`, `std::vector`, `std::cout`. Never `printf`, `scanf`, `malloc`, `char[]` texts, arrays in `[ ]`, `NULL` or `new`. Always write `std::`, never `using namespace std;` (explain once why other books do). Give every variable a value when it is made. `"\n"` instead of `std::endl` (explain once).
- **Story:** the student joins the control room of a cable car on a mountain. **Edda** is the chief engineer (exact, warm, never in a hurry). **Rafael** works in the control room (asks what the student would ask). They/them for everybody. Not a bank, not bike hire, not a library: those are the other courses.
- The student has never coded. Do not compare with C or other languages, except in a short `Deeper`.
- `v.size()` has no sign: compare it with `std::size_t`, or use a range `for`. Programs must compile without any warning.
- `v[i]` outside of the vector is undefined: never say what it does. Here the memory check stops the program and says so. `v.at(i)` always stops it with an exception.
- The step view (`<Trace>`) shows `std::string`, `std::vector`, `std::map` and structs as the student wrote them.
- Usual lines (`#include <iostream>`, `int main() {`, `return 0;`) need an explanation only in the first module; the content check knows which ones.
- Order questions run as a complete program when their lines hold `int main`; otherwise give complete lines and check them yourself in a program.
- References: en.cppreference.com, isocpp.org (C++ Core Guidelines: isocpp.github.io), learncpp.com, Wikipedia.

### C++ Intermediate

- The student has finished C++ Beginner (content/maps/cpp-beginner.yaml) and nothing more. The company has bought a second mountain, the Northern Peak. **Edda** and **Rafael** stay. New: **Kofi**, who maintains the software at the Northern Peak (asks "what stops me from using this wrongly?").
- The bar is higher: say why an idea exists, what it costs, when it is wrong. Show the program before and after. Follow the C++ Core Guidelines: rule of zero first, no owning raw pointers, `explicit` for constructors with one value, `override` always, member names end in `_`.
- **Several files:** the first line is `// file: main.cpp`, then its text, then `// file: fees.hpp` and so on (`.hpp`, `.cpp`, `.h`). All `.cpp` files are compiled together. `#pragma once` in every header. `<Trace>` works only for a program without such marks.
- A program may read and write files in its folder, but it cannot bring data files: write the file at the start of the program, and say so. Every run begins with an empty folder.
- The memory check finds use after free, double free and positions outside of a container. It does **not** report memory that is never freed: say this honestly.
- The step view shows smart pointers with the object they own, and the members of base classes.
- `new` and `delete` appear only in the lessons that explain why not to write them.
- Do not print addresses, `sizeof` of library types or `typeid` names. The order of `std::unordered_map` is not fixed.

### C++ Advanced

- The student has finished C++ Beginner and Intermediate (content/maps/cpp-beginner.yaml, cpp-intermediate.yaml) and nothing more. The whole region now uses one system: many lifts, online bookings, sensors. **Edda**, **Rafael** and **Kofi** stay. New: **Leila**, who checks speed and safety (asks "how fast is it, and what if two do it at the same time?").
- The bar is higher, but the language stays simple: every new word is explained, one idea per section, "The idea in three lines" at the end of understand. Show measurements and real messages, not claims.
- The sandbox is the one of C Advanced (see "What the sandbox allows"): `std::thread`, mutexes and atomics work (programs are built with `-pthread`; at most about 20 extra threads at a time). Sockets work on `127.0.0.1` inside one program (threads or `fork`). `#include <sqlite3.h>` links SQLite; use `":memory:"` or a file under `/work`.
- Threads finish in any order: print results after `join`, never from several threads at the same time, unless the order does not matter for the test. ThreadSanitizer is not used: say that a data race is undefined behaviour, show it with a counter that is clearly wrong, and never claim a fixed wrong number.
- Times and speeds change from run to run: never print a measured time in a test. Print comparisons that are always true (for example "the sorted search asked fewer questions"), or count steps instead of measuring time.
- g++ 11: `std::ranges`, concepts, `std::span`, `<chrono>` durations work. No `std::format`, no `std::expected`, no `std::print`, no modules, no `std::jthread` stop tokens beyond what g++ 11 has (check by running).

## Rust lessons

Everything above is valid for Rust too, with these differences.

- Files end in `.rs`: `example.rs`, `demos/<name>.rs`, `exercises/<id>.starter.rs`, `exercises/<id>.solution.rs`. Programs are built with rustc 1.100 (stable), edition 2021, without optimisation and with debug assertions, so an integer overflow **panics** (it never wraps silently). Standard library only: no crates, no Cargo, no network. Programs must build without any warning: an unused variable or an unneeded `mut` is a warning.
- **Story:** the student joins the office of the Lake Line, a ferry company on a long lake with five ports (North Pier, Ash Bay, Old Mill, Stonehaven, Reed Point). **Halla** is the harbour master and leads the office software (calm, exact, dry humour). **Pim** works at the ticket window (asks what the student would ask). They/them for everybody. Fares are plain numbers and "cents", without a currency name. Not a bank, not bike hire, not a library, not a cable car: those are the other courses.
- The student has never coded. Do not compare with C, C++ or other languages, except in a short `Deeper`.
- **Ownership and borrowing come in Beginner**, gently, in the module "Functions and ownership": a value has one owner, `&` lends it to look at, `&mut` lends it to change. Before that module, use only values that are copied (numbers, `bool`, `char`, `&str` literals) or that are used in one place, so no lesson meets a move error by accident. Say "owner", "move", "borrow" and "lend"; never "pointer" in Beginner.
- `String` and `&str`: in Beginner say "a `String` owns its text and can grow, a `"..."` in quotes is a fixed text". Lifetimes (`'a`) wait for Intermediate.
- `unwrap()` is allowed for input in Beginner, with the sentence "if the text is not a number, the program stops: you will learn to handle that". `expect("...")` is better where the message helps.
- Input: `std::io::stdin().read_line(&mut line)` keeps the new line at the end; always `.trim()` before `parse()`. Exercises with input say exactly what the user types.
- **Deterministic output only:** never print a `HashMap` or `HashSet` directly, and never loop over one for the output: the order changes from run to run. Sort the keys first, or use `BTreeMap`. No random numbers, no times of now, no addresses (`{:p}`), no `size_of` of library types. `{:?}` of your own structs is fine; `{:?}` of `f64` prints `2.0`, not `2`.
- **What the sandbox allows:** one program of up to a few files, 3 seconds of CPU and 256 MB for a run. Threads work (`std::thread`, at most about 20 at a time); sockets only on `127.0.0.1` inside one program. Files: the program may write in its own folder; every run starts with an empty folder.
- **Several files** (Intermediate and later): the first line is `// file: main.rs`, then its text, then `// file: fares.rs` and so on. `main.rs` names the others with `mod fares;`. Data files come with `# file: ports.txt` and are copied into the folder where the program runs. Lines and errors are counted in the whole text.
- **Step view:** `<Trace>` is not available for Rust. It shows the code with the sentence "Step through is not available for Rust". Use `<Code>` with a prediction first, and interactive labs (`src/components/lesson/rs<module>.tsx`, such as `PartsLabRs` in `rsbegin.tsx`) where watching helps.
- A panic is a runtime error: the student sees "The program panicked:" with its message and the line. Tests compare only the standard output.
- `fails:` demos and the explanations use these mistake ids (`rustRules` and `rustPanics` in `src/lib/diagnostics/explain.ts`): `use-after-move`, `two-mutable-borrows`, `borrow-conflict`, `not-mutable`, `immutable-assign`, `no-value`, `mismatched-types`, `macro-needs-bang`, `unknown-name`, `no-method`, `cannot-print`, `wrong-arguments`, `overflow`, `divide-by-zero`, `char-quotes`, `no-main`, `format-needs-text`, `unclosed-quote`, `missing-semicolon`, `unclosed-brace`, `unexpected-token`; warnings `unused-variable`, `unneeded-mut`; panics `out-of-bounds`, `overflow`, `divide-by-zero`, `unwrap-none`, `unwrap-err`, `panic`, `endless-recursion`. A constant overflow or division by zero (`255u8 + 1`, `10 / 0`) is refused by the compiler before the run: to show the panic, take the number from input or from `"0".parse()`.
- Order questions: lines with `fn main` run as they are; lines of a function body are put into a `fn main`; lines with their own `fn`, `struct` or `use` get an empty `main` after them. Unused names are allowed there, so the lines need not print anything.
- Usual lines: `fn main() {`, `}`, empty lines, `use std::io;` and `use std::collections::...;`. In the first module, explain them anyway.
- References: doc.rust-lang.org (The Book, Rust by Example, the standard library, the Reference), Wikipedia.

### Rust Intermediate

- Same story world and characters as Rust Beginner (the Lake Line, Halla and Pim). The company has grown: twelve boats, a booking system, files of records.
- Closures and iterators come after traits, generics and collections: before module 5, sort with named functions (`sort_by_key(by_passengers)`), not closures. Lifetimes come last of the hard ideas and use one picture, the coat-room ticket that works only while the room is open.
- Cargo and crates.io cannot run here (no network): teach `Cargo.toml` and `cargo` commands as text and choice questions, and say so. `#[test]` does not run in the sandbox: run `assert_eq!` from `main` and show real `cargo test` output as text.
- New mistake ids for `fails:`: `missing-lifetime`, `does-not-live-long-enough`, `return-local-borrow`, `needs-type`, `assign-behind-ref`, `non-exhaustive`, `no-debug`, `question-mark-place`, `question-mark-convert`, `no-operator`, `private-item`, `module-file-missing`, `unknown-module`, `no-field`, `not-dyn`, `trait-missing`.
- An `output` question cannot show a program that panics: use a choice question for "what happens".
