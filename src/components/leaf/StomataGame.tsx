"use client";

import { useState, type CSSProperties } from "react";
import { CheckCircle2, HelpCircle } from "lucide-react";
import { STOMATA_SCENARIOS, type StomataScenario } from "@/data/livingLeafLab";
import type { MycoExpression } from "@/components/visuals/MycoCompanion";

interface StomataGameProps {
  onMycoNote: (note: string, expression?: MycoExpression) => void;
  onCompleteScenario: (scenarioId: string) => void;
  completedScenarios: Set<string>;
}

export function StomataGame({
  onMycoNote,
  onCompleteScenario,
  completedScenarios,
}: StomataGameProps) {
  const [water, setWater] = useState(76);
  const [light, setLight] = useState(80);
  const [co2, setCo2] = useState(45);
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);

  const scenario: StomataScenario = STOMATA_SCENARIOS[scenarioIdx];

  // Qualitative guard-cell aperture responding to water, light, and CO2
  const waterFactor = Math.max(0.08, Math.min(1, (water - 8) / 72));
  const lightFactor = 0.16 + 0.84 * Math.min(1, light / 85);
  const co2Brake = co2 > 75 ? 0.72 : 1;
  const aperturePct = Math.round(Math.max(4, Math.min(100, waterFactor * lightFactor * co2Brake * 100)));
  const poreHalfW = 3 + (aperturePct / 100) * 34; // px in SVG

  const stateLabel =
    aperturePct > 65
      ? "Wide Open"
      : aperturePct > 30
        ? "Partially Open"
        : "Nearly / Fully Closed";

  const handlePickScenario = (idx: number) => {
    setScenarioIdx(idx);
    setSelectedOption(null);
    setRevealed(false);
    const next = STOMATA_SCENARIOS[idx];
    setWater(next.water);
    setLight(next.light);
    setCo2(next.co2);
    onMycoNote(
      `Scenario ${next.label}: "${next.title}". Predict how guard cells respond before checking the outcome!`,
      "curious"
    );
  };

  const handleCheck = () => {
    if (!selectedOption) return;
    setRevealed(true);
    if (selectedOption === scenario.correctOptionId) {
      onCompleteScenario(scenario.id);
      onMycoNote(scenario.outcomeSummary, "happy");
    } else {
      onMycoNote(scenario.mycoClue, "thinking");
    }
  };

  return (
    <div className="space-y-6 bg-[#0e261e] p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-botanical-sage/20 pb-4">
        <div>
          <p className="font-mono text-[0.7rem] tracking-[0.18em] text-botanical-sage uppercase">
            Stage 03 · Control the Exchange
          </p>
          <h3 className="mt-1 font-serif text-[1.85rem] font-light text-botanical-cream">
            Stomata &amp; Guard Cell Mini-Game
          </h3>
        </div>
        <span className="border border-botanical-sage/35 px-3 py-1 font-mono text-[0.7rem] tracking-[0.12em] text-botanical-moss uppercase">
          Scenarios: {completedScenarios.size} / {STOMATA_SCENARIOS.length}
        </span>
      </div>

      {/* Main Magnified Stoma + Environmental Controls */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
        <div className="relative overflow-hidden border border-botanical-sage/22 bg-[#123025] lg:col-span-7">
          <svg
            viewBox="0 0 460 280"
            className="block h-auto w-full"
            role="img"
            aria-label={`Magnified stoma currently ${stateLabel} at ${aperturePct}% qualitative aperture`}
          >
            {/* Surrounding epidermal cell texture */}
            <rect x="0" y="0" width="460" height="280" fill="#173a2b" />
            <g stroke="#8ba77a" strokeOpacity="0.18" strokeWidth="1" fill="none">
              <path d="M0,72 Q90,56 175,84 T360,64 T460,78" />
              <path d="M0,210 Q110,228 210,196 T460,216" />
              <path d="M74,0 Q94,110 68,280" />
              <path d="M388,0 Q368,125 396,280" />
            </g>

            {/* Dark stomatal pore cavity */}
            <ellipse
              cx="230"
              cy="140"
              rx={poreHalfW}
              ry="72"
              fill="#071510"
              className="transition-all duration-500 ease-out"
            />

            {/* Left Guard Cell */}
            <path
              d={`M ${230 - poreHalfW},60 C ${152 - poreHalfW * 0.4},58 ${132 - poreHalfW * 0.2},105 ${132 - poreHalfW * 0.2},140 C ${132 - poreHalfW * 0.2},175 ${152 - poreHalfW * 0.4},222 ${230 - poreHalfW},220 C ${230 - poreHalfW * 0.92},182 ${230 - poreHalfW * 0.92},98 ${230 - poreHalfW},60 Z`}
              fill="#5d8f56"
              stroke="#d5e0c8"
              strokeWidth="2.4"
              className="transition-all duration-500 ease-out"
            />
            {/* Thickened inner lip of left guard cell */}
            <path
              d={`M ${230 - poreHalfW},66 C ${230 - poreHalfW * 0.92},102 ${230 - poreHalfW * 0.92},178 ${230 - poreHalfW},214`}
              fill="none"
              stroke="#e6edd9"
              strokeWidth="4.2"
              strokeLinecap="round"
              className="transition-all duration-500 ease-out"
            />
            {/* Right Guard Cell */}
            <path
              d={`M ${230 + poreHalfW},60 C ${308 + poreHalfW * 0.4},58 ${328 + poreHalfW * 0.2},105 ${328 + poreHalfW * 0.2},140 C ${328 + poreHalfW * 0.2},175 ${308 + poreHalfW * 0.4},222 ${230 + poreHalfW},220 C ${230 + poreHalfW * 0.92},182 ${230 + poreHalfW * 0.92},98 ${230 + poreHalfW},60 Z`}
              fill="#5d8f56"
              stroke="#d5e0c8"
              strokeWidth="2.4"
              className="transition-all duration-500 ease-out"
            />
            <path
              d={`M ${230 + poreHalfW},66 C ${230 + poreHalfW * 0.92},102 ${230 + poreHalfW * 0.92},178 ${230 + poreHalfW},214`}
              fill="none"
              stroke="#e6edd9"
              strokeWidth="4.2"
              strokeLinecap="round"
              className="transition-all duration-500 ease-out"
            />

            {/* Guard cell chloroplasts */}
            {[
              [230 - poreHalfW - 34, 108],
              [230 - poreHalfW - 44, 146],
              [230 - poreHalfW - 30, 180],
              [230 + poreHalfW + 34, 108],
              [230 + poreHalfW + 44, 146],
              [230 + poreHalfW + 30, 180],
            ].map(([cx, cy], i) => (
              <ellipse key={i} cx={cx} cy={cy} rx="8" ry="5" fill="#9bc77f" className="transition-all duration-500" />
            ))}

            {/* Dynamic CO2 entering & H2O vapor escaping indicators */}
            {aperturePct > 18 && (
              <>
                <g opacity={Math.min(1, aperturePct / 75)}>
                  <circle cx="195" cy="34" r="11" fill="#194735" stroke="#d5e0c8" strokeWidth="1" />
                  <text x="195" y="37" textAnchor="middle" fill="#f3f2e7" fontSize="8" fontFamily="IBM Plex Mono, monospace">CO₂</text>
                  <path d="M195,48 L215,108" stroke="#d5e0c8" strokeWidth="1.4" strokeDasharray="3 3" />
                </g>
                <g opacity={Math.min(1, aperturePct / 70)}>
                  <circle cx="268" cy="242" r="11" fill="#3a6b7d" stroke="#d5eaf5" strokeWidth="1" />
                  <text x="268" y="245" textAnchor="middle" fill="#f3f2e7" fontSize="7.5" fontFamily="IBM Plex Mono, monospace">H₂O</text>
                  <path d="M242,175 L262,226" stroke="#a8d4e8" strokeWidth="1.4" strokeDasharray="3 3" />
                </g>
              </>
            )}

            <text x="18" y="262" fill="#d5e0c8" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              PORE: {stateLabel.toUpperCase()} ({aperturePct}% RELATIVE)
            </text>
          </svg>
        </div>

        {/* Controls */}
        <div className="space-y-4 lg:col-span-5">
          <div className="space-y-1">
            <div className="flex justify-between font-mono text-[0.72rem] uppercase text-botanical-moss">
              <label htmlFor="stomata-water">Water Availability</label>
              <span>{water}%</span>
            </div>
            <input
              id="stomata-water"
              type="range"
              min={5}
              max={100}
              value={water}
              onChange={(e) => {
                const v = Number(e.target.value);
                setWater(v);
                if (v < 28) {
                  onMycoNote("Low soil water! Guard cells lose turgor and narrow the pore to curb dehydration.", "thinking");
                }
              }}
              className="leaf-range"
              style={{ "--slider-pct": `${water}%` } as CSSProperties}
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between font-mono text-[0.72rem] uppercase text-botanical-moss">
              <label htmlFor="stomata-light">Light Level</label>
              <span>{light}%</span>
            </div>
            <input
              id="stomata-light"
              type="range"
              min={0}
              max={100}
              value={light}
              onChange={(e) => setLight(Number(e.target.value))}
              className="leaf-range"
              style={{ "--slider-pct": `${light}%` } as CSSProperties}
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between font-mono text-[0.72rem] uppercase text-botanical-moss">
              <label htmlFor="stomata-co2">Internal / Ambient CO₂</label>
              <span>{co2}%</span>
            </div>
            <input
              id="stomata-co2"
              type="range"
              min={10}
              max={100}
              value={co2}
              onChange={(e) => setCo2(Number(e.target.value))}
              className="leaf-range"
              style={{ "--slider-pct": `${co2}%` } as CSSProperties}
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5 border-t border-botanical-sage/20 pt-3 font-mono text-[0.7rem]">
            <div className="border border-botanical-sage/25 bg-botanical-forest/75 p-2.5">
              <p className="text-botanical-sage uppercase">CO₂ Intake</p>
              <p className="mt-1 text-base text-botanical-cream">
                {aperturePct > 65 ? "High" : aperturePct > 30 ? "Moderate" : "Restricted"}
              </p>
            </div>
            <div className="border border-botanical-sage/25 bg-botanical-forest/75 p-2.5">
              <p className="text-botanical-sage uppercase">Water Loss</p>
              <p className="mt-1 text-base text-[#c6e4f2]">
                {aperturePct > 65 ? "Substantial" : aperturePct > 30 ? "Moderate" : "Low"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Predict-Before-Reveal Scenario Challenge */}
      <div className="border-t border-botanical-sage/20 pt-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[0.72rem] tracking-[0.14em] text-botanical-sage uppercase">
            <HelpCircle className="h-3.5 w-3.5" />
            Predict the Outcome:
          </span>
          {STOMATA_SCENARIOS.map((sc, idx) => {
            const done = completedScenarios.has(sc.id);
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => handlePickScenario(idx)}
                className={`inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 font-mono text-[0.7rem] uppercase transition-colors ${
                  idx === scenarioIdx
                    ? "border-botanical-cream bg-botanical-cream text-botanical-forest"
                    : "border-botanical-sage/30 text-botanical-moss hover:border-botanical-moss"
                }`}
              >
                {done && <CheckCircle2 className="h-3 w-3" />}
                <span>
                  {sc.label}. {sc.title.split(" ")[0]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 border border-botanical-sage/22 bg-botanical-forest/65 p-4">
          <p className="font-mono text-[0.68rem] tracking-[0.14em] text-botanical-sage uppercase">
            {scenario.conditions}
          </p>
          <p className="mt-1.5 font-serif text-[1.3rem] text-botanical-cream">
            {scenario.title}: What is the most likely stomatal response?
          </p>

          <div className="mt-3 flex flex-wrap gap-2.5">
            {scenario.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setSelectedOption(opt.id);
                  setRevealed(false);
                }}
                className={`cursor-pointer border px-3.5 py-2 text-left text-[0.9rem] transition-colors ${
                  selectedOption === opt.id
                    ? "border-botanical-cream bg-botanical-canopy text-botanical-cream"
                    : "border-botanical-sage/30 text-botanical-moss hover:border-botanical-moss"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={!selectedOption}
              onClick={handleCheck}
              className="cursor-pointer border border-botanical-cream bg-botanical-cream px-4 py-1.5 font-mono text-[0.72rem] tracking-[0.14em] text-botanical-forest uppercase transition-opacity disabled:cursor-not-allowed disabled:opacity-45"
            >
              Reveal Explanation
            </button>
          </div>

          {revealed && (
            <div className="mt-4 space-y-1.5 border-t border-botanical-sage/20 pt-3 text-[0.9rem] leading-relaxed text-botanical-cream/92">
              <p>{scenario.outcomeSummary}</p>
              <p className="font-serif text-[0.92rem] italic text-botanical-sage">
                Scientific caveat: {scenario.scienceCaveat}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
