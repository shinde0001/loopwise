import type { Language } from "@/lib/runner/types";

/** Lines that look the same in every program need no explanation of their own in the lesson. */
export function usualLine(code: string, language: Language = "c") {
  const line = code.trim();
  if (language === "bash" && line === "#!/bin/bash") return "Says which program should read this file: bash.";
  if (language === "bash") return line ? "" : "An empty line. Bash ignores it. It only makes the script easier to read.";
  if (language === "python" && /^# file: [\w-]+\.\w+$/.test(line)) return "Starts a new file with this name. On a real computer, it would be a file of its own.";
  if (language === "python") return line ? "" : "An empty line. Python ignores it. It only makes the program easier to read.";
  if (language === "rust") {
    if (!line) return "An empty line. Rust ignores it. It only makes the program easier to read.";
    if (/^fn main\(\)\s*\{?$/.test(line)) return "The program begins here.";
    if (line === "}") return "A closing brace ends the block that was opened above.";
    if (/^\/\/ file: [\w-]+\.rs$/.test(line)) return "Starts a new file with this name. On a real computer, it would be a file of its own.";
    if (/^# file: [\w-]+\.\w+$/.test(line)) return "Starts a data file with this name. The program finds it in the folder where it runs.";
    if (/^use std::io;$/.test(line)) return "Brings in the tools for input and output from the standard library, so that the program can write `io::stdin()`.";
    if (/^use std::collections::(HashMap|HashSet|BTreeMap|VecDeque);$/.test(line)) return `Brings in \`${line.match(/::(\w+);/)![1]}\` from the standard library.`;
    return "";
  }
  if (language === "cpp") {
    if (!line) return "An empty line. C++ ignores it. It only makes the program easier to read.";
    if (/^#include\s*<iostream>$/.test(line)) return "Announces the tools for input and output: `std::cout` and `std::cin`.";
    if (/^#include\s*<(string|vector|map)>$/.test(line)) return `Announces \`std::${line.match(/<(\w+)>/)![1]}\`.`;
    if (/^int main\(\)\s*\{?$/.test(line)) return "The program begins here.";
  }
  if (!line) return "An empty line. C ignores it. It only makes the program easier to read.";
  if (/^#include\s*<stdio\.h>$/.test(line)) return "Announces the tools for input and output, such as `printf`.";
  if (/^int main\(void\)\s*\{?$/.test(line)) return "The program begins here.";
  if (line === "return 0;") return "Ends the program and reports that all went well.";
  if (/^\/\/ file: [\w-]+\.(?:c|h|cpp|hpp)$/.test(line)) return "Starts a new file with this name. On a real computer, it would be a file of its own.";
  if (/^#include "[\w-]+\.h"$/.test(line)) return "Pastes the text of this header here, so that this file knows everything that the header declares.";
  if (/^#(ifndef|define) [A-Z_]+_H$/.test(line)) return "Part of the include guard: the lines up to `#endif` reach each .c file only once.";
  if (line === "#endif") return "Ends the part that began with `#if`, `#ifdef` or `#ifndef`.";
  if (line === "}") return "A closing brace ends the block that was opened above.";
  return "";
}
