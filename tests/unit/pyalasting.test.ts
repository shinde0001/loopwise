import { expect, it } from "vitest";
import { attack, comparisons, door, DOOR_CHECKS, DOOR_INPUTS, FINDINGS, firstFailure, GUESSED_TAG, HASH_USERS, HASH_WAYS, nextVersion, fitsRange, peakRows, PROPS, readToken, reportMinutes, score, STORED, TAGS, TOKEN_ACTS, VERSIONS } from "@/components/lesson/pyalasting";
import { runner } from "@/lib/runner";

const python = async (code: string) => {
  const r = await runner.run({ language: "python", stdin: "", code });
  expect(r.stderr).toBe("");
  return r.stdout;
};

it("the stolen table holds the real hashes", async () => {
  const code = `import hashlib\nfor name, pw, salt in [${HASH_USERS.map((u) => `("${u.name}", "${u.password}", "${u.salt}")`)}]:\n    s = bytes.fromhex(salt)\n    print(hashlib.sha256(pw.encode()).hexdigest()[:12], hashlib.sha256(s + pw.encode()).hexdigest()[:12], hashlib.scrypt(pw.encode(), salt=s, n=2**14, r=8, p=1).hex()[:12])`;
  expect(await python(code)).toBe(HASH_USERS.map((_, i) => `${STORED.sha256[i]} ${STORED["sha256 + salt"][i]} ${STORED["scrypt + salt"][i]}\n`).join(""));
  expect(attack("sha256").twins).toBe(true);
  expect(attack("sha256 + salt").twins).toBe(false);
  expect(HASH_WAYS.map((w) => attack(w).cracked.length)).toEqual([3, 2, 2, 2]);
}, 30_000);

it("the token lab answers like a real HMAC check", async () => {
  const code = `import hashlib, hmac\nKEY = b"station-key-2026"\ndef read(data, tag, now):\n    good = hmac.new(KEY, data.encode(), hashlib.sha256).hexdigest()\n    if not hmac.compare_digest(good, tag):\n        return "refused: the tag does not fit"\n    fields = dict(p.split("=") for p in data.split(";"))\n    if now >= int(fields["until"]):\n        return "refused: expired"\n    return "hello " + fields["user"]\n`
    + Object.keys(TAGS).map((d) => `print(hmac.new(KEY, b"${d}", hashlib.sha256).hexdigest())\n`).join("")
    + `print(hmac.new(b"my-guess", b"user=noor;until=90", hashlib.sha256).hexdigest())\n`
    + TOKEN_ACTS.map((a) => `print(read("${a.data}", "${a.tag}", ${a.now}))\n`).join("");
  expect(await python(code)).toBe([...Object.values(TAGS), GUESSED_TAG, ...TOKEN_ACTS.map((a) => readToken(a.data, a.tag, a.now))].map((x) => x + "\n").join(""));
});

it("the door lab does what int() does", async () => {
  const code = `def door(text, check):\n    if check == "deny list" and text.startswith("-"):\n        return "refused"\n    try:\n        n = int(text)\n    except ValueError:\n        return "refused" if check == "allow list" else "crash: ValueError"\n    if check == "allow list" and not 1 <= n <= 20:\n        return "refused"\n    return f"stock {5 + n}"\n`
    + DOOR_INPUTS.flatMap((t) => DOOR_CHECKS.map((c) => `print(door(${JSON.stringify(t)}, "${c}"))\n`)).join("");
  expect(await python(code)).toBe(DOOR_INPUTS.flatMap((t) => DOOR_CHECKS.map((c) => door(t, c) + "\n")).join(""));
});

it("the report lab adds up the parts", () => {
  expect(reportMinutes({ load: 1, names: 1, fees: 1, write: 1 })).toBe(60);
  expect(reportMinutes({ load: 1, names: 1, fees: 1, write: 100 })).toBeCloseTo(57.03);
  expect(reportMinutes({ load: 1, names: 100, fees: 1, write: 1 })).toBeLessThan(13);
});

