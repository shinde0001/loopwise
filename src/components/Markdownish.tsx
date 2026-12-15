import { CodeView } from "./CodeView";
import { Inline } from "./Inline";

/** The small part of Markdown that the teacher uses: paragraphs, lists, `code` and fenced code. Never raw HTML. */
export function Markdownish({ text }: { text: string }) {
  return <>{text.split(/```[a-z]*\n?/).map((part, i) => (i % 2
    ? <CodeView key={i} code={part.replace(/\n$/, "")} language="c" numbers={false} />
    : part.trim().split(/\n{2,}/).map((p, k) => {
      const lines = p.split("\n");
      return lines.every((l) => /^\s*([-*]|\d+\.)\s/.test(l))
        ? <ul key={`${i}-${k}`}>{lines.map((l, j) => <li key={j}><Inline>{l.replace(/^\s*([-*]|\d+\.)\s/, "")}</Inline></li>)}</ul>
        : <p key={`${i}-${k}`}><Inline>{p.replace(/^#+\s*/gm, "")}</Inline></p>;
    })))}</>;
}
