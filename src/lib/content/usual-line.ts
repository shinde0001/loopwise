/** Lines that look the same in every program need no explanation of their own in the lesson. */
export function usualLine(code: string, language: "c" | "cpp" | "python" = "c") {
  const line = code.trim();
  if (language === "python") return line ? "" : "An empty line. Python ignores it. It only makes the program easier to read.";
  if (!line) return "An empty line. C ignores it. It only makes the program easier to read.";
  if (/^#include\s*<stdio\.h>$/.test(line)) return "Announces the tools for input and output, such as `printf`.";
  if (/^int main\(void\)\s*\{?$/.test(line)) return "The program begins here.";
  if (line === "return 0;") return "Ends the program and reports that all went well.";
  if (/^\/\/ file: [\w-]+\.[ch]$/.test(line)) return "Starts a new file with this name. On a real computer, it would be a file of its own.";
  if (/^#include "[\w-]+\.h"$/.test(line)) return "Pastes the text of this header here, so that this file knows everything that the header declares.";
  if (/^#(ifndef|define) [A-Z_]+_H$/.test(line)) return "Part of the include guard: the lines up to `#endif` reach each .c file only once.";
  if (line === "#endif") return "Ends the part that began with `#if`, `#ifdef` or `#ifndef`.";
  if (line === "}") return "A closing brace ends the block that was opened above.";
  return "";
}
