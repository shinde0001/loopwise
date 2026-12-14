import type { Metadata } from "next";
import { Playground } from "@/components/Playground";
import { requireUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Playground" };
export default async function Page() {
  await requireUser();
  return <main id="main" className="wrap section"><h1>Playground</h1><p className="muted">Try any idea here. Nothing is graded, and you cannot break anything.</p><Playground /></main>;
}
