"use client";
import { useState } from "react";
import type { Mistake } from "@/lib/content/demo";
import { CodeView } from "../CodeView";
import { Inline } from "../Inline";

export function Mistakes({ items }: { items: Mistake[] }) {
  const [n, setN] = useState(0);
  const m = items[n];
  return (
    <div className="mistakes">
      <div className="tabs" role="group" aria-label="Choose a mistake">{items.map((x, i) => <button key={x.title} type="button" aria-pressed={i === n} onClick={() => setN(i)}>{x.title}</button>)}</div>
      <div className="versus" aria-live="polite">
        <div className="theirs">
          <h3>The computer says</h3>
          <pre tabIndex={0} aria-label="Original message">{m.raw}</pre>
        </div>
        <div className="ours">
          <h3>Loopwise says</h3>
          <p className="what">Line {m.line}: {m.say}.</p>
          <p>{m.why}</p>
          <p><b>Try this:</b> <Inline>{m.fix}</Inline></p>
          <CodeView code={m.code} language={m.language ?? "c"} active={m.line} label="The program with the mistake" />
        </div>
      </div>
    </div>
  );
}
