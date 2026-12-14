import type { ReactNode } from "react";

const C_WORDS = "auto|break|case|char|const|continue|default|do|double|else|enum|float|for|if|int|long|return|short|signed|sizeof|static|struct|switch|typedef|unsigned|void|while|bool|class|using|namespace|new|delete|public|private|template|std";
const PY_WORDS = "and|as|break|class|continue|def|elif|else|except|False|finally|for|from|if|import|in|is|lambda|None|not|or|pass|raise|return|True|try|while|with|yield";

function tokens(line: string, language: string): ReactNode[] {
  const py = language === "python";
  const re = new RegExp(`(${py ? "#.*" : "//.*|/\\*.*?\\*/"})|("(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*'|<\\w+\\.h>)|\\b(\\d[\\w.]*)\\b|(${py ? "" : "^\\s*#\\w+|"}\\b(?:${py ? PY_WORDS : C_WORDS})\\b)`, "g");
  const out: ReactNode[] = [];
  let at = 0;
  for (const m of line.matchAll(re)) {
    if (m.index > at) out.push(line.slice(at, m.index));
    const kind = m[1] ? "com" : m[2] ? "str" : m[3] ? "num" : "key";
    out.push(<span key={m.index} className={`tk-${kind}`}>{m[0]}</span>);
    at = m.index + m[0].length;
  }
  out.push(line.slice(at));
  return out;
}

interface Props {
  code: string; language?: string; numbers?: boolean;
  /** Highlighted line, counted from 1. */
  active?: number;
  onLine?: (line: number) => void;
  label?: string;
}

export function CodeView({ code, language = "c", numbers = true, active, onLine, label = "Code" }: Props) {
  const lines = code.replace(/\n$/, "").split("\n");
  return (
    <pre className="codeview" tabIndex={onLine ? undefined : 0} role={onLine ? "group" : undefined} aria-label={label}>
      <code>
        {lines.map((line, i) => {
          const n = i + 1;
          const inner = <>{numbers && <span className="no" aria-hidden>{n}</span>}{!numbers && "  "}{tokens(line, language)}{"\n"}</>;
          const cls = `ln${active === n ? " on" : ""}`;
          return onLine && line.trim()
            ? <button key={n} type="button" className={cls} aria-pressed={active === n} aria-label={`Line ${n}: ${line.trim()}`} onClick={() => onLine(n)}>{inner}</button>
            : <span key={n} className={cls} data-line={n}>{inner}</span>;
        })}
      </code>
    </pre>
  );
}
