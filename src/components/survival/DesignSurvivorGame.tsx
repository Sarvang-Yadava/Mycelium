"use client";

import { useMemo, useState } from "react";
import { Bookmark, FlaskConical } from "lucide-react";
import { BIOMES, PLANT_TRAITS, type BiomeId, type PlantTraitSlot } from "@/data/survivalLab";
import type { MycoExpression } from "@/components/visuals/MycoCompanion";

interface SavedPlant {
  id: number;
  name: string;
  root: string;
  leaf: string;
  stem: string;
  surface: string;
}

interface DesignSurvivorGameProps {
  onComplete: (note: string) => void;
  onMycoNote: (note: string, expression?: MycoExpression) => void;
}

const SLOTS: { id: PlantTraitSlot; label: string }[] = [
  { id: "root", label: "Root System" },
  { id: "leaf", label: "Leaf Form" },
  { id: "stem", label: "Stem Structure" },
  { id: "surface", label: "Surface Feature" },
];

export function DesignSurvivorGame({ onComplete, onMycoNote }: DesignSurvivorGameProps) {
  const [picked, setPicked] = useState<Record<PlantTraitSlot, string>>({
    root: "root-tap",
    leaf: "leaf-succulent",
    stem: "stem-water",
    surface: "surf-wax",
  });
  const [testBiome, setTestBiome] = useState<BiomeId>("desert");
  const [saved, setSaved] = useState<SavedPlant[]>([]);

  const selectedTraits = useMemo(
    () =>
      SLOTS.map((s) => PLANT_TRAITS.find((t) => t.id === picked[s.id])!).filter(Boolean),
    [picked]
  );

  const testResult = useMemo(() => {
    const score = selectedTraits.reduce((acc, t) => acc + t.scores[testBiome], 0);
    const label =
      score >= 9
        ? "Well Suited"
        : score >= 4
          ? "Mixed Trade-Offs"
          : "High Stress Mismatch";
    const helpful = selectedTraits.filter((t) => t.scores[testBiome] >= 2);
    const risky = selectedTraits.filter((t) => t.scores[testBiome] < 0);
    return { score, label, helpful, risky };
  }, [selectedTraits, testBiome]);

  const handleTest = () => {
    const biomeName = BIOMES.find((b) => b.id === testBiome)?.name ?? testBiome;
    onComplete(`Tested custom survivor inside ${biomeName}: ${testResult.label}!`);
    onMycoNote(
      `In ${biomeName}, your design shows "${testResult.label}". Notice every trait carries both benefits and trade-offs!`,
      testResult.score >= 8 ? "happy" : "thinking"
    );
  };

  return (
    <div className="space-y-5 bg-[#0e261e] p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-botanical-sage/20 pb-4">
        <div>
          <p className="font-mono text-[0.7rem] tracking-[0.18em] text-botanical-sage uppercase">
            Stage 04 · Build Your Own Plant
          </p>
          <h3 className="mt-1 font-serif text-[1.85rem] font-light text-botanical-cream">
            Design a Survivor
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {BIOMES.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setTestBiome(b.id)}
              className={`cursor-pointer border px-2.5 py-1 font-mono text-[0.68rem] uppercase ${
                b.id === testBiome
                  ? "border-botanical-cream bg-botanical-cream text-botanical-forest"
                  : "border-botanical-sage/28 text-botanical-moss"
              }`}
            >
              Test: {b.name.replace("The ", "")}
            </button>
          ))}
        </div>
      </div>

      {/* Live Assembled Plant Preview + Trait Builder */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="flex flex-col justify-between overflow-hidden border border-botanical-sage/22 bg-[#102c22] p-4 lg:col-span-5">
          <svg viewBox="0 0 280 260" className="mx-auto block w-full max-w-[17rem]" role="img" aria-label="Hypothetical assembled plant preview">
            {/* Sky / Ground */}
            <rect x="0" y="164" width="280" height="96" fill={testBiome === "desert" ? "#6d5232" : testBiome === "mangrove" ? "#264e50" : testBiome === "tundra" ? "#4e5e63" : "#1c3625"} />
            {/* Roots */}
            {picked.root === "root-tap" && <path d="M140,164 L140,244 M140,188 L112,216 M140,198 L168,224" stroke="#e6d6b8" strokeWidth="4" strokeLinecap="round" />}
            {picked.root === "root-shallow" && <path d="M140,164 C96,178 52,184 28,188 M140,164 C184,178 228,184 252,188" stroke="#e6d6b8" strokeWidth="3" fill="none" />}
            {picked.root === "root-prop" && <path d="M140,136 C106,160 88,188 82,214 M140,136 C174,160 192,188 198,214" stroke="#806244" strokeWidth="5.5" fill="none" />}
            {picked.root === "root-pneu" && [76, 98, 182, 204].map((px) => <line key={px} x1={px} y1="142" x2={px} y2="196" stroke="#8a7052" strokeWidth="3.5" strokeLinecap="round" />)}

            {/* Stem */}
            {picked.stem === "stem-water" && <rect x="122" y="72" width="36" height="96" rx="18" fill="#4f8252" stroke="#d5e0c8" strokeWidth="1.4" />}
            {picked.stem === "stem-woody" && <rect x="131" y="64" width="18" height="104" fill="#6b5136" />}
            {picked.stem === "stem-climb" && <path d="M140,168 C118,136 164,108 134,64" stroke="#5d9458" strokeWidth="7" strokeLinecap="round" fill="none" />}
            {picked.stem === "stem-prostrate" && <ellipse cx="140" cy="154" rx="58" ry="22" fill="#4f7c54" />}

            {/* Leaves */}
            {picked.leaf === "leaf-broad" && (
              <>
                <ellipse cx="98" cy="96" rx="38" ry="18" transform="rotate(-18 98 96)" fill="#4c9157" />
                <ellipse cx="182" cy="96" rx="38" ry="18" transform="rotate(18 182 96)" fill="#4c9157" />
              </>
            )}
            {picked.leaf === "leaf-succulent" && (
              <>
                <ellipse cx="106" cy="112" rx="28" ry="14" transform="rotate(-24 106 112)" fill="#629468" stroke="#d5e0c8" />
                <ellipse cx="174" cy="112" rx="28" ry="14" transform="rotate(24 174 112)" fill="#629468" stroke="#d5e0c8" />
              </>
            )}
            {picked.leaf === "leaf-spines" && [82, 98, 114, 130].map((sy) => (
              <g key={sy} stroke="#f3e9c8" strokeWidth="1.6">
                <line x1="122" y1={sy} x2="108" y2={sy - 6} />
                <line x1="158" y1={sy} x2="172" y2={sy - 6} />
              </g>
            ))}
            {picked.leaf === "leaf-tiny" && [112, 130, 148, 168].map((lx) => (
              <circle key={lx} cx={lx} cy="142" r="6" fill="#77a66f" />
            ))}
            {/* Small Bloom Crown */}
            <circle cx="140" cy="64" r="7" fill="#f3e1b6" />
          </svg>

          <div className="mt-3 space-y-2 border-t border-botanical-sage/20 pt-3">
            <div className="flex items-center justify-between font-mono text-[0.72rem] uppercase">
              <span className="text-botanical-sage">Qualitative Fit</span>
              <span className="text-botanical-cream">{testResult.label}</span>
            </div>
            <p className="font-mono text-[0.65rem] text-botanical-sage/85">
              Educational trade-off preview — not a calibrated evolutionary fitness score.
            </p>
            {testResult.helpful.length > 0 && (
              <p className="text-[0.82rem] text-botanical-moss">
                <strong>Helpful here:</strong> {testResult.helpful.map((h) => h.label).join(", ")}
              </p>
            )}
            {testResult.risky.length > 0 && (
              <p className="text-[0.82rem] text-[#f0caa7]">
                <strong>Challenged here:</strong> {testResult.risky.map((r) => r.label).join(", ")}
              </p>
            )}
          </div>
        </div>

        {/* Trait Selectors */}
        <div className="space-y-3 lg:col-span-7">
          {SLOTS.map((slot) => (
            <div key={slot.id} className="border border-botanical-sage/20 bg-botanical-forest/55 p-3">
              <p className="font-mono text-[0.68rem] tracking-[0.14em] text-botanical-sage uppercase">
                {slot.label}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {PLANT_TRAITS.filter((t) => t.slot === slot.id).map((trait) => {
                  const active = picked[slot.id] === trait.id;
                  return (
                    <button
                      key={trait.id}
                      type="button"
                      onClick={() => {
                        setPicked((prev) => ({ ...prev, [slot.id]: trait.id }));
                        onMycoNote(`${trait.label} — Trade-off: ${trait.tradeoff}`, "curious");
                      }}
                      className={`cursor-pointer border px-2.5 py-1.5 text-[0.82rem] transition-colors ${
                        active
                          ? "border-botanical-cream bg-botanical-cream text-botanical-forest"
                          : "border-botanical-sage/28 text-botanical-moss hover:border-botanical-cream"
                      }`}
                    >
                      {trait.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleTest}
              className="inline-flex cursor-pointer items-center gap-2 border border-botanical-cream bg-botanical-cream px-4 py-2 font-mono text-[0.72rem] uppercase text-botanical-forest hover:bg-botanical-moss"
            >
              <FlaskConical className="h-3.5 w-3.5" />
              <span>Test Plant in Biome</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setSaved((prev) => [
                  {
                    id: prev.length + 1,
                    name: `Design #${prev.length + 1}`,
                    ...picked,
                  },
                  ...prev.slice(0, 3),
                ]);
                onMycoNote("Saved to your session notebook! Switch biomes to test how this exact plant handles another extreme.", "happy");
              }}
              className="inline-flex cursor-pointer items-center gap-2 border border-botanical-sage/40 px-4 py-2 font-mono text-[0.72rem] uppercase text-botanical-moss hover:border-botanical-cream"
            >
              <Bookmark className="h-3.5 w-3.5" />
              <span>Save Design</span>
            </button>
          </div>

          {saved.length > 0 && (
            <div className="flex flex-wrap gap-2 border-t border-botanical-sage/18 pt-2">
              {saved.map((sp) => (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() => setPicked({ root: sp.root, leaf: sp.leaf, stem: sp.stem, surface: sp.surface })}
                  className="cursor-pointer border border-botanical-sage/35 px-2.5 py-1 font-mono text-[0.68rem] text-botanical-moss uppercase hover:border-botanical-cream"
                >
                  Load {sp.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
