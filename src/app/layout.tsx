import "@fontsource-variable/bricolage-grotesque";
import "@fontsource/atkinson-hyperlegible/400.css";
import "@fontsource/atkinson-hyperlegible/400-italic.css";
import "@fontsource/atkinson-hyperlegible/700.css";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: { default: `${site.name}: ${site.tagline}`, template: `%s | ${site.name}` }, description: site.tagline };

// Runs before the first paint, so the page never flashes in the wrong theme.
const prepare = `(()=>{const d=document.documentElement,t=localStorage.getItem("theme");d.dataset.theme=t||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");const s=localStorage.getItem("text-scale");if(s)d.style.setProperty("--text-scale",s)})()`;

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: prepare }} /></head>
      <body><a className="skip" href="#main">Skip to content</a><Header />{children}</body>
    </html>
  );
}
