import { expect, it } from "vitest";
import {
  CURSOR_ACTS, CURSOR_QUESTION, cursorStep, CUSTOMERS, GROUP_COLS, GROUP_FNS, GROUP_HAVING, groupPiles, groupSql, JOIN_KINDS, JOIN_TRIPS, joinRows, joinSql,
  PASTE_MODES, pasteResult, pasteSql, pyStr, pyTuple, SEL_COLS, SEL_LIMIT, SEL_ORDER, SEL_WHERE, selectRows, selectSql, STATIONS, TRIPS, TX_ACTS, TX_START, txStep,
  TYPED, type CursorAct, type SelectQuery, type TxAct, type TxState,
} from "@/components/lesson/pyasql";
import { explainRun } from "@/lib/diagnostics/explain";
import { runner } from "@/lib/runner";

const python = (code: string) => runner.run({ language: "python", stdin: "", code });
const tripsTable = `import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE trips (bike INTEGER, station TEXT, minutes INTEGER)")
db.executemany("INSERT INTO trips VALUES (?, ?, ?)", [${TRIPS.map((t) => `(${t.bike}, "${t.station}", ${t.minutes})`).join(", ")}])
`;
const q = (sql: string) => JSON.stringify(sql);

it("writes values as Python does", async () => {
  const real = await python(`print((4, 'Harbour', None, 2.0, 20.5))\nprint(("O'Neill",))\nprint(('a"b',))`);
  expect(real.stdout).toBe(`${pyTuple([4, "Harbour", null, { f: 2 }, { f: 20.5 }])}\n${pyTuple(["O'Neill"])}\n${pyTuple(['a"b'])}\n`);
  expect(pyStr("Noor")).toBe("'Noor'");
});

it("the SELECT lab gives the rows that SQLite gives", async () => {
  const all: SelectQuery[] = [];
  SEL_COLS.forEach((_, cols) => SEL_WHERE.forEach((_, where) => SEL_ORDER.forEach((_, order) => SEL_LIMIT.forEach((_, limit) => all.push({ cols, where, order, limit })))));
  const real = await python(tripsTable + all.map((s) => `for row in db.execute(${q(selectSql(s))}):\n    print(row)\nprint("|")`).join("\n"));
  const blocks = real.stdout.split("|\n").slice(0, -1).map((b) => b.split("\n").filter(Boolean));
  expect(blocks).toHaveLength(all.length);
  all.forEach((s, i) => {
    const mine = selectRows(s), theirs = blocks[i];
    // Without ORDER BY the order is not promised, and with LIMIT not even which rows: compare what is promised.
    if (SEL_ORDER[s.order]) expect(theirs).toEqual(mine);
    else if (!SEL_LIMIT[s.limit]) expect([...theirs].sort()).toEqual([...mine].sort());
    else expect(theirs).toHaveLength(mine.length);
  });
}, 30_000);

it("the cursor lab reads as a real cursor reads", async () => {
  const code: Record<CursorAct, string> = {
    [CURSOR_ACTS[0]]: "cursor = db.execute(question)", [CURSOR_ACTS[1]]: "print(cursor.fetchone())",
    [CURSOR_ACTS[2]]: "print(cursor.fetchall())", [CURSOR_ACTS[3]]: "for row in cursor:\n    print(row)",
  };
  const paths: CursorAct[][] = [
    [CURSOR_ACTS[0], CURSOR_ACTS[1], CURSOR_ACTS[2], CURSOR_ACTS[1], CURSOR_ACTS[2]],
    [CURSOR_ACTS[0], CURSOR_ACTS[1], CURSOR_ACTS[3], CURSOR_ACTS[0], CURSOR_ACTS[3], CURSOR_ACTS[1]],
    [CURSOR_ACTS[0], CURSOR_ACTS[1], CURSOR_ACTS[1], CURSOR_ACTS[1], CURSOR_ACTS[1], CURSOR_ACTS[2]],
  ];
  for (const path of paths) {
    let at = -1;
    const mine = path.flatMap((act) => { const r = cursorStep(at, act); at = r.at; return r.shows; });
    const real = await python(`${tripsTable}question = ${q(CURSOR_QUESTION)}\n${path.map((a) => code[a]).join("\n")}\n`);
    expect(real.stdout).toBe(mine.map((x) => x + "\n").join(""));
  }
}, 30_000);

it("the join lab gives the rows of each kind of join", async () => {
  const setup = `import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE stations (id INTEGER PRIMARY KEY, name TEXT)")
db.execute("CREATE TABLE trips (bike INTEGER, station_id INTEGER, minutes INTEGER)")
db.executemany("INSERT INTO stations VALUES (?, ?)", [${STATIONS.map((s) => `(${s.id}, "${s.name}")`).join(", ")}])
db.executemany("INSERT INTO trips VALUES (?, ?, ?)", [${JOIN_TRIPS.map((t) => `(${t.bike}, ${t.station_id}, ${t.minutes})`).join(", ")}])
`;
  const real = await python(setup + JOIN_KINDS.map((k) => `for row in db.execute(${q(joinSql(k))}):\n    print(row)\nprint("|")`).join("\n"));
  expect(real.stdout).toBe(JOIN_KINDS.map((k) => joinRows(k).map((l) => l + "\n").join("") + "|\n").join(""));
  expect(joinRows("JOIN without ON")).toHaveLength(24);
});

