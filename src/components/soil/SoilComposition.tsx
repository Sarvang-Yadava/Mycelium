"use client";

import { useState } from "react";
import { SOIL_COMPONENTS, type SoilComponentItem } from "@/data/soilExplorer";
import { ContentTag } from "@/components/ui/ContentTag";
import {
  AnimatedArrow,
  FloatingAnnotation,
  MobileExpandableStage,
  ScientificCallout,
} from "@/components/science";

type MoistureState = "dry" | "field" | "waterlogged";

const MOISTURE_META: Record<
  MoistureState,
  { label: string; waterAlpha: number; poreNote: string; airArrows: boolean }
> = {
  dry: {
    label: "Dry Soil",
    waterAlpha: 0.2,
    poreNote: "Wide open air spaces; thin tightly bound water films resist root pull.",
    airArrows: true,
  },
  field: {
    label: "Field Capacity (Balanced)",
    waterAlpha: 0.72,
    poreNote: "Optimal mix: water films bridge grains while large pores keep oxygen moving.",
    airArrows: true,
  },
  waterlogged: {
    label: "Waterlogged",
    waterAlpha: 0.96,
    poreNote: "Excess rain fills pores, driving out oxygen needed for root respiration.",
    airArrows: false,
  },
};

interface SoilCompositionProps {
  onReactMyco?: (line: string) => void;
  onOpenAtlasTopic?: (topicId: string) => void;
}

