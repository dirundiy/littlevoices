import Link from "next/link";
import { Hills, LogoFlower } from "./art/Decor";
import { MotionToggle } from "./motion/MotionProvider";

export function SiteFooter() {
  return (
    <footer className="no-print mt-24">
      <Hills fill="#B8D9AA" back="#D2E8C6" />
      <div className="bg-[#B8D9AA]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-10 pt-4 md:grid-cols-[1.3fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-2">
              <LogoFlower className="h-10 w-10" />
              <span className="font-serif text-3xl font-semibold text-forest">LittleVoices</span>
            </div>
            <p className="mt-2 font-serif text-xl italic text-forest">Small voices. Big feelings.</p>
            <p className="mt-3 max-w-sm text-sm text-bark">A student-built communication aid that helps children share how they feel during medical visits.</p>
            <MotionToggle className="mt-4" />
          </div>
          <nav aria-label="Footer">
            <h2 className="font-serif text-2xl font-semibold text-forest">Explore</h2>
            <ul className="mt-2 grid gap-1.5 text-[0.95rem] font-semibold text-bark">
              {[
                ["/journey", "My Journey"],
                ["/visit-prep", "Visit Prep"],
                ["/families", "For Families"],
                ["/clinicians", "For Clinicians"],
                ["/about", "About & how the AI works"],
                ["/privacy", "Privacy"],
                ["/accessibility", "Accessibility"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest">Please note</h2>
            <p className="mt-2 text-sm text-bark">
              LittleVoices is a communication aid. It does not diagnose, assess or treat anything, and its characters are friends — not doctors. If
              someone might be in danger, contact your local emergency number.
            </p>
          </div>
        </div>
        <p className="border-t border-forest/15 px-4 py-4 text-center text-xs text-bark">
          Prototype for the International AI Startup Challenge · Original illustrations · No accounts, tracking or stored health data
        </p>
      </div>
    </footer>
  );
}
