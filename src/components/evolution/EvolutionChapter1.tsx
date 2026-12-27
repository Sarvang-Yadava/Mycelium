"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { ArrowRight, Eye, Microscope } from "lucide-react";
import { CH1_NODES, type EvolutionInfoNode } from "@/data/evolutionTimeline";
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
    title: "Sunlit Freshwater Pool",
    summary: "Rippling shallow pool over bare mineral pebbles — zero trees or grasses on shore.",
    ann: { x: 20, y: 16, label: "Before forests covered the land…", detail: "Shallow pools sheltered early green algae.", accent: "#79d4ee" },
    view: "pool" as const,
  },
  {
    step: "02",
    title: "Chara-like Whorled Algae",
    summary: "Buoyant aquatic branchlets anchor on sediment and sway inside gentle currents.",
    ann: { x: 20, y: 16, label: "Freshwater Green Algae", detail: "Sister relatives of land plants — buoyant in water.", accent: "#8de06e" },
    view: "pool" as const,
  },
  {
    step: "03",
    title: "Chloroplasts & Chlorophyll a/b",
    summary: "Cell cutaway reveals chlorophyll a & b absorbing descending solar light shafts.",
    ann: { x: 20, y: 16, label: "Chlorophyll captures light energy", detail: "Same pigment suite inherited by all land plants.", accent: "#ffd166" },
    view: "micro" as const,
  },
  {
    step: "04",
    title: "Sporopollenin Protection",
    summary: "Resistant biopolymer shell encases a resting zygote cell against drying & UV.",
    ann: { x: 20, y: 16, label: "Sporopollenin protective wall", detail: "Nature's chemical shield across dry spells.", accent: "#e6a772" },
    view: "micro" as const,
  },
  {
    step: "05",
    title: "Shared Ancestor Fork",
    summary: "One lineage stays aquatic (charophytes); the sister branch colonizes wet land.",
    ann: { x: 20, y: 16, label: "Shared ancestry ≠ identical ancestors", detail: "Both lineages evolved down separate paths.", accent: "#79d4ee" },
    view: "pool" as const,
  },
];

interface EvolutionChapter1Props {
  onSelectNode: (node: EvolutionInfoNode) => void;
  onOpenTopic: (topicId: string) => void;
  onNextChapter: () => void;
}

