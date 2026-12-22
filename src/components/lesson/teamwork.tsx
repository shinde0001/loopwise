"use client";
import { useRef, useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the module "Build tools and Git".
   Part 1 is a small MODEL of git: files, commits, branches, merge and conflicts. Every id in it is a real git id (SHA-1 of the real objects),
   because the lab always uses the same name, e-mail and clock. The unit test runs real git in a temporary folder and compares the output. */

/* ---------- SHA-1, so that commit ids are the real ones ---------- */
export function sha1(data: Uint8Array): Uint8Array {
  const h = [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476, 0xc3d2e1f0];
  const l = data.length, total = ((l + 9 + 63) >> 6) << 6;
  const buf = new Uint8Array(total);
  buf.set(data); buf[l] = 0x80;
  const dv = new DataView(buf.buffer);
  dv.setUint32(total - 4, (l * 8) >>> 0); dv.setUint32(total - 8, Math.floor((l * 8) / 2 ** 32));
  const w = new Uint32Array(80);
  for (let o = 0; o < total; o += 64) {
    for (let i = 0; i < 16; i++) w[i] = dv.getUint32(o + i * 4);
    for (let i = 16; i < 80; i++) { const x = w[i - 3] ^ w[i - 8] ^ w[i - 14] ^ w[i - 16]; w[i] = (x << 1) | (x >>> 31); }
    let [a, b, c, d, e] = h;
    for (let i = 0; i < 80; i++) {
      let f: number, k: number;
      if (i < 20) { f = (b & c) | (~b & d); k = 0x5a827999; } else if (i < 40) { f = b ^ c ^ d; k = 0x6ed9eba1; } else if (i < 60) { f = (b & c) | (b & d) | (c & d); k = 0x8f1bbcdc; } else { f = b ^ c ^ d; k = 0xca62c1d6; }
      const t = (((a << 5) | (a >>> 27)) + f + e + k + w[i]) >>> 0;
      e = d; d = c; c = (b << 30) | (b >>> 2); b = a; a = t;
    }
    h[0] = (h[0] + a) >>> 0; h[1] = (h[1] + b) >>> 0; h[2] = (h[2] + c) >>> 0; h[3] = (h[3] + d) >>> 0; h[4] = (h[4] + e) >>> 0;
  }
  const out = new Uint8Array(20), odv = new DataView(out.buffer);
  h.forEach((x, i) => odv.setUint32(i * 4, x));
  return out;
}
const hexOf = (u: Uint8Array) => [...u].map((x) => x.toString(16).padStart(2, "0")).join("");
const bytes = (s: string) => new TextEncoder().encode(s);
const join = (...p: Uint8Array[]) => { const o = new Uint8Array(p.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of p) { o.set(x, i); i += x.length; } return o; };
/** The id git gives to an object: SHA-1 of "kind size", a zero byte, and the content. */
const objectId = (kind: string, body: Uint8Array) => sha1(join(bytes(`${kind} ${body.length}\0`), body));
export const blobId = (text: string) => hexOf(objectId("blob", bytes(text)));
export const treeId = (files: Files) => hexOf(objectId("tree", join(...Object.keys(files).sort().map((n) => join(bytes(`100644 ${n}\0`), objectId("blob", bytes(files[n])))))));

/* ---------- lines and differences ---------- */
export type Files = Record<string, string>;
export const toLines = (t: string) => (t === "" ? [] : t.replace(/\n$/, "").split("\n"));
export const fromLines = (l: string[]) => (l.length ? l.join("\n") + "\n" : "");
export const tidy = (t: string) => fromLines(toLines(t.replace(/\r/g, "")));

export interface Hunk { a1: number; a2: number; b1: number; b2: number }
/** The changed blocks between two lists of lines (the longest common subsequence decides what stays). */
export function diffHunks(a: string[], b: string[]): Hunk[] {
  let s = 0;
  while (s < a.length && s < b.length && a[s] === b[s]) s++;
  let ea = a.length, eb = b.length;
  while (ea > s && eb > s && a[ea - 1] === b[eb - 1]) { ea--; eb--; }
  const n = ea - s, m = eb - s;
  const L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = a[s + i] === b[s + j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out: Hunk[] = [];
  let i = 0, j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && a[s + i] === b[s + j]) { i++; j++; continue; }
    const a1 = s + i, b1 = s + j;
    while ((i < n || j < m) && !(i < n && j < m && a[s + i] === b[s + j])) {
      if (j < m && (i >= n || L[i][j + 1] >= L[i + 1][j])) j++; else i++;
    }
    out.push({ a1, a2: s + i, b1, b2: s + j });
  }
  return out;
}
const rangeText = (start: number, len: number) => `${len === 0 ? start : start + 1}${len === 1 ? "" : `,${len}`}`;
/** The part of `git diff` after the "+++" line: hunks with 3 lines of context. */
export function diffBody(a: string[], b: string[]): string[] {
  const groups: Hunk[][] = [];
  for (const h of diffHunks(a, b)) { const g = groups[groups.length - 1]; if (g && h.a1 - g[g.length - 1].a2 <= 6) g.push(h); else groups.push([h]); }
  const out: string[] = [];
  for (const g of groups) {
    const first = g[0], last = g[g.length - 1];
    const s = Math.max(0, first.a1 - 3), e = Math.min(a.length, last.a2 + 3);
    const bs = first.b1 - (first.a1 - s), be = last.b2 + (e - last.a2);
    let fn = "";
    for (let k = s - 1; k >= 0; k--) if (/^[A-Za-z_$]/.test(a[k])) { fn = " " + a[k].slice(0, 80).trimEnd(); break; }
    out.push(`@@ -${rangeText(s, e - s)} +${rangeText(bs, be - bs)} @@${fn}`);
    let pos = s;
    for (const h of g) {
      for (; pos < h.a1; pos++) out.push(" " + a[pos]);
      for (let k = h.a1; k < h.a2; k++) out.push("-" + a[k]);
      for (let k = h.b1; k < h.b2; k++) out.push("+" + b[k]);
      pos = h.a2;
    }
    for (; pos < e; pos++) out.push(" " + a[pos]);
  }
  return out;
}
const short = (id: string) => id.slice(0, 7);
export function diffText(from: Files, to: Files): string {
  const out: string[] = [];
  for (const p of [...new Set([...Object.keys(from), ...Object.keys(to)])].sort()) {
    const x = from[p], y = to[p];
    if (x === y) continue;
    out.push(`diff --git a/${p} b/${p}`);
    if (x === undefined) out.push("new file mode 100644", `index 0000000..${short(blobId(y))}`);
    else if (y === undefined) out.push("deleted file mode 100644", `index ${short(blobId(x))}..0000000`);
    else out.push(`index ${short(blobId(x))}..${short(blobId(y))} 100644`);
    out.push(x === undefined ? "--- /dev/null" : `--- a/${p}`, y === undefined ? "+++ /dev/null" : `+++ b/${p}`, ...diffBody(toLines(x ?? ""), toLines(y ?? "")));
  }
  return out.length ? out.join("\n") + "\n" : "";
}
/** The summary that commit, merge and fast-forward print: names with +/-, and the totals. */
export function statText(from: Files, to: Files, withBars: boolean): string {
  const rows: { p: string; ins: number; del: number }[] = [];
  const modes: string[] = [];
  for (const p of [...new Set([...Object.keys(from), ...Object.keys(to)])].sort()) {
    if (from[p] === to[p]) continue;
    let ins = 0, del = 0;
    for (const h of diffHunks(toLines(from[p] ?? ""), toLines(to[p] ?? ""))) { del += h.a2 - h.a1; ins += h.b2 - h.b1; }
    rows.push({ p, ins, del });
    if (from[p] === undefined) modes.push(` create mode 100644 ${p}`);
    if (to[p] === undefined) modes.push(` delete mode 100644 ${p}`);
  }
  if (!rows.length) return "";
  const w = Math.max(...rows.map((r) => r.p.length)), nw = Math.max(...rows.map((r) => String(r.ins + r.del).length));
  const out = withBars ? rows.map((r) => ` ${r.p.padEnd(w)} | ${String(r.ins + r.del).padStart(nw)} ${"+".repeat(r.ins)}${"-".repeat(r.del)}`.trimEnd()) : [];
  const ti = rows.reduce((n, r) => n + r.ins, 0), td = rows.reduce((n, r) => n + r.del, 0);
  const parts = [`${rows.length} file${rows.length === 1 ? "" : "s"} changed`];
  if (ti) parts.push(`${ti} insertion${ti === 1 ? "" : "s"}(+)`);
  if (td) parts.push(`${td} deletion${td === 1 ? "" : "s"}(-)`);
  return [...out, ` ${parts.join(", ")}`, ...modes].join("\n") + "\n";
}

