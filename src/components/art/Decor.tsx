/** Original decorative SVGs for LittleVoices. Decorative by default (aria-hidden). */
import type { CSSProperties } from "react";
import type { FaceKind } from "@/data/options";

const INK = "#5E4A3A";

interface ArtProps {
  className?: string;
  style?: CSSProperties;
}

export function LogoFlower({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <path d="M24 44 C 24 36, 22 30, 24 24" stroke="#6E9B5F" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M24 36 c -8 -1 -11 -6 -11 -9 c 6 0 10 4 11 9 z" fill="#9CCB8E" stroke={INK} strokeWidth="1.2" />
      <g transform="translate(24 17)">
        {[0, 72, 144, 216, 288].map((d, i) => (
          <ellipse key={d} cx="0" cy="-7" rx="5" ry="7.5" transform={`rotate(${d})`} fill={i % 2 ? "#DCC9F0" : "#F3B6C6"} stroke={INK} strokeWidth="1.2" />
        ))}
        <circle r="3.6" fill="#F6D88E" stroke={INK} strokeWidth="1.2" />
      </g>
    </svg>
  );
}

/** Hanging wisteria clusters. */
export function Wisteria({ className, style }: ArtProps) {
  const drops = [
    [20, 0, 70],
    [52, 6, 96],
    [86, 0, 60],
    [118, 8, 84],
  ];
  return (
    <svg viewBox="0 0 140 120" className={className} style={style} aria-hidden="true" focusable="false">
      <path d="M0 6 C 40 18, 100 -2, 140 10" stroke="#7D6650" strokeWidth="3" fill="none" />
      {drops.map(([x, y, len], i) => (
        <g key={i} className="lv-sway" style={{ transformOrigin: `${x}px ${y + 6}px`, animationDelay: `${i * 0.7}s` } as CSSProperties}>
          <path d={`M${x} ${y + 4} c -8 2 -12 8 -10 12 c 6 -2 10 -6 10 -12 z`} fill="#9CCB8E" stroke={INK} strokeWidth="1" />
          {Array.from({ length: Math.floor(len / 9) }, (_, j) => {
            const r = Math.max(2.6, 6 - j * 0.45);
            return <circle key={j} cx={x + (j % 2 ? 3 : -3)} cy={y + 12 + j * 8} r={r} fill={j % 3 === 0 ? "#C7B0E6" : "#DCC9F0"} stroke="#8D78B5" strokeWidth=".8" />;
          })}
        </g>
      ))}
    </svg>
  );
}

export function Hydrangea({ className, style, color = "cherry" }: ArtProps & { color?: "cherry" | "lilac" }) {
  const fill = color === "cherry" ? ["#F3B6C6", "#F7CAD6", "#EEA3B7"] : ["#DCC9F0", "#C9B4E8", "#E8DCF6"];
  const florets = [
    [30, 28], [42, 22], [54, 28], [24, 40], [36, 38], [48, 36], [60, 40], [30, 50], [44, 48], [56, 52], [40, 60],
  ];
  return (
    <svg viewBox="0 0 84 90" className={className} style={style} aria-hidden="true" focusable="false">
      <path d="M10 84 c 6 -20 18 -26 30 -28 c -6 12 -18 22 -30 28 z" fill="#9CCB8E" stroke={INK} strokeWidth="1.2" />
      <path d="M74 84 c -6 -20 -18 -26 -30 -28 c 6 12 18 22 30 28 z" fill="#86B978" stroke={INK} strokeWidth="1.2" />
      {florets.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          {[0, 90, 180, 270].map((d) => (
            <ellipse key={d} cx="0" cy="-3.6" rx="3.4" ry="4.2" transform={`rotate(${d + i * 12})`} fill={fill[i % 3]} stroke={INK} strokeWidth=".6" />
          ))}
          <circle r="1.2" fill="#fff" />
        </g>
      ))}
    </svg>
  );
}

