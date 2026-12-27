"use client";

import { useState, useSyncExternalStore } from "react";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { CALVIN_STEPS } from "@/data/livingLeafLab";
import type { MycoExpression } from "@/components/visuals/MycoCompanion";
import {
  AnimatedArrow,
  AnimatedParticle,
  FloatingAnnotation,
  ScientificCallout,
} from "@/components/science";

interface CalvinCycleGameProps {
  onMycoNote: (note: string, expression?: MycoExpression) => void;
  onComplete: () => void;
  onJumpLab: () => void;
}

const CYCLE_PATHS = {
  co2In: "M 190 22 L 190 66",
  fixation: "M 195 72 A 106 106 0 0 1 294 176",
  reduction: "M 294 176 A 106 106 0 0 1 190 282",
  exit: "M 190 282 L 190 326",
  regeneration: "M 190 282 A 106 106 0 0 1 190 70",
};

export function CalvinCycleGame({
  onMycoNote,
  onComplete,
  onJumpLab,
}: CalvinCycleGameProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [solved, setSolved] = useState<Set<string>>(() => new Set());
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const reducedMotion = useSyncExternalStore(
    (cb) => {
      const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
      mql.addEventListener("change", cb);
      return () => mql.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  const step = CALVIN_STEPS[stepIdx];
  const allSolved = solved.size === CALVIN_STEPS.length;

  const handleAnswer = (optId: string) => {
    setSelected(optId);
    if (optId === step.correctId) {
      const next = new Set(solved);
      next.add(step.id);
      setSolved(next);
      setFeedback(step.explanation);
      onMycoNote(step.explanation, "happy");
      if (next.size === CALVIN_STEPS.length) {
        onComplete();
      }
    } else {
      setFeedback(null);
      onMycoNote(step.mycoHint, "thinking");
    }
  };

  return (
    <div className="space-y-6 bg-transparent py-2">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-botanical-sage/25 pb-4">
        <div>
          <p className="font-mono text-[0.7rem] tracking-[0.18em] text-botanical-sage uppercase">
            Stage 06 · Build the Sugar Precursor
          </p>
          <h3 className="mt-1 font-serif text-[2rem] text-botanical-cream">
            The Calvin Cycle (Chloroplast Stroma)
          </h3>
        </div>
        <span className="font-mono text-[0.72rem] text-botanical-moss uppercase">
          Steps Solved: {solved.size} / {CALVIN_STEPS.length}
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
        {/* Bold Animated Circular Carbon Cycle */}
        <div className="relative overflow-hidden bg-[#102c22] p-2 sm:rounded-lg lg:col-span-6">
          <div className="relative mx-auto w-full max-w-[440px]" style={{ aspectRatio: "420 / 360" }}>
            <svg
              viewBox="-20 0 420 360"
              className="block h-full w-full"
              role="img"
              aria-label="Animated Calvin cycle showing 3 CO2 entering fixation, ATP and NADPH powering reduction, 1 net G3P exiting, and 5 G3P regenerating RuBP"
            >
              {/* Faint guide track */}
              <circle cx="190" cy="176" r="106" fill="none" stroke="#8ba77a" strokeOpacity="0.18" strokeWidth="14" />

              <AnimatedArrow id="cc-in" d={CYCLE_PATHS.co2In} color="#79d4ee" strokeWidth={3.2} highlighted={step.phase === "fixation"} />
              <AnimatedArrow id="cc-fix" d={CYCLE_PATHS.fixation} color="#8de06e" strokeWidth={3.4} highlighted={step.phase === "fixation"} dimmed={step.phase !== "fixation"} />
              <AnimatedArrow id="cc-red" d={CYCLE_PATHS.reduction} color="#ffd166" strokeWidth={3.4} highlighted={step.phase === "reduction"} dimmed={step.phase !== "reduction"} />
              <AnimatedArrow id="cc-exit" d={CYCLE_PATHS.exit} color="#f3f2e7" strokeWidth={3.2} highlighted={step.phase === "exit"} dimmed={step.phase !== "exit"} />
              <AnimatedArrow id="cc-reg" d={CYCLE_PATHS.regeneration} color="#e6a772" strokeWidth={3.4} highlighted={step.phase === "regeneration"} dimmed={step.phase !== "regeneration"} />

              {/* Carbon Atom Beads tracing active phase */}
              <AnimatedParticle path={CYCLE_PATHS.co2In} color="#79d4ee" count={2} radius={4} durationSec={2.0} reducedMotion={reducedMotion} />
              <AnimatedParticle
                path={
                  step.phase === "fixation"
                    ? CYCLE_PATHS.fixation
                    : step.phase === "reduction"
                      ? CYCLE_PATHS.reduction
                      : step.phase === "exit"
                        ? CYCLE_PATHS.exit
                        : CYCLE_PATHS.regeneration
                }
                color={
                  step.phase === "reduction"
                    ? "#ffd166"
                    : step.phase === "regeneration"
                      ? "#e6a772"
                      : "#8de06e"
                }
                count={3}
                radius={4.5}
                durationSec={2.8}
                reducedMotion={reducedMotion}
              />

              {/* Unclipped Freeflow Labels around the cycle */}
              <g fontFamily="IBM Plex Mono, monospace" textAnchor="middle">
                <text x="190" y="16" fill="#79d4ee" fontSize="10" fontWeight="700">3 CO₂ IN (3 C)</text>
                <text x="322" y="106" fill={step.phase === "fixation" ? "#8de06e" : "#d5e0c8"} fontSize="9.5" fontWeight="600">1. FIXATION</text>
                <text x="322" y="119" fill="#b7cea6" fontSize="8">RuBP + RuBisCO</text>

                <text x="316" y="256" fill={step.phase === "reduction" ? "#ffd166" : "#d5e0c8"} fontSize="9.5" fontWeight="600">2. REDUCTION</text>
                <text x="316" y="269" fill="#ffd166" fontSize="8">6 ATP · 6 NADPH</text>

                <text x="190" y="342" fill={step.phase === "exit" ? "#ffffff" : "#d5e0c8"} fontSize="10" fontWeight="700">1 NET G3P OUT (3 C)</text>

                <text x="64" y="170" fill={step.phase === "regeneration" ? "#e6a772" : "#d5e0c8"} fontSize="9" fontWeight="600">3. REGENERATE</text>
                <text x="64" y="183" fill="#d5e0c8" fontSize="8">5 G3P → 3 RuBP</text>
                <text x="64" y="195" fill="#ffd166" fontSize="8">3 ATP spent</text>
              </g>
            </svg>

            <FloatingAnnotation
              key={step.phase}
              visible
              xPct={50}
              yPct={50}
              step={`Phase: ${step.phase}`}
              label={step.title}
              detail="Powered by ATP & NADPH from light reactions"
              accent="#ffd166"
            />
          </div>
        </div>

        {/* Guided Interactive Challenge */}
        <div className="space-y-4 lg:col-span-6">
          <div className="flex flex-wrap gap-3">
            {CALVIN_STEPS.map((cs, i) => (
              <button
                key={cs.id}
                type="button"
                onClick={() => {
                  setStepIdx(i);
                  setSelected(null);
                  setFeedback(solved.has(cs.id) ? cs.explanation : null);
                }}
                className={`inline-flex cursor-pointer items-center gap-1 border-b-2 pb-0.5 font-mono text-[0.72rem] uppercase ${
                  i === stepIdx
                    ? "border-[#ffd166] text-[#ffd166]"
                    : solved.has(cs.id)
                      ? "border-[#8de06e] text-[#8de06e]"
                      : "border-transparent text-botanical-moss/75 hover:text-botanical-cream"
                }`}
              >
                {solved.has(cs.id) && <CheckCircle2 className="h-3.5 w-3.5" />}
                <span>Step {i + 1}</span>
              </button>
            ))}
          </div>

          <div className="space-y-3 border-l-2 border-botanical-sage/45 pl-4">
            <p className="font-mono text-[0.68rem] tracking-[0.14em] text-botanical-sage uppercase">
              {step.title}
            </p>
            <p className="font-serif text-[1.4rem] leading-snug text-botanical-cream">
              {step.prompt}
            </p>

            <div className="space-y-2 pt-1">
              {step.options.map((opt) => {
                const isRight = solved.has(step.id) && opt.id === step.correctId;
                const isWrong = selected === opt.id && opt.id !== step.correctId;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleAnswer(opt.id)}
                    className={`flex w-full cursor-pointer items-center justify-between border-b px-2 py-2.5 text-left text-[0.94rem] transition-colors ${
                      isRight
                        ? "border-[#8de06e] bg-botanical-canopy/55 text-botanical-cream"
                        : isWrong
                          ? "border-[#e07a5f] bg-[#361d17]/75 text-[#ffd8cc]"
                          : "border-botanical-sage/25 text-botanical-moss hover:border-botanical-cream hover:text-botanical-cream"
                    }`}
                  >
                    <span>{opt.label}</span>
                    {isRight && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#8de06e]" />}
                    {isWrong && <XCircle className="h-4 w-4 shrink-0 text-[#f08c71]" />}
                  </button>
                );
              })}
            </div>

            {feedback && (
              <p className="pt-2 text-[0.9rem] leading-relaxed text-botanical-cream/92">
                {feedback}
              </p>
            )}
          </div>

          <ScientificCallout
            kind="fact"
            tone="dark"
            tag="Accuracy Note"
            label="G3P, Not Instant Glucose"
            explanation="The Calvin cycle does not assemble a finished glucose molecule in a single step — exported three-carbon G3P feeds downstream synthesis of sucrose, starch, cellulose, and other carbon compounds."
            className="max-w-none"
          />

          <div className="flex flex-wrap items-center gap-5 pt-1">
            {stepIdx < CALVIN_STEPS.length - 1 && (
              <button
                type="button"
                onClick={() => {
                  const next = stepIdx + 1;
                  setStepIdx(next);
                  setSelected(null);
                  setFeedback(solved.has(CALVIN_STEPS[next].id) ? CALVIN_STEPS[next].explanation : null);
                }}
                className="inline-flex cursor-pointer items-center gap-2 border-b-2 border-botanical-sage/55 pb-0.5 font-mono text-[0.72rem] uppercase text-botanical-moss hover:border-botanical-cream hover:text-botanical-cream"
              >
                <span>Next Carbon Step</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={onJumpLab}
              className="inline-flex cursor-pointer items-center gap-2 border-b-2 border-botanical-cream pb-0.5 font-mono text-[0.72rem] font-medium uppercase text-botanical-cream hover:border-[#ffd166] hover:text-[#ffd166]"
            >
              <span>{allSolved ? "Enter Living Plant Lab" : "Try Living Plant Lab"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}