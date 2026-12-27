"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Compass, Droplets, Sparkles } from "lucide-react";
import { HABITAT_INVESTIGATIONS } from "@/data/plantDetective";
import { TypewriterText } from "./TypewriterText";

export function HabitatInvestigationLab() {
  const router = useRouter();
  const [habId, setHabId] = useState(HABITAT_INVESTIGATIONS[0].id);
  const hab =
    HABITAT_INVESTIGATIONS.find((h) => h.id === habId) ?? HABITAT_INVESTIGATIONS[0];

  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <p className="font-mono text-[0.7rem] tracking-[0.2em] text-[#b8f2b0] uppercase">
          Phase 05 · Habitat &amp; Adaptation Investigation
        </p>
        <h3 className="font-serif text-[clamp(1.65rem,1.3rem+1.1vw,2.25rem)] text-white">
          7 Environments, 7 Survival Strategies
        </h3>
      </div>

      {/* Habitat Selector Strip */}
      <div className="flex flex-wrap gap-x-5 gap-y-2 border-b border-botanical-sage/20 pb-3">
        {HABITAT_INVESTIGATIONS.map((h) => (
          <button
            key={h.id}
            type="button"
            onClick={() => setHabId(h.id)}
            className={`cursor-pointer border-b-2 pb-1 font-mono text-[0.7rem] tracking-[0.1em] uppercase transition-colors ${
              h.id === habId
                ? "border-[#b8f2b0] text-[#b8f2b0]"
                : "border-transparent text-white/65 hover:text-white"
            }`}
          >
            {h.label}
          </button>
        ))}
      </div>

      {/* Active Habitat Investigation */}
      <div
        className="space-y-6 rounded-[22px] p-6 sm:p-8"
        style={{
          background: `linear-gradient(145deg, ${hab.toneHex}66 0%, rgba(10,20,14,0.88) 100%)`,
        }}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <p className="font-mono text-[0.68rem] tracking-[0.18em] text-[#ffd166] uppercase">
              Example Taxon: {hab.exampleCommon}
            </p>
            <h4 className="mt-1 font-serif text-[clamp(1.85rem,1.4rem+1.4vw,2.6rem)] text-white">
              {hab.label}
            </h4>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <p className="font-mono text-[0.66rem] tracking-[0.16em] text-[#b8f2b0] uppercase">
              Environmental Conditions
            </p>
            <p className="mt-1 font-sans text-[0.95rem] leading-relaxed text-white/92">
              <TypewriterText key={`cond-${hab.id}`} text={hab.conditions} speedMs={14} step={2} showCursor={false} />
            </p>
          </div>
          <div>
            <p className="font-mono text-[0.66rem] tracking-[0.16em] text-[#b8f2b0] uppercase">
              Water-Management Mechanism
            </p>
            <p className="mt-1 font-sans text-[0.95rem] leading-relaxed text-white/92">
              <TypewriterText key={`wat-${hab.id}`} text={hab.waterStrategy} speedMs={14} step={2} />
            </p>
          </div>
          <div>
            <p className="font-mono text-[0.66rem] tracking-[0.16em] text-[#b8f2b0] uppercase">
              Root &amp; Leaf Adaptations
            </p>
            <p className="mt-1 font-sans text-[0.95rem] leading-relaxed text-white/92">
              {hab.rootLeafAdaptation}
            </p>
          </div>
          <div>
            <p className="font-mono text-[0.66rem] tracking-[0.16em] text-[#b8f2b0] uppercase">
              Reproductive Strategy
            </p>
            <p className="mt-1 font-sans text-[0.95rem] leading-relaxed text-white/92">
              {hab.reproduction}
            </p>
          </div>
        </div>

        <p className="border-l-2 border-[#b8f2b0]/70 pl-3 font-sans text-[0.9rem] italic text-botanical-moss">
          {hab.ecology}
        </p>

        <div className="flex flex-wrap gap-5 pt-2">
          <button
            type="button"
            onClick={() => {
              router.push("/#atlas");
              window.setTimeout(() => {
                window.dispatchEvent(
                  new CustomEvent("mycelium:open-topic", { detail: { topicId: hab.atlasId } })
                );
              }, 360);
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[0.72rem] text-[#b8f2b0] uppercase hover:underline"
          >
            <Compass className="h-3.5 w-3.5" />
            <span>Open Habitat in Atlas</span>
          </button>

          <button
            type="button"
            onClick={() => {
              window.dispatchEvent(
                new CustomEvent("mycelium:ask-myco", {
                  detail: {
                    question: `How do plants in ${hab.label} manage water and survive?`,
                    mode: "investigate",
                  },
                })
              );
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[0.72rem] text-[#ffd166] uppercase hover:underline"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Investigate w/ Myco</span>
          </button>
        </div>
      </div>

      {/* Cross-Habitat Water-Management Matrix */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 font-mono text-[0.72rem] tracking-[0.18em] text-[#ffd166] uppercase">
          <Droplets className="h-4 w-4" />
          <span>How Different Plants Solve Water Challenges</span>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {["desert", "mangrove", "freshwater"].map((id) => {
            const item = HABITAT_INVESTIGATIONS.find((h) => h.id === id)!;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setHabId(id)}
                className="cursor-pointer border-t border-botanical-sage/24 pt-3 text-left transition-colors hover:border-[#b8f2b0]"
              >
                <p className="font-serif text-[1.2rem] text-white">{item.label}</p>
                <p className="mt-1 font-sans text-[0.84rem] leading-relaxed text-botanical-moss/88">
                  {item.waterStrategy}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