export function FlowerSprig({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 80 60" className={className} style={style} aria-hidden="true" focusable="false">
      <path d="M4 52 C 24 44, 44 30, 76 26" stroke="#6E9B5F" strokeWidth="1.8" fill="none" />
      {[
        [22, 44],
        [40, 36],
        [58, 30],
      ].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y} c 2 -10 10 -14 16 -14 c -2 8 -8 14 -16 14 z`} fill="#9CCB8E" stroke={INK} strokeWidth="1" />
      ))}
      {[
        [74, 24, "#F3B6C6"],
        [50, 22, "#DCC9F0"],
      ].map(([x, y, c]) => (
        <g key={String(x)} transform={`translate(${x} ${y})`}>
          {[0, 72, 144, 216, 288].map((d) => (
            <ellipse key={d} cx="0" cy="-4" rx="2.6" ry="4" transform={`rotate(${d})`} fill={c as string} stroke={INK} strokeWidth=".7" />
          ))}
          <circle r="1.6" fill="#F6D88E" />
        </g>
      ))}
    </svg>
  );
}

/** Soft rolling-hills divider between sections. `top` is the colour above, `fill` the colour below. */
export function Hills({ fill, back, className, flip = false }: { fill: string; back?: string; className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className={`block h-16 w-full sm:h-24 ${className ?? ""}`} style={{ transform: flip ? "scaleY(-1)" : undefined }} aria-hidden="true" focusable="false">
      {back && <path d="M0 70 C 200 20, 420 30, 640 60 S 1100 110, 1440 40 V120 H0 Z" fill={back} />}
      <path d="M0 90 C 240 40, 480 60, 720 80 S 1200 110, 1440 70 V120 H0 Z" fill={fill} />
    </svg>
  );
}

export function Cloud({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 120 50" className={className} style={style} aria-hidden="true" focusable="false">
      <path d="M14 42 C 2 42, 2 26, 16 26 C 16 12, 38 8, 46 20 C 52 6, 78 6, 82 22 C 96 16, 112 26, 106 42 Z" fill="#FFFBF4" stroke="#E8D9C4" strokeWidth="1.6" />
    </svg>
  );
}

export function Bird({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 60 50" className={className} aria-hidden="true" focusable="false">
      <ellipse cx="30" cy="30" rx="18" ry="14" fill="#C9A27E" stroke={INK} strokeWidth="1.6" />
      <ellipse cx="32" cy="34" rx="10" ry="8" fill="#FBF1E4" />
      <path d="M14 28 C 6 24, 4 18, 10 18 C 14 18, 16 24, 18 26 Z" fill="#A9825F" stroke={INK} strokeWidth="1.4" />
      <path d="M46 24 l 8 2 -8 3 z" fill="#E9C46A" stroke={INK} strokeWidth="1" />
      <g className="lv-blink" style={{ transformOrigin: "40px 24px", transformBox: "view-box" } as CSSProperties}>
        <circle cx="40" cy="24" r="2" fill={INK} />
      </g>
      <path d="M26 44 v 4 M34 44 v 4" stroke={INK} strokeWidth="1.4" />
    </svg>
  );
}

/** Icons for the four resource tiles. */
export function ToolIcon({ kind, className }: { kind: "prep" | "message" | "families" | "clinicians"; className?: string }) {
  return (
    <svg viewBox="0 0 100 84" className={className} aria-hidden="true" focusable="false">
      <ellipse cx="50" cy="78" rx="34" ry="4" fill="#92745B" opacity=".18" />
      {kind === "prep" && (
        <g>
          <rect x="26" y="10" width="46" height="62" rx="5" fill="#FFFBF4" stroke={INK} strokeWidth="2" />
          <rect x="38" y="5" width="22" height="10" rx="3" fill="#B48A66" stroke={INK} strokeWidth="1.6" />
          {[26, 40, 54].map((y, i) => (
            <g key={y}>
              <path d={`M34 ${y} c 0 -3 4 -5 5 -1 c 1 -4 5 -2 5 1 c 0 3 -5 6 -5 6 c 0 0 -5 -3 -5 -6 z`} fill="#F3B6C6" stroke={INK} strokeWidth="1" />
              <path d={`M50 ${y + 1} h ${i === 1 ? 12 : 16}`} stroke="#92745B" strokeWidth="2" strokeLinecap="round" />
            </g>
          ))}
          <path d="M70 60 c 6 -2 10 -8 10 -14 c -6 2 -10 8 -10 14 z" fill="#9CCB8E" stroke={INK} strokeWidth="1" />
        </g>
      )}
      {kind === "message" && (
        <g>
          <rect x="16" y="22" width="68" height="46" rx="4" fill="#F5E4CC" stroke={INK} strokeWidth="2" />
          <path d="M16 24 L 50 50 L 84 24" fill="none" stroke={INK} strokeWidth="2" />
          <path d="M50 38 c 0 -5 7 -7 8 -1 c 1 -6 8 -4 8 1 c 0 5 -8 10 -8 10 c 0 0 -8 -5 -8 -10 z" fill="#F3B6C6" stroke={INK} strokeWidth="1.4" transform="translate(-8 0)" />
          <circle cx="76" cy="14" r="4" fill="#DCC9F0" stroke={INK} strokeWidth="1" />
          <circle cx="24" cy="14" r="3" fill="#F3B6C6" stroke={INK} strokeWidth="1" />
        </g>
      )}
      {kind === "families" && (
        <g>
          <rect x="22" y="54" width="56" height="14" rx="2" fill="#DCC9F0" stroke={INK} strokeWidth="2" />
          <rect x="26" y="40" width="50" height="14" rx="2" fill="#F3B6C6" stroke={INK} strokeWidth="2" />
          <rect x="20" y="26" width="54" height="14" rx="2" fill="#9CCB8E" stroke={INK} strokeWidth="2" />
          <path d="M30 26 v 14 M66 40 v 14 M34 54 v 14" stroke={INK} strokeWidth="1.4" />
          <g transform="translate(60 16)">
            {[0, 72, 144, 216, 288].map((d) => (
              <ellipse key={d} cx="0" cy="-4" rx="2.6" ry="4" transform={`rotate(${d})`} fill="#F3B6C6" stroke={INK} strokeWidth=".8" />
            ))}
            <circle r="1.6" fill="#F6D88E" />
          </g>
        </g>
      )}
      {kind === "clinicians" && (
        <g>
          <rect x="18" y="28" width="64" height="42" rx="8" fill="#F5E4CC" stroke={INK} strokeWidth="2" />
          <path d="M38 28 v -8 c 0 -4 3 -6 6 -6 h 12 c 3 0 6 2 6 6 v 8" fill="none" stroke={INK} strokeWidth="2.4" />
          <path d="M18 44 h 64" stroke="#92745B" strokeWidth="1.6" />
          <path d="M43 52 c 0 -4 5 -6 7 -1 c 2 -5 7 -3 7 1 c 0 4 -7 9 -7 9 c 0 0 -7 -5 -7 -9 z" fill="#F3B6C6" stroke={INK} strokeWidth="1.4" />
        </g>
      )}
    </svg>
  );
}

const FACE_COLORS: Record<FaceKind, string> = {
  happy: "#F6D88E",
  calm: "#BFE0B2",
  brave: "#F3B6C6",
  nervous: "#DCC9F0",
  scared: "#CFC2EA",
  sad: "#C9D7EC",
  cross: "#F1A9B5",
  tired: "#EAD9BF",
  confused: "#D6E6C9",
};

/** Expressive feeling faces for the My Feelings step. */
export function FeelingFace({ kind, className }: { kind: FaceKind; className?: string }) {
  const eyes = (y = 44, shape: "dot" | "closed" | "wide" = "dot") =>
    shape === "closed" ? (
      <path d={`M30 ${y} q 6 5 12 0 M58 ${y} q 6 5 12 0`} fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
    ) : (
      <g className="lv-blink" style={{ transformOrigin: `50px ${y}px`, transformBox: "view-box" } as CSSProperties}>
        <ellipse cx="36" cy={y} rx={shape === "wide" ? 5 : 3.8} ry={shape === "wide" ? 6 : 4.6} fill={INK} />
        <ellipse cx="64" cy={y} rx={shape === "wide" ? 5 : 3.8} ry={shape === "wide" ? 6 : 4.6} fill={INK} />
      </g>
    );
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      <circle cx="50" cy="52" r="42" fill={FACE_COLORS[kind]} stroke={INK} strokeWidth="2.6" />
      <ellipse cx="26" cy="62" rx="6" ry="4" fill="#F3B6C6" opacity=".8" />
      <ellipse cx="74" cy="62" rx="6" ry="4" fill="#F3B6C6" opacity=".8" />
      {kind === "happy" && (
        <>
          {eyes(44, "closed")}
          <path d="M34 62 Q 50 80 66 62 Z" fill="#fff" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
        </>
      )}
      {kind === "calm" && (
        <>
          {eyes(46, "closed")}
          <path d="M40 66 Q 50 72 60 66" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        </>
      )}
      {kind === "brave" && (
        <>
          <path d="M28 34 l 14 4 M72 34 l -14 4" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          {eyes(46)}
          <path d="M38 64 Q 50 74 62 64" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M80 16 l 2 5 5 .6 -3.7 3.4 1 5 -4.3 -2.5 -4.3 2.5 1 -5 -3.7 -3.4 5 -.6 z" fill="#F6D88E" stroke={INK} strokeWidth="1.2" />
        </>
      )}
      {kind === "nervous" && (
        <>
          <path d="M28 36 q 8 -4 14 0 M58 36 q 6 -4 14 0" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          {eyes(46)}
          <path d="M36 68 q 4 -4 7 0 q 4 4 7 0 q 4 -4 7 0 q 4 4 7 0" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M80 30 c 4 6 4 10 0 10 c -4 0 -4 -4 0 -10 z" fill="#C9E2F2" stroke={INK} strokeWidth="1.2" />
        </>
      )}
      {kind === "scared" && (
        <>
          <path d="M28 32 q 6 -6 14 -2 M58 30 q 8 -4 14 2" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          {eyes(46, "wide")}
          <ellipse cx="50" cy="70" rx="8" ry="9" fill="#fff" stroke={INK} strokeWidth="2.6" />
        </>
      )}
      {kind === "sad" && (
        <>
          <path d="M28 38 q 8 -6 14 -8 M58 30 q 6 2 14 8" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          {eyes(46)}
          <path d="M38 72 Q 50 62 62 72" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M66 52 c 3 5 3 8 0 8 c -3 0 -3 -3 0 -8 z" fill="#C9E2F2" stroke={INK} strokeWidth="1" />
        </>
      )}
      {kind === "cross" && (
        <>
          <path d="M28 32 l 14 8 M72 32 l -14 8" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          {eyes(48)}
          <path d="M38 70 Q 50 62 62 70" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
        </>
      )}
      {kind === "tired" && (
        <>
          <path d="M30 46 h 12 M58 46 h 12" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          <ellipse cx="50" cy="68" rx="6" ry="5" fill="#fff" stroke={INK} strokeWidth="2.4" />
          <text x="72" y="26" fontSize="14" fontWeight="700" fill={INK} fontFamily="sans-serif">z</text>
          <text x="82" y="16" fontSize="10" fontWeight="700" fill={INK} fontFamily="sans-serif">z</text>
        </>
      )}
      {kind === "confused" && (
        <>
          <path d="M28 36 q 8 -4 14 0 M58 32 l 14 4" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          {eyes(46)}
          <path d="M38 68 q 6 -4 12 0 t 12 0" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          <text x="76" y="24" fontSize="20" fontWeight="800" fill="#92745B" fontFamily="sans-serif">?</text>
        </>
      )}
    </svg>
  );
}
