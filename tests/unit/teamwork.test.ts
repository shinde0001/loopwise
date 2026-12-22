import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { blobId, compileWith, diffBody, labStart, layout, merge3, reached, WARN_FLAGS, WARN_PROGRAMS, git, newRepo, sha1, stamp, treeId, writeFile, type Repo } from "@/components/lesson/teamwork";

/* The git model is compared with REAL git, in a temporary folder outside the project. */
const haveGit = spawnSync("git", ["--version"]).status === 0;
const d = haveGit ? describe : describe.skip;

function realGit(dir: string, line: string, ts: number) {
  const env = {
    PATH: process.env.PATH ?? "", HOME: dir, LC_ALL: "C", GIT_CONFIG_GLOBAL: "/dev/null", GIT_CONFIG_NOSYSTEM: "1", GIT_EDITOR: "true", GIT_PAGER: "cat",
    GIT_AUTHOR_NAME: "You", GIT_AUTHOR_EMAIL: "you@bank.example", GIT_COMMITTER_NAME: "You", GIT_COMMITTER_EMAIL: "you@bank.example",
    GIT_AUTHOR_DATE: `${ts} +0000`, GIT_COMMITTER_DATE: `${ts} +0000`,
  } as unknown as NodeJS.ProcessEnv;
  let cmd = line;
  if (/^git init/.test(line)) cmd = "git init -q -b main";
  else if (/^git log/.test(line) && !line.includes("--no-decorate")) cmd = line + " --decorate";
  // switch and checkout write to two streams: in a terminal the file list comes first, so they run in a pseudo terminal
  const tty = /^git (switch|checkout|merge|commit)/.test(cmd);
  const r = tty ? spawnSync("script", ["-qec", cmd.replace("git ", "git -c color.ui=never "), "/dev/null"], { cwd: dir, env, encoding: "utf8" }) : spawnSync("sh", ["-c", `${cmd} 2>&1`], { cwd: dir, env, encoding: "utf8" });
  return r.stdout.replace(/\r/g, "").split(dir).join("/home/you/bank").replace(/hint: Waiting for your editor to close the file\.\.\. ?\n?/g, "");
}
const folder = () => mkdtempSync(path.join(tmpdir(), "loopwise-git-"));
const files = (dir: string) => Object.fromEntries(readdirSync(dir).filter((f) => f !== ".git").sort().map((f) => [f, readFileSync(path.join(dir, f), "utf8")]));

const stats: Record<string, number> = {};
function rng(seed: number) { let s = seed >>> 0; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 2 ** 32; }; }

