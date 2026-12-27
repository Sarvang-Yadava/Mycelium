"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { prefersReducedMotion } from "@/lib/gsap";
import { FloatingAnnotation, ReplayableAnimation } from "@/components/science";
import { EcosystemGlyph } from "./EcosystemGlyphs";

const STEPS = [
  { label: "A quiet, empty piece of land…", detail: "Rock, sunlight, and open air before life takes hold.", x: 50, y: 40 },
  { label: "Soil horizons settle beneath the surface", detail: "Minerals and moisture gather into distinct layers.", x: 28, y: 78 },
  { label: "A fresh stream winds across the valley", detail: "Water links upland slopes to low aquatic banks.", x: 76, y: 66 },
  { label: "A single seed lands — roots spread underground", detail: "Primary taproot and lateral hairs anchor into soil.", x: 30, y: 62 },
  { label: "Grass, shrubs, and tall oak trees rise skyward", detail: "Producers capture sunlight into living biomass.", x: 40, y: 24 },
  { label: "Wildflowers bloom — pollinators arrive", detail: "Bees carry pollen between nectar-rich blossoms.", x: 64, y: 36 },
  { label: "Animals & decomposers awaken below ground", detail: "Birds, rabbits, fungi, and worms close the web.", x: 24, y: 32 },
  { label: "EVERYTHING IS CONNECTED.", detail: "Energy flows one way while matter cycles continuously.", x: 50, y: 22 },
];

interface WebOfLifeIntroProps {
  onStartBuilding: () => void;
}

