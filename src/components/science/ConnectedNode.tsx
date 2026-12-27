"use client";

export interface ConnectedNodeProps {
  id: string;
  label: string;
  /** Optional secondary role / biological category cue */
  sublabel?: string;
  /** Percentage coordinate within a relative overlay container */
  xPct: number;
  yPct: number;
  color?: string;
  active?: boolean;
  dimmed?: boolean;
  tone?: "dark" | "light";
  onSelect: (id: string) => void;
  onHoverChange?: (id: string | null) => void;
}

/**
 * Unclipped, freeflow interactive node anchored dead-center at (xPct%, yPct%)
 * with a sleek frosted backdrop pill behind the label so names remain
 * readable against any underlying illustration, stem, or arrow.
 */
export function ConnectedNode({
  id,
  label,
  sublabel,
  xPct,
  yPct,
  color = "#8ba77a",
  active = false,
  dimmed = false,
  tone = "dark",
  onSelect,
  onHoverChange,
}: ConnectedNodeProps) {
  const isDark = tone === "dark";

  return (
    <button
      type="button"
      onClick={() => onSelect(id)}
      onMouseEnter={() => onHoverChange?.(id)}
      onMouseLeave={() => onHoverChange?.(null)}
      onFocus={() => onHoverChange?.(id)}
      onBlur={() => onHoverChange?.(null)}
      aria-pressed={active}
      style={{
        left: `${xPct}%`,
        top: `${yPct}%`,
        opacity: dimmed ? 0.3 : 1,
      }}
      className="group absolute z-20 h-7 w-7 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-botanical-cream"
    >
      <span
        className="mx-auto flex h-4.5 w-4.5 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-125"
        style={{
          backgroundColor: color,
          boxShadow: active
            ? `0 0 0 5px rgba(243,242,231,0.34), 0 0 18px ${color}`
            : `0 0 0 2.5px ${isDark ? "rgba(8,25,18,0.92)" : "rgba(243,242,231,0.95)"}, 0 2px 10px rgba(0,0,0,0.45)`,
          transform: active ? "scale(1.26)" : undefined,
        }}
      >
        {active && (
          <span className="h-1.5 w-1.5 rounded-full bg-botanical-forest" />
        )}
      </span>

      <span
        className={`pointer-events-none absolute top-[106%] left-1/2 flex -translate-x-1/2 flex-col items-center rounded-md px-2 py-0.5 shadow-sm backdrop-blur-sm transition-colors ${
          isDark
            ? active
              ? "border border-[#ffd166]/65 bg-[#081912]/88"
              : "border border-botanical-sage/28 bg-[#081912]/74 group-hover:border-botanical-cream/55 group-hover:bg-[#081912]/88"
            : active
              ? "border border-botanical-forest/55 bg-[#f3f2e7]/92"
              : "border border-botanical-fern/22 bg-[#f3f2e7]/80"
        }`}
      >
        <span
          className={`block whitespace-nowrap text-[0.74rem] leading-tight ${
            active
              ? isDark
                ? "font-semibold text-[#ffd166]"
                : "font-semibold text-botanical-forest"
              : isDark
                ? "font-medium text-botanical-cream group-hover:text-white"
                : "font-medium text-botanical-forest"
          }`}
        >
          {label}
        </span>

        {sublabel && (
          <span
            className={`block whitespace-nowrap font-mono text-[0.55rem] tracking-[0.1em] uppercase ${
              isDark ? "text-botanical-sage/90" : "text-botanical-fern/90"
            }`}
          >
            {sublabel}
          </span>
        )}
      </span>
    </button>
  );
}