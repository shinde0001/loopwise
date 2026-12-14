import Link from "next/link";
import { accountsOn, currentUser } from "@/lib/auth";
import { site } from "@/lib/site";
import { NavLink, SignOut } from "./NavLink";

export async function Header() {
  const user = await currentUser();
  return (
    <header className="top">
      <div className="wrap">
        <Link href="/" className="brand" aria-label={`${site.name} home`}>
          <svg viewBox="0 0 32 32" aria-hidden><path d="M16 4a12 12 0 1 0 12 12" fill="none" stroke="var(--sea)" strokeWidth="3.5" strokeLinecap="round" /><path d="M16 16 29 5v11z" fill="var(--accent)" /><circle cx="16" cy="16" r="3.6" fill="var(--ink)" /></svg>
          {site.name}
        </Link>
        <nav aria-label="Main">
          <NavLink href="/">Home</NavLink>
          <NavLink href="/learn/c/beginner">Course</NavLink>
          {user && <NavLink href="/playground">Playground</NavLink>}
          <NavLink href="/settings">Settings</NavLink>
          {accountsOn() && (user ? <SignOut /> : <NavLink href="/login">Sign in</NavLink>)}
        </nav>
      </div>
    </header>
  );
}
