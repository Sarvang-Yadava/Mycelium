"use client";

import { motion } from "motion/react";

interface ParticleSpec {
  id: number;
  kind: "leaf" | "spore" | "dot";
  angleDeg: number;
  radius: number;
  spin: number;
  size: number;
  color: string;
  duration: number;
  delay: number;
}

const PARTICLES: ParticleSpec[] = [
  { id: 0, kind: "leaf", angleDeg: 18, radius: 112, spin: 140, size: 11, color: "#8ba77a", duration: 1.15, delay: 0.02 },
  { id: 1, kind: "spore", angleDeg: 52, radius: 94, spin: -95, size: 7, color: "#d5e0c8", duration: 1.0, delay: 0.05 },
  { id: 2, kind: "dot", angleDeg: 84, radius: 126, spin: 0, size: 5, color: "#f3f2e7", duration: 1.05, delay: 0.0 },
  { id: 3, kind: "leaf", angleDeg: 124, radius: 108, spin: 125, size: 10, color: "#477653", duration: 1.2, delay: 0.04 },
  { id: 4, kind: "spore", angleDeg: 158, radius: 118, spin: 85, size: 7, color: "#f3f2e7", duration: 1.1, delay: 0.08 },
  { id: 5, kind: "dot", angleDeg: 194, radius: 96, spin: 0, size: 4.5, color: "#8ba77a", duration: 0.95, delay: 0.03 },
  { id: 6, kind: "leaf", angleDeg: 226, radius: 122, spin: -135, size: 10.5, color: "#d5e0c8", duration: 1.18, delay: 0.06 },
  { id: 7, kind: "spore", angleDeg: 262, radius: 102, spin: 110, size: 6.5, color: "#8ba77a", duration: 1.05, delay: 0.01 },
  { id: 8, kind: "dot", angleDeg: 292, radius: 114, spin: 0, size: 5, color: "#d5e0c8", duration: 1.0, delay: 0.07 },
  { id: 9, kind: "leaf", angleDeg: 322, radius: 100, spin: 105, size: 9.5, color: "#477653", duration: 1.12, delay: 0.04 },
  { id: 10, kind: "spore", angleDeg: 348, radius: 128, spin: -80, size: 6, color: "#f3f2e7", duration: 1.22, delay: 0.09 },
  { id: 11, kind: "dot", angleDeg: 110, radius: 84, spin: 0, size: 4, color: "#d5e0c8", duration: 0.92, delay: 0.05 },
];

interface AtlasParticleBurstProps {
  burstKey: string | number;
  reducedMotion?: boolean;
}

/**
 * Controlled spiral orbital release of tiny leaves, spores, and botanical motes
 * emitted when an Atlas array square emerges. Low particle count, short-lived,
 * disabled smoothly under prefers-reduced-motion.
 */
export function AtlasParticleBurst({
  burstKey,
  reducedMotion = false,
}: AtlasParticleBurstProps) {
  if (reducedMotion) return null;

  return (
    <div
      key={burstKey}
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
    >
      {/* Expanding subtle botanical ring pulse */}
      <motion.span
        initial={{ scale: 0.45, opacity: 0.6 }}
        animate={{ scale: 2.35, opacity: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="block h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-botanical-moss/70"
      />

      {PARTICLES.map((p) => {
        const rad1 = ((p.angleDeg - 28) * Math.PI) / 180;
        const rad2 = ((p.angleDeg + 34) * Math.PI) / 180;
        const midR = p.radius * 0.56;
        const xMid = Math.cos(rad1) * midR;
        const yMid = Math.sin(rad1) * midR;
        const xEnd = Math.cos(rad2) * p.radius;
        const yEnd = Math.sin(rad2) * p.radius;

        return (
          <motion.span
            key={p.id}
            initial={{ x: 0, y: 0, scale: 0.3, opacity: 0, rotate: 0 }}
            animate={{
              x: [0, xMid, xEnd],
              y: [0, yMid, yEnd],
              scale: [0.3, 1.05, 0.4],
              opacity: [0, 0.92, 0],
              rotate: [0, p.spin * 0.55, p.spin],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2"
          >
            {p.kind === "leaf" ? (
              <svg width={p.size} height={p.size} viewBox="0 0 14 14" fill="none">
                <path
                  d="M2 12 C2 5 6 2 12 2 C12 8 9 12 2 12 Z"
                  fill={p.color}
                  fillOpacity="0.92"
                />
              </svg>
            ) : p.kind === "spore" ? (
              <span
                className="block rounded-full border border-botanical-forest/30"
                style={{
                  width: p.size,
                  height: p.size * 0.78,
                  backgroundColor: p.color,
                }}
              />
            ) : (
              <span
                className="block rounded-full"
                style={{
                  width: p.size,
                  height: p.size,
                  backgroundColor: p.color,
                }}
              />
            )}
          </motion.span>
        );
      })}
    </div>
  );
}