/** Drives the model and real git with the same random steps. Returns the first difference, or null. */
export function compare(seed: number, steps: number, mode: "walk" | "duel" = "walk") {
  const rand = rng(seed), pick = <T,>(l: T[]) => l[Math.floor(rand() * l.length)];
  const dir = folder();
  try {
    let n = 0;
    const text = () => `value_${n++}`;
    let model: Repo = newRepo({ "fees.c": "int fee_for(int amount) {\n    if (amount <= 100) {\n        return 2;\n    }\n    return amount / 20;\n}\n" });
    writeFileSync(path.join(dir, "fees.c"), model.work["fees.c"]);
    const trail: string[] = [];
    const step = (line: string) => {
      trail.push(line);
      const got = git(model, line);
      if (got.out.startsWith("The lab") || got.out.startsWith("Real git shows")) return null; // a case that the lab says it does not do
      const want = realGit(dir, line, stamp(model.tick));
      model = got.repo;
      if (process.env.GIT_STATS) for (const k of ["CONFLICT", "Merge made", "Fast-forward", "Already up", "would be overwritten", "Unmerged", "Switched", "@@", "cannot do"]) if (got.out.includes(k)) stats[k] = (stats[k] ?? 0) + 1;
      if (!/^git init/.test(line) && got.out !== want) return `after:\n${trail.slice(-6).join("\n")}\nmodel: ${JSON.stringify(got.out)}\nreal:  ${JSON.stringify(want)}`;
      const mine = model.work, real = files(dir);
      if (JSON.stringify(mine) !== JSON.stringify(real)) return `after:\n${trail.join("\n")}\nfolder differs\nmodel ${JSON.stringify(mine)}\nreal ${JSON.stringify(real)}`;
      return null;
    };
    for (const l of ["git init", "git status", "git add fees.c", "git status", 'git commit -m "first"']) { const first = step(l); if (first) return first; }
    const edit = (name: string, change: (l: string[]) => void) => {
      const old = (model.work[name] ?? "").split("\n").slice(0, -1);
      change(old);
      const t = old.length ? old.join("\n") + "\n" : "";
      model = writeFile(model, name, t);
      writeFileSync(path.join(dir, name), t);
      trail.push(`(edit ${name}: ${JSON.stringify(t)})`);
    };
    if (mode === "duel") {
      const pool = Array.from({ length: 14 }, (_, k) => `line ${k}`);
      const rewrite = (name: string) => edit(name, (l) => { for (let k = Math.floor(rand() * 2) + 1; k > 0; k--) { const at = Math.floor(rand() * (l.length + 1)), w = rand(), x = pick(pool) + (rand() < 0.5 ? "!" : ""); if (w < 0.5 && l.length) l[Math.min(at, l.length - 1)] = x; else if (w < 0.8) l.splice(at, 0, x); else if (l.length > 3) l.splice(Math.min(at, l.length - 1), 1); } });
      const all = (m: string) => { const a = step("git add ."); return a ?? step(`git commit -m "${m}"`); };
      let bad: string | null = null;
      edit("fees.c", (l) => { l.length = 0; for (let k = 0; k < 8 + Math.floor(rand() * 9); k++) l.push(`base ${k}`); });
      if ((bad = all("base"))) return bad;
      if ((bad = step("git switch -c b0"))) return bad;
      for (let k = Math.floor(rand() * 3) + 1; k > 0; k--) { rewrite("fees.c"); if (rand() < 0.2) edit("notes.txt", (l) => l.push(pick(pool))); if ((bad = all(`b0 ${k}`))) return bad; }
      if ((bad = step("git switch main"))) return bad;
      for (let k = Math.floor(rand() * 3); k > 0; k--) { rewrite("fees.c"); if (rand() < 0.2) edit("notes.txt", (l) => l.push(pick(pool))); if ((bad = all(`main ${k}`))) return bad; }
      if (rand() < 0.2) rewrite("fees.c");
      for (const l of [rand() < 0.5 ? "git merge b0" : "git merge b0", "git status", "git log --oneline"]) if ((bad = step(l))) return bad;
      if (model.merge) {
        const un = Object.keys(model.merge.unmerged);
        const how = rand();
        if (how < 0.25) { if ((bad = step("git merge --abort"))) return bad; if ((bad = step("git status"))) return bad; }
        else {
          for (const p of un) { if (how < 0.6) edit(p, (l) => { for (let k = l.length - 1; k >= 0; k--) if (/^(<<<<<<<|=======|>>>>>>>)/.test(l[k])) l.splice(k, 1); }); if ((bad = step(`git add ${p}`))) return bad; if ((bad = step("git status"))) return bad; }
          for (const l of ["git commit", "git status", "git log"]) if ((bad = step(l))) return bad;
        }
      }
      return null;
    }
    for (let i = 0; i < steps; i++) {
      const roll = rand();
      let line = "";
      if (roll < 0.3) {
        const name = pick(["fees.c", "fees.c", "fees.c", "notes.txt"]);
        const old = (model.work[name] ?? "").split("\n").slice(0, -1);
        const k = Math.floor(rand() * 3), at = Math.floor(rand() * (old.length + 1));
        if (!old.length) old.push(text(), text(), text());
        else if (k === 0) old[Math.min(at, old.length - 1)] = text();
        else if (k === 1) old.splice(at, 0, text());
        else if (old.length > 2) old.splice(Math.min(at, old.length - 1), 1);
        const t = old.join("\n") + "\n";
        model = writeFile(model, name, t);
        writeFileSync(path.join(dir, name), t);
        trail.push(`(edit ${name}: ${JSON.stringify(t)})`);
        continue;
      } else if (roll < 0.38) line = pick(["git add .", "git add fees.c", "git add notes.txt", "git add -A"]);
      else if (roll < 0.52) line = `git commit -m "change ${i}"`;
      else if (roll < 0.57) line = "git commit -am \"all tracked\"";
      else if (roll < 0.66) line = "git status";
      else if (roll < 0.70) line = pick(["git diff", "git diff --staged"]);
      else if (roll < 0.75) line = pick(["git log --oneline", "git log", "git log --oneline --no-decorate"]);
      else if (roll < 0.80) line = pick(["git branch", `git branch b${i % 3}`, "git branch -d b0", "git branch -d b1"]);
      else if (roll < 0.88) line = pick(["git switch main", "git switch b0", "git switch b1", "git switch -c b" + (i % 3), "git checkout main", "git checkout -b b2"]);
      else if (roll < 0.96) line = pick(["git merge b0", "git merge b1", "git merge b2", "git merge main"]);
      else if (roll < 0.98) line = "git merge --abort";
      else line = pick(["git restore fees.c", "git restore --staged fees.c", "git restore --staged notes.txt"]);
      if (line.startsWith("git commit") && model.merge && rand() < 0.5) line = "git commit";
      const bad = step(line); if (bad) return bad;
    }
    return null;
  } finally { rmSync(dir, { recursive: true, force: true }); }
}

