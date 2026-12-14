/** Lines that look the same in every program need no explanation of their own in the lesson. */
export function usualLine(code: string) {
  const line = code.trim();
  if (!line) return "An empty line. C ignores it. It only makes the program easier to read.";
  if (/^#include\s*<stdio\.h>$/.test(line)) return "Announces the tools for input and output, such as `printf`.";
  if (/^int main\(void\)\s*\{?$/.test(line)) return "The program begins here.";
  if (line === "return 0;") return "Ends the program and reports that all went well.";
  if (line === "}") return "A closing brace ends the block that was opened above.";
  return "";
}