/* ---------- three-way merge of the lines of one file ---------- */
type Item = { k: "plain"; lines: string[] } | { k: "ours" | "theirs" | "same" | "conflict"; o: string[]; t: string[] };
/** Merges two changed versions of a file, like git does: changes that touch each other conflict. Returns the new lines and the number of conflicts. */
export function merge3(base: string[], ours: string[], theirs: string[], name: string) {
  const hA = diffHunks(base, ours), hB = diffHunks(base, theirs);
  const items: Item[] = [];
  let ia = 0, ib = 0, pos = 0, shA = 0, shB = 0;
  while (ia < hA.length || ib < hB.length) {
    const start = Math.min(ia < hA.length ? hA[ia].a1 : Infinity, ib < hB.length ? hB[ib].a1 : Infinity);
    if (start > pos) items.push({ k: "plain", lines: base.slice(pos, start) });
    let end = start, dA = 0, dB = 0, nA = 0, nB = 0;
    for (;;) {
      if (ia < hA.length && hA[ia].a1 <= end) { const h = hA[ia++]; end = Math.max(end, h.a2); dA += h.b2 - h.b1 - (h.a2 - h.a1); nA++; continue; }
      if (ib < hB.length && hB[ib].a1 <= end) { const h = hB[ib++]; end = Math.max(end, h.a2); dB += h.b2 - h.b1 - (h.a2 - h.a1); nB++; continue; }
      break;
    }
    const o = ours.slice(start + shA, end + shA + dA), t = theirs.slice(start + shB, end + shB + dB);
    items.push({ k: nB === 0 ? "ours" : nA === 0 ? "theirs" : o.join("\n") === t.join("\n") && o.length === t.length ? "same" : "conflict", o, t });
    shA += dA; shB += dB; pos = end;
  }
  if (pos < base.length) items.push({ k: "plain", lines: base.slice(pos) });
  // refine: inside a conflict, lines that both sides share are not part of it
  const refined: Item[] = [];
  for (const it of items) {
    if (it.k !== "conflict") { refined.push(it); continue; }
    let po = 0, pt = 0;
    for (const h of diffHunks(it.o, it.t)) {
      if (h.a1 > po) refined.push({ k: "plain", lines: it.o.slice(po, h.a1) });
      refined.push({ k: "conflict", o: it.o.slice(h.a1, h.a2), t: it.t.slice(h.b1, h.b2) });
      po = h.a2; pt = h.b2;
    }
    if (po < it.o.length) refined.push({ k: "plain", lines: it.o.slice(po) });
    void pt;
  }
  // simplify: two conflicts that are separated by at most 3 lines become one
  const flat: Item[] = [];
  for (const it of refined) {
    const prev = flat[flat.length - 1], prev2 = flat[flat.length - 2];
    if (it.k === "conflict" && prev && prev.k === "plain" && prev.lines.length <= 3 && prev2 && prev2.k === "conflict") {
      flat.splice(flat.length - 2, 2, { k: "conflict", o: [...prev2.o, ...prev.lines, ...it.o], t: [...prev2.t, ...prev.lines, ...it.t] });
    } else if (it.k === "conflict" && prev && prev.k === "conflict") {
      flat.splice(flat.length - 1, 1, { k: "conflict", o: [...prev.o, ...it.o], t: [...prev.t, ...it.t] });
    } else flat.push(it);
  }
  const out: string[] = [];
  let conflicts = 0;
  for (const it of flat) {
    if (it.k === "plain") out.push(...it.lines);
    else if (it.k === "theirs") out.push(...it.t);
    else if (it.k !== "conflict") out.push(...it.o);
    else { conflicts++; out.push("<<<<<<< HEAD", ...it.o, "=======", ...it.t, `>>>>>>> ${name}`); }
  }
  return { lines: out, conflicts };
}

