"use client";

import { useState, type CSSProperties } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { motion } from "motion/react";

const POLLINATORS = [
  { id: "bee", label: "Bumblebee", target: "blue-bell", tip: "Bees excel at tubular blue/yellow daytime blooms!" },
  { id: "butterfly", label: "Butterfly", target: "orange-flat", tip: "Butterflies prefer wide sunlit landing-pad petals!" },
  { id: "moth", label: "Night Moth", target: "pale-night", tip: "Moths seek pale fragrant blooms opening at dusk!" },
];

const FLOWERS = [
  { id: "blue-bell", label: "Bluebell Cluster", match: "bee", xPct: 23.7, yPct: 62, color: "#7ca5d9" },
  { id: "orange-flat", label: "Coneflower Pad", match: "butterfly", xPct: 50, yPct: 57, color: "#e69a5c" },
  { id: "pale-night", label: "Evening Primrose", match: "moth", xPct: 76.3, yPct: 63, color: "#f5efd6" },
];

export function PollinationGame({
  onComplete,
  onMycoNote,
}: {
  onComplete: (note: string) => void;
  onMycoNote: (note: string) => void;
}) {
  const [selectedPol, setSelectedPol] = useState("bee");
  const [pollinated, setPollinated] = useState<Set<string>>(() => new Set());
  const [seeded, setSeeded] = useState<Set<string>>(() => new Set());
  const [wrongFlower, setWrongFlower] = useState<string | null>(null);
  const [courierPos, setCourierPos] = useState<[number, number]>([14, 24]);
  const [lastTrail, setLastTrail] = useState<string | null>(null);

  const activePol = POLLINATORS.find((p) => p.id === selectedPol)!;

  const visitFlower = (f: (typeof FLOWERS)[number]) => {
    const startX = (courierPos[0] / 100) * 760;
    const startY = (courierPos[1] / 100) * 300;
    const endX = (f.xPct / 100) * 760;
    const endY = ((f.yPct - 18) / 100) * 300;
    setLastTrail(
      `M ${startX.toFixed(1)} ${startY.toFixed(1)} Q ${((startX + endX) / 2).toFixed(1)} ${(Math.min(startY, endY) - 42).toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`
    );
    setCourierPos([f.xPct, f.yPct - 19]);

    if (f.match === selectedPol) {
      setWrongFlower(null);
      const nextP = new Set(pollinated).add(f.id);
      setPollinated(nextP);
      onMycoNote(`Pollen transferred onto ${f.label}! Click "Trigger Fertilization" to develop seeds as a separate step.`);
      if (nextP.size === FLOWERS.length) {
        onComplete("All three flower guilds matched their compatible pollinators!");
      }
    } else {
      setWrongFlower(f.id);
      onMycoNote(`That flower isn't the strongest match for ${activePol.label}. Hint: ${activePol.tip}`);
    }
  };

  return (
    <div className="space-y-5 bg-transparent py-2">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-botanical-sage/25 pb-4">
        <div>
          <p className="font-mono text-[0.7rem] tracking-[0.18em] text-botanical-sage uppercase">
            04 · Help the Flowers Connect
          </p>
          <h2 className="mt-1 font-serif text-[2rem] text-botanical-cream">
            The Flower Network
          </h2>
        </div>
        <span className="font-mono text-[0.72rem] text-botanical-moss uppercase">
          Pollinated: {pollinated.size} / 3 · Seeded: {seeded.size} / 3
        </span>
      </div>

      {/* Freeflow Pollinator Picker */}
      <div className="flex flex-wrap gap-5">
        {POLLINATORS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setSelectedPol(p.id);
              setWrongFlower(null);
              onMycoNote(p.tip);
            }}
            className={`cursor-pointer border-b-2 pb-1 font-mono text-[0.74rem] tracking-[0.08em] uppercase transition-colors ${
              selectedPol === p.id
                ? "border-[#ffd166] text-[#ffd166]"
                : "border-transparent text-botanical-moss hover:text-botanical-cream"
            }`}
          >
            Guide: {p.label}
          </button>
        ))}
      </div>

      {/* Open Meadow Canvas with Unclipped Freeflow Labels */}
      <div className="relative overflow-hidden bg-[linear-gradient(180deg,#123024_0%,#173e2f_72%,#2b4a33_100%)] sm:rounded-lg">
        <div className="relative w-full" style={{ aspectRatio: "760 / 300" }}>
          <svg
            viewBox="0 0 760 300"
            className="pointer-events-none block h-full w-full"
            role="img"
            aria-label="Interactive meadow pollination game"
          >
            {/* Meadow floor curve */}
            <path d="M0,236 Q190,218 380,232 T760,226 L760,300 L0,300 Z" fill="#2c4932" />

            {/* Bold golden pollen flight trail */}
            {lastTrail && (
              <path
                d={lastTrail}
                fill="none"
                stroke="#ffd166"
                strokeWidth="3.2"
                strokeOpacity="0.85"
                strokeLinecap="round"
                className="eco-flow-pulse"
              />
            )}

            {/* Illustrated Flowers */}
            {FLOWERS.map((f) => {
              const cx = (f.xPct / 100) * 760;
              const cy = (f.yPct / 100) * 300;
              const isPol = pollinated.has(f.id);
              const isSeed = seeded.has(f.id);
              return (
                <g key={f.id}>
                  <line x1={cx} y1="242" x2={cx} y2={cy} stroke="#72ab63" strokeWidth="4.5" strokeLinecap="round" />
                  {[0, 60, 120, 180, 240, 300].map((deg) => (
                    <ellipse
                      key={deg}
                      cx={cx}
                      cy={cy - 20}
                      rx="11"
                      ry="20"
                      fill={isSeed ? "#c9b37a" : f.color}
                      transform={`rotate(${deg} ${cx} ${cy})`}
                      stroke="#102d23"
                      strokeWidth="1"
                    />
                  ))}
                  <circle cx={cx} cy={cy} r="11" fill={isPol ? "#ffd166" : "#4a3b28"} />
                  {isPol && (
                    <circle cx={cx} cy={cy} r="18" fill="none" stroke="#ffd166" strokeWidth="2.5" strokeOpacity="0.7" />
                  )}
                </g>
              );
            })}
          </svg>

          {/* Clickable Flower Hit Areas + Unclipped Freeflow Labels */}
          {FLOWERS.map((f) => {
            const isPol = pollinated.has(f.id);
            const isSeed = seeded.has(f.id);
            const isWrong = wrongFlower === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => visitFlower(f)}
                style={{ left: `${f.xPct}%`, top: `${f.yPct}%` }}
                className="group absolute h-20 w-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full focus:outline-none"
              >
                <span className="pointer-events-none absolute top-[115%] left-1/2 flex -translate-x-1/2 flex-col items-center">
                  <span
                    className="block whitespace-nowrap text-[0.84rem] font-medium text-botanical-cream transition-colors group-hover:text-white"
                    style={{ textShadow: "0 1px 4px rgba(5,16,12,0.96)" }}
                  >
                    {f.label}
                  </span>
                  <span
                    className={`block whitespace-nowrap font-mono text-[0.64rem] tracking-[0.1em] uppercase ${
                      isSeed
                        ? "text-[#ffd166]"
                        : isPol
                          ? "text-[#8de06e]"
                          : isWrong
                            ? "text-[#f59c82]"
                            : "text-botanical-sage/85"
                    }`}
                    style={{ textShadow: "0 1px 4px rgba(5,16,12,0.96)" }}
                  >
                    {isSeed ? "✓ Seeds Developing" : isPol ? "✓ Pollen Transferred" : isWrong ? "✗ Poor Match" : "Click to Visit"}
                  </span>
                </span>
              </button>
            );
          })}

          {/* Flying Pollinator Glyph + Freeflow Name ABOVE (never clipped inside circle!) */}
          <motion.div
            animate={{ left: `${courierPos[0]}%`, top: `${courierPos[1]}%` }}
            transition={{ type: "spring", stiffness: 120, damping: 16 }}
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-center"
          >
            <span
              className="mb-1 block whitespace-nowrap font-mono text-[0.68rem] font-semibold tracking-[0.1em] text-[#ffd166] uppercase"
              style={{ textShadow: "0 1px 4px rgba(5,16,12,0.96)" }}
            >
              {activePol.label}
            </span>
            <svg width="40" height="28" viewBox="0 0 40 28" className="mx-auto block">
              {selectedPol === "bee" && (
                <>
                  <ellipse cx="14" cy="9" rx="7" ry="5" fill="#f3f2e7" fillOpacity="0.82" transform="rotate(-24 14 9)" />
                  <ellipse cx="26" cy="9" rx="7" ry="5" fill="#f3f2e7" fillOpacity="0.82" transform="rotate(24 26 9)" />
                  <ellipse cx="20" cy="17" rx="10" ry="7" fill="#f2cf66" stroke="#102d23" strokeWidth="1.2" />
                  <line x1="16" y1="11" x2="16" y2="23" stroke="#102d23" strokeWidth="2.4" />
                  <line x1="22" y1="10.5" x2="22" y2="23.5" stroke="#102d23" strokeWidth="2.4" />
                </>
              )}
              {selectedPol === "butterfly" && (
                <>
                  <path d="M20,14 C12,2 2,6 6,16 C8,22 15,24 20,17 Z" fill="#ef9d52" stroke="#102d23" strokeWidth="1" />
                  <path d="M20,14 C28,2 38,6 34,16 C32,22 25,24 20,17 Z" fill="#ef9d52" stroke="#102d23" strokeWidth="1" />
                  <line x1="20" y1="8" x2="20" y2="23" stroke="#102d23" strokeWidth="2.4" strokeLinecap="round" />
                </>
              )}
              {selectedPol === "moth" && (
                <>
                  <path d="M20,13 L4,6 L9,21 L20,17 Z" fill="#e6e9ec" stroke="#102d23" strokeWidth="1" />
                  <path d="M20,13 L36,6 L31,21 L20,17 Z" fill="#e6e9ec" stroke="#102d23" strokeWidth="1" />
                  <line x1="20" y1="8" x2="20" y2="22" stroke="#4a483f" strokeWidth="2.5" strokeLinecap="round" />
                </>
              )}
            </svg>
          </motion.div>
        </div>
      </div>

      {/* Separate Fertilization / Seed-Set step */}
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          disabled={pollinated.size === 0}
          onClick={() => {
            setSeeded(new Set(pollinated));
            onMycoNote("Successful pollen-tube growth leads to fertilization and developing seeds or fruit!");
          }}
          className="inline-flex cursor-pointer items-center gap-2 border-b-2 border-botanical-cream pb-1 font-mono text-[0.74rem] text-botanical-cream uppercase hover:text-[#ffd166] hover:border-[#ffd166] disabled:opacity-40"
        >
          <CheckCircle2 className="h-4 w-4" />
          <span>Trigger Fertilization → Seeds</span>
        </button>
        {wrongFlower && (
          <span className="inline-flex items-center gap-1.5 text-[0.88rem] text-[#f5b4a2]">
            <XCircle className="h-4 w-4" />
            Try matching floral shape/time to the selected pollinator!
          </span>
        )}
      </div>

      <p className="font-mono text-[0.68rem] text-botanical-sage">
        Scientific note: A single flower visit transfers pollen externally—successful pollination and fertilization are separate processes requiring compatible stigma contact.
      </p>
    </div>
  );
}

