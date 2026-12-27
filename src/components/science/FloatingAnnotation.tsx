"use client";

import { AnimatePresence, motion } from "motion/react";

export interface FloatingAnnotationProps {
  visible: boolean;
  /** Percentage coordinate within a relative scene container */
  xPct: number;
  yPct: number;
  step?: string;
  label: string;
  detail?: string;
  accent?: string;
  align?: "left" | "center" | "right";
}

/**
 * In-scene frosted blurred callout box that keeps explanatory text razor-sharp
 * against bright rays, illustrations, stems, and animated pathways while
 * staying strictly clamped inside the visible scene bounds.
 */
export function FloatingAnnotation({
  visible,
  xPct,
  yPct,
  step,
  label,
  detail,
  accent = "#ffd166",
  align = "center",
}: FloatingAnnotationProps) {
  const safeX = Math.min(82, Math.max(18, xPct));
  const safeY = Math.min(84, Math.max(14, yPct));

  const alignClass =
    align === "left"
      ? "text-left"
      : align === "right"
        ? "text-right"
        : "text-center";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -4, scale: 0.98 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{
            left: `${safeX}%`,
            top: `${safeY}%`,
          }}
          className={`pointer-events-none absolute z-30 w-max max-w-[235px] -translate-x-1/2 -translate-y-1/2 rounded-lg border border-botanical-sage/45 bg-[#081912]/80 px-3 py-2 shadow-[0_10px_28px_rgba(2,10,7,0.62)] backdrop-blur-md ${alignClass}`}
        >
          {step && (
            <span
              className="block font-mono text-[0.6rem] font-semibold tracking-[0.15em] uppercase"
              style={{ color: accent }}
            >
              {step}
            </span>
          )}
          <span className="mt-0.5 block font-serif text-[1.02rem] leading-tight text-[#f8f7ee]">
            {label}
          </span>
          {detail && (
            <span className="mt-1 block text-[0.74rem] leading-snug text-[#d5e0c8]">
              {detail}
            </span>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}