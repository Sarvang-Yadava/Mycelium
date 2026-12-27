"use client";

import { useState } from "react";
import { SOIL_ORGANISMS, type SoilOrganismItem } from "@/data/soilExplorer";
import { ContentTag } from "@/components/ui/ContentTag";
import {
  AnimatedArrow,
  ConnectedNode,
  MobileExpandableStage,
  ScientificCallout,
} from "@/components/science";

interface SoilOrganismExplorerProps {
  onReactMyco?: (line: string) => void;
  onOpenAtlasTopic?: (topicId: string) => void;
}

const ORG_COLORS: Record<string, string> = {
  earthworms: "#d9927c",
  fungi: "#efe4cd",
  bacteria: "#7ed4cf",
  nematodes: "#b8d69a",
  arthropods: "#d4a668",
  roots: "#8de06e",
  mycorrhizae: "#ffd166",
};

const RELATION_LINKS: {
  id: string;
  from: string;
  to: string;
  d: string;
  color: string;
  dashed?: boolean;
}[] = [
  { id: "so-1", from: "arthropods", to: "fungi", d: "M 652 126 Q 480 68 292 118", color: "#d4a668" },
  { id: "so-2", from: "fungi", to: "roots", d: "M 288 122 Q 296 226 346 300", color: "#efe4cd" },
  { id: "so-3", from: "earthworms", to: "fungi", d: "M 162 170 Q 222 132 280 120", color: "#d9927c", dashed: true },
  { id: "so-4", from: "bacteria", to: "nematodes", d: "M 432 192 Q 494 218 542 252", color: "#7ed4cf" },
  { id: "so-5", from: "roots", to: "bacteria", d: "M 358 302 Q 394 244 430 194", color: "#8de06e" },
  { id: "so-6", from: "roots", to: "mycorrhizae", d: "M 364 306 Q 486 344 606 324", color: "#ffd166" },
  { id: "so-7", from: "mycorrhizae", to: "roots", d: "M 604 318 Q 484 274 364 300", color: "#79d4ee", dashed: true },
];

