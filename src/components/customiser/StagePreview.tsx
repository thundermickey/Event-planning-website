import { getPalette, type Selection } from "@/lib/pricing";

/**
 * Illustrative stage drawing that redraws as options change.
 *
 * This is a stand-in until pre-rendered photos exist for each combination
 * (the brief's "layered images or pre-created design variations"). When they
 * do, swap this for stacked <Image> layers keyed by the same selection.
 */

const FLOWER_SIZES: Record<string, [number, number, number]> = {
  marigold: [12, 10, 9],
  roses: [15, 12, 10],
  carnations: [11, 9, 8],
  orchids: [10, 8, 7],
  mixed: [15, 12, 10],
  artificial: [13, 11, 9],
};

const show = (on: boolean) => ({ opacity: on ? 1 : 0, transition: "opacity 0.4s ease" });

function Cluster({ transform, c1, c2, r }: { transform: string; c1: string; c2: string; r: [number, number, number] }) {
  return (
    <g transform={transform}>
      <circle r={r[0]} fill={c1} />
      <circle cx={24} cy={-4} r={r[1]} fill={c2} />
      <circle cx={4} cy={24} r={r[2]} fill={c1} />
      <ellipse cx={-14} cy={14} rx={10} ry={4} fill="#8A9A78" />
    </g>
  );
}

