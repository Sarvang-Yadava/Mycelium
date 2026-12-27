"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { ArrowRight } from "lucide-react";
import {
  CH6_FLOWER_PARTS,
  CH6_FRUIT_TYPES,
} from "@/data/evolutionChapters4to7";
import {
  AnimatedArrow,
  AnimatedParticle,
  ConnectedNode,
  FloatingAnnotation,
  ProcessStage,
  ReplayableAnimation,
  ScientificCallout,
} from "@/components/science";

const DF_BEATS = [
  { step: "01", title: "Pollen Lands on Stigma", summary: "Compatible grain adheres to receptive stigma.", label: "Pollination Complete", x: 82, y: 16 },
  { step: "02", title: "Pollen Tube Grows Down Style", summary: "Tube elongates through style toward the ovule.", label: "Pollen Tube Pathway", x: 82, y: 16 },
  { step: "03", title: "Two Sperm Delivered", summary: "Tube enters the embryo sac and releases 2 sperm.", label: "2 Sperm Released", x: 82, y: 16 },
  { step: "04", title: "Fusion 1 → Zygote (2n)", summary: "First sperm fuses with the egg cell → embryo.", label: "1st Fusion: Embryo (2n)", x: 82, y: 80 },
  { step: "05", title: "Fusion 2 → Endosperm (3n)", summary: "Second sperm fuses with central cell → endosperm.", label: "2nd Fusion: Endosperm (3n)", x: 82, y: 80 },
  { step: "06", title: "Ovary → Fruit", summary: "Petals fade while ovary wall swells into a fruit.", label: "Ovary Matures → Fruit", x: 82, y: 80 },
];

const DISPERSAL_MODES = [
  { id: "wind", label: "Wind", example: "Maple samara, dandelion", note: "Winged or feathery plumes catch updrafts, carrying seeds far beyond parent shade." },
  { id: "animal", label: "Animal", example: "Berries, burrs, acorns", note: "Fleshy fruits reward seed dispersers internally; hooked burrs hitchhike on fur or feathers." },
  { id: "water", label: "Water", example: "Coconut, water lily", note: "Buoyant fibrous husks or trapped air pockets float seeds along rivers and coastal tides." },
  { id: "explosive", label: "Explosive", example: "Touch-me-not (Impatiens), witch hazel", note: "Drying or turgor tension snaps pod walls open, mechanically ejecting seeds." },
] as const;

interface EvolutionChapter6Props {
  onMycoUpdate: (title: string, period: string, note: string, deep?: string) => void;
  onOpenTopic: (topicId: string) => void;
  onTrackDiscovery: (kind: "group" | "node", id: string) => void;
  onNextChapter: () => void;
}

