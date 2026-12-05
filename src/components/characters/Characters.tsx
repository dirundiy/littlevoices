/**
 * LittleVoices companions — original SVG characters drawn for this project.
 * They share one rounded "storybook" body so they look like a family, and each
 * can blink, wave or point. Companions are friends, never clinicians.
 */
import type { CSSProperties, ReactNode } from "react";

export type CharacterId = "fox" | "owl" | "frog" | "cat";
export type Pose = "idle" | "wave" | "point";

export const CHARACTERS: { id: CharacterId; name: string; title: string; blurb: string; tint: string }[] = [
  { id: "fox", name: "Pip", title: "the fox explorer", blurb: "Pip loves maps and finding the way, one step at a time.", tint: "var(--color-cherry-soft)" },
  { id: "owl", name: "Luna", title: "the owl stargazer", blurb: "Luna is calm and quiet, and good at noticing feelings.", tint: "var(--color-lilac-soft)" },
  { id: "frog", name: "Moss", title: "the frog gardener", blurb: "Moss is patient and gentle, like a garden growing.", tint: "var(--color-leaf-soft)" },
  { id: "cat", name: "Biscuit", title: "the cat helper", blurb: "Biscuit carries a cosy cushion for anyone who needs it.", tint: "var(--color-sand-soft)" },
];

const INK = "#5E4A3A";
const SW = 2.4;

interface RigProps {
  pose: Pose;
  body: string;
  belly: string;
  /** Behind the body (tails, cloaks). */
  back?: ReactNode;
  /** Head features drawn on top of the head circle (ears are in `ears`). */
  ears?: ReactNode;
  face: ReactNode;
  /** Worn items drawn over the body (scarves, straps). */
  outfit?: ReactNode;
  /** Hat or top items drawn last. */
  top?: ReactNode;
  /** Item held in the still (left) hand. */
  held?: ReactNode;
  armColor?: string;
  headRx?: number;
}

function Rig({ pose, body, belly, back, ears, face, outfit, top, held, armColor, headRx = 34 }: RigProps) {
  const arm = armColor ?? body;
  const armClass = pose === "wave" ? "lv-wave" : pose === "point" ? "lv-point" : "";
  return (
    <>
      <ellipse cx="60" cy="146" rx="30" ry="4.5" fill="#92745B" opacity=".22" />
      {back}
      {/* feet */}
      <ellipse cx="47" cy="138" rx="9" ry="6" fill={arm} stroke={INK} strokeWidth={SW} />
      <ellipse cx="73" cy="138" rx="9" ry="6" fill={arm} stroke={INK} strokeWidth={SW} />
      {/* body */}
      <path d="M32 112 C 30 86, 44 80, 60 80 C 76 80, 90 86, 88 112 C 87 132, 76 138, 60 138 C 44 138, 33 132, 32 112 Z" fill={body} stroke={INK} strokeWidth={SW} />
      <ellipse cx="60" cy="116" rx="17" ry="16" fill={belly} />
      {outfit}
      {/* still arm (left) */}
      <path d="M36 96 C 28 104, 26 114, 30 120 C 34 124, 39 120, 40 112" fill={arm} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      {held}
      {/* moving arm (right), pivots at the shoulder */}
      <g className={armClass} style={{ transformOrigin: "84px 96px", transformBox: "view-box" } as CSSProperties}>
        <path d="M84 96 C 92 104, 94 114, 90 120 C 86 124, 81 120, 80 112" fill={arm} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      </g>
      {ears}
      {/* head */}
      <ellipse cx="60" cy="60" rx={headRx} ry="30" fill={body} stroke={INK} strokeWidth={SW} />
      {face}
      {top}
    </>
  );
}

function Eyes({ y = 62, dx = 12, r = 3.4 }: { y?: number; dx?: number; r?: number }) {
  return (
    <g className="lv-blink" style={{ transformOrigin: `60px ${y}px`, transformBox: "view-box" } as CSSProperties}>
      <ellipse cx={60 - dx} cy={y} rx={r} ry={r * 1.2} fill={INK} />
      <ellipse cx={60 + dx} cy={y} rx={r} ry={r * 1.2} fill={INK} />
      <circle cx={60 - dx + 1.2} cy={y - 1.5} r="1" fill="#fff" />
      <circle cx={60 + dx + 1.2} cy={y - 1.5} r="1" fill="#fff" />
    </g>
  );
}

function Cheeks({ y = 70, dx = 20 }: { y?: number; dx?: number }) {
  return (
    <>
      <ellipse cx={60 - dx} cy={y} rx="5" ry="3.2" fill="#F3B6C6" opacity=".9" />
      <ellipse cx={60 + dx} cy={y} rx="5" ry="3.2" fill="#F3B6C6" opacity=".9" />
    </>
  );
}

