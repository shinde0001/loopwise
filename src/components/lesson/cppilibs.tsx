"use client";
import { useState } from "react";
import { CodeView } from "../CodeView";
import { count, Goals } from "./start";

/* Interactive part for the C++ Intermediate lesson "Using other people's libraries".
   The programs and their results are exported, so tests/unit/cppilibs.test.ts checks them against the real runner. */

export type Library = "sqlite" | "eigen";
export type Way = "angle" | "path" | "hand" | "eigen3" | "plain";
export type Stage = "compiler" | "linker" | "done";
export type Outcome = { stage: Stage; message: string; out: string };

export const WAYS: Record<Library, Way[]> = { sqlite: ["angle", "path", "hand"], eigen: ["eigen3", "plain"] };

export const WAY_LABEL: Record<Way, string> = {
  angle: "#include <sqlite3.h>",
  path: "#include <sqlite3/sqlite3.h>",
  hand: "no include: declare the function by hand",
  eigen3: "#include <eigen3/Eigen/Dense>",
  plain: "#include <Eigen/Dense>",
};

export function libProgram(way: Way) {
  if (way === "angle" || way === "path" || way === "hand") {
    const head = way === "angle" ? "#include <sqlite3.h>\n" : way === "path" ? "#include <sqlite3/sqlite3.h>\n" : "";
    const decl = way === "hand" ? '\nextern "C" int sqlite3_libversion_number(void);\n' : "";
    return `#include <iostream>
${head}${decl}
int main() {
    if (sqlite3_libversion_number() > 3000000) {
        std::cout << "SQLite answers\\n";
    }
    return 0;
}
`;
  }
  return `#include <iostream>
${way === "eigen3" ? "#include <eigen3/Eigen/Dense>" : "#include <Eigen/Dense>"}

int main() {
    Eigen::VectorXi loads(4);
    loads << 120, 80, 95, 60;
    std::cout << "total " << loads.sum() << ", heaviest " << loads.maxCoeff() << "\\n";
    return 0;
}
`;
}

export function libOutcome(way: Way): Outcome {
  switch (way) {
    case "angle": return { stage: "done", message: "", out: "SQLite answers\n" };
    case "path": return { stage: "compiler", message: "sqlite3/sqlite3.h: No such file or directory", out: "" };
    case "hand": return { stage: "linker", message: "undefined reference to", out: "" };
    case "eigen3": return { stage: "done", message: "", out: "total 355, heaviest 120\n" };
    case "plain": return { stage: "done", message: "", out: "total 355, heaviest 120\n" };
  }
}

const LIB_GOALS = [["compiler", "Be stopped by the compiler."], ["linker", "Be stopped by the linker."], ["sqlite", "Make SQLite answer."], ["eigen", "Make Eigen add up the loads."]] as const;
const LIB_LABEL: Record<Library, string> = { sqlite: "SQLite (compiled library)", eigen: "Eigen (headers only)" };

function says(o: Outcome, way: Way) {
  if (o.stage === "compiler") return `The compiler stops first: it reads the include line and cannot find a file with that name. The path in the line is not where the package put the header.`;
  if (o.stage === "linker") return "The compiler is satisfied: you declared the function yourself, so it knows its shape. The linker then looks for the body in the object files and in the libraries named with -l. Nobody named SQLite, so the name stays open: undefined reference.";
  return way === "eigen3" ? "Eigen is header only: all of its code is in the header, so the compiler has everything and there is nothing to link." : way === "plain" ? "The package keeps the headers in a folder called eigen3. On your own computer you add -I/usr/include/eigen3 so that the compiler looks there. This platform adds that folder for you when a program includes <Eigen/...>, as a build file would." : "The header tells the compiler what exists. On this platform, the text `#include <sqlite3.h>` also adds -lsqlite3 to the link line, so the linker finds the body.";
}

export function IncludeLabCpp() {
  const [lib, setLib] = useState<Library>("sqlite");
  const [way, setWay] = useState<Way>("hand");
  const [won, setWon] = useState(new Set<string>());
  const o = libOutcome(way);
  const pick = (l: Library, w: Way) => {
    setLib(l);
    setWay(w);
    const r = libOutcome(w);
    const n = new Set(won);
    if (r.stage === "compiler") n.add("compiler");
    if (r.stage === "linker") n.add("linker");
    if (r.stage === "done") n.add(l);
    setWon(n);
  };
  return (
    <section className="box turn lab" aria-label="Where a library stops the build">
      <div className="head"><span>Header and library</span>{count(won, LIB_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose a library and the way the program reaches it. The build has two stages: the compiler reads the headers, then the linker looks for the code.</p>
        <div className="row" role="group" aria-label="Library">
          {(Object.keys(LIB_LABEL) as Library[]).map((l) => <button key={l} type="button" className="btn" aria-pressed={lib === l} onClick={() => pick(l, WAYS[l][0])}>{LIB_LABEL[l]}</button>)}
        </div>
        <div className="row" role="group" aria-label="How the program reaches it">
          {WAYS[lib].map((w) => <button key={w} type="button" className="btn" aria-pressed={way === w} onClick={() => pick(lib, w)}>{WAY_LABEL[w]}</button>)}
        </div>
        <CodeView code={libProgram(way)} language="cpp" label="The program" />
        <pre className="out" aria-label="What the build and the program say">{o.stage === "done" ? o.out : `error: ${o.message}`}</pre>
        <p className="lab-says" aria-live="polite">{says(o, way)}</p>
        <Goals items={LIB_GOALS} won={won} />
      </div>
    </section>
  );
}
