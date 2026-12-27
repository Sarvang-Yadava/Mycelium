"use client";

import Link from "next/link";
import { ArrowRight, Globe2 } from "lucide-react";
import { motion } from "motion/react";
import { BotanicalHeadingReveal } from "@/components/botanical/BotanicalHeadingReveal";
import { BotanicalFlowerReveal } from "@/components/botanical/BotanicalFlowerReveal";
import { SpinningWhiteFlower } from "@/components/botanical/SpinningWhiteFlower";
import { BotanicalSpecimenUnit } from "@/components/botanical/BotanicalSpecimenUnit";
import { ContentTag } from "@/components/ui/ContentTag";
import type { SectionTone } from "@/components/ui/SkyToneSwitch";

interface EcosystemWorldPortalProps {
  tone?: SectionTone;
}

/**
 * Compact main-page portal featuring a revolving illustrated living botanical
 * globe. Clicking launches the full dedicated Milestone 7 simulator at /ecosystem.
 */
export function EcosystemWorldPortal({ tone = "dark" }: EcosystemWorldPortalProps) {
  const isDark = tone === "dark";

  return (
    <section
      id="ecosystem"
      data-surface={isDark ? "soil" : "paper"}
      data-section-id="ecosystems"
      className={`relative scroll-mt-20 overflow-x-clip transition-colors duration-700 ${
        isDark
          ? "section-ecosystem-blue text-[#eef5fc]"
          : "section-ecosystem-blue-light text-[#0e263d]"
      }`}
    >
      <div className="mx-auto max-w-[92rem] px-6 py-24 sm:px-10 lg:px-14 lg:py-32">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          {/* Editorial Copy & Launch CTA */}
          <div className="max-w-xl">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <SpinningWhiteFlower
                size={34}
                tone={isDark ? "dark" : "light"}
                direction={1}
                turns={200}
              />
              <ContentTag type="EXPERIMENT" tone={isDark ? "dark" : "light"} />
              <span
                className={`font-mono text-[0.78rem] tracking-[0.2em] uppercase ${
                  isDark ? "text-[#8ec4ed]" : "text-[#1d4e78]"
                }`}
              >
                05 · Ecosystem
              </span>
            </div>

            <BotanicalHeadingReveal
              as="h2"
              tone={isDark ? "dark" : "light"}
              direction="ltr"
              className={`text-chapter-title font-serif ${
                isDark ? "text-[#f2f7fc]" : "text-[#0e263d]"
              }`}
            >
              The Living{" "}
              <span
                className={`italic ${
                  isDark ? "text-[#9fd0f5]" : "text-[#226094]"
                }`}
              >
                Ecosystem
              </span>
            </BotanicalHeadingReveal>

            <BotanicalFlowerReveal
              tone={isDark ? "dark" : "light"}
              direction="rtl"
              className="mt-6"
            >
              <p
                className={`text-[1.1rem] leading-[1.75] ${
                  isDark ? "text-[#d5e7f7]/92" : "text-[#213e59]"
                }`}
              >
                Everything is connected. Click the revolving living world to open
                the full dedicated simulator—build habitats, weave food webs,
                guide pollinators, run seasons, restore forests, and explore with
                Myco right beside you.
              </p>
            </BotanicalFlowerReveal>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                href="/ecosystem"
                className={`group inline-flex min-h-12 items-center gap-3 px-6 py-3 font-mono text-[0.76rem] font-medium tracking-[0.16em] uppercase transition-all duration-300 ${
                  isDark
                    ? "bg-[#9fd0f5] text-[#061524] hover:bg-[#c2e3fc]"
                    : "bg-[#12395c] text-[#f2f7fc] hover:bg-[#1a4c78]"
                }`}
              >
                <Globe2 className="h-4 w-4" strokeWidth={1.7} />
                <span>Enter Ecosystem Simulator</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <BotanicalSpecimenUnit
                src="/images/Palz - Plant 2.png"
                alt="Cobalt flowering botanical blooms inside an ochre ceramic vase"
                width={66}
                height={96}
                tone={isDark ? "dark" : "light"}
                motionKind="sway"
                shape="arch"
                className="hidden sm:inline-flex"
              />
            </div>
            <p
              className={`mt-3 font-mono text-[0.7rem] tracking-[0.12em] uppercase ${
                isDark ? "text-botanical-sage" : "text-botanical-fern"
              }`}
            >
              Dedicated Full-Screen World → /ecosystem
            </p>
          </div>

          {/* Clickable Revolving Botanical Globe Portal */}
          <Link
            href="/ecosystem"
            aria-label="Enter The Living Ecosystem Simulator"
            className="group relative flex h-[19rem] w-[19rem] shrink-0 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-botanical-sage sm:h-[23rem] sm:w-[23rem] lg:h-[25rem] lg:w-[25rem]"
          >
            {/* Stationary concentric orbital track (guaranteed dead-center with Earth) */}
            <svg
              viewBox="0 0 360 360"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
            >
              <circle
                cx="180"
                cy="180"
                r="142"
                fill={isDark ? "#2d6a9c" : "#6ba1cf"}
                fillOpacity={isDark ? "0.14" : "0.16"}
              />
              <circle
                cx="180"
                cy="180"
                r="156"
                stroke={isDark ? "#8fc0e6" : "#226094"}
                strokeOpacity="0.48"
                strokeWidth="1.2"
                strokeDasharray="6 10"
              />
            </svg>

            {/* Rotating satellites layered on an exact HTML square so origin is always geometric center (50%, 50%) */}
            <motion.svg
              viewBox="0 0 360 360"
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: "50% 50%" }}
              className="pointer-events-none absolute inset-0 h-full w-full will-change-transform"
              fill="none"
            >
              {/* Tiny bee dot orbiting exactly on r=156 */}
              <circle cx="180" cy="24" r="6" fill="#f2cf66" stroke="#07192b" strokeWidth="1.2" />
              {/* Tiny leaf orbiting exactly on r=156 */}
              <path
                d="M326,180 C332,171 344,173 346,182 C338,187 330,185 326,180 Z"
                fill="#8ba77a"
                stroke={isDark ? "#f3f2e7" : "#0e263d"}
                strokeWidth="1"
              />
              {/* Tiny bird chevron orbiting exactly on r=156 */}
              <path
                d="M168,337 Q174,331 180,337 Q186,331 192,337"
                stroke={isDark ? "#f3f2e7" : "#0e263d"}
                strokeWidth="1.8"
                strokeLinecap="round"
                fill="none"
              />
            </motion.svg>

            {/* Centered Revolving Earth Globe */}
            <svg
              viewBox="0 0 360 360"
              className="relative z-10 h-full w-full"
              fill="none"
            >
              {/* Clip circle for revolving living globe */}
              <defs>
                <clipPath id="eco-globe-clip">
                  <circle cx="180" cy="180" r="118" />
                </clipPath>
                <radialGradient id="eco-ocean-grad" cx="38%" cy="32%" r="72%">
                  <stop offset="0%" stopColor="#3c7d7c" />
                  <stop offset="65%" stopColor="#1b4d47" />
                  <stop offset="100%" stopColor="#0f2b26" />
                </radialGradient>
                <radialGradient id="eco-shine" cx="34%" cy="28%" r="55%">
                  <stop offset="0%" stopColor="#f3f2e7" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#f3f2e7" stopOpacity="0" />
                </radialGradient>
              </defs>

              <circle
                cx="180"
                cy="180"
                r="118"
                fill="url(#eco-ocean-grad)"
                stroke={isDark ? "#d5e0c8" : "#12395c"}
                strokeWidth="2.2"
                className="transition-transform duration-500 group-hover:scale-[1.03]"
                style={{ transformBox: "view-box", transformOrigin: "180px 180px" }}
              />

              {/* Continuously scrolling layered forest landmasses & clouds (smooth revolving illusion!) */}
              <g clipPath="url(#eco-globe-clip)">
                <motion.g
                  animate={{ x: [0, -240] }}
                  transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                >
                  {[0, 240].map((offset) => (
                    <g key={offset} transform={`translate(${offset}, 0)`}>
                      {/* Lush green continents */}
                      <path
                        d="M78,128 C118,98 176,104 202,138 C222,162 186,214 142,226 C106,236 62,188 78,128 Z"
                        fill="#4f8556"
                      />
                      <path
                        d="M112,138 C134,120 162,126 174,148 C154,174 128,170 112,138 Z"
                        fill="#78ad6a"
                      />
                      <path
                        d="M208,210 C236,188 278,194 294,228 C272,268 224,274 204,244 Z"
                        fill="#44764c"
                      />
                      {/* Tiny forest trees & meadow flower flecks */}
                      <circle cx="128" cy="146" r="5" fill="#d5e0c8" fillOpacity="0.6" />
                      <circle cx="152" cy="188" r="4" fill="#f2cf66" fillOpacity="0.7" />
                      <circle cx="242" cy="222" r="5" fill="#9bc982" fillOpacity="0.75" />
                      {/* Soft drifting clouds */}
                      <ellipse cx="118" cy="108" rx="34" ry="10" fill="#f3f2e7" fillOpacity="0.55" />
                      <ellipse cx="222" cy="164" rx="28" ry="8" fill="#f3f2e7" fillOpacity="0.45" />
                    </g>
                  ))}
                </motion.g>
                {/* Spherical sunlit gloss */}
                <circle cx="180" cy="180" r="118" fill="url(#eco-shine)" />
              </g>

              {/* Center playful launch pill on hover */}
              <g className="opacity-95 transition-transform duration-300 group-hover:scale-105" style={{ transformBox: "view-box", transformOrigin: "180px 180px" }}>
                <rect x="114" y="164" width="132" height="32" rx="16" fill="#07192b" fillOpacity="0.88" stroke="#f3f2e7" strokeWidth="1.2" />
                <text
                  x="180"
                  y="184"
                  textAnchor="middle"
                  fill="#f3f2e7"
                  fontSize="11"
                  fontFamily="IBM Plex Mono, monospace"
                  letterSpacing="1.4"
                >
                  CLICK TO ENTER
                </text>
              </g>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
