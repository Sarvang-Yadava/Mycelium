"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Compass, Sparkles } from "lucide-react";
import {
  COMPARISON_PRESETS,
  getSpeciesDisplayMeta,
  getSpeciesProfile,
  SPECIES_TRAIT_PROFILES,
} from "@/data/plantDetective";
import { TypewriterText } from "./TypewriterText";

type SummaryKey =
  | "taxonomy"
  | "leaf"
  | "stem"
  | "root"
  | "reproduction"
  | "adaptations"
  | "ecology";

const ROWS: Array<{ key: SummaryKey; label: string }> = [
  { key: "taxonomy", label: "Taxonomy & Lineage" },
  { key: "leaf", label: "Leaf Structure" },
  { key: "stem", label: "Stem Structure" },
  { key: "root", label: "Root Structure" },
  { key: "reproduction", label: "Reproduction" },
  { key: "adaptations", label: "Key Adaptations" },
  { key: "ecology", label: "Ecological Role" },
];

export function BotanicalComparisonLab() {
  const router = useRouter();
  const [presetId, setPresetId] = useState(COMPARISON_PRESETS[0].id);
  const [leftId, setLeftId] = useState(COMPARISON_PRESETS[0].leftId);
  const [rightId, setRightId] = useState(COMPARISON_PRESETS[0].rightId);

  const preset = COMPARISON_PRESETS.find((p) => p.id === presetId);
  const leftMeta = getSpeciesDisplayMeta(leftId);
  const rightMeta = getSpeciesDisplayMeta(rightId);
  const leftProf = getSpeciesProfile(leftId);
  const rightProf = getSpeciesProfile(rightId);

  const applyPreset = (id: string) => {
    const found = COMPARISON_PRESETS.find((p) => p.id === id);
    if (!found) return;
    setPresetId(id);
    setLeftId(found.leftId);
    setRightId(found.rightId);
  };

  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <p className="font-mono text-[0.7rem] tracking-[0.2em] text-[#b8f2b0] uppercase">
          Phase 03 · Comparative Morphology &amp; Function
        </p>
        <h3 className="font-serif text-[clamp(1.65rem,1.3rem+1.1vw,2.25rem)] text-white">
          Botanical Comparison Lab
        </h3>
        <p className="max-w-[66ch] font-sans text-[0.94rem] text-botanical-moss/88">
          Compare any two indexed lineages side by side. Note: growth forms such as trees, shrubs, and herbs describe physical habits — not evolutionary clades.
        </p>
      </div>

      {/* Curated Comparison Presets */}
      <div className="flex flex-wrap gap-x-5 gap-y-2 border-b border-botanical-sage/20 pb-3">
        {COMPARISON_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => applyPreset(p.id)}
            className={`cursor-pointer border-b-2 pb-1 font-mono text-[0.7rem] tracking-[0.1em] uppercase transition-colors ${
              presetId === p.id
                ? "border-[#b8f2b0] text-[#b8f2b0]"
                : "border-transparent text-white/65 hover:text-white"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Custom Side-by-Side Species Selectors */}
      <div className="grid gap-6 md:grid-cols-2">
        {[
          { label: "Specimen A", value: leftId, onChange: setLeftId },
          { label: "Specimen B", value: rightId, onChange: setRightId },
        ].map((sel) => (
          <label key={sel.label} className="block space-y-1.5">
            <span className="font-mono text-[0.68rem] tracking-[0.14em] text-botanical-sage uppercase">
              {sel.label}
            </span>
            <select
              value={sel.value}
              onChange={(e) => {
                setPresetId("custom");
                sel.onChange(e.target.value);
              }}
              className="w-full cursor-pointer rounded-[12px] bg-[#132c20] px-4 py-2.5 font-serif text-[1.12rem] text-white focus:outline-2 focus:outline-[#b8f2b0]"
            >
              {SPECIES_TRAIT_PROFILES.map((sp) => {
                const m = getSpeciesDisplayMeta(sp.topicId);
                return (
                  <option key={sp.topicId} value={sp.topicId}>
                    {m?.title} ({m?.speciesMeta?.scientificName})
                  </option>
                );
              })}
            </select>
          </label>
        ))}
      </div>

      {/* Biological Why-It-Matters Callout */}
      {preset && (
        <div className="border-l-2 border-[#ffd166] bg-white/[0.04] px-5 py-3.5">
          <p className="font-mono text-[0.64rem] tracking-[0.16em] text-[#ffd166] uppercase">
            Why These Differences Matter Biologically
          </p>
          <p className="mt-1 font-serif text-[1.08rem] leading-relaxed text-white">
            <TypewriterText key={preset.id} text={preset.whyItMatters} speedMs={14} step={2} />
          </p>
        </div>
      )}

      {/* Freeflow Side-by-Side Matrix (Zero heavy rectangular boxes) */}
      {leftProf && rightProf && leftMeta && rightMeta && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 border-b border-botanical-sage/24 pb-3 md:grid-cols-12">
            <div className="hidden md:col-span-2 md:block" />
            <div className="md:col-span-5">
              <p className="font-serif text-[1.45rem] text-white">{leftMeta.title}</p>
              <p className="font-serif text-[0.98rem] italic text-[#b8f2b0]">
                {leftMeta.speciesMeta?.scientificName}
              </p>
              <p className="mt-1 font-sans text-[0.78rem] text-white/68">
                {leftMeta.speciesMeta?.nativeRange}
              </p>
            </div>
            <div className="md:col-span-5">
              <p className="font-serif text-[1.45rem] text-white">{rightMeta.title}</p>
              <p className="font-serif text-[0.98rem] italic text-[#ffd166]">
                {rightMeta.speciesMeta?.scientificName}
              </p>
              <p className="mt-1 font-sans text-[0.78rem] text-white/68">
                {rightMeta.speciesMeta?.nativeRange}
              </p>
            </div>
          </div>

          {ROWS.map((row) => (
            <div
              key={row.key}
              className="grid grid-cols-1 gap-3 border-b border-botanical-sage/12 pb-4 md:grid-cols-12 md:gap-5"
            >
              <div className="font-mono text-[0.7rem] tracking-[0.14em] text-botanical-sage uppercase md:col-span-2">
                {row.label}
              </div>
              <p className="font-sans text-[0.92rem] leading-relaxed text-white/92 md:col-span-5">
                {leftProf.anatomySummary[row.key]}
              </p>
              <p className="font-sans text-[0.92rem] leading-relaxed text-white/92 md:col-span-5">
                {rightProf.anatomySummary[row.key]}
              </p>
            </div>
          ))}

          <div className="flex flex-wrap gap-5 pt-2">
            <button
              type="button"
              onClick={() => {
                window.dispatchEvent(
                  new CustomEvent("mycelium:ask-myco", {
                    detail: {
                      question: `Compare ${leftMeta.speciesMeta?.scientificName} and ${rightMeta.speciesMeta?.scientificName} biologically.`,
                      mode: "deep",
                    },
                  })
                );
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#b8f2b0] px-5 py-2 font-sans text-[0.84rem] font-medium text-[#09140e]"
            >
              <Sparkles className="h-4 w-4" />
              <span>Ask Myco to Compare</span>
            </button>
            <button
              type="button"
              onClick={() => {
                router.push("/#atlas");
                window.setTimeout(() => {
                  window.dispatchEvent(
                    new CustomEvent("mycelium:open-topic", { detail: { topicId: leftMeta.id } })
                  );
                }, 360);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[0.72rem] text-botanical-moss uppercase hover:text-white"
            >
              <Compass className="h-3.5 w-3.5" />
              <span>Open {leftMeta.title} in Atlas</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
