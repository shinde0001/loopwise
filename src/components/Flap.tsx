"use client";
import { useState, type CSSProperties } from "react";

interface Props {
  text: string;
  /** Milliseconds before the first flip, used to let the wall turn in a wave. */
  delay?: number;
  /** The same for later flips. While typing it must stay 0. */
  lag?: number;
  className?: string;
  style?: CSSProperties;
  /** Small number in the corner, such as the code of a letter. */
  code?: string;
}

/**
 * A place in memory, drawn as a split-flap tile. It holds one value, and a new
 * value visibly replaces the old one. That is also how memory really behaves.
 */
export function Flap({ text, delay = 0, lag = 0, className = "", style, code }: Props) {
  const [s, set] = useState({ now: text, was: "", n: 0 });
  if (s.now !== text) set({ now: text, was: s.now, n: s.n + 1 });
  return (
    <span className={`flap ${className}`} style={{ ...style, "--d": `${s.n ? lag : delay}ms` } as CSSProperties} data-code={code}>
      <span className="size">{s.now || " "}</span>
      <span className="up" aria-hidden>{s.now}</span>
      <span className="down" aria-hidden>{s.was}</span>
      <span className="a" aria-hidden key={`a${s.n}`}>{s.was}</span>
      <span className="b" aria-hidden key={`b${s.n}`}>{s.now}</span>
    </span>
  );
}
