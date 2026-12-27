"use client";

import { useId, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

interface SpinningWhiteFlowerProps {
  /** Pixel size of the flower square */
  size?: number;
  tone?: "dark" | "light";
  /** Spin direction linked to scrolling (1 = clockwise, -1 = counter-clockwise) */
  direction?: 1 | -1;
  /** Total rotation degrees spanned as the user scrolls past */
  turns?: number;
  className?: string;
}

const PETAL_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

/**
 * Luminous 8-petal overlapping white flower modeled cleanly as a transparent
 * pearlescent SVG (matching the user's reference swirl-petal silhouette without
 * screenshot text or white background box). Spins smoothly on the GPU as the page scrolls.
 */
export function SpinningWhiteFlower({
  size = 56,
  tone = "dark",
  direction = 1,
  turns = 180,
  className = "",
}: SpinningWhiteFlowerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/:/g, "");
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rotate = useTransform(
    scrollYProgress,
    [0, 1],
    [0, direction * turns]
  );

  const isDark = tone === "dark";
  const strokeColor = isDark ? "rgba(243,242,231,0.52)" : "rgba(25,71,53,0.28)";
  const gradStart = isDark ? "rgba(255,254,249,0.88)" : "rgba(255,255,255,0.92)";
  const gradEnd = isDark ? "rgba(213,224,200,0.22)" : "rgba(139,167,122,0.28)";
  const centerFill = isDark ? "rgba(243,242,231,0.38)" : "rgba(71,118,83,0.16)";
  const gradId = `wf-petal-${uid}`;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none relative inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <motion.svg
        viewBox="0 0 120 120"
        className="h-full w-full drop-shadow-[0_4px_14px_rgba(0,0,0,0.14)]"
        style={{ rotate }}
        fill="none"
      >
        <defs>
          <radialGradient id={gradId} cx="48%" cy="32%" r="72%">
            <stop offset="0%" stopColor={gradStart} />
            <stop offset="100%" stopColor={gradEnd} />
          </radialGradient>
        </defs>

        {/* 8 softly overlapping pointed petals arranged in a gentle swirl */}
        <g transform="translate(60, 60)">
          {PETAL_ANGLES.map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <path
                d="M0,2 C-16,-14 -17,-34 -3,-50 C14,-35 16,-15 0,2 Z"
                fill={`url(#${gradId})`}
                stroke={strokeColor}
                strokeWidth="0.95"
                strokeLinejoin="round"
                transform="rotate(8)"
              />
            </g>
          ))}
          <circle cx="0" cy="0" r="6" fill={centerFill} />
        </g>
      </motion.svg>
    </div>
  );
}
