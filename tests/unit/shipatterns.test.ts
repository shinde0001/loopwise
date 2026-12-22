import { expect, it } from "vitest";
import { ANCHOR_PARTS, anchorPattern, anchorSh, CARDS, CUTS, GLOBS, matchSh, NOTES, onlySh, PATHS, PIECES, regexSh, REPEATS, RES, trimSh, TYPED, type AnchorSet } from "@/components/lesson/shipatterns";
import { runner } from "@/lib/runner";

/** Runs a script whose answers end with a line "@@" each, and returns the lines of every answer. */
async function real(before: string, commands: string[]) {
  const r = await runner.run({ language: "bash", code: [before, ...commands.map((c) => `${c}\necho '@@'`)].join("\n"), stdin: "" });
  return r.stdout.split("@@\n").slice(0, -1).map((x) => x.split("\n").slice(0, -1));
}
const file = (name: string, lines: readonly string[]) => `cat > ${name} <<'END'\n${lines.join("\n")}\nEND`;

it("pattern lab matches real grep -E", async () => {
  const units = PIECES.flatMap((p) => ["", ...REPEATS].map((r) => p + r));
  const cases = ["H-[0-9]+", "H-[0-9]*", "H-.*", "[0-9]?H?-[a-z]+", ".?H?.?[0-9]?", ...units, ...units.flatMap((a) => units.map((b) => a + b))];
  for (let i = 0; i < cases.length; i += 60) {
    const some = cases.slice(i, i + 60);
    const got = await real(file("notes.txt", NOTES), some.flatMap((p) => [`grep -E -- '${p}' notes.txt`, `grep -oE -- '${p}' notes.txt`]));
    expect(got).toEqual(some.flatMap((p) => { const h = regexSh(NOTES, p); return [h.map((x) => x.line), onlySh(h)]; }));
  }
}, 60_000);

it("anchor lab matches real grep -E", async () => {
  const P = ANCHOR_PARTS;
  const cases: AnchorSet[] = P.start.flatMap((start) => P.letter.flatMap((letter) => P.digits.flatMap((digits) => P.end.map((end) => ({ start, letter, digits, end })))));
  const got = await real(file("cards.txt", CARDS.map(([c]) => c)), cases.map((c) => `grep -E '${anchorPattern(c)}' cards.txt`));
  expect(got).toEqual(cases.map(anchorSh));
  expect(anchorSh({ start: "^", letter: "(C|H|L)", digits: "[0-9]{4}", end: "$" })).toEqual(CARDS.filter(([, good]) => good).map(([c]) => c));
});

it("match lab matches real [[ =~ ]]", async () => {
  const cases = TYPED.flatMap((v) => RES.flatMap((re) => [true, false].map((q) => [v, re, q] as const)));
  const got = await real("", cases.map(([v, re, q]) => `card='${v}'; re='${re}'; [[ $card =~ ${q ? '"$re"' : "$re"} ]]; echo "$?"; for x in "\${BASH_REMATCH[@]}"; do echo "$x"; done`));
  expect(got).toEqual(cases.map(([v, re, q]) => { const m = matchSh(v, re, q); return m ? ["0", ...m] : ["1"]; }));
});

it("trim lab matches real expansions", async () => {
  const cases = PATHS.flatMap((p) => CUTS.flatMap((c) => GLOBS.map((g) => [p, c, g] as const)));
  const got = await real("", cases.map(([p, c, g]) => `path='${p}'; echo "\${path${c}${g}}"`));
  expect(got).toEqual(cases.map(([p, c, g]) => [trimSh(p, c, g).left]));
});
