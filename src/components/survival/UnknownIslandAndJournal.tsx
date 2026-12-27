"use client";

import { useState } from "react";
import { ArrowUpRight, Award, BookOpen, CheckCircle2, Compass } from "lucide-react";
import {
  PLANT_TRAITS,
  SURVIVAL_ACHIEVEMENTS,
  SURVIVAL_SPECIES,
  UNKNOWN_ISLAND_CONDITIONS,
  type PlantTraitSlot,
} from "@/data/survivalLab";
import type { MycoExpression } from "@/components/visuals/MycoCompanion";

interface UnknownIslandProps {
  onComplete: () => void;
  onMycoNote: (note: string, expression?: MycoExpression) => void;
  completed: boolean;
}

export function UnknownIslandChallenge({
  onComplete,
  onMycoNote,
  completed,
}: UnknownIslandProps) {
  const [build, setBuild] = useState<Record<PlantTraitSlot, string>>({
    root: "root-shallow",
    leaf: "leaf-succulent",
    stem: "stem-prostrate",
    surface: "surf-salt",
  });
  const [tested, setTested] = useState(false);

  const matchCount = (Object.keys(build) as PlantTraitSlot[]).filter((slot) =>
    UNKNOWN_ISLAND_CONDITIONS.idealTraits[slot].includes(build[slot])
  ).length;

  const handleTest = () => {
    setTested(true);
    if (matchCount >= 3) {
      onComplete();
      onMycoNote(
        `Your composite island plant matched ${matchCount}/4 stress challenges! Achievement unlocked: Botanical Field Researcher!`,
        "happy"
      );
    } else {
      onMycoNote(
        `Your design matched ${matchCount}/4 stresses. Re-read the island clues—salty spray, relentless wind, and dry volcanic gravel!`,
        "thinking"
      );
    }
  };

  return (
    <div className="space-y-5 bg-[#0e261e] p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-botanical-sage/20 pb-4">
        <div>
          <p className="font-mono text-[0.7rem] tracking-[0.18em] text-botanical-sage uppercase">
            Stage 06 · Final Challenge
          </p>
          <h3 className="mt-1 font-serif text-[1.85rem] font-light text-botanical-cream">
            The Unknown Island
          </h3>
          <p className="mt-1 font-serif text-sm italic text-botanical-sage">
            {UNKNOWN_ISLAND_CONDITIONS.title}
          </p>
        </div>
        {completed && (
          <span className="inline-flex items-center gap-1.5 border border-botanical-moss/60 bg-botanical-canopy px-3 py-1 font-mono text-[0.7rem] text-botanical-cream uppercase">
            <Award className="h-3.5 w-3.5" />
            Researcher Badge Earned
          </span>
        )}
      </div>

      <p className="border-l-2 border-botanical-sage/55 pl-3 font-mono text-[0.72rem] text-botanical-moss/90">
        {UNKNOWN_ISLAND_CONDITIONS.disclaimer}
      </p>

      <div className="grid gap-3 sm:grid-cols-3">
        {UNKNOWN_ISLAND_CONDITIONS.challenges.map((c) => (
          <div key={c.id} className="border border-botanical-sage/22 bg-botanical-forest/70 p-3.5">
            <p className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] text-botanical-cream uppercase">
              <Compass className="h-3.5 w-3.5 text-botanical-sage" />
              {c.label}
            </p>
            <p className="mt-1.5 text-[0.86rem] text-botanical-moss/90">{c.detail}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {(["root", "leaf", "stem", "surface"] as PlantTraitSlot[]).map((slot) => (
          <div key={slot} className="border border-botanical-sage/20 bg-botanical-forest/55 p-3">
            <p className="font-mono text-[0.68rem] text-botanical-sage uppercase">{slot}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {PLANT_TRAITS.filter((t) => t.slot === slot).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setBuild((prev) => ({ ...prev, [slot]: t.id }));
                    setTested(false);
                  }}
                  className={`cursor-pointer border px-2.5 py-1 text-[0.8rem] ${
                    build[slot] === t.id
                      ? "border-botanical-cream bg-botanical-cream text-botanical-forest"
                      : "border-botanical-sage/28 text-botanical-moss"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleTest}
          className="cursor-pointer border border-botanical-cream bg-botanical-cream px-5 py-2.5 font-mono text-[0.74rem] font-medium uppercase text-botanical-forest hover:bg-botanical-moss"
        >
          Launch Island Survival Test
        </button>
        {tested && (
          <span className="font-mono text-[0.76rem] text-botanical-cream">
            Aligned Traits: {matchCount} / 4 {matchCount >= 3 ? "— Thriving Strategy!" : "— Adjust traits and retry"}
          </span>
        )}
      </div>
    </div>
  );
}

interface FieldJournalProps {
  discoveredSpeciesIds: Set<string>;
  achievements: Set<string>;
  onOpenTopic: (topicId: string) => void;
}

export function FieldJournalPanel({
  discoveredSpeciesIds,
  achievements,
  onOpenTopic,
}: FieldJournalProps) {
  return (
    <div className="space-y-6 bg-[#0e261e] p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-botanical-sage/20 pb-4">
        <div>
          <p className="font-mono text-[0.7rem] tracking-[0.18em] text-botanical-sage uppercase">
            Stage 07 · Illustrated Notebook (Session Persisted)
          </p>
          <h3 className="mt-1 inline-flex items-center gap-2 font-serif text-[1.85rem] font-light text-botanical-cream">
            <BookOpen className="h-5 w-5 text-botanical-sage" />
            Botanical Field Journal
          </h3>
        </div>
        <span className="font-mono text-[0.72rem] text-botanical-moss uppercase">
          Badges: {achievements.size} / {SURVIVAL_ACHIEVEMENTS.length}
        </span>
      </div>

      {/* Achievement Badges */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {SURVIVAL_ACHIEVEMENTS.map((ach) => {
          const unlocked = achievements.has(ach.id);
          return (
            <div
              key={ach.id}
              className={`border p-3 ${
                unlocked
                  ? "border-botanical-moss/60 bg-botanical-canopy/65 text-botanical-cream"
                  : "border-botanical-sage/18 bg-botanical-forest/50 text-botanical-moss/70"
              }`}
            >
              <div className="flex items-center gap-2 font-mono text-[0.7rem] uppercase">
                {unlocked ? <CheckCircle2 className="h-3.5 w-3.5 text-botanical-moss" /> : <Award className="h-3.5 w-3.5 opacity-45" />}
                <span>{ach.title}</span>
              </div>
              <p className="mt-1 text-[0.8rem]">{ach.requirement}</p>
            </div>
          );
        })}
      </div>

      {/* Verified Species Directory */}
      <div className="grid gap-4 sm:grid-cols-2">
        {SURVIVAL_SPECIES.map((sp) => {
          const collected = discoveredSpeciesIds.has(sp.id);
          return (
            <article
              key={sp.id}
              className={`flex flex-col justify-between border p-4 transition-colors ${
                collected
                  ? "border-botanical-moss/55 bg-botanical-forest/90"
                  : "border-botanical-sage/20 bg-botanical-forest/55"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[0.65rem] tracking-[0.1em] uppercase">
                  <span className="text-botanical-sage">
                    {sp.biome} · {sp.family}
                  </span>
                  <span className={collected ? "text-botanical-moss" : "text-botanical-sage/65"}>
                    {collected ? "Collected" : "Field Entry"}
                  </span>
                </div>
                <h4 className="mt-1 font-serif text-[1.45rem] text-botanical-cream">{sp.commonName}</h4>
                <p className="font-serif text-sm italic text-botanical-sage">{sp.scientificName}</p>
                <p className="mt-2 text-[0.85rem] text-botanical-moss/90">{sp.interestingFact}</p>
                <p className="mt-1.5 font-mono text-[0.65rem] text-botanical-sage/85">
                  Native: {sp.nativeRange}
                </p>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-botanical-sage/18 pt-2.5">
                <span className="font-mono text-[0.62rem] text-botanical-sage/80 uppercase">
                  {sp.verifiedSource}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenTopic(sp.topicId)}
                  className="inline-flex cursor-pointer items-center gap-1 font-mono text-[0.66rem] text-botanical-cream uppercase hover:text-botanical-moss"
                >
                  <span>Atlas</span>
                  <ArrowUpRight className="h-3 w-3" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