function Fox({ pose }: { pose: Pose }) {
  const orange = "#E9A46F";
  return (
    <Rig
      pose={pose}
      body={orange}
      belly="#FBF1E4"
      back={
        <g>
          <path d="M84 126 C 108 126, 116 104, 108 86 C 104 98, 96 104, 86 108 Z" fill={orange} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M108 86 C 106 94, 102 98, 98 100 C 104 102, 110 96, 108 86 Z" fill="#FBF1E4" />
        </g>
      }
      ears={
        <>
          <path d="M30 48 L 32 16 L 54 36 Z" fill={orange} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M90 48 L 88 16 L 66 36 Z" fill={orange} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M34 40 L 35 24 L 46 34 Z" fill="#FBF1E4" />
          <path d="M86 40 L 85 24 L 74 34 Z" fill="#FBF1E4" />
        </>
      }
      face={
        <>
          <path d="M34 66 C 40 84, 52 88, 60 88 C 68 88, 80 84, 86 66 C 76 74, 68 72, 60 76 C 52 72, 44 74, 34 66 Z" fill="#FBF1E4" />
          <Eyes />
          <Cheeks y={72} dx={22} />
          <ellipse cx="60" cy="74" rx="3.6" ry="2.6" fill={INK} />
          <path d="M55 79 Q 60 83 65 79" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </>
      }
      outfit={
        <>
          {/* satchel strap and bag */}
          <path d="M44 86 L 80 128" stroke="#92745B" strokeWidth="5" strokeLinecap="round" />
          <rect x="72" y="118" width="18" height="14" rx="3" fill="#B48A66" stroke={INK} strokeWidth="2" />
          {/* leaf-green scarf */}
          <path d="M38 86 C 50 94, 70 94, 82 86 L 82 94 C 70 100, 50 100, 38 94 Z" fill="#9CCB8E" stroke={INK} strokeWidth="2" />
          <path d="M70 96 L 74 112 L 66 110 Z" fill="#9CCB8E" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        </>
      }
      held={
        <g>
          <rect x="22" y="108" width="12" height="20" rx="3" fill="#F5E4CC" stroke={INK} strokeWidth="2" transform="rotate(-12 28 118)" />
          <path d="M24 114 h8 M24 119 h6" stroke="#92745B" strokeWidth="1.4" transform="rotate(-12 28 118)" />
        </g>
      }
    />
  );
}

function Owl({ pose }: { pose: Pose }) {
  const plum = "#B7A3D8";
  return (
    <Rig
      pose={pose}
      body={plum}
      belly="#F6EEDF"
      armColor="#9C86C4"
      headRx={36}
      back={<path d="M30 96 C 24 120, 30 138, 44 140 L 76 140 C 90 138, 96 120, 90 96 Z" fill="#6E5D97" stroke={INK} strokeWidth={SW} />}
      face={
        <>
          <circle cx="47" cy="62" r="12" fill="#FBF6EC" stroke={INK} strokeWidth="1.6" />
          <circle cx="73" cy="62" r="12" fill="#FBF6EC" stroke={INK} strokeWidth="1.6" />
          <Eyes y={62} dx={13} r={4.2} />
          <path d="M56 72 L 64 72 L 60 80 Z" fill="#E9C46A" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          <Cheeks y={78} dx={25} />
        </>
      }
      outfit={
        <>
          {[0, 1, 2].map((row) =>
            [0, 1, 2].map((i) => <path key={`${row}-${i}`} d={`M${50 + i * 7 - row * 0} ${106 + row * 8} q 3.5 4 7 0`} fill="none" stroke="#CDBBA0" strokeWidth="1.4" />),
          )}
          <circle cx="60" cy="92" r="4" fill="#F2D27A" stroke={INK} strokeWidth="1.6" />
        </>
      }
      top={
        <g>
          <path d="M26 40 C 40 34, 80 34, 94 40 C 86 46, 34 46, 26 40 Z" fill="#7E6BAA" stroke={INK} strokeWidth={SW} />
          <path d="M40 38 C 48 24, 56 6, 74 2 C 66 12, 72 26, 80 38 Z" fill="#7E6BAA" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M60 18 l 2.4 5 5.4 .8 -3.9 3.8 .9 5.4 -4.8 -2.6 -4.8 2.6 .9 -5.4 -3.9 -3.8 5.4 -.8 z" fill="#F2D27A" stroke={INK} strokeWidth="1.2" />
        </g>
      }
      held={<path d="M20 112 l 4 -10 4 10 -10 -6 h 12 z" fill="#F2D27A" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />}
    />
  );
}

