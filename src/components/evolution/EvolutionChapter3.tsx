"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { ArrowLeft, GitFork } from "lucide-react";
import { CH3_NODES, type EvolutionInfoNode } from "@/data/evolutionTimeline";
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
    title: "Cooksonia on Wet Sediment",
    summary: "Tiny leafless dichotomously Y-branching stems (~2–5 cm) emerge along Silurian shores.",
    ann: { x: 80, y: 16, label: "Cooksonia (~430 Ma)", detail: "Low branching axes ending in sporangia.", accent: "#ffd166" },
  },
  {
    step: "02",
    title: "Height Comparison",
    summary: "Compare compact non-vascular cushion mats with upright vascular axes reaching for light.",
    ann: { x: 80, y: 16, label: "Transport unlocks height", detail: "Neither moss nor Cooksonia is a tree.", accent: "#8de06e" },
  },
  {
    step: "03",
    title: "Xylem Water & Minerals",
    summary: "Central xylem conducts water & dissolved mineral ions upward from damp substrate.",
    ann: { x: 80, y: 16, label: "Xylem — Water & Minerals ↑", detail: "Upward transport inside lignified cells.", accent: "#79d4ee" },
  },
  {
    step: "04",
    title: "Phloem Sugar Transport",
    summary: "Surrounding phloem carries sugars & organic solutes bidirectionally to growing sinks.",
    ann: { x: 80, y: 16, label: "Phloem — Sugars ↕", detail: "Flows from sources toward sinks.", accent: "#ffd166" },
  },
  {
    step: "05",
    title: "Lignin & Rhynie Chert",
    summary: "Lignified walls stiffen stems against gravity; ~407 Ma Rhynie chert locks details in silica.",
    ann: { x: 80, y: 16, label: "Rhynie Chert (~407 Ma)", detail: "Silicified wetland ecosystem (BGS).", accent: "#e6a772" },
  },
];

interface EvolutionChapter3Props {
  onSelectNode: (node: EvolutionInfoNode) => void;
  onOpenTopic: (topicId: string) => void;
  onBackToTree: () => void;
}

