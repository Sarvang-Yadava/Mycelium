"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { CHLOROPLAST_PARTS, type ChloroplastPart } from "@/data/livingLeafLab";
import {
  ConnectedNode,
  FloatingAnnotation,
  MobileExpandableStage,
  ScientificCallout,
} from "@/components/science";

interface ChloroplastExplorerProps {
  discoveredIds: Set<string>;
  onDiscoverPart: (part: ChloroplastPart) => void;
  onJumpToStage: (stage: "light" | "calvin") => void;
}

const PART_MARKERS: Record<string, { xPct: number; yPct: number; color: string }> = {
  "outer-membrane": { xPct: 26, yPct: 14, color: "#c7dbb8" },
  "inner-membrane": { xPct: 74, yPct: 16, color: "#8ba77a" },
  stroma: { xPct: 83, yPct: 50, color: "#6ec490" },
  "stroma-lamellae": { xPct: 37, yPct: 44, color: "#a4cf7d" },
  grana: { xPct: 25, yPct: 68, color: "#8de06e" },
  "thylakoid-membrane": { xPct: 50, yPct: 71, color: "#ffd166" },
  "thylakoid-lumen": { xPct: 50, yPct: 48, color: "#79d4ee" },
};

export function ChloroplastExplorer({
  discoveredIds,
  onDiscoverPart,
  onJumpToStage,
}: ChloroplastExplorerProps) {
  const [selectedId, setSelectedId] = useState("grana");
  const active =
    CHLOROPLAST_PARTS.find((p) => p.id === selectedId) ?? CHLOROPLAST_PARTS[5];
  const marker = PART_MARKERS[selectedId] ?? PART_MARKERS.grana;

  const select = (id: string) => {
    setSelectedId(id);
    const found = CHLOROPLAST_PARTS.find((p) => p.id === id);
    if (found) onDiscoverPart(found);
  };

  const sel = (id: string) => selectedId === id;

  return (
    <div className="space-y-6 bg-transparent py-2">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-botanical-sage/25 pb-4">
        <div>
          <p className="font-mono text-[0.7rem] tracking-[0.18em] text-botanical-sage uppercase">
            Stage 04 · Enter the Powerhouse
          </p>
          <h3 className="mt-1 font-serif text-[2rem] leading-tight text-botanical-cream">
            Chloroplast Architecture Cutaway
          </h3>
        </div>
        <span className="font-mono text-[0.7rem] tracking-[0.12em] text-botanical-moss/85 uppercase">
          7 Clickable Structures
        </span>
      </div>

      {/* Sculpted Textured Chloroplast Cutaway */}
      <MobileExpandableStage title="Chloroplast Architecture Cutaway" tone="dark">
      <div className="relative overflow-x-auto bg-[radial-gradient(ellipse_at_50%_46%,rgba(86,148,88,0.2)_0%,rgba(12,34,25,0.92)_74%)] sm:rounded-lg">
        <div
          className="relative mx-auto min-w-[660px]"
          style={{ aspectRatio: "820 / 390" }}
        >
          <svg
            viewBox="0 0 820 390"
            className="block h-full w-full"
            role="img"
            aria-label="Detailed cutaway illustration of a chloroplast organelle with double envelope membrane, grana stacks, thylakoid lumen, stroma lamellae, starch granules, and plastid DNA"
          >
            <defs>
              <linearGradient id="cp-outer-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#35704a" />
                <stop offset="55%" stopColor="#1e4b34" />
                <stop offset="100%" stopColor="#143323" />
              </linearGradient>
              <radialGradient id="cp-stroma-grad" cx="44%" cy="40%" r="64%">
                <stop offset="0%" stopColor="#2c6345" />
                <stop offset="70%" stopColor="#18402d" />
                <stop offset="100%" stopColor="#102b1f" />
              </radialGradient>
              <linearGradient id="cp-disc-top" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#6ea85f" />
                <stop offset="50%" stopColor="#89c474" />
                <stop offset="100%" stopColor="#568f4a" />
              </linearGradient>
              <linearGradient id="cp-disc-side" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b703d" />
                <stop offset="100%" stopColor="#264d29" />
              </linearGradient>
              <pattern id="cp-stroma-dots" width="32" height="32" patternUnits="userSpaceOnUse">
                <circle cx="8" cy="10" r="1.2" fill="#d5e0c8" fillOpacity="0.16" />
                <circle cx="24" cy="22" r="0.9" fill="#9bd182" fillOpacity="0.18" />
                <circle cx="16" cy="28" r="1.1" fill="#f3f2e7" fillOpacity="0.09" />
              </pattern>
            </defs>

            {/* Soft drop shadow underneath organelle */}
            <ellipse cx="410" cy="350" rx="285" ry="22" fill="#06120d" fillOpacity="0.55" />

            {/* Outer Envelope Shell */}
            <ellipse
              cx="410"
              cy="196"
              rx="358"
              ry="160"
              fill="url(#cp-outer-grad)"
              stroke={sel("outer-membrane") ? "#f3f2e7" : "#c7dbb8"}
              strokeWidth={sel("outer-membrane") ? "5" : "2.8"}
              onClick={() => select("outer-membrane")}
              className="cursor-pointer"
            />

            {/* Intermembrane space bevel + Inner Membrane */}
            <ellipse
              cx="410"
              cy="196"
              rx="336"
              ry="142"
              fill="#112b1f"
              stroke={sel("inner-membrane") ? "#ffd166" : "#8ba77a"}
              strokeWidth={sel("inner-membrane") ? "4.5" : "2.4"}
              onClick={() => select("inner-membrane")}
              className="cursor-pointer"
            />

            {/* Stippled Stroma Fluid Matrix */}
            <ellipse
              cx="410"
              cy="196"
              rx="322"
              ry="130"
              fill="url(#cp-stroma-grad)"
              onClick={() => select("stroma")}
              className="cursor-pointer"
            />
            <ellipse
              cx="410"
              cy="196"
              rx="322"
              ry="130"
              fill="url(#cp-stroma-dots)"
              className="pointer-events-none"
            />

            {/* Biological Details: Starch Granules & Circular Plastid DNA */}
            <g className="pointer-events-none" opacity="0.82">
              <ellipse cx="648" cy="148" rx="26" ry="15" fill="#e9dfc7" fillOpacity="0.72" stroke="#b8a885" strokeWidth="1" />
              <ellipse cx="672" cy="172" rx="18" ry="11" fill="#efe7d4" fillOpacity="0.68" stroke="#b8a885" strokeWidth="1" />
              <text x="652" y="198" textAnchor="middle" fill="#d5e0c8" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" opacity="0.75">
                STARCH
              </text>
              {/* Circular chloroplast DNA loop */}
              <path
                d="M148,142 C136,120 172,102 184,124 C196,144 160,162 148,142 Z"
                stroke="#f5eab8"
                strokeOpacity="0.55"
                strokeWidth="1.6"
                fill="none"
                strokeDasharray="3 2"
              />
            </g>

            {/* Stroma Lamellae (curved organic connecting membrane sheets) */}
            <g
              onClick={() => select("stroma-lamellae")}
              className="cursor-pointer"
            >
              <path
                d="M254,174 C296,158 326,154 364,160"
                stroke={sel("stroma-lamellae") ? "#f3f2e7" : "#7cb86e"}
                strokeWidth={sel("stroma-lamellae") ? "11" : "8.5"}
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M254,218 C298,228 328,226 364,218"
                stroke={sel("stroma-lamellae") ? "#f3f2e7" : "#6ca85f"}
                strokeWidth={sel("stroma-lamellae") ? "10" : "7.5"}
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M456,176 C498,162 528,158 566,168"
                stroke={sel("stroma-lamellae") ? "#f3f2e7" : "#7cb86e"}
                strokeWidth={sel("stroma-lamellae") ? "11" : "8.5"}
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M456,220 C500,224 532,216 566,208"
                stroke={sel("stroma-lamellae") ? "#f3f2e7" : "#6ca85f"}
                strokeWidth={sel("stroma-lamellae") ? "9.5" : "7.5"}
                strokeLinecap="round"
                fill="none"
              />
            </g>

            {/* 3D Cylindrical Stacked Grana (Thylakoid Discs) */}
            {[
              { cx: 208, rows: 5, target: "grana" },
              { cx: 410, rows: 6, target: "thylakoid-membrane" },
              { cx: 610, rows: 4, target: "grana" },
            ].map(({ cx, rows, target }, gIdx) => (
              <g
                key={gIdx}
                onClick={() => select(target)}
                className="cursor-pointer"
              >
                {Array.from({ length: rows }).map((_, r) => {
                  const y = 250 - r * 22;
                  const hi =
                    (target === "grana" && sel("grana")) ||
                    (gIdx === 1 && sel("thylakoid-membrane"));
                  return (
                    <g key={r}>
                      {/* Cylinder side skirt */}
                      <path
                        d={`M ${cx - 48} ${y} L ${cx - 48} ${y + 13} A 48 11 0 0 0 ${cx + 48} ${y + 13} L ${cx + 48} ${y} Z`}
                        fill="url(#cp-disc-side)"
                        stroke={hi ? "#ffd166" : "#b8d6a8"}
                        strokeWidth={hi ? "1.6" : "0.9"}
                      />
                      {/* Disc top face */}
                      <ellipse
                        cx={cx}
                        cy={y}
                        rx="48"
                        ry="11"
                        fill="url(#cp-disc-top)"
                        stroke={hi ? "#ffd166" : "#d5e0c8"}
                        strokeWidth={hi ? "1.8" : "0.9"}
                      />
                      {/* Cutaway LUMEN cavity on front-center granum */}
                      {gIdx === 1 && r === 2 && (
                        <ellipse
                          cx={cx}
                          cy={y + 6}
                          rx="34"
                          ry="5"
                          fill={sel("thylakoid-lumen") ? "#79d4ee" : "#9bd4e2"}
                          stroke={sel("thylakoid-lumen") ? "#ffffff" : "#1f5a69"}
                          strokeWidth={sel("thylakoid-lumen") ? "2" : "1"}
                          onClick={(e) => {
                            e.stopPropagation();
                            select("thylakoid-lumen");
                          }}
                        />
                      )}
                    </g>
                  );
                })}
              </g>
            ))}
          </svg>

          {/* Unclipped Freeflow Interactive Markers */}
          {CHLOROPLAST_PARTS.map((p) => {
            const m = PART_MARKERS[p.id];
            if (!m) return null;
            return (
              <ConnectedNode
                key={p.id}
                id={p.id}
                label={p.name}
                xPct={m.xPct}
                yPct={m.yPct}
                color={m.color}
                active={sel(p.id)}
                tone="dark"
                onSelect={select}
              />
            );
          })}

          {/* Dynamic Inline Caption beside Active Structure */}
          <FloatingAnnotation
            key={active.id}
            visible
            xPct={marker.xPct > 65 ? 24 : 74}
            yPct={78}
            step={active.location}
            label={active.name}
            detail={active.role}
            accent={marker.color}
          />
        </div>
      </div>
      </MobileExpandableStage>

      {/* Freeflow Structure Strip */}
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        {CHLOROPLAST_PARTS.map((p) => {
          const seen = discoveredIds.has(`cp-${p.id}`);
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => select(p.id)}
              className={`cursor-pointer border-b-2 pb-0.5 font-mono text-[0.7rem] uppercase transition-colors ${
                sel(p.id)
                  ? "border-[#ffd166] text-[#ffd166]"
                  : seen
                    ? "border-botanical-sage/55 text-botanical-cream"
                    : "border-transparent text-botanical-moss/75 hover:text-botanical-cream"
              }`}
            >
              {p.name}
            </button>
          );
        })}
      </div>

      {/* Integrated Scientific Callout + Coupled Stage Portals */}
      <div className="grid gap-6 border-t border-botanical-sage/22 pt-5 sm:grid-cols-12">
        <div className="sm:col-span-7">
          <ScientificCallout
            kind="structure"
            tone="dark"
            tag={active.location}
            label={active.name}
            explanation={active.detail}
          />
        </div>

        <div className="flex flex-col justify-center gap-3 sm:col-span-5 sm:items-end">
          <button
            type="button"
            onClick={() => onJumpToStage("light")}
            className="inline-flex cursor-pointer items-center gap-2 border-b-2 border-botanical-cream pb-1 font-mono text-[0.74rem] font-medium tracking-[0.1em] text-botanical-cream uppercase hover:border-[#ffd166] hover:text-[#ffd166]"
          >
            <span>Enter Light Reactions (Thylakoid)</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onJumpToStage("calvin")}
            className="inline-flex cursor-pointer items-center gap-2 border-b-2 border-botanical-sage/55 pb-1 font-mono text-[0.74rem] tracking-[0.1em] text-botanical-moss uppercase hover:border-botanical-cream hover:text-botanical-cream"
          >
            <span>Enter Calvin Cycle (Stroma)</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}