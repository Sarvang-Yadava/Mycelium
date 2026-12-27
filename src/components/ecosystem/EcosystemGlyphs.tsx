"use client";

export interface EcosystemGlyphProps {
  id: string;
  color?: string;
  size?: number;
  className?: string;
}

/**
 * Recognizable organic botanical & wildlife SVG silhouettes for the 16
 * temperate-ecosystem species — replacing flat generic circles and rectangles.
 */
export function EcosystemGlyph({
  id,
  color = "#8ba77a",
  size = 44,
  className = "",
}: EcosystemGlyphProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {id === "oak" && (
        <>
          <path d="M24 42 C24 34 22 28 24 22 M22 36 L16 32 M25 32 L32 28" stroke="#6b5038" strokeWidth="4" strokeLinecap="round" />
          <path d="M12 24 C8 18 14 10 21 12 C23 6 33 7 35 14 C42 15 43 24 36 27 C33 31 18 31 12 24 Z" fill={color} stroke="#102d23" strokeWidth="1.2" />
          <circle cx="19" cy="17" r="3" fill="#9bc982" fillOpacity="0.45" />
          <circle cx="31" cy="18" r="2.6" fill="#9bc982" fillOpacity="0.38" />
        </>
      )}

      {id === "shrub" && (
        <>
          <path d="M24 40 L20 28 M24 40 L28 27" stroke="#5b4632" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M9 31 C7 22 16 16 23 19 C28 13 39 17 39 27 C42 33 35 38 24 37 C14 38 9 35 9 31 Z" fill={color} stroke="#102d23" strokeWidth="1.1" />
          <circle cx="16" cy="25" r="2.2" fill="#d97d6a" />
          <circle cx="29" cy="22" r="2.2" fill="#e8b892" />
          <circle cx="33" cy="30" r="2" fill="#d97d6a" />
        </>
      )}

      {id === "grass" && (
        <path
          d="M24 42 C22 30 16 20 10 14 M24 42 C24 28 24 18 22 8 M24 42 C28 28 32 19 38 13 M18 42 C16 33 12 28 8 26 M30 42 C32 32 36 28 40 26"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
        />
      )}

      {id === "wildflower" && (
        <>
          <path d="M24 43 C23 34 25 27 24 20" stroke="#6aa65f" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M24 34 C18 32 16 28 14 26 M24 31 C30 29 32 25 34 24" stroke="#6aa65f" strokeWidth="2" strokeLinecap="round" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="24"
              cy="12"
              rx="3.4"
              ry="6"
              fill={color}
              stroke="#102d23"
              strokeWidth="0.8"
              transform={`rotate(${deg} 24 19)`}
            />
          ))}
          <circle cx="24" cy="19" r="3.6" fill="#6b4523" />
        </>
      )}

      {id === "pondweed" && (
        <>
          <path d="M16 44 C14 30 12 20 10 10 M24 44 C25 28 25 18 24 8 M32 44 C34 30 37 22 39 13" stroke={color} strokeWidth="2.6" strokeLinecap="round" />
          <rect x="21.4" y="13" width="5.2" height="12" rx="2.6" fill="#5e3f24" />
          <rect x="34.2" y="19" width="4.4" height="9" rx="2.2" fill="#5e3f24" />
        </>
      )}

      {id === "grasshopper" && (
        <>
          <path d="M10 28 C16 24 28 24 36 28" stroke={color} strokeWidth="5.2" strokeLinecap="round" />
          <circle cx="36" cy="24" r="3.5" fill={color} />
          <path d="M38 22 L43 16 M37 21 L40 14" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
          <path d="M22 25 L14 15 L10 34 M28 27 L31 35 M20 27 L22 35" stroke="#d5e0c8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}

      {id === "rabbit" && (
        <>
          <circle cx="13" cy="30" r="3.5" fill="#f3f2e7" />
          <ellipse cx="23" cy="30" rx="10" ry="7.2" fill={color} />
          <circle cx="33" cy="22" r="5.5" fill={color} />
          <path d="M31 18 C29 10 31 6 33 7 C35 8 34 14 34 18 M35 19 C36 11 39 8 40 9 C41 10 39 16 37 20" fill={color} stroke="#102d23" strokeWidth="0.9" />
          <circle cx="35" cy="21" r="1.2" fill="#102d23" />
          <ellipse cx="26" cy="37" rx="5.5" ry="2.4" fill={color} />
        </>
      )}

      {id === "deer" && (
        <>
          <path d="M14 26 C18 22 30 22 32 26 L34 39 M29 27 L28 39 M17 27 L16 39 M20 28 L20 39" stroke={color} strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="23" cy="25" rx="9" ry="5" fill={color} />
          <path d="M30 23 L35 14" stroke={color} strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="37" cy="14" rx="4.5" ry="3" fill={color} />
          <path d="M35 11 L32 4 M32 7 L29 6 M37 11 L40 4 M40 7 L43 6" stroke="#d5c7ab" strokeWidth="1.4" strokeLinecap="round" />
        </>
      )}

      {id === "frog" && (
        <>
          <ellipse cx="25" cy="29" rx="10" ry="7" fill={color} />
          <circle cx="32" cy="22" r="3" fill={color} />
          <circle cx="33" cy="21.5" r="1.3" fill="#102d23" />
          <path d="M18 32 C10 32 8 38 16 39 M30 33 L35 39" stroke={color} strokeWidth="3" strokeLinecap="round" />
        </>
      )}

      {id === "songbird" && (
        <>
          <path d="M14 28 L6 34 L12 36" fill={color} />
          <ellipse cx="24" cy="25" rx="9.5" ry="6.5" fill={color} transform="rotate(-12 24 25)" />
          <circle cx="32" cy="18" r="5" fill={color} />
          <path d="M37 17 L43 19 L37 21 Z" fill="#f5eab8" />
          <circle cx="33.5" cy="17" r="1.1" fill="#102d23" />
          <path d="M23 31 L21 38 M27 30 L28 38" stroke="#f3f2e7" strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}

      {id === "fox" && (
        <>
          <path d="M13 28 C6 24 4 30 9 35 C12 37 16 33 17 30" fill={color} />
          <circle cx="7" cy="27" r="2.2" fill="#f3f2e7" />
          <ellipse cx="24" cy="26" rx="9.5" ry="5.5" fill={color} />
          <path d="M18 30 L17 40 M22 30 L22 40 M28 29 L28 40 M31 29 L33 40" stroke={color} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M31 22 L37 14 L42 20 L35 23 Z" fill={color} />
          <path d="M34 15 L35 9 L38 14 M38 15 L41 10 L41 17" fill={color} />
          <circle cx="42" cy="20" r="1.4" fill="#102d23" />
        </>
      )}

      {id === "hawk" && (
        <>
          <path d="M4 20 C12 12 20 14 24 22 C28 14 36 12 44 20 C36 22 30 24 24 30 C18 24 12 22 4 20 Z" fill={color} stroke="#102d23" strokeWidth="1" />
          <path d="M20 28 L17 37 L24 34 L31 37 L28 28 Z" fill={color} />
          <circle cx="24" cy="18" r="3" fill="#f5eab8" />
        </>
      )}

      {id === "bee" && (
        <>
          <ellipse cx="18" cy="15" rx="7" ry="4.5" fill="#f3f2e7" fillOpacity="0.85" transform="rotate(-24 18 15)" />
          <ellipse cx="30" cy="15" rx="7" ry="4.5" fill="#f3f2e7" fillOpacity="0.85" transform="rotate(24 30 15)" />
          <ellipse cx="24" cy="26" rx="11" ry="7.5" fill={color} stroke="#102d23" strokeWidth="1.2" />
          <line x1="20" y1="19" x2="20" y2="33" stroke="#102d23" strokeWidth="2.8" />
          <line x1="27" y1="18.8" x2="27" y2="33.2" stroke="#102d23" strokeWidth="2.8" />
        </>
      )}

      {id === "butterfly" && (
        <>
          <path d="M24 24 C15 10 3 13 8 25 C10 32 18 35 24 28 Z" fill={color} stroke="#102d23" strokeWidth="1" />
          <path d="M24 24 C33 10 45 13 40 25 C38 32 30 35 24 28 Z" fill={color} stroke="#102d23" strokeWidth="1" />
          <line x1="24" y1="17" x2="24" y2="35" stroke="#102d23" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M23 17 L18 10 M25 17 L30 10" stroke="#f3f2e7" strokeWidth="1.1" strokeLinecap="round" />
        </>
      )}

      {id === "fungi" && (
        <>
          <path d="M24 24 L24 36" stroke="#dfd2b8" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M11 25 C11 12 37 12 37 25 Z" fill={color} stroke="#6f5f47" strokeWidth="1.2" />
          <path d="M18 36 C12 40 8 42 5 45 M24 36 C24 41 26 43 29 46 M29 36 C35 39 39 42 43 44" stroke="#e6dcc6" strokeWidth="1.4" strokeLinecap="round" />
        </>
      )}

      {id === "earthworm" && (
        <>
          <path d="M6 31 C13 19 21 20 25 27 C29 34 37 33 43 22" stroke={color} strokeWidth="6.5" strokeLinecap="round" />
          <path d="M6 31 C13 19 21 20 25 27 C29 34 37 33 43 22" stroke="#f3d2c6" strokeWidth="1.1" strokeDasharray="2.5 4.5" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}