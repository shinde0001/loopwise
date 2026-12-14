import type { CSSProperties } from "react";
import { Flap } from "./Flap";

interface Props {
  text: string;
  /** Number of tiles in the row, and the tile of the first letter. */
  cols: number; from: number;
  row?: number; tone?: string; cursor?: boolean;
  /** Later changes run along the row as a wave. */
  wave?: boolean;
}

/** One row of the wall. It is wider than the screen, so it runs off both edges. */
export function TileRow({ text, cols, from, row = 0, tone = "", cursor = false, wave = false }: Props) {
  return (
    <div className="tile-row">
      {Array.from({ length: cols }, (_, c) => {
        const ch = text[c - from] ?? " ";
        const blank = ch === " ";
        const isCursor = cursor && c === from + text.length;
        const shade = { "--v": (c * 37 + row * 61 + c * row * 13) % 9 } as CSSProperties;
        return blank && !isCursor && !tone
          ? <span key={c} className="flap blank" style={shade} />
          : <Flap key={c} text={ch} style={shade} className={isCursor ? "cursor" : blank ? "" : tone} delay={Math.max(0, 180 + (c - from) * 42 + row * 130)} lag={wave ? Math.max(0, c - from) * 32 : 0} code={blank ? undefined : String(ch.charCodeAt(0))} />;
      })}
    </div>
  );
}

/** The title of a page, written on the wall. Screen readers get the plain text. */
export function Sign({ title, lines, big = false }: { title: string; lines: string[]; big?: boolean }) {
  const longest = Math.max(...lines.map((l) => l.length));
  return (
    <>
      <h1 className="sr">{title}</h1>
      <div className={`tiles sign${big ? " big" : ""}`} style={{ "--n": longest } as CSSProperties} aria-hidden>
        {lines.map((l, i) => <TileRow key={l} text={l.toUpperCase()} row={i} cols={big ? 25 : 30} from={big ? 8 : 6} />)}
      </div>
    </>
  );
}
