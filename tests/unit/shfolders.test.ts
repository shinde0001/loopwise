import { describe, expect, it } from "vitest";
import { cdSh, FOLDERS_SH, globSh, HOME_SH, HUNT_SH, LINES_SH, LS_WORDS, lsSh, partsSh, PLACES_SH, type PlaceSh } from "@/components/lesson/shfolders";
import { runner } from "@/lib/runner";

const run = async (code: string) => (await runner.run({ language: "bash", code, stdin: "" })).stdout;

it("the lab knows the same names as the practice folder", async () => {
  for (const [dir, names] of Object.entries(FOLDERS_SH).filter(([d]) => d.startsWith(HOME_SH))) {
    expect(await run(`ls -A '${dir}'`)).toBe(names.join("\n") + "\n");
  }
});

it("ls with words and -F prints what real ls prints", async () => {
  const cases: string[][] = [[], ...LS_WORDS.map((w) => [w]), ["logs", "books"], ["todo.txt", "old"], ["Books", "books"], ["photos", "todo.txt", "Books", "logs"]];
  for (const words of cases) for (const mark of [false, true]) {
    expect(await run(`ls ${mark ? "-F" : ""} ${words.join(" ")}`), `${mark} ${words}`).toBe(lsSh(words, mark) + "\n");
  }
}, 60_000);

it("cd moves like the real cd, and fails with the same words", async () => {
  const words = ["", "~", "~/logs", "..", "../..", "../books", ".", "./old", "logs", "books/", "/", "/home", `${HOME_SH}/photos`, "todo.txt", "todo.txt/", "todo.txt/..", "nothing", "nothing/..", "old/../logs", "../../..", "/home//student/"];
  for (const from of [HOME_SH, `${HOME_SH}/logs`, "/home"]) {
    const script = words.map((w) => `cd ${from}; cd ${w}; pwd`).join("\n");
    const real = (await run(script)).trim().split("\n");
    let i = 0;
    for (const word of words) {
      const r = cdSh({ at: from, before: null }, word);
      if (r.error) expect(real[i++], word).toContain(r.error);
      expect(real[i++], `${from}: cd ${word}`).toBe(r.at);
    }
  }
}, 60_000);

it("cd - goes back to the folder before", () => {
  let p: PlaceSh = { at: HOME_SH, before: null };
  expect(cdSh(p, "-").error).toBeDefined();
  p = cdSh(p, "books");
  p = cdSh(p, "-");
  expect(p).toEqual({ at: HOME_SH, before: `${HOME_SH}/books` });
});

describe("the long line", () => {
  it("is split correctly, also in the real output", async () => {
    for (const h of HUNT_SH) expect(partsSh(LINES_SH[h.line])![h.part]).toBeTruthy();
    expect(partsSh(LINES_SH[3])).toMatchObject({ type: "-", size: "8", name: "my notes.tmp", date: "Jan 12  2024" });
    const real = (await run("ls -l old")).trim().split("\n").slice(1).map((l) => partsSh(l)!);
    expect(real.map((p) => [p.type, p.size, p.name])).toEqual([["-", "8", "my notes.tmp"], ["-", "6", "notes.tmp"], ["-", "20", "report-2023.txt"], ["-", "20", "report-2024.txt"]]);
  });
});

it("patterns match exactly what Bash matches", async () => {
  const patterns = ["*", "*.jpg", "*.txt", "room-?.jpg", "room-[23].jpg", "room-[2-3]*", "room-[!1].jpg", "room-[^1].jpg", "*.pdf", "*notes*", "??????????????", "*.tmp", "[mn]*", ".*", ".s*", "*s", "[A-Z]*", "[a-c]*", "??????", "*[0-9].txt", "[", "a[", "[]", "*[", "r*-*", "notes.tmp", "plain", "[.]*", "?settings"];
  for (const [, dir] of PLACES_SH) {
    const real = await run(`cd ${dir}\n` + patterns.map((p) => `printf '%s|' ${p}; echo`).join("\n"));
    expect(real.trimEnd().split("\n"), dir).toEqual(patterns.map((p) => globSh(p, dir).words.join("|") + "|"));
  }
}, 60_000);
