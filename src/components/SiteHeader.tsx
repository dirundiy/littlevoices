"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogoFlower } from "./art/Decor";

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/journey", label: "My Journey" },
  { href: "/visit-prep", label: "Visit Prep" },
  { href: "/families", label: "For Families" },
  { href: "/clinicians", label: "For Clinicians" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="no-print relative z-30 border-b border-wood/20 bg-sand/85 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 rounded-xl pr-2" aria-label="LittleVoices home">
          <LogoFlower className="h-10 w-10" />
          <span className="font-serif text-3xl font-semibold tracking-tight text-forest">LittleVoices</span>
        </Link>
        <span aria-hidden="true" className="hidden h-8 w-px bg-wood/40 lg:block" />
        <nav aria-label="Main" className="hidden flex-1 lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={active(n.href) ? "page" : undefined}
                  className={`inline-flex min-h-11 items-center rounded-full px-3.5 text-[0.95rem] font-semibold ${active(n.href) ? "bg-leaf-soft text-forest ring-1 ring-forest/25" : "text-bark hover:bg-paper"}`}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <Link href="/journey" className="btn btn-primary hidden !min-h-11 !px-5 sm:inline-flex">
            Get Started
          </Link>
          <button
            type="button"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-forest/40 px-4 font-bold text-forest lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden="true">{open ? "×" : "☰"}</span> Menu
          </button>
        </div>
      </div>
      <nav id="mobile-nav" aria-label="Main" hidden={!open} className="lg:hidden">
        <ul className="mx-4 mb-4 grid gap-1 rounded-3xl border border-wood/30 bg-paper p-2 shadow-[var(--shadow-soft)]">
          {[...NAV, { href: "/about", label: "About" }].map((n) => (
            <li key={n.href}>
              <Link href={n.href} aria-current={active(n.href) ? "page" : undefined} className={`flex min-h-12 items-center rounded-2xl px-4 font-bold ${active(n.href) ? "bg-leaf-soft text-forest" : "text-bark"}`}>
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
