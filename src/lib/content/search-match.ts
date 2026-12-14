export interface SearchItem { title: string; where: string; href: string; ready: boolean }

/** Every typed word must appear. Lessons that can be studied now come first. */
export function search(items: SearchItem[], text: string): SearchItem[] {
  const words = text.toLowerCase().split(/[^a-z0-9+&]+/).filter((w) => w && !STOP.has(w));
  if (!words.length) return [];
  // "c" must find the language C, not every title containing that letter.
  const has = (hay: string, w: string) => (w.length < 3 ? hay.split(/[^a-z0-9+&]+/).includes(w) : hay.includes(w) || (w.endsWith("s") && hay.includes(w.slice(0, -1))));
  const score = (i: SearchItem) => Number(i.ready) * 2 + Number(words.every((w) => has(i.title.toLowerCase(), w)));
  return items.filter((i) => words.every((w) => has(`${i.title} ${i.where}`.toLowerCase(), w))).sort((a, b) => score(b) - score(a)).slice(0, 7);
}
const STOP = new Set(["a", "an", "the", "i", "to", "in", "is", "what", "how", "do", "want", "learn", "about", "of", "are", "does", "work"]);
