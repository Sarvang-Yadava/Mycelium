"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { ArrowRight, Droplets, Wind } from "lucide-react";
import { CH2_NODES, type EvolutionInfoNode } from "@/data/evolutionTimeline";
import {
  AnimatedArrow,
  AnimatedParticle,
  ConnectedNode,
  FloatingAnnotation,
  ProcessStage,
  ReplayableAnimation,
  ScientificCallout,
} from "@/components/science";

const BEATS = [
  {
    step: "01",
    title: "Receding Ancient Shoreline",
    summary: "Tidal water retreats across bare rock — exposing early green mats to desiccation, gravity & UV.",
    ann: { x: 20, y: 14, label: "Desiccation · Gravity · UV", detail: "Life establishes on wet mineral margins.", accent: "#e6a772" },
  },
  {
    step: "02",
    title: "Waxy Cuticle Seal",
    summary: "Compare rapid moisture loss on unprotected surfaces against a cuticle-coated cell layer.",
    ann: { x: 20, y: 14, label: "Waxy cuticle reduces water loss", detail: "Hydrophobic outer lipid film slows drying.", accent: "#9be0a8" },
  },
  {
    step: "03",
    title: "Early Stoma & Gas Exchange",
    summary: "Guard cells open a pore for CO₂ intake while letting trace water vapor escape.",
    ann: { x: 80, y: 14, label: "Stomata balance CO₂ & H₂O", detail: "Absent in liverworts; not universal to bryophytes.", accent: "#79d4ee" },
  },
  {
    step: "04",
    title: "Protected Embryo",
    summary: "Multicellular embryo develops inside sheltering maternal tissue — defining Embryophytes.",
    ann: { x: 20, y: 14, label: "Protected embryo = Embryophyte", detail: "Shields fragile cells from dry air and UV.", accent: "#c5e69c" },
  },
  {
    step: "05",
    title: "Water-Film Fertilization",
    summary: "A thin rain film across the mat lets flagellated sperm swim to reach the egg cell.",
    ann: { x: 80, y: 14, label: "Water-dependent reproduction", detail: "Fertilization required surface moisture.", accent: "#79d4ee" },
  },
];

interface EvolutionChapter2Props {
  onSelectNode: (node: EvolutionInfoNode) => void;
  onOpenTopic: (topicId: string) => void;
  onNextChapter: () => void;
}

