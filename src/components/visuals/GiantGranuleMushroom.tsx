"use client";

import { motion } from "motion/react";

const SPORE_DOTS = Array.from({ length: 28 }, (_, i) => {
  const angle = (i / 28) * Math.PI * 2;
  const dist = 54 + ((i * 29) % 72);
  return {
    id: i,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist - 18,
    size: 3 + (i % 4) * 1.6,
    delay: (i % 7) * 0.03,
    color: i % 3 === 0 ? "#ffffff" : i % 2 === 0 ? "#b8f2b0" : "#f6e39b",
  };
});

/**
 * Giant shimmering granule-like mushroom that blooms upward from bottom-center
 * right after Myco shouts "Yesss!", smoothly forming into the compact chat panel.
 */
export function GiantGranuleMushroom() {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.25, y: 120 }}
      animate={{
        opacity: [0, 1, 1, 0.25],
        scale: [0.25, 1.05, 1.55, 1.85],
        y: [120, -10, -40, -60],
      }}
      exit={{ opacity: 0, scale: 1.9 }}
      transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed bottom-12 left-1/2 z-50 -translate-x-1/2"
    >
      {/* Glowing radial spore cloud behind cap */}
      <div className="absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(184,242,176,0.52)_0%,rgba(120,214,128,0.2)_42%,rgba(0,0,0,0)_74%)] blur-xl" />

      {/* Granule mushroom SVG silhouette dusted with sparkling dots */}
      <svg viewBox="0 0 240 240" className="relative h-64 w-64 sm:h-72 sm:w-72" fill="none">
        <defs>
          <radialGradient id="granuleCap" cx="45%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#f5fff2" />
            <stop offset="48%" stopColor="#b8f2b0" />
            <stop offset="100%" stopColor="#265438" />
          </radialGradient>
          <linearGradient id="granuleStem" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#93c490" />
            <stop offset="50%" stopColor="#f4fbf2" />
            <stop offset="100%" stopColor="#6ea170" />
          </linearGradient>
        </defs>

        {/* Swelling stalk */}
        <path
          d="M94,118 C90,152 84,194 94,218 C110,226 132,226 146,218 C156,194 150,152 146,118 Z"
          fill="url(#granuleStem)"
        />
        {/* Glowing gill under-ring */}
        <ellipse cx="120" cy="116" rx="84" ry="20" fill="#173826" />
        <ellipse cx="120" cy="116" rx="78" ry="15" fill="#d9fcd4" fillOpacity="0.35" />

        {/* Giant luminous cap */}
        <path
          d="M28,116 C32,48 72,18 120,18 C168,18 208,48 212,116 C178,128 62,128 28,116 Z"
          fill="url(#granuleCap)"
        />

        {/* Granule stipple spots across the cap */}
        {[
          [78, 56, 7], [116, 38, 5.5], [156, 54, 8], [62, 86, 6],
          [104, 74, 9], [142, 82, 6.5], [176, 86, 5.5], [126, 102, 4.5],
          [88, 98, 4], [158, 100, 4.2], [92, 40, 3.8], [138, 44, 4],
        ].map(([cx, cy, r], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            fill={i % 2 === 0 ? "#ffffff" : "#f7eaad"}
            fillOpacity={0.78}
          />
        ))}
      </svg>

      {/* Outward rising shiny granules */}
      {SPORE_DOTS.map((d) => (
        <motion.span
          key={d.id}
          initial={{ x: 0, y: 0, scale: 0.2, opacity: 0 }}
          animate={{
            x: d.x * 1.45,
            y: d.y * 1.45,
            scale: [0.3, 1.25, 0],
            opacity: [0, 1, 0],
          }}
          transition={{ duration: 0.65, delay: d.delay, ease: "easeOut" }}
          className="absolute top-1/2 left-1/2 rounded-full"
          style={{
            width: d.size,
            height: d.size,
            backgroundColor: d.color,
            boxShadow: `0 0 10px ${d.color}`,
          }}
        />
      ))}
    </motion.div>
  );
}