export function StagePreview({ selection, label }: { selection: Selection; label: string }) {
  const pal = getPalette(selection.palette);
  const marigold = selection.flower === "marigold";
  const c1 = marigold ? "#EF9A1E" : pal.flower;
  const c2 = marigold ? "#F6C445" : selection.flower === "mixed" ? "#E7A3B5" : pal.flower2;
  const r = FLOWER_SIZES[selection.flower] ?? FLOWER_SIZES.roses;
  const has = (id: string) => selection.extras.includes(id);
  const { backdrop, seating, lighting } = selection;

  const backdropFill = {
    fabric: pal.main,
    floral: "url(#stage-floral)",
    wooden: "#C49A6C",
    printed: "url(#stage-print)",
    premium: "url(#stage-floral)",
  }[backdrop];
  const sofaStroke = seating === "custom" ? "#B79A68" : pal.accent;

  return (
    <svg viewBox="0 0 960 520" role="img" aria-label={label} className="block h-auto w-full">
      <defs>
        <radialGradient id="stage-glow" cx="50%" cy="38%" r="62%">
          <stop offset="0" stopColor="#FFD99A" stopOpacity="0.6" />
          <stop offset="1" stopColor="#FFD99A" stopOpacity="0" />
        </radialGradient>
        <pattern id="stage-floral" width="30" height="30" patternUnits="userSpaceOnUse">
          <rect width="30" height="30" fill={pal.main} />
          <circle cx="8" cy="8" r="7" fill={c1} />
          <circle cx="23" cy="22" r="7" fill={c2} />
          <circle cx="23" cy="7" r="3" fill="#8A9A78" />
          <circle cx="8" cy="23" r="3" fill="#8A9A78" />
        </pattern>
        <pattern id="stage-print" width="40" height="40" patternUnits="userSpaceOnUse">
          <rect width="40" height="40" fill={pal.main} />
          <path d="M20 6 L32 20 L20 34 L8 20 Z" fill="none" stroke={pal.accent} strokeWidth="1.5" />
          <circle cx="20" cy="20" r="3" fill={pal.accent} />
        </pattern>
      </defs>

      {/* Room */}
      <rect width="960" height="520" fill="#F4EEE6" />
      <rect y="430" width="960" height="90" fill="#E9E0D5" />
      <rect width="960" height="520" fill="url(#stage-glow)" style={{ opacity: lighting === "warm" ? 1 : 0.35, transition: "opacity 0.4s ease" }} />
      <g style={show(lighting === "stage")}>
        <polygon points="90,0 140,0 560,430 330,430" fill="#FFF1CF" opacity="0.75" />
        <polygon points="870,0 820,0 400,430 630,430" fill="#FFF1CF" opacity="0.75" />
      </g>
      <rect x="230" y="410" width="500" height="22" fill="#DDD0BF" />

      {/* Floral arch */}
      <g style={show(has("arch"))} fill="none" strokeLinecap="round">
        <path d="M245 430 L245 200 A260 260 0 0 1 715 200 L715 430" stroke={c1} strokeWidth="18" strokeDasharray="0.1 15" />
        <path d="M245 430 L245 200 A260 260 0 0 1 715 200 L715 430" stroke={c2} strokeWidth="12" strokeDasharray="0.1 15" strokeDashoffset="7.5" />
      </g>

      {/* Backdrop */}
      <rect x="280" y="90" width="400" height="320" fill={backdropFill} stroke={backdrop === "premium" ? "#B79A68" : pal.accent} strokeWidth={backdrop === "premium" ? 8 : 2} />
      <rect x="300" y="110" width="360" height="280" fill="none" stroke="#B79A68" strokeWidth="2" style={show(backdrop === "premium")} />
      <g style={show(backdrop === "wooden")} stroke="#8C6A48" strokeWidth="2">
        {[330, 380, 430, 480, 530, 580, 630].map((x) => (
          <line key={x} x1={x} y1="90" x2={x} y2="410" />
        ))}
      </g>
      <g style={show(backdrop === "fabric")}>
        <path d="M280 90 Q380 165 480 90 Q580 165 680 90" fill="none" stroke={pal.accent} strokeWidth="10" />
        <path d="M280 90 L280 410 L320 410 Q298 250 334 92 Z" fill={pal.accent} opacity="0.55" />
        <path d="M680 90 L680 410 L640 410 Q662 250 626 92 Z" fill={pal.accent} opacity="0.55" />
      </g>

      {/* Marigold garlands */}
      <g style={show(marigold)} strokeLinecap="round" strokeDasharray="0.1 11" strokeWidth="9" fill="none">
        <line x1="304" y1="96" x2="304" y2="300" stroke={c1} />
        <line x1="340" y1="96" x2="340" y2="250" stroke={c2} />
        <line x1="620" y1="96" x2="620" y2="250" stroke={c2} />
        <line x1="656" y1="96" x2="656" y2="300" stroke={c1} />
        <path d="M290 98 Q480 175 670 98" stroke={c1} />
      </g>

      {/* Name signage */}
      <g style={show(has("sign"))}>
        <rect x="370" y="150" width="220" height="56" fill="#FFFDF9" stroke="#B79A68" />
        <text x="480" y="187" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontSize="28" fontStyle="italic" fill="#242321">
          [Your Names]
        </text>
      </g>

      {/* Corner flower clusters */}
      <g style={{ opacity: selection.flower === "artificial" ? 0.8 : 1 }}>
        <Cluster transform="translate(284 94)" c1={c1} c2={c2} r={r} />
        <Cluster transform="translate(676 94) scale(-1 1)" c1={c1} c2={c2} r={r} />
        <Cluster transform="translate(284 406) scale(1 -1)" c1={c1} c2={c2} r={r} />
        <Cluster transform="translate(676 406) scale(-1 -1)" c1={c1} c2={c2} r={r} />
      </g>

      {/* Seating */}
      <g style={show(seating === "traditional")}>
        <rect x="400" y="372" width="160" height="34" rx="8" fill={pal.main} stroke={pal.accent} strokeWidth="3" />
        <circle cx="404" cy="378" r="15" fill={pal.accent} />
        <circle cx="556" cy="378" r="15" fill={pal.accent} />
        <rect x="400" y="406" width="160" height="8" fill="#C9B79F" />
      </g>
      <g style={show(seating === "sofa" || seating === "custom")}>
        <path d="M395 390 L395 330 Q395 300 425 300 L535 300 Q565 300 565 330 L565 390 Z" fill={pal.main} stroke={sofaStroke} strokeWidth="4" />
        <rect x="385" y="362" width="190" height="40" rx="10" fill={pal.main} stroke={sofaStroke} strokeWidth="4" />
        <line x1="400" y1="402" x2="400" y2="420" stroke="#8C7A64" strokeWidth="4" />
        <line x1="560" y1="402" x2="560" y2="420" stroke="#8C7A64" strokeWidth="4" />
      </g>
      <g style={show(seating === "chairs")} stroke={pal.accent} strokeWidth="3">
        {[414, 496].map((x) => (
          <g key={x}>
            <rect x={x} y="312" width="50" height="62" rx="22" fill={pal.main} />
            <rect x={x - 6} y="368" width="62" height="16" rx="4" fill={pal.main} />
            <line x1={x} y1="384" x2={x} y2="420" />
            <line x1={x + 50} y1="384" x2={x + 50} y2="420" />
          </g>
        ))}
      </g>

      {/* Table decor */}
      <g style={show(has("table"))}>
        <rect x="621" y="368" width="8" height="52" fill="#8C7A64" />
        <ellipse cx="625" cy="368" rx="34" ry="8" fill="#FFFDF9" stroke="#C9B79F" strokeWidth="2" />
        <rect x="617" y="340" width="16" height="26" rx="4" fill="#B79A68" />
        <circle cx="618" cy="334" r="9" fill={c1} />
        <circle cx="633" cy="330" r="8" fill={c2} />
      </g>

      {/* Welcome board */}
      <g style={show(has("welcome"))}>
        <line x1="80" y1="430" x2="100" y2="250" stroke="#8C7A64" strokeWidth="4" />
        <line x1="140" y1="430" x2="120" y2="250" stroke="#8C7A64" strokeWidth="4" />
        <rect x="50" y="236" width="120" height="140" fill="#FFFDF9" stroke={pal.accent} strokeWidth="3" />
        <text x="110" y="300" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontSize="26" fontStyle="italic" fill="#242321">
          Welcome
        </text>
        <text x="110" y="328" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fill="#5C5750">
          [NAMES]
        </text>
        <circle cx="54" cy="240" r="11" fill={c1} />
        <circle cx="72" cy="236" r="8" fill={c2} />
      </g>

      {/* Photo booth */}
      <g style={show(has("booth"))}>
        <rect x="718" y="196" width="104" height="206" fill={pal.main} opacity="0.6" />
        <rect x="718" y="196" width="104" height="206" fill="none" stroke="#B79A68" strokeWidth="6" />
        <line x1="740" y1="402" x2="730" y2="430" stroke="#8C7A64" strokeWidth="4" />
        <line x1="800" y1="402" x2="810" y2="430" stroke="#8C7A64" strokeWidth="4" />
        <circle cx="722" cy="200" r="13" fill={c1} />
        <circle cx="742" cy="194" r="9" fill={c2} />
        <text x="770" y="304" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" letterSpacing="2" fill="#5C5750">
          PHOTOS
        </text>
      </g>

      {/* Decorative swing */}
      <g style={show(has("swing"))}>
        <line x1="855" y1="0" x2="855" y2="330" stroke="#8C7A64" strokeWidth="3" />
        <line x1="915" y1="0" x2="915" y2="330" stroke="#8C7A64" strokeWidth="3" />
        <g strokeLinecap="round" strokeDasharray="0.1 14" strokeWidth="10">
          <line x1="855" y1="10" x2="855" y2="320" stroke={c1} />
          <line x1="915" y1="10" x2="915" y2="320" stroke={c2} />
        </g>
        <rect x="843" y="330" width="84" height="16" rx="4" fill={pal.main} stroke={pal.accent} strokeWidth="3" />
      </g>

      {/* Entrance pillars */}
      <g style={show(has("entrance"))}>
        <rect x="0" y="150" width="22" height="280" fill={pal.main} stroke={pal.accent} strokeWidth="2" />
        <rect x="938" y="150" width="22" height="280" fill={pal.main} stroke={pal.accent} strokeWidth="2" />
        <circle cx="11" cy="146" r="16" fill={c1} />
        <circle cx="949" cy="146" r="16" fill={c1} />
        <circle cx="11" cy="122" r="10" fill={c2} />
        <circle cx="949" cy="122" r="10" fill={c2} />
      </g>

      {/* Lighting */}
      <g style={show(lighting === "fairy")} fill="none">
        <path d="M0 30 Q240 100 480 30 Q720 100 960 30" stroke="#C9B79F" strokeWidth="1" />
        <path d="M0 30 Q240 100 480 30 Q720 100 960 30" stroke="#F2C45A" strokeWidth="6" strokeLinecap="round" strokeDasharray="0.1 18" />
        <path d="M290 118 Q480 168 670 118" stroke="#F2C45A" strokeWidth="5" strokeLinecap="round" strokeDasharray="0.1 16" />
      </g>
      <g style={show(lighting === "hanging")} stroke="#8C7A64" strokeWidth="1.5">
        {[
          [120, 110],
          [180, 78],
          [230, 56],
          [730, 56],
          [780, 78],
          [840, 110],
        ].map(([x, y]) => (
          <g key={x}>
            <line x1={x} y1="0" x2={x} y2={y} />
            <circle cx={x} cy={y + 8} r="9" fill="#F2C45A" />
          </g>
        ))}
      </g>
    </svg>
  );
}