export function EvolutionChapter3({
  onSelectNode,
  onOpenTopic,
  onBackToTree,
}: EvolutionChapter3Props) {
  const [stageIdx, setStageIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [slowMode, setSlowMode] = useState(false);
  const [hasVascular, setHasVascular] = useState(true);
  const [selectedId, setSelectedId] = useState<string>("cooksonia-sporangia");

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
    CH3_NODES.find((n) => n.id === selectedId) ?? CH3_NODES[0];

  return (
    <div className="space-y-6 bg-transparent py-2">
      <ReplayableAnimation
        eyebrow="Chapter 03 · ~435–400 Million Years Ago (Silurian–Devonian)"
        title="The Rise of Vascular Plants"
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
        {/* Interactive Vascular Comparison Toggle */}
        <div className="mb-3 flex flex-wrap items-center gap-5">
          <button
            type="button"
            onClick={() => setHasVascular(false)}
            className={`cursor-pointer border-b-2 pb-1 font-mono text-[0.7rem] uppercase ${
              !hasVascular
                ? "border-[#9be0a8] text-[#9be0a8]"
                : "border-transparent text-botanical-sage hover:text-botanical-cream"
            }`}
          >
            Without Vascular Tissue
          </button>
          <button
            type="button"
            onClick={() => setHasVascular(true)}
            className={`cursor-pointer border-b-2 pb-1 font-mono text-[0.7rem] uppercase ${
              hasVascular
                ? "border-[#79d4ee] text-[#79d4ee]"
                : "border-transparent text-botanical-sage hover:text-botanical-cream"
            }`}
          >
            With Vascular Tissue + Lignin
          </button>
          <span className="font-mono text-[0.68rem] text-botanical-moss/80">
            {hasVascular
              ? "Active xylem/phloem + lignin stiffens upright branching stems."
              : "Without conducting tubes or lignin, diffusion limits upright height."}
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <div className="relative overflow-x-auto bg-[linear-gradient(180deg,#1d352e_0%,#132620_74%,#2d241b_75%,#1d1711_100%)] sm:rounded-lg">
              <div className="relative min-w-[640px]" style={{ aspectRatio: "820 / 410" }}>
                <svg
                  viewBox="0 0 820 410"
                  className="block h-full w-full"
                  role="img"
                  aria-label="Detailed scientific reconstruction of Silurian Cooksonia with dichotomous branching and terminal sporangia, non-vascular vs vascular height comparison, layered xylem phloem lignin stem cutaway, and Rhynie chert fossil panel"
                >
                  {/* Ground wetland surface */}
                  <path d="M0,308 Q200,296 420,310 T820,302 L820,410 L0,410 Z" fill="#362b21" />

                  {/* Compact Non-vascular Mat (comparison baseline, NOT ancestor species) */}
                  <g opacity="0.9">
                    <path d="M48,308 C64,290 96,290 112,308 Z" fill="#4f824a" stroke="#2d4d2a" strokeWidth="1" />
                    <text x="80" y="330" textAnchor="middle" fill="#b7cea6" fontSize="8.2" fontFamily="IBM Plex Mono, monospace">
                      NON-VASCULAR (~1–2 cm)
                    </text>
                  </g>

                  {/* Botanical-Plate Dichotomous COOKSONIA Reconstruction (NOT a tree!) */}
                  <g
                    style={{
                      transform: hasVascular ? "scaleY(1)" : "scaleY(0.45)",
                      transformOrigin: "200px 308px",
                      transition: "transform 550ms cubic-bezier(0.22,1,0.36,1)",
                    }}
                  >
                    {/* Creeping rhizomatous base gripping stratified sediment */}
                    <path d="M168,310 C186,304 218,304 240,312" stroke="#5e7048" strokeWidth="6" strokeLinecap="round" fill="none" />
                    {/* Tapering dichotomous Y-branching photosynthetic axes */}
                    <path d="M200,308 C200,264 196,226 198,186" stroke="#629e53" strokeWidth="7.5" fill="none" strokeLinecap="round" />
                    <path d="M198,210 C180,180 162,154 152,122" stroke="#6bb05b" strokeWidth="5.8" fill="none" strokeLinecap="round" />
                    <path d="M198,200 C216,174 234,148 248,114" stroke="#6bb05b" strokeWidth="5.8" fill="none" strokeLinecap="round" />
                    <path d="M156,142 C140,126 132,114 124,96" stroke="#79c268" strokeWidth="4.4" fill="none" strokeLinecap="round" />
                    <path d="M244,134 C258,118 268,106 278,90" stroke="#79c268" strokeWidth="4.4" fill="none" strokeLinecap="round" />
                    {/* Flared reniform terminal sporangia shedding golden spores */}
                    {[
                      [124, 90], [152, 114], [248, 108], [278, 84],
                    ].map(([sx, sy], i) => (
                      <g key={i}>
                        <path d={`M ${sx - 11} ${sy + 2} C ${sx - 10} ${sy - 9} ${sx + 10} ${sy - 9} ${sx + 11} ${sy + 2} C ${sx + 5} ${sy + 7} ${sx - 5} ${sy + 7} ${sx - 11} ${sy + 2} Z`} fill="#dca853" stroke="#5e3e12" strokeWidth="1.2" />
                        <circle cx={sx + (i % 2 === 0 ? -12 : 12)} cy={sy - 10} r="1.8" fill="#ffd166" opacity="0.85" />
                      </g>
                    ))}
                  </g>
                  <text x="202" y="330" textAnchor="middle" fill="#ffd166" fontSize="8.6" fontFamily="IBM Plex Mono, monospace">
                    COOKSONIA (~3–5 cm)
                  </text>

                  {/* ANATOMICAL LAYERED STEM CUTAWAY (NOT generic circles!) */}
                  <g transform="translate(390, 88)">
                    {/* Outer epidermis + cuticle rim */}
                    <rect x="0" y="0" width="214" height="206" rx="34" fill="#1e4d35" stroke="#9be0a8" strokeWidth="3.5" />
                    {/* Parenchyma cortex ring */}
                    <rect x="18" y="18" width="178" height="170" rx="26" fill="#275c40" stroke="#7da671" strokeWidth="1.5" />
                    {/* Lignified support sheath (amber-ochre structural ring) */}
                    <rect
                      x="46"
                      y="44"
                      width="122"
                      height="118"
                      rx="22"
                      fill={hasVascular ? "#5e4326" : "#275c40"}
                      stroke={hasVascular ? "#d9b47a" : "#7da671"}
                      strokeWidth={hasVascular ? "5.5" : "1.5"}
                    />
                    {/* Phloem ring (outer vascular sleeve carrying sugars ↕) */}
                    <rect
                      x="64"
                      y="62"
                      width="86"
                      height="82"
                      rx="16"
                      fill="#4a4021"
                      stroke="#ffd166"
                      strokeWidth="2.2"
                      opacity={hasVascular ? 1 : 0.3}
                    />
                    {/* Central Xylem conducting core (water & minerals ↑) */}
                    <rect
                      x="86"
                      y="78"
                      width="42"
                      height="50"
                      rx="10"
                      fill="#1d5669"
                      stroke="#79d4ee"
                      strokeWidth="2.6"
                      opacity={hasVascular ? 1 : 0.3}
                    />

                    {/* Anatomical labels */}
                    <g fontFamily="IBM Plex Mono, monospace" textAnchor="middle">
                      <text x="107" y="-10" fill="#d5e0c8" fontSize="9.5">STEM CROSS-SECTION</text>
                      <text x="107" y="106" fill="#79d4ee" fontSize="8.5" fontWeight="700">XYLEM</text>
                      <text x="107" y="138" fill="#ffd166" fontSize="8.2" fontWeight="600">PHLOEM</text>
                      <text x="107" y="178" fill="#d9b47a" fontSize="8.2">LIGNIN WALL</text>
                    </g>

                    {/* Animated Transport Arrows & Particles inside real tissue bands */}
                    {hasVascular && (
                      <>
                        <AnimatedArrow id="ch3-xylem-up" d="M 107 156 L 107 46" color="#79d4ee" strokeWidth={3.2} highlighted={stageIdx === 2} flowPulse />
                        <AnimatedParticle path="M 107 156 L 107 46" color="#79d4ee" count={3} radius={3.6} durationSec={2.3} paused={!playing} reducedMotion={reducedMotion} />

                        <AnimatedArrow id="ch3-phloem-dn" d="M 140 52 L 140 154" color="#ffd166" strokeWidth={2.6} dashed highlighted={stageIdx === 3} flowPulse />
                        <AnimatedArrow id="ch3-phloem-up" d="M 74 154 L 74 52" color="#ffd166" strokeWidth={2.6} dashed highlighted={stageIdx === 3} flowPulse />
                        <AnimatedParticle path="M 140 52 L 140 154" color="#ffd166" count={2} radius={3.2} durationSec={2.6} paused={!playing} reducedMotion={reducedMotion} />
                      </>
                    )}
                  </g>

                  {/* Annular/spiral lignin wall rings visible inside cutaway xylem */}
                  {hasVascular && (
                    <g stroke="#d9b47a" strokeWidth="1.8" opacity="0.72">
                      <line x1="482" y1="184" x2="512" y2="184" />
                      <line x1="482" y1="196" x2="512" y2="196" />
                      <line x1="482" y1="208" x2="512" y2="208" />
                    </g>
                  )}

                  {/* Rhynie Chert Fossil Evidence Callout Plate */}
                  <g transform="translate(638, 128)">
                    <polygon points="78,0 152,44 134,126 22,126 4,44" fill="#463d33" stroke="#e6a772" strokeWidth="2.2" />
                    <path d="M 52 96 C 60 72 72 56 80 34 M 68 68 C 86 58 98 48 112 36" stroke="#c9b896" strokeWidth="3.2" fill="none" strokeLinecap="round" />
                    <circle cx="80" cy="34" r="4.5" fill="#e6a772" />
                    <text x="78" y="144" textAnchor="middle" fill="#e6a772" fontSize="9.2" fontFamily="IBM Plex Mono, monospace">RHYNIE CHERT (~407 Ma)</text>
                    <text x="78" y="157" textAnchor="middle" fill="#b7cea6" fontSize="7.6" fontFamily="IBM Plex Mono, monospace">Silicified wetland · BGS</text>
                  </g>
                </svg>

                {CH3_NODES.map((n) => (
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
              kind="process"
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

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-botanical-sage/20 pt-4">
        <span className="font-mono text-[0.7rem] text-botanical-sage uppercase">
          Chapters 04–07 scheduled for Milestone 8 Step 3
        </span>
        <button
          type="button"
          onClick={onBackToTree}
          className="inline-flex cursor-pointer items-center gap-2 border-b-2 border-botanical-cream pb-1 font-mono text-[0.74rem] text-botanical-cream uppercase hover:border-[#ffd166] hover:text-[#ffd166]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <GitFork className="h-3.5 w-3.5" />
          <span>Explore Full Phylogenetic Tree</span>
        </button>
      </div>
    </div>
  );
}