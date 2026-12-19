import type { Instructor } from "@/lib/instructors";

// Flat mascots in the site palette: paper-white faces, ink features, highlighter-yellow details.
const P = "#edece7"; // face
const I = "#17160d"; // ink
const Y = "#f2d43c"; // highlighter
const S = "#c9c7bf"; // shade

function Eyes({ y = 62, gap = 16, r = 4.5 }: { y?: number; gap?: number; r?: number }) {
  return <><circle cx={60 - gap} cy={y} r={r} fill={I} /><circle cx={60 + gap} cy={y} r={r} fill={I} /><circle cx={60 - gap + 1.5} cy={y - 1.5} r={1.4} fill={P} /><circle cx={60 + gap + 1.5} cy={y - 1.5} r={1.4} fill={P} /></>;
}

const mascots: Record<Instructor["mascot"], React.ReactNode> = {
  owl: (
    <g>
      <path d="M30 40 L36 18 L50 34 Z M90 40 L84 18 L70 34 Z" fill={S} />
      <ellipse cx="60" cy="68" rx="36" ry="38" fill={P} />
      <circle cx="44" cy="62" r="14" fill="none" stroke={Y} strokeWidth="4" />
      <circle cx="76" cy="62" r="14" fill="none" stroke={Y} strokeWidth="4" />
      <path d="M58 62 h4" stroke={Y} strokeWidth="4" />
      <Eyes r={5} />
      <path d="M54 76 L60 86 L66 76 Z" fill={Y} />
      <path d="M40 94 q20 10 40 0" stroke={S} strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  ),
  fox: (
    <g>
      <path d="M26 54 L30 14 L54 38 Z M94 54 L90 14 L66 38 Z" fill={Y} />
      <path d="M33 44 L34 24 L46 38 Z M87 44 L86 24 L74 38 Z" fill={I} opacity="0.85" />
      <path d="M22 52 Q60 22 98 52 Q92 92 60 104 Q28 92 22 52 Z" fill={Y} />
      <path d="M40 74 Q60 70 80 74 Q74 98 60 104 Q46 98 40 74 Z" fill={P} />
      <Eyes y={62} gap={17} />
      <ellipse cx="60" cy="88" rx="6" ry="4.5" fill={I} />
    </g>
  ),
  rabbit: (
    <g>
      <rect x="36" y="4" width="16" height="50" rx="8" fill={P} transform="rotate(-8 44 50)" />
      <rect x="68" y="4" width="16" height="50" rx="8" fill={P} transform="rotate(8 76 50)" />
      <rect x="40.5" y="12" width="7" height="34" rx="3.5" fill={Y} transform="rotate(-8 44 50)" />
      <rect x="72.5" y="12" width="7" height="34" rx="3.5" fill={Y} transform="rotate(8 76 50)" />
      <ellipse cx="60" cy="76" rx="34" ry="30" fill={P} />
      <Eyes y={72} gap={14} />
      <path d="M56 84 h8 l-4 4 Z" fill={I} />
      <circle cx="38" cy="86" r="6" fill={Y} opacity="0.7" /><circle cx="82" cy="86" r="6" fill={Y} opacity="0.7" />
    </g>
  ),
  bear: (
    <g>
      <circle cx="30" cy="38" r="14" fill={S} /><circle cx="90" cy="38" r="14" fill={S} />
      <circle cx="30" cy="38" r="6" fill={Y} /><circle cx="90" cy="38" r="6" fill={Y} />
      <circle cx="60" cy="68" r="38" fill={P} />
      <Eyes y={62} gap={15} />
      <ellipse cx="60" cy="84" rx="16" ry="12" fill={S} />
      <ellipse cx="60" cy="79" rx="6" ry="4" fill={I} />
      <path d="M60 83 v5 M55 90 q5 3 10 0" stroke={I} strokeWidth="2" fill="none" strokeLinecap="round" />
    </g>
  ),
  cat: (
    <g>
      <path d="M26 58 L28 18 L56 36 Z M94 58 L92 18 L64 36 Z" fill={P} />
      <path d="M33 46 L34 28 L48 38 Z M87 46 L86 28 L72 38 Z" fill={Y} />
      <ellipse cx="60" cy="70" rx="38" ry="34" fill={P} />
      <path d="M40 62 q4 -5 8 0 M72 62 q4 -5 8 0" stroke={I} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M56 76 h8 l-4 4 Z" fill={Y} />
      <path d="M60 80 q-4 6 -9 4 M60 80 q4 6 9 4" stroke={I} strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M22 72 h16 M22 80 l16 -3 M98 72 h-16 M98 80 l-16 -3" stroke={S} strokeWidth="2" strokeLinecap="round" />
    </g>
  ),
  penguin: (
    <g>
      <ellipse cx="60" cy="66" rx="40" ry="42" fill={I} stroke="#3a3935" strokeWidth="2" />
      <path d="M30 70 Q30 40 50 42 Q60 50 70 42 Q90 40 90 70 Q86 100 60 104 Q34 100 30 70 Z" fill={P} />
      <Eyes y={64} gap={14} />
      <path d="M50 76 L60 70 L70 76 L60 84 Z" fill={Y} />
      <path d="M34 22 q26 -14 52 0" stroke={Y} strokeWidth="5" fill="none" strokeLinecap="round" />
    </g>
  ),
};

export function InstructorMascot({ kind }: { kind: Instructor["mascot"] }) {
  return <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">{mascots[kind]}</svg>;
}
