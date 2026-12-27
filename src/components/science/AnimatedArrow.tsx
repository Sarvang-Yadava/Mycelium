"use client";

export interface AnimatedArrowProps {
  /** Unique marker id scoped per arrow or color group */
  id: string;
  /** SVG path string (ideally a smooth quadratic/cubic Bezier curve) */
  d: string;
  color?: string;
  strokeWidth?: number;
  dashed?: boolean;
  /** Renders a soft halo behind the arrow for contrast against textured scenes */
  glow?: boolean;
  /** Draws an animated dash pulse moving from start to end (respects reduced motion) */
  flowPulse?: boolean;
  highlighted?: boolean;
  dimmed?: boolean;
  /** Optional inline caption placed cleanly at (labelX, labelY) */
  label?: string;
  labelX?: number;
  labelY?: number;
  labelColor?: string;
}

/**
 * Reusable directional SVG arrow for scientific pathways.
 * Pair inside an <svg> container; handles arrowheads, optional glow halo,
 * indirect dashed lines, and reduced-motion-safe traveling flow pulses.
 */
export function AnimatedArrow({
  id,
  d,
  color = "#8de06e",
  strokeWidth = 3.2,
  dashed = false,
  glow = true,
  flowPulse = true,
  highlighted = false,
  dimmed = false,
  label,
  labelX,
  labelY,
  labelColor = "#f3f2e7",
}: AnimatedArrowProps) {
  const markerId = `sci-arrow-${id}`;
  const opacity = dimmed ? 0.16 : highlighted ? 1 : 0.85;
  const width = highlighted ? strokeWidth + 1.6 : strokeWidth;

  return (
    <g
      style={{
        opacity,
        transition: "opacity 240ms ease",
      }}
    >
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 12 12"
          refX="9"
          refY="6"
          markerWidth={highlighted ? "7.5" : "6.5"}
          markerHeight={highlighted ? "7.5" : "6.5"}
          orient="auto-start-reverse"
        >
          <path d="M 1 1 L 11 6 L 1 11 z" fill={color} />
        </marker>
      </defs>

      {glow && (
        <path
          d={d}
          fill="none"
          stroke={color}
          strokeOpacity={highlighted ? 0.34 : 0.14}
          strokeWidth={width * 2.5}
          strokeLinecap="round"
        />
      )}

      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeDasharray={dashed ? "8 6" : undefined}
        strokeLinecap="round"
        markerEnd={`url(#${markerId})`}
      />

      {flowPulse && (
        <path
          d={d}
          fill="none"
          stroke="#f3f2e7"
          strokeOpacity={highlighted ? 0.9 : 0.38}
          strokeWidth={highlighted ? 2 : 1.3}
          strokeLinecap="round"
          className={highlighted ? "eco-flow-pulse" : "eco-flow-pulse--slow"}
        />
      )}

      {label && labelX !== undefined && labelY !== undefined && (
        <text
          x={labelX}
          y={labelY}
          textAnchor="middle"
          fill={labelColor}
          fontSize="11"
          fontFamily="IBM Plex Mono, monospace"
          style={{
            paintOrder: "stroke",
            stroke: "rgba(9, 25, 19, 0.92)",
            strokeWidth: "4px",
            strokeLinejoin: "round",
          }}
        >
          {label}
        </text>
      )}
    </g>
  );
}