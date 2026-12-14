import Link from "next/link";
import { accountsOn, currentUser } from "@/lib/auth";
import { site } from "@/lib/site";
import { Logo } from "./Logo";
import { NavLink, SignOut } from "./NavLink";

export async function Header() {
  const user = await currentUser();
  return (
    <header className="top">
      <div className="wrap">
        <Link href="/" className="brand" aria-label={`${site.name} home`}><Logo />{site.name}</Link>
        <nav aria-label="Main">
          <NavLink href="/">Home</NavLink>
          {user && <NavLink href="/playground">Playground</NavLink>}
          <NavLink href="/settings">Settings</NavLink>
          {accountsOn() && (user ? <SignOut /> : <NavLink href="/login">Sign in</NavLink>)}
        </nav>
      </div>
    </header>
  );
}