it("the lookup lab counts the comparisons of Python", async () => {
  const code = `count = 0\nclass Card:\n    def __init__(self, n):\n        self.n = n\n    def __eq__(self, other):\n        global count\n        count += 1\n        return self.n == other.n\n    def __hash__(self):\n        return hash(self.n)\nfor size in [10, 1000, 100000]:\n    cards = [Card(i) for i in range(size)]\n    blocked = set(cards)\n    for kind in [cards, blocked]:\n        for probe in [0, size // 2, -1]:\n            count = 0\n            Card(probe) in kind\n            print(count)\n`;
  expect(await python(code)).toBe([10, 1000, 100_000].flatMap((n) => (["list", "set"] as const).flatMap((k) => (["first", "middle", "missing"] as const).map((w) => `${comparisons(k, n, w)}\n`))).join(""));
}, 30_000);

it("the memory lab counts the rows that Python keeps", async () => {
  const code = `from collections import Counter, deque\nalive = 0\npeak = 0\nclass Row:\n    def __init__(self, i):\n        global alive, peak\n        self.minutes = i % 97\n        self.station = i % 12\n        alive += 1\n        peak = max(peak, alive)\n    def __del__(self):\n        global alive\n        alive -= 1\ndef rows(n):\n    for i in range(n):\n        yield Row(i)\ndef run(job, stream):\n    global peak\n    peak = 0\n    src = rows(3000) if stream else list(rows(3000))\n    if job == "sum":\n        sum(x.minutes for x in src)\n    elif job == "last":\n        deque(src, maxlen=100)\n    elif job == "sorted":\n        sorted(src, key=lambda x: x.minutes)\n    else:\n        Counter(x.station for x in src)\n    del src\n    print(peak)\nfor job in ["sum", "last", "sorted", "count"]:\n    for stream in [False, True]:\n        run(job, stream)\n`;
  expect(await python(code)).toBe((["sum", "last", "sorted", "count"] as const).flatMap((j) => [false, true].map((s) => `${peakRows(j, s, 3000)}\n`)).join(""));
}, 30_000);

it("the property lab finds the same first failures as Python", async () => {
  const code = `def fee(m, v):\n    if m < 0 and v != "negative":\n        raise ValueError("negative")\n    if (m < 30) if v == "edge" else (m <= 30):\n        return 0\n    if m <= 90:\n        return 100 + 10 * (m - 30)\n    return 700 + 5 * (m - (100 if v == "typo" else 90))\ndef first(p, v):\n    if p == "order":\n        for m in range(1000):\n            if fee(m + 1, v) < fee(m, v):\n                return m + 1\n    elif p == "free":\n        for m in range(31):\n            if fee(m, v) != 0:\n                return m\n    else:\n        for m in range(-100, 0):\n            try:\n                fee(m, v)\n                return m\n            except ValueError:\n                pass\n    return None\n`
    + VERSIONS.flatMap(([v]) => PROPS.map(([p]) => `print(first("${p}", "${v}"))\n`)).join("");
  expect(await python(code)).toBe(VERSIONS.flatMap(([v]) => PROPS.map(([p]) => `${firstFailure(p, v) ?? "None"}\n`)).join(""));
  expect(PROPS.map(([p]) => firstFailure(p, "right"))).toEqual([null, null, null]);
});

it("versions, layers and the review", () => {
  expect(nextVersion([1, 4, 2], "fix")).toEqual([1, 4, 3]);
  expect(nextVersion([1, 4, 2], "add")).toEqual([1, 5, 0]);
  expect(nextVersion([1, 4, 2], "break")).toEqual([2, 0, 0]);
  expect([[1, 4, 0], [1, 9, 9], [2, 0, 0], [1, 3, 9]].map(fitsRange)).toEqual([true, true, false, false]);
  expect(score(Object.keys(FINDINGS).map(Number))).toEqual({ found: 4, missed: 0, extra: 0 });
  expect(score([2, 6, 7])).toEqual({ found: 1, missed: 3, extra: 1 });
});
