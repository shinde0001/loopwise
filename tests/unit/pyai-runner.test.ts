import { describe, expect, it } from "vitest";
import { runner } from "@/lib/runner";

const py = (code: string) => runner.run({ language: "python", code, stdin: "" });
const ok = async (code: string) => {
  const r = await py(code);
  expect({ status: r.status, stderr: r.stderr }).toEqual({ status: "ok", stderr: "" });
  return r.stdout;
};

const ML = `import numpy as np, pandas as pd, joblib
from sklearn.linear_model import LinearRegression, LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.neighbors import KNeighborsClassifier
from sklearn.model_selection import train_test_split, cross_val_score, GridSearchCV
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import confusion_matrix
np.random.seed(0)
rng = np.random.default_rng(0)
X = rng.normal(size=(120, 3))
y = (X[:, 0] + 0.5 * X[:, 1] > 0).astype(int)
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.25, random_state=0)
sc = StandardScaler().fit(Xtr)
a, b = sc.transform(Xtr), sc.transform(Xte)
print(np.round(LinearRegression().fit(a, ytr).coef_, 4))
for m in (LogisticRegression(), DecisionTreeClassifier(random_state=0), KNeighborsClassifier(3)):
    m.fit(a, ytr)
    print(type(m).__name__, round(m.score(b, yte), 4))
print(confusion_matrix(yte, m.predict(b)).tolist())
print(np.round(cross_val_score(LogisticRegression(), X, y, cv=5), 4))
g = GridSearchCV(DecisionTreeClassifier(random_state=0), {"max_depth": [1, 2, 3]}, cv=3).fit(X, y)
print(g.best_params_, round(g.best_score_, 4))
joblib.dump(g.best_estimator_, "/work/m.joblib")
print(joblib.load("/work/m.joblib").predict(X[:5]).tolist())
print(pd.DataFrame({"a": [1, 2, 3], "b": [4.5, 5.5, 6.5]}).describe().round(2))
`;

describe("Python data libraries in the sandbox", () => {
  it("imports every library without a warning", async () => {
    const out = await ok("import numpy, pandas, sklearn, scipy, matplotlib, joblib, threadpoolctl, pytz, dateutil, six\nprint(numpy.__version__, pandas.__version__, sklearn.__version__, matplotlib.__version__)");
    expect(out).toBe("1.26.4 2.3.3 1.7.2 3.5.1\n");
  });

  it("trains models, and gives the same numbers on every run, also at the same time", async () => {
    const first = await ok(ML);
    expect(first).toContain("DecisionTreeClassifier");
    expect(first).toContain("best_params_".slice(0, 0) + "{'max_depth'");
    const more = await Promise.all([ML, ML, ML].map(ok));
    for (const m of more) expect(m).toBe(first);
  }, 120_000);

  it("keeps seeded random numbers fixed", async () => {
    const code = "import numpy as np\nnp.random.seed(0)\nprint(np.random.rand(3).round(6), np.random.default_rng(0).integers(0, 100, 4))";
    expect(await ok(code)).toBe("[0.548814 0.715189 0.602763] [85 63 51 26]\n");
  });

  it("reads a CSV of the lesson, writes files, and saves a picture", async () => {
    const out = await ok(`# file: main.py
import pandas as pd, matplotlib.pyplot as plt
df = pd.read_csv("trips.csv")
df["double"] = df["km"] * 2
df.to_csv("/work/out.csv", index=False)
print(open("/work/out.csv").read().strip().splitlines())
plt.plot(df["km"].to_numpy(), df["double"].to_numpy()); plt.savefig("/work/p.png")
import os; print(os.path.getsize("/work/p.png") > 500)
# file: trips.csv
id,km
1,2.5
2,4
`);
    expect(out).toBe("['id,km,double', '1,2.5,5.0', '2,4.0,8.0']\nTrue\n");
  }, 60_000);

  it("keeps threads at one", async () => {
    expect(await ok("import numpy, os\nfrom threadpoolctl import threadpool_info\nprint({i['num_threads'] for i in threadpool_info()}, os.environ['OMP_NUM_THREADS'])")).toBe("{1} 1\n");
  });

  it("binds big packages only for programs that import them: torch stays hidden otherwise", async () => {
    const r = await py("import importlib\nimportlib.import_module('torch')");
    expect(r.status).toBe("runtime_error");
    expect(r.stderr).toContain("ModuleNotFoundError: No module named 'torch'");
  });

  it("keeps the small limits for programs without the libraries", async () => {
    expect((await py("x = bytearray(400 * 1024 * 1024)\nprint(len(x))")).status).toBe("memory_limit");
  });

  it("still traces a program without the libraries", async () => {
    const t = await runner.trace({ language: "python", code: "a = 1\nb = a + 1\nprint(b)\n", stdin: "" });
    expect(t.steps.length).toBeGreaterThan(1);
    expect(t.stdout).toBe("2\n");
  });
});