export function SoilOrganismExplorer({
  onReactMyco,
  onOpenAtlasTopic,
}: SoilOrganismExplorerProps) {
  const [selectedId, setSelectedId] = useState<string>("earthworms");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const active =
    SOIL_ORGANISMS.find((o) => o.id === selectedId) ?? SOIL_ORGANISMS[0];
  const focusId = hoveredId ?? selectedId;

  const handleSelect = (item: SoilOrganismItem) => {
    setSelectedId(item.id);
    onReactMyco?.(item.mycoLine);
  };

  return (
    <div className="space-y-6 bg-transparent py-2">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-botanical-sage/25 pb-4">
        <div>
          <ContentTag type="DISCOVERY" tone="dark" />
          <h4 className="text-section-title mt-2 font-serif text-botanical-cream">
            Discover Life Inside the Soil
          </h4>
        </div>
        <p className="max-w-[36ch] text-[0.86rem] text-botanical-moss/85">
          Click any organism below to trace its feeding and symbiotic links
          through the soil profile. Not every species occurs in every soil.
        </p>
      </div>

      {/* Anatomically Detailed Soil Habitat Cross-Section */}
      <MobileExpandableStage title="Discover Life Inside the Soil" tone="dark">
      <div className="relative overflow-x-auto bg-[linear-gradient(180deg,#1a3f30_0%,#1c3626_16%,#3a2b1e_17%,#271d14_62%,#161813_100%)] sm:rounded-lg">
        <div
          className="relative mx-auto min-w-[660px]"
          style={{ aspectRatio: "800 / 450" }}
        >
          <svg
            viewBox="0 0 800 450"
            className="pointer-events-none block h-full w-full"
            role="img"
            aria-label="Detailed illustrated soil cross-section featuring earthworm, saprotrophic fungi, bacteria colony, nematode, soil springtail arthropod, branching plant roots, and mycorrhizal association"
          >
            <defs>
              <pattern id="life-speckle" width="38" height="38" patternUnits="userSpaceOnUse">
                <circle cx="9" cy="14" r="1.1" fill="#e5d7b8" fillOpacity="0.16" />
                <circle cx="24" cy="28" r="1.4" fill="#9c8667" fillOpacity="0.18" />
                <circle cx="32" cy="8" r="0.9" fill="#d5e0c8" fillOpacity="0.12" />
              </pattern>
            </defs>

            {/* Granular soil mineral stipple & small buried stones */}
            <rect x="0" y="76" width="800" height="374" fill="url(#life-speckle)" />
            <ellipse cx="92" cy="368" rx="34" ry="18" fill="#463e34" opacity="0.65" />
            <ellipse cx="478" cy="392" rx="44" ry="18" fill="#3f3a32" opacity="0.6" />
            <ellipse cx="722" cy="356" rx="28" ry="14" fill="#494136" opacity="0.6" />

            {/* Surface litter & grass blades */}
            <path d="M0,76 Q220,66 440,78 T800,70" stroke="#7ea86e" strokeWidth="3" fill="none" />
            {[46, 98, 174, 248, 326, 392, 512, 622, 706, 756].map((gx) => (
              <path
                key={gx}
                d={`M ${gx} 74 Q ${gx + 4} 50 ${gx - 4} 38 M ${gx} 74 Q ${gx + 10} 54 ${gx + 14} 44`}
                stroke="#6ca35e"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
            ))}

            {/* 1. EARTHWORM (segmented body inside dark burrow) */}
            <g opacity={focusId === "earthworms" ? 1 : 0.72}>
              <path d="M118,86 C132,126 164,142 158,196 C152,240 120,262 138,306" stroke="#18120c" strokeWidth="20" strokeLinecap="round" fill="none" />
              <path d="M126,158 C154,144 188,162 184,186 C180,204 150,208 144,224" stroke="#c9806c" strokeWidth="10" strokeLinecap="round" fill="none" />
              <path d="M126,158 C154,144 188,162 184,186 C180,204 150,208 144,224" stroke="#f0c0b0" strokeWidth="1.2" strokeDasharray="3 5" strokeLinecap="round" fill="none" />
              {/* Clitellum band */}
              <path d="M158,151 Q169,154 176,162" stroke="#e8a795" strokeWidth="12" strokeLinecap="round" fill="none" />
            </g>

            {/* 2. SAPROTROPHIC FUNGI (cap + gills + radiating mycelial threads) */}
            <g opacity={focusId === "fungi" ? 1 : 0.78}>
              <path d="M286,104 C284,120 282,134 282,146" stroke="#d8ccb4" strokeWidth="6" strokeLinecap="round" />
              <path d="M256,106 C256,74 316,74 316,106 Z" fill="#efe4cd" stroke="#857359" strokeWidth="1.2" />
              <path d="M262,106 C272,110 300,110 310,106" stroke="#a69172" strokeWidth="1.5" fill="none" />
              {/* Radiating branching mycelium below */}
              <g stroke="#e6dcc6" strokeWidth="1.6" strokeOpacity="0.72" fill="none" strokeLinecap="round">
                <path d="M282,144 C264,162 240,174 222,194" />
                <path d="M282,144 C300,164 318,178 342,192" />
                <path d="M282,144 C280,172 268,196 254,222" />
                <path d="M240,174 C230,170 216,174 206,184" />
              </g>
            </g>

            {/* 3. SOIL BACTERIA (rod-shaped bacilli & cocci micro-colonies) */}
            <g opacity={focusId === "bacteria" ? 1 : 0.76}>
              <circle cx="432" cy="188" r="24" fill="#4f9e9a" fillOpacity="0.16" />
              <rect x="414" y="176" width="16" height="6" rx="3" fill="#7ed4cf" transform="rotate(-18 422 179)" />
              <rect x="434" y="182" width="18" height="6" rx="3" fill="#9ee5e1" transform="rotate(24 443 185)" />
              <rect x="416" y="194" width="15" height="5.5" rx="2.8" fill="#6cc4bf" transform="rotate(12 423 197)" />
              <circle cx="438" cy="200" r="4" fill="#b4eeea" />
              <circle cx="426" cy="170" r="3.5" fill="#7ed4cf" />
            </g>

            {/* 4. NEMATODE (graceful translucent sinusoidal roundworm) */}
            <g opacity={focusId === "nematodes" ? 1 : 0.78}>
              <path
                d="M506,258 C520,236 538,242 544,256 C550,270 572,272 586,248"
                stroke="#b8d69a"
                strokeWidth="4.2"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M506,258 C520,236 538,242 544,256 C550,270 572,272 586,248"
                stroke="#eef5e4"
                strokeWidth="1.2"
                strokeOpacity="0.7"
                strokeLinecap="round"
                fill="none"
              />
            </g>

            {/* 5. SOIL ARTHROPOD (Springtail with segmented body, antennae, legs) */}
            <g opacity={focusId === "arthropods" ? 1 : 0.8} transform="translate(626,104)">
              <ellipse cx="26" cy="22" rx="14" ry="7.5" fill="#c99557" stroke="#523719" strokeWidth="1" />
              <circle cx="11" cy="19" r="6" fill="#d9a86c" stroke="#523719" strokeWidth="1" />
              {/* Antennae */}
              <path d="M7,16 Q-2,8 -8,10 M7,14 Q0,4 -4,2" stroke="#e5bf8d" strokeWidth="1.5" fill="none" strokeLinecap="round" />
              {/* Jointed legs & tucked furcula */}
              <path d="M18,28 L14,36 M25,29 L24,38 M33,28 L38,37 M38,26 L48,30" stroke="#e5bf8d" strokeWidth="1.5" strokeLinecap="round" />
            </g>

            {/* 6. PLANT ROOTS (tapering branching woody-to-fine root with hairs) */}
            <g opacity={focusId === "roots" ? 1 : 0.84}>
              <path d="M352,74 C344,160 364,230 348,332 C340,378 332,404 328,426" stroke="#c8b896" strokeWidth="8" strokeLinecap="round" fill="none" />
              <path d="M352,188 C306,220 264,264 218,328" stroke="#d5c6a8" strokeWidth="4.5" strokeLinecap="round" fill="none" />
              <path d="M354,244 C412,268 476,294 532,330" stroke="#d5c6a8" strokeWidth="4.2" strokeLinecap="round" fill="none" />
              {/* Fine fuzzy root hairs */}
              <g stroke="#e7dec9" strokeWidth="1" strokeOpacity="0.68" strokeLinecap="round">
                <path d="M346,292 L326,288 M352,308 L372,304 M276,262 L262,250 M242,298 L228,292 M464,292 L478,278" />
              </g>
            </g>

            {/* 7. MYCORRHIZAL ASSOCIATION (symbiotic glowing hyphal web around fine root tip) */}
            <g opacity={focusId === "mycorrhizae" ? 1 : 0.8}>
              <path d="M566,312 C594,316 618,324 646,338" stroke="#c7b592" strokeWidth="6" strokeLinecap="round" fill="none" />
              <g stroke="#ffd166" strokeWidth="1.9" strokeOpacity="0.82" fill="none" strokeLinecap="round">
                <path d="M588,314 C600,282 634,274 676,288" />
                <path d="M608,322 C634,300 664,298 698,316" />
                <path d="M612,326 C640,350 676,368 718,378" />
                <path d="M598,320 C586,356 560,378 526,392" />
              </g>
            </g>

            {/* Bold Directional Relationship Arrows */}
            {RELATION_LINKS.map((lk) => {
              const related = lk.from === focusId || lk.to === focusId;
              return (
                <AnimatedArrow
                  key={lk.id}
                  id={lk.id}
                  d={lk.d}
                  color={lk.color}
                  dashed={lk.dashed}
                  strokeWidth={related ? 3.2 : 1.6}
                  highlighted={related}
                  dimmed={!related}
                  glow={related}
                  flowPulse={related}
                />
              );
            })}
          </svg>

          {/* Unclipped Freeflow Organism Markers */}
          {SOIL_ORGANISMS.map((org) => {
            const isSelected = org.id === selectedId;
            return (
              <ConnectedNode
                key={org.id}
                id={org.id}
                label={org.name}
                sublabel={org.scale}
                xPct={org.xPct}
                yPct={org.yPct}
                color={ORG_COLORS[org.id] ?? "#8ba77a"}
                active={isSelected}
                tone="dark"
                onSelect={() => handleSelect(org)}
                onHoverChange={setHoveredId}
              />
            );
          })}
        </div>
      </div>
      </MobileExpandableStage>

      {/* Integrated Scientific Callout Panel */}
      <div className="grid gap-6 border-t border-botanical-sage/22 pt-5 md:grid-cols-12">
        <div className="md:col-span-6">
          <ScientificCallout
            kind="structure"
            tone="dark"
            tag={`${active.group} · ${active.scale}`}
            label={active.name}
            explanation={active.whatItIs}
            topicId={active.topicId}
            onOpenTopic={onOpenAtlasTopic}
          />
        </div>
        <div className="space-y-2 md:col-span-6">
          <p className="font-mono text-[0.66rem] tracking-[0.16em] text-[#8de06e] uppercase">
            Ecological Role &amp; Plant Partnership
          </p>
          <p className="text-[0.94rem] leading-relaxed text-botanical-cream/92">
            {active.soilRole} {active.plantRelationship}
          </p>
          <p className="border-l-2 border-[#ffd166]/65 pl-3 font-serif text-[0.98rem] italic text-botanical-moss">
            {active.fact}
          </p>
        </div>
      </div>
    </div>
  );
}