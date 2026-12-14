"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { authClient } from "./auth-client";

export function NavLink({ href, children }: { href: string; children: ReactNode }) {
  const path = usePathname();
  const here = href === "/" ? path === "/" : path.startsWith(href);
  return <Link href={href} aria-current={here ? "page" : undefined}>{children}</Link>;
}
export function SignOut() {
  return <button type="button" onClick={async () => { await authClient.signOut(); location.assign("/"); }}>Sign out</button>;
}
