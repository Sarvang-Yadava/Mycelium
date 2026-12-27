"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { ArrowRight } from "lucide-react";
import { LIGHT_REACTION_STEPS } from "@/data/livingLeafLab";
import type { MycoExpression } from "@/components/visuals/MycoCompanion";
import {
  AnimatedArrow,
  AnimatedParticle,
  FloatingAnnotation,
  ReplayableAnimation,
  ScientificCallout,
} from "@/components/science";

interface LightReactionsGameProps {
  onMycoNote: (note: string, expression?: MycoExpression) => void;
  onComplete: () => void;
  onJumpCalvin: () => void;
}

const PATHS = {
  photonPs2: "M 78 24 L 134 106",
  photonPs1: "M 476 24 L 534 106",
  etc: "M 164 134 C 212 118 250 150 304 148 C 384 146 446 142 504 134 C 556 122 596 96 638 86",
  hPump: "M 304 82 L 304 252",
  hOut: "M 408 256 L 408 92",
  waterIn: "M 134 294 L 134 224",
};

const ANNOTATION_MAP: Record<string, { xPct: number; yPct: number; accent: string }> = {
  ps2: { xPct: 24, yPct: 24, accent: "#ffd166" },
  water: { xPct: 20, yPct: 86, accent: "#79d4ee" },
  etc: { xPct: 40, yPct: 30, accent: "#8de06e" },
  proton: { xPct: 40, yPct: 84, accent: "#ffd166" },
  atp: { xPct: 54, yPct: 24, accent: "#ffd166" },
  ps1: { xPct: 70, yPct: 24, accent: "#ffd166" },
  nadph: { xPct: 82, yPct: 42, accent: "#8de06e" },
};