/* ---------- the repository ---------- */
export interface Commit { id: string; parents: string[]; message: string; files: Files; ts: number }
export interface MergeState { other: string; name: string; touched: string[]; unmerged: Record<string, "both modified" | "both added"> }
export interface Repo {
  ready: boolean; head: string; work: Files; index: Files;
  commits: Record<string, Commit>; branches: Record<string, string>; merge: MergeState | null; tick: number;
}
export const WHO = "You <you@bank.example>";
/** The clock of the lab: commit number n is made 1 day, 1 hour, 1 minute and 1 second after commit n-1. */
export const CLOCK = { start: 1700000000, step: 90061 };
export const newRepo = (work: Files = {}): Repo => ({ ready: false, head: "main", work: { ...work }, index: {}, commits: {}, branches: {}, merge: null, tick: 0 });
export const headId = (r: Repo) => r.branches[r.head];
export const headFiles = (r: Repo): Files => (headId(r) ? r.commits[headId(r)].files : {});
export const stamp = (n: number) => CLOCK.start + n * CLOCK.step;
export function commitText(tree: string, parents: string[], message: string, ts: number) {
  return `tree ${tree}\n${parents.map((p) => `parent ${p}\n`).join("")}author ${WHO} ${ts} +0000\ncommitter ${WHO} ${ts} +0000\n\n${message}\n`;
}
const clone = (r: Repo): Repo => JSON.parse(JSON.stringify(r));
function makeCommit(r: Repo, files: Files, parents: string[], message: string): Commit {
  const ts = stamp(r.tick++);
  const id = hexOf(objectId("commit", bytes(commitText(treeId(files), parents, message, ts))));
  const c: Commit = { id, parents, message, files: { ...files }, ts };
  r.commits[id] = c;
  r.branches[r.head] = id;
  return c;
}
/** Changes to a file in the working folder (the student types them in an editor). */
export function writeFile(r: Repo, name: string, text: string): Repo { const n = clone(r); n.work[name] = tidy(text); return n; }

const ancestors = (r: Repo, id: string) => { const seen = new Set<string>(); const go = (x: string) => { if (seen.has(x)) return; seen.add(x); r.commits[x].parents.forEach(go); }; go(id); return seen; };
/** All commits that can be reached from `id`, newest first. */
export const history = (r: Repo, id: string | undefined) => (id ? [...ancestors(r, id)].map((x) => r.commits[x]).sort((a, b) => b.ts - a.ts) : []);
/** The common ancestors that no other common ancestor builds on. More than one means a criss-cross merge, which the lab does not do. */
export function mergeBases(r: Repo, a: string, b: string) {
  const A = ancestors(r, a), common = [...ancestors(r, b)].filter((x) => A.has(x));
  return common.filter((x) => !common.some((y) => y !== x && ancestors(r, y).has(x)));
}

type Section = { head: string[]; rows: string[] };
export function statusText(r: Repo, forCommit = false): string {
  const H = headFiles(r), un = r.merge?.unmerged ?? {};
  const staged: string[] = [], unstaged: string[] = [], untracked: string[] = [];
  const names = new Set([...Object.keys(H), ...Object.keys(r.index), ...Object.keys(r.work)]);
  const mark = (label: string, p: string) => `\t${label.padEnd(12)}${p}`;
  for (const p of [...names].sort()) {
    if (p in un) continue;
    if (r.index[p] !== H[p]) staged.push(mark(H[p] === undefined ? "new file:" : r.index[p] === undefined ? "deleted:" : "modified:", p));
    if (p in r.index && r.work[p] !== r.index[p]) unstaged.push(mark(r.work[p] === undefined ? "deleted:" : "modified:", p));
    if (!(p in r.index) && p in r.work) untracked.push(`\t${p}`);
  }
  const out: string[] = [`On branch ${r.head}`];
  const unmerged = Object.keys(un).sort();
  if (!headId(r)) out.push("", forCommit ? "Initial commit" : "No commits yet", "");
  if (r.merge && unmerged.length) out.push("You have unmerged paths.", '  (fix conflicts and run "git commit")', '  (use "git merge --abort" to abort the merge)', "");
  else if (r.merge) out.push("All conflicts fixed but you are still merging.", '  (use "git commit" to conclude merge)', "");
  const sec = (s: Section) => out.push(...s.head, ...s.rows, "");
  if (staged.length) sec({ head: ["Changes to be committed:", ...(r.merge ? [] : [headId(r) ? '  (use "git restore --staged <file>..." to unstage)' : '  (use "git rm --cached <file>..." to unstage)'])], rows: staged });
  if (unmerged.length) sec({ head: ["Unmerged paths:", '  (use "git add <file>..." to mark resolution)'], rows: unmerged.map((p) => `\t${(un[p] + ":").padEnd(17)}${p}`) });
  if (unstaged.length) sec({ head: ["Changes not staged for commit:", '  (use "git add <file>..." to update what will be committed)', '  (use "git restore <file>..." to discard changes in working directory)'], rows: unstaged });
  if (untracked.length) sec({ head: ["Untracked files:", '  (use "git add <file>..." to include in what will be committed)'], rows: untracked });
  if (!staged.length && !(r.merge && !unmerged.length)) {
    out.push(unstaged.length || unmerged.length ? 'no changes added to commit (use "git add" and/or "git commit -a")'
      : untracked.length ? 'nothing added to commit but untracked files present (use "git add" to track)'
      : !headId(r) ? 'nothing to commit (create/copy files and use "git add" to track)' : "nothing to commit, working tree clean");
  }
  return out.join("\n") + "\n";
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const two = (n: number) => String(n).padStart(2, "0");
export function dateText(ts: number) {
  const d = new Date(ts * 1000);
  return `${DAYS[d.getUTCDay()]} ${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()} ${two(d.getUTCHours())}:${two(d.getUTCMinutes())}:${two(d.getUTCSeconds())} ${d.getUTCFullYear()} +0000`;
}
const decorations = (r: Repo, id: string) => {
  const names = Object.keys(r.branches).filter((b) => r.branches[b] === id).sort().reverse();
  const parts = names.map((b) => (b === r.head ? `HEAD -> ${b}` : b));
  parts.sort((a, b) => (a.startsWith("HEAD") ? -1 : b.startsWith("HEAD") ? 1 : 0));
  return parts.length ? ` (${parts.join(", ")})` : "";
};
const NOT_GIT = "fatal: not a git repository (or any of the parent directories): .git\n";

/** Words of a typed line. Quotes keep words together. */
export function words(line: string): string[] {
  const out: string[] = [];
  const re = /"([^"]*)"|'([^']*)'|(\S+)/g;
  for (let m = re.exec(line); m; m = re.exec(line)) out.push(m[1] ?? m[2] ?? m[3]);
  return out;
}

