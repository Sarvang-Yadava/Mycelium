"use client";

import Link from "next/link";
import { ArrowRight, GitFork } from "lucide-react";
import { motion } from "motion/react";
import { BotanicalHeadingReveal } from "@/components/botanical/BotanicalHeadingReveal";
import { BotanicalFlowerReveal } from "@/components/botanical/BotanicalFlowerReveal";
import { SpinningWhiteFlower } from "@/components/botanical/SpinningWhiteFlower";
import { ContentTag } from "@/components/ui/ContentTag";
import type { SectionTone } from "@/components/ui/SkyToneSwitch";

interface EvolutionPortalProps {
  tone?: SectionTone;
}

/**
 * Compact main-page portal introducing Milestone 8: The Green Timeline (/evolution),
 * placed right between 05 · Ecosystem and The Botanical Atlas.
 */
export function EvolutionPortal({ tone = "dark" }: EvolutionPortalProps) {
  const isDark = tone === "dark";

  return (
    <section
      id="evolution"
      data-surface={isDark ? "soil" : "paper"}
      data-section-id="evolution"
      className={`relative scroll-mt-20 overflow-x-clip transition-colors duration-700 ${
        isDark
          ? "section-evolution-brown text-[#f5ece1]"
          : "section-evolution-brown-light text-[#2c1c11]"
      }`}
    >
      <div className="mx-auto max-w-[92rem] px-6 py-24 sm:px-10 lg:px-14 lg:py-28">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          <div className="max-w-xl">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <SpinningWhiteFlower
                size={34}
                tone={isDark ? "dark" : "light"}
                direction={-1}
                turns={210}
              />
              <ContentTag type="DISCOVERY" tone={isDark ? "dark" : "light"} />
              <span
                className={`font-mono text-[0.78rem] tracking-[0.2em] uppercase ${
                  isDark ? "text-[#d8b082]" : "text-[#6e4526]"
                }`}
              >
                06 · Evolution
              </span>
            </div>

            <BotanicalHeadingReveal
              as="h2"
              tone={isDark ? "dark" : "light"}
              direction="rtl"
              className={`text-chapter-title font-serif ${
                isDark ? "text-[#f8efe3]" : "text-[#2b1b10]"
              }`}
            >
              The Green{" "}
              <span
                className={`italic ${
                  isDark ? "text-[#e5c7a3]" : "text-[#7a4b2a]"
                }`}
              >
                Timeline
              </span>
            </BotanicalHeadingReveal>

            <p
              className={`mt-2 font-serif text-xl italic ${
                isDark ? "text-[#d8b082]" : "text-[#5a3820]"
              }`}
            >
              A Journey Through Plant Evolution
            </p>

            <BotanicalFlowerReveal
              tone={isDark ? "dark" : "light"}
              direction="ltr"
              className="mt-5"
            >
              <p
                className={`text-[1.08rem] leading-[1.75] ${
                  isDark ? "text-[#ebdcc9]/92" : "text-[#422b1b]"
                }`}
              >
                Explore an organic branching phylogenetic mural spanning &gt;470
                million years — from ancient freshwater charophyte relatives and
                the first wet shoreline mats to Silurian <em>Cooksonia</em> and
                vascular stem transport.
              </p>
            </BotanicalFlowerReveal>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                href="/evolution"
                className={`group inline-flex min-h-12 items-center gap-3 px-6 py-3 font-mono text-[0.76rem] font-medium tracking-[0.16em] uppercase transition-all duration-300 ${
                  isDark
                    ? "bg-[#e5c7a3] text-[#1d120a] hover:bg-[#f2dbc0]"
                    : "bg-[#3d2616] text-[#f8efe3] hover:bg-[#52341e]"
                }`}
              >
                <GitFork className="h-4 w-4" strokeWidth={1.7} />
                <span>Explore The Green Timeline</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <span
                className={`font-mono text-[0.7rem] tracking-[0.12em] uppercase ${
                  isDark ? "text-botanical-sage" : "text-botanical-fern"
                }`}
              >
                Tree + Chapters 01–03 → /evolution
              </span>
            </div>
          </div>

          {/* Clickable Organic Branching Phylogeny Preview */}
          <Link
            href="/evolution"
            aria-label="Open The Green Timeline — Plant Evolution Journey"
            className="group relative flex w-full max-w-[440px] shrink-0 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-botanical-sage"
          >
            <svg viewBox="0 0 420 260" className="block h-auto w-full" fill="none">
              {/* Subtle geological washes */}
              <rect x="0" y="0" width="110" height="260" fill={isDark ? "#1c3832" : "#dce6d4"} fillOpacity="0.45" />
              <rect x="110" y="0" width="130" height="260" fill={isDark ? "#23402e" : "#d0dec4"} fillOpacity="0.45" />
              <rect x="240" y="0" width="180" height="260" fill={isDark ? "#284c35" : "#c4d6b6"} fillOpacity="0.42" />

              {/* Animated branching boughs */}
              <motion.path
                d="M28,158 C88,154 110,126 160,114 C228,96 290,62 388,42"
                stroke={isDark ? "#d5e0c8" : "#194735"}
                strokeWidth="4.2"
                strokeLinecap="round"
                initial={{ pathLength: 0.25, opacity: 0.65 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M28,158 C92,168 180,206 388,216"
                stroke="#79d4ee"
                strokeWidth="2.4"
                strokeLinecap="round"
                initial={{ pathLength: 0.2 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.1 }}
              />
              <motion.path
                d="M116,132 C176,144 260,168 388,170"
                stroke="#8de06e"
                strokeWidth="2.8"
                strokeLinecap="round"
                initial={{ pathLength: 0.2 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, delay: 0.18 }}
              />
              <motion.path
                d="M198,104 C252,118 308,128 388,124"
                stroke="#d9b47a"
                strokeWidth="2.6"
                strokeLinecap="round"
                initial={{ pathLength: 0.2 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, delay: 0.26 }}
              />
              <motion.path
                d="M286,74 C324,78 352,82 388,82"
                stroke="#ffd166"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0.2 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.34 }}
              />

              {/* Living lineage tips & time cues */}
              <circle cx="388" cy="42" r="5" fill="#f2a799" />
              <circle cx="388" cy="82" r="4.5" fill="#ffd166" />
              <circle cx="388" cy="124" r="4.5" fill="#d9b47a" />
              <circle cx="388" cy="170" r="4.5" fill="#8de06e" />
              <circle cx="388" cy="216" r="4.5" fill="#79d4ee" />

              <g
                fontFamily="IBM Plex Mono, monospace"
                fontSize="9"
                fill={isDark ? "#d5e0c8" : "#102d23"}
                opacity="0.82"
              >
                <text x="16" y="242">&gt;470 Ma</text>
                <text x="132" y="242">~425 Ma</text>
                <text x="256" y="242">~140 Ma</text>
                <text x="364" y="242">TODAY</text>
              </g>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}