export function LightReactionsGame({
  onMycoNote,
  onComplete,
  onJumpCalvin,
}: LightReactionsGameProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [slow, setSlow] = useState(false);

  const reducedMotion = useSyncExternalStore(
    (cb) => {
      const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
      mql.addEventListener("change", cb);
      return () => mql.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  const step = LIGHT_REACTION_STEPS[stepIdx];
  const isFinished = stepIdx === LIGHT_REACTION_STEPS.length - 1;
  const focus = step.focusPart;
  const ann = ANNOTATION_MAP[focus] ?? { xPct: 50, yPct: 20, accent: "#ffd166" };

  useEffect(() => {
    if (!playing || reducedMotion) return;
    const ms = slow ? 3600 : 1900;
    const timer = window.setTimeout(() => {
      if (stepIdx < LIGHT_REACTION_STEPS.length - 1) {
        const next = stepIdx + 1;
        setStepIdx(next);
        onMycoNote(
          LIGHT_REACTION_STEPS[next].mycoNote,
          next === LIGHT_REACTION_STEPS.length - 1 ? "happy" : "curious"
        );
        if (next === LIGHT_REACTION_STEPS.length - 1) {
          onComplete();
          setPlaying(false);
        }
      } else {
        setPlaying(false);
      }
    }, ms);
    return () => window.clearTimeout(timer);
  }, [playing, slow, stepIdx, reducedMotion, onMycoNote, onComplete]);

  const jumpTo = (idx: number) => {
    setStepIdx(idx);
    onMycoNote(
      LIGHT_REACTION_STEPS[idx].mycoNote,
      idx === LIGHT_REACTION_STEPS.length - 1 ? "happy" : "curious"
    );
    if (idx === LIGHT_REACTION_STEPS.length - 1) onComplete();
  };

  return (
    <div className="space-y-5 bg-transparent py-2">
      <ReplayableAnimation
        eyebrow="Stage 05 · Capture the Sunlight"
        title="Light-Dependent Reactions"
        stageIndex={stepIdx}
        totalStages={LIGHT_REACTION_STEPS.length}
        playing={playing}
        onTogglePlay={() => {
          if (stepIdx === LIGHT_REACTION_STEPS.length - 1 && !playing) {
            setStepIdx(0);
          }
          setPlaying((p) => !p);
        }}
        onReplay={() => {
          setPlaying(false);
          jumpTo(0);
        }}
        onPrevStage={() => {
          setPlaying(false);
          jumpTo(Math.max(0, stepIdx - 1));
        }}
        onNextStage={() => {
          setPlaying(false);
          jumpTo(Math.min(LIGHT_REACTION_STEPS.length - 1, stepIdx + 1));
        }}
        slowMode={slow}
        onToggleSlow={() => setSlow((s) => !s)}
        tone="dark"
      >
        {/* Phospholipid Bilayer Scene + Inline Particles & Documentary Beat */}
        <div className="relative overflow-x-auto bg-[#102c22] sm:rounded-lg">
          <div className="relative min-w-[660px]" style={{ aspectRatio: "760 / 335" }}>
            <svg
              viewBox="0 0 760 335"
              className="block h-full w-full"
              role="img"
              aria-label="Interactive thylakoid lipid bilayer membrane showing Photosystem II, water splitting, electron transport chain, proton pumping, ATP synthase, Photosystem I, and NADPH synthesis"
            >
              {/* Stroma & Lumen regions */}
              <rect x="0" y="0" width="760" height="126" fill="#173e2e" />
              <rect x="0" y="126" width="760" height="86" fill="#234c37" />
              <rect x="0" y="212" width="760" height="123" fill="#0c231b" />

              {/* Phospholipid hydrophilic head rows (biological membrane texture!) */}
              <g opacity="0.52">
                {Array.from({ length: 44 }).map((_, i) => {
                  const x = 8 + i * 17.5;
                  return (
                    <g key={i}>
                      <circle cx={x} cy="131" r="4.5" fill="#9bc28c" />
                      <line x1={x} y1="135" x2={x} y2="162" stroke="#7da36f" strokeWidth="1" strokeOpacity="0.65" />
                      <line x1={x} y1="204" x2={x} y2="176" stroke="#7da36f" strokeWidth="1" strokeOpacity="0.65" />
                      <circle cx={x} cy="207" r="4.5" fill="#9bc28c" />
                    </g>
                  );
                })}
              </g>

              <text x="16" y="24" fill="#b7cea6" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" letterSpacing="1.2">
                STROMA (LOW H⁺ · CALVIN CYCLE)
              </text>
              <text x="16" y="318" fill="#8ba77a" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" letterSpacing="1.2">
                THYLAKOID LUMEN (HIGH H⁺ RESERVOIR)
              </text>

              {/* Bold Photon & Transport Pathways */}
              <AnimatedArrow id="lr-p2" d={PATHS.photonPs2} color="#ffd166" strokeWidth={2.8} dashed highlighted={focus === "ps2"} glow={focus === "ps2"} />
              <AnimatedArrow id="lr-p1" d={PATHS.photonPs1} color="#ffd166" strokeWidth={2.8} dashed highlighted={focus === "ps1"} dimmed={stepIdx < 4} glow={focus === "ps1"} />
              <AnimatedArrow id="lr-etc" d={PATHS.etc} color="#8de06e" strokeWidth={3.2} highlighted={focus === "etc" || focus === "nadph"} dimmed={stepIdx < 2} glow={stepIdx >= 2} />
              <AnimatedArrow id="lr-hpump" d={PATHS.hPump} color="#ffd166" strokeWidth={2.8} dashed highlighted={focus === "proton"} dimmed={stepIdx < 3} />
              <AnimatedArrow id="lr-hout" d={PATHS.hOut} color="#ffd166" strokeWidth={3} highlighted={focus === "atp"} dimmed={stepIdx < 4} />
              <AnimatedArrow id="lr-water" d={PATHS.waterIn} color="#79d4ee" strokeWidth={2.8} highlighted={focus === "water"} dimmed={stepIdx < 1} />

              {/* Travelling Physical Particles */}
              <AnimatedParticle path={PATHS.photonPs2} color="#ffd166" count={2} radius={4.6} durationSec={slow ? 3.2 : 1.7} paused={reducedMotion} reducedMotion={reducedMotion} />
              {stepIdx >= 1 && <AnimatedParticle path={PATHS.waterIn} color="#79d4ee" count={2} radius={4} durationSec={slow ? 3.4 : 1.9} reducedMotion={reducedMotion} />}
              {stepIdx >= 2 && <AnimatedParticle path={PATHS.etc} color="#8de06e" count={4} radius={4.2} durationSec={slow ? 4.8 : 2.6} reducedMotion={reducedMotion} />}
              {stepIdx >= 3 && <AnimatedParticle path={PATHS.hPump} color="#ffd166" count={2} radius={3.6} durationSec={slow ? 3.8 : 2.1} reducedMotion={reducedMotion} />}
              {stepIdx >= 4 && (
                <>
                  <AnimatedParticle path={PATHS.hOut} color="#ffd166" count={3} radius={3.8} durationSec={slow ? 3.6 : 1.9} reducedMotion={reducedMotion} />
                  <AnimatedParticle path={PATHS.photonPs1} color="#ffd166" count={2} radius={4.4} durationSec={slow ? 3.2 : 1.7} reducedMotion={reducedMotion} />
                </>
              )}

              {/* Photosystem II */}
              <g role="button" tabIndex={0} onClick={() => jumpTo(0)} className="cursor-pointer">
                <rect x="98" y="106" width="72" height="122" rx="22" fill="#3b7847" stroke={focus === "ps2" ? "#ffd166" : "#d5e0c8"} strokeWidth={focus === "ps2" ? "3.8" : "1.6"} />
                <text x="134" y="160" textAnchor="middle" fill="#f3f2e7" fontSize="13" fontWeight="700" fontFamily="IBM Plex Mono, monospace">PSII</text>
                <text x="134" y="178" textAnchor="middle" fill="#d5e0c8" fontSize="9" fontFamily="IBM Plex Mono, monospace">P680</text>
              </g>

              {/* Water Oxidation Label */}
              <g role="button" tabIndex={0} onClick={() => jumpTo(1)} className="cursor-pointer" opacity={stepIdx >= 1 ? 1 : 0.45}>
                <text x="134" y="294" textAnchor="middle" fill="#79d4ee" fontSize="10.5" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                  2 H₂O → O₂ ↑ + 4 H⁺ + 4 e⁻
                </text>
              </g>

              {/* Cytochrome b6f */}
              <g role="button" tabIndex={0} onClick={() => jumpTo(2)} className="cursor-pointer">
                <rect x="266" y="114" width="76" height="106" rx="16" fill="#2b5f52" stroke={focus === "etc" || focus === "proton" ? "#ffd166" : "#8ba77a"} strokeWidth={focus === "etc" || focus === "proton" ? "3.4" : "1.4"} />
                <text x="304" y="160" textAnchor="middle" fill="#f3f2e7" fontSize="10.5" fontWeight="600" fontFamily="IBM Plex Mono, monospace">Cyt b6f</text>
                <text x="304" y="178" textAnchor="middle" fill="#b7cea6" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">e⁻ + H⁺ pump</text>
              </g>

              {/* Rotating ATP Synthase */}
              <g role="button" tabIndex={0} onClick={() => jumpTo(4)} className="cursor-pointer">
                <rect x="382" y="114" width="52" height="106" rx="12" fill="#5d5336" stroke={focus === "atp" ? "#ffd166" : "#d9c698"} strokeWidth={focus === "atp" ? "3.4" : "1.4"} />
                <g className={`atp-rotor ${!playing && focus !== "atp" ? "atp-rotor--paused" : ""} ${slow ? "atp-rotor--slow" : ""}`}>
                  <circle cx="408" cy="86" r="24" fill="#6d5d36" stroke="#ffd166" strokeWidth="2.2" />
                  <line x1="408" y1="64" x2="408" y2="108" stroke="#ffd166" strokeWidth="2" />
                  <line x1="386" y1="86" x2="430" y2="86" stroke="#ffd166" strokeWidth="2" />
                </g>
                <text x="408" y="48" textAnchor="middle" fill="#ffd166" fontSize="10" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                  ATP SYNTHASE
                </text>
                {stepIdx >= 4 && (
                  <text x="408" y="170" textAnchor="middle" fill="#ffd166" fontSize="10" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                    → ATP
                  </text>
                )}
              </g>

              {/* Photosystem I */}
              <g role="button" tabIndex={0} onClick={() => jumpTo(5)} className="cursor-pointer">
                <rect x="498" y="106" width="72" height="122" rx="22" fill="#3b7847" stroke={focus === "ps1" ? "#ffd166" : "#d5e0c8"} strokeWidth={focus === "ps1" ? "3.8" : "1.6"} />
                <text x="534" y="160" textAnchor="middle" fill="#f3f2e7" fontSize="13" fontWeight="700" fontFamily="IBM Plex Mono, monospace">PSI</text>
                <text x="534" y="178" textAnchor="middle" fill="#d5e0c8" fontSize="9" fontFamily="IBM Plex Mono, monospace">P700</text>
              </g>

              {/* NADP+ Reductase -> NADPH */}
              <g role="button" tabIndex={0} onClick={() => jumpTo(6)} className="cursor-pointer">
                <rect x="606" y="56" width="130" height="52" rx="12" fill="#214f3c" stroke={focus === "nadph" ? "#8de06e" : "#8ba77a"} strokeWidth={focus === "nadph" ? "3.2" : "1.4"} />
                <text x="671" y="79" textAnchor="middle" fill="#f3f2e7" fontSize="9.8" fontFamily="IBM Plex Mono, monospace">NADP⁺ + H⁺ + 2e⁻</text>
                <text x="671" y="96" textAnchor="middle" fill="#8de06e" fontSize="10.8" fontWeight="700" fontFamily="IBM Plex Mono, monospace">→ NADPH</text>
              </g>
            </svg>

            {/* In-Scene Documentary Caption */}
            <FloatingAnnotation
              key={step.id}
              visible
              xPct={ann.xPct}
              yPct={ann.yPct}
              step={`Step ${step.index}`}
              label={step.shortTitle}
              accent={ann.accent}
            />
          </div>
        </div>
      </ReplayableAnimation>

      {/* Freeflow Step Selector */}
      <div className="flex flex-wrap gap-x-4 gap-y-2">
        {LIGHT_REACTION_STEPS.map((st, idx) => (
          <button
            key={st.id}
            type="button"
            onClick={() => jumpTo(idx)}
            className={`cursor-pointer border-b-2 pb-0.5 font-mono text-[0.7rem] uppercase transition-colors ${
              idx === stepIdx
                ? "border-[#ffd166] text-[#ffd166]"
                : idx < stepIdx
                  ? "border-botanical-sage/50 text-botanical-cream"
                  : "border-transparent text-botanical-sage/75 hover:text-botanical-cream"
            }`}
          >
            {st.index}. {st.shortTitle}
          </button>
        ))}
      </div>

      {/* Integrated Scientific Callout + Next Action */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-t border-botanical-sage/22 pt-4">
        <ScientificCallout
          kind="process"
          tone="dark"
          tag={`Step ${step.index} of ${LIGHT_REACTION_STEPS.length}`}
          label={step.title}
          explanation={step.summary}
          className="max-w-[56ch]"
        />

        <button
          type="button"
          onClick={() => {
            if (isFinished) onJumpCalvin();
            else jumpTo(stepIdx + 1);
          }}
          className="inline-flex shrink-0 cursor-pointer items-center gap-2 border-b-2 border-botanical-cream pb-1 font-mono text-[0.74rem] font-medium text-botanical-cream uppercase hover:border-[#ffd166] hover:text-[#ffd166]"
        >
          <span>{isFinished ? "Follow ATP & NADPH → Calvin Cycle" : "Next Step"}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {isFinished && (
        <ScientificCallout
          kind="fact"
          tone="dark"
          tag="What Just Happened?"
          label="Light Energy Converted to ATP & NADPH"
          explanation="Light excited electrons twice (PSII → PSI). Splitting water released O₂ and replenished electrons, proton pumping spun ATP synthase to charge ATP, and PSI charged NADPH — both ready to power carbon fixation in the stroma."
          className="max-w-none"
        />
      )}
    </div>
  );
}