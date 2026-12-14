"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { search, type SearchItem } from "@/lib/content/search-match";

export function LearnSearch({ items }: { items: SearchItem[] }) {
  const [text, setText] = useState("");
  const router = useRouter();
  const found = useMemo(() => search(items, text), [items, text]);
  return (
    <div className="finder">
      <form role="search" onSubmit={(e) => { e.preventDefault(); if (found[0]) router.push(found[0].href); }}>
        <input type="text" aria-label="What do you want to learn?" placeholder="Try: loops, pointers or Python" autoComplete="off" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn main" disabled={!found.length}>Find</button>
      </form>
      <p className="sr" role="status">{text.trim() ? `${found.length} results` : ""}</p>
      {text.trim() && (
        <ul className="found">
          {found.map((f) => <li key={f.href + f.title}><Link href={f.href}><b>{f.title}</b><span className="small muted">{f.where}{f.ready ? "" : " · Not written yet"}</span></Link></li>)}
          {!found.length && <li className="pad muted">Nothing found. Try one word, such as "arrays".</li>}
        </ul>
      )}
    </div>
  );
}
