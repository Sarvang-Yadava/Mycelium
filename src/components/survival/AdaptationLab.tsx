"use client";

import { useState } from "react";
import { Eye, Layers } from "lucide-react";
import type { MycoExpression } from "@/components/visuals/MycoCompanion";
import {
  ConnectedNode,
  FloatingAnnotation,
  ScientificCallout,
} from "@/components/science";

interface LabSpecimen {
  id: "cactus" | "mangrove" | "epiphyte" | "cushion";
  name: string;
  sciName: string;
  biome: string;
  topicId: string;
  parts: {
    id: string;
    label: string;
    functionNote: string;
    tradeoff: string;
    xPct: number;
    yPct: number;
  }[];
}

const SPECIMENS: LabSpecimen[] = [
  {
    id: "cactus",
    name: "Saguaro Cactus",
    sciName: "Carnegiea gigantea",
    biome: "Desert",
    topicId: "deserts",
    parts: [
      { id: "stem", label: "Pleated Stem", functionNote: "Expands like an accordion to bank water after pulse rain and performs CAM photosynthesis.", tradeoff: "Water-rich tissues can suffer freeze damage in harsh winters.", xPct: 50, yPct: 48 },
      { id: "spines", label: "Spines", functionNote: "Modified leaves that shade epidermis, calm drying wind, and deter thirsty herbivores.", tradeoff: "Cannot harvest light like broad flat leaf blades.", xPct: 36, yPct: 36 },
      { id: "wax", label: "Waxy Cuticle", functionNote: "Thick hydrophobic seal curbing evaporative water loss under intense desert heat.", tradeoff: "Requires extra carbon investment to synthesize protective lipids.", xPct: 64, yPct: 34 },
      { id: "roots", label: "Shallow Roots", functionNote: "Fan horizontally across a wide radius to intercept fleeting desert rain showers.", tradeoff: "Less access to deep groundwater during multi-year drought.", xPct: 50, yPct: 86 },
    ],
  },
  {
    id: "mangrove",
    name: "Red Mangrove",
    sciName: "Rhizophora mangle",
    biome: "Mangrove Coast",
    topicId: "mangrove-ecosystems",
    parts: [
      { id: "prop", label: "Arching Prop Roots", functionNote: "Brace soft tidal mud against waves while admitting O₂ through bark lenticels.", tradeoff: "Heavy mechanical root mass demands ongoing carbon supply.", xPct: 50, yPct: 70 },
      { id: "exclusion", label: "Salt Exclusion", functionNote: "Root membranes filter out much dissolved sea salt before xylem entry.", tradeoff: "Slows water uptake compared to freshwater roots.", xPct: 32, yPct: 85 },
      { id: "propagule", label: "Viviparous Propagule", functionNote: "Pre-germinates on the parent branch before drifting to new mudflats.", tradeoff: "Smaller offspring count than wind-dispersed dust seeds.", xPct: 68, yPct: 45 },
      { id: "leaf", label: "Thick Waxy Leaf", functionNote: "Limits evaporative water loss under osmotic coastal salt stress.", tradeoff: "Lower gas-exchange rate per unit area than thin shade leaves.", xPct: 46, yPct: 24 },
    ],
  },
  {
    id: "epiphyte",
    name: "Canopy Epiphyte",
    sciName: "Bromeliaceae / Orchidaceae habit",
    biome: "Rainforest",
    topicId: "forests",
    parts: [
      { id: "hold", label: "Anchor Roots", functionNote: "Grip mossy bark crevices high in sunlit branches without harming the host tree.", tradeoff: "No direct access to deep ground soil moisture.", xPct: 50, yPct: 70 },
      { id: "tank", label: "Water Rosette", functionNote: "Overlapping leaf bases catch rain and litter nutrients in many bromeliads.", tradeoff: "Dries quickly if canopy humidity drops.", xPct: 50, yPct: 42 },
      { id: "leaf", label: "Curved Blades", functionNote: "Funnel rainfall inward and intercept dappled canopy light beams.", tradeoff: "Exposed high above ground to gusts and midday drying.", xPct: 32, yPct: 28 },
    ],
  },
  {
    id: "cushion",
    name: "Moss Campion",
    sciName: "Silene acaulis",
    biome: "Arctic Tundra",
    topicId: "arctic-tundra",
    parts: [
      { id: "dome", label: "Compact Dome", functionNote: "Deflects icy winds and warms trapped air inside its leafy hemisphere.", tradeoff: "Slow vertical growth is easily overtopped in warmer climates.", xPct: 50, yPct: 56 },
      { id: "bloom", label: "Rapid Blooms", functionNote: "Uses pre-formed buds to flower swiftly during fleeting arctic summer light.", tradeoff: "Very short pollination window if summer storms linger.", xPct: 38, yPct: 42 },
      { id: "root", label: "Scree Root", functionNote: "Anchors tightly inside rocky alpine pockets resisting freeze-thaw heaving.", tradeoff: "Grows slowly in cold nutrient-poor substrate.", xPct: 50, yPct: 86 },
    ],
  },
];

