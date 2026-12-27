"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { ArrowRight } from "lucide-react";
import { BIOMES, type BiomeId } from "@/data/survivalLab";
import { FloatingAnnotation, ReplayableAnimation } from "@/components/science";

const SEQUENCE_STEPS = [
  {
    id: "seed",
    label: "A single seed drifts into darkness…",
    detail: "Every extreme environment demands a distinct evolutionary strategy.",
    bg: "#0c1d16",
    x: 50,
    y: 26,
  },
  {
    id: "desert",
    label: "Desert sand whips across sun-baked dunes",
    detail: "Pleated succulent stems store water; spines calm drying wind.",
    bg: "#4a3620",
    x: 68,
    y: 28,
  },
  {
    id: "rainforest",
    label: "Downpours unfold towering emerald canopies",
    detail: "Drip-tip leaves shed rain while vines and epiphytes climb for light.",
    bg: "#123827",
    x: 50,
    y: 24,
  },
  {
    id: "mangrove",
    label: "Tidal saltwater weaves between arched roots",
    detail: "Prop roots and pneumatophores breathe above oxygen-poor mud.",
    bg: "#163b3e",
    x: 64,
    y: 28,
  },
  {
    id: "tundra",
    label: "Snow settles over low permafrost cushions",
    detail: "Compact domes trap warm air through fleeting arctic summers.",
    bg: "#243740",
    x: 38,
    y: 26,
  },
];

interface FourWorldsIntroProps {
  discoveredIds: Set<string>;
  onSelectBiome: (biome: BiomeId) => void;
}

