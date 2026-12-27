"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { ArrowRight } from "lucide-react";
import {
  CH4_FOSSIL_NOTES,
  CH4_GROUPS,
  CH4_SPORE_STEPS,
} from "@/data/evolutionChapters4to7";
import {
  AnimatedArrow,
  AnimatedParticle,
  FloatingAnnotation,
  ProcessStage,
  ReplayableAnimation,
  ScientificCallout,
} from "@/components/science";

interface EvolutionChapter4Props {
  onMycoUpdate: (title: string, period: string, note: string, deep?: string) => void;
  onOpenTopic: (topicId: string) => void;
  onTrackDiscovery: (kind: "group" | "node", id: string) => void;
  onNextChapter: () => void;
}

export function EvolutionChapter4({
  onMycoUpdate,
  onOpenTopic,
  onTrackDiscovery,
  onNextChapter,
}: EvolutionChapter4Props) {
  const [stageIdx, setStageIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [slowMode, setSlowMode] = useState(false);
  const [groupIdx, setGroupIdx] = useState(1);
  const [coalDepth, setCoalDepth] = useState(55);
  const [fossilId, setFossilId] = useState(CH4_FOSSIL_NOTES[0].id);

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
    const ms = slowMode ? 4200 : 2500;
    const t = window.setTimeout(() => {
      setStageIdx((prev) => (prev + 1) % CH4_SPORE_STEPS.length);
    }, ms);
    return () => window.clearTimeout(t);
  }, [playing, slowMode, stageIdx, reducedMotion]);

  const beat = CH4_SPORE_STEPS[stageIdx];
  const group = CH4_GROUPS[groupIdx];
  const fossil = CH4_FOSSIL_NOTES.find((f) => f.id === fossilId) ?? CH4_FOSSIL_NOTES[0];

  return (
    <div className="space-y-9 bg-transparent py-2">
      {/* SECTION A & B: Carboniferous Spore Forest + 7-Stage Spore Reproduction */}
      <ReplayableAnimation
        eyebrow="Chapter 04 · Devonian–Carboniferous (~380–299 Ma)"
        title="The Age of Spores"
        stageIndex={stageIdx}
        totalStages={CH4_SPORE_STEPS.length}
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
          setStageIdx((i) => Math.min(CH4_SPORE_STEPS.length - 1, i + 1));
        }}
        slowMode={slowMode}
        onToggleSlow={() => setSlowMode((s) => !s)}
        tone="dark"
      >
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <div className="relative overflow-x-auto bg-[linear-gradient(180deg,#1a382c_0%,#122b20_68%,#2a2319_69%,#1a150f_100%)] sm:rounded-lg">
              <div className="relative min-w-[640px]" style={{ aspectRatio: "820 / 410" }}>
                <svg
                  viewBox="0 0 820 410"
                  className="block h-full w-full"
                  role="img"
                  aria-label="Carboniferous spore forest featuring Lepidodendron scale tree, Calamites giant horsetail, arching fern fronds with sori, airborne spore dispersal, heart-shaped gametophyte, and water-film fertilization"
                >
                  {/* Misty atmospheric sun rays */}
                  <polygon points="240,0 380,0 520,300 180,300" fill="#d5e0c8" fillOpacity="0.06" />

                  {/* Towering Lepidodendron (diamond scale bark!) */}
                  <g opacity="0.9">
                    <path d="M96,304 L112,72 L138,72 L152,304 Z" fill="#463a2c" stroke="#2c241b" strokeWidth="1.2" />
                    {/* Diamond microphyll scar pattern */}
                    {[120, 152, 184, 216, 248].map((y) => (
                      <path key={y} d={`M114,${y} L125,${y - 8} L136,${y} L125,${y + 8} Z`} fill="none" stroke="#80694f" strokeWidth="1.1" />
                    ))}
                    <path d="M124,74 C80,46 56,34 40,20 M126,74 C112,42 110,24 114,8 M128,74 C162,48 184,36 206,20" stroke="#53874f" strokeWidth="8" strokeLinecap="round" fill="none" />
                  </g>

                  {/* Giant Horsetail (Calamites ribbed jointed stem + whorls) */}
                  <g opacity="0.9">
                    <rect x="650" y="96" width="24" height="206" fill="#527848" stroke="#2f4a29" strokeWidth="1.2" />
                    {[130, 174, 218, 262].map((y) => (
                      <g key={y}>
                        <line x1="646" y1={y} x2="678" y2={y} stroke="#c5e69c" strokeWidth="2.4" />
                        <path d={`M648,${y} L622,${y - 12} M676,${y} L702,${y - 12}`} stroke="#7fb36b" strokeWidth="2" strokeLinecap="round" />
                      </g>
                    ))}
                    {/* Terminal strobilus cone */}
                    <ellipse cx="662" cy="84" rx="10" ry="18" fill="#a88c52" stroke="#524020" strokeWidth="1" />
                  </g>

                  {/* Central Fern Sporophyte & Unfurling Fiddlehead */}
                  <g>
                    <path d="M236,304 C252,226 300,152 384,116" stroke="#6aa65f" strokeWidth="5.5" fill="none" strokeLinecap="round" />
                    {[272, 304, 336, 366].map((px, i) => (
                      <path key={i} d={`M${px},${228 - i * 28} L${px - 26},${204 - i * 24} M${px},${228 - i * 28} L${px + 28},${234 - i * 24}`} stroke="#7ec972" strokeWidth="4" strokeLinecap="round" />
                    ))}
                    {/* Coiled fiddlehead */}
                    <path d="M226,304 C216,256 218,224 234,218 C246,214 248,232 238,234" stroke="#8de06e" strokeWidth="3.8" fill="none" strokeLinecap="round" />
                  </g>

                  {/* Sorus / Sporangium closeup */}
                  <g transform="translate(462, 114)">
                    <ellipse cx="0" cy="0" rx="34" ry="26" fill="#2c4f31" stroke="#ffd166" strokeWidth={stageIdx === 1 || stageIdx === 2 ? "3.2" : "1.4"} />
                    {[[-12, -6], [10, -8], [-4, 10], [14, 8]].map(([sx, sy], i) => (
                      <circle key={i} cx={sx} cy={sy} r="6.5" fill="#d9a14e" stroke="#6b4b1a" strokeWidth="1" />
                    ))}
                    <text y="42" textAnchor="middle" fill="#ffd166" fontSize="9.2" fontFamily="IBM Plex Mono, monospace">
                      SORUS / SPORANGIA
                    </text>
                  </g>

                  {/* Airborne Spore Dispersal Arc */}
                  <AnimatedArrow
                    id="ch4-spore-arc"
                    d="M 498 112 Q 612 96 638 228 Q 520 302 396 318"
                    color="#ffd166"
                    strokeWidth={2.8}
                    dashed
                    highlighted={stageIdx >= 3 && stageIdx <= 5}
                    flowPulse
                  />
                  {stageIdx >= 3 && (
                    <AnimatedParticle
                      path="M 498 112 Q 612 96 638 228 Q 520 302 396 318"
                      color="#ffd166"
                      count={5}
                      radius={3.8}
                      durationSec={slowMode ? 5 : 2.8}
                      paused={!playing}
                      reducedMotion={reducedMotion}
                    />
                  )}

                  {/* Heart-shaped Fern Gametophyte (n) */}
                  <g transform="translate(376, 336)">
                    <path d="M 0 -10 C -22 -26 -30 4 0 18 C 30 4 22 -26 0 -10 Z" fill="#6aa65f" stroke={stageIdx >= 5 ? "#8de06e" : "#2d4f29"} strokeWidth="2" />
                    <text y="34" textAnchor="middle" fill="#c5e69c" fontSize="9" fontFamily="IBM Plex Mono, monospace">
                      GAMETOPHYTE (n)
                    </text>
                  </g>

                  {/* Water-film fertilization link back to new Sporophyte */}
                  <AnimatedArrow
                    id="ch4-back-2n"
                    d="M 342 332 Q 280 330 248 308"
                    color="#79d4ee"
                    strokeWidth={2.8}
                    highlighted={stageIdx === 6}
                    flowPulse={stageIdx === 6}
                    label="Dew/Rain → 2n"
                    labelX={292}
                    labelY={350}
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
            {CH4_SPORE_STEPS.map((st, idx) => (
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

      {/* SECTION C: Explore the Three Spore-Bearing Plant Groups */}
      <div className="space-y-4 border-t border-botanical-sage/22 pt-6">
        <div className="flex flex-wrap gap-6">
          {CH4_GROUPS.map((g, idx) => (
            <button
              key={g.id}
              type="button"
              onClick={() => {
                setGroupIdx(idx);
                onTrackDiscovery("group", g.id);
                onMycoUpdate(g.name, g.period, g.mycoLine, g.fossilNote);
              }}
              className={`cursor-pointer border-b-2 pb-1 font-mono text-[0.74rem] uppercase ${
                idx === groupIdx
                  ? "border-[#8de06e] text-[#8de06e]"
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
              kind="structure"
              tone="dark"
              tag={`${group.period} · Living Example: ${group.livingExample}`}
              label={group.name}
              explanation={group.summary}
              topicId={group.atlasTopicId}
              onOpenTopic={onOpenTopic}
              className="max-w-none"
            />
          </div>
          <div className="space-y-2 md:col-span-5">
            <p className="font-mono text-[0.66rem] tracking-[0.14em] text-[#ffd166] uppercase">
              Diagnostic Structures
            </p>
            <ul className="space-y-1 text-[0.9rem] text-botanical-cream/90">
              {group.keyStructures.map((s) => (
                <li key={s}>• {s}</li>
              ))}
            </ul>
            <p className="pt-1 font-serif text-[0.92rem] italic text-botanical-sage">
              {group.fossilNote}
            </p>
          </div>
        </div>
      </div>

      {/* SECTION D: Carboniferous Coal Formation Geological Cutaway */}
      <div className="space-y-4 border-t border-botanical-sage/22 pt-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[0.68rem] tracking-[0.16em] text-[#e6a772] uppercase">
              Ancient Forests &amp; Carbon
            </p>
            <h4 className="font-serif text-[1.5rem] text-botanical-cream">
              Peat Burial &amp; Coal Seams
            </h4>
          </div>
          <span className="font-mono text-[0.7rem] text-botanical-moss uppercase">
            Burial Progress: {coalDepth}%
          </span>
        </div>

        <svg viewBox="0 0 820 120" className="block w-full rounded-lg bg-[#1c1712]" role="img" aria-label="Geological burial transforming Carboniferous swamp peat into coal seams">
          <rect x="0" y="0" width="820" height={Math.max(18, 22 + coalDepth * 0.42)} fill="#4d4438" />
          <rect x="0" y={Math.max(18, 22 + coalDepth * 0.42)} width="820" height={Math.max(16, 48 - coalDepth * 0.25)} fill={coalDepth > 60 ? "#181818" : "#3a2e1e"} />
          <rect x="0" y="88" width="820" height="32" fill="#2e2a25" />
          <g fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fill="#e8dec8">
            <text x="16" y="16">OVERLYING SEDIMENT</text>
            <text x="16" y={Math.max(36, 44 + coalDepth * 0.25)} fill={coalDepth > 60 ? "#ffd166" : "#d5e0c8"}>
              {coalDepth > 60 ? "COMPRESSED COAL SEAM (CARBON-RICH)" : "WATERLOGGED PEAT & PLANT DEBRIS"}
            </text>
            <text x="16" y="108" opacity="0.72">BEDROCK (Note: Coal formed across varied periods &amp; basins)</text>
          </g>
        </svg>

        <input
          type="range"
          min={0}
          max={100}
          value={coalDepth}
          onChange={(e) => setCoalDepth(Number(e.target.value))}
          aria-label="Carboniferous peat burial depth"
          className="leaf-range"
          style={{ "--slider-pct": `${coalDepth}%` } as React.CSSProperties}
        />
      </div>

      {/* SECTION E: Fossil Evidence Explorer */}
      <div className="space-y-4 border-t border-botanical-sage/22 pt-6">
        <p className="font-mono text-[0.68rem] tracking-[0.16em] text-botanical-sage uppercase">
          Fossil Evidence vs. Scientific Reconstructions
        </p>
        <div className="relative flex flex-wrap gap-3">
          {CH4_FOSSIL_NOTES.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                setFossilId(f.id);
                onTrackDiscovery("node", f.id);
                onMycoUpdate(f.label, f.sublabel ?? "Carboniferous", f.mycoLine, f.evidenceNote);
              }}
              className={`cursor-pointer border-b-2 pb-1 font-mono text-[0.72rem] uppercase ${
                f.id === fossilId
                  ? "border-[#e6a772] text-[#e6a772]"
                  : "border-transparent text-botanical-moss/80 hover:text-botanical-cream"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <ScientificCallout
          kind="fact"
          tone="dark"
          tag={fossil.sublabel}
          label={fossil.label}
          explanation={`${fossil.explanation} — ${fossil.evidenceNote}`}
          topicId={fossil.atlasTopicId}
          onOpenTopic={onOpenTopic}
          className="max-w-none"
        />
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onNextChapter}
          className="inline-flex cursor-pointer items-center gap-2 border-b-2 border-botanical-cream pb-1 font-mono text-[0.74rem] text-botanical-cream uppercase hover:border-[#ffd166] hover:text-[#ffd166]"
        >
          <span>Continue to Chapter 05 · The Seed Revolution</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}