export interface Result { repo: Repo; out: string }
/** Runs one git command on a copy of the repository. */
export function git(repo: Repo, line: string): Result {
  const a = words(line);
  const r = clone(repo);
  const say = (out: string): Result => ({ repo: r, out });
  const fail = (out: string): Result => ({ repo, out });
  if (a[0] !== "git") return fail(`${a[0] ?? ""}: only git commands work in this lab.\n`);
  const cmd = a[1], args = a.slice(2);
  if (!cmd) return fail("usage: git <command> [<args>]\n");
  if (cmd === "init") {
    if (r.ready) return fail("Reinitialized existing Git repository in /home/you/bank/.git/\n");
    r.ready = true; r.head = "main";
    return say("Initialized empty Git repository in /home/you/bank/.git/\n");
  }
  if (!r.ready) return fail(NOT_GIT);
  const H = headFiles(r), flags = args.filter((x) => x.startsWith("-")), rest = args.filter((x) => !x.startsWith("-"));
  switch (cmd) {
    case "status": return say(statusText(r));
    case "add": {
      if (!args.length) return fail("Nothing specified, nothing added.\n");
      const unmerged = r.merge?.unmerged ?? {};
      const everything = rest.includes(".") || flags.includes("-A") || flags.includes("--all");
      const paths = everything ? [...new Set([...Object.keys(r.work), ...Object.keys(r.index)])] : rest;
      for (const p of rest) if (p !== "." && !(p in r.work) && !(p in r.index) && !(p in unmerged)) return fail(`fatal: pathspec '${p}' did not match any files\n`);
      for (const p of paths) {
        if (p in r.work) r.index[p] = r.work[p]; else delete r.index[p];
        if (r.merge && p in r.merge.unmerged) delete r.merge.unmerged[p];
      }
      return say("");
    }
    case "restore": {
      const staged = flags.includes("--staged");
      if (!rest.length) return fail("fatal: you must specify path(s) to restore\n");
      for (const p of rest) if (p in (r.merge?.unmerged ?? {})) return fail(`error: path '${p}' is unmerged\n`);
      for (const p of rest) if (!(p in r.index) && !(p in H)) return fail(`error: pathspec '${p}' did not match any file(s) known to git\n`);
      for (const p of rest) {
        if (staged) { if (p in H) r.index[p] = H[p]; else delete r.index[p]; }
        else if (p in r.index) r.work[p] = r.index[p];
      }
      return say("");
    }
    case "diff": {
      if (Object.keys(r.merge?.unmerged ?? {}).length) return fail("Real git shows a combined diff while a merge has conflicts. The lab does not draw it: open the file and look for the lines with <<<<<<<.\n");
      const staged = flags.includes("--staged") || flags.includes("--cached");
      const tracked = Object.fromEntries(Object.keys(r.index).filter((p) => p in r.work).map((p) => [p, r.work[p]]));
      const gone = Object.fromEntries(Object.keys(r.index).filter((p) => !(p in r.work)).map((p) => [p, r.index[p]]));
      void gone;
      return say(staged ? diffText(H, r.index) : diffText(Object.fromEntries(Object.keys(tracked).map((p) => [p, r.index[p]])), tracked));
    }
    case "commit": {
      const mi = args.findIndex((x) => x === "-m" || x === "-am" || x === "-ma");
      let message = mi >= 0 ? args[mi + 1] : undefined;
      if (flags.includes("-a") || flags.includes("-am")) for (const p of Object.keys(r.index)) { if (p in r.work) r.index[p] = r.work[p]; else delete r.index[p]; }
      const un = r.merge ? Object.keys(r.merge.unmerged) : [];
      if (un.length) return fail(`${un.sort().map((p) => `U\t${p}`).join("\n")}\nerror: Committing is not possible because you have unmerged files.\nhint: Fix them up in the work tree, and then use 'git add/rm <file>'\nhint: as appropriate to mark resolution and make a commit.\nfatal: Exiting because of an unresolved conflict.\n`);
      if (r.merge) {
        const c = makeCommit(r, r.index, [headId(r), r.merge.other], message ?? r.merge.name);
        r.merge = null; r.work = { ...r.work, ...r.index };
        return say(`[${r.head} ${short(c.id)}] ${c.message.split("\n")[0]}\n`);
      }
      const same = JSON.stringify(Object.entries(r.index).sort()) === JSON.stringify(Object.entries(H).sort());
      if (same) return fail(statusText(r, true));
      if (message === undefined) return fail("This lab has no text editor: write the message with -m, for example: git commit -m \"Add the fee rule\"\n");
      const root = !headId(r);
      const c = makeCommit(r, r.index, root ? [] : [headId(r)], message);
      return say(`[${r.head}${root ? " (root-commit)" : ""} ${short(c.id)}] ${message.split("\n")[0]}\n${statText(H, c.files, false)}`);
    }
    case "log": {
      const oneline = flags.includes("--oneline"), decorate = !flags.includes("--no-decorate");
      const list = history(r, headId(r));
      if (!headId(r)) return fail(`fatal: your current branch '${r.head}' does not have any commits yet\n`);
      if (oneline) return say(list.map((c) => `${short(c.id)}${decorate ? decorations(r, c.id) : ""} ${c.message.split("\n")[0]}`).join("\n") + "\n");
      return say(list.map((c) => [`commit ${c.id}${decorate ? decorations(r, c.id) : ""}`, ...(c.parents.length > 1 ? [`Merge: ${c.parents.map(short).join(" ")}`] : []), `Author: ${WHO}`, `Date:   ${dateText(c.ts)}`, "", `    ${c.message}`].join("\n")).join("\n\n") + "\n");
    }
    case "branch": {
      if (flags.includes("-d") || flags.includes("-D")) {
        const n = rest[0];
        if (!(n in r.branches)) return fail(`error: branch '${n}' not found.\n`);
        if (n === r.head) return fail(`error: Cannot delete branch '${n}' checked out at '/home/you/bank'\n`);
        if (flags.includes("-d") && !ancestors(r, headId(r)).has(r.branches[n])) return fail(`error: The branch '${n}' is not fully merged.\nIf you are sure you want to delete it, run 'git branch -D ${n}'.\n`);
        const id = r.branches[n]; delete r.branches[n];
        return say(`Deleted branch ${n} (was ${short(id)}).\n`);
      }
      if (!rest.length) return say(Object.keys(r.branches).sort().map((b) => `${b === r.head ? "*" : " "} ${b}`).join("\n") + (headId(r) ? "\n" : ""));
      if (!headId(r)) return fail(`fatal: Not a valid object name: '${r.head}'.\n`);
      if (rest[0] in r.branches) return fail(`fatal: A branch named '${rest[0]}' already exists.\n`);
      r.branches[rest[0]] = headId(r);
      return say("");
    }
    case "switch": case "checkout": {
      if (r.merge) return fail("The lab does not switch branches in the middle of a merge. Finish it with git commit, or stop it with git merge --abort.\n");
      const create = flags.includes("-c") || flags.includes("-b");
      const name = rest[0];
      if (!name) return fail(`fatal: missing branch or commit argument\n`);
      if (create) {
        if (name in r.branches) return fail(`fatal: A branch named '${name}' already exists.\n`);
        if (headId(r)) r.branches[name] = headId(r);
        r.head = name;
        return say(`Switched to a new branch '${name}'\n`);
      }
      if (!(name in r.branches)) return fail(cmd === "switch" ? `fatal: invalid reference: ${name}\n` : `error: pathspec '${name}' did not match any file(s) known to git\n`);
      const localList = (skip: string[]) => [...new Set([...Object.keys(H), ...Object.keys(r.index)])].sort().filter((p) => !skip.includes(p) && (r.index[p] !== H[p] || r.work[p] !== H[p]))
        .map((p) => `${H[p] === undefined ? "A" : r.work[p] === undefined ? "D" : "M"}\t${p}\n`).join("");
      if (name === r.head) return fail(`${localList([])}Already on '${name}'\n`);
      const T = r.commits[r.branches[name]].files;
      const changed = [...new Set([...Object.keys(H), ...Object.keys(T)])].filter((p) => H[p] !== T[p]).sort();
      const dirty = changed.filter((p) => r.index[p] !== H[p] || (p in r.index && r.work[p] !== r.index[p]));
      if (dirty.length) return fail(`error: Your local changes to the following files would be overwritten by checkout:\n${dirty.map((p) => `\t${p}`).join("\n")}\nPlease commit your changes or stash them before you switch branches.\nAborting\n`);
      const blocked = changed.filter((p) => !(p in r.index) && p in r.work && p in T);
      if (blocked.length) return fail(`error: The following untracked working tree files would be overwritten by checkout:\n${blocked.map((p) => `\t${p}`).join("\n")}\nPlease move or remove them before you switch branches.\nAborting\n`);
      const carried = localList(changed);
      for (const p of changed) { if (T[p] === undefined) { delete r.work[p]; delete r.index[p]; } else { r.work[p] = T[p]; r.index[p] = T[p]; } }
      r.head = name;
      return say(`${carried}Switched to branch '${name}'\n`);
    }
    case "merge": {
      if (flags.includes("--abort")) {
        if (!r.merge) return fail("fatal: There is no merge to abort (MERGE_HEAD missing).\n");
        for (const p of r.merge.touched) { if (p in H) { r.work[p] = H[p]; r.index[p] = H[p]; } else { delete r.work[p]; delete r.index[p]; } }
        r.merge = null;
        return say("");
      }
      const name = rest[0];
      if (!name) return fail("fatal: No remote for the current branch.\n");
      if (r.merge) return fail("fatal: You have not concluded your merge (MERGE_HEAD exists).\nPlease, commit your changes before you merge.\n");
      if (!(name in r.branches)) return fail(`merge: ${name} - not something we can merge\n`);
      if (!headId(r)) return fail("fatal: You have no commits yet to merge into.\n");
      const mine = headId(r), theirs = r.branches[name], T = r.commits[theirs].files;
      if (ancestors(r, mine).has(theirs)) return say("Already up to date.\n");
      const ff = ancestors(r, theirs).has(mine);
      const bases = mergeBases(r, mine, theirs);
      if (bases.length !== 1) return fail("The lab cannot do this merge (the two branches share more than one common ancestor).\n");
      const B = r.commits[bases[0]].files;
      const touchedByMerge = ff ? [...new Set([...Object.keys(H), ...Object.keys(T)])].filter((p) => H[p] !== T[p]) : [...new Set([...Object.keys(B), ...Object.keys(T)])].filter((p) => B[p] !== T[p]);
      const dirty = touchedByMerge.filter((p) => r.index[p] !== H[p] || (p in r.index && r.work[p] !== r.index[p]) || (!(p in r.index) && p in r.work));
      if (dirty.length) return fail(`${ff ? `Updating ${short(mine)}..${short(theirs)}\n` : ""}error: ${!(dirty[0] in r.index) && dirty[0] in r.work ? "The following untracked working tree files would be overwritten by merge:" : "Your local changes to the following files would be overwritten by merge:"}\n${dirty.sort().map((p) => `\t${p}`).join("\n")}\nPlease ${!(dirty[0] in r.index) && dirty[0] in r.work ? "move or remove them before you merge." : "commit your changes or stash them before you merge."}\nAborting\n`);
      if (ff) {
        r.branches[r.head] = theirs;
        for (const p of touchedByMerge) { if (T[p] === undefined) { delete r.work[p]; delete r.index[p]; } else { r.work[p] = T[p]; r.index[p] = T[p]; } }
        return say(`Updating ${short(mine)}..${short(theirs)}\nFast-forward\n${statText(H, T, true)}`);
      }
      const merged: Files = {}, unmerged: MergeState["unmerged"] = {}, log: string[] = [], marked: Files = {};
      for (const p of [...new Set([...Object.keys(H), ...Object.keys(T), ...Object.keys(B)])].sort()) {
        const o = H[p], t = T[p], b = B[p];
        if (o === t || t === b) { if (o !== undefined) merged[p] = o; continue; }
        if (o === b) { if (t !== undefined) merged[p] = t; continue; }
        if (o === undefined || t === undefined) return fail(`The lab cannot do this merge (${p} was deleted on one side).\n`);
        const m = merge3(toLines(b ?? ""), toLines(o), toLines(t), name);
        log.push(`Auto-merging ${p}`);
        if (m.conflicts) { log.push(b === undefined ? `CONFLICT (add/add): Merge conflict in ${p}` : `CONFLICT (content): Merge conflict in ${p}`); unmerged[p] = b === undefined ? "both added" : "both modified"; marked[p] = fromLines(m.lines); }
        else merged[p] = fromLines(m.lines);
      }
      const message = r.head === "main" ? `Merge branch '${name}'` : `Merge branch '${name}' into ${r.head}`;
      if (!Object.keys(unmerged).length) {
        const c = makeCommit(r, merged, [mine, theirs], message);
        for (const p of Object.keys({ ...H, ...merged })) { if (p in merged) { r.work[p] = merged[p]; r.index[p] = merged[p]; } else { delete r.work[p]; delete r.index[p]; } }
        void c;
        return say(`${log.join("\n")}${log.length ? "\n" : ""}Merge made by the 'ort' strategy.\n${statText(H, merged, true)}`);
      }
      for (const p of Object.keys({ ...H, ...merged })) { if (p in merged) { r.work[p] = merged[p]; r.index[p] = merged[p]; } }
      for (const p of Object.keys(marked)) { r.work[p] = marked[p]; delete r.index[p]; }
      r.merge = { other: theirs, name: message, touched: [...new Set([...touchedByMerge, ...Object.keys(unmerged)])], unmerged };
      return say(`${log.join("\n")}\nAutomatic merge failed; fix conflicts and then commit the result.\n`);
    }
    default:
      return fail(`The lab does not know "git ${cmd}". It knows: init, status, add, restore, diff, commit, log, branch, switch, checkout, merge.\n`);
  }
}

