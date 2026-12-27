"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { ArrowRight } from "lucide-react";
import { CH5_GYMNOSPERMS } from "@/data/evolutionChapters4to7";
import {
  AnimatedArrow,
  AnimatedParticle,
  FloatingAnnotation,
  ProcessStage,
  ReplayableAnimation,
  ScientificCallout,
} from "@/components/science";

const SEED_BEATS = [
  { step: "01", title: "Heterospory (2 Spore Types)", summary: "Microspores → pollen (male gametophyte); megaspores → female gametophyte.", label: "Microspore ≠ Pollen!", x: 20, y: 16 },
  { step: "02", title: "Pollen Reaches Ovule", summary: "Wind-carried pollen lands near the micropyle of an exposed ovule.", label: "Pollen Grain Lands", x: 80, y: 16 },
  { step: "03", title: "Pollen Tube Delivery", summary: "Pollen tube grows inward (cycads & Ginkgo retain motile sperm!).", label: "Pollen Tube → Egg", x: 80, y: 16 },
  { step: "04", title: "Seed Coat & Food Reserve", summary: "Integuments harden around embryo + stored nutritive tissue.", label: "Dormant Seed Package", x: 80, y: 80 },
  { step: "05", title: "Dispersal & Germination", summary: "Winged seed glides clear, waits out drought, sprouts after rain.", label: "Dispersal → Germination", x: 20, y: 80 },
];

interface EvolutionChapter5Props {
  onMycoUpdate: (title: string, period: string, note: string, deep?: string) => void;
  onOpenTopic: (topicId: string) => void;
  onTrackDiscovery: (kind: "group" | "node", id: string) => void;
  onNextChapter: () => void;
}

