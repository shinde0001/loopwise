"use client";
import { useState } from "react";
import type { Demo } from "@/lib/content/demo";
import { CodeView } from "../CodeView";
import { Machine } from "../Machine";

export function Show({ demos }: { demos: Demo[] }) {
  const [n, setN] = useState(0);
  const d = demos[n];
  if (!d) return null;
  return (
    <div className="show">
      {demos.length > 1 && <div className="tabs" role="group" aria-label="Show the program in">{demos.map((x, i) => <button key={x.language} type="button" aria-pressed={i === n} onClick={() => setN(i)}>{x.name}</button>)}</div>}
      {d.trace ? <Machine key={d.language} trace={d.trace} code={d.code} language={d.language} say={d.say} auto /> : (
        <div className="machine" key={d.language}>
          <p className="words">Step through is not available for {d.name}. Here is the program, and what it printed when it really ran.</p>
          <div className="inner">
            <CodeView code={d.code} language={d.language} label="Program" />
            <div className="memory" role="group" aria-label="Result"><div className="screen"><span>Screen</span><pre>{d.output}</pre></div></div>
          </div>
        </div>
      )}
    </div>
  );
}