/* ---------- Part 2: what the compiler says, with different flags (real gcc 11 output) ---------- */
export interface Diag { fn: string; opt: string; lines: string[] }
export interface WarnProgram { prefix: string; source: string; diags: Diag[] }
export const WARN_PROGRAMS: Record<string, WarnProgram> = {
  "fees_warn.c": {
    prefix: "fees_warn.c: ",
    source: "#include <stdio.h>\n#include <stddef.h>\n\nstatic int fee_for(int amount, int branch) {\n    int rate = 20;\n    return amount / 20;\n}\n\nint main(void) {\n    size_t count = 3;\n    int i = -1;\n    long total = 5000000000L;\n    if (i < count) {\n        printf(\"below\\n\");\n    }\n    printf(\"total %d\\n\", total);\n    printf(\"fee %d\\n\", fee_for(300, 1));\n    int mask = 0b101;\n    printf(\"%d\\n\", mask);\n    return 0;\n}\n",
    diags: [
      { fn: "‘fee_for’", opt: "unused-variable", lines: ["fees_warn.c:5:9: warning: unused variable ‘rate’ [-Wunused-variable]"] },
      { fn: "‘fee_for’", opt: "unused-parameter", lines: ["fees_warn.c:4:36: warning: unused parameter ‘branch’ [-Wunused-parameter]"] },
      { fn: "‘main’", opt: "sign-compare", lines: ["fees_warn.c:13:11: warning: comparison of integer expressions of different signedness: ‘int’ and ‘size_t’ {aka ‘long unsigned int’} [-Wsign-compare]"] },
      { fn: "‘main’", opt: "format=", lines: ["fees_warn.c:16:20: warning: format ‘%d’ expects argument of type ‘int’, but argument 2 has type ‘long int’ [-Wformat=]"] },
      { fn: "‘main’", opt: "", lines: ["fees_warn.c:18:16: warning: binary constants are a C2X feature or GCC extension"] },
    ],
  },
  "leaky.c": {
    prefix: "",
    source: "#include <stdlib.h>\n#include <string.h>\n\nstatic void remember(const char *name) {\n    char *p = malloc(strlen(name) + 1);\n    if (p == NULL) {\n        return;\n    }\n    strcpy(p, name);\n}\n\nstatic void forget(char *p) {\n    free(p);\n    free(p);\n}\n\nint main(void) {\n    remember(\"Mira\");\n    char *q = malloc(8);\n    if (q != NULL) {\n        forget(q);\n    }\n    return 0;\n}\n",
    diags: [
      { fn: "‘remember’", opt: "analyzer-malloc-leak", lines: ["leaky.c:9:5: warning: leak of ‘p’ [CWE-401] [-Wanalyzer-malloc-leak]", "leaky.c:5:15: note: (1) allocated here", "leaky.c:6:8: note: (2) assuming ‘p’ is non-NULL", "leaky.c:6:8: note: (3) following ‘false’ branch (when ‘p’ is non-NULL)...", "leaky.c:9:5: note: (4) ...to here", "leaky.c:9:5: note: (5) ‘p’ leaks here; was allocated at (1)"] },
      { fn: "‘forget’", opt: "analyzer-double-free", lines: ["leaky.c:14:5: warning: double-‘free’ of ‘p’ [CWE-415] [-Wanalyzer-double-free]", "leaky.c:13:5: note: (1) first ‘free’ here", "leaky.c:14:5: note: (2) second ‘free’ here; first ‘free’ was at (1)"] },
    ],
  },
};
const WARN_NEEDS = (d: Diag): string[] => (d.opt.startsWith("analyzer") ? ["-fanalyzer"] : d.opt === "" ? ["-Wpedantic"] : d.opt === "format=" ? [] : d.opt === "unused-parameter" ? ["-Wall", "-Wextra"] : d.opt === "sign-compare" ? ["-Wextra"] : ["-Wall"]);
export const WARN_FLAGS = ["-Wall", "-Wextra", "-Wpedantic", "-Werror", "-fanalyzer"] as const;
/** What gcc 11 prints for the program with these flags, and whether the program is built. */
export function compileWith(name: string, flags: ReadonlySet<string>) {
  const p = WARN_PROGRAMS[name];
  const shown = p.diags.filter((d) => WARN_NEEDS(d).every((f) => flags.has(f)));
  const werror = flags.has("-Werror");
  const out: string[] = [];
  let fn = "";
  for (const d of shown) {
    if (d.fn !== fn) { fn = d.fn; out.push(`${p.prefix}In function ${fn}:`); }
    out.push(...d.lines.map((l, i) => (i === 0 && werror ? l.replace(": warning:", ": error:").replace(/\[-W([\w=-]+)\]\s*$/, "[-Werror=$1]") + (d.opt === "" ? " [-Werror]" : "") : l)));
  }
  if (werror && shown.length) out.push("cc1: all warnings being treated as errors");
  return { text: out.length ? out.join("\n") + "\n" : "", built: !(werror && shown.length) };
}

