"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  AnimatedArrow,
  AnimatedParticle,
  FloatingAnnotation,
  ProcessStage,
  ReplayableAnimation,
  ScientificCallout,
} from "@/components/science";

interface WaterStageDef {
  step: string;
  title: string;
  summary: string;
  annotation: {
    xPct: number;
    yPct: number;
    label: string;
    detail: string;
    accent: string;
  };
  callout: {
    label: string;
    explanation: string;
    topicId: string;
  };
}

const WATER_STAGES: WaterStageDef[] = [
  {
    step: "01",
    title: "Water Film & Soil Pores",
    summary: "Capillary water clings to mineral grains and humus, dissolving essential ions.",
    annotation: {
      xPct: 16,
      yPct: 24,
      label: "Capillary Water Film",
      detail: "Dissolves nitrate, potassium & phosphate around grains.",
      accent: "#79d4ee",
    },
    callout: {
      label: "Soil Solution",
      explanation:
        "Roots absorb water together with dissolved mineral ions clinging to narrow pore walls — not pure distilled water.",
      topicId: "water-absorption",
    },
  },
  {
    step: "02",
    title: "Root Hair Contact",
    summary: "Single-celled epidermal extensions reach into tiny moisture-filled pockets.",
    annotation: {
      xPct: 33,
      yPct: 48,
      label: "Root Hair Membrane",
      detail: "Vast surface area for absorption.",
      accent: "#8de06e",
    },
    callout: {
      label: "Root Hair Extension",
      explanation:
        "Each root hair is a delicate lateral outgrowth of a single epidermal cell, dramatically expanding contact with wet soil aggregates.",
      topicId: "root-hairs",
    },
  },
  {
    step: "03",
    title: "Osmosis & Selective Ion Uptake",
    summary: "Water enters down a water-potential gradient; ions cross membrane transporters.",
    annotation: {
      xPct: 48,
      yPct: 26,
      label: "Osmotic Entry + Ions",
      detail: "H₂O follows solute gradient; minerals use protein gates.",
      accent: "#ffd166",
    },
    callout: {
      label: "Membrane Selectivity",
      explanation:
        "Water crosses mainly via osmosis and aquaporin channels while mineral ions require selective transport proteins — often spending cellular ATP.",
      topicId: "mineral-uptake",
    },
  },
  {
    step: "04",
    title: "Cortex & Casparian Check",
    summary: "Water moves inward across cortex cells until the waxy Casparian strip filters entry.",
    annotation: {
      xPct: 68,
      yPct: 66,
      label: "Casparian Strip",
      detail: "Forces water & solutes through living membranes.",
      accent: "#e6a772",
    },
    callout: {
      label: "Endodermal Gatekeeper",
      explanation:
        "Suberin bands around endodermal cell walls block unregulated seepage along cell walls, forcing dissolved substances through living cell membranes before entering the vascular cylinder.",
      topicId: "roots",
    },
  },
  {
    step: "05",
    title: "Xylem Ascent to Leaves",
    summary: "Filtered water and minerals enter xylem vessels and rise toward stems and foliage.",
    annotation: {
      xPct: 79,
      yPct: 20,
      label: "Xylem Vessels ↑",
      detail: "Pulled upward by leaf transpiration.",
      accent: "#79d4ee",
    },
    callout: {
      label: "Transpiration Pull",
      explanation:
        "Once inside non-living hollow xylem conduits, cohesive water columns ascend continuously toward leaves to replace vapor lost through stomata.",
      topicId: "xylem-water-transport",
    },
  },
];

const WATER_PATHS = {
  soilToHairTop: "M 92 145 Q 190 120 278 190",
  soilToHairBot: "M 118 308 Q 204 290 278 232",
  throughHair: "M 278 212 C 360 212 424 212 486 212",
  throughCortex: "M 486 212 C 562 212 612 208 690 212",
  upXylemLeft: "M 776 340 L 776 54",
  upXylemRight: "M 822 340 L 822 54",
  cortexToXylem: "M 690 212 C 742 212 770 198 796 154",
};

interface RootWaterAbsorptionProps {
  tone?: "dark" | "light";
}

