"use client";

import { useEffect, useState } from "react";
import { Award, CheckCircle2, Pause, Play, RotateCcw, StepForward, XCircle } from "lucide-react";
import {
  ECOSYSTEM_ACHIEVEMENTS,
  ECOSYSTEM_EVENTS,
  ECOSYSTEM_SPECIES,
  type SeasonId,
} from "@/data/ecosystemSimulator";
import { EcosystemGlyph } from "./EcosystemGlyphs";

const SEASONS: SeasonId[] = ["spring", "summer", "autumn", "winter"];
const SEASON_NOTE: Record<SeasonId, string> = {
  spring: "New buds unfold, wildflowers bloom, and pollinators become active.",
  summer: "Dense foliage peaks; soil water demand rises during warm afternoons.",
  autumn: "Deciduous colors shift, leaves drop, seeds disperse, and decomposition accelerates.",
  winter: "Many species enter dormancy while evergreens and soil fungi persist steadily.",
};

function levelLabel(n: number): "Low" | "Moderate" | "High" {
  return n >= 3 ? "High" : n >= 2 ? "Moderate" : "Low";
}

export function EcosystemSimulationView({
  placedIds,
  onMycoNote,
  onEventSolved,
}: {
  placedIds: Set<string>;
  onMycoNote: (note: string) => void;
  onEventSolved: (id: string) => void;
}) {
  const [tick, setTick] = useState(0);
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState<1 | 2 | 4>(1);
  const [eventIdx, setEventIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [solvedEvents, setSolvedEvents] = useState<Set<string>>(() => new Set());

  const season = SEASONS[tick % 4];
  const event = ECOSYSTEM_EVENTS[eventIdx];

  useEffect(() => {
    if (!running) return;
    const ms = speed === 4 ? 700 : speed === 2 ? 1200 : 2000;
    const t = window.setInterval(() => {
      setTick((n) => n + 1);
    }, ms);
    return () => window.clearInterval(t);
  }, [running, speed]);

  const countGroup = (g: string) =>
    ECOSYSTEM_SPECIES.filter((s) => s.group === g && placedIds.has(s.id)).length;

  const indicators = [
    { label: "Plants", val: levelLabel(countGroup("producer")) },
    { label: "Herbivores", val: levelLabel(countGroup("primary")) },
    { label: "Predators", val: levelLabel(countGroup("predator")) },
    { label: "Pollinators", val: levelLabel(countGroup("pollinator")) },
    { label: "Decomposers", val: levelLabel(countGroup("decomposer")) },
    { label: "Biodiversity", val: levelLabel(Math.floor(placedIds.size / 3)) },
  ];

  return (
    <div className="space-y-5 bg-[#0e261e] p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-botanical-sage/20 pb-4">
        <div>
          <p className="font-mono text-[0.7rem] tracking-[0.18em] text-botanical-sage uppercase">
            06 · Seasons, Simulation &amp; Events
          </p>
          <h2 className="mt-1 font-serif text-[1.9rem] text-botanical-cream">
            The Balance Is Shifting
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex cursor-pointer items-center gap-1.5 border border-botanical-cream bg-botanical-cream px-3 py-1.5 font-mono text-[0.7rem] uppercase text-botanical-forest"
          >
            {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{running ? "Pause" : "Start"}</span>
          </button>
          <button
            type="button"
            onClick={() => setTick((t) => t + 1)}
            className="inline-flex cursor-pointer items-center gap-1 border border-botanical-sage/35 px-2.5 py-1.5 font-mono text-[0.7rem] text-botanical-moss uppercase"
          >
            <StepForward className="h-3.5 w-3.5" />
            Step
          </button>
          {([1, 2, 4] as const).map((sp) => (
            <button
              key={sp}
              type="button"
              onClick={() => setSpeed(sp)}
              className={`cursor-pointer border px-2 py-1.5 font-mono text-[0.68rem] ${
                speed === sp
                  ? "border-botanical-moss bg-botanical-canopy text-botanical-cream"
                  : "border-botanical-sage/28 text-botanical-moss"
              }`}
            >
              {sp}×
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setTick(0);
            }}
            aria-label="Reset simulation"
            className="cursor-pointer border border-botanical-sage/30 p-1.5 text-botanical-moss"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Season Banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 border border-botanical-sage/24 bg-botanical-forest/80 px-4 py-3">
        <div>
          <p className="font-mono text-[0.68rem] text-botanical-sage uppercase">
            Simulation Step {tick} · Year {Math.floor(tick / 4) + 1} · {season.toUpperCase()}
          </p>
          <p className="font-serif text-[1.15rem] text-botanical-cream">{SEASON_NOTE[season]}</p>
        </div>
        <div className="flex gap-1">
          {SEASONS.map((s) => (
            <span
              key={s}
              className={`px-2 py-1 font-mono text-[0.65rem] uppercase ${
                s === season ? "bg-botanical-cream text-botanical-forest" : "text-botanical-sage/65"
              }`}
            >
              {s.slice(0, 3)}
            </span>
          ))}
        </div>
      </div>

      {/* Qualitative Ecological Indicators (NO fake exact predictions) */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        {indicators.map((ind) => (
          <div key={ind.label} className="border border-botanical-sage/20 bg-botanical-forest/65 p-3">
            <p className="font-mono text-[0.64rem] text-botanical-sage uppercase">{ind.label}</p>
            <p className="mt-1 font-serif text-[1.25rem] text-botanical-cream">{ind.val}</p>
          </div>
        ))}
      </div>

      {/* 6 Interactive Ecosystem Events */}
      <div className="space-y-3 border-t border-botanical-sage/20 pt-4">
        <div className="flex flex-wrap gap-1.5">
          {ECOSYSTEM_EVENTS.map((ev, i) => (
            <button
              key={ev.id}
              type="button"
              onClick={() => {
                setEventIdx(i);
                setPicked(null);
              }}
              className={`inline-flex cursor-pointer items-center gap-1 border px-2.5 py-1.5 font-mono text-[0.68rem] uppercase ${
                i === eventIdx
                  ? "border-botanical-cream bg-botanical-cream text-botanical-forest"
                  : "border-botanical-sage/28 text-botanical-moss"
              }`}
            >
              {solvedEvents.has(ev.id) && <CheckCircle2 className="h-3 w-3" />}
              <span>{ev.code}. {ev.title}</span>
            </button>
          ))}
        </div>

        <div className="border border-botanical-sage/22 bg-botanical-forest/75 p-4">
          <h3 className="font-serif text-[1.5rem] text-botanical-cream">{event.title}</h3>
          <p className="mt-1 text-[0.92rem] text-botanical-moss/90">{event.summary}</p>
          <div className="mt-3 space-y-2">
            {event.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setPicked(opt.id);
                  if (opt.best) {
                    setSolvedEvents((prev) => new Set(prev).add(event.id));
                    onEventSolved(event.id);
                  }
                  onMycoNote(opt.outcome);
                }}
                className={`flex w-full cursor-pointer items-center justify-between border px-3.5 py-2.5 text-left text-[0.9rem] transition-colors ${
                  picked === opt.id
                    ? opt.best
                      ? "border-botanical-moss bg-botanical-canopy text-botanical-cream"
                      : "border-[#e07a5f] bg-[#381d17] text-[#ffd8cc]"
                    : "border-botanical-sage/30 text-botanical-moss hover:border-botanical-cream"
                }`}
              >
                <span>{opt.label}</span>
                {picked === opt.id && opt.best && <CheckCircle2 className="h-4 w-4 shrink-0 text-botanical-moss" />}
                {picked === opt.id && !opt.best && <XCircle className="h-4 w-4 shrink-0 text-[#f08c71]" />}
              </button>
            ))}
          </div>
          {picked && (
            <p className="mt-3 border-t border-botanical-sage/18 pt-2 font-serif italic text-botanical-sage">
              {event.scienceNote}
            </p>
          )}
        </div>
      </div>

      <p className="font-mono text-[0.66rem] text-botanical-sage/85">
        Simplified qualitative teaching model showing ecological cause-and-effect categories (Low / Moderate / High), not calibrated population forecasts.
      </p>
    </div>
  );
}

