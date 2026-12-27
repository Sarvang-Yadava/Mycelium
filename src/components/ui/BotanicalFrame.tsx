"use client";

import { useState } from "react";
import { motion } from "motion/react";

interface BotanicalFrameProps {
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "dark";
}

/**
 * Adds restrained botanical corner flourishes that unfurl softly on hover
 * around editorial plates or monograph photography without distorting layout.
 */
export function BotanicalFrame({
  children,
  className = "",
  tone = "light",
}: BotanicalFrameProps) {
  const [hovered, setHovered] = useState(false);
  const stroke = tone === "dark" ? "#cbb489" : "#3a5d49";

  return (
    <div
      className={`relative ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}

      {/* Top-left corner tendril */}
      <svg
        aria-hidden="true"
        viewBox="0 0 46 46"
        className="pointer-events-none absolute -top-2.5 -left-2.5 z-20 h-11 w-11"
        fill="none"
      >
        <motion.path
          d="M6,40 C6,22 10,10 34,6 M14,14 C18,18 20,22 18,27 C13,25 11,20 14,14Z"
          stroke={stroke}
          strokeWidth="1.05"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: hovered ? 1 : 0.35, opacity: hovered ? 0.9 : 0.35 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>

      {/* Bottom-right corner tendril */}
      <svg
        aria-hidden="true"
        viewBox="0 0 46 46"
        className="pointer-events-none absolute -right-2.5 -bottom-2.5 z-20 h-11 w-11 rotate-180"
        fill="none"
      >
        <motion.path
          d="M6,40 C6,22 10,10 34,6 M14,14 C18,18 20,22 18,27 C13,25 11,20 14,14Z"
          stroke={stroke}
          strokeWidth="1.05"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: hovered ? 1 : 0.35, opacity: hovered ? 0.9 : 0.35 }}
          transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </div>
  );
}
