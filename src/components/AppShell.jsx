"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Ambient from "@/components/Ambient";
import Sidebar from "@/components/Sidebar";
import Tweaks from "@/components/Tweaks";
import { SCREEN_LABELS } from "@/data/nav";

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "hue": 70,
  "bg": "#0b0b0c",
  "ambient": true,
  "orbIntensity": 1,
  "grain": true,
  "serif": "\"Instrument Serif\", serif"
}/*EDITMODE-END*/;

export default function AppShell({ children }) {
  const pathname = usePathname();
  const [tweaks, setTweaks] = useState(TWEAK_DEFAULTS);

  // Apply tweaks as CSS variables
  useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty("--bg", tweaks.bg);
    r.style.setProperty("--accent", `oklch(0.78 0.13 ${tweaks.hue})`);
    r.style.setProperty("--accent-soft", `oklch(0.78 0.13 ${tweaks.hue} / 0.15)`);
    r.style.setProperty("--ff-serif", tweaks.serif);
  }, [tweaks]);

  // Scroll to top on route change (matches original behavior)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const screenLabel = SCREEN_LABELS[pathname] ?? "";

  return (
    <>
      <Ambient enabled={tweaks.ambient} hue={tweaks.hue} intensity={tweaks.orbIntensity ?? 1} />
      {!tweaks.grain && <style>{`.grain{display:none}`}</style>}
      <div className="app">
        <Sidebar />
        <main className="main" data-screen-label={screenLabel} key={pathname}>
          {children}
        </main>
      </div>
      <Tweaks state={tweaks} setState={setTweaks} />
    </>
  );
}
