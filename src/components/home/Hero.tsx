"use client";

import Link from "next/link";
import { FlowerSprig, Hydrangea, Wisteria } from "../art/Decor";
import { GardenScene } from "../art/GardenScene";
import { useLayeredParallax } from "../motion/useMotion";

/** Split hero: readable copy + primary action on the left, layered arched garden on the right. */
export function Hero() {
  const ref = useLayeredParallax<HTMLElement>();
  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div data-parallax="0.3" className="absolute -left-20 top-0 h-80 w-80 rounded-full bg-lilac/50 blur-3xl" />
        <div data-parallax="0.5" className="absolute right-0 top-40 h-80 w-96 rounded-full bg-leaf/35 blur-3xl" />
        <Wisteria className="absolute -left-4 -top-2 w-40 sm:w-56" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-14 pt-12 md:grid-cols-[1fr_1.05fr] md:pt-16">
        <div className="relative z-10 md:pl-4">
          <h1 id="hero-title" className="font-serif text-5xl font-semibold italic leading-[1.02] text-forest sm:text-6xl lg:text-7xl animate-fade-up">
            Every Little Voice Deserves to Be Heard.
          </h1>
          <FlowerSprig className="mt-3 w-28 animate-fade-up" style={{ animationDelay: "120ms" }} />
          <p className="mt-4 max-w-md text-lg text-bark animate-fade-up" style={{ animationDelay: "200ms" }}>
            A gentle, picture-based space that helps children share how they feel with their care team — especially when words are hard to
            find.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3 animate-fade-up" style={{ animationDelay: "320ms" }}>
            <Link href="/journey" className="btn btn-outline !min-h-14 !px-7 text-lg">
              Begin My Journey <span aria-hidden="true">→</span>
            </Link>
            <Link href="/families" className="font-bold text-forest underline decoration-cherry decoration-2 underline-offset-4 hover:decoration-forest">
              I&apos;m a grown-up
            </Link>
          </div>
          <p className="mt-5 text-sm text-bark/90 animate-fade-up" style={{ animationDelay: "420ms" }}>
            No sign-up, no names. A communication aid — not a medical test.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-md md:max-w-none">
          <div data-parallax="0.12" className="relative">
            <div className="arch aspect-[5/5.6] overflow-hidden border-[10px] border-paper shadow-[var(--shadow-lift)] ring-1 ring-wood/30">
              <GardenScene className="h-full w-full animate-slow-zoom" />
            </div>
          </div>
          <div aria-hidden="true" className="pointer-events-none">
            <div data-parallax="0.5" className="absolute -right-3 -top-6 w-28 sm:w-36">
              <Wisteria className="w-full" />
            </div>
            <div data-parallax="0.9" className="absolute -bottom-6 -left-6 w-24 sm:w-32">
              <Hydrangea color="cherry" className="w-full" />
            </div>
            <div data-parallax="1.1" className="absolute -bottom-8 -right-4 w-24 sm:w-32">
              <Hydrangea color="lilac" className="w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
