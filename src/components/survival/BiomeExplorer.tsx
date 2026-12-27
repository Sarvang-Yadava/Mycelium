"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CheckCircle2, Pickaxe, XCircle } from "lucide-react";
import { BIOMES, type BiomeDiscovery, type BiomeId } from "@/data/survivalLab";
import type { MycoExpression } from "@/components/visuals/MycoCompanion";

interface BiomeExplorerProps {
  activeBiome: BiomeId;
  onChangeBiome: (id: BiomeId) => void;
  discoveredIds: Set<string>;
  onDiscover: (item: BiomeDiscovery, biomeId: BiomeId) => void;
  onCompleteGame: (badgeId: string, note: string) => void;
  onMycoNote: (note: string, expression?: MycoExpression) => void;
  onOpenTopic: (topicId: string) => void;
}

const SEASON_STEPS = ["Winter Freeze", "Spring Thaw", "Peak Midnight Sun", "Seed Set", "Frost Returns"];

export function BiomeExplorer({
  activeBiome,
  onChangeBiome,
  discoveredIds,
  onDiscover,
  onCompleteGame,
  onMycoNote,
  onOpenTopic,
}: BiomeExplorerProps) {
  const biome = BIOMES.find((b) => b.id === activeBiome) ?? BIOMES[0];
  const [selectedId, setSelectedId] = useState<string>(biome.discoveries[0].id);
  const [dugRoots, setDugRoots] = useState(false);
  const [seasonIdx, setSeasonIdx] = useState(0);
  const [tideHigh, setTideHigh] = useState(false);
  const [canopyChoice, setCanopyChoice] = useState<string | null>(null);
  const [droughtChoice, setDroughtChoice] = useState<string | null>(null);
  const [mangroveZone, setMangroveZone] = useState<{ seaward: string; upper: string }>({
    seaward: "",
    upper: "",
  });

  const activeDiscovery =
    biome.discoveries.find((d) => d.id === selectedId) ?? biome.discoveries[0];

  const handleSelectBiome = (id: BiomeId) => {
    onChangeBiome(id);
    const next = BIOMES.find((b) => b.id === id);
    if (next) {
      setSelectedId(next.discoveries[0].id);
      onMycoNote(
        `Welcome to ${next.name}! Click glowing pins to explore adaptations, then test your choices in the animated mini-game below.`,
        "curious"
      );
    }
  };

  const handleSelectPoint = (item: BiomeDiscovery) => {
    setSelectedId(item.id);
    onDiscover(item, biome.id);
    onMycoNote(item.mycoLine, "curious");
  };

  const desertWrong = droughtChoice === "open-day";
  const desertRight = droughtChoice === "cam-store";
  const rfWrong = canopyChoice === "thick-small";
  const rfRight = canopyChoice === "climb";
  const mgSeawardWrong = mangroveZone.seaward === "Oak (taproot)";
  const mgSeawardRight = mangroveZone.seaward === "Rhizophora (prop roots)";
  const mgUpperWrong = mangroveZone.upper === "Cactus";
  const mgUpperRight = mangroveZone.upper === "Avicennia (pneumatophores)";

  return (
    <div className="space-y-5 bg-[#0e261e] p-5 sm:p-6">
      {/* Biome Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-botanical-sage/20 pb-4">
        <div className="flex flex-wrap gap-1.5">
          {BIOMES.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => handleSelectBiome(b.id)}
              className={`cursor-pointer border px-3 py-1.5 font-mono text-[0.7rem] tracking-[0.1em] uppercase transition-colors ${
                b.id === activeBiome
                  ? "border-botanical-cream bg-botanical-cream text-botanical-forest"
                  : "border-botanical-sage/28 text-botanical-moss hover:border-botanical-cream"
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onOpenTopic(biome.topicId)}
          className="inline-flex cursor-pointer items-center gap-1 font-mono text-[0.7rem] text-botanical-sage uppercase hover:text-botanical-cream"
        >
          <span>Atlas Biome Entry</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Rich Animated Interactive Biome Stage — responds directly to mini-game choices! */}
      <div className="relative overflow-hidden border border-botanical-sage/24 bg-[#102b21]">
        <svg viewBox="0 0 760 350" className="block h-auto w-full" role="img" aria-label={`Interactive illustrated environment for ${biome.name}`}>
          {/* DESERT */}
          {biome.id === "desert" && (
            <>
              <rect
                width="760"
                height="350"
                fill={desertRight ? "#1b2838" : desertWrong ? "#5a341c" : "#3a2c1d"}
                className="transition-colors duration-700"
              />
              {/* Single celestial body per state: Moon during CAM night mode, Sun during day */}
              {desertRight ? (
                <g>
                  <circle cx="620" cy="68" r="30" fill="#f8f3dc" />
                  <circle cx="634" cy="60" r="26" fill="#1b2838" />
                  {[120, 220, 340, 460, 540].map((sx, i) => (
                    <circle key={i} cx={sx} cy={38 + (i % 3) * 26} r="2.2" fill="#f8f3dc" fillOpacity="0.8" />
                  ))}
                </g>
              ) : (
                <g>
                  <circle cx="620" cy="68" r={desertWrong ? "44" : "36"} fill="#f3c987" fillOpacity="0.9" />
                  <circle cx="620" cy="68" r={desertWrong ? "102" : "78"} fill="#f3c987" fillOpacity={desertWrong ? "0.28" : "0.16"} />
                </g>
              )}
              <path d="M0,185 L120,126 L260,178 L420,118 L610,176 L760,148 L760,350 L0,350 Z" fill={desertRight ? "#3f3831" : "#6b4e2f"} className="transition-colors duration-700" />
              <path d="M0,224 Q190,192 380,220 T760,206 L760,350 L0,350 Z" fill={desertRight ? "#5d4e3b" : "#9c7542"} className="transition-colors duration-700" />
              <rect x="0" y="266" width="760" height="84" fill={dugRoots ? "#4b3622" : desertRight ? "#4c3e2f" : "#7b5a34"} className="transition-colors duration-500" />
              {(dugRoots || desertRight) && (
                <g stroke="#e6d6b8" strokeLinecap="round" fill="none">
                  <path d="M184,266 C140,282 90,290 42,292 M184,266 C230,284 285,292 340,294" strokeWidth="2.4" />
                  <path d="M594,266 C590,294 584,322 574,344 M594,266 C610,290 622,310 638,324" strokeWidth="2.2" />
                </g>
              )}
              {/* Saguaro Cactus plumps gently in CAM scenario */}
              <g fill={desertRight ? "#559457" : "#4f7c4f"} stroke="#c7d8b9" strokeWidth="1.2">
                <rect x={desertRight ? 161 : 166} y="106" width={desertRight ? 46 : 36} height="162" rx="22" className="transition-all duration-500" />
                <path d="M166,174 L142,174 Q130,174 130,158 L130,128" stroke={desertRight ? "#559457" : "#4f7c4f"} strokeWidth="18" strokeLinecap="round" fill="none" />
                <path d="M202,158 L224,158 Q236,158 236,144 L236,122" stroke={desertRight ? "#559457" : "#4f7c4f"} strokeWidth="16" strokeLinecap="round" fill="none" />
              </g>
              {/* CAM celebration flower bloom + water beads */}
              {desertRight && (
                <g>
                  <circle cx="184" cy="100" r="10" fill="#f7e3a8" />
                  <circle cx="184" cy="100" r="4" fill="#d97b38" />
                  <motion.circle cx="184" cy="150" r="4.5" fill="#9ed8f0" animate={{ cy: [190, 140], opacity: [0.2, 1, 0] }} transition={{ duration: 1.8, repeat: Infinity }} />
                  <motion.circle cx="174" cy="180" r="4" fill="#9ed8f0" animate={{ cy: [215, 165], opacity: [0.2, 1, 0] }} transition={{ duration: 2.1, repeat: Infinity, delay: 0.4 }} />
                </g>
              )}
              {/* Wrong-choice live wilting broad-leaf plant losing water vapor */}
              {desertWrong && (
                <g>
                  <path d="M360,266 L360,206" stroke="#857548" strokeWidth="6" strokeLinecap="round" />
                  <path d="M360,214 C324,228 302,252 296,262" stroke="#99814b" strokeWidth="14" strokeLinecap="round" fill="none" />
                  <path d="M360,218 C394,234 414,254 422,262" stroke="#99814b" strokeWidth="14" strokeLinecap="round" fill="none" />
                  {[322, 360, 404].map((vx, i) => (
                    <motion.circle
                      key={i}
                      cx={vx}
                      cy={196}
                      r="5"
                      fill="#c9e3ed"
                      animate={{ y: [0, -68], opacity: [0.95, 0] }}
                      transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.3 }}
                    />
                  ))}
                  <text x="360" y="150" textAnchor="middle" fill="#ffd1ad" fontSize="13" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
                    RAPID WATER LOSS!
                  </text>
                </g>
              )}
              <ellipse cx="320" cy="244" rx="34" ry="18" fill="#5e8d62" opacity={desertWrong ? 0.35 : 1} />
              <ellipse cx="594" cy="236" rx="46" ry="26" fill="#6b7e4f" />
            </>
          )}

          {/* RAINFOREST */}
          {biome.id === "rainforest" && (
            <>
              <rect width="760" height="350" fill="#102f22" />
              <polygon points="340,0 440,0 530,350 280,350" fill="#f5eab8" fillOpacity={rfRight ? "0.22" : "0.1"} className="transition-opacity duration-500" />
              <rect x="132" y="0" width="56" height="292" fill="#2b4130" />
              <path d="M132,216 L76,298 L160,298 L188,216 L246,298 L194,298 Z" fill="#3a4c39" />
              <rect x="546" y="0" width="44" height="304" fill="#213829" />
              <ellipse cx="170" cy="40" rx="165" ry="62" fill="#28633e" />
              <ellipse cx="570" cy="54" rx="158" ry="66" fill="#215536" />
              {/* Animated climbing liana vine shooting straight into the sunbeam on correct choice! */}
              <motion.path
                d="M404,294 C368,244 436,192 396,128 C374,90 404,48 394,14"
                stroke={rfRight ? "#98d97c" : "#6e9a5d"}
                strokeWidth={rfRight ? "6.5" : "4.5"}
                fill="none"
                strokeLinecap="round"
                initial={false}
                animate={{ pathLength: rfRight ? 1 : 0.48 }}
                transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
              />
              {rfRight && (
                <motion.g
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.7, type: "spring", stiffness: 220 }}
                >
                  <ellipse cx="394" cy="36" rx="22" ry="11" fill="#8ad071" transform="rotate(-18 394 36)" />
                  <ellipse cx="422" cy="48" rx="18" ry="9" fill="#a2de89" transform="rotate(22 422 48)" />
                </motion.g>
              )}
              {/* Wrong choice: tiny dim struggling succulent in deep shade */}
              {rfWrong && (
                <g>
                  <rect x="292" y="256" width="20" height="38" rx="9" fill="#777149" />
                  <text x="302" y="242" textAnchor="middle" fill="#ffd1ad" fontSize="11.5" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
                    NOT ENOUGH LIGHT
                  </text>
                </g>
              )}
              <path d="M188,108 L342,102" stroke="#2f4a36" strokeWidth="14" strokeLinecap="round" />
              <path d="M254,102 C238,68 264,52 276,72 C292,50 318,70 296,102 Z" fill="#77b36a" />
              <rect x="0" y="294" width="760" height="56" fill="#182b1e" />
              {[60, 140, 240, 340, 440, 540, 640, 720].map((rx, i) => (
                <motion.line
                  key={i}
                  x1={rx}
                  y1={20 + (i % 4) * 48}
                  x2={rx - 10}
                  y2={56 + (i % 4) * 48}
                  stroke="#cfe6f0"
                  strokeOpacity="0.34"
                  strokeWidth="1.2"
                  animate={{ y: [0, 38], opacity: [0.6, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.16 }}
                />
              ))}
            </>
          )}

          {/* MANGROVE COAST */}
          {biome.id === "mangrove" && (
            <>
              <rect width="760" height="350" fill="#17383a" />
              <rect x="0" y="176" width="760" height="174" fill="#3a2f22" />
              <rect
                x="0"
                y={tideHigh ? "158" : "212"}
                width="760"
                height={tideHigh ? "128" : "74"}
                fill="#2d6e70"
                fillOpacity="0.68"
                className="transition-all duration-700"
              />
              {/* Seaward species reacts to choice! */}
              <g
                transform={mgSeawardWrong ? "rotate(-16 188 210)" : undefined}
                className="transition-transform duration-500"
              >
                <rect x="176" y="92" width="24" height="118" fill="#5e4933" />
                {mgSeawardWrong ? (
                  <path d="M188,210 L188,274" stroke="#8f6c47" strokeWidth="6" />
                ) : (
                  <path d="M180,170 C138,200 120,238 112,268 M184,174 C162,210 156,244 152,270 M194,172 C226,204 246,240 256,268 M198,162 C250,192 278,228 292,268" stroke="#6c5238" strokeWidth="6.5" strokeLinecap="round" fill="none" />
                )}
                <ellipse cx="188" cy="84" rx="112" ry="44" fill={mgSeawardWrong ? "#7d6841" : mgSeawardRight ? "#459469" : "#386f54"} />
              </g>
              {/* Upper flat species reacts to choice! */}
              <g>
                {mgUpperWrong ? (
                  <rect x="520" y="138" width="34" height="106" rx="16" fill="#827848" />
                ) : (
                  <>
                    <rect x="520" y="98" width="28" height="156" fill="#4f4132" />
                    <ellipse cx="534" cy="92" rx="108" ry="42" fill={mgUpperRight ? "#4b9c72" : "#457d62"} />
                    {[402, 424, 448, 474, 594, 622, 646].map((px) => (
                      <line key={px} x1={px} y1={mgUpperRight ? "182" : "196"} x2={px} y2="256" stroke="#8a7052" strokeWidth="3.5" strokeLinecap="round" />
                    ))}
                  </>
                )}
              </g>
            </>
          )}

          {/* ARCTIC TUNDRA */}
          {biome.id === "tundra" && (
            <>
              <rect width="760" height="350" fill={seasonIdx === 2 ? "#466575" : "#22343e"} className="transition-colors duration-500" />
              <path d="M0,196 L150,108 L310,186 L490,94 L660,174 L760,126 L760,350 L0,350 Z" fill="#506570" />
              <rect x="0" y="256" width="760" height="94" fill={seasonIdx === 0 || seasonIdx === 4 ? "#cfe0e6" : "#4e564a"} className="transition-colors duration-500" />
              <rect x="0" y="294" width="760" height="56" fill="#89a8b8" fillOpacity="0.65" />
              <text x="18" y="330" fill="#102d23" fontSize="10" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
                PERMAFROST (FROZEN YEAR-ROUND)
              </text>
              <ellipse cx="260" cy="252" rx="46" ry="20" fill="#4f7c54" />
              {seasonIdx >= 2 && seasonIdx <= 3 && (
                <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260 }}>
                  <circle cx="242" cy="242" r="5" fill="#f3b2c6" />
                  <circle cx="268" cy="238" r="5.5" fill="#f3b2c6" />
                  <circle cx="282" cy="248" r="4.5" fill="#f3b2c6" />
                </motion.g>
              )}
              {seasonIdx === 3 && [242, 268, 282].map((sx, i) => (
                <motion.circle
                  key={i}
                  cx={sx}
                  cy={236}
                  r="3"
                  fill="#f8f2dc"
                  animate={{ x: [0, 62], y: [0, -34], opacity: [1, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.35 }}
                />
              ))}
              <path d="M398,254 Q432,242 468,250" stroke="#634f3d" strokeWidth="6" strokeLinecap="round" fill="none" />
              {(seasonIdx === 0 || seasonIdx === 4) && [80, 170, 290, 410, 530, 640, 710].map((sx, i) => (
                <motion.circle
                  key={i}
                  cx={sx}
                  cy={24 + (i % 4) * 34}
                  r="3.2"
                  fill="#f3f8fa"
                  animate={{ y: [0, 120], opacity: [0.9, 0.1] }}
                  transition={{ duration: 3 + (i % 3) * 0.6, repeat: Infinity, delay: i * 0.25 }}
                />
              ))}
            </>
          )}

          {/* Clickable Botanical Discovery Pins */}
          {biome.discoveries.map((d) => {
            const cx = (d.x / 100) * 760;
            const cy = (d.y / 100) * 350;
            const active = d.id === activeDiscovery.id;
            const seen = discoveredIds.has(d.id);
            return (
              <g
                key={d.id}
                role="button"
                tabIndex={0}
                aria-label={`Discover ${d.label}`}
                onClick={() => handleSelectPoint(d)}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleSelectPoint(d)}
                className="cursor-pointer focus:outline-none"
              >
                <circle cx={cx} cy={cy} r={active ? "18" : "13"} fill={biome.accent} fillOpacity={active ? "0.42" : "0.22"} />
                <circle cx={cx} cy={cy} r={active ? "8" : "6"} fill={seen ? "#f3f2e7" : biome.accent} stroke="#102d23" strokeWidth="2" />
              </g>
            );
          })}
        </svg>

        {/* Contextual Scene Action Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-botanical-sage/20 bg-botanical-forest/90 px-4 py-2.5">
          <div className="flex flex-wrap gap-1.5">
            {biome.discoveries.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => handleSelectPoint(d)}
                className={`cursor-pointer border px-2 py-1 font-mono text-[0.65rem] uppercase transition-colors ${
                  d.id === activeDiscovery.id
                    ? "border-botanical-cream bg-botanical-cream text-botanical-forest"
                    : discoveredIds.has(d.id)
                      ? "border-botanical-sage/55 bg-botanical-canopy/65 text-botanical-moss"
                      : "border-botanical-sage/25 text-botanical-moss/80 hover:border-botanical-sage"
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>

          {biome.id === "desert" && (
            <button
              type="button"
              onClick={() => {
                setDugRoots((v) => !v);
                onMycoNote("Look underground! Desert plants split between wide rain-catching surface roots and deep moisture-seeking taproots.", "happy");
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-botanical-cream/60 px-3 py-1 font-mono text-[0.68rem] text-botanical-cream uppercase hover:bg-botanical-canopy"
            >
              <Pickaxe className="h-3.5 w-3.5" />
              <span>{dugRoots ? "Hide Roots" : "Dig Underground"}</span>
            </button>
          )}
          {biome.id === "mangrove" && (
            <button
              type="button"
              onClick={() => {
                setTideHigh((v) => !v);
                onMycoNote(
                  !tideHigh
                    ? "High tide rising! Submerged roots lose oxygen—that's why aerial lenticels and pneumatophores matter."
                    : "Low tide exposed! Pencil-like pneumatophores now breathe open air above the anoxic mud.",
                  "curious"
                );
              }}
              className="cursor-pointer border border-botanical-cream/60 px-3 py-1 font-mono text-[0.68rem] text-botanical-cream uppercase hover:bg-botanical-canopy"
            >
              {tideHigh ? "Switch to Low Tide" : "Raise High Tide"}
            </button>
          )}
          {biome.id === "tundra" && (
            <button
              type="button"
              onClick={() => setSeasonIdx((s) => (s + 1) % SEASON_STEPS.length)}
              className="cursor-pointer border border-botanical-cream/60 px-3 py-1 font-mono text-[0.68rem] text-botanical-cream uppercase hover:bg-botanical-canopy"
            >
              Season: {SEASON_STEPS[seasonIdx]} →
            </button>
          )}
        </div>
      </div>

      {/* Selected Discovery Detail */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-t border-botanical-sage/20 pt-4">
        <div className="max-w-[58ch]">
          <p className="font-mono text-[0.68rem] tracking-[0.14em] uppercase" style={{ color: biome.accent }}>
            {activeDiscovery.adaptation}
          </p>
          <h4 className="mt-1 font-serif text-[1.6rem] text-botanical-cream">{activeDiscovery.label}</h4>
          <p className="mt-1.5 text-[0.94rem] leading-relaxed text-botanical-cream/88">
            {activeDiscovery.whyItHelps}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenTopic(activeDiscovery.topicId)}
          className="inline-flex cursor-pointer items-center gap-1.5 border border-botanical-sage/35 px-3 py-2 font-mono text-[0.7rem] text-botanical-moss uppercase hover:border-botanical-cream hover:text-botanical-cream"
        >
          <span>Full Atlas Entry</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Biome-Specific Interactive Mini-Game with TICKS (✓) AND CROSSES (✗) + Live Feedback */}
      <div className="border border-botanical-sage/25 bg-botanical-forest/75 p-4">
        <p className="font-mono text-[0.68rem] tracking-[0.16em] text-botanical-sage uppercase">
          Mini-Game · {biome.miniGameTitle}
        </p>
        <p className="mt-1 text-[0.92rem] text-botanical-moss/92">{biome.miniGamePrompt}</p>

        {biome.id === "desert" && (
          <div className="mt-3 space-y-2.5">
            <div className="flex flex-wrap gap-2">
              {[
                { id: "open-day", label: "Broad leaves open all afternoon", ok: false },
                { id: "cam-store", label: "Stem storage + night-time CAM stomata", ok: true },
              ].map((opt) => {
                const picked = droughtChoice === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setDroughtChoice(opt.id);
                      if (opt.ok) {
                        onCompleteGame("desert-survivor", "You survived the drought using CAM timing and water-storing tissues!");
                      } else {
                        onMycoNote("Watch the wilted leaves lose moisture rapidly—try conserving water via CAM timing!", "thinking");
                      }
                    }}
                    className={`inline-flex cursor-pointer items-center gap-1.5 border px-3.5 py-2 text-[0.88rem] transition-colors ${
                      picked && opt.ok
                        ? "border-botanical-moss bg-botanical-canopy text-botanical-cream"
                        : picked && !opt.ok
                          ? "border-[#e07a5f] bg-[#381d17] text-[#ffd8cc]"
                          : "border-botanical-sage/30 text-botanical-moss hover:border-botanical-cream"
                    }`}
                  >
                    {picked && opt.ok && <CheckCircle2 className="h-4 w-4 text-botanical-moss" />}
                    {picked && !opt.ok && <XCircle className="h-4 w-4 text-[#f08c71]" />}
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
            <AnimatePresence mode="wait">
              {desertWrong && (
                <motion.p key="dw" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="text-[0.86rem] text-[#f5b4a2]">
                  ✗ Broad daytime leaves evaporate stored water rapidly under blazing sun — watch the vapor escaping above!
                </motion.p>
              )}
              {desertRight && (
                <motion.p key="dr" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="text-[0.86rem] text-botanical-moss">
                  ✓ Stem plumps with stored moisture while cool night stomata capture CO₂ safely!
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        )}

        {biome.id === "rainforest" && (
          <div className="mt-3 space-y-2.5">
            <div className="flex flex-wrap gap-2">
              {[
                { id: "climb", label: "Climb a trunk toward a canopy light gap", ok: true },
                { id: "thick-small", label: "Grow thick succulent spines in deep shade", ok: false },
              ].map((opt) => {
                const picked = canopyChoice === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setCanopyChoice(opt.id);
                      if (opt.ok) {
                        onCompleteGame("canopy-explorer", "Watch that liana spiral straight up into the golden canopy light gap!");
                      } else {
                        onMycoNote("Thick spines starve for light under dense trees—climbing stems or broad shade leaves fit better here!", "thinking");
                      }
                    }}
                    className={`inline-flex cursor-pointer items-center gap-1.5 border px-3.5 py-2 text-[0.88rem] transition-colors ${
                      picked && opt.ok
                        ? "border-botanical-moss bg-botanical-canopy text-botanical-cream"
                        : picked && !opt.ok
                          ? "border-[#e07a5f] bg-[#381d17] text-[#ffd8cc]"
                          : "border-botanical-sage/30 text-botanical-moss hover:border-botanical-cream"
                    }`}
                  >
                    {picked && opt.ok && <CheckCircle2 className="h-4 w-4 text-botanical-moss" />}
                    {picked && !opt.ok && <XCircle className="h-4 w-4 text-[#f08c71]" />}
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
            <AnimatePresence mode="wait">
              {rfWrong && (
                <motion.p key="rw" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="text-[0.86rem] text-[#f5b4a2]">
                  ✗ Spines capture almost no light in deep understory shade — try climbing toward the canopy beam!
                </motion.p>
              )}
              {rfRight && (
                <motion.p key="rr" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="text-[0.86rem] text-botanical-moss">
                  ✓ Climbing vines spiral up host trunks and unfurl broad leaves directly inside sunlight!
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        )}

        {biome.id === "mangrove" && (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <p className="font-mono text-[0.66rem] text-botanical-sage uppercase">Seaward Wave Fringe</p>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {[
                  { lbl: "Rhizophora (prop roots)", ok: true },
                  { lbl: "Oak (taproot)", ok: false },
                ].map(({ lbl, ok }) => {
                  const picked = mangroveZone.seaward === lbl;
                  return (
                    <button
                      key={lbl}
                      type="button"
                      onClick={() => {
                        const next = { ...mangroveZone, seaward: lbl };
                        setMangroveZone(next);
                        if (next.seaward.startsWith("Rhizophora") && next.upper.startsWith("Avicennia")) {
                          onCompleteGame("mangrove-guardian", "Coastal zonation nailed! Prop roots brace seaward waves while pneumatophores breathe on upper flats.");
                        } else if (!ok) {
                          onMycoNote("An inland oak taproot tips over and suffocates in salty shifting tidal mud!", "thinking");
                        }
                      }}
                      className={`inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1.5 text-[0.8rem] transition-colors ${
                        picked && ok
                          ? "border-botanical-moss bg-botanical-canopy text-botanical-cream"
                          : picked && !ok
                            ? "border-[#e07a5f] bg-[#381d17] text-[#ffd8cc]"
                            : "border-botanical-sage/30 text-botanical-moss hover:border-botanical-cream"
                      }`}
                    >
                      {picked && ok && <CheckCircle2 className="h-3.5 w-3.5 text-botanical-moss" />}
                      {picked && !ok && <XCircle className="h-3.5 w-3.5 text-[#f08c71]" />}
                      <span>{lbl}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            <div>
              <p className="font-mono text-[0.66rem] text-botanical-sage uppercase">Upper Anoxic Tidal Flat</p>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {[
                  { lbl: "Avicennia (pneumatophores)", ok: true },
                  { lbl: "Cactus", ok: false },
                ].map(({ lbl, ok }) => {
                  const picked = mangroveZone.upper === lbl;
                  return (
                    <button
                      key={lbl}
                      type="button"
                      onClick={() => {
                        const next = { ...mangroveZone, upper: lbl };
                        setMangroveZone(next);
                        if (next.seaward.startsWith("Rhizophora") && next.upper.startsWith("Avicennia")) {
                          onCompleteGame("mangrove-guardian", "Coastal zonation nailed! Prop roots brace seaward waves while pneumatophores breathe on upper flats.");
                        } else if (!ok) {
                          onMycoNote("A desert cactus cannot breathe or regulate seawater salt inside flooded coastal mud!", "thinking");
                        }
                      }}
                      className={`inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1.5 text-[0.8rem] transition-colors ${
                        picked && ok
                          ? "border-botanical-moss bg-botanical-canopy text-botanical-cream"
                          : picked && !ok
                            ? "border-[#e07a5f] bg-[#381d17] text-[#ffd8cc]"
                            : "border-botanical-sage/30 text-botanical-moss hover:border-botanical-cream"
                      }`}
                    >
                      {picked && ok && <CheckCircle2 className="h-3.5 w-3.5 text-botanical-moss" />}
                      {picked && !ok && <XCircle className="h-3.5 w-3.5 text-[#f08c71]" />}
                      <span>{lbl}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {biome.id === "tundra" && (
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                const next = (seasonIdx + 1) % SEASON_STEPS.length;
                setSeasonIdx(next);
                if (next === 3) {
                  onCompleteGame("tundra-discoverer", "Seeds matured and dispersed before autumn frost! Pre-formed buds race through fleeting summers.");
                }
              }}
              className="cursor-pointer border border-botanical-cream bg-botanical-cream px-4 py-2 font-mono text-[0.72rem] uppercase text-botanical-forest hover:bg-botanical-moss"
            >
              Advance Season ({SEASON_STEPS[seasonIdx]}) →
            </button>
            <span className="font-mono text-[0.7rem] text-botanical-moss">
              Reach &ldquo;Seed Set&rdquo; before winter returns!
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