d("git model against real git", () => {
  it("ids are the real ids", () => {
    const dir = folder();
    try {
      let r = newRepo({ "a.txt": "one\ntwo\n" });
      r = git(r, "git init").repo; r = git(r, "git add .").repo;
      writeFileSync(path.join(dir, "a.txt"), "one\ntwo\n");
      const ts = stamp(0);
      r = git(r, 'git commit -m "first"').repo;
      realGit(dir, "git init", 0); realGit(dir, "git add .", 0); realGit(dir, 'git commit -m "first"', ts);
      const id = spawnSync("git", ["rev-parse", "HEAD"], { cwd: dir, encoding: "utf8" }).stdout.trim();
      expect(r.branches.main).toBe(id);
      expect(blobId("one\ntwo\n")).toBe(spawnSync("git", ["hash-object", "a.txt"], { cwd: dir, encoding: "utf8" }).stdout.trim());
      expect(treeId({ "a.txt": "one\ntwo\n" })).toBe(spawnSync("git", ["rev-parse", "HEAD^{tree}"], { cwd: dir, encoding: "utf8" }).stdout.trim());
    } finally { rmSync(dir, { recursive: true, force: true }); }
  });
  it("two branches that change the same file merge like in real git, with and without conflicts", { timeout: 300000 }, () => {
    const seeds = Number(process.env.GIT_DUEL ?? 25);
    for (let s = 1; s <= seeds; s++) { const bad = compare(s, 0, "duel"); if (bad) throw new Error(`duel seed ${s}\n${bad}`); }
    if (process.env.GIT_STATS) process.stderr.write(JSON.stringify(stats) + "\n");
  });
  it("the first minutes of a new repository print what real git prints", () => {
    const dir = folder();
    try {
      let model = newRepo({ "fees.c": "int fee_for(int amount) {\n    return 2;\n}\n", "notes.txt": "one\ntwo\n" });
      for (const f of Object.keys(model.work)) writeFileSync(path.join(dir, f), model.work[f]);
      const lines = ["git status", "git init", "git status", "git add fees.c", "git status", "git commit -m \"First version\"", "git status", "git add nothing.c", "git add .", "git commit -m \"Notes\"", "git status", "git log", "git log --oneline", "git branch", "git branch fast", "git branch", "git switch fast", "git switch nothing", "git switch -c fast", "git commit -m \"again\"", "git merge fast", "git merge main", "git branch -d fast", "git switch main", "git branch -d fast", "git frobnicate"];
      for (const line of lines) {
        const got = git(model, line);
        if (got.out.startsWith("The lab does not know")) continue;
        const want = realGit(dir, line, stamp(model.tick));
        model = got.repo;
        if (!/^git init/.test(line)) expect({ line, out: got.out }).toEqual({ line, out: want });
      }
    } finally { rmSync(dir, { recursive: true, force: true }); }
  });
  it("random sessions print exactly what real git prints", { timeout: 300000 }, () => {
    const seeds = Number(process.env.GIT_FUZZ ?? 12);
    if (process.env.GIT_STATS) setTimeout(() => console.log(stats), 0);
    for (let s = 1; s <= seeds; s++) { const bad = compare(s, 45); if (bad) throw new Error(`seed ${s}\n${bad}`); }
  });
});

