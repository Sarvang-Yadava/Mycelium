"use client";

export interface AnimatedParticleProps {
  /** SVG path string the particles travel along */
  path: string;
  count?: number;
  color?: string;
  radius?: number;
  durationSec?: number;
  paused?: boolean;
  /** Disables motion safely for reduced-motion users */
  reducedMotion?: boolean;
}

/**
 * Scientific particle stream (water droplets, ions, photons, CO2, O2, pollen)
 * moving along an exact SVG pathway via native <animateMotion>.
 */
export function AnimatedParticle({
  path,
  count = 4,
  color = "#9bd6e6",
  radius = 4,
  durationSec = 3.2,
  paused = false,
  reducedMotion = false,
}: AnimatedParticleProps) {
  if (reducedMotion || paused) {
    return null;
  }

  return (
    <g aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const begin = `${((i * durationSec) / count).toFixed(2)}s`;
        return (
          <circle key={i} r={radius} fill={color} opacity="0.9">
            <animateMotion
              dur={`${durationSec}s`}
              begin={begin}
              repeatCount="indefinite"
              path={path}
            />
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              keyTimes="0;0.14;0.84;1"
              dur={`${durationSec}s`}
              begin={begin}
              repeatCount="indefinite"
            />
          </circle>
        );
      })}
    </g>
  );
}