"use client";

import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { DISASTER_MISSIONS } from "@/data/survivalLab";
import type { MycoExpression } from "@/components/visuals/MycoCompanion";

interface DisasterMissionsProps {
  onMycoNote: (note: string, expression?: MycoExpression) => void;
  onSolveMission: (id: string) => void;
  solvedIds: Set<string>;
}

export function DisasterMissions({
  onMycoNote,
  onSolveMission,
  solvedIds,
}: DisasterMissionsProps) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const mission = DISASTER_MISSIONS[idx];
  const chosen = mission.options.find((o) => o.id === picked);

  return (
    <div className="space-y-5 bg-[#0e261e] p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-botanical-sage/20 pb-4">
        <div>
          <p className="font-mono text-[0.7rem] tracking-[0.18em] text-botanical-sage uppercase">
            Stage 05 · Environmental Disaster Challenge
          </p>
          <h3 className="mt-1 font-serif text-[1.85rem] font-light text-botanical-cream">
            When the World Changes
          </h3>
        </div>
        <span className="border border-botanical-sage/35 px-3 py-1 font-mono text-[0.7rem] text-botanical-moss uppercase">
          Missions: {solvedIds.size} / {DISASTER_MISSIONS.length}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {DISASTER_MISSIONS.map((m, i) => (
          <button
            key={m.id}
            type="button"
            onClick={() => {
              setIdx(i);
              setPicked(null);
            }}
            className={`inline-flex cursor-pointer items-center gap-1 border px-3 py-1.5 font-mono text-[0.7rem] uppercase ${
              i === idx
                ? "border-botanical-cream bg-botanical-cream text-botanical-forest"
                : "border-botanical-sage/28 text-botanical-moss hover:border-botanical-cream"
            }`}
          >
            {solvedIds.has(m.id) && <CheckCircle2 className="h-3 w-3" />}
            <span>{m.code}. {m.title}</span>
          </button>
        ))}
      </div>

      <div className="border border-botanical-sage/22 bg-botanical-forest/70 p-5">
        <p className="font-mono text-[0.68rem] tracking-[0.14em] text-botanical-sage uppercase">
          Environmental Shift · {mission.biome}
        </p>
        <h4 className="mt-1 font-serif text-[1.6rem] text-botanical-cream">{mission.title}</h4>
        <p className="mt-1.5 text-[0.95rem] text-botanical-moss/92">{mission.shift}</p>
        <p className="mt-3 font-medium text-botanical-cream">{mission.prompt}</p>

        <div className="mt-3 space-y-2">
          {mission.options.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                setPicked(opt.id);
                if (opt.best) {
                  onSolveMission(mission.id);
                  onMycoNote(opt.outcome, "happy");
                } else {
                  onMycoNote(opt.outcome, "thinking");
                }
              }}
              className={`flex w-full cursor-pointer items-center justify-between border px-4 py-2.5 text-left text-[0.92rem] transition-colors ${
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

        {chosen && (
          <div className="mt-4 space-y-1.5 border-t border-botanical-sage/20 pt-3 text-[0.9rem] text-botanical-cream/92">
            <p>{chosen.outcome}</p>
            <p className="font-serif italic text-botanical-sage">{mission.scienceNote}</p>
          </div>
        )}
      </div>
    </div>
  );
}
