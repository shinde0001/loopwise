import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { affected, compiles, CHANGES, FILES, linesRun, STATEMENTS, stillOpen, STEPS, TOUCH, type Change, type Design, type Style, type View } from "@/components/lesson/designing";
import { runner } from "@/lib/runner";

const run = (code: string) => runner.run({ language: "c", code, stdin: "" });

const BODY = `#include <stdlib.h>
#include "account.h"
int account_balance(const Account *a) { return a->balance; }
int account_withdraw(Account *a, int amount) { if (amount <= 0 || amount > a->balance) return -1; a->balance -= amount; return 0; }
Account *account_create(int opening) { Account *a = malloc(sizeof *a); if (a) a->balance = opening; return a; }
`;
const HEADER = (v: View) => `#ifndef ACCOUNT_H
#define ACCOUNT_H
${v === "open" ? "typedef struct Account { int balance; } Account;" : "typedef struct Account Account;"}
int account_balance(const Account *a);
int account_withdraw(Account *a, int amount);
Account *account_create(int opening);
#endif
`;
const ACCOUNT_C = (v: View) => (v === "open" ? BODY : BODY.replace('#include "account.h"\n', '#include "account.h"\nstruct Account { int balance; };\n'));

describe("HideLab: the compiler agrees with the table", () => {
  for (const view of ["open", "opaque"] as const) {
    it(`the lines in the ${view} version`, async () => {
      for (const s of STATEMENTS) {
        const text = `// file: account.h\n${HEADER(view)}// file: account.c\n${ACCOUNT_C(view)}// file: main.c
#include <stdio.h>
#include "account.h"
int main(void) {
    Account *acc = account_create(100);
    ${s.code}
    return 0;
}
`;
        const r = await run(text);
        const failed = r.status === "compile_error";
        expect(failed, `${view}: ${s.code} -> ${r.status} ${r.stderr.slice(0, 200)}`).toBe(compiles(s, view) ? false : true);
        if (failed) expect(r.diagnostics.some((d) => d.message.includes(s[view]!.replace(/'/g, "")) || d.message.replace(/[‘’]/g, "'").includes(s[view]!))).toBe(true);
      }
    });
  }
  it("has two lines that compile in both versions", () => {
    expect(STATEMENTS.filter((s) => compiles(s, "open") && compiles(s, "opaque")).map((s) => s.id)).toEqual(["call", "balance"]);
  });
});

describe("CleanupLab: what stays open", () => {
  const PRE = `#include <stdio.h>
#include <stdlib.h>
static int open_now = 0;
static void *grab(int step, int fail) { if (step == fail) return NULL; open_now++; return malloc(1); }
static void drop(void *p) { if (p != NULL) { open_now--; free(p); } }
void *make_return(int fail) {
    void *r = grab(1, fail); if (r == NULL) return NULL;
    void *j = grab(2, fail); if (j == NULL) return NULL;
    void *b = grab(3, fail); if (b == NULL) return NULL;
    (void)j; (void)b;
    return r;
}
void *make_goto(int fail) {
    void *r = grab(1, fail); if (r == NULL) goto done;
    void *j = grab(2, fail); if (j == NULL) goto free_reader;
    void *b = grab(3, fail); if (b == NULL) goto free_journal;
    (void)j; (void)b;
    return r;
free_journal:
    drop(j);
free_reader:
    drop(r);
done:
    return NULL;
}
`;
  it("matches a real program for every step and style", async () => {
    for (const style of ["return", "goto"] as Style[]) {
      for (let fail = 0; fail <= 3; fail++) {
        const r = await run(`${PRE}int main(void) { make_${style}(${fail}); printf("%d", open_now); return 0; }`);
        expect(r.status).toBe("ok");
        expect(Number(r.stdout.trim()), `${style} ${fail}`).toBe(stillOpen(fail, style).length);
      }
    }
  });
  it("names the resources in order and tells the lines", () => {
    expect(stillOpen(3, "return")).toEqual([STEPS[0], STEPS[1]]);
    expect(stillOpen(1, "return")).toEqual([]);
    expect(linesRun(3, "goto").slice(-2)).toEqual(["free the journal buffer", "free the session record"]);
    expect(linesRun(0, "return").at(-1)).toBe("return the session");
  });
});

describe("CouplingLab: how many files break", () => {
  const FILE_SRC: Record<string, (v: Design) => string> = {
    "account.c": (v) => (v === "shared" ? `#include "account.h"\nint account_withdraw(Account *a, int n) { if (n > a->balance) return -1; a->balance -= n; return 0; }\n`
      : `#include "account.h"\nstruct Account { int balance; };\nint account_withdraw(Account *a, int n) { if (n > a->balance) return -1; a->balance -= n; return 0; }\nint account_balance(const Account *a) { return a->balance; }\n`),
    "receipt.c": (v) => `#include "account.h"\nint receipt(const Account *a) { return ${v === "shared" ? "a->balance" : "account_balance(a)"}; }\n`,
    "screen.c": (v) => `#include "account.h"\nint screen(const Account *a) { return ${v === "shared" ? "a->balance" : "account_balance(a)"} + 1; }\n`,
    "audit.c": (v) => `#include "account.h"\nvoid audit(Account *a) { ${v === "shared" ? "a->balance = 0;" : "account_withdraw(a, 1);"} }\n`,
    "atm.c": (v) => `#include "account.h"\nvoid atm(Account *a) { ${v === "shared" ? "a->balance -= 5;" : "account_withdraw(a, 5);"} }\n`,
    "report.c": () => `#include "account.h"\nint report(Account *a) { return account_withdraw(a, 1); }\n`,
  };
  const fileFailures = (design: Design): string[] => {
    const dir = mkdtempSync(path.join(tmpdir(), "dz-"));
    try {
      const header = `typedef struct Account ${design === "shared" ? "{ int balance_cents; }" : ""} Account;\nint account_withdraw(Account *a, int n);\nint account_balance(const Account *a);\n`;
      writeFileSync(path.join(dir, "account.h"), header);
      const bad: string[] = [];
      for (const f of FILES) {
        let src = FILE_SRC[f](design);
        if (design === "hidden" && f === "account.c") src = src.replace("int balance;", "int balance_cents;"); // the rename happens inside account.c only
        writeFileSync(path.join(dir, f), src);
        try { execFileSync("gcc", ["-std=c17", "-fsyntax-only", f], { cwd: dir, stdio: "pipe" }); } catch { bad.push(f); }
      }
      return bad;
    } finally { rmSync(dir, { recursive: true, force: true }); }
  };
  it("a renamed member breaks exactly the files the lab lists", () => {
    // shared: the rename is made in the header, hidden: only inside account.c, where the functions still use the old name
    const sharedBad = fileFailures("shared");
    expect(new Set(sharedBad)).toEqual(new Set(affected("shared", "rename")));
    const hiddenBad = fileFailures("hidden");
    expect(hiddenBad).toEqual(["account.c"]);
    expect(hiddenBad).toEqual(affected("hidden", "rename"));
  });
  it("is consistent for every change", () => {
    for (const c of Object.keys(CHANGES) as Change[]) {
      expect(affected("hidden", c)).toEqual(["account.c"]);
      expect(affected("shared", c).length).toBeGreaterThanOrEqual(3);
      expect(affected("shared", c)).toContain("account.c");
    }
    expect(affected("shared", "rule").sort()).toEqual(FILES.filter((f) => ["owner", "writes"].includes(TOUCH[f])).sort());
    expect(affected("shared", "rename")).not.toContain("report.c");
  });
});