/* ---------- Part 3: the picture of the commits ---------- */
export interface GNode { id: string; x: number; y: number; labels: string[]; parents: string[] }
/** Where to draw each commit: x is the number of steps from the first commit, y is the lane of a branch. */
export function layout(r: Repo) {
  const names = Object.keys(r.branches).sort((a, b) => (a === "main" ? -1 : b === "main" ? 1 : a < b ? -1 : 1));
  const lane: Record<string, number> = {};
  names.forEach((b, li) => { for (let id: string | undefined = r.branches[b]; id && !(id in lane); id = r.commits[id].parents[0]) lane[id] = li; });
  for (const id of Object.keys(r.commits)) if (!(id in lane)) lane[id] = names.length;
  const used = [...new Set(Object.values(lane))].sort((a, b) => a - b);
  const gen: Record<string, number> = {};
  const g = (id: string): number => (gen[id] ??= r.commits[id].parents.length ? 1 + Math.max(...r.commits[id].parents.map(g)) : 0);
  const nodes: GNode[] = Object.values(r.commits).sort((a, b) => a.ts - b.ts).map((c) => ({ id: c.id, x: g(c.id), y: used.indexOf(lane[c.id]), parents: c.parents, labels: names.filter((b) => r.branches[b] === c.id) }));
  return { nodes, lanes: Math.max(1, used.length), width: Math.max(0, ...nodes.map((n) => n.x)) + 1 };
}

