"use client";

import { useMemo, useState } from "react";
import { classifyUsdaTexture } from "@/data/soilExplorer";
import { ContentTag } from "@/components/ui/ContentTag";

interface SoilTextureExperimentProps {
  onReactMyco?: (line: string) => void;
}

/**
 * Computes triangle point (x, y) inside an equilateral triangle:
 * bottom-left = 100% Sand (20, 210)
 * bottom-right = 100% Silt (240, 210)
 * top = 100% Clay (130, 19.5)
 */
function ternaryToXY(sandPct: number, siltPct: number, clayPct: number) {
  const s = sandPct / 100;
  const si = siltPct / 100;
  const c = clayPct / 100;
  const x = s * 20 + si * 240 + c * 130;
  const y = s * 210 + si * 210 + c * 20;
  return { x, y };
}

export function SoilTextureExperiment({
  onReactMyco,
}: SoilTextureExperimentProps) {
  const [sand, setSand] = useState(40);
  const [silt, setSilt] = useState(40);
  const [clay, setClay] = useState(20);

  // Keep sliders strictly summing to 100%
  const updateMix = (target: "sand" | "silt" | "clay", rawVal: number) => {
    const val = Math.max(0, Math.min(100, Math.round(rawVal)));
    const remaining = 100 - val;

    let nextSand = sand;
    let nextSilt = silt;
    let nextClay = clay;

    if (target === "sand") {
      nextSand = val;
      const other = silt + clay;
      nextSilt = other > 0 ? Math.round((silt / other) * remaining) : Math.round(remaining / 2);
      nextClay = remaining - nextSilt;
    } else if (target === "silt") {
      nextSilt = val;
      const other = sand + clay;
      nextSand = other > 0 ? Math.round((sand / other) * remaining) : Math.round(remaining / 2);
      nextClay = remaining - nextSand;
    } else {
      nextClay = val;
      const other = sand + silt;
      nextSand = other > 0 ? Math.round((sand / other) * remaining) : Math.round(remaining / 2);
      nextSilt = remaining - nextSand;
    }

    setSand(nextSand);
    setSilt(nextSilt);
    setClay(nextClay);

    const cls = classifyUsdaTexture(nextSand, nextSilt, nextClay);
    onReactMyco?.(cls.mycoLine);
  };

  const result = useMemo(() => classifyUsdaTexture(sand, silt, clay), [sand, silt, clay]);
  const pt = useMemo(() => ternaryToXY(sand, silt, clay), [sand, silt, clay]);

  const applyPreset = (s: number, si: number, c: number) => {
    setSand(s);
    setSilt(si);
    setClay(c);
    onReactMyco?.(classifyUsdaTexture(s, si, c).mycoLine);
  };

  return (
    <div className="space-y-6 border border-botanical-sage/24 bg-botanical-forest/55 p-5 sm:p-7">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-botanical-sage/18 pb-4">
        <div>
          <ContentTag type="EXPERIMENT" tone="dark" />
          <h4 className="text-section-title mt-2.5 font-serif font-light text-botanical-cream">
            USDA Soil Texture Experiment
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { label: "Sandy", s: 88, si: 8, c: 4 },
            { label: "Loam", s: 40, si: 40, c: 20 },
            { label: "Silt Loam", s: 20, si: 64, c: 16 },
            { label: "Clay", s: 18, si: 22, c: 60 },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => applyPreset(preset.s, preset.si, preset.c)}
              className="cursor-pointer border border-botanical-sage/28 px-2.5 py-1 font-mono text-[0.68rem] tracking-[0.08em] text-botanical-moss uppercase transition-colors hover:border-botanical-cream hover:text-botanical-cream"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid items-center gap-8 md:grid-cols-12">
        {/* Sliders + Particle Size Zoom */}
        <div className="space-y-5 md:col-span-6">
          {[
            { id: "sand" as const, label: "Sand (2.0 – 0.05 mm)", value: sand, color: "#c9b38b" },
            { id: "silt" as const, label: "Silt (0.05 – 0.002 mm)", value: silt, color: "#9da994" },
            { id: "clay" as const, label: "Clay (< 0.002 mm)", value: clay, color: "#8c674f" },
          ].map((axis) => (
            <label key={axis.id} className="block space-y-1.5">
              <div className="flex items-baseline justify-between font-mono text-[0.75rem]">
                <span className="text-botanical-cream">{axis.label}</span>
                <span style={{ color: axis.color }}>{axis.value}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={axis.value}
                onChange={(e) => updateMix(axis.id, Number(e.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-forest-950 accent-[#8ba77a]"
              />
            </label>
          ))}

          {/* Live relative grain texture preview */}
          <div className="border border-botanical-sage/20 bg-forest-950/75 p-3">
            <p className="mb-2 font-mono text-[0.65rem] tracking-[0.14em] text-botanical-sage uppercase">
              Illustrative Relative Grain Mix
            </p>
            <svg viewBox="0 0 260 66" className="h-14 w-full" fill="none" aria-hidden="true">
              {/* Coarse sand circles */}
              {Array.from({ length: Math.round((sand / 100) * 14) }).map((_, i) => (
                <circle
                  key={`sa-${i}`}
                  cx={18 + ((i * 53) % 224)}
                  cy={16 + ((i * 29) % 34)}
                  r={7 + (i % 3)}
                  fill="#c9b38b"
                  fillOpacity="0.82"
                />
              ))}
              {/* Medium silt specks */}
              {Array.from({ length: Math.round((silt / 100) * 26) }).map((_, i) => (
                <circle
                  key={`si-${i}`}
                  cx={10 + ((i * 41) % 240)}
                  cy={10 + ((i * 19) % 46)}
                  r={3.2}
                  fill="#9da994"
                  fillOpacity="0.82"
                />
              ))}
              {/* Microscopic flat clay plates */}
              {Array.from({ length: Math.round((clay / 100) * 32) }).map((_, i) => (
                <rect
                  key={`cl-${i}`}
                  x={8 + ((i * 37) % 244)}
                  y={8 + ((i * 23) % 50)}
                  width="6"
                  height="2"
                  rx="1"
                  fill="#b58363"
                  fillOpacity="0.9"
                />
              ))}
            </svg>
          </div>
        </div>

        {/* Live USDA Texture Triangle Plot + Official Class Result */}
        <div className="space-y-4 md:col-span-6">
          <div className="flex justify-center border border-botanical-sage/20 bg-forest-950/75 p-4">
            <svg viewBox="0 0 260 232" className="w-full max-w-[260px]" fill="none">
              <polygon
                points="130,20 20,210 240,210"
                fill="#194735"
                fillOpacity="0.52"
                stroke="#8ba77a"
                strokeWidth="1.4"
              />
              {/* Subtle ternary gridlines */}
              {[0.2, 0.4, 0.6, 0.8].map((t) => {
                const lx = 20 + (130 - 20) * t;
                const ly = 210 + (20 - 210) * t;
                const rx = 240 + (130 - 240) * t;
                const ry = 210 + (20 - 210) * t;
                const bx = 20 + (240 - 20) * t;
                return (
                  <g key={t} opacity="0.26">
                    <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#d5e0c8" strokeWidth="0.8" />
                    <line x1={lx} y1={ly} x2={bx} y2={210} stroke="#d5e0c8" strokeWidth="0.8" />
                  </g>
                );
              })}

              {/* Axis labels */}
              <text x="130" y="13" fill="#d5e0c8" fontSize="9.5" textAnchor="middle" fontFamily="monospace">
                CLAY (100%)
              </text>
              <text x="20" y="226" fill="#c9b38b" fontSize="9.5" textAnchor="start" fontFamily="monospace">
                SAND
              </text>
              <text x="240" y="226" fill="#9da994" fontSize="9.5" textAnchor="end" fontFamily="monospace">
                SILT
              </text>

              {/* Live plotted mixture marker */}
              <circle
                cx={pt.x}
                cy={pt.y}
                r="7"
                fill="#f3f2e7"
                stroke="#102d23"
                strokeWidth="2.2"
              />
              <circle cx={pt.x} cy={pt.y} r="12" stroke="#d5e0c8" strokeWidth="1" strokeDasharray="2 3" />
            </svg>
          </div>

          <div className="border-l-2 border-botanical-moss bg-forest-950/60 p-4">
            <p className="font-mono text-[0.68rem] tracking-[0.14em] text-botanical-sage uppercase">
              USDA Texture Classification
            </p>
            <h5 className="mt-1 font-serif text-[1.7rem] leading-tight text-botanical-cream">
              {result.name}
            </h5>
            <p className="mt-1.5 text-[0.9rem] leading-relaxed text-botanical-moss/92">
              {result.summary}
            </p>
            <dl className="mt-3 grid grid-cols-3 gap-2 border-t border-botanical-sage/18 pt-2.5 text-[0.75rem]">
              <div>
                <dt className="font-mono text-[0.64rem] text-botanical-sage uppercase">Drainage</dt>
                <dd className="text-botanical-cream">{result.drainage}</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.64rem] text-botanical-sage uppercase">Retention</dt>
                <dd className="text-botanical-cream">{result.retention}</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.64rem] text-botanical-sage uppercase">Aeration</dt>
                <dd className="text-botanical-cream">{result.aeration}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <p className="text-[0.8125rem] text-botanical-moss/78">
        Classification follows the official 12-class USDA NRCS Soil Texture Triangle boundaries.{" "}
        <a
          href="https://www.nrcs.usda.gov/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-botanical-sage/60 underline-offset-2 hover:text-botanical-cream"
        >
          USDA NRCS Soil Science Reference
        </a>
      </p>
    </div>
  );
}
