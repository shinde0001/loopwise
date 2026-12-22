import { expect, it } from "vitest";
import { drive, MORNING, quoted, QUOTES, REPAIRS, TEXTS, twoPasses, withFault, YARD, type Fault, type Move } from "@/components/lesson/pybegin";
import { runner } from "@/lib/runner";

const py = (code: string) => runner.run({ language: "python", stdin: "", code });
const lastLine = (s: string) => s.trim().split("\n").at(-1);

it("the cart drives like the same yard written in Python", async () => {
  const F = "Forward", L = "Turn left", R = "Turn right";
  const lists: Move[][] = [[], [F, F, F, L, F, F], [L, F, F, R, F, F, F], [F, L, F], [L, F, F], [R, F], [F, F, F, F, F], [L, L, L, L, F], [L, F, F, F, F, F], [L, L, F], [F, F, L, F, L, F, F, F]];
  const code = `
AHEAD = {"right": (0, 1), "up": (-1, 0), "left": (0, -1), "down": (1, 0)}
SIDES = ["right", "up", "left", "down"]
for moves in ${JSON.stringify(lists)}:
    row, column, side, fence = ${YARD.start.row}, ${YARD.start.column}, 0, 0
    for number, move in enumerate(moves, 1):
        if move == "Turn left":
            side += 1
        elif move == "Turn right":
            side -= 1
        else:
            down, across = AHEAD[SIDES[side % 4]]
            if not (0 <= row + down < ${YARD.rows} and 0 <= column + across < ${YARD.columns}):
                fence = number
                break
            row, column = row + down, column + across
    print(row, column, side % 4, fence)
`;
  const mine = lists.map((l) => { const r = drive(l); return `${r.row} ${r.column} ${r.facing} ${r.fence}`; });
  expect((await py(code)).stdout.trim().split("\n")).toEqual(mine);
  expect(drive([F, F, F, L, F, F]).there).toBe(true);
  expect(drive([L, F, F, R, F, F, F]).there).toBe(true);
  // The third goal can be reached: the same instructions, another order, another place, no fence.
  const a = drive([F, L, F, F]), b = drive([L, F, F, F]);
  expect([a.fence, b.fence]).toEqual([0, 0]);
  expect(`${a.row},${a.column}`).not.toBe(`${b.row},${b.column}`);
});

it("the quote lab shows what Python shows, for every combination", async () => {
  for (const q of QUOTES) for (const t of TEXTS) {
    const r = await py(`print(${q}${t}${q})\n`), mine = quoted(q, t);
    expect([q, t, r.status === "ok", r.status === "ok" ? r.stdout.trimEnd() : lastLine(r.stderr)]).toEqual([q, t, mine.good, mine.shows]);
  }
}, 30_000);

it("a missing quote silences the whole program, a wrong name only the rest of it", async () => {
  for (const f of ["none", "quote", "name"] as Fault[]) for (const line of [1, 2, 3, 4]) {
    const r = await py(withFault(f, line).join("\n") + "\n"), mine = twoPasses(f, line);
    expect(r.stdout).toBe(MORNING.slice(0, mine.printed).map((t) => t + "\n").join(""));
    if (mine.error) expect(lastLine(r.stderr)).toBe(mine.error);
    else expect(r.status).toBe("ok");
  }
}, 30_000);

it("every program at the repair desk has this error in this line, and the repair works", async () => {
  for (const p of REPAIRS) {
    const r = await py(p.code.join("\n") + "\n");
    expect(lastLine(r.stderr)).toBe(p.error);
    expect([...r.stderr.matchAll(/line (\d+)/g)].map((m) => Number(m[1]))[0]).toBe(p.line);
    expect((await py(p.code.map((l, i) => (i + 1 === p.line ? p.put : l)).join("\n") + "\n")).status).toBe("ok");
    expect(p.fixes[p.right]).toBeTruthy();
  }
}, 30_000);