function Frog({ pose }: { pose: Pose }) {
  const green = "#9CCB8E";
  return (
    <Rig
      pose={pose}
      body={green}
      belly="#E3F1DA"
      ears={
        <>
          <circle cx="42" cy="38" r="12" fill={green} stroke={INK} strokeWidth={SW} />
          <circle cx="78" cy="38" r="12" fill={green} stroke={INK} strokeWidth={SW} />
        </>
      }
      face={
        <>
          <circle cx="42" cy="38" r="8" fill="#FBF6EC" />
          <circle cx="78" cy="38" r="8" fill="#FBF6EC" />
          <Eyes y={39} dx={18} r={3.6} />
          <Cheeks y={68} dx={22} />
          <path d="M44 70 Q 60 82 76 70" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </>
      }
      outfit={
        <>
          {/* wood-brown overalls */}
          <path d="M40 106 L 80 106 L 82 126 C 76 136, 44 136, 38 126 Z" fill="#B48A66" stroke={INK} strokeWidth="2" />
          <path d="M44 106 L 46 88 M76 106 L 74 88" stroke="#B48A66" strokeWidth="5" strokeLinecap="round" />
          <rect x="52" y="110" width="16" height="10" rx="2" fill="#C9A27E" stroke={INK} strokeWidth="1.6" />
        </>
      }
      top={
        <g>
          {/* straw hat sits between the eye bumps */}
          <ellipse cx="60" cy="34" rx="24" ry="6" fill="#E8D2A6" stroke={INK} strokeWidth={SW} />
          <path d="M46 33 C 46 20, 74 20, 74 33 Z" fill="#E8D2A6" stroke={INK} strokeWidth={SW} />
          <path d="M46 30 C 54 33, 66 33, 74 30" stroke="#F3B6C6" strokeWidth="3.4" fill="none" />
          <circle cx="70" cy="28" r="3.4" fill="#F3B6C6" stroke={INK} strokeWidth="1.2" />
        </g>
      }
      held={
        <g>
          <path d="M14 112 h 16 v 12 c 0 3 -2 4 -4 4 h -8 c -2 0 -4 -1 -4 -4 z" fill="#DCC9F0" stroke={INK} strokeWidth="1.8" />
          <path d="M14 114 l -6 -6" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M18 112 c 0 -6 8 -6 8 0" fill="none" stroke={INK} strokeWidth="1.8" />
        </g>
      }
    />
  );
}

function Cat({ pose }: { pose: Pose }) {
  const cream = "#FFF6EA";
  return (
    <Rig
      pose={pose}
      body={cream}
      belly="#FFFDF8"
      back={<path d="M86 128 C 108 130, 112 110, 102 98" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />}
      ears={
        <>
          <path d="M30 50 L 34 20 L 54 38 Z" fill="#E9A46F" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M90 50 L 86 20 L 66 38 Z" fill={cream} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M84 40 L 84 28 L 74 37 Z" fill="#F3B6C6" />
        </>
      }
      face={
        <>
          {/* calico patches */}
          <path d="M27 58 C 28 40, 44 32, 56 34 C 50 44, 44 50, 30 66 Z" fill="#E9A46F" />
          <path d="M80 36 C 90 40, 94 50, 93 58 C 86 52, 80 46, 76 38 Z" fill="#7A6253" />
          <ellipse cx="60" cy="60" rx="34" ry="30" fill="none" stroke={INK} strokeWidth={SW} />
          <Eyes />
          <Cheeks y={72} dx={21} />
          <path d="M57 71 L 63 71 L 60 74 Z" fill="#E59AA9" />
          <path d="M60 74 Q 56 79 52 76 M60 74 Q 64 79 68 76" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M34 70 h -10 M34 74 l -9 3 M86 70 h 10 M86 74 l 9 3" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
        </>
      }
      outfit={
        <>
          <path d="M66 100 C 72 104, 80 106, 84 104" stroke="#7A6253" strokeWidth="6" fill="none" strokeLinecap="round" opacity=".8" />
          {/* cherry neckerchief */}
          <path d="M38 86 C 50 94, 70 94, 82 86 L 60 106 Z" fill="#F3B6C6" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="52" cy="92" r="1.5" fill="#fff" />
          <circle cx="66" cy="94" r="1.5" fill="#fff" />
        </>
      }
      held={<path d="M28 126 C 14 116, 14 104, 22 102 C 26 101, 28 104, 28 106 C 28 104, 30 101, 34 102 C 42 104, 42 116, 28 126 Z" fill="#F3B6C6" stroke={INK} strokeWidth="1.8" />}
    />
  );
}

const DRAW: Record<CharacterId, (p: { pose: Pose }) => ReactNode> = { fox: Fox, owl: Owl, frog: Frog, cat: Cat };

export function Character({
  id,
  pose = "idle",
  className,
  label,
}: {
  id: CharacterId;
  pose?: Pose;
  className?: string;
  /** When given, the character is announced to screen readers; otherwise it's decorative. */
  label?: string;
}) {
  const Draw = DRAW[id];
  return (
    <svg viewBox="0 0 120 150" className={className} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} focusable="false">
      <Draw pose={pose} />
    </svg>
  );
}

export function characterById(id: CharacterId | null) {
  return CHARACTERS.find((c) => c.id === id) ?? null;
}
