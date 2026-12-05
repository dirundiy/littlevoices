"use client";

import Link from "next/link";
import { useId, useRef, useState, type ReactNode } from "react";

/**
 * Arched pathway card. A real button expands it to show more and an activity link;
 * a clear "Close" button collapses it again. Works with keyboard and touch.
 */
export function PathCard({
  title,
  tag,
  scene,
  bg,
  children,
  href,
  cta,
}: {
  title: string;
  tag: string;
  scene: ReactNode;
  bg: string;
  children: ReactNode;
  href: string;
  cta: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  return (
    <article className="lift flex h-full flex-col rounded-[28px] border border-wood/30 bg-paper p-3 shadow-[var(--shadow-soft)]">
      <div className={`arch zoom-inner relative flex h-52 items-end justify-center overflow-hidden ${bg}`}>{scene}</div>
      <div className="flex flex-1 flex-col items-center px-3 pb-3 pt-4 text-center">
        <h3 className="font-serif text-3xl font-semibold text-forest">{title}</h3>
        <p className="mt-1 rounded-full bg-leaf-soft px-3 py-0.5 text-sm font-bold text-forest">{tag}</p>
        <div id={id} className="expand w-full" data-open={open} inert={!open}>
          <div>
            <div className="pt-4 text-left text-bark">
              {children}
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Link ref={ctaRef} href={href} className="btn btn-primary !min-h-11 !px-5 text-sm">
                  {cta} <span aria-hidden="true">→</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    setTimeout(() => toggleRef.current?.focus(), 0);
                  }}
                  className="min-h-11 rounded-full px-4 text-sm font-bold text-forest underline"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
        {!open && (
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls={id}
            onClick={() => {
              setOpen(true);
              setTimeout(() => ctaRef.current?.focus({ preventScroll: true }), 50);
            }}
            className="mt-4 min-h-11 rounded-full border-2 border-forest/50 px-5 text-sm font-bold text-forest hover:bg-leaf-soft"
          >
            Learn more<span className="sr-only"> about {title}</span>
          </button>
        )}
      </div>
    </article>
  );
}