export function EvolutionChapter5({
  onMycoUpdate,
  onOpenTopic,
  onTrackDiscovery,
  onNextChapter,
}: EvolutionChapter5Props) {
  const [stageIdx, setStageIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [slowMode, setSlowMode] = useState(false);
  const [gymIdx, setGymIdx] = useState(0);
  const [seedPart, setSeedPart] = useState<"embryo" | "food" | "coat">("embryo");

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
    const ms = slowMode ? 4400 : 2700;
    const t = window.setTimeout(() => {
      setStageIdx((prev) => (prev + 1) % SEED_BEATS.length);
    }, ms);
    return () => window.clearTimeout(t);
  }, [playing, slowMode, stageIdx, reducedMotion]);

  const beat = SEED_BEATS[stageIdx];
  const gym = CH5_GYMNOSPERMS[gymIdx];

  const SEED_PART_INFO = {
    embryo: { label: "Embryo (2n)", text: "Miniature developing sporophyte paused in dormancy with embryonic root (radicle) and shoot axis." },
    food: { label: "Stored Food Reserve", text: "Nutritive tissue (female gametophyte tissue in gymnosperms) powering early growth before leaves open." },
    coat: { label: "Protective Seed Coat (Testa)", text: "Hardened outer integument defending the embryo against desiccation, abrasion, and extreme cold." },
  }[seedPart];

  return (
    <div className="space-y-9 bg-transparent py-2">
      <ReplayableAnimation
        eyebrow="Chapter 05 · Late Devonian Onward (~360–145 Ma)"
        title="The Seed Revolution"
        stageIndex={stageIdx}
        totalStages={SEED_BEATS.length}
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
          setStageIdx((i) => Math.min(SEED_BEATS.length - 1, i + 1));
        }}
        slowMode={slowMode}
        onToggleSlow={() => setSlowMode((s) => !s)}
        tone="dark"
      >
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <div className="relative overflow-x-auto bg-[linear-gradient(180deg,#262f26_0%,#15261e_100%)] sm:rounded-lg">
              <div className="relative min-w-[640px]" style={{ aspectRatio: "820 / 410" }}>
                <svg
                  viewBox="0 0 820 410"
                  className="block h-full w-full"
                  role="img"
                  aria-label="Conifer cone-scale ovule cutaway showing heterospory, pollen grain arriving at micropyle, pollen tube growth, dormant seed coat, food reserve, embryo, and winged seed dispersal"
                >
                  {/* Woody Cone Scale Supporting Naked Ovule */}
                  <path d="M 380 340 Q 430 220 490 96 L 760 96 Q 680 236 600 356 Z" fill="#5e432b" stroke="#8a6846" strokeWidth="2" />
                  <text x="646" y="124" textAnchor="middle" fill="#e8dec8" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                    OVULATE CONE SCALE
                  </text>

                  {/* HETEROSPORY PANEL (Left) */}
                  <g transform="translate(120, 122)">
                    <circle cx="-30" cy="0" r="18" fill="#5e4b22" stroke="#ffd166" strokeWidth="2" />
                    <text x="-30" y="4" textAnchor="middle" fill="#ffd166" fontSize="7.5" fontFamily="IBM Plex Mono, monospace">MICRO</text>
                    <circle cx="38" cy="0" r="30" fill="#2c593e" stroke="#9be0a8" strokeWidth="2" />
                    <text x="38" y="4" textAnchor="middle" fill="#c5e69c" fontSize="8" fontFamily="IBM Plex Mono, monospace">MEGA</text>
                    <text x="8" y="54" textAnchor="middle" fill="#d5e0c8" fontSize="8.8" fontFamily="IBM Plex Mono, monospace">
                      HETEROSPORY (2 TYPES)
                    </text>
                  </g>

                  {/* Ovule Cutaway (Integument + Megasporangium + Female Gametophyte) */}
                  <g transform="translate(556, 224)">
                    <ellipse rx="88" ry="62" fill="#4f6e46" stroke={stageIdx === 3 ? "#ffd166" : "#d9b47a"} strokeWidth={stageIdx === 3 ? "5.5" : "3.5"} />
                    <ellipse rx="68" ry="46" fill="#234d34" stroke="#9be0a8" strokeWidth="1.6" />
                    {/* Female gametophyte / nutrient tissue */}
                    <ellipse rx="46" ry="30" fill="#3a6b48" stroke="#c5e69c" strokeWidth="1.2" />
                    {/* Developing Embryo */}
                    {stageIdx >= 3 && (
                      <path d="M-12,0 C-4,-12 10,-12 16,0 C10,12 -4,12 -12,0 Z" fill="#ffd166" stroke="#102d23" strokeWidth="1.4" />
                    )}
                    <text y="82" textAnchor="middle" fill="#ffd166" fontSize="9.2" fontFamily="IBM Plex Mono, monospace">
                      EXPOSED OVULE (NO FRUIT)
                    </text>
                  </g>

                  {/* Wind Pollen Grain Path → Micropyle */}
                  <AnimatedArrow
                    id="ch5-pollen"
                    d="M 118 102 Q 300 44 470 212"
                    color="#ffd166"
                    strokeWidth={3}
                    dashed
                    highlighted={stageIdx === 1}
                    flowPulse
                  />
                  {stageIdx >= 1 && (
                    <AnimatedParticle
                      path="M 118 102 Q 300 44 470 212"
                      color="#ffd166"
                      count={3}
                      radius={4}
                      durationSec={slowMode ? 4.4 : 2.3}
                      paused={!playing}
                      reducedMotion={reducedMotion}
                    />
                  )}

                  {/* Pollen Tube Elongating Inside Ovule */}
                  {stageIdx >= 2 && (
                    <AnimatedArrow
                      id="ch5-tube"
                      d="M 470 212 C 498 220 520 222 544 224"
                      color="#8de06e"
                      strokeWidth={3.6}
                      highlighted={stageIdx === 2}
                      flowPulse
                    />
                  )}

                  {/* Winged Seed Dispersal */}
                  <g transform="translate(242, 300)">
                    <path d="M0,0 C-30,-22 -74,-22 -92,-2 C-66,14 -30,14 0,0 Z" fill="#e6cfa4" fillOpacity="0.65" stroke="#a68a5c" strokeWidth="1" />
                    <ellipse cx="4" cy="0" rx="14" ry="8" fill="#8f673c" stroke="#d9b47a" strokeWidth="1.2" />
                    <text x="-30" y="28" textAnchor="middle" fill="#e6a772" fontSize="8.8" fontFamily="IBM Plex Mono, monospace">
                      WINGED SEED
                    </text>
                  </g>
                  <AnimatedArrow
                    id="ch5-disp"
                    d="M 470 264 Q 360 318 258 300"
                    color="#e6a772"
                    strokeWidth={2.6}
                    dashed
                    highlighted={stageIdx === 4}
                    flowPulse={stageIdx === 4}
                  />
                </svg>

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

          <div className="space-y-2 lg:col-span-4">
            {SEED_BEATS.map((st, idx) => (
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
        </div>
      </ReplayableAnimation>

      {/* SECTION D: Interactive Seed Anatomy Picker */}
      <div className="grid gap-5 border-t border-botanical-sage/22 pt-6 md:grid-cols-12">
        <div className="space-y-3 md:col-span-5">
          <p className="font-mono text-[0.68rem] tracking-[0.16em] text-botanical-sage uppercase">
            Interactive Seed Anatomy
          </p>
          <div className="flex flex-wrap gap-4">
            {(["embryo", "food", "coat"] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => {
                  setSeedPart(k);
                  onTrackDiscovery("node", `seed-${k}`);
                }}
                className={`cursor-pointer border-b-2 pb-1 font-mono text-[0.72rem] uppercase ${
                  seedPart === k
                    ? "border-[#ffd166] text-[#ffd166]"
                    : "border-transparent text-botanical-moss/80 hover:text-botanical-cream"
                }`}
              >
                {k}
              </button>
            ))}
          </div>
        </div>
        <div className="md:col-span-7">
          <ScientificCallout
            kind="structure"
            tone="dark"
            tag="Dormant Survival Package"
            label={SEED_PART_INFO.label}
            explanation={SEED_PART_INFO.text}
            topicId="seed-formation"
            onOpenTopic={onOpenTopic}
            className="max-w-none"
          />
        </div>
      </div>

      {/* SECTION E: The 4 Living Gymnosperm Lineages */}
      <div className="space-y-4 border-t border-botanical-sage/22 pt-6">
        <div className="flex flex-wrap gap-6">
          {CH5_GYMNOSPERMS.map((g, idx) => (
            <button
              key={g.id}
              type="button"
              onClick={() => {
                setGymIdx(idx);
                onTrackDiscovery("group", g.id);
                onMycoUpdate(g.name, g.period, g.mycoLine, g.fossilNote);
              }}
              className={`cursor-pointer border-b-2 pb-1 font-mono text-[0.74rem] uppercase ${
                idx === gymIdx
                  ? "border-[#ffd166] text-[#ffd166]"
                  : "border-transparent text-botanical-sage hover:text-botanical-cream"
              }`}
            >
              {g.name}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <ScientificCallout
              kind="fact"
              tone="dark"
              tag={`${gym.period} · Example: ${gym.livingExample}`}
              label={gym.name}
              explanation={gym.summary}
              topicId={gym.atlasTopicId}
              onOpenTopic={onOpenTopic}
              className="max-w-none"
            />
          </div>
          <div className="space-y-2 md:col-span-5">
            <p className="font-mono text-[0.66rem] tracking-[0.14em] text-[#8de06e] uppercase">
              Distinctive Features
            </p>
            <ul className="space-y-1 text-[0.9rem] text-botanical-cream/90">
              {gym.keyStructures.map((s) => (
                <li key={s}>• {s}</li>
              ))}
            </ul>
            <p className="font-serif text-[0.92rem] italic text-botanical-sage">
              {gym.fossilNote}
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onNextChapter}
          className="inline-flex cursor-pointer items-center gap-2 border-b-2 border-botanical-cream pb-1 font-mono text-[0.74rem] text-botanical-cream uppercase hover:border-[#ffd166] hover:text-[#ffd166]"
        >
          <span>Continue to Chapter 06 · When Flowers Changed the Story</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}