it("the grouping lab makes the piles and lines that SQLite makes", async () => {
  const all = GROUP_COLS.flatMap((_, col) => GROUP_FNS.flatMap((_, fn) => GROUP_HAVING.map((_, having) => ({ col, fn, having }))));
  const real = await python(tripsTable + all.map((s) => `for row in db.execute(${q(groupSql(s))}):\n    print(row)\nprint("|")`).join("\n"));
  expect(real.stdout).toBe(all.map((s) => groupPiles(s).filter((x) => x.stays).map((x) => x.line + "\n").join("") + "|\n").join(""));
});

it("the transaction lab shows what two connections really see", async () => {
  const code: Record<TxAct, string> = {
    "UPDATE credit - 60": `try:\n    db.execute("UPDATE customers SET credit = credit - 60")\nexcept sqlite3.IntegrityError:\n    pass`,
    "INSERT a trip": `db.execute("INSERT INTO trips VALUES (4)")`,
    "db.commit()": "db.commit()",
    "db.rollback()": "db.rollback()",
    "program stops, starts again": `db.close()\ndb = sqlite3.connect("lab.db")`,
  };
  const look = `print(db.execute("SELECT credit FROM customers").fetchall()[0][0], len(db.execute("SELECT * FROM trips").fetchall()), office.execute("SELECT credit FROM customers").fetchall()[0][0], len(office.execute("SELECT * FROM trips").fetchall()))`;
  const path: TxAct[] = ["UPDATE credit - 60", "INSERT a trip", "db.rollback()", "UPDATE credit - 60", "db.commit()", "INSERT a trip", "program stops, starts again",
    ...Array<TxAct>(5).fill("UPDATE credit - 60"), "INSERT a trip", "db.commit()", "db.commit()", "db.rollback()"];
  const real = await python(`import sqlite3
db = sqlite3.connect("lab.db")
db.execute("CREATE TABLE customers (credit INTEGER CHECK (credit >= 0))")
db.execute("CREATE TABLE trips (bike INTEGER)")
db.execute("INSERT INTO customers VALUES (300)")
db.commit()
office = sqlite3.connect("lab.db")
${path.map((a) => `${code[a]}\n${look}`).join("\n")}
`);
  let s: TxState = TX_START;
  const mine = path.map((a) => { s = txStep(s, a).state; const d = s.open ?? s.file; return `${d.credit} ${d.trips} ${s.file.credit} ${s.file.trips}\n`; });
  expect(real.stderr).toBe("");
  expect(real.stdout).toBe(mine.join(""));
  expect(TX_ACTS).toHaveLength(5);
}, 30_000);

it("the paste lab shows what SQLite does with each typed text", async () => {
  const cases = TYPED.flatMap((t) => PASTE_MODES.map((m) => [t, m] as const));
  const real = await python(`import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE customers (name TEXT PRIMARY KEY, credit INTEGER)")
db.executemany("INSERT INTO customers VALUES (?, ?)", [${CUSTOMERS.map(([n, c]) => `(${JSON.stringify(n)}, ${c})`).join(", ")}])
${cases.map(([t, m]) => `try:
    print(db.execute(${q(pasteSql(t, m))}${m === "f-string" ? "" : `, (${JSON.stringify(t)},)`}).fetchall())
except (sqlite3.OperationalError, sqlite3.Warning) as error:
    print("sqlite3." + type(error).__name__ + ":", error)`).join("\n")}
`);
  expect(real.stdout).toBe(cases.map(([t, m]) => pasteResult(t, m) + "\n").join(""));
});

it("explains the database mistakes of this module in plain words", async () => {
  const setup = `import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE t (name TEXT, credit INTEGER CHECK (credit >= 0))")\n`;
  for (const [code, mistake] of [
    ['db.execute("SELECT * FROM trip")', "no-such-table"],
    ['db.execute("SELECT * FROM t WHERE name = Harbour")', "no-such-column"],
    [`db.execute("SELECT * FROM t WHERE name = 'O'Neill'")`, "sql-syntax"],
    ['db.execute("CREATE TABLE t (a)")', "sql-error"],
    ['db.execute("INSERT INTO t VALUES (\'Sam\', -5)")', "constraint-failed"],
    ['db.execute("SELECT * FROM t WHERE name = ?", ("Noor"))', "wrong-bindings"],
  ] as const) {
    expect(explainRun(await python(setup + code))[0].mistake).toBe(mistake);
  }
}, 30_000);