/* ---------- Part 4: the two labs ---------- */
export type Lab = "first" | "team";
const FEES_V1 = "int fee_for(int amount) {\n    if (amount <= 100) {\n        return 2;\n    }\n    return amount / 20;\n}\n";
export const FEES_V2 = "int fee_for(int amount) {\n    if (amount <= 100) {\n        return 2;\n    }\n    if (amount > 1000) {\n        return 50;\n    }\n    return amount / 20;\n}\n";
export const labStart = (lab: Lab): Repo => {
  if (lab === "first") return newRepo({ "fees.c": FEES_V1, "notes.txt": "Ask Tomas about the new rule.\n" });
  let r = newRepo({ "fees.c": FEES_V1 });
  for (const l of ["git init", "git add fees.c", 'git commit -m "Add the fee rule"']) r = git(r, l).repo;
  r = writeFile(r, "fees.c", FEES_V2);
  for (const l of ["git add fees.c", 'git commit -m "Limit the fee to 50"']) r = git(r, l).repo;
  return r;
};
const FIRST_GOALS = [["init", "Create a repository with git init."], ["commit", "Make your first commit."], ["both", "Edit a file after git add, and see that git status shows it in two lists."], ["diff", "Read a git diff."], ["two", "Have two commits in git log."]] as const;
const TEAM_GOALS = [["branch", "Make a branch and switch to it."], ["ff", "Do a fast-forward merge."], ["merge", "Make a merge commit from two branches that changed different lines."], ["conflict", "Make a conflict: change the same line on two branches, then merge."], ["resolved", "Resolve the conflict: edit the file, git add, git commit."]] as const;
/** Which goals this command has reached. */
export function reached(lab: Lab, cmd: string, before: Repo, res: Result, won: ReadonlySet<string>): string[] {
  const r = res.repo, got: string[] = [];
  const head = r.branches[r.head] ? r.commits[r.branches[r.head]] : undefined;
  if (lab === "first") {
    if (r.ready && /^git init/.test(cmd)) got.push("init");
    if (Object.keys(r.commits).length >= 1) got.push("commit");
    if (Object.keys(r.commits).length >= 2) got.push("two");
    const s = statusText(r);
    if (s.includes("Changes to be committed") && s.includes("Changes not staged for commit")) got.push("both");
    if (/^git diff/.test(cmd) && res.out.includes("@@")) got.push("diff");
  } else {
    if (r.head !== "main" && res.repo !== before) got.push("branch");
    if (res.out.includes("Fast-forward")) got.push("ff");
    if (res.out.includes("Merge made")) got.push("merge");
    if (r.merge && Object.keys(r.merge.unmerged).length) got.push("conflict");
    if (before.merge && !r.merge && head && head.parents.length === 2 && won.has("conflict") && !Object.values(head.files).some((t) => /^<<<<<<< /m.test(t))) got.push("resolved");
  }
  return got;
}
const EXPLAIN: Record<string, string> = {
  init: "git init made the hidden .git folder. From now on git keeps the history there.",
  status: "git status compares three places: the last commit, the staging area and your folder.",
  add: "git add copies the file as it is now into the staging area. Edit the file again, and the staged copy does not change.",
  restore: "git restore took a file back, from the staging area (or, with --staged, from the last commit).",
  diff: "git diff shows the lines that changed between the working folder and the staging area. Plus lines are new, minus lines are gone.",
  commit: "git commit stored the staged files as a snapshot, with your message and a new id.",
  log: "git log lists the commits from the newest one. The id is a fingerprint of the content, so the same content always gives the same id.",
  branch: "A branch is only a name that points to one commit.",
  switch: "git switch moved HEAD (the place you are working at) to another branch, and changed the files in your folder to match.",
  checkout: "git checkout does the same as git switch here. It is the older command.",
  merge: "git merge brought the other branch into the one you stand on.",
};
const KNOWN = ["ls", "cat", "help", "clear"];

