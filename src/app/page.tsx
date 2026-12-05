import Link from "next/link";
import { Bird, Cloud, FlowerSprig, Hills, Hydrangea, ToolIcon } from "@/components/art/Decor";
import { CHARACTERS, Character } from "@/components/characters/Characters";
import { Hero } from "@/components/home/Hero";
import { PathCard } from "@/components/home/PathCard";
import { Reveal } from "@/components/motion/Reveal";

const TOOLS = [
  { kind: "prep" as const, title: "Visit Prep", tag: "Know what to expect", href: "/visit-prep" },
  { kind: "message" as const, title: "My Message", tag: "A note for my care team", href: "/journey" },
  { kind: "families" as const, title: "For Families", tag: "Guidance & support", href: "/families" },
  { kind: "clinicians" as const, title: "For Clinicians", tag: "Reviewing a message", href: "/clinicians" },
];

function Stars() {
  return (
    <svg viewBox="0 0 200 120" className="absolute inset-0 h-full w-full" aria-hidden="true">
      {[
        [30, 30], [70, 18], [150, 26], [178, 52], [110, 40], [20, 70],
      ].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y - 4} l 1.2 3 3 1 -3 1 -1.2 3 -1.2 -3 -3 -1 3 -1 z`} fill="#F6D88E" className="lv-blink" style={{ animationDelay: `${i * 0.6}s` }} />
      ))}
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Purpose */}
      <section aria-labelledby="purpose-title" className="mx-auto max-w-5xl px-4">
        <Reveal className="grid items-center gap-4 border-y border-wood/25 py-5 sm:grid-cols-[auto_auto_1fr] sm:gap-8">
          <FlowerSprig className="hidden w-24 sm:block" />
          <h2 id="purpose-title" className="font-serif text-3xl font-semibold italic text-forest sm:border-r sm:border-wood/30 sm:pr-8">
            Our Purpose
          </h2>
          <p className="text-bark">
            To help children share how they feel with their care team — using pictures, simple words and a gentle AI helper that never adds
            anything they didn&apos;t choose.
          </p>
        </Reveal>
      </section>

      {/* How I Can Share */}
      <section aria-labelledby="share-title" className="mx-auto max-w-6xl px-4 pt-16">
        <Reveal>
          <h2 id="share-title" className="ornament font-serif text-4xl font-semibold italic text-forest sm:text-5xl">
            <span>How I Can Share</span>
          </h2>
        </Reveal>
        <div className="mt-10 grid items-start gap-6 md:grid-cols-3">
          <Reveal delay={0}>
            <PathCard
              title="My Feelings"
              tag="Emotions & mood"
              bg="bg-[#CFC3EA]"
              href="/journey"
              cta="Share my feelings"
              scene={
                <>
                  <Stars />
                  <Character id="owl" pose="wave" className="relative h-44 w-36" />
                </>
              }
            >
              <p>Tap the faces that match how you feel — as many as you like. You can also choose &ldquo;not sure&rdquo; or skip.</p>
            </PathCard>
          </Reveal>
          <Reveal delay={120}>
            <PathCard
              title="My Body"
              tag="Where it feels uncomfortable"
              bg="bg-cherry-soft"
              href="/journey"
              cta="Show where"
              scene={
                <>
                  <Hydrangea color="lilac" className="absolute -left-2 bottom-0 w-20" />
                  <Character id="cat" pose="point" className="relative h-44 w-36" />
                </>
              }
            >
              <p>Point to places on a friendly body picture, or choose from a list. It&apos;s okay to say nothing feels uncomfortable, or that you&apos;re not sure.</p>
            </PathCard>
          </Reveal>
          <Reveal delay={240}>
            <PathCard
              title="My Comforts"
              tag="What helps me feel safe"
              bg="bg-leaf-soft"
              href="/journey"
              cta="Choose what helps"
              scene={
                <>
                  <Cloud className="absolute left-4 top-6 w-24 opacity-80" />
                  <Hydrangea color="cherry" className="absolute -right-2 bottom-0 w-20" />
                  <Character id="frog" pose="idle" className="relative h-44 w-36" />
                </>
              }
            >
              <p>Pick what helps — like a grown-up nearby, a quiet room or a break — and anything that bothers you, like loud noises.</p>
            </PathCard>
          </Reveal>
        </div>
      </section>

      {/* Helpful tools — wavy green section */}
      <section aria-labelledby="tools-title" className="mt-20">
        <Hills fill="#DDEBD3" back="#E8F0DC" />
        <div className="bg-[#DDEBD3]">
          <div className="mx-auto max-w-6xl px-4 pb-14 pt-4">
            <Reveal>
              <h2 id="tools-title" className="ornament font-serif text-4xl font-semibold italic text-forest sm:text-5xl">
                <span>Helpful Tools for My Journey</span>
              </h2>
            </Reveal>
            <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {TOOLS.map((t, i) => (
                <Reveal as="li" key={t.title} delay={i * 100}>
                  <Link href={t.href} className="lift flex h-full flex-col items-center rounded-[24px] border border-wood/25 bg-paper p-5 text-center">
                    <ToolIcon kind={t.kind} className="h-24 w-28" />
                    <span className="mt-2 font-serif text-2xl font-semibold text-forest">{t.title}</span>
                    <span className="mt-1 rounded-full bg-leaf-soft px-3 py-0.5 text-sm font-bold text-forest">{t.tag}</span>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
        <Hills fill="#DDEBD3" flip />
      </section>

      {/* Companions */}
      <section aria-labelledby="friends-title" className="mx-auto max-w-6xl px-4 pt-12">
        <Reveal>
          <h2 id="friends-title" className="ornament font-serif text-4xl font-semibold italic text-forest sm:text-5xl">
            <span>Meet the Companions</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-bark">Choose a friend to walk with you — or go on your own. Companions cheer you on; they are not doctors.</p>
        </Reveal>
        <ul className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
          {CHARACTERS.map((c, i) => (
            <Reveal as="li" key={c.id} delay={i * 100} className="text-center">
              <div className="mx-auto flex h-48 w-40 items-end justify-center rounded-full" style={{ background: c.tint }}>
                <Character id={c.id} pose={i % 2 ? "idle" : "wave"} className="h-44 w-36 lv-bob" />
              </div>
              <p className="mt-3 font-serif text-2xl font-semibold text-forest">{c.name}</p>
              <p className="text-sm font-semibold text-bark">{c.title}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Closing call to action */}
      <section aria-labelledby="cta-title" className="relative mx-auto mt-20 max-w-4xl px-4">
        <Reveal className="relative overflow-hidden rounded-[36px] border border-wood/25 bg-paper px-6 pb-10 pt-12 text-center shadow-[var(--shadow-soft)]">
          <Hydrangea color="lilac" className="absolute -bottom-4 -left-4 w-28 sm:w-36" />
          <Hydrangea color="cherry" className="absolute -bottom-4 -right-4 w-28 sm:w-36" />
          <Bird className="absolute right-10 top-6 hidden w-14 sm:block" />
          <h2 id="cta-title" className="font-serif text-4xl font-semibold italic text-forest sm:text-5xl">
            Ready when you are
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-bark">It takes about five minutes. You can skip anything, go back anytime, and nothing is saved after you leave.</p>
          <div className="relative mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/journey" className="btn btn-primary">
              Begin My Journey
            </Link>
            <Link href="/visit-prep" className="btn btn-outline">
              What happens at a visit?
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
