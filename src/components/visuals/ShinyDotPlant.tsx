"use client";

import { useState } from "react";
import { motion } from "motion/react";

interface DotSpec {
  id: number;
  /** Compact soft plant silhouette coordinates (within 84 × 56 box) */
  plantX: number;
  plantY: number;
  /** Gentle organic scatter offset on hover */
  deformX: number;
  deformY: number;
  /** Crisp rectangle perimeter coordinates (reforms into the chat bubble!) */
  rectX: number;
  rectY: number;
  size: number;
  color: string;
}

const COMPACT_PLANT_POINTS: Array<[number, number, string, number]> = [
  // Delicate root wisps
  [34, 46, "#eadca6", 1.8], [42, 48, "#b8f2b0", 1.8], [50, 46, "#eadca6", 1.8],
  // Soft central stem
  [42, 41, "#a7e6a0", 2.1], [42, 35, "#bcefb5", 2.1], [42, 29, "#ccf7c6", 2.1],
  [42, 23, "#bcefb5", 2.0], [42, 17, "#d8f9d3", 2.0],
  // Left leaf curve
  [36, 33, "#9fe298", 1.9], [30, 29, "#b8f2b0", 2.1], [24, 26, "#eafce8", 2.0],
  [31, 33, "#8bd683", 1.8],
  // Right leaf curve
  [48, 29, "#9fe298", 1.9], [54, 25, "#b8f2b0", 2.1], [60, 22, "#eafce8", 2.0],
  [52, 30, "#8bd683", 1.8],
  // Soft glowing crown bud
  [42, 10, "#f2e5b4", 2.8], [37, 13, "#ffffff", 1.9], [47, 13, "#ffffff", 1.9],
  [39, 17, "#ccf7c6", 1.7], [45, 17, "#ccf7c6", 1.7],
  // Subtle airy motes
  [20, 17, "#f2e5b4", 1.5], [64, 15, "#b8f2b0", 1.5], [42, 5, "#ffffff", 1.5],
];

const DOTS: DotSpec[] = COMPACT_PLANT_POINTS.map(([px, py, color, size], i) => {
  // Compact rectangle perimeter inside 84 × 56
  const rx0 = 6;
  const ry0 = 6;
  const rw = 72;
  const rh = 44;
  const perim = 2 * (rw + rh);
  const d = (i / COMPACT_PLANT_POINTS.length) * perim;

  let rectX = rx0;
  let rectY = ry0;
  if (d < rw) {
    rectX = rx0 + d;
    rectY = ry0;
  } else if (d < rw + rh) {
    rectX = rx0 + rw;
    rectY = ry0 + (d - rw);
  } else if (d < 2 * rw + rh) {
    rectX = rx0 + rw - (d - (rw + rh));
    rectY = ry0 + rh;
  } else {
    rectX = rx0;
    rectY = ry0 + rh - (d - (2 * rw + rh));
  }

  const angle = Math.sin(i * 11.3 + 0.9) * Math.PI * 2;
  const dist = 7 + ((i * 13) % 10);
  return {
    id: i,
    plantX: px,
    plantY: py,
    deformX: Math.cos(angle) * dist,
    deformY: Math.sin(angle) * dist * 0.8,
    rectX,
    rectY,
    size,
    color,
  };
});

interface ShinyDotPlantProps {
  question: string;
  summary: string;
  sourceBadge?: string;
  reforming: boolean;
  onRestore: () => void;
}

/**
 * Per-question collapsed chat row:
 * - Soft, airy miniature plant of glowing dots anchored on the LEFT side
 * - Concise question title & 1-line summary beside it to save vertical scroll space
 * - Hover gently deforms the soft dot plant around the cursor
 * - Click snaps every dot cleanly into a soft glowing rectangle, then reopens that Q&A!
 */
