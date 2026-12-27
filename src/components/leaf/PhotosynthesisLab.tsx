"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { BookmarkPlus, CheckCircle2, Pause, Play, RotateCcw } from "lucide-react";
import { LAB_EXPERIMENTS, computeQualitativeRate } from "@/data/livingLeafLab";
import type { MycoExpression } from "@/components/visuals/MycoCompanion";

interface TrialRecord {
  id: number;
  label: string;
  light: number;
  co2: number;
  water: number;
  temperature: number;
  rate: number;
  limiting: string;
}

interface PhotosynthesisLabProps {
  onMycoNote: (note: string, expression?: MycoExpression) => void;
  onCompleteExp: (expId: string) => void;
  completedExps: Set<string>;
}

export function PhotosynthesisLab({
  onMycoNote,
  onCompleteExp,
  completedExps,
}: PhotosynthesisLabProps) {
  const [light, setLight] = useState(55);
  const [co2, setCo2] = useState(40);
  const [water, setWater] = useState(78);
  const [temperature, setTemperature] = useState(24);
  const [activeExpIdx, setActiveExpIdx] = useState(0);
  const [running, setRunning] = useState(true);
  const [showExplanation, setShowExplanation] = useState(false);
  const [trials, setTrials] = useState<TrialRecord[]>([]);
  const [noteInput, setNoteInput] = useState("");
  const [savedNotes, setSavedNotes] = useState<string[]>([]);

  const exp = LAB_EXPERIMENTS[activeExpIdx];
  const sim = useMemo(
    () => computeQualitativeRate({ light, co2, water, temperature }),
    [light, co2, water, temperature]
  );

  // Sample qualitative curve points across the focused factor
  const curvePoints = useMemo(() => {
    const pts: string[] = [];
    const steps = 18;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const sample = { light, co2, water, temperature };
      if (exp.focusFactor === "light") sample.light = t * 100;
      if (exp.focusFactor === "co2") sample.co2 = t * 100;
      if (exp.focusFactor === "water") sample.water = 5 + t * 95;
      if (exp.focusFactor === "temperature") sample.temperature = 4 + t * 42;
      const res = computeQualitativeRate(sample);
      const x = 36 + t * 244;
      const y = 136 - res.rate * 1.12;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(" ");
  }, [exp.focusFactor, light, co2, water, temperature]);

  const markerX = (() => {
    if (exp.focusFactor === "light") return 36 + (light / 100) * 244;
    if (exp.focusFactor === "co2") return 36 + (co2 / 100) * 244;
    if (exp.focusFactor === "water") return 36 + ((water - 5) / 95) * 244;
    return 36 + ((temperature - 4) / 42) * 244;
  })();
  const markerY = 136 - sim.rate * 1.12;

  const selectExp = (idx: number) => {
    setActiveExpIdx(idx);
    const chosen = LAB_EXPERIMENTS[idx];
    setLight(chosen.setup.light);
    setCo2(chosen.setup.co2);
    setWater(chosen.setup.water);
    setTemperature(chosen.setup.temperature);
    setShowExplanation(false);
    onMycoNote(chosen.mycoNote, "curious");
  };

  const recordTrial = () => {
    setTrials((prev) => [
      {
        id: prev.length + 1,
        label: `${exp.label} #${prev.length + 1}`,
        light,
        co2,
        water,
        temperature,
        rate: sim.rate,
        limiting: sim.limitingFactor,
      },
      ...prev.slice(0, 4),
    ]);
    onCompleteExp(exp.id);
    onMycoNote(
      `Trial recorded! Relative rate: ${sim.rate}/100 · Limiting factor: ${sim.limitingFactor}. Try comparing another setting!`,
      "happy"
    );
  };

  const droopAngle = Math.max(0, (42 - water) * 0.55);
  const foliageFill =
    temperature > 36
      ? "#7f7b44"
      : water < 25
        ? "#5c7548"
        : light < 25
          ? "#294d38"
          : "#46834e";

  return (
    <div className="space-y-5 bg-[#0e261e] p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-botanical-sage/20 pb-4">
        <div>
          <p className="font-mono text-[0.7rem] tracking-[0.18em] text-botanical-sage uppercase">
            Stage 07 · Virtual Living Plant
          </p>
          <h3 className="mt-1 font-serif text-[1.85rem] font-light text-botanical-cream">
            Photosynthesis Laboratory
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 border border-botanical-sage/35 px-3 py-1.5 font-mono text-[0.7rem] uppercase text-botanical-moss hover:border-botanical-cream"
          >
            {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{running ? "Pause" : "Start"}</span>
          </button>
          <button
            type="button"
            onClick={() => selectExp(activeExpIdx)}
            className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 border border-botanical-sage/35 px-3 py-1.5 font-mono text-[0.7rem] uppercase text-botanical-moss hover:border-botanical-cream"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Guided Experiment Picker */}
      <div className="flex flex-wrap gap-2">
        {LAB_EXPERIMENTS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => selectExp(idx)}
            className={`inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 font-mono text-[0.7rem] uppercase transition-colors ${
              idx === activeExpIdx
                ? "border-botanical-cream bg-botanical-cream text-botanical-forest"
                : "border-botanical-sage/30 text-botanical-moss hover:border-botanical-moss"
            }`}
          >
            {completedExps.has(item.id) && <CheckCircle2 className="h-3 w-3" />}
            <span>{item.label}: {item.focusFactor}</span>
          </button>
        ))}
      </div>

      <p className="text-[0.94rem] text-botanical-moss/92">
        <strong className="font-mono text-[0.7rem] tracking-[0.12em] text-botanical-sage uppercase">
          {exp.title}:{" "}
        </strong>
        {exp.prompt}
      </p>

      {/* Main Plant Scene + Qualitative Response Curve */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Living Plant Illustration */}
        <div className="relative overflow-hidden border border-botanical-sage/22 bg-[#102c22] lg:col-span-6">
          <svg
            viewBox="0 0 360 280"
            className="block h-auto w-full"
            role="img"
            aria-label={`Animated potted plant responding to light ${light}%, CO2 ${co2}%, water ${water}%, and temperature ${temperature}°C`}
          >
            {/* Sun halo intensity */}
            <circle cx="54" cy="48" r="24" fill="#f5eab8" fillOpacity={Math.max(0.08, light / 110)} />
            <circle cx="54" cy="48" r="54" fill="#f5eab8" fillOpacity={Math.max(0, (light - 20) / 360)} />

            {/* Light beams */}
            {running && light > 18 && (
              <g stroke="#f5eab8" strokeOpacity={Math.min(0.45, light / 190)} strokeWidth="1.6" strokeDasharray="5 5">
                <line x1="78" y1="68" x2="178" y2="128" />
                <line x1="92" y1="54" x2="212" y2="112" />
              </g>
            )}

            {/* Soil block reflecting moisture */}
            <rect x="0" y="214" width="360" height="66" fill={water < 30 ? "#5a4633" : "#3a2d21"} />
            <rect x="0" y="214" width="360" height="4" fill="#8ba77a" fillOpacity="0.45" />

            {/* Roots */}
            <g stroke="#d5c7ab" strokeWidth="2.2" fill="none" strokeLinecap="round">
              <path d="M180,214 C178,236 168,252 152,268" />
              <path d="M180,214 C182,238 194,252 212,268" />
              <path d="M174,232 C158,238 140,242 126,248" strokeWidth="1.4" />
              <path d="M188,234 C206,240 226,246 242,250" strokeWidth="1.4" />
            </g>

            {/* Main Stem & Responsive Leaves */}
            <path d="M180,216 C178,176 178,142 180,98" stroke="#538654" strokeWidth="7" strokeLinecap="round" fill="none" />
            <g transform={`rotate(${-droopAngle} 178 158)`} className="transition-transform duration-500">
              <path d="M178,158 C134,126 98,136 90,162 C128,178 160,172 178,158 Z" fill={foliageFill} stroke="#d5e0c8" strokeWidth="1.3" />
            </g>
            <g transform={`rotate(${droopAngle} 182 146)`} className="transition-transform duration-500">
              <path d="M182,146 C226,112 266,124 274,152 C234,168 202,162 182,146 Z" fill={foliageFill} stroke="#d5e0c8" strokeWidth="1.3" />
            </g>
            <g transform={`rotate(${-droopAngle * 0.6} 180 112)`} className="transition-transform duration-500">
              <path d="M180,112 C156,74 176,46 196,52 C208,74 198,98 180,112 Z" fill={foliageFill} stroke="#d5e0c8" strokeWidth="1.3" />
            </g>

            {/* Active CO2 particles */}
            {running && Array.from({ length: Math.max(1, Math.round(co2 / 25)) }).map((_, i) => (
              <circle key={`c-${i}`} cx={245 + i * 22} cy={70 + (i % 2) * 28} r="4" fill="#d5e0c8" fillOpacity="0.72" />
            ))}
            {/* Output O2 bubbles proportional to relative rate */}
            {running && Array.from({ length: Math.round(sim.rate / 18) }).map((_, i) => (
              <circle key={`o-${i}`} cx={146 + i * 20} cy={88 - (i % 2) * 24} r="5" fill="#b8e3c0" fillOpacity="0.85" stroke="#102d23" strokeWidth="0.8" />
            ))}

            <text x="14" y="266" fill="#e5d9c3" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
              STOMATA: {sim.stomataOpenPct}% · LIMITING: {sim.limitingFactor.toUpperCase()}
            </text>
          </svg>
        </div>

        {/* Qualitative Response Curve */}
        <div className="flex flex-col justify-between border border-botanical-sage/22 bg-[#102c22] p-4 lg:col-span-6">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[0.7rem] tracking-[0.12em] text-botanical-sage uppercase">
              Qualitative Curve ({exp.focusFactor})
            </span>
            <span className="font-mono text-[0.75rem] text-botanical-cream">
              Index: {sim.rate} / 100
            </span>
          </div>

          <svg viewBox="0 0 300 165" className="my-2 block h-auto w-full" role="img" aria-label="Qualitative response curve for the selected photosynthesis factor">
            {/* Axes */}
            <line x1="36" y1="20" x2="36" y2="136" stroke="#8ba77a" strokeOpacity="0.6" strokeWidth="1.2" />
            <line x1="36" y1="136" x2="282" y2="136" stroke="#8ba77a" strokeOpacity="0.6" strokeWidth="1.2" />
            <polyline fill="none" stroke="#9ac982" strokeWidth="2.4" points={curvePoints} />
            <circle cx={markerX} cy={markerY} r="5.5" fill="#f3f2e7" stroke="#102d23" strokeWidth="1.8" />
            <text x="158" y="156" textAnchor="middle" fill="#b7cea6" fontSize="9" fontFamily="IBM Plex Mono, monospace">
              {exp.focusFactor === "temperature" ? "TEMPERATURE (°C: 4 → 46)" : `${exp.focusFactor.toUpperCase()} (RELATIVE)`}
            </text>
            <text x="12" y="80" textAnchor="middle" fill="#b7cea6" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" transform="rotate(-90 12 80)">
              REL. RATE
            </text>
          </svg>

          <p className="font-mono text-[0.66rem] leading-relaxed text-botanical-sage/90">
            Educational qualitative simulation — illustrates limiting-factor curves and plateaus, not measured laboratory O₂ or glucose rates.
          </p>
        </div>
      </div>

      {/* 4 Environmental Sliders */}
      <div className="grid gap-4 sm:grid-cols-2">
        {[
          { id: "lab-light", label: "Light Intensity", val: light, set: setLight, min: 0, max: 100, unit: "%" },
          { id: "lab-co2", label: "CO₂ Availability", val: co2, set: setCo2, min: 0, max: 100, unit: "%" },
          { id: "lab-water", label: "Water Availability", val: water, set: setWater, min: 5, max: 100, unit: "%" },
          { id: "lab-temp", label: "Temperature", val: temperature, set: setTemperature, min: 4, max: 46, unit: " °C" },
        ].map((ctrl) => {
          const pct = ((ctrl.val - ctrl.min) / (ctrl.max - ctrl.min)) * 100;
          return (
            <div key={ctrl.id} className="border border-botanical-sage/20 bg-botanical-forest/55 px-3.5 py-2.5">
              <div className="flex justify-between font-mono text-[0.72rem] text-botanical-moss uppercase">
                <label htmlFor={ctrl.id}>{ctrl.label}</label>
                <span>{ctrl.val}{ctrl.unit}</span>
              </div>
              <input
                id={ctrl.id}
                type="range"
                min={ctrl.min}
                max={ctrl.max}
                value={ctrl.val}
                onChange={(e) => ctrl.set(Number(e.target.value))}
                className="leaf-range"
                style={{ "--slider-pct": `${pct}%` } as CSSProperties}
              />
            </div>
          );
        })}
      </div>

      {/* Compare Trials / Record Observation / Explanation */}
      <div className="flex flex-wrap items-center gap-3 border-t border-botanical-sage/20 pt-4">
        <button
          type="button"
          onClick={recordTrial}
          className="inline-flex cursor-pointer items-center gap-2 border border-botanical-cream bg-botanical-cream px-4 py-2 font-mono text-[0.72rem] font-medium uppercase text-botanical-forest hover:bg-botanical-moss"
        >
          <BookmarkPlus className="h-3.5 w-3.5" />
          <span>Record Trial</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setShowExplanation((v) => !v);
            onCompleteExp(exp.id);
            onMycoNote(exp.explanation, "happy");
          }}
          className="cursor-pointer border border-botanical-sage/40 px-4 py-2 font-mono text-[0.72rem] uppercase text-botanical-moss hover:border-botanical-cream"
        >
          {showExplanation ? "Hide Explanation" : "Reveal Explanation"}
        </button>
      </div>

      {showExplanation && (
        <p className="border-l-2 border-botanical-moss pl-3 text-[0.94rem] leading-relaxed text-botanical-cream/92">
          {exp.explanation}
        </p>
      )}

      {trials.length > 0 && (
        <div className="overflow-x-auto border border-botanical-sage/22 bg-botanical-forest/65 p-3">
          <p className="mb-2 font-mono text-[0.68rem] tracking-[0.14em] text-botanical-sage uppercase">
            Recorded Trials Comparison
          </p>
          <table className="w-full min-w-[26rem] text-left font-mono text-[0.72rem] text-botanical-moss">
            <thead>
              <tr className="border-b border-botanical-sage/20 text-botanical-sage">
                <th className="py-1 pr-3">Trial</th>
                <th className="py-1 pr-3">Light</th>
                <th className="py-1 pr-3">CO₂</th>
                <th className="py-1 pr-3">Water</th>
                <th className="py-1 pr-3">Temp</th>
                <th className="py-1 pr-3">Rel. Rate</th>
                <th className="py-1">Limiting</th>
              </tr>
            </thead>
            <tbody>
              {trials.map((t) => (
                <tr key={t.id} className="border-b border-botanical-sage/12">
                  <td className="py-1 pr-3 text-botanical-cream">{t.label}</td>
                  <td className="py-1 pr-3">{t.light}%</td>
                  <td className="py-1 pr-3">{t.co2}%</td>
                  <td className="py-1 pr-3">{t.water}%</td>
                  <td className="py-1 pr-3">{t.temperature}°C</td>
                  <td className="py-1 pr-3 text-botanical-cream">{t.rate}</td>
                  <td className="py-1">{t.limiting}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Lab Notebook Observation Entry */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!noteInput.trim()) return;
          setSavedNotes((n) => [noteInput.trim(), ...n.slice(0, 2)]);
          setNoteInput("");
          onMycoNote("Great field observation! Recording evidence before forming a hypothesis is true botany.", "happy");
        }}
        className="flex flex-wrap gap-2"
      >
        <label htmlFor="lab-observation" className="visually-hidden">
          Record a lab observation
        </label>
        <input
          id="lab-observation"
          type="text"
          value={noteInput}
          onChange={(e) => setNoteInput(e.target.value)}
          placeholder="Write a quick observation (e.g. Light flattened past 70%)…"
          className="min-w-[14rem] flex-1 border border-botanical-sage/30 bg-botanical-forest px-3 py-2 text-[0.9rem] text-botanical-cream placeholder:text-botanical-sage/70 focus:border-botanical-cream focus:outline-none"
        />
        <button
          type="submit"
          className="cursor-pointer border border-botanical-sage/45 px-4 py-2 font-mono text-[0.7rem] uppercase text-botanical-moss hover:border-botanical-cream"
        >
          Save Note
        </button>
      </form>
      {savedNotes.length > 0 && (
        <ul className="space-y-1 text-[0.86rem] text-botanical-moss/90">
          {savedNotes.map((n, i) => (
            <li key={i} className="border-l border-botanical-sage/50 pl-2.5 italic">
              &ldquo;{n}&rdquo;
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
