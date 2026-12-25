/**
 * Programs with many files, written as one text. A line `// file: fees.h` (in Python
 * `# file: fees.py`, in Rust `// file: fees.rs`) starts a new file. Python programs can also bring data files. The text counts as many files only when its very first line is
 * such a mark, so every program written before stays one file.
 */
export interface SourceFile {
  name: string;
  text: string;
  /** The line of the whole text that holds line 1 of this file. */
  first: number;
}

export const FILE_MARK = /^(?:\/\/ file: ([A-Za-z0-9_-]+\.(?:c|h|cpp|hpp|rs))|# file: ([A-Za-z0-9_-]+\.(?:py|txt|csv|json)))[ \t]*$/;

export function splitFiles(code: string): SourceFile[] | null {
  const lines = code.split("\n");
  if (!FILE_MARK.test(lines[0])) return null;
  const files: SourceFile[] = [];
  lines.forEach((line, i) => {
    const m = line.match(FILE_MARK);
    if (m) files.push({ name: m[1] ?? m[2], text: "", first: i + 2 });
    // The last line of the text is empty when the text ends with a new line. It is not a line of a file.
    else if (i < lines.length - 1 || line) files.at(-1)!.text += `${line}\n`;
  });
  return files;
}

/** The line in the whole text for a line of one file, or undefined for files that are not the student's (such as stdio.h). */
export function wholeLine(files: readonly SourceFile[], file: string | undefined, line: number | undefined) {
  const f = files.find((x) => `/work/${x.name}` === file || x.name === file);
  return f && line ? f.first + line - 1 : undefined;
}

/** A problem that stops the program before gcc runs, or null. */
export function filesProblem(files: readonly SourceFile[]): string | null {
  const twice = files.find((f, i) => files.findIndex((g) => g.name === f.name) !== i);
  if (twice) return `two files are called ${twice.name}`;
  if (files.some((f) => f.name.endsWith(".rs"))) return files.some((f) => f.name === "main.rs") ? null : "there is no main.rs to start";
  if (files.some((f) => /\.(py|txt|csv|json)$/.test(f.name))) return files.some((f) => f.name === "main.py") ? null : "there is no main.py to start";
  if (!files.some((f) => /\.c(pp)?$/.test(f.name))) return `there is no ${files.some((f) => f.name.endsWith(".hpp")) ? ".cpp" : ".c"} file to compile`;
  return null;
}