export function ShinyDotPlant({
  question,
  summary,
  sourceBadge,
  reforming,
  onRestore,
}: ShinyDotPlantProps) {
  const [hovered, setHovered] = useState(false);
  const [pointerShift, setPointerShift] = useState({ x: 0, y: 0 });

  return (
    <button
      type="button"
      onClick={onRestore}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setPointerShift({ x: 0, y: 0 });
      }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = Math.max(-1, Math.min(1, (e.clientX - (rect.left + 44)) / 44));
        const ny = Math.max(-1, Math.min(1, (e.clientY - (rect.top + rect.height / 2)) / 28));
        setPointerShift({ x: nx * 6, y: ny * 5 });
      }}
      aria-label={`Restore hidden chat: ${question}`}
      className="group relative flex w-full cursor-pointer items-center gap-3 rounded-[18px] bg-white/[0.045] px-2.5 py-2 text-left transition-colors hover:bg-white/[0.09] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8f2b0]"
    >
      {/* Left-aligned soft dotted plant */}
      <div className="relative h-[56px] w-[84px] shrink-0">
        {/* Soft rectangle glow illuminating when dots snap into rectangle */}
        <motion.div
          aria-hidden="true"
          animate={
            reforming
              ? { opacity: [0, 0.35, 0.8], scale: [0.9, 1, 1.04] }
              : { opacity: 0, scale: 0.9 }
          }
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute top-[6px] left-[6px] h-[44px] w-[72px] rounded-[8px] bg-[linear-gradient(155deg,rgba(184,242,176,0.34)_0%,rgba(20,44,30,0.4)_100%)] shadow-[0_0_18px_rgba(184,242,176,0.32)]"
        />

        {/* Delicate faint stem wash behind resting dots */}
        <motion.svg
          viewBox="0 0 84 56"
          aria-hidden="true"
          animate={{ opacity: reforming ? 0 : hovered ? 0.1 : 0.28 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
        >
          <path
            d="M42,45 Q42,29 42,14 M42,35 Q33,30 24,26 M42,32 Q51,27 60,22"
            stroke="#ccf7c6"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </motion.svg>

        {/* Soft twinkling plant dots */}
        {DOTS.map((dot) => {
          const targetX = reforming
            ? dot.rectX
            : hovered
              ? dot.plantX + dot.deformX + pointerShift.x * ((dot.id % 3) * 0.35 + 0.4)
              : dot.plantX;
          const targetY = reforming
            ? dot.rectY
            : hovered
              ? dot.plantY + dot.deformY + pointerShift.y * ((dot.id % 2) * 0.4 + 0.4)
              : dot.plantY;

          return (
            <motion.span
              key={dot.id}
              animate={{
                left: `${targetX}px`,
                top: `${targetY}px`,
                scale: reforming ? 1.15 : hovered ? [0.95, 1.25, 0.9] : [0.85, 1.12, 0.85],
                opacity: reforming ? 0.95 : hovered ? 0.88 : [0.46, 0.82, 0.46],
              }}
              transition={
                reforming
                  ? { duration: 0.34, delay: dot.id * 0.006, ease: [0.22, 1, 0.36, 1] }
                  : hovered
                    ? { type: "spring", stiffness: 190, damping: 13 }
                    : {
                        duration: 2.6 + (dot.id % 5) * 0.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }
              }
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                width: `${dot.size * 1.45}px`,
                height: `${dot.size * 1.45}px`,
                backgroundColor: dot.color,
                boxShadow: `0 0 ${dot.size * 2.1}px rgba(184,242,176,0.52)`,
              }}
            />
          );
        })}
      </div>

      {/* Right side: Concise question + summary of hidden reply */}
      <div className="min-w-0 flex-1 pr-1">
        <div className="flex items-baseline justify-between gap-2">
          <p className="truncate font-serif text-[0.98rem] text-white group-hover:text-[#ccf7c6]">
            {question}
          </p>
          {sourceBadge && (
            <span className="shrink-0 font-sans text-[0.66rem] text-[#b8f2b0]/85 uppercase">
              {reforming ? "Opening..." : sourceBadge}
            </span>
          )}
        </div>
        <p className="mt-0.5 line-clamp-2 font-sans text-[0.76rem] leading-snug text-white/65">
          {reforming ? "Reforming conversation bubble..." : summary}
        </p>
      </div>
    </button>
  );
}