export function EvolutionChapter2({
  onSelectNode,
  onOpenTopic,
  onNextChapter,
}: EvolutionChapter2Props) {
  const [stageIdx, setStageIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [slowMode, setSlowMode] = useState(false);
  const [condition, setCondition] = useState<"wet" | "dry">("wet");
  const [selectedId, setSelectedId] = useState<string>("cuticle-seal");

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
    const ms = slowMode ? 4400 : 2800;
    const t = window.setTimeout(() => {
      setStageIdx((prev) => (prev + 1) % BEATS.length);
    }, ms);
    return () => window.clearTimeout(t);
  }, [playing, slowMode, stageIdx, reducedMotion]);

  const beat = BEATS[stageIdx];
  const activeNode =
    CH2_NODES.find((n) => n.id === selectedId) ?? CH2_NODES[0];
  const isDry = condition === "dry";

  return (
    <div className="space-y-6 bg-transparent py-2">
      <ReplayableAnimation
        eyebrow="Chapter 02 · ~470–450 Million Years Ago (Ordovician)"
        title="The First Green on Land"
        stageIndex={stageIdx}
        totalStages={BEATS.length}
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
          setStageIdx((i) => Math.min(BEATS.length - 1, i + 1));
        }}
        slowMode={slowMode}
        onToggleSlow={() => setSlowMode((s) => !s)}
        tone="dark"
      >
        {/* Interactive Moisture Toggle */}
        <div className="mb-3 flex flex-wrap items-center gap-5">
          <button
            type="button"
            onClick={() => setCondition("wet")}
            className={`inline-flex cursor-pointer items-center gap-1.5 border-b-2 pb-1 font-mono text-[0.7rem] uppercase ${
              condition === "wet"
                ? "border-[#79d4ee] text-[#79d4ee]"
                : "border-transparent text-botanical-sage hover:text-botanical-cream"
            }`}
          >
            <Droplets className="h-3.5 w-3.5" />
            <span>Wet Margin</span>
          </button>
          <button
            type="button"
            onClick={() => setCondition("dry")}
            className={`inline-flex cursor-pointer items-center gap-1.5 border-b-2 pb-1 font-mono text-[0.7rem] uppercase ${
              condition === "dry"
                ? "border-[#e6a772] text-[#e6a772]"
                : "border-transparent text-botanical-sage hover:text-botanical-cream"
            }`}
          >
            <Wind className="h-3.5 w-3.5" />
            <span>Dry Gust</span>
          </button>
          <span className="font-mono text-[0.68rem] text-botanical-moss/80">
            {isDry
              ? "Exposed walls lose vapor rapidly; waxy cuticle limits evaporation."
              : "Thin rain film supports hydration and flagellated sperm movement."}
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <div className="relative overflow-x-auto bg-[#1b241d] sm:rounded-lg">
              <div className="relative min-w-[620px]" style={{ aspectRatio: "820 / 410" }}>
                <svg
                  viewBox="0 0 820 410"
                  className="block h-full w-full"
                  role="img"
                  aria-label="Ordovician wet shoreline showing receding water, liverwort-like thalli, rhizoids, underground fungal filaments, waxy cuticle cutaway, early stoma, protected embryo, and water-film fertilization"
                >
                  {/* Open Atmosphere (warmer & drier in Dry Gust) */}
                  <rect
                    width="820"
                    height="268"
                    fill={isDry ? "#3f3828" : "#223b37"}
                    style={{ transition: "fill 500ms ease" }}
                  />
                  {/* Receding water edge */}
                  <path
                    d={`M 0 264 Q 180 256 320 268 L ${isDry ? 80 : 210} 298 L 0 298 Z`}
                    fill="#2b6e72"
                    fillOpacity={isDry ? "0.52" : "0.88"}
                    style={{ transition: "all 600ms ease" }}
                  />

                  {/* Damp Mineral Mudflat & Bedrock */}
                  <path d="M0,268 Q260,254 540,266 T820,258 L820,410 L0,410 Z" fill={isDry ? "#4d3e2d" : "#3a3126"} />
                  <path d="M0,334 Q320,318 620,332 T820,326 L820,410 L0,410 Z" fill="#26201a" />

                  {/* Dichotomously Lobed Marchantia-like Thalli + Midribs + Gemma Cups + Rhizoids */}
                  <g>
                    <path
                      d="M114,264 C138,244 176,240 210,254 C244,238 288,240 318,258 C346,240 398,238 438,256 C474,238 524,242 560,258 C588,246 626,248 648,266 L644,274 L118,274 Z"
                      fill="#4c8448"
                      stroke="#254223"
                      strokeWidth="1.4"
                    />
                    {/* Dichotomous midribs */}
                    <path
                      d="M150,264 Q208,254 266,262 Q334,252 396,262 Q462,254 532,262 Q582,258 622,266"
                      stroke="#7eb86d"
                      strokeWidth="1.6"
                      fill="none"
                      opacity="0.72"
                    />
                    {/* Gemma cups resting on thallus surface */}
                    {[202, 344, 488].map((gx) => (
                      <g key={gx}>
                        <ellipse cx={gx} cy="252" rx="7" ry="3.2" fill="#2c592a" stroke="#9be0a8" strokeWidth="1" />
                        <circle cx={gx - 2} cy="252" r="1.2" fill="#c5e69c" />
                        <circle cx={gx + 2} cy="251.5" r="1.1" fill="#c5e69c" />
                      </g>
                    ))}
                    {/* Fine curving single-celled rhizoids gripping mineral rock */}
                    <g stroke="#dfd0b0" strokeWidth="1.4" strokeOpacity="0.8" fill="none" strokeLinecap="round">
                      <path d="M180,273 C172,292 178,308 168,324" />
                      <path d="M214,273 C220,294 210,312 218,328" />
                      <path d="M256,273 C248,290 256,308 248,322" />
                      <path d="M302,273 C312,292 304,310 314,328" />
                      <path d="M356,273 C346,294 358,312 350,330" />
                      <path d="M412,273 C420,290 412,306 420,322" />
                    </g>
                  </g>

                  {/* Early Mycorrhizal-like Fungal Filaments */}
                  <g stroke="#efe4cd" strokeWidth="1.6" strokeOpacity="0.78" fill="none" strokeLinecap="round">
                    <path d="M472,272 C486,306 512,324 556,342" />
                    <path d="M512,324 C534,344 548,366 568,384" />
                    <path d="M560,272 C552,314 584,332 624,352" />
                    <path d="M584,332 C618,322 652,324 686,338" />
                  </g>

                  {/* Thin Surface Water Film & Flagellated Sperm Path (Wet Margin) */}
                  {!isDry && (
                    <g opacity={stageIdx === 4 ? 1 : 0.65}>
                      <path d="M268,254 Q400,248 560,256" stroke="#79d4ee" strokeWidth="4.5" strokeOpacity="0.55" fill="none" strokeLinecap="round" />
                      <AnimatedParticle
                        path="M286,252 Q408,246 534,254"
                        color="#bfeef9"
                        count={3}
                        radius={3.2}
                        durationSec={2.4}
                        paused={!playing}
                        reducedMotion={reducedMotion}
                      />
                    </g>
                  )}

                  {/* PANEL 1: Waxy Cuticle Seal vs Exposed Evaporation */}
                  <g transform="translate(120, 108)">
                    <rect x="0" y="26" width="160" height="72" rx="10" fill="#234d34" stroke="#7da671" strokeWidth="1.4" />
                    {/* Waxy cuticle lipid layer */}
                    <rect x="0" y="18" width="160" height="10" rx="4" fill="#9be0a8" fillOpacity="0.88" />
                    <text x="80" y="64" textAnchor="middle" fill="#d5e0c8" fontSize="9.2" fontFamily="IBM Plex Mono, monospace">CUTICLE SEAL</text>
                    {/* Reflected H2O arrow */}
                    <AnimatedArrow
                      id="ch2-evap"
                      d={isDry ? "M 42 54 Q 42 14 26 -24" : "M 42 54 Q 42 26 56 38"}
                      color="#e6a772"
                      strokeWidth={isDry ? 3 : 2.2}
                      dashed
                      flowPulse={isDry}
                    />
                  </g>

                  {/* PANEL 2: Early Stoma (Guard Cells + Pore) */}
                  <g transform="translate(330, 106)">
                    <path d="M 56 34 C 30 34 26 88 56 88 C 66 88 68 34 56 34 Z" fill="#4f9954" stroke="#c5e69c" strokeWidth="1.6" />
                    <path d="M 76 34 C 102 34 106 88 76 88 C 66 88 64 34 76 34 Z" fill="#4f9954" stroke="#c5e69c" strokeWidth="1.6" />
                    <AnimatedArrow id="ch2-co2" d="M 66 -12 L 66 56" color="#79d4ee" strokeWidth={2.6} flowPulse />
                    <AnimatedArrow id="ch2-h2o" d="M 76 68 Q 92 28 106 -6" color="#e6a772" strokeWidth={2.2} dashed flowPulse />
                    <text x="66" y="106" textAnchor="middle" fill="#79d4ee" fontSize="8.8" fontFamily="IBM Plex Mono, monospace">CO₂ IN / H₂O OUT</text>
                  </g>

                  {/* PANEL 3: Protected Embryo inside Maternal Tissue */}
                  <g transform="translate(544, 96)">
                    <path d="M 10 92 C 8 28 38 14 66 14 C 94 14 124 28 122 92 Z" fill="#2c5c3d" stroke="#c5e69c" strokeWidth="2.2" />
                    {/* Nested multicellular embryo */}
                    <ellipse cx="66" cy="58" rx="22" ry="26" fill="#7eb865" stroke="#f3f2e7" strokeWidth="1.8" />
                    <line x1="48" y1="54" x2="84" y2="54" stroke="#1e442c" strokeWidth="1.2" />
                    <line x1="66" y1="34" x2="66" y2="82" stroke="#1e442c" strokeWidth="1.2" />
                    <text x="66" y="110" textAnchor="middle" fill="#c5e69c" fontSize="8.8" fontFamily="IBM Plex Mono, monospace">MATERNAL TISSUE</text>
                  </g>
                </svg>

                {CH2_NODES.map((n) => (
                  <ConnectedNode
                    key={n.id}
                    id={n.id}
                    label={n.label}
                    sublabel={n.sublabel}
                    xPct={n.xPct}
                    yPct={n.yPct}
                    color={n.color}
                    active={selectedId === n.id}
                    tone="dark"
                    onSelect={() => {
                      setSelectedId(n.id);
                      onSelectNode(n);
                    }}
                  />
                ))}

                <FloatingAnnotation
                  key={beat.step}
                  visible
                  xPct={beat.ann.x}
                  yPct={beat.ann.y}
                  step={`Beat ${beat.step}`}
                  label={beat.ann.label}
                  detail={beat.ann.detail}
                  accent={beat.ann.accent}
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-4">
            <div className="space-y-2">
              {BEATS.map((b, i) => (
                <ProcessStage
                  key={b.step}
                  step={b.step}
                  title={b.title}
                  summary={b.summary}
                  active={i === stageIdx}
                  completed={i < stageIdx}
                  tone="dark"
                  onClick={() => {
                    setPlaying(false);
                    setStageIdx(i);
                  }}
                />
              ))}
            </div>

            <ScientificCallout
              kind="structure"
              tone="dark"
              tag={activeNode.sublabel}
              label={activeNode.label}
              explanation={`${activeNode.explanation} (${activeNode.evidenceNote})`}
              topicId={activeNode.atlasTopicId}
              onOpenTopic={onOpenTopic}
            />
          </div>
        </div>
      </ReplayableAnimation>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onNextChapter}
          className="inline-flex cursor-pointer items-center gap-2 border-b-2 border-botanical-cream pb-1 font-mono text-[0.74rem] text-botanical-cream uppercase hover:border-[#ffd166] hover:text-[#ffd166]"
        >
          <span>Continue to Chapter 03 · The Rise of Vascular Plants</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}