export function DecompositionLab({
  onComplete,
  onMycoNote,
}: {
  onComplete: (note: string) => void;
  onMycoNote: (note: string) => void;
}) {
  const [stage, setStage] = useState(15);

  const label =
    stage < 30
      ? "Fresh Fallen Leaf"
      : stage < 65
        ? "Shredding by Detritivores & Fungal Hyphae"
        : "Humus-Rich Soil & Mineralization";

  return (
    <div className="space-y-5 bg-transparent py-2">
      <div className="border-b border-botanical-sage/25 pb-4">
        <p className="font-mono text-[0.7rem] tracking-[0.18em] text-botanical-sage uppercase">
          05 · Nothing in Nature Goes to Waste
        </p>
        <h2 className="mt-1 font-serif text-[2rem] text-botanical-cream">
          Cycle of Matter Lab
        </h2>
      </div>

      <div className="relative overflow-hidden bg-[#1d1711] sm:rounded-lg">
        <div className="relative w-full" style={{ aspectRatio: "760 / 260" }}>
          <svg viewBox="0 0 760 260" className="block h-full w-full" role="img" aria-label={`Leaf decomposition stage: ${label}`}>
            <rect width="760" height="86" fill="#183629" />
            <rect x="0" y="86" width="760" height="174" fill="#3a2a1e" />
            <rect x="0" y="142" width="760" height="118" fill="#291d15" />

            {/* Leaf transforming through decomposition */}
            <ellipse
              cx="380"
              cy={88 + stage * 0.45}
              rx={Math.max(18, 92 - stage * 0.58)}
              ry={Math.max(8, 24 - stage * 0.12)}
              fill={stage < 35 ? "#b57a3c" : stage < 70 ? "#6e4b2b" : "#3a291a"}
              stroke="#e6d7ba"
              strokeWidth="1.5"
              strokeOpacity={Math.max(0.2, 1 - stage / 100)}
            />

            {/* Bold Fungal hyphae network */}
            {stage >= 25 && (
              <g stroke="#f0e7d1" strokeOpacity={Math.min(0.92, (stage - 18) / 72)} strokeWidth="2.4" fill="none" strokeLinecap="round">
                <path d="M336,130 C274,152 214,170 144,198" />
                <path d="M424,130 C486,154 548,168 626,202" />
                <path d="M380,136 C374,178 362,208 344,244" />
              </g>
            )}

            {/* Earthworm shredding */}
            <path d="M190,158 Q216,144 242,160 T296,156" stroke="#df9984" strokeWidth="6.5" strokeLinecap="round" fill="none" />

            {/* Bold rising nutrient-return curves at humus stage */}
            {stage >= 70 &&
              [170, 310, 455, 595].map((nx, i) => (
                <path
                  key={i}
                  d={`M ${nx} 214 Q ${nx + (i % 2 === 0 ? -18 : 18)} 150 ${nx} 88`}
                  fill="none"
                  stroke="#8de06e"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  className="eco-flow-pulse"
                />
              ))}
          </svg>

          {/* Crisp Freeflow Zone Labels */}
          <span
            className="pointer-events-none absolute top-3 left-4 font-mono text-[0.66rem] tracking-[0.12em] text-botanical-moss uppercase"
            style={{ textShadow: "0 1px 4px rgba(5,16,12,0.9)" }}
          >
            {label}
          </span>
          {stage >= 25 && (
            <span
              className="pointer-events-none absolute bottom-[26%] right-[14%] font-mono text-[0.65rem] text-[#f0e7d1]"
              style={{ textShadow: "0 1px 4px rgba(5,16,12,0.95)" }}
            >
              Fungal Hyphae
            </span>
          )}
          <span
            className="pointer-events-none absolute bottom-[30%] left-[21%] font-mono text-[0.65rem] text-[#f0b4a2]"
            style={{ textShadow: "0 1px 4px rgba(5,16,12,0.95)" }}
          >
            Earthworm
          </span>
          {stage >= 70 && (
            <span
              className="pointer-events-none absolute top-[18%] right-5 font-mono text-[0.66rem] font-semibold text-[#8de06e]"
              style={{ textShadow: "0 1px 4px rgba(5,16,12,0.95)" }}
            >
              ↑ Nutrients Available to Roots
            </span>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between font-mono text-[0.72rem] text-botanical-moss uppercase">
          <label htmlFor="decomp-slider">Simplified Time-Lapse (Fresh Leaf → Humus)</label>
          <span>{stage}%</span>
        </div>
        <input
          id="decomp-slider"
          type="range"
          min={0}
          max={100}
          value={stage}
          onChange={(e) => {
            const v = Number(e.target.value);
            setStage(v);
            if (v >= 90) {
              onComplete("You traced leaf litter through detritivores, fungal hyphae, and soil mineralization!");
            } else if (v >= 45 && v < 52) {
              onMycoNote("Fungi secrete extracellular enzymes to dismantle tough lignin and cellulose inside fallen litter!");
            }
          }}
          className="leaf-range"
          style={{ "--slider-pct": `${stage}%` } as CSSProperties}
        />
      </div>

      <p className="font-mono text-[0.68rem] text-botanical-sage">
        Simplified educational sequence (not a fixed universal timescale): dead organic matter undergoes multi-stage biological and chemical transformation before nutrients become plant-available.
      </p>
    </div>
  );
}