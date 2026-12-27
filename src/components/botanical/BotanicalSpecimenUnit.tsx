"use client";

import Image from "next/image";
import { motion } from "motion/react";

interface BotanicalSpecimenUnitProps {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
  tone?: "dark" | "light";
  motionKind?: "sway" | "pendulum" | "float" | "none";
  /** Wraps dark-ink illustrations in a soft warm paper plate on dark backgrounds. */
  paperBadge?: boolean;
  shape?: "circle" | "arch" | "none";
  className?: string;
  priority?: boolean;
  title?: string;
}

/**
 * Displays a single extracted botanical SVG unit or illustrated PNG
 * with gentle reduced-motion-safe ambient animation and adaptive cream
 * paper framing on dark backgrounds so ink strokes remain crisp.
 */
export function BotanicalSpecimenUnit({
  src,
  alt = "",
  width = 88,
  height = 88,
  tone = "dark",
  motionKind = "sway",
  paperBadge = true,
  shape = "circle",
  className = "",
  priority = false,
  title,
}: BotanicalSpecimenUnitProps) {
  const isSvg = src.toLowerCase().endsWith(".svg");

  const animateProps =
    motionKind === "pendulum"
      ? { rotate: [-2.4, 2.4, -2.4] }
      : motionKind === "sway"
        ? { rotate: [-1.5, 1.5, -1.5] }
        : motionKind === "float"
          ? { y: [0, -5, 0] }
          : undefined;

  const transitionProps =
    motionKind === "pendulum"
      ? { duration: 6.5, repeat: Infinity, ease: "easeInOut" as const }
      : motionKind === "sway"
        ? { duration: 7.5, repeat: Infinity, ease: "easeInOut" as const }
        : motionKind === "float"
          ? { duration: 5.5, repeat: Infinity, ease: "easeInOut" as const }
          : undefined;

  const origin =
    motionKind === "pendulum"
      ? "50% 0%"
      : motionKind === "sway"
        ? "50% 100%"
        : "50% 50%";

  const badgeClass =
    paperBadge && tone === "dark"
      ? shape === "arch"
        ? "rounded-t-full rounded-b-xl bg-[#f3f2e7]/92 p-2.5 shadow-[0_10px_28px_rgba(4,16,12,0.42)] ring-1 ring-botanical-sage/35"
        : shape === "circle"
          ? "rounded-full bg-[#f3f2e7]/92 p-2.5 shadow-[0_8px_24px_rgba(4,16,12,0.38)] ring-1 ring-botanical-sage/35"
          : ""
      : paperBadge && tone === "light"
        ? shape === "arch"
          ? "rounded-t-full rounded-b-xl bg-ivory-50/75 p-2 ring-1 ring-botanical-fern/18"
          : shape === "circle"
            ? "rounded-full bg-ivory-50/70 p-2 ring-1 ring-botanical-fern/18"
            : ""
        : "";

  return (
    <motion.span
      title={title}
      aria-hidden={alt === "" ? true : undefined}
      animate={animateProps}
      transition={transitionProps}
      style={{ transformOrigin: origin }}
      className={`inline-flex shrink-0 items-center justify-center ${badgeClass} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        unoptimized={isSvg}
        className="h-auto w-auto max-h-full max-w-full object-contain select-none"
        style={{ maxWidth: width, maxHeight: height }}
      />
    </motion.span>
  );
}