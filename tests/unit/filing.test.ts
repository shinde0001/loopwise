import { expect, it } from "vitest";
import { calls, CSV_LINES, FILE_TEXT, fgetsStep, move, PEOPLE, reader, recordBytes, SEEKS, SITUATIONS, SIZES, splitter, strtokStep, type Bookmark, type Move } from "@/components/lesson/filing";
import { runner } from "@/lib/runner";

const c = (s: string) => JSON.stringify(s);

it("the fgets lab reads like the real fgets, buffer and end-of-file mark included", async () => {
  const body = SIZES.map((n) => `{
    FILE *in = fopen("f.txt", "r");
    char line[${n}] = "";
    for (int k = 0; k < 12; k++) {
      char *r = fgets(line, ${n}, in);
      printf("%s|%d|", r ? "line" : "NULL", feof(in) ? 1 : 0);
      for (int i = 0; i < ${n}; i++) printf("%d,", line[i]);
      printf("\\n");
    }
    fclose(in);
  }`).join("\n");
  const code = `#include <stdio.h>\nint main(void) {\nFILE *out = fopen("f.txt", "w");\nfputs(${c(FILE_TEXT)}, out);\nfclose(out);\n${body}\nreturn 0;\n}`;
  const r = await runner.run({ language: "c", code, stdin: "" });
  const want: string[] = [];
  for (const n of SIZES) {
    let state = reader(n);
    for (let k = 0; k < 12; k++) {
      const { piece, next } = fgetsStep(FILE_TEXT, state);
      state = next;
      want.push(`${piece === null ? "NULL" : "line"}|${state.eof ? 1 : 0}|${state.line.map((x) => `${x.charCodeAt(0)},`).join("")}`);
    }
  }
  expect(r.stdout.trim().split("\n")).toEqual(want);
});

it("a piece that ends exactly at the end of a file without Enter sets no end-of-file mark", () => {
  const { piece, next } = fgetsStep("ab", reader(3));
  expect(piece).toBe("ab");
  expect(next.eof).toBe(false);
  expect(fgetsStep("ab", reader(5)).next.eof).toBe(true);
});

it("the failure lab fails where the real calls fail, with the real messages", async () => {
  const one = (s: (typeof SITUATIONS)[number]) => `{
    FILE *keep[61] = {0};
    if (${s.id === "many" ? 1 : 0}) for (int i = 0; i < 61; i++) keep[i] = fopen("customers.txt", "r");
    char line[50];
    const char *at = "none";
    FILE *f = fopen("${s.path}", "${s.mode}");
    if (f == NULL) at = "fopen";
    else if (${s.mode === "r" ? 1 : 0} && fgets(line, sizeof line, f) == NULL && ferror(f)) at = "read";
    else if (${s.mode === "w" ? 1 : 0} && fprintf(f, "Nora 240\\n") != 9) at = "write";
    if (strcmp(at, "none") != 0) printf("%s|%s\\n", at, strerror(errno));
    else if (fclose(f) == EOF) printf("fclose|%s\\n", strerror(errno));
    else printf("none|\\n");
    for (int i = 0; i < 61; i++) if (keep[i]) fclose(keep[i]);
  }`;
  const code = `#include <stdio.h>\n#include <string.h>\n#include <errno.h>\n#include <sys/stat.h>\nint main(void) {\nFILE *c = fopen("customers.txt", "w"); fputs("x\\n", c); fclose(c);\nFILE *s = fopen("secret.txt", "w"); fclose(s); chmod("secret.txt", 0);\n${SITUATIONS.filter((s) => s.id !== "missing").map(one).join("\n")}\nremove("customers.txt");\n${one(SITUATIONS[0])}\nreturn 0;\n}`;
  const r = await runner.run({ language: "c", code, stdin: "" });
  const order = [...SITUATIONS.filter((s) => s.id !== "missing"), SITUATIONS[0]];
  expect(r.stdout.trim().split("\n")).toEqual(order.map((s) => `${s.fails}|${s.message}`));
  for (const s of SITUATIONS) expect(calls(s).at(-1)).toMatchObject({ step: s.fails, ok: false });
});

it("the strtok lab splits like the real strtok, and changes the line the same way", async () => {
  const body = CSV_LINES.map((l) => `{
    char line[] = ${c(l)};
    char *t = strtok(line, ",");
    for (int k = 0; k < 4; k++) {
      printf("%s@%d|", t ? t : "NULL", t ? (int)(t - line) : -1);
      t = strtok(NULL, ",");
    }
    for (size_t i = 0; i < sizeof line; i++) printf("%d,", line[i]);
    printf("\\n");
  }`).join("\n");
  const r = await runner.run({ language: "c", code: `#include <stdio.h>\n#include <string.h>\nint main(void) {\n${body}\nreturn 0;\n}`, stdin: "" });
  const want = CSV_LINES.map((l) => {
    let s = splitter(l), out = "";
    for (let k = 0; k < 4; k++) {
      const { token, start, next } = strtokStep(s);
      out += `${token ?? "NULL"}@${token === null ? -1 : start}|`;
      s = next;
    }
    return out + s.cells.map((x) => `${x.charCodeAt(0)},`).join("");
  });
  expect(r.stdout.trim().split("\n")).toEqual(want);
});

it("the record lab shows the real bytes, and moves like the real fseek and fread", async () => {
  const moves: Move[] = ["fread", "fread", SEEKS[3], "fread", SEEKS[0], SEEKS[3], SEEKS[2], "fread", "fread", SEEKS[4], "fread", SEEKS[3], "fread", SEEKS[1], "fread", "fread", "fread", "fread"];
  const call = (m: Move) => (m === "fread" ? "r = (int)fread(&c, sizeof c, 1, f);" : `r = ${m.replace("f, ", "f, (long)")};`);
  const code = `#include <stdio.h>
struct customer { char name[20]; int balance; };
int main(void) {
  struct customer list[3] = {${PEOPLE.map((p) => `{"${p.name}", ${p.balance}}`).join(", ")}};
  FILE *f = fopen("c.dat", "w+b");
  fwrite(list, sizeof list[0], 3, f);
  rewind(f);
  for (int i = 0; i < 72; i++) printf("%d,", fgetc(f));
  printf("\\n");
  rewind(f);
  struct customer c = {"", 0};
  int r = 0;
  ${moves.map((m) => `${call(m)} printf("%d %ld %s\\n", r, ftell(f), c.name); c.name[0] = 0;`).join("\n  ")}
  fclose(f);
  return 0;
}`;
  const r = await runner.run({ language: "c", code, stdin: "" });
  const [bytes, ...rest] = r.stdout.trim().split("\n");
  expect(bytes).toBe(PEOPLE.flatMap((p) => recordBytes(p.name, p.balance)).map((x) => `${x},`).join(""));
  let b: Bookmark = { pos: 0, result: null, read: null };
  const want = moves.map((m) => { b = move(b, m); return `${b.result} ${b.pos} ${b.read === null ? "" : PEOPLE[b.read].name}`.trimEnd(); });
  expect(rest.map((x) => x.trimEnd())).toEqual(want);
});
