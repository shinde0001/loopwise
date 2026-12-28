import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { describe, expect, it } from "vitest";
import { BENDS, CHAIN_START, FIT, backward, bendGoals, chainStep, countGoals, dock, dockGoals, fitGoals, forward, loopStep, matmulShape, neuronGoals, parameterCount, shapeGoals, sigmoid, softmax, zOf, type Bend } from "@/components/lesson/pydeepfirst";
import { runner } from "@/lib/runner";

async function py(code: string) {
  const r = await runner.run({ language: "python", code, stdin: "" });
  expect({ status: r.status, stderr: r.stderr }).toEqual({ status: "ok", stderr: "" });
  return r.stdout.trim().split("\n").map((l) => l.split(" ").map(Number));
}
const close = (got: number[], want: number[], within = 1e-6) => want.forEach((w, i) => expect(Math.abs(got[i] - w)).toBeLessThan(within * Math.max(1, Math.abs(w))));

describe("neurons, bends and backpropagation", () => {
  it("agree with Python", async () => {
    const rows = await py(`import math
for z in [-3, -1, 0, 1, 3]:
    print(1 / (1 + math.exp(-z)), math.tanh(z), max(0, z), 1 if z > 0 else 0)
e = [math.exp(s) for s in [2, 1, 0]]
print(*[v / sum(e) for v in e])
w1, b1, w2, b2 = 1.0, -1.0, 3.0, 0.0
for step in range(3):
    z = w1 * 2 + b1
    h = max(0, z)
    p = w2 * h + b2
    dp = 2 * (p - 5)
    dz = dp * w2 * (z > 0)
    print((p - 5) ** 2, dz * 2, dz, dp * h, dp)
    w1, b1, w2, b2 = w1 - 0.01 * dz * 2, b1 - 0.01 * dz, w2 - 0.01 * dp * h, b2 - 0.01 * dp`);
    [-3, -1, 0, 1, 3].forEach((z, i) => close((["sigmoid", "tanh", "relu", "step"] as Bend[]).map((b) => BENDS[b](z)), rows[i]));
    close(softmax([2, 1, 0]), rows[5]);
    let c = CHAIN_START;
    for (let s = 0; s < 3; s++) {
      const g = backward(c);
      close([forward(c).loss, g.w1, g.b1, g.w2, g.b2], rows[6 + s]);
      c = chainStep(c, 0.01);
    }
    expect(sigmoid(zOf({ w1: 1, w2: 2, bias: -3.5 }, 2, 1)).toFixed(2)).toBe("0.62");
  });
  it("have reachable goals", () => {
    expect(neuronGoals({ w1: 2, w2: 3, bias: -3.5 })).toContain("send");
    expect(neuronGoals({ w1: 1, w2: 2, bias: -3.5 })).toContain("only");
    expect(dockGoals({ anyBias: -0.5, bothBias: -1.5, bothWeight: -2 })).toEqual(["alarm"]);
    expect(dockGoals({ anyBias: -1.5, bothBias: -1.5, bothWeight: 0 })).toEqual(["both"]);
    expect(dock({ anyBias: -0.5, bothBias: -1.5, bothWeight: -2 }, 1, 1)).toEqual({ any: 1, both: 1, alarm: 0 });
    expect(bendGoals("relu", 3)).toEqual(["big"]);
    expect(bendGoals("tanh", -1)).toEqual(["neg"]);
    expect(shapeGoals(4, 64, 64, 10)).toEqual(["fit", "digits"]);
    expect(matmulShape(2, 3, 4, 1)).toBeNull();
    expect([parameterCount(0), parameterCount(32)]).toEqual([650, 2410]);
    expect(countGoals(64)).toEqual(["big"]);
    expect(fitGoals(100)).toEqual(["all", "best"]);
  });
  it("shows the training loop with and without clearing", () => {
    const first = loopStep({ w: 0, grad: 0 }, true);
    expect(first.w).toBeCloseTo(1.6);
    expect(loopStep(first, false).w).toBeGreaterThan(3);
    expect(loopStep(first, true).w).toBeGreaterThan(1.8);
  });
});

describe.skipIf(!existsSync(`${homedir()}/.local/lib/python3.10/site-packages/torch`))("the fitting lab", () => {
  it("shows the numbers of a real training run", async () => {
    const rows = await py(`import torch
from torch import nn
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split

d = load_digits()
X = (d.data / 16).astype("float32")
a, _, b, _ = train_test_split(X, d.target, test_size=360, random_state=0, stratify=d.target)
X, V, y, v = [torch.from_numpy(t) for t in train_test_split(a, b, test_size=287, random_state=0, stratify=b)]
X, y = X[:100], y[:100]
f = nn.CrossEntropyLoss()
for epochs in [10, 30, 100, 300]:
    torch.manual_seed(0)
    m = nn.Sequential(nn.Linear(64, 32), nn.ReLU(), nn.Linear(32, 10))
    o = torch.optim.SGD(m.parameters(), lr=0.1)
    for e in range(epochs):
        order = torch.randperm(100)
        for s in range(0, 100, 32):
            i = order[s:s + 32]
            o.zero_grad()
            f(m(X[i]), y[i]).backward()
            o.step()
    with torch.no_grad():
        print(epochs, f(m(X), y).item(), f(m(V), v).item(), (m(X).argmax(1) == y).sum().item(), (m(V).argmax(1) == v).sum().item())`);
    FIT.forEach((r, i) => close(rows[i], [r.epochs, r.trainLoss, r.valLoss, r.train, r.val], 2e-3));
  }, 120_000);
});