export function WebOfLifeIntro({ onStartBuilding }: WebOfLifeIntroProps) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing || prefersReducedMotion()) return;
    if (step >= STEPS.length - 1) return;
    const t = window.setTimeout(() => {
      setStep((s) => Math.min(STEPS.length - 1, s + 1));
    }, 1350);
    return () => window.clearTimeout(t);
  }, [step, playing]);

  const current = STEPS[step];

  return (
    <div className="space-y-5 bg-transparent py-2">
      <ReplayableAnimation
        eyebrow="01 · The Web of Life"
        title="No organism exists alone"
        stageIndex={step}
        totalStages={STEPS.length}
        playing={playing}
        onTogglePlay={() => setPlaying((p) => !p)}
        onReplay={() => {
          setStep(0);
          setPlaying(true);
        }}
        onPrevStage={() => {
          setPlaying(false);
          setStep((s) => Math.max(0, s - 1));
        }}
        onNextStage={() => {
          setPlaying(false);
          setStep((s) => Math.min(STEPS.length - 1, s + 1));
        }}
        tone="dark"
      >
        <div className="relative overflow-hidden bg-[#102d23] sm:rounded-lg">
          <div className="relative w-full" style={{ aspectRatio: "760 / 340" }}>
            <svg viewBox="0 0 760 340" className="pointer-events-none block h-full w-full" role="img" aria-label={current.label}>
              {/* Sky & soft sun */}
              <rect width="760" height="236" fill="#16382b" />
              <circle cx="640" cy="66" r="36" fill="#f5eab8" fillOpacity={step >= 4 ? "0.85" : "0.35"} className="transition-all duration-700" />
              <path d="M0,210 Q180,164 380,204 T760,188 L760,236 L0,236 Z" fill="#1c4734" fillOpacity="0.6" />

              {/* Soil horizons */}
              <rect x="0" y="232" width="760" height="108" fill={step >= 1 ? "#3e2f22" : "#222e28"} className="transition-colors duration-700" />
              {step >= 1 && <rect x="0" y="274" width="760" height="66" fill="#2c2219" />}

              {/* Stream */}
              {step >= 2 && (
                <motion.path
                  d="M540,232 C568,262 618,286 672,340 L760,340 L760,232 Z"
                  fill="#2f7072"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.92 }}
                  transition={{ duration: 0.8 }}
                />
              )}

              {/* Branching Roots & emerging stem */}
              {step >= 3 && (
                <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7 }}>
                  <path d="M196,232 C180,260 156,282 128,302 M196,232 C210,264 234,288 264,312 M196,232 C194,270 190,296 186,326" stroke="#e4d6bb" strokeWidth="2.8" fill="none" strokeLinecap="round" />
                  <path d="M196,232 L196,192" stroke="#85ba6d" strokeWidth="4.2" strokeLinecap="round" />
                </motion.g>
              )}

              {/* Bold Interconnected Living Network Curves */}
              {step >= 7 && (
                <motion.g
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.9 }}
                  transition={{ duration: 0.9 }}
                >
                  <path d="M204,132 Q290,56 382,84" stroke="#8de06e" className="eco-flow-pulse--slow" />
                  <path d="M196,232 Q154,218 118,256" stroke="#e6a772" className="eco-flow-pulse--slow" />
                  <path d="M118,256 Q216,304 328,288" stroke="#e6a772" className="eco-flow-pulse--slow" />
                  <path d="M466,198 Q454,166 476,144" stroke="#ffd166" className="eco-flow-pulse" />
                  <path d="M366,220 Q340,198 310,206" stroke="#8de06e" className="eco-flow-pulse--slow" />
                  <path d="M510,204 Q568,210 612,248" stroke="#6ad1cb" className="eco-flow-pulse--slow" />
                </motion.g>
              )}
            </svg>

            {/* Real Organic Species Silhouettes appearing by documentary stage */}
            {step >= 4 && (
              <>
                <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="pointer-events-none absolute left-[20%] top-[24%] -translate-x-1/2 -translate-y-1/2">
                  <EcosystemGlyph id="oak" color="#3f7d4d" size={126} />
                </motion.div>
                <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="pointer-events-none absolute left-[38%] top-[61%] -translate-x-1/2 -translate-y-1/2">
                  <EcosystemGlyph id="shrub" color="#528b56" size={62} />
                </motion.div>
                <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="pointer-events-none absolute left-[52%] top-[64%] -translate-x-1/2 -translate-y-1/2">
                  <EcosystemGlyph id="grass" color="#7cb466" size={46} />
                </motion.div>
              </>
            )}

            {step >= 5 && (
              <>
                <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="pointer-events-none absolute left-[62%] top-[62%] -translate-x-1/2 -translate-y-1/2">
                  <EcosystemGlyph id="wildflower" color="#f0c0a5" size={46} />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, x: [0, 26, -8, 0], y: [0, -14, 4, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity }}
                  className="pointer-events-none absolute left-[62%] top-[40%] -translate-x-1/2 -translate-y-1/2"
                >
                  <EcosystemGlyph id="bee" color="#f2cf66" size={38} />
                </motion.div>
              </>
            )}

            {step >= 6 && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, x: [0, 42, 0] }}
                  transition={{ duration: 6.5, repeat: Infinity }}
                  className="pointer-events-none absolute left-[48%] top-[24%] -translate-x-1/2 -translate-y-1/2"
                >
                  <EcosystemGlyph id="songbird" color="#e2a769" size={44} />
                </motion.div>
                <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="pointer-events-none absolute left-[48%] top-[62%] -translate-x-1/2 -translate-y-1/2">
                  <EcosystemGlyph id="rabbit" color="#d8c8b0" size={42} />
                </motion.div>
                <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="pointer-events-none absolute left-[15%] top-[74%] -translate-x-1/2 -translate-y-1/2">
                  <EcosystemGlyph id="fungi" color="#efe4d0" size={44} />
                </motion.div>
                <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="pointer-events-none absolute left-[42%] top-[84%] -translate-x-1/2 -translate-y-1/2">
                  <EcosystemGlyph id="earthworm" color="#d49380" size={44} />
                </motion.div>
              </>
            )}

            <FloatingAnnotation
              key={step}
              visible
              xPct={current.x}
              yPct={current.y}
              step={`Scene ${step + 1}`}
              label={current.label}
              detail={current.detail}
              accent="#ffd166"
            />
          </div>
        </div>
      </ReplayableAnimation>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onStartBuilding}
          className="inline-flex min-h-10 cursor-pointer items-center gap-2 border-b-2 border-botanical-cream pb-1 font-mono text-[0.76rem] font-medium text-botanical-cream uppercase hover:border-[#ffd166] hover:text-[#ffd166]"
        >
          <span>Build Your Ecosystem</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}