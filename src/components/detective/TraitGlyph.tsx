import type { TraitOption } from "@/data/plantDetective";

/**
 * Crisp miniature botanical SVG silhouettes for Plant Detective trait selection —
 * replaces generic text-only dropdowns with recognizable visual morphology.
 */
export function TraitGlyph({
  glyph,
  active = false,
}: {
  glyph: TraitOption["glyph"];
  active?: boolean;
}) {
  const stroke = active ? "#0a1c14" : "#b8f2b0";
  const fill = active ? "rgba(10,28,20,0.22)" : "rgba(184,242,176,0.2)";

  return (
    <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" fill="none" aria-hidden="true">
      {glyph === "fan" ? (
        <>
          <path d="M20,33 L20,25 C12,24 6,16 10,9 C15,12 18,14 20,16 C22,14 25,12 30,9 C34,16 28,24 20,25" stroke={stroke} strokeWidth="1.6" fill={fill} strokeLinejoin="round" />
          <path d="M20,25 L14,13 M20,25 L20,16 M20,25 L26,13" stroke={stroke} strokeWidth="1" />
        </>
      ) : glyph === "dissected" ? (
        <>
          <path d="M20,34 L20,7" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          {[12, 18, 24].map((y) => (
            <g key={y}>
              <path d={`M20,${y} L10,${y - 4} M20,${y} L30,${y - 4}`} stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
              <circle cx="10" cy={y - 4} r="1.8" fill={stroke} />
              <circle cx="30" cy={y - 4} r="1.8" fill={stroke} />
            </g>
          ))}
        </>
      ) : glyph === "needle" ? (
        <>
          <path d="M20,33 L20,18 M20,22 L10,10 M20,22 L15,8 M20,22 L20,7 M20,22 L25,8 M20,22 L30,10" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
        </>
      ) : glyph === "strap" ? (
        <path d="M12,34 C12,22 22,16 28,7 C24,18 20,26 20,34 Z" stroke={stroke} strokeWidth="1.5" fill={fill} />
      ) : glyph === "lobed-trap" ? (
        <>
          <path d="M20,34 L20,23" stroke={stroke} strokeWidth="1.6" />
          <path d="M20,23 C10,23 7,12 14,9 C18,14 20,18 20,23 Z" stroke={stroke} strokeWidth="1.5" fill={fill} />
          <path d="M20,23 C30,23 33,12 26,9 C22,14 20,18 20,23 Z" stroke={stroke} strokeWidth="1.5" fill={fill} />
        </>
      ) : glyph === "dichotomous" ? (
        <path d="M20,34 L20,24 L12,15 M20,24 L28,15 M12,15 L8,9 M12,15 L16,9 M28,15 L24,9 M28,15 L32,9" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
      ) : glyph === "parallel" ? (
        <>
          <rect x="12" y="7" width="16" height="26" rx="8" stroke={stroke} strokeWidth="1.4" fill={fill} />
          <path d="M16,9 L16,31 M20,7 L20,33 M24,9 L24,31" stroke={stroke} strokeWidth="1" />
        </>
      ) : glyph === "netted" ? (
        <>
          <path d="M20,33 C10,27 10,13 20,7 C30,13 30,27 20,33 Z" stroke={stroke} strokeWidth="1.4" fill={fill} />
          <path d="M20,32 L20,9 M20,22 L13,18 M20,22 L27,18 M20,16 L15,13 M20,16 L25,13" stroke={stroke} strokeWidth="1" />
        </>
      ) : glyph === "alternate" ? (
        <>
          <path d="M20,34 L20,6" stroke={stroke} strokeWidth="1.6" />
          <ellipse cx="14" cy="25" rx="6" ry="3" transform="rotate(-24 14 25)" fill={fill} stroke={stroke} strokeWidth="1.2" />
          <ellipse cx="26" cy="18" rx="6" ry="3" transform="rotate(24 26 18)" fill={fill} stroke={stroke} strokeWidth="1.2" />
          <ellipse cx="14" cy="12" rx="6" ry="3" transform="rotate(-24 14 12)" fill={fill} stroke={stroke} strokeWidth="1.2" />
        </>
      ) : glyph === "opposite" ? (
        <>
          <path d="M20,34 L20,6" stroke={stroke} strokeWidth="1.6" />
          <ellipse cx="13" cy="22" rx="6" ry="3" fill={fill} stroke={stroke} strokeWidth="1.2" />
          <ellipse cx="27" cy="22" rx="6" ry="3" fill={fill} stroke={stroke} strokeWidth="1.2" />
          <ellipse cx="13" cy="13" rx="6" ry="3" fill={fill} stroke={stroke} strokeWidth="1.2" />
          <ellipse cx="27" cy="13" rx="6" ry="3" fill={fill} stroke={stroke} strokeWidth="1.2" />
        </>
      ) : glyph === "rosette" ? (
        <>
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse key={deg} cx="20" cy="12" rx="3.4" ry="7.5" transform={`rotate(${deg} 20 20)`} fill={fill} stroke={stroke} strokeWidth="1.2" />
          ))}
          <circle cx="20" cy="20" r="2.2" fill={stroke} />
        </>
      ) : glyph === "true-flower" || glyph === "giant-parasitic" ? (
        <>
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse key={deg} cx="20" cy="11" rx="4.2" ry="6.8" transform={`rotate(${deg} 20 20)`} fill={fill} stroke={stroke} strokeWidth="1.3" />
          ))}
          <circle cx="20" cy="20" r="4" fill={stroke} />
        </>
      ) : glyph === "cone" || glyph === "naked-seed" ? (
        <>
          <path d="M20,7 C13,13 12,26 20,33 C28,26 27,13 20,7 Z" stroke={stroke} strokeWidth="1.5" fill={fill} />
          <path d="M14,16 L26,16 M13,22 L27,22 M16,27 L24,27" stroke={stroke} strokeWidth="1.1" />
        </>
      ) : glyph === "tree" || glyph === "woody-trunk" ? (
        <>
          <rect x="17.5" y="21" width="5" height="12" fill={fill} stroke={stroke} strokeWidth="1.4" />
          <circle cx="20" cy="14" r="9" fill={fill} stroke={stroke} strokeWidth="1.5" />
        </>
      ) : glyph === "desert" ? (
        <>
          <path d="M6,29 Q20,24 34,29" stroke={stroke} strokeWidth="1.5" />
          <circle cx="27" cy="12" r="5" fill={fill} stroke={stroke} strokeWidth="1.4" />
          <path d="M14,27 L14,16 C14,13 18,13 18,16 L18,26" stroke={stroke} strokeWidth="1.5" fill={fill} />
        </>
      ) : glyph === "marine" || glyph === "wetland" ? (
        <>
          <path d="M6,24 Q13,19 20,24 T34,24 M6,30 Q13,25 20,30 T34,30" stroke={stroke} strokeWidth="1.4" />
          <path d="M15,24 C14,16 12,12 10,9 M21,24 C21,15 22,11 23,8 M27,24 C28,17 30,13 31,10" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M20,32 C10,26 10,14 20,8 C30,14 30,26 20,32 Z" stroke={stroke} strokeWidth="1.5" fill={fill} />
          <circle cx="20" cy="20" r="3" fill={stroke} />
        </>
      )}
    </svg>
  );
}
