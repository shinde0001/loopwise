"use client";
import { useEffect, useState } from "react";

export function SettingsForm() {
  const [theme, setTheme] = useState("");
  const [scale, setScale] = useState("1");
  useEffect(() => { setTheme(localStorage.getItem("theme") ?? ""); setScale(localStorage.getItem("text-scale") ?? "1"); }, []);
  const pickTheme = (t: string) => {
    setTheme(t);
    if (t) localStorage.setItem("theme", t); else localStorage.removeItem("theme");
    document.documentElement.dataset.theme = t || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  };
  const pickScale = (s: string) => { setScale(s); localStorage.setItem("text-scale", s); document.documentElement.style.setProperty("--text-scale", s); };
  return (
    <>
      <label className="setting"><span><b>Colours</b></span><select value={theme} onChange={(e) => pickTheme(e.target.value)}><option value="">Same as my device</option><option value="light">Light</option><option value="dark">Dark</option></select></label>
      <label className="setting"><span><b>Text size</b></span><select value={scale} onChange={(e) => pickScale(e.target.value)}><option value="0.9">Small</option><option value="1">Normal</option><option value="1.15">Large</option><option value="1.3">Very large</option></select></label>
      <p className="small muted">These choices are saved in this browser.</p>
    </>
  );
}
