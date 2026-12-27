"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { prefersReducedMotion } from "@/lib/gsap";

export type SectionTone = "light" | "dark";
export type DarkPaletteKind = "earth-black" | "forest-green";

interface SkyToneButtonProps {
  tone: SectionTone;
  onToggle: (next: SectionTone) => void;
  darkKind?: DarkPaletteKind;
  sectionLabel: string;
  variant?: "pill" | "icon";
  isLightSurface?: boolean;
}

const LONG_RAYS = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
const STARS = [
  { x: 18, y: 20, s: 1.1 },
  { x: 32, y: 40, s: 0.75 },
  { x: 76, y: 18, s: 1.25 },
  { x: 84, y: 44, s: 0.85 },
  { x: 14, y: 56, s: 0.8 },
  { x: 64, y: 58, s: 0.7 },
  { x: 46, y: 16, s: 0.95 },
];

/**
 * Universal Light/Dark sky switch.
 * Strictly renders ONE celestial body per animation:
 * - To Day (Light): joyful golden Sun blooms with sweeping rays & rotating corona.
 * - To Night (Dark): serene smiling crescent Moon floats up through twinkling 4-point stars.
 */
export function SkyToneButton({
  tone,
  onToggle,
  darkKind = "forest-green",
  sectionLabel,
  variant = "pill",
  isLightSurface,
}: SkyToneButtonProps) {
  const [animatingTo, setAnimatingTo] = useState<SectionTone | null>(null);

  useEffect(() => {
    if (!animatingTo) return;
    const flipTimer = window.setTimeout(() => {
      onToggle(animatingTo);
    }, 480);
    const doneTimer = window.setTimeout(() => {
      setAnimatingTo(null);
    }, 1300);
    return () => {
      window.clearTimeout(flipTimer);
      window.clearTimeout(doneTimer);
    };
  }, [animatingTo, onToggle]);

  const handleClick = () => {
    if (animatingTo) return;
    const next: SectionTone = tone === "dark" ? "light" : "dark";
    if (prefersReducedMotion()) {
      onToggle(next);
      return;
    }
    setAnimatingTo(next);
  };

  const isLight = tone === "light";
  const lightUI = isLightSurface ?? isLight;

  return (
    <>
      {variant === "icon" ? (
        <button
          type="button"
          onClick={handleClick}
          title={`Switch entire site to ${isLight ? "Dark" : "Light"} mode`}
          aria-label={`Switch ${sectionLabel} to ${isLight ? "dark" : "light"} mode`}
          className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-colors duration-300 ${
            lightUI
              ? "border-botanical-fern/35 bg-botanical-cream/92 text-botanical-forest hover:bg-botanical-moss"
              : "border-botanical-sage/35 bg-botanical-forest/90 text-botanical-cream hover:bg-botanical-canopy"
          }`}
        >
          {isLight ? (
            <Moon className="h-3.5 w-3.5" strokeWidth={1.7} />
          ) : (
            <Sun className="h-3.5 w-3.5 text-[#f5d57d]" strokeWidth={1.7} />
          )}
        </button>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          aria-label={`Switch ${sectionLabel} to ${isLight ? "dark" : "light"} mode`}
          className={`inline-flex min-h-9 cursor-pointer items-center gap-2 border px-3 py-1.5 font-mono text-[0.7rem] font-medium tracking-[0.12em] uppercase transition-all duration-300 ${
            lightUI
              ? "border-botanical-forest/35 bg-botanical-cream/90 text-botanical-forest hover:border-botanical-forest hover:bg-botanical-moss/70"
              : "border-botanical-sage/40 bg-black/30 text-botanical-moss hover:border-botanical-cream hover:bg-botanical-canopy/75 hover:text-botanical-cream"
          }`}
        >
          {isLight ? (
            <>
              <Moon className="h-3.5 w-3.5" strokeWidth={1.8} />
              <span>Night Mode</span>
            </>
          ) : (
            <>
              <Sun className="h-3.5 w-3.5 text-[#f5d57d]" strokeWidth={1.8} />
              <span>Day Mode</span>
            </>
          )}
        </button>
      )}

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {animatingTo === "light" && (
              /* SUN ONLY — sweeping radiant golden rays & rising smiling sun */
              <motion.div
                key="sky-sun-only"
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.96, 0.94, 0] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.3, times: [0, 0.24, 0.66, 1], ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center overflow-hidden"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, rgba(255,234,168,0.94) 0%, rgba(243,242,231,0.78) 54%, rgba(213,224,200,0.28) 100%)",
                }}
              >
                <motion.div
                  initial={{ y: 120, scale: 0.55 }}
                  animate={{ y: 0, scale: 1.12 }}
                  transition={{ type: "spring", stiffness: 160, damping: 18 }}
                  className="relative flex h-80 w-80 items-center justify-center"
                >
                  <svg viewBox="0 0 260 260" className="h-full w-full" fill="none">
                    <defs>
                      <radialGradient id="sunCorePure" cx="44%" cy="40%" r="60%">
                        <stop offset="0%" stopColor="#fffbe0" />
                        <stop offset="60%" stopColor="#f6cb5a" />
                        <stop offset="100%" stopColor="#e29932" />
                      </radialGradient>
                    </defs>

                    {/* Expanding sunlit halo rings */}
                    <motion.circle
                      cx="130"
                      cy="130"
                      r="72"
                      stroke="#f6cb5a"
                      strokeOpacity="0.45"
                      strokeWidth="2.5"
                      initial={{ scale: 0.7, opacity: 0 }}
                      animate={{ scale: 1.45, opacity: [0, 0.7, 0] }}
                      transition={{ duration: 1.05, ease: "easeOut" }}
                      style={{ transformOrigin: "130px 130px" }}
                    />

                    {/* Rotating golden sunbeam burst */}
                    <motion.g
                      animate={{ rotate: 45 }}
                      transition={{ duration: 1.25, ease: "easeOut" }}
                      style={{ transformOrigin: "130px 130px" }}
                    >
                      {LONG_RAYS.map((deg, idx) => (
                        <motion.line
                          key={deg}
                          x1="130"
                          y1={idx % 2 === 0 ? "10" : "24"}
                          x2="130"
                          y2="62"
                          stroke={idx % 2 === 0 ? "#f4be42" : "#f7d97e"}
                          strokeWidth={idx % 2 === 0 ? "5.5" : "3.8"}
                          strokeLinecap="round"
                          transform={`rotate(${deg} 130 130)`}
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: 0.95 }}
                          transition={{ duration: 0.55, delay: idx * 0.02, ease: "easeOut" }}
                        />
                      ))}
                    </motion.g>

                    {/* Radiant sun body */}
                    <circle cx="130" cy="130" r="52" fill="#f7d577" fillOpacity="0.28" />
                    <circle cx="130" cy="130" r="46" fill="url(#sunCorePure)" />
                    {/* Warm cheerful sun face */}
                    <path d="M111,122 C114,117 119,117 122,122" stroke="#6b4410" strokeWidth="2.8" strokeLinecap="round" />
                    <path d="M138,122 C141,117 146,117 149,122" stroke="#6b4410" strokeWidth="2.8" strokeLinecap="round" />
                    <path d="M116,136 C124,146 136,146 144,136" stroke="#6b4410" strokeWidth="2.8" strokeLinecap="round" />
                    <ellipse cx="107" cy="133" rx="5.5" ry="3" fill="#e58c44" fillOpacity="0.38" />
                    <ellipse cx="153" cy="133" rx="5.5" ry="3" fill="#e58c44" fillOpacity="0.38" />
                  </svg>
                </motion.div>
              </motion.div>
            )}

            {animatingTo === "dark" && (
              /* MOON ONLY — serene smiling crescent moon & sparkling 4-point stars */
              <motion.div
                key="sky-moon-only"
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.96, 0.94, 0] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.3, times: [0, 0.24, 0.66, 1], ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center overflow-hidden"
                style={{
                  background:
                    darkKind === "earth-black"
                      ? "radial-gradient(circle at 50% 44%, rgba(24,18,12,0.94) 0%, rgba(7,6,5,0.97) 75%)"
                      : "radial-gradient(circle at 50% 44%, rgba(22,56,42,0.92) 0%, rgba(6,19,14,0.96) 75%)",
                }}
              >
                <div className="relative flex h-80 w-full max-w-lg items-center justify-center">
                  {/* Twinkling 4-point stars */}
                  <svg viewBox="0 0 100 68" className="absolute inset-0 h-full w-full" fill="none">
                    {STARS.map((st, i) => (
                      <motion.path
                        key={i}
                        d="M0,-3 L0.9,-0.9 L3,0 L0.9,0.9 L0,3 L-0.9,0.9 L-3,0 L-0.9,-0.9 Z"
                        fill="#f6f1d9"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: [0, 1, 0.65, 1], scale: [0, st.s * 1.2, st.s * 0.8, st.s] }}
                        transition={{ duration: 0.9, delay: 0.12 + i * 0.06 }}
                        style={{ translateX: st.x, translateY: st.y }}
                      />
                    ))}
                  </svg>

                  {/* Smiling Moon rising smoothly (no sun visible anywhere!) */}
                  <motion.div
                    initial={{ y: 140, opacity: 0, scale: 0.62, rotate: -18 }}
                    animate={{ y: -4, opacity: 1, scale: 1.08, rotate: 6 }}
                    transition={{ type: "spring", stiffness: 150, damping: 18 }}
                    className="relative"
                  >
                    <svg viewBox="0 0 160 160" className="h-48 w-48 drop-shadow-[0_0_28px_rgba(246,241,219,0.3)]" fill="none">
                      <circle cx="80" cy="80" r="68" fill="#e5ebd6" fillOpacity="0.1" />
                      <path
                        d="M96,24 C62,26 38,54 38,88 C38,121 65,146 99,144 C115,143 130,136 140,123 C129,125 119,125 109,122 C82,113 65,87 72,60 C76,45 86,33 96,24 Z"
                        fill="#f8f3dc"
                        stroke="#d5e0c8"
                        strokeWidth="2"
                      />
                      <path d="M53,79 C57,74 61,74 65,79" stroke="#1f3127" strokeWidth="2.8" strokeLinecap="round" />
                      <path d="M54,96 C62,106 72,106 80,97" stroke="#1f3127" strokeWidth="2.8" strokeLinecap="round" />
                      <ellipse cx="51" cy="89" rx="5" ry="2.8" fill="#d9a28d" fillOpacity="0.52" />
                    </svg>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
