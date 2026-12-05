"use client";

import { useId, useRef, useState } from "react";
import { Character } from "@/components/characters/Characters";
import type { Visit } from "@/data/visits";

/** Expands to a step-by-step walkthrough with a clear Close action. */
export function VisitCard({ visit }: { visit: Visit }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const btn = useRef<HTMLButtonElement>(null);
  return (
    <article className={`lift rounded-[28px] border border-wood/25 bg-paper p-4 shadow-[var(--shadow-soft)] ${open ? "md:col-span-2" : ""}`}>
      <div className="flex items-center gap-4">
        <div className={`arch flex h-32 w-28 shrink-0 items-end justify-center overflow-hidden ${visit.tint}`}>
          <Character id={visit.character} pose={open ? "point" : "idle"} className="h-28 w-24" />
        </div>
        <div className="flex-1">
          <h2 className="font-serif text-3xl font-semibold text-forest">{visit.title}</h2>
          <p className="text-bark">{visit.tag}</p>
          <button
            ref={btn}
            type="button"
            aria-expanded={open}
            aria-controls={id}
            onClick={() => setOpen((v) => !v)}
            className="mt-3 min-h-11 rounded-full border-2 border-forest/50 px-5 font-bold text-forest hover:bg-leaf-soft"
          >
            {open ? "Close" : "What happens?"}
            <span className="sr-only"> — {visit.title}</span>
          </button>
        </div>
      </div>
      <div id={id} className="expand" data-open={open} inert={!open}>
        <div>
          <div className="grid gap-6 pt-5 md:grid-cols-[1.4fr_1fr]">
            <ol className="space-y-3">
              {visit.steps.map((s, i) => (
                <li key={i} className="flex gap-3">
                  <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-leaf-soft font-serif text-xl font-semibold text-forest">
                    {i + 1}
                  </span>
                  <span className="pt-1 text-lg text-bark">{s}</span>
                </li>
              ))}
            </ol>
            <div className="rounded-[22px] bg-cherry-soft p-4">
              <h3 className="font-serif text-2xl font-semibold text-forest">Helpful tips</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-bark">
                {visit.tips.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-bark">Every clinic is a little different — ask your care team what will happen.</p>
              <p className="mt-3 text-xs text-bark">
                Sources:{" "}
                {visit.sources.map((s, i) => (
                  <span key={s.url}>
                    {i > 0 && " · "}
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-bold text-forest underline">
                      {s.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </span>
                ))}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              btn.current?.focus();
            }}
            className="mt-4 min-h-11 font-bold text-forest underline"
          >
            Close walkthrough
          </button>
        </div>
      </div>
    </article>
  );
}