export function FourWorldsIntro({ discoveredIds, onSelectBiome }: FourWorldsIntroProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  const reducedMotion = useSyncExternalStore(
    (cb) => {
      const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
      mql.addEventListener("change", cb);
      return () => mql.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  useEffect(() => {
    if (!playing || reducedMotion) return;
    const t = window.setInterval(() => {
      setStepIdx((prev) => (prev + 1) % SEQUENCE_STEPS.length);
    }, 2800);
    return () => window.clearInterval(t);
  }, [playing, reducedMotion]);

  const current = SEQUENCE_STEPS[stepIdx];

  return (
    <div className="space-y-6 bg-transparent py-2">
      <ReplayableAnimation
        eyebrow="Stage 01 · The Art of Survival"
        title="Four Extreme Worlds"
        stageIndex={stepIdx}
        totalStages={SEQUENCE_STEPS.length}
        playing={playing && !reducedMotion}
        onTogglePlay={() => setPlaying((p) => !p)}
        onReplay={() => {
          setStepIdx(0);
          setPlaying(true);
        }}
        onPrevStage={() => {
          setPlaying(false);
          setStepIdx((i) => (i - 1 + SEQUENCE_STEPS.length) % SEQUENCE_STEPS.length);
        }}
        onNextStage={() => {
          setPlaying(false);
          setStepIdx((i) => (i + 1) % SEQUENCE_STEPS.length);
        }}
        tone="dark"
      >
        <div
          className="relative overflow-hidden transition-colors duration-700 sm:rounded-lg"
          style={{ backgroundColor: current.bg }}
        >
          <div className="relative w-full" style={{ aspectRatio: "760 / 280" }}>
            <svg
              viewBox="0 0 760 280"
              className="pointer-events-none block h-full w-full"
              role="img"
              aria-label={current.label}
            >
              {/* Atmospheric Sun / Light Glow */}
              <circle
                cx={stepIdx === 1 ? "612" : stepIdx === 4 ? "180" : "380"}
                cy={stepIdx === 0 ? "102" : "74"}
                r={stepIdx === 0 ? "34" : "86"}
                fill={stepIdx === 1 ? "#f2cb8a" : stepIdx === 4 ? "#d9ebf2" : "#d5e0c8"}
                fillOpacity={stepIdx === 0 ? "0.26" : "0.18"}
                className="transition-all duration-700"
              />

              {/* Glowing Seed falling into each world */}
              <g
                className="transition-transform duration-700 ease-in-out"
                style={{
                  transform: `translate(380px, ${stepIdx === 0 ? 116 : 196}px)`,
                }}
              >
                <circle r="20" fill="#f5eab8" fillOpacity={stepIdx === 0 ? "0.3" : "0.12"} />
                <path
                  d="M 0 -13 C 9 -6 10 8 0 13 C -10 8 -9 -6 0 -13 Z"
                  fill="#ebd9a7"
                  stroke="#102d23"
                  strokeWidth="1.2"
                />
                <path d="M 0 -8 L 0 9" stroke="#7d6738" strokeWidth="1.1" />
              </g>

              {/* DESERT */}
              {stepIdx === 1 && (
                <g>
                  <path d="M0,206 Q190,152 380,192 T760,174 L760,280 L0,280 Z" fill="#9c7542" />
                  <path d="M0,234 Q240,198 510,228 T760,214 L760,280 L0,280 Z" fill="#78562d" />
                  {/* Pleated Saguaro silhouettes with arms */}
                  <g fill="#457044" stroke="#284227" strokeWidth="1.2">
                    <path d="M188,212 L188,128 C188,116 208,116 208,128 L208,212 Z" />
                    <path d="M188,166 L166,166 Q158,166 158,154 L158,134 Q158,126 166,126 Q172,126 172,134 L172,154 L188,154" />
                    <path d="M208,158 L228,158 Q236,158 236,146 L236,130 Q236,123 229,123 Q223,123 223,130 L223,146 L208,146" />
                    <path d="M552,208 L552,146 C552,136 568,136 568,146 L568,208 Z" />
                  </g>
                  {/* Vertical ribs */}
                  <line x1="194" y1="126" x2="194" y2="208" stroke="#6d9c68" strokeWidth="1" opacity="0.6" />
                  <line x1="202" y1="126" x2="202" y2="208" stroke="#6d9c68" strokeWidth="1" opacity="0.6" />
                  {/* Shallow horizontal sand wind lines */}
                  <path d="M80,192 Q150,182 220,190 M420,186 Q500,174 580,184" stroke="#f2cb8a" strokeOpacity="0.45" strokeWidth="1.8" strokeDasharray="10 8" fill="none" />
                </g>
              )}

              {/* RAINFOREST */}
              {stepIdx === 2 && (
                <g>
                  <path d="M0,214 Q220,194 440,210 T760,196 L760,280 L0,280 Z" fill="#0d291c" />
                  {/* Buttressed canopy trunks + hanging lianas */}
                  {[115, 275, 515, 650].map((tx, idx) => (
                    <g key={tx}>
                      <path
                        d={`M${tx - 24},232 Q${tx - 10},196 ${tx - 10},88 L${tx + 10},88 Q${tx + 10},196 ${tx + 24},232 Z`}
                        fill={idx % 2 === 0 ? "#1a4230" : "#153627"}
                      />
                      <path
                        d={`M${tx - 78},92 C${tx - 64},48 ${tx + 44},40 ${tx + 78},86 C${tx + 50},118 ${tx - 50},118 ${tx - 78},92 Z`}
                        fill={idx % 2 === 0 ? "#38784c" : "#2b613d"}
                      />
                      <path
                        d={`M${tx + 34},104 C${tx + 46},144 ${tx + 26},170 ${tx + 38},196`}
                        stroke="#68a164"
                        strokeWidth="1.8"
                        fill="none"
                        strokeOpacity="0.65"
                      />
                    </g>
                  ))}
                  {/* Rainfall */}
                  {[140, 210, 310, 420, 520, 620, 690, 470, 250].map((rx, i) => (
                    <line key={i} x1={rx} y1={24 + (i % 4) * 34} x2={rx - 10} y2={52 + (i % 4) * 34} stroke="#cfe6f0" strokeOpacity="0.52" strokeWidth="1.4" strokeLinecap="round" />
                  ))}
                </g>
              )}

              {/* MANGROVE COAST */}
              {stepIdx === 3 && (
                <g>
                  <rect x="0" y="190" width="760" height="90" fill="#28585b" fillOpacity="0.92" />
                  <path d="M0,196 Q95,186 190,196 T380,196 T570,196 T760,196" stroke="#b9e2df" strokeOpacity="0.55" strokeWidth="2.2" fill="none" />
                  <path d="M40,224 Q180,214 320,224 T680,222" stroke="#bfe5e3" strokeOpacity="0.28" strokeWidth="1.6" fill="none" />
                  {/* Arching prop roots + leafy crown */}
                  <path d="M214,132 C178,166 156,204 148,236 M220,132 C196,170 190,206 184,236 M226,132 C228,172 232,204 238,236 M232,132 C264,166 286,202 296,236" stroke="#755a3e" strokeWidth="6.5" strokeLinecap="round" fill="none" />
                  <path d="M138,118 C148,74 282,66 306,114 C272,144 172,144 138,118 Z" fill="#3a7558" />
                  {/* Hanging viviparous propagule */}
                  <line x1="274" y1="128" x2="274" y2="162" stroke="#a6c97a" strokeWidth="4.5" strokeLinecap="round" />
                  {/* Spiky breathing pneumatophores */}
                  {[486, 510, 536, 560, 588, 616, 642].map((px, i) => (
                    <line key={px} x1={px} y1={172 + (i % 2) * 8} x2={px} y2="214" stroke="#7a6144" strokeWidth="3.8" strokeLinecap="round" />
                  ))}
                </g>
              )}

              {/* ARCTIC TUNDRA */}
              {stepIdx === 4 && (
                <g>
                  <path d="M0,192 L120,116 L246,166 L418,98 L586,154 L760,112 L760,280 L0,280 Z" fill="#647f8c" fillOpacity="0.58" />
                  <path d="M376,120 L418,98 L460,122 L434,126 L418,116 L396,128 Z" fill="#f0f5f7" fillOpacity="0.88" />
                  <path d="M0,214 Q250,194 520,210 T760,202 L760,280 L0,280 Z" fill="#d8e6eb" />
                  {/* Low Moss Campion Cushion Domes with pink blooms */}
                  <ellipse cx="290" cy="210" rx="34" ry="15" fill="#4f7c54" />
                  <ellipse cx="486" cy="208" rx="30" ry="13" fill="#5e8761" />
                  {[274, 290, 308, 474, 492].map((bx, i) => (
                    <circle key={bx} cx={bx} cy={202 + (i % 2) * 4} r="3.4" fill="#ebb2c4" />
                  ))}
                  {/* Snowfall */}
                  {[80, 170, 290, 410, 530, 640, 720, 350, 580].map((sx, i) => (
                    <circle key={i} cx={sx} cy={36 + (i % 4) * 32} r="3" fill="#f3f8fa" fillOpacity="0.82" />
                  ))}
                </g>
              )}
            </svg>

            <FloatingAnnotation
              key={current.id}
              visible
              xPct={current.x}
              yPct={current.y}
              step={`World 0${stepIdx + 1}`}
              label={current.label}
              detail={current.detail}
              accent="#ffd166"
            />
          </div>
        </div>
      </ReplayableAnimation>

      {/* Freeflow Open Environment Portals */}
      <div className="grid gap-6 border-t border-botanical-sage/22 pt-6 sm:grid-cols-2">
        {BIOMES.map((biome) => {
          const foundCount = biome.discoveries.filter((d) => discoveredIds.has(d.id)).length;
          return (
            <button
              key={biome.id}
              type="button"
              onClick={() => onSelectBiome(biome.id)}
              className="group flex cursor-pointer flex-col justify-between border-b border-botanical-sage/28 pb-5 text-left transition-all duration-300 hover:border-botanical-cream"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[0.68rem] tracking-[0.12em] uppercase">
                  <span style={{ color: biome.accent }}>{biome.difficulty}</span>
                  <span className="text-botanical-moss/80">
                    {foundCount} / {biome.discoveries.length} Found
                  </span>
                </div>
                <h4 className="mt-2 font-serif text-[1.8rem] leading-tight text-botanical-cream group-hover:text-white">
                  {biome.name}
                </h4>
                <p className="font-serif text-sm italic text-botanical-sage">
                  {biome.subtitle}
                </p>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-botanical-moss/90">
                  {biome.preview}
                </p>
              </div>
              <div className="mt-4 flex items-center gap-2 font-mono text-[0.72rem] tracking-[0.14em] text-botanical-cream uppercase">
                <span>Enter World</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}