export function EvolutionChapter1({
  onSelectNode,
  onOpenTopic,
  onNextChapter,
}: EvolutionChapter1Props) {
  const [stageIdx, setStageIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [slowMode, setSlowMode] = useState(false);
  const [view, setView] = useState<"pool" | "micro">("pool");
  const [selectedId, setSelectedId] = useState<string>("charophyte-whorl");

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
      setStageIdx((prev) => {
        const next = (prev + 1) % BEATS.length;
        setView(BEATS[next].view);
        return next;
      });
    }, ms);
    return () => window.clearTimeout(t);
  }, [playing, slowMode, stageIdx, reducedMotion]);

  const beat = BEATS[stageIdx];
  const activeNode =
    CH1_NODES.find((n) => n.id === selectedId) ?? CH1_NODES[0];

  return (
    <div className="space-y-6 bg-transparent py-2">
      <ReplayableAnimation
        eyebrow="Chapter 01 · >~470 Million Years Ago"
        title="Before the Forests"
        stageIndex={stageIdx}
        totalStages={BEATS.length}
        playing={playing && !reducedMotion}
        onTogglePlay={() => setPlaying((p) => !p)}
        onReplay={() => {
          setStageIdx(0);
          setView("pool");
          setPlaying(true);
        }}
        onPrevStage={() => {
          setPlaying(false);
          const n = Math.max(0, stageIdx - 1);
          setStageIdx(n);
          setView(BEATS[n].view);
        }}
        onNextStage={() => {
          setPlaying(false);
          const n = Math.min(BEATS.length - 1, stageIdx + 1);
          setStageIdx(n);
          setView(BEATS[n].view);
        }}
        slowMode={slowMode}
        onToggleSlow={() => setSlowMode((s) => !s)}
        tone="dark"
      >
        {/* View Switcher */}
        <div className="mb-3 flex flex-wrap gap-5">
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setView("pool");
            }}
            className={`inline-flex cursor-pointer items-center gap-1.5 border-b-2 pb-1 font-mono text-[0.7rem] uppercase ${
              view === "pool"
                ? "border-[#79d4ee] text-[#79d4ee]"
                : "border-transparent text-botanical-sage hover:text-botanical-cream"
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Pool View</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setView("micro");
            }}
            className={`inline-flex cursor-pointer items-center gap-1.5 border-b-2 pb-1 font-mono text-[0.7rem] uppercase ${
              view === "micro"
                ? "border-[#ffd166] text-[#ffd166]"
                : "border-transparent text-botanical-sage hover:text-botanical-cream"
            }`}
          >
            <Microscope className="h-3.5 w-3.5" />
            <span>Microscopic View</span>
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Scene Canvas */}
          <div className="lg:col-span-8">
            <div className="relative overflow-x-auto bg-[#0f2c2a] sm:rounded-lg">
              <div className="relative min-w-[620px]" style={{ aspectRatio: "820 / 410" }}>
                <svg
                  viewBox="0 0 820 410"
                  className="block h-full w-full"
                  role="img"
                  aria-label="Ancient freshwater pool with Chara-like green algae, microscopic chloroplast inset, sporopollenin spore cutaway, and evolutionary branching fork"
                >
                  <defs>
                    <linearGradient id="pool-water" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2c6f73" />
                      <stop offset="52%" stopColor="#1b4d4f" />
                      <stop offset="100%" stopColor="#0f2c2b" />
                    </linearGradient>
                  </defs>

                  {/* Sky above bare shoreline rock */}
                  <rect width="820" height="72" fill="#234842" />
                  <path d="M0,72 Q220,54 440,70 T820,62 L820,410 L0,410 Z" fill="url(#pool-water)" />

                  {/* Bare mineral rocky shore (NO grass or trees!) */}
                  <path d="M0,74 L140,48 L220,76 L150,92 L0,88 Z" fill="#4f483d" />
                  <path d="M680,76 L760,44 L820,62 L820,90 L690,92 Z" fill="#494238" />

                  {/* Sunlit caustic shafts descending through water */}
                  <g opacity="0.18">
                    <polygon points="180,68 250,68 330,380 210,380" fill="#d9f0d8" />
                    <polygon points="360,68 430,68 510,380 390,380" fill="#f5eab8" />
                    <polygon points="550,68 610,68 670,380 570,380" fill="#d9f0d8" />
                  </g>

                  {/* Sediment bed & pebbles */}
                  <path d="M0,342 Q260,322 520,344 T820,330 L820,410 L0,410 Z" fill="#2e2a21" />
                  {[
                    [84, 366, 26, 12], [176, 376, 34, 14], [344, 370, 28, 11],
                    [518, 378, 32, 13], [662, 364, 24, 10], [748, 372, 30, 12],
                  ].map(([cx, cy, rx, ry], i) => (
                    <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill="#4b453a" stroke="#6d6455" strokeWidth="1" />
                  ))}

                  {/* Detailed Chara-like Whorled Freshwater Green Algae */}
                  {[160, 248, 326].map((ax, idx) => (
                    <g key={ax} opacity={view === "micro" ? 0.35 : 0.96} style={{ transition: "opacity 400ms ease" }}>
                      <path
                        d={`M ${ax} 348 C ${ax - 8} 290 ${ax + 12} 228 ${ax - 4} ${150 + idx * 14}`}
                        stroke="#66ab64"
                        strokeWidth={idx === 1 ? "4.6" : "3.6"}
                        fill="none"
                        strokeLinecap="round"
                      />
                      {[292, 248, 206, 174].map((ny, ni) => (
                        <g key={ni} stroke="#7fd179" strokeWidth="2.1" strokeLinecap="round" fill="none">
                          <path d={`M ${ax} ${ny} Q ${ax - 24} ${ny - 12} ${ax - 36} ${ny - 26}`} />
                          <path d={`M ${ax} ${ny} Q ${ax + 24} ${ny - 10} ${ax + 34} ${ny - 24}`} />
                          <path d={`M ${ax} ${ny} Q ${ax - 12} ${ny - 18} ${ax - 14} ${ny - 34}`} />
                        </g>
                      ))}
                    </g>
                  ))}

                  {/* MICROSCOPIC INSET: Cell Wall + Chloroplasts (Chl a/b) + Sporopollenin Cutaway */}
                  <g
                    opacity={view === "micro" ? 1 : 0.82}
                    style={{ transition: "opacity 400ms ease" }}
                  >
                    {/* Cellulose cell cutaway */}
                    <rect x="404" y="96" width="174" height="106" rx="22" fill="#174534" stroke="#9be0a8" strokeWidth="3.2" />
                    <rect x="416" y="108" width="150" height="82" rx="16" fill="#103628" stroke="#6ea67c" strokeWidth="1.2" />
                    {/* Chloroplasts inside cell with internal thylakoid striations */}
                    {[
                      [454, 136], [516, 138], [468, 168], [528, 166],
                    ].map(([cx, cy], i) => (
                      <g key={i}>
                        <ellipse cx={cx} cy={cy} rx="22" ry="11" fill="#4f9954" stroke="#c5e69c" strokeWidth="1.3" />
                        <line x1={cx - 12} y1={cy - 2} x2={cx + 12} y2={cy - 2} stroke="#8de06e" strokeWidth="1.6" strokeLinecap="round" />
                        <line x1={cx - 9} y1={cy + 2.5} x2={cx + 9} y2={cy + 2.5} stroke="#8de06e" strokeWidth="1.4" strokeLinecap="round" />
                      </g>
                    ))}
                    <text x="491" y="218" textAnchor="middle" fill="#ffd166" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                      CELL WALL · CHL a &amp; b
                    </text>

                    {/* Light shafts entering chloroplasts */}
                    <AnimatedArrow id="ch1-light" d="M 468 58 L 468 122" color="#ffd166" strokeWidth={2.6} dashed flowPulse />
                    <AnimatedParticle path="M 468 58 L 468 122" color="#ffd166" count={2} radius={3.6} durationSec={2} paused={!playing} reducedMotion={reducedMotion} />

                    {/* Detailed Sporopollenin Layered Spore Cross-Section */}
                    <g transform="translate(662, 186)">
                      <circle r="48" fill="#8f5d38" stroke="#e6a772" strokeWidth="3.5" />
                      <circle r="38" fill="#c78d57" stroke="#f3dcb8" strokeWidth="1.4" />
                      <circle r="27" fill="#1e4b38" stroke="#8de06e" strokeWidth="1.5" />
                      {/* Radial ornamentation notches on sporopollenin wall */}
                      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                        <line key={deg} x1="0" y1="-48" x2="0" y2="-40" stroke="#f3dcb8" strokeWidth="2.4" transform={`rotate(${deg})`} />
                      ))}
                      <text y="4" textAnchor="middle" fill="#d5e0c8" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">ZYGOTE</text>
                      <text y="66" textAnchor="middle" fill="#e6a772" fontSize="9.2" fontFamily="IBM Plex Mono, monospace">SPOROPOLLENIN WALL</text>
                    </g>
                  </g>

                  {/* Evolutionary Fork Arrow toward Land Plants vs Modern Charophytes */}
                  <AnimatedArrow
                    id="ch1-fork-land"
                    d="M 426 320 C 492 316 558 294 646 276"
                    color="#8de06e"
                    strokeWidth={3}
                    highlighted={stageIdx === 4}
                    flowPulse={stageIdx === 4}
                    label="→ Land Plant Lineage"
                    labelX={564}
                    labelY={270}
                  />
                  <AnimatedArrow
                    id="ch1-fork-chara"
                    d="M 426 320 C 498 328 574 344 654 352"
                    color="#79d4ee"
                    strokeWidth={2.6}
                    dashed
                    highlighted={stageIdx === 4}
                    flowPulse={stageIdx === 4}
                    label="→ Modern Charophytes"
                    labelX={566}
                    labelY={370}
                  />
                </svg>

                {/* Clickable Nodes */}
                {CH1_NODES.map((n) => (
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

          {/* Right Rail: Stages + Active Node Callout */}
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
                    setView(b.view);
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
          <span>Continue to Chapter 02 · The First Green on Land</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}