export function SoilComposition({
  onReactMyco,
  onOpenAtlasTopic,
}: SoilCompositionProps) {
  const [selectedId, setSelectedId] = useState<SoilComponentItem["id"]>("mineral");
  const [moisture, setMoisture] = useState<MoistureState>("field");
  const active =
    SOIL_COMPONENTS.find((c) => c.id === selectedId) ?? SOIL_COMPONENTS[0];
  const m = MOISTURE_META[moisture];

  const handleSelect = (item: SoilComponentItem) => {
    setSelectedId(item.id);
    onReactMyco?.(item.mycoLine);
  };

  return (
    <div className="space-y-6 bg-transparent py-2">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-botanical-sage/25 pb-4">
        <div>
          <ContentTag type="SCIENCE" tone="dark" />
          <h4 className="text-section-title mt-2 font-serif text-botanical-cream">
            Soil Composition Microstructure
          </h4>
        </div>

        {/* Moisture State Toggle — shows Water & Air trading pore space! */}
        <div className="flex flex-wrap items-center gap-3">
          {(Object.keys(MOISTURE_META) as MoistureState[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setMoisture(k)}
              className={`cursor-pointer border-b-2 pb-0.5 font-mono text-[0.68rem] uppercase transition-colors ${
                moisture === k
                  ? "border-[#79d4ee] text-[#79d4ee]"
                  : "border-transparent text-botanical-sage hover:text-botanical-cream"
              }`}
            >
              {MOISTURE_META[k].label}
            </button>
          ))}
        </div>
      </div>

      {/* Freeflow Component Selector Tabs */}
      <div
        role="tablist"
        aria-label="Soil composition components"
        className="flex flex-wrap gap-x-6 gap-y-2"
      >
        {SOIL_COMPONENTS.map((item) => {
          const isSelected = item.id === selectedId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelect(item)}
              className={`inline-flex cursor-pointer items-center gap-2 border-b-2 pb-1 text-[0.92rem] transition-colors ${
                isSelected
                  ? "border-botanical-cream font-medium text-botanical-cream"
                  : "border-transparent text-botanical-moss/75 hover:text-botanical-cream"
              }`}
            >
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Textured Soil Pore Microstructure Cross-Section */}
      <MobileExpandableStage title="Soil Composition Microstructure" tone="dark">
      <div className="relative overflow-x-auto bg-[linear-gradient(180deg,#1a1c17_0%,#141612_100%)] sm:rounded-lg">
        <div
          className="relative mx-auto min-w-[640px]"
          style={{ aspectRatio: "820 / 340" }}
        >
          <svg
            viewBox="0 0 820 340"
            className="pointer-events-none block h-full w-full"
            role="img"
            aria-label={`Microscopic soil pore space showing mineral sand, silt, and clay particles coated with organic humus, water films, and air pockets under ${m.label}`}
          >
            {/* Background pore cavity (AIR or WATER depending on moisture state) */}
            <rect
              width="820"
              height="340"
              fill={moisture === "waterlogged" ? "#1f5363" : "#15231e"}
              style={{ transition: "fill 500ms ease" }}
            />

            {/* Capillary Water Films bridging grain necks */}
            <g
              opacity={selectedId === "water" ? 1 : m.waterAlpha * 0.72}
              style={{ transition: "opacity 450ms ease" }}
            >
              <ellipse cx="215" cy="175" rx="140" ry="118" fill="#3a8ba6" fillOpacity="0.34" />
              <ellipse cx="445" cy="162" rx="92" ry="82" fill="#3a8ba6" fillOpacity="0.36" />
              <path
                d="M 284 148 Q 346 164 388 148 Q 354 198 286 208 Z"
                fill="#59b4cf"
                fillOpacity={m.waterAlpha * 0.78}
              />
              <path
                d="M 500 184 Q 560 202 608 184 Q 570 238 506 232 Z"
                fill="#59b4cf"
                fillOpacity={m.waterAlpha * 0.78}
              />
            </g>

            {/* Open Air Pocket Highlight */}
            {m.airArrows && (
              <g
                opacity={selectedId === "air" ? 1 : 0.6}
                style={{ transition: "opacity 350ms ease" }}
              >
                <AnimatedArrow
                  id="sc-air-1"
                  d="M 326 296 Q 342 204 358 64"
                  color="#dce6d4"
                  strokeWidth={selectedId === "air" ? 3.2 : 2}
                  dashed
                  flowPulse
                  label="O₂ ↓ / CO₂ ↑"
                  labelX={348}
                  labelY={48}
                />
                <AnimatedArrow
                  id="sc-air-2"
                  d="M 650 282 Q 664 176 628 72"
                  color="#dce6d4"
                  strokeWidth={selectedId === "air" ? 3 : 1.8}
                  dashed
                  flowPulse={selectedId === "air"}
                />
              </g>
            )}

            {/* MINERAL PARTICLES: Large Sand Grain, Angular Silt, Stacked Clay Platelets */}
            <g
              opacity={selectedId === "mineral" ? 1 : 0.62}
              style={{ transition: "opacity 350ms ease" }}
            >
              {/* Sand grain (coarse rounded-angular quartz) */}
              <path
                d="M 96 184 C 84 114 148 64 226 78 C 294 92 316 154 294 218 C 272 282 184 296 130 256 C 102 234 102 212 96 184 Z"
                fill="#8e795e"
                stroke={selectedId === "mineral" ? "#f3f2e7" : "#cbb796"}
                strokeWidth={selectedId === "mineral" ? "3" : "1.5"}
              />
              {/* Silt particle (mid angular grain) */}
              <path
                d="M 384 128 L 444 92 L 502 128 L 496 200 L 426 226 L 378 182 Z"
                fill="#9e8b70"
                stroke={selectedId === "mineral" ? "#f3f2e7" : "#cbb796"}
                strokeWidth={selectedId === "mineral" ? "2.6" : "1.4"}
              />
              {/* Clay stacked flat platelets */}
              {[0, 12, 24, 36, 48].map((dy, i) => (
                <rect
                  key={i}
                  x={598 + (i % 2) * 8}
                  y={162 + dy}
                  width="112"
                  height="8"
                  rx="3"
                  fill="#7c664e"
                  stroke={selectedId === "mineral" ? "#f3f2e7" : "#cbb796"}
                  strokeWidth="1"
                />
              ))}
              {/* Grain labels inside SVG */}
              <g fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fill="#f3f2e7" textAnchor="middle">
                <text x="196" y="176">SAND</text>
                <text x="196" y="191" fontSize="8.5" opacity="0.8">2.0–0.05 mm</text>
                <text x="442" y="160">SILT</text>
                <text x="442" y="174" fontSize="8.5" opacity="0.8">0.05–0.002 mm</text>
                <text x="658" y="148">CLAY PLATELETS</text>
              </g>
            </g>

            {/* ORGANIC MATTER & HUMUS Fibrous Coating */}
            <g
              opacity={selectedId === "organic" ? 1 : 0.7}
              style={{ transition: "opacity 350ms ease" }}
            >
              <path
                d="M 102 222 C 128 282 228 308 288 260"
                stroke={selectedId === "organic" ? "#9bd182" : "#5e7a4f"}
                strokeWidth={selectedId === "organic" ? "11" : "7"}
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M 404 218 C 446 254 510 250 538 228"
                stroke={selectedId === "organic" ? "#9bd182" : "#4a633e"}
                strokeWidth={selectedId === "organic" ? "9" : "6"}
                strokeLinecap="round"
                fill="none"
              />
              {/* Tiny fungal binding threads */}
              <path
                d="M 284 256 C 328 248 366 238 408 220 M 506 234 C 546 256 588 258 614 234"
                stroke="#e8dec8"
                strokeWidth="1.8"
                strokeDasharray="4 4"
                fill="none"
              />
            </g>
          </svg>

          {/* Dynamic Inline Annotation tied to Active Component */}
          <FloatingAnnotation
            key={`${selectedId}-${moisture}`}
            visible
            xPct={
              selectedId === "mineral"
                ? 24
                : selectedId === "organic"
                  ? 32
                  : selectedId === "water"
                    ? 56
                    : 43
            }
            yPct={
              selectedId === "mineral"
                ? 18
                : selectedId === "organic"
                  ? 84
                  : selectedId === "water"
                    ? 74
                    : 26
            }
            step={active.typicalRange}
            label={active.label}
            detail={selectedId === "water" || selectedId === "air" ? m.poreNote : undefined}
            accent={active.accent}
          />
        </div>
      </div>
      </MobileExpandableStage>

      {/* Scientific Callout */}
      <div className="grid gap-5 border-t border-botanical-sage/22 pt-4 md:grid-cols-12">
        <div className="md:col-span-6">
          <ScientificCallout
            kind="structure"
            tone="dark"
            tag={active.typicalRange}
            label={active.label}
            explanation={active.summary}
            topicId={active.topicId}
            onOpenTopic={onOpenAtlasTopic}
          />
        </div>
        <div className="space-y-2 md:col-span-6">
          <p className="font-mono text-[0.66rem] tracking-[0.16em] text-botanical-sage uppercase">
            Why It Matters for Roots
          </p>
          <p className="text-[0.94rem] leading-relaxed text-botanical-cream/92">
            {active.plantRole}
          </p>
          <p className="text-[0.86rem] leading-relaxed text-botanical-moss/85">
            {active.detail}
          </p>
        </div>
      </div>
    </div>
  );
}