/**
 * Programs with many files, written as one text. A line `// file: fees.h` starts
 * a new file. The text counts as many files only when its very first line is
 * such a mark, so every program written before stays one main.c.
 */
export interface SourceFile {
  name: string;
  text: string;
  /** The line of the whole text that holds line 1 of this file. */
  first: number;
}

export const FILE_MARK = /^\/\/ file: ([A-Za-z0-9_-]+\.[ch])[ \t]*$/;

export function splitFiles(code: string): SourceFile[] | null {
  const lines = code.split("\n");
  if (!FILE_MARK.test(lines[0])) return null;
  const files: SourceFile[] = [];
  lines.forEach((line, i) => {
    const m = line.match(FILE_MARK);
    if (m) files.push({ name: m[1], text: "", first: i + 2 });
    else files.at(-1)!.text += `${line}\n`;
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
  if (!files.some((f) => f.name.endsWith(".c"))) return "there is no .c file to compile";
  return null;
}
