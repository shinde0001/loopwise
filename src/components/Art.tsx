const ink = { stroke: "#12343b", strokeWidth: 3, strokeLinejoin: "round", strokeLinecap: "round" } as const;

/** C: memory cells. C++: building blocks. Python: one smooth path through the points. */
export function LanguageArt({ id }: { id: "c" | "cpp" | "python" }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden>
      {id === "c" && <g {...ink} fill="#fff">{[0, 1, 2].flatMap((y) => [0, 1, 2].map((x) => <rect key={`${x}${y}`} x={11 + x * 26} y={11 + y * 26} width="26" height="26" fill={x === 1 && y === 1 ? "#f2a71b" : "#fff"} />))}<path d="M92 92 58 58m0 14V58h14" fill="none" /></g>}
      {id === "cpp" && <g {...ink}><rect x="8" y="58" width="40" height="32" fill="#fff" /><rect x="52" y="58" width="40" height="32" fill="#1f6f78" /><rect x="30" y="22" width="40" height="32" fill="#fff" /><path d="M16 58v-6h10v6M60 58v-6h10v6M38 22v-6h10v6" fill="#fff" /></g>}
      {id === "python" && <g {...ink}><path d="M12 80H62a15 15 0 0 0 0-30H38a15 15 0 0 1 0-30H88" fill="none" strokeWidth="9" stroke="#1f6f78" /><circle cx="12" cy="80" r="8" fill="#fff" /><circle cx="50" cy="50" r="8" fill="#fff" /><circle cx="88" cy="20" r="8" fill="#f2a71b" /></g>}
    </svg>
  );
}

/** A stairway with as many lit steps as the level is high. */
export function LevelArt({ height }: { height: 1 | 2 | 3 }) {
  return (
    <svg viewBox="0 0 100 80" aria-hidden>
      <g {...ink}>{[1, 2, 3].map((n) => <rect key={n} x={8 + (n - 1) * 28} y={74 - n * 21} width="28" height={n * 21} fill={n <= height ? "#f2a71b" : "#fff"} />)}</g>
    </svg>
  );
}

export function SignpostArt() {
  return <svg viewBox="0 0 100 100" aria-hidden><g {...ink}><path d="M50 12v78M36 90h28" fill="none" /><path d="M26 20h44l12 11-12 11H26z" fill="#f2a71b" /><path d="M74 48H34L22 59l12 11h40z" fill="#fff" /></g></svg>;
}
export function PlayArt() {
  return <svg viewBox="0 0 100 100" aria-hidden><g {...ink}><rect x="10" y="18" width="80" height="64" rx="7" fill="#fff" /><path d="M10 34h80" /><path d="M22 48l10 9-10 9M40 67h14" fill="none" /><path d="M64 46v22l17-11z" fill="#f2a71b" /></g></svg>;
}
