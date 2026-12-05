/**
 * The hero's arched storybook garden: sky, hills, a little path, and Pip reading
 * while Biscuit naps. Drawn as original SVG with soft watercolor filters.
 */
export function GardenScene({ className, idPrefix = "gs" }: { className?: string; idPrefix?: string }) {
  const id = (n: string) => `${idPrefix}-${n}`;
  const url = (n: string) => `url(#${idPrefix}-${n})`;
  const INK = "#5E4A3A";
  return (
    <svg viewBox="0 0 520 600" className={className} preserveAspectRatio="xMidYMid slice" role="img" aria-labelledby={id("t")}>
      <title id={id("t")}>A storybook garden under a flowery arch: a little fox explorer reads a book on the grass while a calico cat naps beside a stack of books.</title>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#CFE3F0" />
          <stop offset=".55" stopColor="#F5EBDD" />
          <stop offset="1" stopColor="#F5E4CC" />
        </linearGradient>
        <filter id={id("wc")} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="8" />
        </filter>
        <filter id={id("soft")}>
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>
      <rect width="520" height="600" fill={url("sky")} />
      {/* clouds */}
      <g fill="#FFFBF4" opacity=".9" filter={url("soft")}>
        <ellipse cx="120" cy="110" rx="70" ry="20" />
        <ellipse cx="380" cy="80" rx="90" ry="24" />
      </g>
      {/* distant trees & hills */}
      <g filter={url("wc")}>
        <circle cx="70" cy="300" r="60" fill="#B7D9A8" />
        <circle cx="150" cy="290" r="48" fill="#A9D19A" />
        <circle cx="430" cy="290" r="64" fill="#B7D9A8" />
        <path d="M0 330 C 120 280, 260 300, 340 320 S 480 300, 520 310 V600 H0 Z" fill="#A9D19A" />
        <path d="M0 400 C 140 360, 300 380, 520 360 V600 H0 Z" fill="#9CCB8E" />
      </g>
      {/* path */}
      <path d="M220 600 C 240 520, 290 460, 270 390 L 300 390 C 330 460, 300 530, 340 600 Z" fill="#EFDDC2" filter={url("wc")} />
      {/* meadow flowers */}
      {Array.from({ length: 26 }, (_, i) => {
        const x = (i * 97) % 520;
        const y = 420 + ((i * 53) % 150);
        const c = ["#FFFBF4", "#F3B6C6", "#DCC9F0", "#F6D88E"][i % 4];
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            {[0, 72, 144, 216, 288].map((d) => (
              <ellipse key={d} cx="0" cy="-3" rx="2.2" ry="3.2" transform={`rotate(${d})`} fill={c} />
            ))}
            <circle r="1.3" fill="#E9C46A" />
          </g>
        );
      })}

      {/* stack of books */}
      <g transform="translate(120 470)">
        <rect x="0" y="40" width="74" height="16" rx="3" fill="#DCC9F0" stroke={INK} strokeWidth="2" />
        <rect x="6" y="24" width="66" height="16" rx="3" fill="#F3B6C6" stroke={INK} strokeWidth="2" />
        <rect x="2" y="8" width="70" height="16" rx="3" fill="#9CCB8E" stroke={INK} strokeWidth="2" />
      </g>

      {/* Biscuit the cat, napping */}
      <g transform="translate(70 470)">
        <ellipse cx="60" cy="70" rx="58" ry="8" fill="#92745B" opacity=".2" />
        <path d="M8 60 C 4 30, 40 20, 70 26 C 100 30, 116 46, 112 62 C 108 72, 20 74, 8 60 Z" fill="#FFF6EA" stroke={INK} strokeWidth="2.4" />
        <path d="M40 26 C 54 22, 70 24, 80 30 C 70 40, 50 40, 40 26 Z" fill="#E9A46F" />
        <path d="M86 34 C 96 36, 104 42, 108 52 C 98 50, 90 44, 86 34 Z" fill="#7A6253" />
        <path d="M112 62 C 128 60, 132 44, 120 40" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        <g transform="translate(-10 10)">
          <path d="M12 40 C 8 18, 46 14, 50 38 C 52 54, 14 58, 12 40 Z" fill="#FFF6EA" stroke={INK} strokeWidth="2.4" />
          <path d="M14 28 L 14 12 L 26 20 Z M48 28 L 46 12 L 36 20 Z" fill="#E9A46F" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <path d="M20 38 q 4 3 8 0 M34 38 q 4 3 8 0" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="18" cy="45" rx="3.4" ry="2.2" fill="#F3B6C6" />
          <ellipse cx="44" cy="45" rx="3.4" ry="2.2" fill="#F3B6C6" />
        </g>
        <text x="40" y="8" fontSize="16" fill="#92745B" fontFamily="sans-serif" className="lv-float">z</text>
      </g>

      {/* Pip the fox, reading */}
      <g transform="translate(280 380)">
        <ellipse cx="80" cy="186" rx="70" ry="9" fill="#92745B" opacity=".22" />
        <path d="M126 170 C 170 170, 178 128, 160 100 C 156 124, 142 138, 120 146 Z" fill="#E9A46F" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M160 100 C 158 112, 152 120, 146 124 C 156 124, 164 114, 160 100 Z" fill="#FBF1E4" />
        <path d="M40 150 C 36 110, 60 96, 82 96 C 104 96, 130 110, 126 150 C 124 178, 104 184, 82 184 C 60 184, 42 178, 40 150 Z" fill="#E9A46F" stroke={INK} strokeWidth="2.4" />
        <ellipse cx="82" cy="152" rx="24" ry="22" fill="#FBF1E4" />
        <path d="M50 104 C 66 114, 98 114, 114 104 L 114 114 C 98 122, 66 122, 50 114 Z" fill="#9CCB8E" stroke={INK} strokeWidth="2" />
        {/* open book */}
        <g transform="translate(52 128)">
          <path d="M0 6 Q 30 -2 30 6 V 40 Q 30 34 0 40 Z" fill="#FFFBF4" stroke={INK} strokeWidth="2" />
          <path d="M60 6 Q 30 -2 30 6 V 40 Q 30 34 60 40 Z" fill="#9CCB8E" stroke={INK} strokeWidth="2" />
          <path d="M6 16 h 18 M6 24 h 16" stroke="#92745B" strokeWidth="1.6" />
        </g>
        <path d="M46 132 C 40 146, 44 156, 54 156" fill="#E9A46F" stroke={INK} strokeWidth="2.4" />
        <path d="M118 132 C 124 146, 120 156, 110 156" fill="#E9A46F" stroke={INK} strokeWidth="2.4" />
        {/* head */}
        <path d="M48 64 L 50 26 L 76 50 Z M116 64 L 114 26 L 88 50 Z" fill="#E9A46F" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <ellipse cx="82" cy="72" rx="40" ry="34" fill="#E9A46F" stroke={INK} strokeWidth="2.4" />
        <path d="M44 80 C 52 100, 70 104, 82 104 C 94 104, 112 100, 120 80 C 108 88, 96 86, 82 90 C 68 86, 56 88, 44 80 Z" fill="#FBF1E4" />
        <path d="M64 80 q 5 4 10 0 M90 80 q 5 4 10 0" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        <ellipse cx="82" cy="90" rx="4" ry="3" fill={INK} />
        <ellipse cx="58" cy="90" rx="5" ry="3" fill="#F3B6C6" />
        <ellipse cx="106" cy="90" rx="5" ry="3" fill="#F3B6C6" />
        {/* explorer hat */}
        <ellipse cx="82" cy="44" rx="34" ry="8" fill="#E8D2A6" stroke={INK} strokeWidth="2.2" />
        <path d="M60 44 C 60 24, 104 24, 104 44 Z" fill="#E8D2A6" stroke={INK} strokeWidth="2.2" />
        <path d="M60 40 C 72 44, 92 44, 104 40" stroke="#92745B" strokeWidth="4" fill="none" />
        <circle cx="98" cy="36" r="4" fill="#F3B6C6" stroke={INK} strokeWidth="1.2" />
      </g>

      {/* butterflies */}
      <g className="lv-float" transform="translate(250 220)">
        <path d="M0 0 C -8 -12, -20 -8, -16 0 C -14 6, -6 6, 0 0 Z M0 0 C 8 -12, 20 -8, 16 0 C 14 6, 6 6, 0 0 Z" fill="#DCC9F0" stroke={INK} strokeWidth="1" />
      </g>
      <g className="lv-float" style={{ animationDelay: "1.5s" }} transform="translate(180 260) scale(.7)">
        <path d="M0 0 C -8 -12, -20 -8, -16 0 C -14 6, -6 6, 0 0 Z M0 0 C 8 -12, 20 -8, 16 0 C 14 6, 6 6, 0 0 Z" fill="#F3B6C6" stroke={INK} strokeWidth="1" />
      </g>
    </svg>
  );
}
