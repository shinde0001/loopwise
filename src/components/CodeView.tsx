import type { ReactNode } from "react";

const C_WORDS = "auto|break|case|char|const|continue|default|do|double|else|enum|float|for|if|int|long|return|short|signed|sizeof|static|struct|switch|typedef|unsigned|void|while|bool|class|using|namespace|new|delete|public|private|template|std";
const PY_WORDS = "and|as|break|class|continue|def|elif|else|except|False|finally|for|from|if|import|in|is|lambda|None|not|or|pass|raise|return|True|try|while|with|yield";

const RS_WORDS = "as|break|const|continue|crate|else|enum|false|fn|for|if|impl|in|let|loop|match|mod|move|mut|pub|ref|return|self|Self|static|struct|trait|true|type|use|where|while|i8|i16|i32|i64|i128|u8|u16|u32|u64|u128|usize|isize|f32|f64|bool|char|str|String|Vec|Option|Some|None|Result|Ok|Err";
const SH_WORDS = "if|then|elif|else|fi|for|in|while|until|do|done|case|esac|function|local|export|readonly|declare|return|exit|break|continue";

/** Variable name -> colour number. The same colour is used for its place in memory. */
export type Hues = Map<string, number>;

function names(text: string, hues: Hues | undefined, at: number): ReactNode {
  if (!hues?.size || !text.trim()) return text;
  return text.split(/\b([A-Za-z_]\w*)\b/).map((w, i) => (i % 2 && hues.has(w) ? <span key={`${at}-${i}`} className={`hue h${hues.get(w)}`}>{w}</span> : w));
}

function tokens(line: string, language: string, hues?: Hues): ReactNode[] {
  if (language === "text") return [line];
  const py = language === "python", sh = language === "bash", rs = language === "rust";
  const re = new RegExp(`(${sh ? "(?<=^|\\s)#.*" : py ? "#.*" : "//.*|/\\*.*?\\*/"})|("(?:\\\\.|[^"\\\\])*"|${rs ? "'(?:\\\\.|[^'\\\\])'" : "'(?:\\\\.|[^'\\\\])*'"}|<\\w+(?:\\.h)?>(?=\\s*$))|\\b(\\d[\\w.]*)\\b|(${py || sh || rs ? "" : "^\\s*#\\w+|"}\\b(?:${sh ? SH_WORDS : py ? PY_WORDS : rs ? RS_WORDS : C_WORDS})\\b)`, "g");
  const out: ReactNode[] = [];
  let at = 0;
  for (const m of line.matchAll(re)) {
    if (m.index > at) out.push(names(line.slice(at, m.index), hues, at));
    const kind = m[1] ? "com" : m[2] ? "str" : m[3] ? "num" : "key";
    out.push(<span key={m.index} className={`tk-${kind}`}>{m[0]}</span>);
    at = m.index + m[0].length;
  }
  out.push(names(line.slice(at), hues, at));
  return out;
}

interface Props {
  code: string; language?: string; numbers?: boolean;
  /** Highlighted line, counted from 1. */
  active?: number;
  onLine?: (line: number) => void;
  label?: string;
  hues?: Hues;
}

export function CodeView({ code, language = "c", numbers = true, active, onLine, label = "Code", hues }: Props) {
  const lines = code.replace(/\n$/, "").split("\n");
  return (
    <pre className="codeview" tabIndex={onLine ? undefined : 0} role={onLine ? "group" : undefined} aria-label={label}>
      <code>
        {lines.map((line, i) => {
          const n = i + 1;
          const inner = <>{numbers && <span className="no" aria-hidden>{n}</span>}{!numbers && "  "}{tokens(line, language, hues)}{"\n"}</>;
          const cls = `ln${active === n ? " on" : ""}`;
          return onLine && line.trim()
            ? <button key={n} type="button" className={cls} aria-pressed={active === n} aria-label={`Line ${n}: ${line.trim()}`} onClick={() => onLine(n)}>{inner}</button>
            : <span key={n} className={cls} data-line={n}>{inner}</span>;
        })}
      </code>
    </pre>
  );
}
