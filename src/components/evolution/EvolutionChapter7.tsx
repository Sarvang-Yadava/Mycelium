"use client";

import { useState } from "react";
import { ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";
import {
  CH7_GROWTH_FORMS,
  CH7_INNOVATION_RECAP,
} from "@/data/evolutionChapters4to7";
import type { EvolutionViewId } from "@/data/evolutionTimeline";
import { ScientificCallout } from "@/components/science";

const BIOME_ZONES = [
  { id: "rainforest", name: "Tropical Rainforest", note: "Multi-tiered canopies, drip-tip blades, lianas & epiphytes competing for filtered light." },
  { id: "temperate", name: "Temperate Forest", note: "Seasonal deciduous oaks alongside evergreen conifers and rich fungal litter." },
  { id: "grassland", name: "Grassland", note: "Deep fibrous monocot root mats resisting fire, drought, and herbivore grazing." },
  { id: "desert", name: "Desert", note: "Waxy cuticles, spines, succulent water-storage stems & CAM photosynthesis in many species." },
  { id: "wetland", name: "Wetland", note: "Internal aerenchyma air channels supplying oxygen to submerged roots." },
  { id: "alpine", name: "Alpine Tundra", note: "Compact wind-hugging cushion domes capitalizing on brief polar summers." },
  { id: "freshwater", name: "Freshwater", note: "Charophyte relatives, floating water lilies & flexible submerged stems." },
  { id: "mangrove", name: "Mangrove Coast", note: "Salt exclusion, prop roots & pneumatophores in tidal anaerobic mud." },
];

interface EvolutionChapter7Props {
  visitedChapters: Set<EvolutionViewId>;
  discoveredGroups: Set<string>;
  discoveredNodes: Set<string>;
  onMycoUpdate: (title: string, period: string, note: string, deep?: string) => void;
  onOpenTopic: (topicId: string) => void;
  onJumpChapter: (chapter: EvolutionViewId) => void;
  onTrackDiscovery: (kind: "group" | "node", id: string) => void;
}

export function EvolutionChapter7({
  visitedChapters,
  discoveredGroups,
  discoveredNodes,
  onMycoUpdate,
  onOpenTopic,
  onJumpChapter,
  onTrackDiscovery,
}: EvolutionChapter7Props) {
  const [zoneIdx, setZoneIdx] = useState(0);
  const [formIdx, setFormIdx] = useState(0);
  const [innovIdx, setInnovIdx] = useState(0);

  const zone = BIOME_ZONES[zoneIdx];
  const form = CH7_GROWTH_FORMS[formIdx];
  const innov = CH7_INNOVATION_RECAP[innovIdx];

  return (
    <div className="space-y-9 bg-transparent py-2">
      {/* Header */}
      <div className="border-b border-botanical-sage/25 pb-4">
        <p className="font-mono text-[0.72rem] tracking-[0.18em] text-botanical-sage uppercase">
          Chapter 07 · Present Day · Coexisting Lineages
        </p>
        <h2 className="mt-1 font-serif text-[2.2rem] leading-tight text-botanical-cream">
          The Living Green World
        </h2>
        <p className="mt-2 max-w-[60ch] text-[0.98rem] text-botanical-moss/92">
          One shared branching evolutionary history — an extraordinary diversity of
          living mosses, lycophytes, ferns, horsetails, gymnosperms, and flowering
          plants thriving side by side today.
        </p>
      </div>

      {/* SECTION A: 8 Modern Biome Zones */}
      <div className="space-y-4">
        <p className="font-mono text-[0.68rem] tracking-[0.16em] text-[#8de06e] uppercase">
          Explore Modern Botanical Habitats
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {BIOME_ZONES.map((b, i) => (
            <button
              key={b.id}
              type="button"
              onClick={() => {
                setZoneIdx(i);
                onTrackDiscovery("group", `biome-${b.id}`);
                onMycoUpdate(b.name, "Modern Habitat", b.note);
              }}
              className={`cursor-pointer border-b-2 pb-1 font-mono text-[0.72rem] uppercase transition-colors ${
                i === zoneIdx
                  ? "border-[#ffd166] text-[#ffd166]"
                  : "border-transparent text-botanical-moss/80 hover:text-botanical-cream"
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>
        <ScientificCallout
          kind="structure"
          tone="dark"
          tag="Modern Biome"
          label={zone.name}
          explanation={zone.note}
          className="max-w-none"
        />
      </div>

      {/* SECTION B: 8 Growth Forms (explicitly NOT clades!) */}
      <div className="space-y-4 border-t border-botanical-sage/22 pt-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-mono text-[0.68rem] tracking-[0.16em] text-[#ffd166] uppercase">
            Growth Forms ≠ Evolutionary Clades
          </p>
          <span className="font-mono text-[0.66rem] text-botanical-sage">
            &ldquo;Tree&rdquo; evolved independently in multiple lineages!
          </span>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {CH7_GROWTH_FORMS.map((f, i) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                setFormIdx(i);
                onTrackDiscovery("group", `form-${f.id}`);
                onMycoUpdate(f.name, "Growth Form", f.note, f.example);
              }}
              className={`cursor-pointer border-b-2 pb-1 font-mono text-[0.72rem] uppercase ${
                i === formIdx
                  ? "border-[#8de06e] text-[#8de06e]"
                  : "border-transparent text-botanical-sage hover:text-botanical-cream"
              }`}
            >
              {f.name}
            </button>
          ))}
        </div>
        <ScientificCallout
          kind="cause-effect"
          tone="dark"
          tag={`Examples: ${form.example}`}
          label={form.name}
          explanation={form.note}
          topicId={form.topicId}
          onOpenTopic={onOpenTopic}
          className="max-w-none"
        />
      </div>

      {/* SECTION E: Complete Evolutionary Journey Recap */}
      <div className="space-y-4 border-t border-botanical-sage/22 pt-6">
        <p className="font-mono text-[0.68rem] tracking-[0.16em] text-botanical-sage uppercase">
          The Complete Evolutionary Journey — Click Any Milestone
        </p>
        <div className="flex flex-wrap gap-3">
          {CH7_INNOVATION_RECAP.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setInnovIdx(i);
                onTrackDiscovery("node", `recap-${item.id}`);
                onMycoUpdate(item.label, `Linked to ${item.chapter.toUpperCase()}`, item.summary, `Modern example: ${item.modernExample}`);
              }}
              className={`cursor-pointer border-b-2 pb-1 font-mono text-[0.7rem] uppercase ${
                i === innovIdx
                  ? "border-botanical-cream text-botanical-cream"
                  : "border-transparent text-botanical-sage hover:text-botanical-cream"
              }`}
            >
              0{i + 1}. {item.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-start justify-between gap-4 border-l-2 border-[#ffd166] pl-4">
          <div className="max-w-2xl">
            <h4 className="font-serif text-[1.45rem] text-botanical-cream">{innov.label}</h4>
            <p className="mt-1 text-[0.94rem] text-botanical-moss/92">{innov.summary}</p>
            <p className="mt-1 font-mono text-[0.7rem] text-[#8de06e] uppercase">
              Modern Example: {innov.modernExample}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onJumpChapter(innov.chapter)}
            className="inline-flex cursor-pointer items-center gap-2 border-b-2 border-[#ffd166] pb-0.5 font-mono text-[0.72rem] text-[#ffd166] uppercase"
          >
            <span>Revisit {innov.chapter.toUpperCase()}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* SECTION F: Botanical Field Journal (local notebook summary) */}
      <div className="space-y-4 border-t border-botanical-sage/25 pt-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-5 w-5 text-[#ffd166]" />
            <h3 className="font-serif text-[1.7rem] text-botanical-cream">
              Botanical Field Journal
            </h3>
          </div>
          <span className="font-mono text-[0.72rem] text-botanical-moss uppercase">
            {visitedChapters.size} / 8 Views Visited
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="border-l-2 border-[#8de06e] pl-3.5">
            <p className="font-mono text-[0.65rem] text-botanical-sage uppercase">Chapters Explored</p>
            <p className="mt-1 font-serif text-[1.8rem] text-botanical-cream">
              {visitedChapters.size} <span className="text-base text-botanical-sage">/ 8</span>
            </p>
            <p className="text-[0.8rem] text-botanical-moss/85">
              {Array.from(visitedChapters).map((v) => v.toUpperCase()).join(" · ")}
            </p>
          </div>

          <div className="border-l-2 border-[#ffd166] pl-3.5">
            <p className="font-mono text-[0.65rem] text-botanical-sage uppercase">Groups &amp; Habitats Logged</p>
            <p className="mt-1 font-serif text-[1.8rem] text-botanical-cream">
              {discoveredGroups.size}
            </p>
            <p className="text-[0.8rem] text-botanical-moss/85">
              Lycophytes, ferns, gymnosperms, growth forms &amp; modern biomes.
            </p>
          </div>

          <div className="border-l-2 border-[#79d4ee] pl-3.5">
            <p className="font-mono text-[0.65rem] text-botanical-sage uppercase">Structures &amp; Fossils Inspected</p>
            <p className="mt-1 font-serif text-[1.8rem] text-botanical-cream">
              {discoveredNodes.size}
            </p>
            <p className="text-[0.8rem] text-botanical-moss/85">
              Saved locally inside your browser session.
            </p>
          </div>
        </div>

        {visitedChapters.size >= 6 && (
          <p className="inline-flex items-center gap-2 font-mono text-[0.72rem] text-[#8de06e] uppercase">
            <CheckCircle2 className="h-4 w-4" />
            <span>Journey Milestone Logged: From ancient freshwater pools to the living green world!</span>
          </p>
        )}
      </div>
    </div>
  );
}