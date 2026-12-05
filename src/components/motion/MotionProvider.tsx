"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

/**
 * Motion is optional. It starts OFF when the device asks for reduced motion, has
 * Data Saver on, or looks low-powered (touch device with few CPU cores).
 * The visitor can switch it either way; the choice is kept in memory only.
 */
const MotionContext = createContext<{ motion: boolean; toggle: () => void }>({ motion: true, toggle: () => {} });

function defaultMotion(): boolean {
  if (typeof window === "undefined") return true;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; hardwareConcurrency?: number };
  if (nav.connection?.saveData) return false;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  if (coarse && (nav.hardwareConcurrency ?? 8) <= 4) return false;
  return true;
}

export function MotionProvider({ children }: { children: ReactNode }) {
  // null until the device defaults are known, so we never briefly switch motion on
  // for someone whose device asked for reduced motion.
  const [motion, setMotion] = useState<boolean | null>(null);
  useEffect(() => setMotion(defaultMotion()), []);
  useEffect(() => {
    if (motion !== null) document.documentElement.dataset.motion = motion ? "on" : "off";
  }, [motion]);
  const toggle = useCallback(() => setMotion((m) => !(m ?? true)), []);
  return <MotionContext.Provider value={{ motion: motion === true, toggle }}>{children}</MotionContext.Provider>;
}

export function useMotionPref() {
  return useContext(MotionContext);
}

export function MotionToggle({ className = "" }: { className?: string }) {
  const { motion, toggle } = useMotionPref();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={!motion}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-wood/40 bg-paper px-4 text-sm font-bold text-bark hover:bg-sand-soft ${className}`}
    >
      <span aria-hidden="true">{motion ? "✿" : "❀"}</span>
      Calm mode
      <span aria-hidden="true" className={`rounded-full px-2 text-xs ${motion ? "bg-sand text-bark" : "bg-forest text-paper"}`}>
        {motion ? "off" : "on"}
      </span>
      <span className="sr-only"> — stops animations</span>
    </button>
  );
}
