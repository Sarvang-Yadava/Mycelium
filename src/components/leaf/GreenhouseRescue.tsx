"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { Award, CheckCircle2, Sparkles } from "lucide-react";
import { GREENHOUSE_LEVELS, computeQualitativeRate } from "@/data/livingLeafLab";
import type { MycoExpression } from "@/components/visuals/MycoCompanion";

interface GreenhouseRescueProps {
  onMycoNote: (note: string, expression?: MycoExpression) => void;
  onBadgeEarned: () => void;
  solvedLevels: Set<string>;
  onSolveLevel: (levelId: string) => void;
}

export function GreenhouseRescue({
  onMycoNote,
  onBadgeEarned,
  solvedLevels,
  onSolveLevel,
}: GreenhouseRescueProps) {
  const [levelIdx, setLevelIdx] = useState(0);
  const level = GREENHOUSE_LEVELS[levelIdx];
  const [state, setState] = useState(level.initial);

  const sim = useMemo(() => computeQualitativeRate(state), [state]);
  const isLevelSolved = level.check(state) || solvedLevels.has(level.id);
  const allComplete = solvedLevels.size === GREENHOUSE_LEVELS.length;

  const switchLevel = (idx: number) => {
    setLevelIdx(idx);
    const next = GREENHOUSE_LEVELS[idx];
    setState(next.initial);
    onMycoNote(`Zone ${next.number}: ${next.problem}`, "curious");
  };

  const handleCheck = () => {
    if (level.check(state)) {
      const nextCount = solvedLevels.has(level.id) ? solvedLevels.size : solvedLevels.size + 1;
      onSolveLevel(level.id);
      onMycoNote(level.solvedExplanation, "happy");
      if (nextCount >= GREENHOUSE_LEVELS.length) {
        onBadgeEarned();
      }
    } else {
      onMycoNote(level.clue, "thinking");
    }
  };

  return (
    <div className="space-y-5 bg-[#0e261e] p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-botanical-sage/20 pb-4">
        <div>
          <p className="font-mono text-[0.7rem] tracking-[0.18em] text-botanical-sage uppercase">
            Stage 08 · Multi-Level Challenge
          </p>
          <h3 className="mt-1 font-serif text-[1.85rem] font-light text-botanical-cream">
            The Greenhouse Rescue
          </h3>
        </div>

        <span className="inline-flex items-center gap-1.5 border border-botanical-sage/35 px-3 py-1 font-mono text-[0.7rem] text-botanical-moss uppercase">
          {allComplete && <Sparkles className="h-3.5 w-3.5" />}
          <span>Zones Stabilized: {solvedLevels.size} / {GREENHOUSE_LEVELS.length}</span>
        </span>
      </div>

      {/* Level Progress Path */}
      <div className="flex flex-wrap gap-2">
        {GREENHOUSE_LEVELS.map((lv, i) => {
          const done = solvedLevels.has(lv.id);
          return (
            <button
              key={lv.id}
              type="button"
              onClick={() => switchLevel(i)}
              className={`inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 font-mono text-[0.7rem] uppercase transition-colors ${
                i === levelIdx
                  ? "border-botanical-cream bg-botanical-cream text-botanical-forest"
                  : done
                    ? "border-botanical-moss/55 bg-botanical-canopy/75 text-botanical-cream"
                    : "border-botanical-sage/28 text-botanical-moss/85 hover:border-botanical-sage"
              }`}
            >
              {done && <CheckCircle2 className="h-3 w-3" />}
              <span>{lv.number}. {lv.title.replace("The ", "")}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Greenhouse Interior + Controls */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="overflow-hidden border border-botanical-sage/22 bg-[#102c22] lg:col-span-6">
          <svg viewBox="0 0 380 260" className="block h-auto w-full" role="img" aria-label={`Conservatory greenhouse status for ${level.title}`}>
            {/* Glasshouse Arched Roof */}
            <path d="M24,228 L24,104 C24,42 108,16 190,16 C272,16 356,42 356,104 L356,228 Z" fill="#17382c" stroke="#d5e0c8" strokeOpacity="0.45" strokeWidth="2.2" />
            <line x1="190" y1="16" x2="190" y2="228" stroke="#d5e0c8" strokeOpacity="0.16" />
            <line x1="24" y1="108" x2="356" y2="108" stroke="#d5e0c8" strokeOpacity="0.16" />

            {/* Overhead Grow-Lamp Glow */}
            <polygon
              points="136,42 244,42 322,226 58,226"
              fill="#f5eab8"
              fillOpacity={Math.max(0.03, state.light / 340)}
            />
            <rect x="148" y="34" width="84" height="10" rx="4" fill="#f5eab8" fillOpacity={Math.max(0.2, state.light / 100)} />

            {/* Thermal tint */}
            {state.temperature > 32 && (
              <rect x="26" y="18" width="328" height="210" fill="#d97a4b" fillOpacity={(state.temperature - 32) / 65} />
            )}
            {state.temperature < 14 && (
              <rect x="26" y="18" width="328" height="210" fill="#8ec2db" fillOpacity={(14 - state.temperature) / 55} />
            )}

            {/* Bench & Terracotta Pot */}
            <rect x="34" y="218" width="312" height="14" fill="#3b2f24" />
            <polygon points="154,186 226,186 218,218 162,218" fill="#8d5c40" stroke="#5b3b28" />

            {/* Conservatory Plant reacting to conditions */}
            <path d="M190,186 L190,118" stroke="#5a8f58" strokeWidth="5.5" fill="none" />
            <path
              d="M190,152 C148,122 114,132 108,158 C144,174 172,168 190,152 Z"
              fill={sim.rate > 60 ? "#519256" : sim.rate > 35 ? "#6d884d" : "#6c6943"}
              stroke="#d5e0c8"
              strokeWidth="1.2"
              transform={`rotate(${state.water < 35 ? -18 : 0} 190 152)`}
            />
            <path
              d="M190,142 C232,110 268,122 272,148 C236,166 208,160 190,142 Z"
              fill={sim.rate > 60 ? "#519256" : sim.rate > 35 ? "#6d884d" : "#6c6943"}
              stroke="#d5e0c8"
              strokeWidth="1.2"
              transform={`rotate(${state.water < 35 ? 18 : 0} 190 142)`}
            />
            <path
              d="M190,120 C172,86 190,66 208,72 C218,92 206,110 190,120 Z"
              fill={sim.rate > 60 ? "#5da061" : "#6d884d"}
              stroke="#d5e0c8"
              strokeWidth="1.2"
            />

            <text x="190" y="248" textAnchor="middle" fill="#d5e0c8" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              RELATIVE RATE: {sim.rate}/100 · LIMITING: {sim.limitingFactor.toUpperCase()}
            </text>
          </svg>
        </div>

        <div className="space-y-3 lg:col-span-6">
          <div className="border border-botanical-sage/22 bg-botanical-forest/65 p-4">
            <p className="font-mono text-[0.68rem] tracking-[0.14em] text-botanical-sage uppercase">
              Zone {level.number} · {level.concept}
            </p>
            <h4 className="mt-1 font-serif text-[1.5rem] text-botanical-cream">{level.title}</h4>
            <p className="mt-1 text-[0.9rem] text-botanical-cream/86">{level.problem}</p>
            <p className="mt-2 font-mono text-[0.72rem] text-botanical-moss">{level.objective}</p>
          </div>

          {[
            { key: "light" as const, label: "Light", min: 0, max: 100, unit: "%" },
            { key: "co2" as const, label: "CO₂", min: 0, max: 100, unit: "%" },
            { key: "water" as const, label: "Water", min: 5, max: 100, unit: "%" },
            { key: "temperature" as const, label: "Temp", min: 4, max: 46, unit: " °C" },
          ].map((c) => {
            const val = state[c.key];
            const pct = ((val - c.min) / (c.max - c.min)) * 100;
            return (
              <div key={c.key} className="space-y-0.5">
                <div className="flex justify-between font-mono text-[0.7rem] text-botanical-moss uppercase">
                  <label htmlFor={`gh-${c.key}`}>{c.label}</label>
                  <span>{val}{c.unit}</span>
                </div>
                <input
                  id={`gh-${c.key}`}
                  type="range"
                  min={c.min}
                  max={c.max}
                  value={val}
                  onChange={(e) => setState((prev) => ({ ...prev, [c.key]: Number(e.target.value) }))}
                  className="leaf-range"
                  style={{ "--slider-pct": `${pct}%` } as CSSProperties}
                />
              </div>
            );
          })}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleCheck}
              className="cursor-pointer border border-botanical-cream bg-botanical-cream px-4 py-2 font-mono text-[0.72rem] font-medium uppercase text-botanical-forest hover:bg-botanical-moss"
            >
              Test Zone Stability
            </button>
            {isLevelSolved && levelIdx < GREENHOUSE_LEVELS.length - 1 && (
              <button
                type="button"
                onClick={() => switchLevel(levelIdx + 1)}
                className="cursor-pointer border border-botanical-moss/55 px-4 py-2 font-mono text-[0.72rem] uppercase text-botanical-cream hover:bg-botanical-canopy"
              >
                Next Zone →
              </button>
            )}
          </div>
        </div>
      </div>

      {allComplete && (
        <div className="flex flex-wrap items-center gap-4 border border-botanical-moss/60 bg-botanical-canopy/60 p-4">
          <Award className="h-9 w-9 shrink-0 text-botanical-cream" strokeWidth={1.5} />
          <div>
            <p className="font-mono text-[0.7rem] tracking-[0.16em] text-botanical-moss uppercase">
              Discovery Badge Unlocked
            </p>
            <p className="font-serif text-[1.4rem] text-botanical-cream">
              Botanical Steward — Living Leaf Lab Complete
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
