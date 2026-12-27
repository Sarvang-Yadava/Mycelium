"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronRight, ZoomIn } from "lucide-react";
import { LEAF_ANATOMY_PARTS, type LeafAnatomyPart } from "@/data/livingLeafLab";

type ZoomLevel = "leaf" | "tissue" | "cell" | "chloroplast";

const ZOOM_STEPS: { id: ZoomLevel; label: string; scaleNote: string }[] = [
  { id: "leaf", label: "Leaf", scaleNote: "~5–12 cm blade" },
  { id: "tissue", label: "Tissue", scaleNote: "~150–300 μm thick" },
  { id: "cell", label: "Cell", scaleNote: "~40–80 μm tall" },
  { id: "chloroplast", label: "Chloroplast", scaleNote: "~4–7 μm wide" },
];

interface LeafAnatomyExplorerProps {
  discoveredIds: Set<string>;
  onDiscoverPart: (part: LeafAnatomyPart) => void;
  onJumpToStage: (stage: "stomata" | "chloroplast") => void;
  onOpenTopic: (topicId: string) => void;
}

export function LeafAnatomyExplorer({
  discoveredIds,
  onDiscoverPart,
  onJumpToStage,
  onOpenTopic,
}: LeafAnatomyExplorerProps) {
  const [zoom, setZoom] = useState<ZoomLevel>("tissue");
  const [selectedId, setSelectedId] = useState<string>("palisade");

  const activePart =
    LEAF_ANATOMY_PARTS.find((p) => p.id === selectedId) ?? LEAF_ANATOMY_PARTS[2];

  const handleSelect = (id: string) => {
    setSelectedId(id);
    const found = LEAF_ANATOMY_PARTS.find((p) => p.id === id);
    if (found) onDiscoverPart(found);
  };

  const isSelected = (id: string) => selectedId === id;

  return (
    <div className="space-y-5 bg-[#0e261e] p-5 sm:p-6">
      {/* Zoom Breadcrumb Path */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-botanical-sage/20 pb-4">
        <div>
          <p className="font-mono text-[0.7rem] tracking-[0.18em] text-botanical-sage uppercase">
            Stage 02 · Interactive Cutaway &amp; Zoom
          </p>
          <h3 className="mt-1 font-serif text-[1.85rem] font-light text-botanical-cream">
            Inside the Living Leaf
          </h3>
        </div>

        <nav aria-label="Leaf magnification levels" className="flex flex-wrap items-center gap-1">
          {ZOOM_STEPS.map((step, i) => (
            <div key={step.id} className="inline-flex items-center">
              <button
                type="button"
                onClick={() => setZoom(step.id)}
                className={`cursor-pointer border px-2.5 py-1 font-mono text-[0.7rem] tracking-[0.1em] uppercase transition-colors ${
                  zoom === step.id
                    ? "border-botanical-cream bg-botanical-cream text-botanical-forest"
                    : "border-botanical-sage/30 text-botanical-moss hover:border-botanical-moss hover:bg-botanical-canopy"
                }`}
              >
                {step.label}
              </button>
              {i < ZOOM_STEPS.length - 1 && (
                <ChevronRight className="mx-0.5 h-3.5 w-3.5 text-botanical-sage/60" />
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* Magnification Stage */}
      <div className="relative overflow-hidden border border-botanical-sage/22 bg-[#123025]">
        <div className="flex items-center justify-between border-b border-botanical-sage/18 bg-botanical-forest/80 px-4 py-2 font-mono text-[0.7rem] text-botanical-moss/88">
          <span className="inline-flex items-center gap-1.5 uppercase tracking-[0.12em]">
            <ZoomIn className="h-3.5 w-3.5 text-botanical-sage" />
            Scale: {ZOOM_STEPS.find((s) => s.id === zoom)?.label}
          </span>
          <span className="normal-case text-botanical-sage">
            {ZOOM_STEPS.find((s) => s.id === zoom)?.scaleNote}
          </span>
        </div>

        {/* LEAF VIEW */}
        {zoom === "leaf" && (
          <div className="grid gap-5 p-6 sm:grid-cols-12 sm:items-center">
            <div className="sm:col-span-7">
              <svg viewBox="0 0 420 230" className="w-full" role="img" aria-label="Whole leaf blade with clickable cross-section box">
                <path
                  d="M42,188 C75,85 182,28 368,26 C355,108 292,190 165,204 C105,210 66,200 42,188 Z"
                  fill="#2f6646"
                  stroke="#d5e0c8"
                  strokeWidth="1.6"
                />
                <path d="M42,188 Q195,126 355,40" stroke="#f3f2e7" strokeWidth="2.8" fill="none" />
                <path d="M126,154 Q170,104 226,64 M186,128 Q242,146 286,144 M242,102 Q278,62 322,42" stroke="#d5e0c8" strokeOpacity="0.65" strokeWidth="1.5" fill="none" />
                <rect
                  x="166"
                  y="108"
                  width="64"
                  height="42"
                  fill="#f3f2e7"
                  fillOpacity="0.18"
                  stroke="#f3f2e7"
                  strokeDasharray="4 3"
                  strokeWidth="1.6"
                />
                <text x="198" y="168" textAnchor="middle" fill="#f3f2e7" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                  SLICE SECTION
                </text>
              </svg>
            </div>
            <div className="space-y-3 sm:col-span-5">
              <p className="font-serif text-xl text-botanical-cream">Broad Solar Collector</p>
              <p className="text-[0.95rem] leading-relaxed text-botanical-moss/90">
                A flat blade maximizes light interception while keeping internal diffusion paths from stomata to mesophyll cells extremely short.
              </p>
              <button
                type="button"
                onClick={() => setZoom("tissue")}
                className="inline-flex cursor-pointer items-center gap-2 border border-botanical-cream bg-botanical-cream px-4 py-2 font-mono text-[0.72rem] tracking-[0.14em] text-botanical-forest uppercase hover:bg-botanical-moss"
              >
                <span>Zoom Into Tissue Cutaway</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* TISSUE CUTAWAY VIEW — 11 Clickable Anatomical Structures */}
        {zoom === "tissue" && (
          <svg
            viewBox="0 0 760 400"
            className="block h-auto w-full"
            role="img"
            aria-label="Interactive cross-section diagram of leaf anatomy"
          >
            {/* Waxy Cuticle */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Inspect Waxy Cuticle"
              onClick={() => handleSelect("cuticle")}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleSelect("cuticle")}
              className="cursor-pointer focus:outline-none"
            >
              <rect
                x="40"
                y="26"
                width="680"
                height="16"
                fill="#c7d8b9"
                fillOpacity={isSelected("cuticle") ? "0.95" : "0.6"}
                stroke={isSelected("cuticle") ? "#f3f2e7" : "#477653"}
                strokeWidth={isSelected("cuticle") ? "2.4" : "1"}
              />
              <text x="58" y="38" fill="#102d23" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
                CUTICLE
              </text>
            </g>

            {/* Upper Epidermis */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Inspect Upper Epidermis"
              onClick={() => handleSelect("upper-epidermis")}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleSelect("upper-epidermis")}
              className="cursor-pointer focus:outline-none"
            >
              {Array.from({ length: 10 }).map((_, i) => (
                <rect
                  key={`ue-${i}`}
                  x={40 + i * 68}
                  y="42"
                  width="68"
                  height="38"
                  fill="#d5e0c8"
                  fillOpacity={isSelected("upper-epidermis") ? "0.52" : "0.26"}
                  stroke={isSelected("upper-epidermis") ? "#f3f2e7" : "#8ba77a"}
                  strokeWidth={isSelected("upper-epidermis") ? "2" : "1"}
                />
              ))}
              <text x="54" y="65" fill="#f3f2e7" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                UPPER EPIDERMIS
              </text>
            </g>

            {/* Palisade Mesophyll */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Inspect Palisade Mesophyll"
              onClick={() => handleSelect("palisade")}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleSelect("palisade")}
              className="cursor-pointer focus:outline-none"
            >
              {Array.from({ length: 14 }).map((_, i) => {
                const cx = 46 + i * 48;
                return (
                  <g key={`pal-${i}`}>
                    <rect
                      x={cx}
                      y="86"
                      width="42"
                      height="98"
                      rx="14"
                      fill="#2e6744"
                      fillOpacity={isSelected("palisade") ? "1" : "0.86"}
                      stroke={isSelected("palisade") ? "#f3f2e7" : "#8ba77a"}
                      strokeWidth={isSelected("palisade") ? "2.4" : "1"}
                    />
                    {[106, 126, 146, 166].map((cy, j) => (
                      <ellipse
                        key={j}
                        cx={cx + (j % 2 === 0 ? 14 : 28)}
                        cy={cy}
                        rx="6"
                        ry="4"
                        fill="#99c27d"
                      />
                    ))}
                  </g>
                );
              })}
            </g>

            {/* Air Spaces background chamber */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Inspect Intercellular Air Spaces"
              onClick={() => handleSelect("air-spaces")}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleSelect("air-spaces")}
              className="cursor-pointer focus:outline-none"
            >
              <rect
                x="40"
                y="190"
                width="680"
                height="118"
                fill="#0b1f18"
                fillOpacity={isSelected("air-spaces") ? "0.95" : "0.72"}
                stroke={isSelected("air-spaces") ? "#f3f2e7" : "none"}
                strokeWidth="2"
              />
              <text x="58" y="294" fill="#8ba77a" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                AIR SPACES (CO₂ / H₂O VAPOR)
              </text>
            </g>

            {/* Spongy Mesophyll rounded cells */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Inspect Spongy Mesophyll"
              onClick={() => handleSelect("spongy")}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleSelect("spongy")}
              className="cursor-pointer focus:outline-none"
            >
              {[
                [95, 224, 34, 24],
                [168, 250, 32, 23],
                [238, 218, 36, 24],
                [310, 260, 30, 22],
                [532, 222, 34, 24],
                [604, 256, 36, 24],
                [668, 218, 30, 22],
              ].map(([cx, cy, rx, ry], i) => (
                <g key={`sp-${i}`}>
                  <ellipse
                    cx={cx}
                    cy={cy}
                    rx={rx}
                    ry={ry}
                    fill="#3a754f"
                    stroke={isSelected("spongy") ? "#f3f2e7" : "#8ba77a"}
                    strokeWidth={isSelected("spongy") ? "2.4" : "1.1"}
                  />
                  <circle cx={cx - 10} cy={cy - 4} r="3.6" fill="#9fc782" />
                  <circle cx={cx + 10} cy={cy + 5} r="3.6" fill="#9fc782" />
                </g>
              ))}
            </g>

            {/* Vascular Bundle (Sheath + Xylem + Phloem) */}
            <g>
              <circle
                role="button"
                tabIndex={0}
                aria-label="Inspect Vascular Bundle"
                cx="422"
                cy="242"
                r="52"
                fill="#204a36"
                stroke={isSelected("vascular-bundle") ? "#f3f2e7" : "#b7cea6"}
                strokeWidth={isSelected("vascular-bundle") ? "2.8" : "1.4"}
                onClick={() => handleSelect("vascular-bundle")}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleSelect("vascular-bundle")}
                className="cursor-pointer focus:outline-none"
              />
              {/* Xylem (top wider water tubes) */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Inspect Xylem Conduits"
                onClick={() => handleSelect("xylem")}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleSelect("xylem")}
                className="cursor-pointer focus:outline-none"
              >
                {[
                  [402, 222],
                  [422, 214],
                  [442, 222],
                ].map(([cx, cy], i) => (
                  <circle
                    key={`xy-${i}`}
                    cx={cx}
                    cy={cy}
                    r="9.5"
                    fill="#3a6b7d"
                    stroke={isSelected("xylem") ? "#f3f2e7" : "#c6e4f2"}
                    strokeWidth={isSelected("xylem") ? "2.5" : "1.5"}
                  />
                ))}
                <text x="422" y="202" textAnchor="middle" fill="#c6e4f2" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
                  XYLEM
                </text>
              </g>
              {/* Phloem (lower living sieve tubes) */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Inspect Phloem Sieve Tubes"
                onClick={() => handleSelect("phloem")}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleSelect("phloem")}
                className="cursor-pointer focus:outline-none"
              >
                {[
                  [404, 258],
                  [422, 265],
                  [440, 258],
                ].map(([cx, cy], i) => (
                  <circle
                    key={`ph-${i}`}
                    cx={cx}
                    cy={cy}
                    r="7.8"
                    fill="#6e5a38"
                    stroke={isSelected("phloem") ? "#f3f2e7" : "#e8d2a6"}
                    strokeWidth={isSelected("phloem") ? "2.5" : "1.4"}
                  />
                ))}
                <text x="422" y="284" textAnchor="middle" fill="#f0dfb8" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
                  PHLOEM
                </text>
              </g>
            </g>

            {/* Lower Epidermis (split around Stomata) */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Inspect Lower Epidermis"
              onClick={() => handleSelect("lower-epidermis")}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleSelect("lower-epidermis")}
              className="cursor-pointer focus:outline-none"
            >
              <rect
                x="40"
                y="314"
                width="268"
                height="34"
                fill="#d5e0c8"
                fillOpacity={isSelected("lower-epidermis") ? "0.52" : "0.26"}
                stroke={isSelected("lower-epidermis") ? "#f3f2e7" : "#8ba77a"}
                strokeWidth={isSelected("lower-epidermis") ? "2" : "1"}
              />
              <rect
                x="412"
                y="314"
                width="308"
                height="34"
                fill="#d5e0c8"
                fillOpacity={isSelected("lower-epidermis") ? "0.52" : "0.26"}
                stroke={isSelected("lower-epidermis") ? "#f3f2e7" : "#8ba77a"}
                strokeWidth={isSelected("lower-epidermis") ? "2" : "1"}
              />
              <text x="58" y="335" fill="#f3f2e7" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                LOWER EPIDERMIS
              </text>
            </g>

            {/* Guard Cells */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Inspect Guard Cells"
              onClick={() => handleSelect("guard-cells")}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleSelect("guard-cells")}
              className="cursor-pointer focus:outline-none"
            >
              <ellipse
                cx="326"
                cy="331"
                rx="18"
                ry="16"
                fill="#6f9c64"
                stroke={isSelected("guard-cells") ? "#f3f2e7" : "#d5e0c8"}
                strokeWidth={isSelected("guard-cells") ? "2.6" : "1.4"}
              />
              <ellipse
                cx="394"
                cy="331"
                rx="18"
                ry="16"
                fill="#6f9c64"
                stroke={isSelected("guard-cells") ? "#f3f2e7" : "#d5e0c8"}
                strokeWidth={isSelected("guard-cells") ? "2.6" : "1.4"}
              />
            </g>

            {/* Stomatal Pore */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Inspect Stomatal Pore"
              onClick={() => handleSelect("stomata")}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleSelect("stomata")}
              className="cursor-pointer focus:outline-none"
            >
              <rect
                x="346"
                y="314"
                width="28"
                height="36"
                fill="#102d23"
                stroke={isSelected("stomata") ? "#f3f2e7" : "#b7cea6"}
                strokeDasharray="3 2"
                strokeWidth={isSelected("stomata") ? "2.4" : "1.3"}
              />
              <text x="360" y="372" textAnchor="middle" fill="#f3f2e7" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                STOMA · GUARD CELLS
              </text>
            </g>

            {/* Subtle Palisade Label */}
            <text x="704" y="104" textAnchor="end" fill="#f3f2e7" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
              PALISADE MESOPHYLL
            </text>
          </svg>
        )}

        {/* CELL VIEW */}
        {zoom === "cell" && (
          <div className="grid gap-5 p-6 sm:grid-cols-12 sm:items-center">
            <div className="sm:col-span-7">
              <svg viewBox="0 0 380 260" className="w-full" role="img" aria-label="Single palisade mesophyll cell showing cell wall, central vacuole, nucleus, and green chloroplasts">
                <rect x="65" y="18" width="250" height="224" rx="44" fill="#2a5d41" stroke="#d5e0c8" strokeWidth="6" />
                <rect x="78" y="31" width="224" height="198" rx="34" fill="#183d2c" stroke="#8ba77a" strokeWidth="1.8" />
                {/* Large central vacuole */}
                <rect x="122" y="64" width="136" height="132" rx="28" fill="#24535f" fillOpacity="0.45" stroke="#a6d0db" strokeOpacity="0.45" strokeWidth="1.4" />
                <text x="190" y="132" textAnchor="middle" fill="#cfe6ed" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                  CENTRAL VACUOLE
                </text>
                {/* Nucleus */}
                <circle cx="190" cy="204" r="18" fill="#63536d" stroke="#d5e0c8" strokeWidth="1.2" />
                <text x="190" y="207" textAnchor="middle" fill="#f3f2e7" fontSize="8" fontFamily="IBM Plex Mono, monospace">
                  NUCLEUS
                </text>
                {/* Chloroplasts lining periphery */}
                {[
                  [102, 74], [102, 128], [102, 178],
                  [278, 74], [278, 128], [278, 178],
                  [150, 46], [230, 46],
                ].map(([cx, cy], idx) => (
                  <g
                    key={`cell-cp-${idx}`}
                    role="button"
                    tabIndex={0}
                    onClick={() => setZoom("chloroplast")}
                    onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setZoom("chloroplast")}
                    className="cursor-pointer"
                  >
                    <ellipse cx={cx} cy={cy} rx="18" ry="11" fill="#5e9658" stroke="#f3f2e7" strokeWidth="1.3" />
                    <line x1={cx - 8} y1={cy} x2={cx + 8} y2={cy} stroke="#d5e0c8" strokeWidth="1.4" />
                  </g>
                ))}
              </svg>
            </div>
            <div className="space-y-3 sm:col-span-5">
              <p className="font-serif text-xl text-botanical-cream">Palisade Mesophyll Cell</p>
              <p className="text-[0.95rem] leading-relaxed text-botanical-moss/90">
                Chloroplasts line the cell periphery beside the transparent central vacuole—reducing CO₂ travel distance from the surrounding air pocket and shifting position under intense sun.
              </p>
              <button
                type="button"
                onClick={() => setZoom("chloroplast")}
                className="inline-flex cursor-pointer items-center gap-2 border border-botanical-cream bg-botanical-cream px-4 py-2 font-mono text-[0.72rem] tracking-[0.14em] text-botanical-forest uppercase hover:bg-botanical-moss"
              >
                <span>Zoom Into Chloroplast</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* CHLOROPLAST PREVIEW JUMP */}
        {zoom === "chloroplast" && (
          <div className="grid gap-5 p-6 sm:grid-cols-12 sm:items-center">
            <div className="sm:col-span-7">
              <svg viewBox="0 0 380 210" className="w-full" role="img" aria-label="Close-up preview of a chloroplast showing grana stacks">
                <ellipse cx="190" cy="105" rx="166" ry="86" fill="#23553a" stroke="#d5e0c8" strokeWidth="3.5" />
                <ellipse cx="190" cy="105" rx="154" ry="74" fill="#173a29" stroke="#8ba77a" strokeWidth="1.6" />
                {[98, 190, 282].map((gx) => (
                  <g key={gx}>
                    {[0, 1, 2, 3, 4].map((row) => (
                      <rect key={row} x={gx - 28} y={136 - row * 15} width="56" height="11" rx="5" fill="#5e9957" stroke="#d5e0c8" strokeOpacity="0.6" strokeWidth="0.9" />
                    ))}
                  </g>
                ))}
                <path d="M126,112 L162,102 M218,120 L254,108" stroke="#8ba77a" strokeWidth="4" />
              </svg>
            </div>
            <div className="space-y-3 sm:col-span-5">
              <p className="font-serif text-xl text-botanical-cream">Ready for the Powerhouse?</p>
              <p className="text-[0.95rem] leading-relaxed text-botanical-moss/90">
                You have zoomed down over 15,000× from the whole leaf blade to a single organelle. Step into the full Chloroplast Explorer to inspect all 7 structures and run both photosynthetic stages.
              </p>
              <button
                type="button"
                onClick={() => onJumpToStage("chloroplast")}
                className="inline-flex cursor-pointer items-center gap-2 border border-botanical-cream bg-botanical-cream px-4 py-2 font-mono text-[0.72rem] tracking-[0.14em] text-botanical-forest uppercase hover:bg-botanical-moss"
              >
                <span>Open Chloroplast Explorer</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Quick selectable structure chips (for mobile & keyboard speed) */}
      <div className="flex flex-wrap gap-1.5">
        {LEAF_ANATOMY_PARTS.map((part) => {
          const active = part.id === selectedId;
          const seen = discoveredIds.has(`leaf-${part.id}`);
          return (
            <button
              key={part.id}
              type="button"
              onClick={() => handleSelect(part.id)}
              className={`cursor-pointer border px-2.5 py-1 font-mono text-[0.68rem] tracking-[0.08em] uppercase transition-colors ${
                active
                  ? "border-botanical-cream bg-botanical-cream text-botanical-forest"
                  : seen
                    ? "border-botanical-sage/55 bg-botanical-canopy/65 text-botanical-moss"
                    : "border-botanical-sage/25 text-botanical-moss/80 hover:border-botanical-sage"
              }`}
            >
              {part.name}
            </button>
          );
        })}
      </div>

      {/* Active Anatomical Part Explanation */}
      <div className="grid gap-4 border-t border-botanical-sage/20 pt-5 sm:grid-cols-12">
        <div className="sm:col-span-8">
          <p className="font-mono text-[0.7rem] tracking-[0.15em] text-botanical-sage uppercase">
            {activePart.layer}
          </p>
          <h4 className="mt-1 font-serif text-[1.7rem] font-normal text-botanical-cream">
            {activePart.name}
          </h4>
          <p className="mt-1.5 text-[0.98rem] font-medium text-botanical-moss">
            {activePart.role}
          </p>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-botanical-cream/85">
            {activePart.detail}
          </p>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-botanical-sage/18 pt-4 sm:col-span-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5">
          <button
            type="button"
            onClick={() => onOpenTopic(activePart.topicId)}
            className="inline-flex cursor-pointer items-center justify-between border border-botanical-sage/35 px-3 py-2 font-mono text-[0.7rem] tracking-[0.12em] text-botanical-moss uppercase transition-colors hover:border-botanical-cream hover:text-botanical-cream"
          >
            <span>Full Atlas Entry</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => onJumpToStage("stomata")}
            className="inline-flex cursor-pointer items-center justify-between border border-botanical-moss/45 bg-botanical-canopy/60 px-3 py-2 font-mono text-[0.7rem] tracking-[0.12em] text-botanical-cream uppercase transition-colors hover:bg-botanical-canopy"
          >
            <span>Stomata Mini-Game</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
