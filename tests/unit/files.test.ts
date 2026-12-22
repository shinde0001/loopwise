import { describe, expect, it } from "vitest";
import { explainRun } from "@/lib/diagnostics/explain";
import { runner } from "@/lib/runner";

const py = (code: string) => runner.run({ language: "python", code, stdin: "" });

describe("programs in several files", () => {
  it("Python imports a module and reads and changes a data file", async () => {
    const r = await py(`# file: main.py\nimport fees\nwith open("trips.csv", "a") as f:\n    f.write("Jo;8\\n")\nfor line in open("trips.csv"):\n    print(fees.cost(line))\n# file: fees.py\ndef cost(line):\n    name, minutes = line.split(";")\n    return name, int(minutes) * 15\n# file: trips.csv\nMira;42\n`);
    expect(r).toMatchObject({ status: "ok", stdout: "('Mira', 630)\n('Jo', 120)\n" });
  });
  it("an error in a module is shown at its line of the whole text", async () => {
    const r = await py("# file: main.py\nimport fees\nprint(fees.cost(0))\n# file: fees.py\ndef cost(n):\n    return 1 / n\n");
    expect(explainRun(r)[0]).toMatchObject({ mistake: "divide-by-zero", line: 6 });
  });
  it("a broken module is shown at its line too", async () => {
    const r = await py("# file: main.py\nimport fees\n# file: fees.py\ndef cost(n)\n    return n\n");
    expect(explainRun(r)[0].line).toBe(4);
  });
  it("there must be a main.py", async () => expect(explainRun(await py("# file: fees.py\nx = 1\n"))[0].mistake).toBe("file-marks"));
  it("an own exception that nobody catches is explained", async () => {
    const r = await py('class BikeError(Exception):\n    pass\nraise BikeError("no bike")\n');
    expect(explainRun(r)[0]).toMatchObject({ mistake: "exception", line: 3, original: "BikeError: no bike" });
  });
  it("C++ with a header", async () => {
    const r = await runner.run({ language: "cpp", stdin: "", code: `// file: main.cpp\n#include <iostream>\n#include "fees.hpp"\nint main() {\n    std::cout << cost(2) << "\\n";\n}\n// file: fees.hpp\n#pragma once\nint cost(int minutes);\n// file: fees.cpp\n#include "fees.hpp"\nint cost(int minutes) { return minutes * 15; }\n` });
    expect(r).toMatchObject({ status: "ok", stdout: "30\n", diagnostics: [] });
  });
  it("step through asks for one file", async () => expect((await runner.trace({ language: "python", code: "# file: main.py\nx = 1\n", stdin: "" })).status).toBe("compile_error"));
});
