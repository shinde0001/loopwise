import Link from "next/link";
import { accountsOn, currentUser } from "@/lib/auth";
import { dueCount } from "@/lib/mastery/review";
import { site } from "@/lib/site";
import { Logo } from "./Logo";
import { NavLink, SignOut } from "./NavLink";

export async function Header() {
  const user = await currentUser();
  const due = user ? dueCount(user.id) : 0;
  return (
    <header className="top">
      <div className="wrap">
        <Link href="/" className="brand" aria-label={`${site.name} home`}><Logo />{site.name}</Link>
        <nav aria-label="Main">
          <NavLink href="/">Home</NavLink>
          {user && <NavLink href="/playground">Playground</NavLink>}
          {user && <NavLink href="/review">{due ? `Review (${due})` : "Review"}</NavLink>}
          {user && <NavLink href="/progress">Progress</NavLink>}
          <NavLink href="/settings">Settings</NavLink>
          {accountsOn() && (user ? <SignOut /> : <NavLink href="/login">Sign in</NavLink>)}
        </nav>
      </div>
    </header>
  );
}
