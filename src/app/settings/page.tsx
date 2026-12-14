import type { Metadata } from "next";
import { SettingsForm } from "@/components/SettingsForm";

export const metadata: Metadata = { title: "Settings" };
export default function Settings() {
  return <main id="main" className="wrap section" style={{ maxWidth: "44rem" }}><h1>Settings</h1><div style={{ marginTop: "1.5rem" }}><SettingsForm /></div></main>;
}
