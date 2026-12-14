import type { Metadata } from "next";
import { Playground } from "@/components/Playground";
import { Sign } from "@/components/Tiles";
import { requireUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Playground" };
export default async function Page() {
  await requireUser();
  return (
    <main id="main">
      <section className="cover"><Sign title="Playground" lines={["Playground"]} /><div className="wrap"><p>Try any idea here. Nothing is graded, and you cannot break anything.</p></div></section>
      <div className="wrap section"><Playground /></div>
    </main>
  );
}
