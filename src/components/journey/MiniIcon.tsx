/** Small picture icons for the "What helps me" and "What bothers me" choices. */
const INK = "#5E4A3A";

export type MiniIconKind =
  | "parent-nearby"
  | "carer-nearby"
  | "quiet-room"
  | "explain-first"
  | "take-break"
  | "comfort-object"
  | "hold-hand"
  | "lights-lower"
  | "loud-noises"
  | "bright-lights"
  | "waiting"
  | "touch-no-warning"
  | "crowded";

function Person({ x, y, s = 1, fill = "#F3B6C6" }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="-12" r="7" fill="#F5E4CC" stroke={INK} strokeWidth="1.8" />
      <path d="M-11 12 C -11 -2, 11 -2, 11 12 Z" fill={fill} stroke={INK} strokeWidth="1.8" />
    </g>
  );
}

export function MiniIcon({ kind, className }: { kind: string; className?: string }) {
  return (
    <svg viewBox="0 0 64 56" className={className} aria-hidden="true" focusable="false">
      {kind === "parent-nearby" && (
        <>
          <Person x={24} y={34} s={1.15} fill="#9CCB8E" />
          <Person x={44} y={40} s={0.8} />
        </>
      )}
      {kind === "carer-nearby" && (
        <>
          <Person x={26} y={34} s={1.15} fill="#DCC9F0" />
          <path d="M44 22 c 0 -4 6 -6 7 -1 c 1 -5 7 -3 7 1 c 0 4 -7 9 -7 9 c 0 0 -7 -5 -7 -9 z" fill="#F3B6C6" stroke={INK} strokeWidth="1.4" />
        </>
      )}
      {kind === "quiet-room" && (
        <>
          <path d="M14 46 V 22 L 32 10 L 50 22 V 46 Z" fill="#F5E4CC" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M36 26 a 7 7 0 1 0 6 10 a 6 6 0 0 1 -6 -10 z" fill="#DCC9F0" stroke={INK} strokeWidth="1.4" />
          <text x="18" y="38" fontSize="9" fill={INK} fontFamily="sans-serif" fontWeight="700">sh</text>
        </>
      )}
      {kind === "explain-first" && (
        <>
          <path d="M10 12 h 44 a 6 6 0 0 1 6 6 v 16 a 6 6 0 0 1 -6 6 h -26 l -10 8 v -8 h -8 a 6 6 0 0 1 -6 -6 v -16 a 6 6 0 0 1 6 -6 z" fill="#FFFBF4" stroke={INK} strokeWidth="1.8" transform="translate(-2 0)" />
          <text x="25" y="34" fontSize="18" fill="#92745B" fontFamily="sans-serif" fontWeight="800">?</text>
        </>
      )}
      {kind === "take-break" && (
        <>
          <circle cx="32" cy="28" r="18" fill="#9CCB8E" stroke={INK} strokeWidth="1.8" />
          <rect x="25" y="19" width="5" height="18" rx="2" fill="#FFFBF4" />
          <rect x="34" y="19" width="5" height="18" rx="2" fill="#FFFBF4" />
        </>
      )}
      {kind === "comfort-object" && (
        <>
          <circle cx="22" cy="16" r="6" fill="#C9A27E" stroke={INK} strokeWidth="1.6" />
          <circle cx="42" cy="16" r="6" fill="#C9A27E" stroke={INK} strokeWidth="1.6" />
          <circle cx="32" cy="26" r="13" fill="#C9A27E" stroke={INK} strokeWidth="1.8" />
          <ellipse cx="32" cy="30" rx="5" ry="4" fill="#F5E4CC" />
          <circle cx="27" cy="24" r="1.6" fill={INK} />
          <circle cx="37" cy="24" r="1.6" fill={INK} />
          <path d="M16 50 C 16 36, 48 36, 48 50 Z" fill="#C9A27E" stroke={INK} strokeWidth="1.8" />
        </>
      )}
      {kind === "hold-hand" && (
        <>
          <path d="M14 34 c 6 -4 12 -4 18 0 c 6 -4 12 -4 18 0" fill="none" stroke={INK} strokeWidth="2" />
          <ellipse cx="22" cy="34" rx="10" ry="7" fill="#F5E4CC" stroke={INK} strokeWidth="1.8" />
          <ellipse cx="42" cy="34" rx="10" ry="7" fill="#F3B6C6" stroke={INK} strokeWidth="1.8" />
          <path d="M28 18 c 0 -3 4 -4 4 0 c 0 -4 4 -3 4 0 c 0 3 -4 6 -4 6 c 0 0 -4 -3 -4 -6 z" fill="#F3B6C6" stroke={INK} strokeWidth="1.2" />
        </>
      )}
      {kind === "lights-lower" && (
        <>
          <path d="M20 30 L 26 12 H 38 L 44 30 Z" fill="#F5E4CC" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M32 30 V 46 M22 48 H 42" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M48 18 l 8 -4" stroke="#92745B" strokeWidth="2" strokeLinecap="round" />
          <path d="M14 40 l 6 -2" stroke="#92745B" strokeWidth="1.6" strokeLinecap="round" opacity=".5" />
        </>
      )}
      {kind === "loud-noises" && (
        <>
          <path d="M12 22 h 8 l 10 -8 v 28 l -10 -8 h -8 z" fill="#DCC9F0" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M36 20 q 6 8 0 16 M42 14 q 11 14 0 28 M48 8 q 16 20 0 40" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {kind === "bright-lights" && (
        <>
          <circle cx="32" cy="28" r="10" fill="#F6D88E" stroke={INK} strokeWidth="1.8" />
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d="M32 10 V 4" stroke={INK} strokeWidth="2" strokeLinecap="round" transform={`rotate(${i * 45} 32 28)`} />
          ))}
        </>
      )}
      {kind === "waiting" && (
        <>
          <path d="M20 8 H 44 M20 48 H 44 M22 8 C 22 22, 42 22, 42 8 M22 48 C 22 34, 42 34, 42 48" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M22 8 C 22 22, 42 22, 42 8 Z" fill="#F5E4CC" />
          <path d="M26 46 C 28 38, 36 38, 38 46 Z" fill="#C9A27E" />
          <path d="M22 8 C 22 22, 42 22, 42 8 M22 48 C 22 34, 42 34, 42 48" fill="none" stroke={INK} strokeWidth="2" />
        </>
      )}
      {kind === "touch-no-warning" && (
        <>
          <path d="M18 46 V 24 a 4 4 0 0 1 8 0 V 16 a 4 4 0 0 1 8 0 V 22 a 4 4 0 0 1 8 0 V 46 Z" fill="#F5E4CC" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="52" cy="14" r="8" fill="#F3B6C6" stroke={INK} strokeWidth="1.4" />
          <text x="49.5" y="19" fontSize="12" fill={INK} fontFamily="sans-serif" fontWeight="800">!</text>
        </>
      )}
      {kind === "crowded" && (
        <>
          <Person x={16} y={36} s={0.8} fill="#DCC9F0" />
          <Person x={32} y={34} s={0.95} fill="#9CCB8E" />
          <Person x={48} y={36} s={0.8} fill="#F3B6C6" />
        </>
      )}
    </svg>
  );
}
