import type { Metadata } from "next";
import { TutorKey } from "@/components/TutorKey";
import { SettingsForm } from "@/components/SettingsForm";
import { Sign } from "@/components/Tiles";

export const metadata: Metadata = { title: "Settings" };
export default function Settings() {
  return (
    <main id="main">
      <section className="cover"><Sign title="Settings" lines={["Settings"]} /></section>
      <div className="wrap section"><div className="measure"><SettingsForm /><TutorKey /></div></div>
    </main>
  );
}
