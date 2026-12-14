/** Plain text in which `backticks` mark code and **two stars** mark strong words. */
export function Inline({ children }: { children: string }) {
  return <>{children.split("`").map((part, i) => (i % 2
    ? <code key={i}>{part}</code>
    : part.split("**").map((t, k) => (k % 2 ? <strong key={`${i}-${k}`}>{t}</strong> : t))))}</>;
}