export function RootWaterAbsorption({ tone = "dark" }: RootWaterAbsorptionProps) {
  const [stageIdx, setStageIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [slowMode, setSlowMode] = useState(false);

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
    const ms = slowMode ? 4800 : 2800;
    const t = window.setTimeout(() => {
      setStageIdx((prev) => (prev + 1) % WATER_STAGES.length);
    }, ms);
    return () => window.clearTimeout(t);
  }, [playing, slowMode, stageIdx, reducedMotion]);

  const stage = WATER_STAGES[stageIdx];

  return (
    <div className="space-y-6 py-2">
      <ReplayableAnimation
        eyebrow="Animated Root Cutaway · 01B"
        title="How Water & Minerals Enter a Living Root"
        stageIndex={stageIdx}
        totalStages={WATER_STAGES.length}
        playing={playing && !reducedMotion}
        onTogglePlay={() => setPlaying((p) => !p)}
        onReplay={() => {
          setStageIdx(0);
          setPlaying(true);
        }}
        onPrevStage={() => {
          setPlaying(false);
          setStageIdx((i) => Math.max(0, i - 1));
        }}
        onNextStage={() => {
          setPlaying(false);
          setStageIdx((i) => Math.min(WATER_STAGES.length - 1, i + 1));
        }}
        slowMode={slowMode}
        onToggleSlow={() => setSlowMode((s) => !s)}
        tone={tone}
        caption={
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.12em]">
            Reference: OpenStax Biology 2e · Transport of Water &amp; Solutes in Plants — Click any numbered stage below to jump directly.
          </span>
        }
      >
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Main Illustrated Cutaway Canvas */}
          <div className="lg:col-span-8">
            <div className="relative overflow-x-auto bg-[linear-gradient(90deg,#251b13_0%,#1c1610_28%,#182d22_36%,#12281e_100%)] sm:rounded-lg">
              <div
                className="relative mx-auto min-w-[640px]"
                style={{ aspectRatio: "920 / 400" }}
              >
                <svg
                  viewBox="0 0 920 400"
                  className="block h-full w-full"
                  role="img"
                  aria-label="Detailed scientific cutaway of water and mineral ions entering a root hair, crossing cortex cells, passing the Casparian strip, and ascending xylem vessels"
                >
                  <defs>
                    <pattern id="soil-grain-stipple" width="44" height="44" patternUnits="userSpaceOnUse">
                      <circle cx="8" cy="12" r="1.2" fill="#d5c7ab" fillOpacity="0.16" />
                      <circle cx="28" cy="24" r="1.5" fill="#9c8667" fillOpacity="0.18" />
                      <circle cx="19" cy="36" r="1" fill="#e5d7b8" fillOpacity="0.12" />
                    </pattern>
                    <linearGradient id="xylem-grad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#1b4d5a" />
                      <stop offset="50%" stopColor="#2f7f8c" />
                      <stop offset="100%" stopColor="#163c46" />
                    </linearGradient>
                  </defs>

                  {/* Soil grain texture layer (left side) */}
                  <rect x="0" y="0" width="320" height="400" fill="url(#soil-grain-stipple)" />

                  {/* Organic soil mineral aggregates with glistening blue water films */}
                  {[
                    { cx: 84, cy: 112, rx: 46, ry: 34, fill: "#5f4c39" },
                    { cx: 162, cy: 76, rx: 38, ry: 26, fill: "#4a3c2d" },
                    { cx: 64, cy: 238, rx: 52, ry: 40, fill: "#544332" },
                    { cx: 138, cy: 326, rx: 48, ry: 32, fill: "#624e3a" },
                    { cx: 204, cy: 162, rx: 28, ry: 20, fill: "#4e3e2f" },
                    { cx: 212, cy: 296, rx: 34, ry: 24, fill: "#4b3b2c" },
                  ].map((g, i) => (
                    <g key={i}>
                      {/* Capillary water halo surrounding each soil particle */}
                      <ellipse
                        cx={g.cx}
                        cy={g.cy}
                        rx={g.rx + (stageIdx === 0 ? 11 : 6)}
                        ry={g.ry + (stageIdx === 0 ? 11 : 6)}
                        fill="#4fa8c4"
                        fillOpacity={stageIdx === 0 ? 0.34 : 0.16}
                        style={{ transition: "all 500ms ease" }}
                      />
                      <ellipse
                        cx={g.cx}
                        cy={g.cy}
                        rx={g.rx}
                        ry={g.ry}
                        fill={g.fill}
                        stroke="#8a7257"
                        strokeOpacity="0.45"
                        strokeWidth="1.2"
                      />
                    </g>
                  ))}

                  {/* Zone divider tags at top */}
                  <g fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#d5e0c8" opacity="0.72">
                    <text x="115" y="28" textAnchor="middle">SOIL PORES</text>
                    <text x="385" y="28" textAnchor="middle">EPIDERMIS &amp; ROOT HAIR</text>
                    <text x="580" y="28" textAnchor="middle">CORTEX CELLS</text>
                    <text x="698" y="28" textAnchor="middle">ENDODERMIS</text>
                    <text x="812" y="28" textAnchor="middle">XYLEM</text>
                  </g>

                  {/* Epidermal outer cell wall column */}
                  {[46, 108, 258, 320].map((y, i) => (
                    <rect
                      key={i}
                      x="372"
                      y={y}
                      width="62"
                      height="56"
                      rx="14"
                      fill="#234d36"
                      stroke="#7da671"
                      strokeWidth="2.2"
                    />
                  ))}

                  {/* Prominent Single-Celled ROOT HAIR protruding into wet soil */}
                  <path
                    d="M 434 176 L 434 248 L 302 240 C 266 238 258 228 258 212 C 258 196 266 186 302 184 Z"
                    fill={stageIdx === 1 || stageIdx === 2 ? "#2d6a46" : "#245238"}
                    stroke={stageIdx === 1 ? "#8de06e" : "#8fb87d"}
                    strokeWidth={stageIdx === 1 ? "4" : "2.4"}
                    style={{ transition: "all 400ms ease" }}
                  />
                  {/* Vacuole inside root hair */}
                  <path
                    d="M 420 190 L 420 234 L 308 228 C 284 226 280 220 280 212 C 280 204 284 198 308 196 Z"
                    fill="#327382"
                    fillOpacity="0.48"
                  />

                  {/* Living Cortex Cells (layered organic parenchyma) */}
                  {[
                    [448, 52], [448, 128], [448, 200], [448, 274],
                    [532, 66], [532, 146], [532, 224], [532, 296],
                    [614, 52], [614, 134], [614, 214], [614, 292],
                  ].map(([cx, cy], i) => (
                    <rect
                      key={i}
                      x={cx}
                      y={cy}
                      width="70"
                      height="62"
                      rx="20"
                      fill={stageIdx === 3 ? "#275d42" : "#1e4733"}
                      stroke="#7ea372"
                      strokeOpacity="0.72"
                      strokeWidth="1.8"
                    />
                  ))}

                  {/* Endodermis layer + Waxy Casparian Strip band (vertical orange-ochre seals) */}
                  <rect
                    x="694"
                    y="44"
                    width="34"
                    height="312"
                    rx="10"
                    fill={stageIdx === 3 ? "#5a3c24" : "#3f2e1f"}
                    stroke={stageIdx === 3 ? "#e6a772" : "#b88961"}
                    strokeWidth={stageIdx === 3 ? "3.5" : "2"}
                  />
                  {[78, 142, 210, 276, 330].map((cy, i) => (
                    <rect key={i} x="703" y={cy} width="16" height="22" rx="4" fill="#d99457" fillOpacity="0.88" />
                  ))}

                  {/* Central Vascular Cylinder — Thick-Walled Xylem Vessels */}
                  <rect x="752" y="40" width="48" height="320" rx="14" fill="url(#xylem-grad)" stroke={stageIdx === 4 ? "#79d4ee" : "#8ac4d1"} strokeWidth={stageIdx === 4 ? "3.8" : "2"} />
                  <rect x="812" y="40" width="48" height="320" rx="14" fill="url(#xylem-grad)" stroke={stageIdx === 4 ? "#79d4ee" : "#8ac4d1"} strokeWidth={stageIdx === 4 ? "3.8" : "2"} />
                  {/* Pitted secondary wall rings along xylem conduits */}
                  {[86, 138, 190, 242, 294].map((ry) => (
                    <g key={ry} stroke="#b6e7f2" strokeOpacity="0.35" strokeWidth="2">
                      <line x1="758" y1={ry} x2="794" y2={ry} />
                      <line x1="818" y1={ry} x2="854" y2={ry} />
                    </g>
                  ))}

                  {/* Bold Animated Directional Pathways & Particles */}
                  <AnimatedArrow
                    id="rw-soil-top"
                    d={WATER_PATHS.soilToHairTop}
                    color="#79d4ee"
                    strokeWidth={2.8}
                    highlighted={stageIdx <= 2}
                    dimmed={stageIdx > 2}
                    flowPulse={false}
                  />
                  <AnimatedArrow
                    id="rw-soil-bot"
                    d={WATER_PATHS.soilToHairBot}
                    color="#79d4ee"
                    strokeWidth={2.8}
                    highlighted={stageIdx <= 2}
                    dimmed={stageIdx > 2}
                    flowPulse={false}
                  />
                  <AnimatedArrow
                    id="rw-hair"
                    d={WATER_PATHS.throughHair}
                    color="#8de06e"
                    strokeWidth={3.2}
                    highlighted={stageIdx === 2}
                    dimmed={stageIdx < 1}
                    flowPulse={stageIdx >= 2}
                  />
                  <AnimatedArrow
                    id="rw-cortex"
                    d={WATER_PATHS.throughCortex}
                    color="#e6a772"
                    strokeWidth={3.2}
                    highlighted={stageIdx === 3}
                    dimmed={stageIdx < 2}
                    flowPulse={stageIdx >= 3}
                  />
                  <AnimatedArrow
                    id="rw-xylem-in"
                    d={WATER_PATHS.cortexToXylem}
                    color="#79d4ee"
                    strokeWidth={3.2}
                    highlighted={stageIdx >= 3}
                    dimmed={stageIdx < 3}
                    flowPulse={stageIdx >= 3}
                  />
                  <AnimatedArrow
                    id="rw-xylem-up1"
                    d={WATER_PATHS.upXylemLeft}
                    color="#79d4ee"
                    strokeWidth={3.4}
                    highlighted={stageIdx === 4}
                    dimmed={stageIdx < 3}
                    flowPulse={stageIdx >= 4}
                  />
                  <AnimatedArrow
                    id="rw-xylem-up2"
                    d={WATER_PATHS.upXylemRight}
                    color="#ffd166"
                    strokeWidth={2.8}
                    dashed
                    highlighted={stageIdx === 4}
                    dimmed={stageIdx < 3}
                    flowPulse={stageIdx >= 4}
                  />

                  {/* Moving Water & Ion Particles tied to exact paths */}
                  <AnimatedParticle
                    path={WATER_PATHS.soilToHairTop}
                    color="#79d4ee"
                    count={3}
                    radius={4.5}
                    durationSec={slowMode ? 4.8 : 2.6}
                    paused={!playing}
                    reducedMotion={reducedMotion}
                  />
                  <AnimatedParticle
                    path={WATER_PATHS.soilToHairBot}
                    color="#ffd166"
                    count={2}
                    radius={3.8}
                    durationSec={slowMode ? 5.2 : 3.0}
                    paused={!playing}
                    reducedMotion={reducedMotion}
                  />
                  {stageIdx >= 1 && (
                    <AnimatedParticle
                      path={WATER_PATHS.throughHair}
                      color="#79d4ee"
                      count={3}
                      radius={4.4}
                      durationSec={slowMode ? 4.4 : 2.2}
                      paused={!playing}
                      reducedMotion={reducedMotion}
                    />
                  )}
                  {stageIdx >= 3 && (
                    <AnimatedParticle
                      path={WATER_PATHS.throughCortex}
                      color="#e6a772"
                      count={3}
                      radius={4.2}
                      durationSec={slowMode ? 4.5 : 2.3}
                      paused={!playing}
                      reducedMotion={reducedMotion}
                    />
                  )}
                  {stageIdx >= 4 && (
                    <>
                      <AnimatedParticle
                        path={WATER_PATHS.upXylemLeft}
                        color="#79d4ee"
                        count={4}
                        radius={4.4}
                        durationSec={slowMode ? 4.6 : 2.4}
                        paused={!playing}
                        reducedMotion={reducedMotion}
                      />
                      <AnimatedParticle
                        path={WATER_PATHS.upXylemRight}
                        color="#ffd166"
                        count={3}
                        radius={3.6}
                        durationSec={slowMode ? 5.0 : 2.7}
                        paused={!playing}
                        reducedMotion={reducedMotion}
                      />
                    </>
                  )}
                </svg>

                {/* Integrated In-Scene Documentary Caption */}
                <FloatingAnnotation
                  key={stage.step}
                  visible
                  xPct={stage.annotation.xPct}
                  yPct={stage.annotation.yPct}
                  step={`Stage ${stage.step}`}
                  label={stage.annotation.label}
                  detail={stage.annotation.detail}
                  accent={stage.annotation.accent}
                />
              </div>
            </div>

            {/* Inline Scientific Legend */}
            <div
              className={`mt-3 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[0.68rem] uppercase ${
                tone === "light" ? "text-botanical-canopy" : "text-botanical-moss/90"
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#79d4ee]" /> Water (H₂O)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ffd166]" /> Dissolved Mineral Ions
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#e6a772]" /> Casparian Strip Checkpoint
              </span>
            </div>
          </div>

          {/* Right: Synchronized Numbered Stages & Scientific Callout */}
          <div className="space-y-4 lg:col-span-4">
            <div className="space-y-2">
              {WATER_STAGES.map((st, idx) => (
                <ProcessStage
                  key={st.step}
                  step={st.step}
                  title={st.title}
                  summary={st.summary}
                  active={idx === stageIdx}
                  completed={idx < stageIdx}
                  tone={tone}
                  onClick={() => {
                    setPlaying(false);
                    setStageIdx(idx);
                  }}
                />
              ))}
            </div>

            <ScientificCallout
              kind="process"
              tone={tone}
              label={stage.callout.label}
              explanation={stage.callout.explanation}
              topicId={stage.callout.topicId}
              className="pt-2"
            />
          </div>
        </div>
      </ReplayableAnimation>
    </div>
  );
}