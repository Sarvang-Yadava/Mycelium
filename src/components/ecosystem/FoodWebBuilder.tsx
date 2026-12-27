"use client";

import { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Eye, GitBranch, RotateCcw } from "lucide-react";
import {
  ECOSYSTEM_SPECIES,
  VALID_FOOD_WEB_LINKS,
  type FoodWebLink,
  type OrganismGroup,
} from "@/data/ecosystemSimulator";
import { EcosystemGlyph } from "./EcosystemGlyphs";
import { MobileExpandableStage } from "@/components/science";

type LayerFilter = "all" | FoodWebLink["kind"];
type WebMode = "explore" | "build";

interface FoodWebBuilderProps {
  onConnectCount: (count: number, note: string) => void;
}

const LINK_STYLE: Record<
  FoodWebLink["kind"],
  { label: string; color: string; glow: string; desc: string }
> = {
  feeding: {
    label: "Feeding & Energy",
    color: "#8de06e",
    glow: "rgba(141,224,110,0.45)",
    desc: "One-way energy flow",
  },
  pollination: {
    label: "Pollination",
    color: "#ffd166",
    glow: "rgba(255,209,102,0.45)",
    desc: "Pollen & nectar mutualism",
  },
  decomposition: {
    label: "Decomposition",
    color: "#e6a772",
    glow: "rgba(230,167,114,0.45)",
    desc: "Matter recycling loop",
  },
  habitat: {
    label: "Habitat & Shelter",
    color: "#6ad1cb",
    glow: "rgba(106,209,203,0.45)",
    desc: "Nesting & cover",
  },
};

const GROUP_SHORT: Record<OrganismGroup, string> = {
  producer: "Producer",
  primary: "Herbivore",
  secondary: "Consumer",
  predator: "Predator",
  pollinator: "Pollinator",
  decomposer: "Decomposer",
};

// Freeflow percentages across a spacious 1000 × 580 canvas — ALL 16 species included
const NODE_LAYOUT: Record<string, { x: number; y: number }> = {
  // Column 1: Producers (left, airy vertical rhythm)
  oak: { x: 12, y: 15 },
  shrub: { x: 12, y: 34 },
  grass: { x: 12, y: 54 },
  wildflower: { x: 12, y: 74 },
  pondweed: { x: 35, y: 86 },

  // Column 2: Herbivores & Pollinators
  deer: { x: 37, y: 20 },
  rabbit: { x: 37, y: 38 },
  grasshopper: { x: 37, y: 56 },
  bee: { x: 37, y: 71 },
  butterfly: { x: 59, y: 75 },

  // Column 3: Secondary Consumers & Predators
  songbird: { x: 63, y: 23 },
  fox: { x: 63, y: 42 },
  frog: { x: 63, y: 59 },
  hawk: { x: 87, y: 34 },

  // Bottom Soil Recycling Zone: Decomposers
  fungi: { x: 20, y: 92 },
  earthworm: { x: 56, y: 92 },
};

const VIEW_W = 1000;
const VIEW_H = 580;

function curvePath(
  from: { x: number; y: number },
  to: { x: number; y: number },
  bendSign: number
) {
  const x1 = (from.x / 100) * VIEW_W;
  const y1 = (from.y / 100) * VIEW_H;
  const x2 = (to.x / 100) * VIEW_W;
  const y2 = (to.y / 100) * VIEW_H;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy) || 1;

  // Trim endpoints slightly so bold arrowheads sit crisply around the beacon dot
  const startPad = 14;
  const endPad = 18;
  const sx = x1 + (dx / dist) * startPad;
  const sy = y1 + (dy / dist) * startPad;
  const ex = x2 - (dx / dist) * endPad;
  const ey = y2 - (dy / dist) * endPad;

  const mx = (sx + ex) / 2;
  const my = (sy + ey) / 2;
  const nx = -dy / dist;
  const ny = dx / dist;
  const offset = Math.min(82, Math.max(26, dist * 0.16)) * bendSign;

  return {
    d: `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${(mx + nx * offset).toFixed(1)} ${(my + ny * offset).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`,
    cx: mx + nx * offset,
    cy: my + ny * offset,
  };
}