const RESTORE_STEPS = [
  { id: "soil", label: "Protect bare soil with mulch & cover" },
  { id: "water", label: "Restore clean stream bank & moisture" },
  { id: "flora", label: "Plant native grasses, shrubs & oak saplings" },
  { id: "blooms", label: "Establish multi-season wildflower corridors" },
  { id: "fauna", label: "Support natural wildlife & fungal return" },
];

export function RestorationAndArchitect({
  achievements,
  placedCount,
  onRestoreComplete,
}: {
  achievements: Set<string>;
  placedCount: number;
  onRestoreComplete: (note: string) => void;
}) {
  const [done, setDone] = useState<Set<string>>(() => new Set());
  const pct = Math.round((done.size / RESTORE_STEPS.length) * 100);

  const toggle = (id: string) => {
    setDone((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      if (next.size === RESTORE_STEPS.length) {
        onRestoreComplete("The valley is recovering! Real forest restoration unfolds across years to decades.");
      }
      return next;
    });
  };

  return (
    <div className="space-y-6 bg-[#0e261e] p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-botanical-sage/20 pb-4">
        <div>
          <p className="font-mono text-[0.7rem] tracking-[0.18em] text-botanical-sage uppercase">
            07 · Bring the Forest Back &amp; Achievements
          </p>
          <h2 className="mt-1 font-serif text-[1.9rem] text-botanical-cream">
            Restoration Campaign &amp; Architect Report
          </h2>
        </div>
        <span className="font-mono text-[0.72rem] text-botanical-moss uppercase">
          Recovery Stage: {pct}%
        </span>
      </div>

      {/* Live Before / After Recovery Landscape with Real Organic Species Silhouettes */}
      <div className="relative overflow-hidden bg-[#102d23] sm:rounded-lg">
        <div className="relative w-full" style={{ aspectRatio: "760 / 170" }}>
          <svg viewBox="0 0 760 170" className="block h-full w-full" role="img" aria-label={`Forest restoration progress ${pct}%`}>
            <rect width="760" height="114" fill={pct >= 60 ? "#183e2f" : "#2f2a22"} className="transition-colors duration-700" />
            <rect x="0" y="114" width="760" height="56" fill={done.has("soil") ? "#3e2e20" : "#5e4c3a"} className="transition-colors duration-500" />
            {done.has("water") && (
              <path d="M548,114 C584,132 632,146 760,152 L760,170 L548,170 Z" fill="#2f7072" />
            )}
          </svg>

          {done.has("flora") && (
            <>
              <span className="pointer-events-none absolute left-[18%] bottom-[28%] -translate-x-1/2">
                <EcosystemGlyph id="oak" color="#478051" size={76} />
              </span>
              <span className="pointer-events-none absolute left-[35%] bottom-[28%] -translate-x-1/2">
                <EcosystemGlyph id="oak" color="#3b7047" size={68} />
              </span>
              <span className="pointer-events-none absolute left-[52%] bottom-[28%] -translate-x-1/2">
                <EcosystemGlyph id="shrub" color="#528b56" size={50} />
              </span>
              <span className="pointer-events-none absolute left-[64%] bottom-[28%] -translate-x-1/2">
                <EcosystemGlyph id="grass" color="#7fb36b" size={38} />
              </span>
            </>
          )}
          {done.has("blooms") && (
            <>
              <span className="pointer-events-none absolute left-[27%] bottom-[26%] -translate-x-1/2">
                <EcosystemGlyph id="wildflower" color="#f3c5ab" size={38} />
              </span>
              <span className="pointer-events-none absolute left-[44%] bottom-[26%] -translate-x-1/2">
                <EcosystemGlyph id="wildflower" color="#e6a68c" size={36} />
              </span>
            </>
          )}
          {done.has("water") && (
            <span className="pointer-events-none absolute left-[78%] bottom-[24%] -translate-x-1/2">
              <EcosystemGlyph id="pondweed" color="#5ba192" size={44} />
            </span>
          )}
          {done.has("fauna") && (
            <>
              <span className="pointer-events-none absolute left-[70%] top-[18%] -translate-x-1/2">
                <EcosystemGlyph id="songbird" color="#e2a769" size={36} />
              </span>
              <span className="pointer-events-none absolute left-[31%] top-[24%] -translate-x-1/2">
                <EcosystemGlyph id="bee" color="#f2cf66" size={28} />
              </span>
              <span
                className="pointer-events-none absolute right-4 top-3 font-mono text-[0.65rem] tracking-[0.14em] text-[#f5eab8] uppercase"
                style={{ textShadow: "0 1px 4px rgba(5,16,12,0.9)" }}
              >
                Birds &amp; Pollinators Returning
              </span>
            </>
          )}
        </div>
      </div>

      {/* Checklist */}
      <div className="space-y-2">
        {RESTORE_STEPS.map((st) => (
          <button
            key={st.id}
            type="button"
            onClick={() => toggle(st.id)}
            className={`flex w-full cursor-pointer items-center justify-between border px-4 py-2.5 text-left text-[0.92rem] transition-colors ${
              done.has(st.id)
                ? "border-botanical-moss bg-botanical-canopy text-botanical-cream"
                : "border-botanical-sage/28 text-botanical-moss hover:border-botanical-cream"
            }`}
          >
            <span>{st.label}</span>
            {done.has(st.id) && <CheckCircle2 className="h-4 w-4 text-botanical-moss" />}
          </button>
        ))}
      </div>

      {/* Multi-indicator Ecological Report + Badges */}
      <div className="grid gap-3 border-t border-botanical-sage/20 pt-4 sm:grid-cols-2 lg:grid-cols-3">
        {ECOSYSTEM_ACHIEVEMENTS.map((ach) => {
          const ok = achievements.has(ach.id);
          return (
            <div
              key={ach.id}
              className={`border p-3 ${
                ok ? "border-botanical-moss/60 bg-botanical-canopy/65 text-botanical-cream" : "border-botanical-sage/18 bg-botanical-forest/55 text-botanical-moss/75"
              }`}
            >
              <p className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] uppercase">
                {ok ? <CheckCircle2 className="h-3.5 w-3.5 text-botanical-moss" /> : <Award className="h-3.5 w-3.5 opacity-45" />}
                <span>{ach.title}</span>
              </p>
              <p className="mt-1 text-[0.8rem]">{ach.req}</p>
            </div>
          );
        })}
      </div>

      <p className="font-mono text-[0.68rem] text-botanical-sage">
        Report summary: {placedCount} placed species · {done.size}/{RESTORE_STEPS.length} restoration steps completed · {achievements.size}/{ECOSYSTEM_ACHIEVEMENTS.length} achievements earned. Ecological recovery takes years to decades depending on climate, soils, and connectivity (FAO).
      </p>
    </div>
  );
}