export function EvolutionChapter6({
  onMycoUpdate,
  onOpenTopic,
  onTrackDiscovery,
  onNextChapter,
}: EvolutionChapter6Props) {
  const [stageIdx, setStageIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [selectedPart, setSelectedPart] = useState("stigma");
  const [fruitIdx, setFruitIdx] = useState(0);
  const [dispersalId, setDispersalId] = useState<(typeof DISPERSAL_MODES)[number]["id"]>("wind");
  const [polMode, setPolMode] = useState<"insect" | "wind" | "bird">("insect");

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
    const t = window.setTimeout(() => {
      setStageIdx((prev) => (prev + 1) % DF_BEATS.length);
    }, 2600);
    return () => window.clearTimeout(t);
  }, [playing, stageIdx, reducedMotion]);

  const beat = DF_BEATS[stageIdx];
  const part = CH6_FLOWER_PARTS.find((p) => p.id === selectedPart) ?? CH6_FLOWER_PARTS[4];
  const fruit = CH6_FRUIT_TYPES[fruitIdx];
  const dispersal = DISPERSAL_MODES.find((d) => d.id === dispersalId)!;

  return (
    <div className="space-y-9 bg-transparent py-2">
      {/* SECTION A, B & D: Flower Anatomy + Double Fertilisation */}
      <ReplayableAnimation
        eyebrow="Chapter 06 · Cretaceous Diversification (~140–66 Ma)"
        title="When Flowers Changed the Story"
        stageIndex={stageIdx}
        totalStages={DF_BEATS.length}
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
          setStageIdx((i) => Math.min(DF_BEATS.length - 1, i + 1));
        }}
        tone="dark"
      >
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <div className="relative overflow-x-auto bg-[radial-gradient(ellipse_at_50%_40%,#1f4f38_0%,#0f291e_82%)] sm:rounded-lg">
              <div className="relative min-w-[640px]" style={{ aspectRatio: "820 / 430" }}>
                <svg
                  viewBox="0 0 820 430"
                  className="block h-full w-full"
                  role="img"
                  aria-label="Detailed angiosperm flower cross-section showing sepals, petals, stamen anthers and filaments, carpel stigma, style, ovary, ovule, pollen tube, and double fertilization into zygote and endosperm"
                >
                  {/* Green Stem & Sepals */}
                  <line x1="410" y1="330" x2="410" y2="430" stroke="#538f52" strokeWidth="14" strokeLinecap="round" />
                  <path d="M366,314 C290,340 218,320 186,294 C248,274 328,292 380,308 Z" fill="#4f8c50" stroke="#1e3d1e" strokeWidth="1.4" />
                  <path d="M454,314 C530,340 602,320 634,294 C572,274 492,292 440,308 Z" fill="#4f8c50" stroke="#1e3d1e" strokeWidth="1.4" />

                  {/* Sculpted Petals */}
                  <path d="M364,290 C216,246 138,144 198,84 C264,120 330,204 380,276 Z" fill="#e8a497" fillOpacity="0.88" stroke="#854a3f" strokeWidth="1.4" />
                  <path d="M456,290 C604,246 682,144 622,84 C556,120 490,204 440,276 Z" fill="#e8a497" fillOpacity="0.88" stroke="#854a3f" strokeWidth="1.4" />

                  {/* Stamens (Filaments + Pollen-Dusted Anthers) */}
                  <path d="M372,286 C334,226 312,168 296,112" stroke="#d9b47a" strokeWidth="5.5" fill="none" strokeLinecap="round" />
                  <ellipse cx="294" cy="104" rx="22" ry="11" fill="#ffd166" stroke="#7d5d1a" strokeWidth="1.5" transform="rotate(-24 294 104)" />
                  <path d="M448,286 C486,226 508,168 524,112" stroke="#d9b47a" strokeWidth="5.5" fill="none" strokeLinecap="round" />
                  <ellipse cx="526" cy="104" rx="22" ry="11" fill="#ffd166" stroke="#7d5d1a" strokeWidth="1.5" transform="rotate(24 526 104)" />

                  {/* Central Carpel (Stigma + Style + Swollen Ovary) */}
                  <path
                    d="M390,94 L430,94 L424,218 C478,236 492,286 462,324 C434,352 386,352 358,324 C328,286 342,236 396,218 Z"
                    fill={stageIdx === 5 ? "#6ea662" : "#3a7d52"}
                    stroke={stageIdx === 5 ? "#ffd166" : "#c5e69c"}
                    strokeWidth={stageIdx === 5 ? "4.5" : "2.4"}
                  />
                  {/* Receptive Stigma crown */}
                  <ellipse cx="410" cy="92" rx="34" ry="12" fill="#b4db8a" stroke="#2d592a" strokeWidth="1.5" />

                  {/* Ovule Cutaway (Embryo Sac with Egg & Central Cell) */}
                  <ellipse cx="410" cy="288" rx="44" ry="34" fill="#1b3f2b" stroke="#e6a772" strokeWidth="2.4" />
                  {/* Egg cell */}
                  <circle cx="394" cy="294" r="11" fill={stageIdx >= 3 ? "#8de06e" : "#c5e69c"} stroke="#102d23" strokeWidth="1.2" />
                  <text x="394" y="297" textAnchor="middle" fill="#102d23" fontSize="6.8" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                    {stageIdx >= 3 ? "2n" : "EGG"}
                  </text>
                  {/* Central cell (2 polar nuclei → 3n endosperm) */}
                  <circle cx="426" cy="284" r="14" fill={stageIdx >= 4 ? "#ffd166" : "#79d4ee"} stroke="#102d23" strokeWidth="1.2" />
                  <text x="426" y="287" textAnchor="middle" fill="#102d23" fontSize="6.8" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                    {stageIdx >= 4 ? "3n" : "2 PN"}
                  </text>

                  {/* Pollen Tube Elongation & Dual Sperm Delivery */}
                  <AnimatedArrow
                    id="ch6-tube"
                    d="M 410 92 C 412 162 410 218 410 264"
                    color="#ffd166"
                    strokeWidth={3.6}
                    highlighted={stageIdx >= 1}
                    flowPulse
                  />
                  {stageIdx >= 1 && (
                    <AnimatedParticle
                      path="M 410 92 C 412 162 410 218 410 264"
                      color="#ffd166"
                      count={2}
                      radius={4}
                      durationSec={2.4}
                      paused={!playing}
                      reducedMotion={reducedMotion}
                    />
                  )}
                </svg>

                {CH6_FLOWER_PARTS.map((p) => (
                  <ConnectedNode
                    key={p.id}
                    id={p.id}
                    label={p.label}
                    xPct={p.xPct}
                    yPct={p.yPct}
                    color={p.color}
                    active={selectedPart === p.id}
                    tone="dark"
                    onSelect={() => {
                      setSelectedPart(p.id);
                      onTrackDiscovery("node", `flower-${p.id}`);
                      onMycoUpdate(p.label, p.sublabel ?? "Flower Anatomy", p.mycoLine, p.evidenceNote);
                    }}
                  />
                ))}

                <FloatingAnnotation
                  key={beat.step}
                  visible
                  xPct={beat.x}
                  yPct={beat.y}
                  step={`Stage ${beat.step}`}
                  label={beat.label}
                  detail={beat.summary}
                  accent="#ffd166"
                />
              </div>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-4">
            <div className="space-y-2">
              {DF_BEATS.map((st, idx) => (
                <ProcessStage
                  key={st.step}
                  step={st.step}
                  title={st.title}
                  summary={st.summary}
                  active={idx === stageIdx}
                  completed={idx < stageIdx}
                  tone="dark"
                  onClick={() => {
                    setPlaying(false);
                    setStageIdx(idx);
                  }}
                />
              ))}
            </div>

            <ScientificCallout
              kind="structure"
              tone="dark"
              tag={part.sublabel}
              label={part.label}
              explanation={`${part.explanation} (${part.evidenceNote})`}
              topicId={part.atlasTopicId}
              onOpenTopic={onOpenTopic}
            />
          </div>
        </div>
      </ReplayableAnimation>

      {/* SECTION C: Pollination Modes + SECTION F: Dispersal + SECTION E: Fruit Types */}
      <div className="grid gap-6 border-t border-botanical-sage/22 pt-6 lg:grid-cols-3">
        <div className="space-y-3">
          <p className="font-mono text-[0.68rem] tracking-[0.16em] text-[#ffd166] uppercase">
            Pollination Strategies
          </p>
          <div className="flex gap-4">
            {(["insect", "wind", "bird"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setPolMode(m)}
                className={`cursor-pointer border-b-2 pb-0.5 font-mono text-[0.72rem] uppercase ${
                  polMode === m ? "border-[#ffd166] text-[#ffd166]" : "border-transparent text-botanical-sage"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
          <p className="text-[0.9rem] leading-relaxed text-botanical-moss/92">
            {polMode === "insect"
              ? "Bees, butterflies & beetles carry sticky pollen guided by pigment patterns, UV nectar guides, and scent."
              : polMode === "wind"
                ? "Grasses, oaks & birches produce lightweight pollen caught by feathery stigmas — skipping showy petals."
                : "Red/orange tubular blooms supply dilute nectar suited to hovering hummingbirds and sunbirds."}
          </p>
        </div>

        <div className="space-y-3">
          <p className="font-mono text-[0.68rem] tracking-[0.16em] text-[#8de06e] uppercase">
            From Ovary to Fruit
          </p>
          <div className="flex flex-wrap gap-3">
            {CH6_FRUIT_TYPES.map((f, i) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setFruitIdx(i);
                  onTrackDiscovery("node", `fruit-${f.id}`);
                }}
                className={`cursor-pointer border-b-2 pb-0.5 font-mono text-[0.7rem] uppercase ${
                  i === fruitIdx ? "border-[#8de06e] text-[#8de06e]" : "border-transparent text-botanical-sage"
                }`}
              >
                {f.name}
              </button>
            ))}
          </div>
          <p className="text-[0.9rem] text-botanical-cream/92">
            <strong>{fruit.name}</strong> ({fruit.example}): {fruit.desc}
          </p>
        </div>

        <div className="space-y-3">
          <p className="font-mono text-[0.68rem] tracking-[0.16em] text-[#e6a772] uppercase">
            Seed Dispersal Lab
          </p>
          <div className="flex flex-wrap gap-3">
            {DISPERSAL_MODES.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => {
                  setDispersalId(d.id);
                  onTrackDiscovery("node", `dispersal-${d.id}`);
                }}
                className={`cursor-pointer border-b-2 pb-0.5 font-mono text-[0.7rem] uppercase ${
                  d.id === dispersalId ? "border-[#e6a772] text-[#e6a772]" : "border-transparent text-botanical-sage"
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
          <p className="text-[0.9rem] text-botanical-moss/92">
            <strong>{dispersal.example}:</strong> {dispersal.note}
          </p>
        </div>
      </div>

      {/* SECTION G: Monocot vs Eudicot Comparison */}
      <div className="grid gap-6 border-t border-botanical-sage/22 pt-6 sm:grid-cols-2">
        <div className="space-y-1.5 border-l-2 border-[#c5e69c] pl-4">
          <p className="font-mono text-[0.7rem] tracking-[0.14em] text-[#c5e69c] uppercase">
            Monocots (Grasses · Palms · Orchids)
          </p>
          <p className="text-[0.92rem] text-botanical-cream/92">
            Typically 1 cotyledon · Parallel leaf veins · Floral parts in multiples of 3 · Scattered stem vascular bundles.
          </p>
        </div>
        <div className="space-y-1.5 border-l-2 border-[#f2a799] pl-4">
          <p className="font-mono text-[0.7rem] tracking-[0.14em] text-[#f2a799] uppercase">
            Eudicots (Oaks · Cacti · Roses · Legumes)
          </p>
          <p className="text-[0.92rem] text-botanical-cream/92">
            Typically 2 cotyledons · Netted leaf veins · Floral parts in 4s or 5s · Ringed stem vascular bundles · Tricolpate pollen.
          </p>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onNextChapter}
          className="inline-flex cursor-pointer items-center gap-2 border-b-2 border-botanical-cream pb-1 font-mono text-[0.74rem] text-botanical-cream uppercase hover:border-[#ffd166] hover:text-[#ffd166]"
        >
          <span>Continue to Chapter 07 · The Living Green World</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}