export function FoodWebBuilder({ onConnectCount }: FoodWebBuilderProps) {
  const [webMode, setWebMode] = useState<WebMode>("explore");
  const [layer, setLayer] = useState<LayerFilter>("all");
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [fromId, setFromId] = useState<string | null>(null);
  const [built, setBuilt] = useState<FoodWebLink[]>([
    VALID_FOOD_WEB_LINKS[0],
    VALID_FOOD_WEB_LINKS[5],
    VALID_FOOD_WEB_LINKS[12],
    VALID_FOOD_WEB_LINKS[15],
  ]);
  const [feedback, setFeedback] = useState<string>(
    "All ecological links are active! Click or hover any organism to isolate its bold energy & matter arrows."
  );

  const activeLinks = webMode === "explore" ? VALID_FOOD_WEB_LINKS : built;
  const visibleLinks = useMemo(
    () => activeLinks.filter((l) => layer === "all" || l.kind === layer),
    [activeLinks, layer]
  );

  const activeNodeId = hoveredId ?? focusedId ?? (webMode === "build" ? fromId : null);

  const relatedLinks = useMemo(() => {
    if (!focusedId) return [];
    return visibleLinks.filter((l) => l.from === focusedId || l.to === focusedId);
  }, [focusedId, visibleLinks]);

  const connectedNeighbors = useMemo(() => {
    const s = new Set<string>();
    if (!activeNodeId) return s;
    s.add(activeNodeId);
    for (const l of visibleLinks) {
      if (l.from === activeNodeId) s.add(l.to);
      if (l.to === activeNodeId) s.add(l.from);
    }
    return s;
  }, [activeNodeId, visibleLinks]);

  const handleNodeClick = (id: string) => {
    const sp = ECOSYSTEM_SPECIES.find((s) => s.id === id);
    if (!sp) return;

    if (webMode === "explore") {
      if (focusedId === id) {
        setFocusedId(null);
        setFeedback("Showing the entire connected food web. Click any organism to inspect its links.");
      } else {
        setFocusedId(id);
        const ins = visibleLinks.filter((l) => l.to === id).length;
        const outs = visibleLinks.filter((l) => l.from === id).length;
        setFeedback(`${sp.name}: ${ins} incoming · ${outs} outgoing connection${ins + outs === 1 ? "" : "s"}. ${sp.mycoLine}`);
      }
      return;
    }

    // Build / Quiz mode: click source → click target
    if (!fromId) {
      setFromId(id);
      setFocusedId(id);
      setFeedback(`Source selected: ${sp.name}. Now click an organism it feeds, pollinates, shelters, or recycles!`);
      return;
    }
    if (fromId === id) {
      setFromId(null);
      setFocusedId(null);
      return;
    }
    const match = VALID_FOOD_WEB_LINKS.find((l) => l.from === fromId && l.to === id);
    if (match) {
      if (!built.some((b) => b.from === match.from && b.to === match.to)) {
        const next = [...built, match];
        setBuilt(next);
        onConnectCount(next.length, match.explanation);
      }
      setFocusedId(id);
      setFeedback(`Connected! ${match.explanation}`);
    } else {
      const fromName = ECOSYSTEM_SPECIES.find((s) => s.id === fromId)?.name ?? fromId;
      setFeedback(
        `${fromName} → ${sp.name} isn't a direct link in this simplified web. Try following what eats, pollinates, shelters, or decomposes it!`
      );
    }
    setFromId(null);
  };

  const focusedSpecies = focusedId
    ? ECOSYSTEM_SPECIES.find((s) => s.id === focusedId)
    : null;

  return (
    <div className="space-y-6 bg-transparent py-2">
      {/* Freeflow Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-botanical-sage/25 pb-4">
        <div>
          <p className="font-mono text-[0.7rem] tracking-[0.18em] text-botanical-sage uppercase">
            03 · Food Web Explorer
          </p>
          <h2 className="mt-1 font-serif text-[2rem] leading-tight text-botanical-cream">
            Connect Everything
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => {
              setWebMode("explore");
              setFromId(null);
              setFeedback(`Showing all ${VALID_FOOD_WEB_LINKS.length} valid connections across feeding, pollination, decomposition, and habitat.`);
            }}
            className={`inline-flex cursor-pointer items-center gap-1.5 border-b-2 pb-1 font-mono text-[0.7rem] tracking-[0.1em] uppercase transition-colors ${
              webMode === "explore"
                ? "border-botanical-cream text-botanical-cream"
                : "border-transparent text-botanical-sage hover:text-botanical-cream"
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Full Web ({VALID_FOOD_WEB_LINKS.length})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setWebMode("build");
              setFocusedId(null);
              setFeedback("Build Mode: Click a source organism, then click a partner to draw your own bold link!");
            }}
            className={`inline-flex cursor-pointer items-center gap-1.5 border-b-2 pb-1 font-mono text-[0.7rem] tracking-[0.1em] uppercase transition-colors ${
              webMode === "build"
                ? "border-[#ffd166] text-[#ffd166]"
                : "border-transparent text-botanical-sage hover:text-botanical-cream"
            }`}
          >
            <GitBranch className="h-3.5 w-3.5" />
            <span>Build Quiz ({built.length}/{VALID_FOOD_WEB_LINKS.length})</span>
          </button>

          {webMode === "build" && (
            <button
              type="button"
              onClick={() => {
                setBuilt([]);
                setFromId(null);
                setFeedback("Cleared! Click any two organisms to connect them.");
              }}
              className="inline-flex cursor-pointer items-center gap-1 font-mono text-[0.68rem] text-botanical-moss uppercase hover:text-botanical-cream"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      {/* Freeflow Relationship Filters & Color Legend */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
        <button
          type="button"
          onClick={() => setLayer("all")}
          className={`cursor-pointer border-b pb-0.5 font-mono text-[0.7rem] tracking-[0.1em] uppercase transition-colors ${
            layer === "all"
              ? "border-botanical-cream text-botanical-cream"
              : "border-transparent text-botanical-sage/85 hover:text-botanical-cream"
          }`}
        >
          All Links ({activeLinks.length})
        </button>

        {(Object.keys(LINK_STYLE) as FoodWebLink["kind"][]).map((k) => {
          const st = LINK_STYLE[k];
          const count = activeLinks.filter((l) => l.kind === k).length;
          const active = layer === k;
          return (
            <button
              key={k}
              type="button"
              onClick={() => setLayer(active ? "all" : k)}
              className={`inline-flex cursor-pointer items-center gap-2 border-b pb-0.5 font-mono text-[0.7rem] tracking-[0.08em] uppercase transition-opacity ${
                layer === "all" || active ? "opacity-100" : "opacity-40 hover:opacity-80"
              }`}
              style={{
                borderColor: active ? st.color : "transparent",
                color: active ? st.color : "#d5e0c8",
              }}
            >
              <span
                className="inline-flex items-center"
                aria-hidden="true"
              >
                <span
                  className="inline-block h-[4px] w-6 rounded-full"
                  style={{ backgroundColor: st.color }}
                />
                <span
                  className="-ml-1 inline-block h-0 w-0 border-y-[4px] border-l-[6px] border-y-transparent"
                  style={{ borderLeftColor: st.color }}
                />
              </span>
              <span>
                {st.label} ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Freeflow Open Canvas: Bold Curved SVG Arrows + Unclipped Floating HTML Names */}
      <MobileExpandableStage title="Food Web Explorer" tone="dark">
      <div className="relative overflow-x-auto bg-[radial-gradient(ellipse_at_50%_42%,rgba(28,74,56,0.58)_0%,rgba(11,32,24,0.86)_72%,rgba(8,22,16,0.95)_100%)] px-2 py-3 sm:rounded-lg">
        <div className="relative mx-auto min-w-[760px] max-w-[1040px]" style={{ aspectRatio: "1000 / 580" }}>
          {/* Subtle Free-floating Trophic Guide Titles (No boxes) */}
          <div className="pointer-events-none absolute inset-x-0 top-1.5 flex justify-between px-[6%] font-mono text-[0.64rem] tracking-[0.18em] text-botanical-sage/65 uppercase">
            <span>Producers</span>
            <span>Herbivores &amp; Pollinators</span>
            <span>Secondary &amp; Predators</span>
            <span>Apex</span>
          </div>
          <div className="pointer-events-none absolute bottom-0 left-[20%] font-mono text-[0.6rem] tracking-[0.18em] text-[#e6a772]/65 uppercase">
            ↓ Soil Recycling &amp; Nutrient Return ↑
          </div>

          {/* SVG Arrow Layer */}
          <svg
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <defs>
              {(Object.keys(LINK_STYLE) as FoodWebLink["kind"][]).map((k) => (
                <marker
                  key={k}
                  id={`fw-arrow-${k}`}
                  viewBox="0 0 12 12"
                  refX="9"
                  refY="6"
                  markerWidth="6.5"
                  markerHeight="6.5"
                  orient="auto-start-reverse"
                >
                  <path d="M 1 1 L 11 6 L 1 11 z" fill={LINK_STYLE[k].color} />
                </marker>
              ))}
              {(Object.keys(LINK_STYLE) as FoodWebLink["kind"][]).map((k) => (
                <marker
                  key={`hi-${k}`}
                  id={`fw-arrow-hi-${k}`}
                  viewBox="0 0 12 12"
                  refX="9"
                  refY="6"
                  markerWidth="7.5"
                  markerHeight="7.5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0.5 L 11.5 6 L 0 11.5 z" fill={LINK_STYLE[k].color} />
                </marker>
              ))}
            </defs>

            {visibleLinks.map((lk, idx) => {
              const p1 = NODE_LAYOUT[lk.from];
              const p2 = NODE_LAYOUT[lk.to];
              if (!p1 || !p2) return null;

              const st = LINK_STYLE[lk.kind];
              // Separate opposite pairs so arrowheads never collide
              const hasReverse = visibleLinks.some(
                (o) => o.from === lk.to && o.to === lk.from
              );
              const bendSign = hasReverse
                ? lk.from < lk.to
                  ? 1.5
                  : -1.5
                : idx % 2 === 0
                  ? 0.9
                  : -0.9;

              const { d } = curvePath(p1, p2, bendSign);
              const isHighlighted =
                !activeNodeId || lk.from === activeNodeId || lk.to === activeNodeId;
              const isDirect =
                Boolean(activeNodeId) &&
                (lk.from === activeNodeId || lk.to === activeNodeId);

              return (
                <g
                  key={`${lk.from}-${lk.to}-${lk.kind}`}
                  style={{
                    opacity: isDirect ? 1 : activeNodeId ? 0.14 : 0.78,
                    transition: "opacity 240ms ease",
                  }}
                >
                  {/* Soft glow halo underneath bold line for instant contrast */}
                  <path
                    d={d}
                    fill="none"
                    stroke={st.color}
                    strokeOpacity={isDirect ? 0.36 : 0.16}
                    strokeWidth={isDirect ? 11 : 6.5}
                    strokeLinecap="round"
                  />
                  {/* Primary bold curved arrow */}
                  <path
                    d={d}
                    fill="none"
                    stroke={st.color}
                    strokeWidth={isDirect ? 4.6 : isHighlighted ? 3.1 : 2.2}
                    strokeLinecap="round"
                    markerEnd={
                      isDirect
                        ? `url(#fw-arrow-hi-${lk.kind})`
                        : `url(#fw-arrow-${lk.kind})`
                    }
                  />
                  {/* Animated energy flow pulse along active links */}
                  <path
                    d={d}
                    fill="none"
                    stroke="#f3f2e7"
                    strokeOpacity={isDirect ? 0.88 : 0.32}
                    strokeWidth={isDirect ? 2.1 : 1.3}
                    strokeLinecap="round"
                    className={isDirect ? "eco-flow-pulse" : "eco-flow-pulse--slow"}
                  />
                </g>
              );
            })}
          </svg>

          {/* Freeflow HTML Organism Nodes — ZERO enclosing boxes/shapes cutting text */}
          {Object.entries(NODE_LAYOUT).map(([id, pos]) => {
            const sp = ECOSYSTEM_SPECIES.find((s) => s.id === id);
            if (!sp) return null;

            const isFocused = focusedId === id || fromId === id;
            const isConnected = !activeNodeId || connectedNeighbors.has(id);
            const dim = Boolean(activeNodeId) && !isConnected;

            return (
              <button
                key={id}
                type="button"
                onClick={() => handleNodeClick(id)}
                onMouseEnter={() => setHoveredId(id)}
                onMouseLeave={() => setHoveredId((prev) => (prev === id ? null : prev))}
                onFocus={() => setHoveredId(id)}
                onBlur={() => setHoveredId((prev) => (prev === id ? null : prev))}
                style={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  opacity: dim ? 0.32 : 1,
                }}
                className="group absolute h-9 w-9 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full transition-all duration-200 focus:outline-none"
              >
                {/* Recognizable organic botanical / wildlife silhouette */}
                <span
                  className="mx-auto flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-120"
                  style={{
                    filter: isFocused
                      ? `drop-shadow(0 0 10px ${sp.color}) drop-shadow(0 2px 6px rgba(0,0,0,0.65))`
                      : "drop-shadow(0 2px 6px rgba(0,0,0,0.65))",
                    transform: isFocused ? "scale(1.22)" : undefined,
                  }}
                >
                  <EcosystemGlyph id={id} color={sp.color} size={isFocused ? 36 : 30} />
                </span>

                {/* Full unclipped floating name anchored dead-center below the beacon dot */}
                <span className="pointer-events-none absolute top-[102%] left-1/2 flex -translate-x-1/2 flex-col items-center">
                  <span
                    className={`block whitespace-nowrap text-[0.82rem] leading-tight tracking-[0.01em] transition-colors ${
                      isFocused
                        ? "font-semibold text-[#f8f7ee] underline decoration-[#ffd166] decoration-2 underline-offset-4"
                        : "font-medium text-botanical-cream group-hover:text-white"
                    }`}
                    style={{
                      textShadow:
                        "0 1px 4px rgba(5,16,12,0.96), 0 0 10px rgba(5,16,12,0.92)",
                    }}
                  >
                    {sp.name}
                  </span>

                  {/* Subtle floating trophic cue */}
                  <span
                    className={`block whitespace-nowrap font-mono text-[0.58rem] tracking-[0.12em] uppercase transition-opacity ${
                      isFocused ? "opacity-100 text-[#ffd166]" : "opacity-65 text-botanical-sage group-hover:opacity-100"
                    }`}
                    style={{
                      textShadow: "0 1px 4px rgba(5,16,12,0.96)",
                    }}
                  >
                    {GROUP_SHORT[sp.group]}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
      </MobileExpandableStage>

      {/* Freeflow Feedback & Active Organism Connections */}
      <div className="space-y-3 border-l-2 border-botanical-sage/55 pl-4">
        <p className="text-[0.95rem] leading-relaxed text-botanical-cream/95">
          {feedback}
        </p>

        {focusedSpecies && relatedLinks.length > 0 && (
          <div className="flex flex-wrap gap-x-6 gap-y-2.5 pt-1">
            {relatedLinks.map((lk) => {
              const fromSp = ECOSYSTEM_SPECIES.find((s) => s.id === lk.from);
              const toSp = ECOSYSTEM_SPECIES.find((s) => s.id === lk.to);
              const st = LINK_STYLE[lk.kind];
              return (
                <div key={`${lk.from}-${lk.to}-${lk.kind}`} className="max-w-sm">
                  <p className="inline-flex flex-wrap items-center gap-1.5 font-mono text-[0.72rem] font-semibold" style={{ color: st.color }}>
                    <span>{fromSp?.name}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                    <span>{toSp?.name}</span>
                    <span className="font-normal opacity-75">({st.label})</span>
                  </p>
                  <p className="mt-0.5 text-[0.82rem] leading-snug text-botanical-moss/88">
                    {lk.explanation}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <p className="inline-flex items-start gap-2 font-mono text-[0.68rem] leading-relaxed text-botanical-sage/90">
        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8de06e]" />
        <span>
          Core ecological rule: Energy flows ONE way through feeding levels (sun → producers → consumers, dissipating heat at each step), while matter/nutrients are recycled continuously through decomposers.
        </span>
      </p>
    </div>
  );
}