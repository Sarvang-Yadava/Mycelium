"use client";

import { useState } from "react";
import { motion } from "motion/react";

interface BotanicalHeadingProps {
  as?: "h1" | "h2" | "h3";
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "dark";
}

/**
 * Editorial serif heading that quietly sprouts delicate SVG root tendrils
 * beneath selected anchor positions on hover without shifting layout or distorting type.
 */
export function BotanicalHeading({
  as = "h2",
  children,
  className = "",
  tone = "light",
}: BotanicalHeadingProps) {
  const [hovered, setHovered] = useState(false);
  const Tag = as;

  const stroke = tone === "dark" ? "#cbb489" : "#3a5d49";

  return (
    <div
      className="relative inline-block max-w-full"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Tag className={className}>{children}</Tag>

      {/* Delicate non-layout-shifting root filaments emerging underneath */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 34"
        className="pointer-events-none absolute -bottom-5 left-0 h-8 w-full max-w-[360px] overflow-visible"
        fill="none"
      >
        <motion.path
          d="M18,0 C20,12 10,18 14,31 M16,14 C28,18 36,24 44,30"
          stroke={stroke}
          strokeOpacity="0.58"
          strokeWidth="1"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: hovered ? 1 : 0, opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M134,0 C138,9 148,14 142,27 M142,12 C126,18 118,22 108,29"
          stroke={stroke}
          strokeOpacity="0.46"
          strokeWidth="0.9"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: hovered ? 1 : 0, opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M254,0 C252,11 264,17 258,28 M257,15 C272,18 282,22 292,28"
          stroke={stroke}
          strokeOpacity="0.42"
          strokeWidth="0.85"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: hovered ? 1 : 0, opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </div>
  );
}
