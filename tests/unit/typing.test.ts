import { expect, it } from "vitest";
import { BODIES, CALLS, CARD_ORDERS, CARDS_START, cover, doCard, FIELDS, layout, PARAMS, payResult, STATES, TRIES } from "@/components/lesson/typing";
import { explainRun } from "@/lib/diagnostics/explain";
import { runner } from "@/lib/runner";

const run = (code: string) => runner.run({ language: "c", code, stdin: "" });

it("the copy lab copies structs like real C", async () => {
  const ways = CARD_ORDERS.flatMap((a) => CARD_ORDERS.flatMap((b) => CARD_ORDERS.map((c) => [a, b, c])));
  const r = await run(`#include <stdio.h>\n#include <string.h>\nstruct card { char name[8]; int balance; char *note; };\nint main(void) {\n${ways.map((w) => `{ char t0[5] = "gold", t1[5] = "new"; char *t[2] = {t0, t1};
struct card a = {"Nora", 240, t0}, b = {"Ben", 900, t1};
${w.join("\n")}
printf("%s %d %d %s|%s %d %d %s\\n", a.name, a.balance, a.note == t1, t[0], b.name, b.balance, b.note == t1, t[1]); }`).join("\n")}\nreturn 0;\n}`);
  expect(r.status).toBe("ok");
  const model = ways.map((w) => {
    const m = w.reduce(doCard, CARDS_START);
    return `${m.a.name} ${m.a.balance} ${m.a.note} ${m.texts[0]}|${m.b.name} ${m.b.balance} ${m.b.note} ${m.texts[1]}`;
  });
  expect(r.stdout.trim().split("\n")).toEqual(model);
}, 60_000);

it("the parameter lab agrees with gcc for every program", async () => {
  for (const [p, param] of PARAMS.entries()) for (const [b, body] of BODIES.entries()) for (const [c, call] of CALLS.entries()) {
    const r = await run(`#include <stdio.h>\nstruct customer { char name[8]; int balance; };\nvoid pay(${param}) {\n    ${body}\n}\nint main(void) {\n    struct customer nora = {"Nora", 240};\n    ${call}\n    printf("%d\\n", nora.balance);\n    return 0;\n}`);
    const m = payResult(p, b, c);
    if (m.ok) expect([r.status, r.stdout]).toEqual(["ok", `${m.balance}\n`]);
    else expect([r.status, explainRun(r)[0]?.mistake]).toEqual(["compile_error", m.mistake]);
  }
}, 60_000);

it("the switch lab warns and runs like gcc", async () => {
  for (let set = 0; set < 16; set++) for (const d of [false, true]) {
    const cases = new Set([0, 1, 2, 3].filter((i) => set & (1 << i)));
    const body = [...cases].map((i) => `case ${STATES[i]}: printf("${STATES[i]}\\n"); break;`).join("\n") + (d ? '\ndefault: printf("default\\n"); break;' : "");
    const r = await run(`#include <stdio.h>\nenum card_state { ${STATES.join(", ")} };\nvoid f(enum card_state s) {\nswitch (s) {\n${body}\n}\nprintf("-\\n");\n}\nint main(void) {\n${TRIES.map((v) => `f((enum card_state)${v});`).join("\n")}\nreturn 0;\n}`);
    const m = cover(cases, d);
    expect(r.diagnostics.map((x) => x.message.match(/value .(\w+). not handled/)?.[1])).toEqual(m.missing);
    expect(r.stdout.split("-\n").slice(0, 5).map((x) => x.trim() || null)).toEqual(m.runs);
  }
}, 120_000);

it("the layout lab places members like gcc, in every order", async () => {
  const perms = (xs: readonly (typeof FIELDS)[number][]): (typeof FIELDS)[number][][] => xs.length ? xs.flatMap((x, i) => perms([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p])) : [[]];
  const all = perms(FIELDS);
  const r = await run(`#include <stdio.h>\n#include <stddef.h>\n${all.map((o, k) => `struct s${k} { ${o.map((f) => `${f.type} ${f.name};`).join(" ")} };`).join("\n")}\nint main(void) {\n${all.map((o, k) => `printf("${o.map(() => "%zu").join(" ")} %zu\\n", ${o.map((f) => `offsetof(struct s${k}, ${f.name})`).join(", ")}, sizeof(struct s${k}));`).join("\n")}\nreturn 0;\n}`);
  expect(r.stdout.trim().split("\n")).toEqual(all.map((o) => { const l = layout(o); return [...l.offsets, l.size].join(" "); }));
  expect(all.map((o) => layout(o).size).sort()).toContain(24);
});