export function GitLab({ lab }: { lab: Lab }) {
  const [repo, setRepo] = useState(() => labStart(lab));
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [log, setLog] = useState<{ cmd: string; out: string }[]>([]);
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const [won, setWon] = useState(new Set<string>());
  const [says, setSays] = useState(lab === "first" ? "The folder has two files, and no history yet. Type git init." : "A small history is ready: two commits on main. Make a branch with git switch -c fix.");
  const input = useRef<HTMLInputElement>(null);
  const GOALS = lab === "first" ? FIRST_GOALS : TEAM_GOALS;
  const run = (line: string) => {
    const cmd = line.trim();
    if (!cmd) return;
    let out: string, next = repo, res: Result | null = null;
    const w = words(cmd);
    if (w[0] === "ls") out = Object.keys(repo.work).sort().join("  ") + "\n";
    else if (w[0] === "cat") out = w[1] in repo.work ? repo.work[w[1]] : `cat: ${w[1] ?? ""}: No such file or directory\n`;
    else if (w[0] === "clear") { setLog([]); setText(""); return; }
    else if (w[0] === "help") out = "git init, git status, git add, git restore, git diff, git commit -m, git log, git branch, git switch, git checkout, git merge. Also: ls, cat <file>, clear.\n";
    else { res = git(repo, cmd); out = res.out; next = res.repo; }
    setRepo(next);
    if (res) { setDrafts({}); setSays((EXPLAIN[w[1]] ?? "") + (res.out.startsWith("The lab") ? " " : "")); const g = reached(lab, cmd, repo, res, won); if (g.length) setWon((o) => new Set([...o, ...g])); }
    setLog((l) => [...l.slice(-30), { cmd, out }]);
    setText("");
    input.current?.focus();
  };
  const edit = (f: string, v: string) => { setDrafts((d) => ({ ...d, [f]: v })); setRepo((r) => writeFile(r, f, v)); };
  const addFile = () => { if (/^[\w][\w.-]*$/.test(name) && !(name in repo.work)) { setRepo((r) => writeFile(r, name, "")); setDrafts((d) => ({ ...d, [name]: "" })); setName(""); } };
  const reset = () => { setRepo(labStart(lab)); setDrafts({}); setLog([]); setWon(new Set()); setSays("Back at the start."); };
  const pic = layout(repo);
  const headName = repo.head;
  return (
    <section className="box turn lab" aria-label="Git lab">
      <div className="head"><span>Git lab (a model of git)</span>{count(won, GOALS)}</div>
      <div className="pad">
        <p className="lead-in">This lab is a small <strong>model</strong> of git that runs in your browser. Its answers are checked against real git, but it knows only a few commands. Edit the files, type a command, and watch the picture.</p>
        <div className="tw-grid">
          <div>
            <h4 className="tw-h">Your folder</h4>
            {Object.keys(repo.work).sort().map((f) => (
              <div key={f} className="tw-file">
                <label htmlFor={`tw-${lab}-${f}`}><code>{f}</code></label>
                <textarea id={`tw-${lab}-${f}`} spellCheck={false} rows={Math.min(12, Math.max(3, (drafts[f] ?? repo.work[f]).split("\n").length))} value={drafts[f] ?? repo.work[f]} onChange={(e) => edit(f, e.target.value)} />
              </div>
            ))}
            <div className="row">
              <label>New file <input className="mono" aria-label="Name of a new file" value={name} onChange={(e) => setName(e.target.value)} placeholder="fees.h" /></label>
              <button type="button" className="btn" onClick={addFile}>Add file</button>
            </div>
          </div>
          <div>
            <h4 className="tw-h">Terminal</h4>
            <pre className="out tw-term" aria-label="Terminal" aria-live="polite" tabIndex={0}>{log.length ? log.map((e, i) => `$ ${e.cmd}\n${e.out}`).join("") : "Type a command below.\n"}</pre>
            <form className="row" onSubmit={(e) => { e.preventDefault(); run(text); }}>
              <label className="tw-cmd">Command <input ref={input} className="mono long" aria-label="Command" value={text} onChange={(e) => setText(e.target.value)} placeholder="git status" autoComplete="off" autoCapitalize="off" spellCheck={false} list={`tw-list-${lab}`} /></label>
              <datalist id={`tw-list-${lab}`}>{["git init", "git status", "git add .", "git commit -m \"\"", "git log --oneline", "git diff", "git branch", "git switch -c ", "git switch main", "git merge "].map((c) => <option key={c} value={c} />)}</datalist>
              <button type="submit" className="btn">Run</button>
            </form>
            <div className="row">
              {["git status", "git log --oneline", "git diff", "git add ."].map((c) => <button key={c} type="button" className="btn" onClick={() => run(c)}>{c}</button>)}
              <button type="button" className="btn" onClick={reset}>Start again</button>
            </div>
          </div>
        </div>
        <h4 className="tw-h">The history</h4>
        <div className="tw-graph" role="img" aria-label={Object.keys(repo.branches).length ? `Branches: ${Object.keys(repo.branches).sort().map((b) => `${b} at ${repo.branches[b].slice(0, 7)}`).join(", ")}. You are on ${headName}.` : "No commits yet."}>
          {pic.nodes.length === 0 ? <p className="muted">No commits yet. The branch name is {headName}, and it points to nothing.</p> : (
            <svg viewBox={`0 0 ${pic.width * 92 + 20} ${pic.lanes * 74 + 20}`} width={pic.width * 92 + 20} height={pic.lanes * 74 + 20} aria-hidden="true">
              {pic.nodes.flatMap((n) => n.parents.map((p) => { const q = pic.nodes.find((x) => x.id === p)!; return <line key={n.id + p} x1={q.x * 92 + 78} y1={q.y * 74 + 52} x2={n.x * 92 + 10} y2={n.y * 74 + 52} />; }))}
              {pic.nodes.map((n) => (
                <g key={n.id} transform={`translate(${n.x * 92 + 10},${n.y * 74 + 36})`} className={n.labels.includes(headName) ? "on" : ""}>
                  <rect width="68" height="32" rx="4" />
                  <text x="34" y="21" textAnchor="middle">{n.id.slice(0, 7)}</text>
                  {n.labels.map((b, i) => <text key={b} className={b === headName ? "tag head" : "tag"} x="0" y={-6 - i * 15}>{b === headName ? `HEAD -> ${b}` : b}</text>)}
                </g>
              ))}
            </svg>
          )}
        </div>
        <p className="lab-says" aria-live="polite">{says}</p>
        <Goals items={GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- The flag lab ---------- */
export function WarnLab() {
  const [prog, setProg] = useState("fees_warn.c");
  const [on, setOn] = useState<ReadonlySet<string>>(new Set(["-Wall"]));
  const [won, setWon] = useState(new Set<string>());
  const goals = [["quiet", "Switch every flag off, and see that this gcc still warns about one thing."], ["extra", "See a warning that comes with -Wextra, and not with -Wall."], ["stop", "Make the build fail because of -Werror."], ["analyzer", "Make the analyzer find a leak in leaky.c."]] as const;
  const look = (p: string, s: ReadonlySet<string>) => {
    const r = compileWith(p, s), got: string[] = [];
    if (p === "fees_warn.c" && s.size === 0 && r.text.includes("format")) got.push("quiet");
    if (p === "fees_warn.c" && s.has("-Wextra") && !s.has("-Wall") && r.text.includes("sign-compare")) got.push("extra");
    if (!r.built) got.push("stop");
    if (p === "leaky.c" && r.text.includes("malloc-leak")) got.push("analyzer");
    if (got.length) setWon((o) => new Set([...o, ...got]));
  };
  const toggle = (f: string) => { const n = new Set(on); if (!n.delete(f)) n.add(f); setOn(n); look(prog, n); };
  const r = compileWith(prog, on);
  const cmd = `gcc ${[...WARN_FLAGS].filter((f) => on.has(f)).join(" ")} -c ${prog}`.replace("  ", " ");
  const P = WARN_PROGRAMS[prog];
  return (
    <section className="box turn lab" aria-label="Flag lab">
      <div className="head"><span>Flag lab</span>{count(won, goals)}</div>
      <div className="pad">
        <p className="lead-in">Choose a program and the flags. The text below is what <strong>gcc 11 (the Ubuntu build)</strong> really printed for that choice (the lab replays it, it does not run the compiler).</p>
        <div className="row" role="group" aria-label="Program">
          {Object.keys(WARN_PROGRAMS).map((p) => <button key={p} type="button" className="btn" aria-pressed={prog === p} onClick={() => { setProg(p); look(p, on); }}>{p}</button>)}
        </div>
        <pre tabIndex={0} className="out tw-src" aria-label="Source">{P.source.split("\n").slice(0, -1).map((l, i) => `${String(i + 1).padStart(2)}  ${l}`).join("\n")}</pre>
        <div className="row" role="group" aria-label="Flags">
          {WARN_FLAGS.map((f) => <button key={f} type="button" className="btn" aria-pressed={on.has(f)} onClick={() => toggle(f)}>{f}</button>)}
        </div>
        <pre tabIndex={0} className="out" role="group" aria-label="What gcc prints" aria-live="polite">{`$ ${cmd}\n${r.text}${r.built ? (r.text ? "(the program is built, with warnings)" : "(built, no warnings)") : "(not built: -Werror turned every warning into an error)"}\n`}</pre>
        <Goals items={goals} won={won} />
      </div>
    </section>
  );
}
