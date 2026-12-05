"use client";

import type { KeyboardEvent, ReactNode } from "react";
import { BODY_REGIONS, type BodyView } from "@/data/options";

const INK = "#92745B";

/** Shapes for each selectable region (viewBox 0 0 200 380). Mirrored pairs share one region. */
const SHAPES: Record<string, (view: BodyView) => ReactNode> = {
  ears: () => (
    <>
      <circle cx="63" cy="58" r="10" />
      <circle cx="137" cy="58" r="10" />
    </>
  ),
  head: () => <circle cx="100" cy="56" r="36" />,
  eyes: () => (
    <>
      <ellipse cx="86" cy="52" rx="8" ry="7" />
      <ellipse cx="114" cy="52" rx="8" ry="7" />
    </>
  ),
  mouth: () => <ellipse cx="100" cy="74" rx="12" ry="7" />,
  throat: () => <rect x="87" y="92" width="26" height="16" rx="6" />,
  neck: () => <rect x="87" y="92" width="26" height="16" rx="6" />,
  chest: () => <rect x="62" y="108" width="76" height="52" rx="18" />,
  "upper-back": () => <rect x="62" y="108" width="76" height="52" rx="18" />,
  tummy: () => <rect x="64" y="162" width="72" height="52" rx="18" />,
  "lower-back": () => <rect x="64" y="162" width="72" height="52" rx="18" />,
  arms: () => (
    <>
      <path d="M60 114 C 46 118, 40 132, 37 152 L 31 206 L 47 208 L 53 158 C 55 142, 58 134, 62 128 Z" />
      <path d="M140 114 C 154 118, 160 132, 163 152 L 169 206 L 153 208 L 147 158 C 145 142, 142 134, 138 128 Z" />
    </>
  ),
  hands: () => (
    <>
      <circle cx="38" cy="220" r="12" />
      <circle cx="162" cy="220" r="12" />
    </>
  ),
  legs: () => (
    <>
      <rect x="67" y="216" width="29" height="118" rx="13" />
      <rect x="104" y="216" width="29" height="118" rx="13" />
    </>
  ),
  feet: () => (
    <>
      <ellipse cx="80" cy="346" rx="19" ry="10" />
      <ellipse cx="120" cy="346" rx="19" ry="10" />
    </>
  ),
};

/** Draw order: big shapes first so small features (eyes, mouth) sit on top and stay clickable. */
const ORDER = ["ears", "head", "eyes", "mouth", "throat", "neck", "chest", "upper-back", "tummy", "lower-back", "arms", "hands", "legs", "feet"];

export function BodyMap({ view, selected, onToggle }: { view: BodyView; selected: string[]; onToggle: (id: string) => void }) {
  const regions = ORDER.map((id) => BODY_REGIONS.find((r) => r.id === id)!).filter((r) => r.views.includes(view));
  const onKey = (e: KeyboardEvent, id: string) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onToggle(id);
    }
  };
  return (
    <svg viewBox="0 0 200 380" className="h-auto w-full max-w-[300px]" role="group" aria-label={`Body picture, ${view} view. Choose the places that feel uncomfortable.`}>
      <ellipse cx="100" cy="364" rx="70" ry="8" fill="#92745B" opacity=".15" />
      {regions.map((r) => {
        const on = selected.includes(r.id);
        return (
          <g
            key={r.id}
            role="checkbox"
            aria-checked={on}
            aria-label={r.label}
            tabIndex={0}
            onClick={() => onToggle(r.id)}
            onKeyDown={(e) => onKey(e, r.id)}
            className="body-region cursor-pointer outline-none"
            fill={on ? "#F3B6C6" : "#FFF8EE"}
            stroke={on ? "#8E4A5C" : INK}
            strokeWidth={on ? 3 : 2}
          >
            <title>{r.label}</title>
            {SHAPES[r.id](view)}
          </g>
        );
      })}
      {/* decorative details that don't block clicks */}
      <g pointerEvents="none" aria-hidden="true">
        {view === "front" ? (
          <>
            <circle cx="86" cy="52" r="2.6" fill="#5E4A3A" />
            <circle cx="114" cy="52" r="2.6" fill="#5E4A3A" />
            <path d="M93 74 q 7 5 14 0" fill="none" stroke="#5E4A3A" strokeWidth="2" strokeLinecap="round" />
            <ellipse cx="74" cy="66" rx="5" ry="3" fill="#F3B6C6" opacity=".7" />
            <ellipse cx="126" cy="66" rx="5" ry="3" fill="#F3B6C6" opacity=".7" />
          </>
        ) : (
          <path d="M70 40 C 80 22, 120 22, 130 40" fill="none" stroke="#C9A27E" strokeWidth="5" strokeLinecap="round" />
        )}
      </g>
    </svg>
  );
}
