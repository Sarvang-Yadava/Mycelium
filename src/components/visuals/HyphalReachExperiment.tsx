"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ContentTag } from "@/components/ui/ContentTag";

interface HyphalReachExperimentProps {
  tone?: "light" | "dark";
}

/**
 * Interactive Experiment module comparing soil exploration volume between
 * bare roots alone vs. roots partnered with mycorrhizal fungal hyphae.
 */
export function HyphalReachExperiment({
  tone = "dark",
}: HyphalReachExperimentProps) {
  const [symbiotic, setSymbiotic] = useState(true);
  const isLight = tone === "light";

  return (
    <div
      className={`border p-6 transition-colors sm:p-7 ${
        isLight
          ? "border-botanical-fern/30 bg-botanical-cream/90 text-botanical-forest"
          : "border-botanical-sage/25 bg-botanical-forest/75 text-botanical-cream"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ContentTag type="EXPERIMENT" tone={tone} />
        <div
          role="group"
          aria-label="Root reach comparison mode"
          className="flex border border-current/20"
        >
          <button
            type="button"
            onClick={() => setSymbiotic(false)}
            aria-pressed={!symbiotic}
            className={`cursor-pointer px-3 py-1.5 font-mono text-[0.72rem] tracking-[0.1em] uppercase transition-colors ${
              !symbiotic
                ? isLight
                  ? "bg-botanical-forest text-botanical-cream"
                  : "bg-botanical-moss text-botanical-forest"
                : "opacity-70 hover:opacity-100"
            }`}
          >
            Bare Root
          </button>
          <button
            type="button"
            onClick={() => setSymbiotic(true)}
            aria-pressed={symbiotic}
            className={`cursor-pointer px-3 py-1.5 font-mono text-[0.72rem] tracking-[0.1em] uppercase transition-colors ${
              symbiotic
                ? isLight
                  ? "bg-botanical-forest text-botanical-cream"
                  : "bg-botanical-moss text-botanical-forest"
                : "opacity-70 hover:opacity-100"
            }`}
          >
            + Hyphae
          </button>
        </div>
      </div>

      <h4 className="mt-4 font-serif text-[1.75rem] font-normal leading-tight">
        Phosphorus &amp; Water Foraging Zone
      </h4>
      <p
        className={`mt-2 max-w-[54ch] text-[0.95rem] leading-relaxed ${
          isLight ? "text-ink-secondary" : "text-botanical-moss/88"
        }`}
      >
        Toggle symbiosis to see how microscopic fungal threads extend mineral
        reach beyond the narrow phosphorus-depletion zone surrounding bare roots.
      </p>

      {/* Interactive SVG schematic */}
      <div
        className={`relative mt-5 overflow-hidden border p-3 ${
          isLight
            ? "border-botanical-fern/20 bg-botanical-moss/35"
            : "border-botanical-sage/20 bg-forest-950/75"
        }`}
      >
        <svg viewBox="0 0 420 170" className="h-auto w-full" fill="none">
          {/* Phosphorus-rich soil mineral flecks */}
          {[
            [42, 40], [78, 128], [108, 66], [308, 48], [344, 122], [382, 74],
            [154, 146], [268, 140], [64, 92], [358, 36], [190, 28], [240, 32],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r="2.6"
              fill={symbiotic ? "#8ba77a" : isLight ? "#477653" : "#5e7f63"}
              opacity={symbiotic ? 0.92 : 0.42}
            />
          ))}

          {/* Depletion zone halo */}
          <motion.ellipse
            cx="210"
            cy="86"
            initial={false}
            animate={{
              rx: symbiotic ? 176 : 56,
              ry: symbiotic ? 70 : 54,
              opacity: symbiotic ? 0.24 : 0.18,
            }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            fill={isLight ? "#477653" : "#8ba77a"}
          />

          {/* Extended mycorrhizal hyphae threads */}
          <motion.g
            initial={false}
            animate={{ opacity: symbiotic ? 0.92 : 0 }}
            transition={{ duration: 0.45 }}
          >
            {[
              "M208,68 C164,58 124,52 78,42 M132,56 C108,74 86,88 64,92",
              "M212,92 C258,84 304,68 358,36 M294,70 C334,74 358,76 382,74",
              "M208,108 C164,122 122,126 78,128 M174,118 C164,132 158,140 154,146",
              "M212,114 C254,122 298,122 344,122 M252,120 C260,130 264,136 268,140",
            ].map((d, i) => (
              <path
                key={i}
                d={d}
                stroke={isLight ? "#194735" : "#d5e0c8"}
                strokeWidth="1.1"
                strokeLinecap="round"
                strokeDasharray="3 3"
              />
            ))}
          </motion.g>

          {/* Central plant root + tiny hairs */}
          <path
            d="M210,12 C208,58 214,108 208,158"
            stroke={isLight ? "#102d23" : "#f3f2e7"}
            strokeWidth="4.6"
            strokeLinecap="round"
          />
          <path
            d="M206,52 L176,58 M212,72 L244,68 M206,96 L174,106 M212,118 L242,128"
            stroke={isLight ? "#194735" : "#d5e0c8"}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[0.75rem] tracking-[0.1em]">
        <span className={isLight ? "text-botanical-fern" : "text-botanical-sage"}>
          {symbiotic
            ? "Reach: Root + Hyphal Web (micro-pores accessible)"
            : "Reach: Immediate 1–3 mm rhizosphere only"}
        </span>
        <span className="opacity-70">Illustrative scale</span>
      </div>
    </div>
  );
}