describe("flag lab replays real gcc 11 output", () => {
  const haveGcc = spawnSync("gcc", ["--version"]).status === 0;
  (haveGcc ? it : it.skip)("every program and every set of flags gives the same text and the same build result as gcc", () => {
    const dir = folder();
    try {
      for (const [name, p] of Object.entries(WARN_PROGRAMS)) {
        writeFileSync(path.join(dir, name), p.source);
        for (let m = 0; m < 32; m++) {
          const on = WARN_FLAGS.filter((_, i) => m & (1 << i));
          const r = spawnSync("gcc", ["-std=c17", "-c", ...on, "-fdiagnostics-path-format=separate-events", "-fno-diagnostics-show-caret", name, "-o", "/dev/null"], { cwd: dir, encoding: "utf8", env: { PATH: process.env.PATH ?? "", LC_ALL: "C.UTF-8" } as unknown as NodeJS.ProcessEnv });
          const mine = compileWith(name, new Set(on));
          expect({ name, on, text: mine.text, built: mine.built }).toEqual({ name, on, text: r.stderr, built: r.status === 0 });
        }
      }
    } finally { rmSync(dir, { recursive: true, force: true }); }
  });
});

describe("small pieces", () => {
  it("sha1 matches known values", () => {
    const hex = (s: string) => [...sha1(new TextEncoder().encode(s))].map((x) => x.toString(16).padStart(2, "0")).join("");
    expect(hex("abc")).toBe("a9993e364706816aba3e25717850c26c9cd0d89d");
    expect(hex("")).toBe("da39a3ee5e6b4b0d3255bfef95601890afd80709");
    expect(hex("a".repeat(1000))).toBe("291e9a6c66994949b57ba5e650361e98fc36b1ba");
  });
  it("merge3: far apart changes merge, touching changes conflict, same change is fine", () => {
    const b = ["a", "b", "c", "d", "e", "f", "g"];
    expect(merge3(b, ["A", ...b.slice(1)], [...b.slice(0, 6), "G"], "x")).toEqual({ lines: ["A", "b", "c", "d", "e", "f", "G"], conflicts: 0 });
    expect(merge3(b, ["a", "B", ...b.slice(2)], ["a", "b", "C", ...b.slice(3)], "x").conflicts).toBe(1);
    expect(merge3(b, ["a", "X", ...b.slice(2)], ["a", "X", ...b.slice(2)], "x")).toEqual({ lines: ["a", "X", "c", "d", "e", "f", "g"], conflicts: 0 });
    expect(merge3(b, ["a", "X", ...b.slice(2)], ["a", "Y", ...b.slice(2)], "feature").lines).toEqual(["a", "<<<<<<< HEAD", "X", "=======", "Y", ">>>>>>> feature", "c", "d", "e", "f", "g"]);
  });
  it("diffBody writes the hunk header", () => { expect(diffBody(["a", "b", "c"], ["a", "B", "c"])).toEqual(["@@ -1,3 +1,3 @@", " a", "-b", "+B", " c"]); });
  it("layout puts the branches in lanes and counts steps from the first commit", () => {
    let r = labStart("team");
    for (const l of ["git switch -c fix", "git switch main"]) r = git(r, l).repo;
    r = writeFile(git(r, "git switch fix").repo, "fees.c", "x\n"); r = git(git(r, "git add .").repo, 'git commit -m "x"').repo;
    const l = layout(r);
    expect(l.nodes.map((n) => [n.x, n.y])).toEqual([[0, 0], [1, 0], [2, 1]]);
    expect(l.nodes[2].labels).toEqual(["fix"]);
  });
  it("goals: a branch, a fast-forward, a conflict and its resolution are noticed", () => {
    let r = labStart("team"); const won = new Set<string>();
    const go = (line: string) => { const before = r; const res = git(r, line); r = res.repo; for (const g of reached("team", line, before, res, won)) won.add(g); };
    go("git switch -c fix"); go("git switch main");
    r = writeFile(r, "fees.c", FEES_CHANGED("main")); go("git commit -am \"main\"");
    go("git switch fix"); r = writeFile(r, "fees.c", FEES_CHANGED("fix")); go("git commit -am \"fix\"");
    go("git switch main"); go("git merge fix");
    expect([...won]).toContain("conflict");
    r = writeFile(r, "fees.c", "ok\n"); go("git add fees.c"); go("git commit");
    expect([...won].sort()).toEqual(["branch", "conflict", "resolved"]);
  });
});
const FEES_CHANGED = (w: string) => `int fee_for(int amount) {\n    if (amount <= 100) {\n        return ${w === "main" ? 3 : 4};\n    }\n    if (amount > 1000) {\n        return 50;\n    }\n    return amount / 20;\n}\n`;