interface AdaptationLabProps {
  onMycoNote: (note: string, expression?: MycoExpression) => void;
  onOpenTopic: (topicId: string) => void;
}

export function AdaptationLab({ onMycoNote, onOpenTopic }: AdaptationLabProps) {
  const [specIdx, setSpecIdx] = useState(0);
  const [adaptationView, setAdaptationView] = useState(true);
  const [partIdx, setPartIdx] = useState(0);

  const spec = SPECIMENS[specIdx];
  const part = spec.parts[partIdx] ?? spec.parts[0];

  return (
    <div className="space-y-6 bg-transparent py-2">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-botanical-sage/25 pb-4">
        <div>
          <p className="font-mono text-[0.7rem] tracking-[0.18em] text-botanical-sage uppercase">
            Stage 03 · Why Does This Plant Survive?
          </p>
          <h3 className="mt-1 font-serif text-[2rem] text-botanical-cream">
            Plant Adaptation Lab
          </h3>
        </div>

        <button
          type="button"
          onClick={() => setAdaptationView((v) => !v)}
          className={`inline-flex cursor-pointer items-center gap-2 border-b-2 pb-1 font-mono text-[0.72rem] uppercase transition-colors ${
            adaptationView
              ? "border-[#ffd166] text-[#ffd166]"
              : "border-transparent text-botanical-moss hover:text-botanical-cream"
          }`}
        >
          {adaptationView ? <Layers className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
          <span>{adaptationView ? "Adaptation Pins On" : "Normal Specimen View"}</span>
        </button>
      </div>

      {/* Freeflow Specimen Selector */}
      <div className="flex flex-wrap gap-x-6 gap-y-2">
        {SPECIMENS.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => {
              setSpecIdx(idx);
              setPartIdx(0);
              onMycoNote(`Inspecting ${s.name} (${s.biome}). Toggle Adaptation Pins to examine each trait and trade-off!`, "curious");
            }}
            className={`cursor-pointer border-b-2 pb-0.5 font-mono text-[0.72rem] uppercase transition-colors ${
              idx === specIdx
                ? "border-botanical-cream text-botanical-cream"
                : "border-transparent text-botanical-sage hover:text-botanical-cream"
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>

      {/* Detailed Illustrated Specimen Canvas + Cause-and-Effect Trade-off Callout */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
        <div className="relative overflow-hidden bg-[#102c22] sm:rounded-lg lg:col-span-6">
          <div className="relative w-full" style={{ aspectRatio: "400 / 280" }}>
            <svg
              viewBox="0 0 400 280"
              className="pointer-events-none block h-full w-full"
              role="img"
              aria-label={`Detailed botanical illustration of ${spec.name}`}
            >
              {/* Biome Substrate */}
              <rect
                x="0"
                y="212"
                width="400"
                height="68"
                fill={
                  spec.id === "mangrove"
                    ? "#265254"
                    : spec.id === "cactus"
                      ? "#6d502e"
                      : spec.id === "epiphyte"
                        ? "#162d20"
                        : "#3a453f"
                }
              />

              {/* SAGUARO CACTUS (pleated vertical ribs + spines + shallow wide root fan) */}
              {spec.id === "cactus" && (
                <>
                  <path
                    d="M178,214 L178,68 C178,48 222,48 222,68 L222,214 Z"
                    fill="#4b7d4b"
                    stroke={adaptationView && part.id === "wax" ? "#ffd166" : "#c7dbb8"}
                    strokeWidth={adaptationView && part.id === "wax" ? "4" : "1.5"}
                  />
                  {/* Left & right sculpted arms */}
                  <path d="M178,144 L148,144 Q136,144 136,128 L136,92 Q136,80 148,80 Q158,80 158,92 L158,124 L178,124" fill="#4b7d4b" stroke="#2c4b2b" strokeWidth="1.2" />
                  <path d="M222,130 L250,130 Q262,130 262,114 L262,86 Q262,76 251,76 Q241,76 241,86 L241,110 L222,110" fill="#4b7d4b" stroke="#2c4b2b" strokeWidth="1.2" />
                  {/* Longitudinal accordion pleats */}
                  {[188, 200, 212].map((rx) => (
                    <line key={rx} x1={rx} y1="60" x2={rx} y2="210" stroke="#76ad6e" strokeWidth="1.4" opacity="0.65" />
                  ))}
                  {/* Spine tufts */}
                  {[82, 108, 134, 160, 186].map((sy) => (
                    <g key={sy} stroke="#f3ebd8" strokeWidth="1.2">
                      <line x1="178" y1={sy} x2="171" y2={sy - 3} />
                      <line x1="222" y1={sy} x2="229" y2={sy - 3} />
                    </g>
                  ))}
                  {/* Wide shallow root web */}
                  <path
                    d="M200,214 C146,232 92,238 42,240 M200,214 C252,232 308,240 358,242 M200,214 C180,242 152,256 122,262 M200,214 C222,244 252,258 286,262"
                    stroke="#e6d6b8"
                    strokeWidth={adaptationView && part.id === "roots" ? "4.2" : "2.4"}
                    fill="none"
                    strokeLinecap="round"
                  />
                </>
              )}

              {/* RED MANGROVE (leaf crown + viviparous propagule + prop-root lattice with lenticels) */}
              {spec.id === "mangrove" && (
                <>
                  <path d="M0,212 Q100,204 200,212 T400,212" stroke="#bfe5e3" strokeOpacity="0.55" strokeWidth="2.2" fill="none" />
                  <path d="M188,162 L188,76 L212,76 L212,162 Z" fill="#5e4933" />
                  {/* Prop roots with pale lenticel breathing pores */}
                  <g stroke={adaptationView && part.id === "prop" ? "#ffd166" : "#7a5e40"} strokeLinecap="round" fill="none">
                    <path d="M190,140 C138,176 112,216 102,256" strokeWidth="7" />
                    <path d="M198,144 C174,182 166,218 160,256" strokeWidth="6.5" />
                    <path d="M206,144 C226,182 234,218 240,256" strokeWidth="6.5" />
                    <path d="M214,140 C264,174 290,214 300,256" strokeWidth="7" />
                  </g>
                  {[152, 178, 198].map((ly, i) => (
                    <circle key={i} cx={170 - i * 16} cy={ly} r="2.2" fill="#f3f2e7" opacity="0.85" />
                  ))}
                  {/* Leafy crown */}
                  <path d="M108,82 C122,36 276,28 294,80 C262,110 138,112 108,82 Z" fill="#3a7554" stroke="#8de06e" strokeWidth="1" />
                  {/* Viviparous propagule */}
                  <path d="M270,94 L274,142" stroke="#a6c97a" strokeWidth="6" strokeLinecap="round" />
                  <circle cx="270" cy="96" r="4" fill="#c9b27a" />
                </>
              )}

              {/* CANOPY EPIPHYTE (mossy bark branch + clinging roots + bromeliad water tank) */}
              {spec.id === "epiphyte" && (
                <>
                  <path d="M28,204 Q200,188 372,196" stroke="#3d2e22" strokeWidth="26" strokeLinecap="round" fill="none" />
                  <path d="M36,192 Q200,178 364,184" stroke="#4f7c4e" strokeWidth="6" strokeOpacity="0.6" strokeLinecap="round" fill="none" />
                  {/* Clinging anchor roots */}
                  <path d="M196,178 C176,194 164,202 146,204 M204,178 C222,194 240,202 258,204" stroke="#dfd2b8" strokeWidth="3" strokeLinecap="round" fill="none" />
                  {/* Curved overlapping bromeliad rosette blades */}
                  <path d="M200,178 C134,132 108,92 118,62 C164,76 184,122 200,152 C216,122 236,76 282,62 C292,92 266,132 200,178 Z" fill="#4f9456" stroke="#c7dbb8" strokeWidth="1.2" />
                  <path d="M200,164 C162,110 184,56 200,44 C216,56 238,110 200,164 Z" fill="#77b86d" />
                  {/* Rainwater tank pool glistening inside rosette cup */}
                  <ellipse cx="200" cy="120" rx="22" ry="9" fill="#63bad6" fillOpacity="0.72" stroke="#bfe8f5" strokeWidth="1" />
                </>
              )}

              {/* MOSS CAMPION (dense cushion dome + pink blossoms + deep rocky scree root) */}
              {spec.id === "cushion" && (
                <>
                  <path d="M126,214 L152,202 L198,218 L244,202 L274,218" stroke="#6d7870" strokeWidth="3" fill="none" />
                  <path d="M200,206 C198,232 194,250 186,270 M200,224 C218,238 232,248 244,264" stroke="#d5c7ab" strokeWidth="3.8" strokeLinecap="round" fill="none" />
                  <ellipse cx="200" cy="178" rx="98" ry="52" fill="#46734b" stroke="#c7dbb8" strokeWidth="1.4" />
                  <ellipse cx="200" cy="172" rx="84" ry="42" fill="#578a5b" opacity="0.55" />
                  {[142, 166, 190, 214, 238, 156, 202, 226, 178].map((bx, i) => (
                    <g key={i}>
                      <circle cx={bx} cy={146 + (i % 3) * 18} r="5.5" fill="#ebb2c4" stroke="#7d4a5e" strokeWidth="0.9" />
                      <circle cx={bx} cy={146 + (i % 3) * 18} r="1.8" fill="#ffd166" />
                    </g>
                  ))}
                </>
              )}
            </svg>

            {/* Unclipped Freeflow Adaptation Pins */}
            {adaptationView &&
              spec.parts.map((p, i) => (
                <ConnectedNode
                  key={p.id}
                  id={p.id}
                  label={p.label}
                  xPct={p.xPct}
                  yPct={p.yPct}
                  color={i === partIdx ? "#ffd166" : "#8de06e"}
                  active={i === partIdx}
                  tone="dark"
                  onSelect={() => {
                    setPartIdx(i);
                    onMycoNote(`${p.label}: ${p.functionNote}`, "happy");
                  }}
                />
              ))}

            <FloatingAnnotation
              key={`${spec.id}-${part.id}`}
              visible={adaptationView}
              xPct={50}
              yPct={14}
              step={spec.biome}
              label={part.label}
              accent="#ffd166"
            />
          </div>
        </div>

        {/* Integrated Cause-and-Effect Scientific Callout */}
        <div className="space-y-5 lg:col-span-6">
          <ScientificCallout
            kind="cause-effect"
            tone="dark"
            tag={`${spec.biome} · ${spec.sciName}`}
            label={part.label}
            explanation={part.functionNote}
            topicId={spec.topicId}
            onOpenTopic={onOpenTopic}
            className="max-w-none"
          />

          <p className="border-l-2 border-[#e6a772]/65 pl-3.5 text-[0.92rem] leading-relaxed text-botanical-moss/92">
            <strong className="font-medium text-[#e6a772]">Evolutionary Trade-off:</strong>{" "}
            {part.tradeoff}
          </p>

          <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
            {spec.parts.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setPartIdx(i);
                  setAdaptationView(true);
                  onMycoNote(`${p.label}: ${p.functionNote}`, "curious");
                }}
                className={`cursor-pointer border-b-2 pb-0.5 font-mono text-[0.7rem] uppercase transition-colors ${
                  i === partIdx
                    ? "border-[#ffd166] text-[#ffd166]"
                    : "border-transparent text-botanical-sage hover:text-botanical-cream"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}