"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Eye, Redo2, RotateCcw, Trash2, Undo2 } from "lucide-react";
import { motion } from "motion/react";
import { MobileExpandableStage } from "@/components/science";
import {
  ECOSYSTEM_SPECIES,
  VALID_FOOD_WEB_LINKS,
  type EcosystemSpecies,
  type FoodWebLink,
  type OrganismGroup,
} from "@/data/ecosystemSimulator";
import { EcosystemGlyph } from "./EcosystemGlyphs";

type ZoomView = "whole" | "canopy" | "underground";

const GROUP_LABELS: Record<OrganismGroup, string> = {
  producer: "Producers",
  primary: "Primary",
  secondary: "Secondary",
  predator: "Predators",
  pollinator: "Pollinators",
  decomposer: "Decomposers",
};

const LINK_COLOR: Record<FoodWebLink["kind"], string> = {
  feeding: "#8de06e",
  pollination: "#ffd166",
  decomposition: "#e6a772",
  habitat: "#6ad1cb",
};

const VIEW_W = 1000;
const VIEW_H = 520;

function dioramaCurve(a: EcosystemSpecies, b: EcosystemSpecies, sign: number) {
  const x1 = (a.x / 100) * VIEW_W;
  const y1 = (a.y / 100) * VIEW_H;
  const x2 = (b.x / 100) * VIEW_W;
  const y2 = (b.y / 100) * VIEW_H;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy) || 1;
  const sx = x1 + (dx / dist) * 14;
  const sy = y1 + (dy / dist) * 14;
  const ex = x2 - (dx / dist) * 18;
  const ey = y2 - (dy / dist) * 18;
  const mx = (sx + ex) / 2;
  const my = (sy + ey) / 2;
  const nx = -dy / dist;
  const ny = dx / dist;
  const offset = Math.min(72, Math.max(22, dist * 0.16)) * sign;
  return `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${(mx + nx * offset).toFixed(1)} ${(my + ny * offset).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
}

interface EcosystemSandboxProps {
  placedIds: Set<string>;
  onUpdatePlaced: (next: Set<string>, note: string) => void;
  onDiscover: (species: EcosystemSpecies) => void;
  onOpenTopic: (topicId: string) => void;
}

export function EcosystemSandbox({
  placedIds,
  onUpdatePlaced,
  onDiscover,
  onOpenTopic,
}: EcosystemSandboxProps) {
  const [zoom, setZoom] = useState<ZoomView>("whole");
  const [selectedId, setSelectedId] = useState<string>("oak");
  const [showAllLinks, setShowAllLinks] = useState(true);
  const [groupFilter, setGroupFilter] = useState<OrganismGroup | "all">("all");
  const [history, setHistory] = useState<Set<string>[]>([]);
  const [future, setFuture] = useState<Set<string>[]>([]);
  const [constraintNote, setConstraintNote] = useState<string | null>(null);

  const selectedSpecies =
    ECOSYSTEM_SPECIES.find((s) => s.id === selectedId) ?? ECOSYSTEM_SPECIES[0];

  const canPlace = (sp: EcosystemSpecies): string | null => {
    if (sp.group === "pollinator" && !placedIds.has("wildflower") && !placedIds.has("shrub")) {
      return `${sp.name} needs flowering resources first! Place Meadow Wildflower or Elderberry Shrub.`;
    }
    if (sp.id === "frog" && !placedIds.has("pondweed") && !placedIds.has("grasshopper")) {
      return "Green Stream Frog needs insect prey (Grasshopper) or stream bank reeds (Aquatic Reed) nearby!";
    }
    if (sp.group === "predator" && !placedIds.has("rabbit") && !placedIds.has("songbird") && !placedIds.has("grasshopper")) {
      return `${sp.name} needs prey in the valley first! Introduce Grasshopper, Rabbit, or Songbird.`;
    }
    if (sp.group === "primary" && !placedIds.has("grass") && !placedIds.has("oak") && !placedIds.has("shrub")) {
      return `${sp.name} needs producers first! Plant White Oak, Meadow Grass, or Elderberry Shrub.`;
    }
    return null;
  };

  const toggleSpecies = (sp: EcosystemSpecies) => {
    if (placedIds.has(sp.id)) {
      const next = new Set(placedIds);
      next.delete(sp.id);
      setHistory((h) => [...h, new Set(placedIds)]);
      setFuture([]);
      setConstraintNote(null);
      onUpdatePlaced(next, `Removed ${sp.name}. Notice how connected species may lose food, shelter, or pollination.`);
      return;
    }

    const blocked = canPlace(sp);
    if (blocked) {
      setConstraintNote(blocked);
      return;
    }

    const next = new Set(placedIds);
    next.add(sp.id);
    setHistory((h) => [...h, new Set(placedIds)]);
    setFuture([]);
    setConstraintNote(null);
    setSelectedId(sp.id);
    onDiscover(sp);
    onUpdatePlaced(next, sp.mycoLine);
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setFuture((f) => [new Set(placedIds), ...f]);
    onUpdatePlaced(prev, "Undid last placement step.");
  };

  const handleRedo = () => {
    if (future.length === 0) return;
    const next = future[0];
    setFuture((f) => f.slice(1));
    setHistory((h) => [...h, new Set(placedIds)]);
    onUpdatePlaced(next, "Redid placement step.");
  };

  const filteredLibrary = ECOSYSTEM_SPECIES.filter(
    (s) => groupFilter === "all" || s.group === groupFilter
  );

  const visibleOrganisms = useMemo(
    () =>
      ECOSYSTEM_SPECIES.filter((sp) => {
        if (!placedIds.has(sp.id)) return false;
        if (zoom === "underground") return sp.habitat === "underground";
        if (zoom === "canopy") return sp.habitat === "canopy" || sp.group === "pollinator";
        return true;
      }),
    [placedIds, zoom]
  );

  const visibleIds = useMemo(
    () => new Set(visibleOrganisms.map((s) => s.id)),
    [visibleOrganisms]
  );

  const dioramaLinks = useMemo(
    () =>
      VALID_FOOD_WEB_LINKS.filter(
        (l) => visibleIds.has(l.from) && visibleIds.has(l.to)
      ),
    [visibleIds]
  );

  return (
    <div className="space-y-6 bg-transparent py-2">
      {/* Freeflow Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-botanical-sage/25 pb-4">
        <div>
          <p className="font-mono text-[0.7rem] tracking-[0.18em] text-botanical-sage uppercase">
            02 · Interactive Diorama &amp; Build Mode
          </p>
          <h2 className="mt-1 font-serif text-[2rem] leading-tight text-botanical-cream">
            Build a Living World
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {(["whole", "canopy", "underground"] as ZoomView[]).map((z) => (
            <button
              key={z}
              type="button"
              onClick={() => setZoom(z)}
              className={`cursor-pointer border-b-2 pb-1 font-mono text-[0.7rem] tracking-[0.08em] uppercase transition-colors ${
                zoom === z
                  ? "border-botanical-cream text-botanical-cream"
                  : "border-transparent text-botanical-sage hover:text-botanical-cream"
              }`}
            >
              {z === "whole" ? "Whole Valley" : z === "canopy" ? "Canopy & Air" : "Underground"}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setShowAllLinks((v) => !v)}
            className={`inline-flex cursor-pointer items-center gap-1 font-mono text-[0.68rem] uppercase transition-colors ${
              showAllLinks ? "text-[#8de06e]" : "text-botanical-sage hover:text-botanical-cream"
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>{showAllLinks ? "Links On" : "Selected Only"}</span>
          </button>

          <div className="flex items-center gap-2 pl-1">
            <button
              type="button"
              onClick={handleUndo}
              disabled={history.length === 0}
              aria-label="Undo placement"
              className="cursor-pointer p-1 text-botanical-moss hover:text-botanical-cream disabled:opacity-35"
            >
              <Undo2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleRedo}
              disabled={future.length === 0}
              aria-label="Redo placement"
              className="cursor-pointer p-1 text-botanical-moss hover:text-botanical-cream disabled:opacity-35"
            >
              <Redo2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setHistory((h) => [...h, new Set(placedIds)]);
                onUpdatePlaced(new Set(["oak", "shrub", "grass", "wildflower", "fungi", "bee", "rabbit"]), "Reset to starter woodland base.");
              }}
              aria-label="Reset ecosystem"
              className="cursor-pointer p-1 text-botanical-moss hover:text-botanical-cream"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Freeflow Layered Temperate Diorama + Bold Relationship Arcs + Unclipped HTML Labels */}
      <MobileExpandableStage title="Ecosystem Habitat Diorama" tone="dark">
      <div className="relative overflow-x-auto sm:rounded-lg">
        <div
          className="relative mx-auto min-w-[720px] max-w-[1040px] overflow-hidden bg-[#133327]"
          style={{ aspectRatio: "1000 / 520" }}
        >
          {/* SVG Terrain + Bold Arcs */}
          <svg
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            className="pointer-events-none block h-full w-full"
            role="img"
            aria-label="Interactive temperate forest, meadow, stream, and underground ecosystem diorama"
          >
            <defs>
              {(Object.keys(LINK_COLOR) as FoodWebLink["kind"][]).map((k) => (
                <marker
                  key={k}
                  id={`dio-arr-${k}`}
                  viewBox="0 0 12 12"
                  refX="9"
                  refY="6"
                  markerWidth="6.5"
                  markerHeight="6.5"
                  orient="auto-start-reverse"
                >
                  <path d="M 1 1 L 11 6 L 1 11 z" fill={LINK_COLOR[k]} />
                </marker>
              ))}
            </defs>

            {/* Sky & Atmosphere */}
            <rect
              width={VIEW_W}
              height="390"
              fill={zoom === "underground" ? "#1d1812" : "#183e2f"}
              className="transition-colors duration-500"
            />
            {zoom !== "underground" && (
              <>
                <circle cx="885" cy="78" r="46" fill="#f5eab8" fillOpacity="0.78" />
                <circle cx="885" cy="78" r="88" fill="#f5eab8" fillOpacity="0.1" />
                {/* Distant misty woodland hills */}
                <path
                  d="M0,335 Q180,260 390,318 T820,286 T1000,320 L1000,390 L0,390 Z"
                  fill="#1f4d3a"
                  fillOpacity="0.65"
                />
                {/* Soft canopy silhouette behind White Oak */}
                <rect x="118" y="180" width="24" height="190" fill="#3a2c20" fillOpacity="0.55" />
                <ellipse cx="130" cy="170" rx="88" ry="56" fill="#2d6340" fillOpacity="0.55" />
                <ellipse cx="176" cy="186" rx="54" ry="38" fill="#3c7348" fillOpacity="0.4" />
                {/* Clouds */}
                <ellipse cx="260" cy="74" rx="70" ry="18" fill="#f3f2e7" fillOpacity="0.13" />
                <ellipse cx="590" cy="54" rx="58" ry="15" fill="#f3f2e7" fillOpacity="0.11" />
              </>
            )}

            {/* Meadow Ground & Deep Soil Horizons */}
            <path d="M0,355 Q270,334 590,352 T1000,342 L1000,520 L0,520 Z" fill="#3c2f22" />
            <path d="M0,406 Q320,392 640,404 T1000,398 L1000,520 L0,520 Z" fill="#281e16" />
            {/* Stream Water */}
            <path
              d="M710,346 C755,392 812,418 874,432 L1000,432 L1000,342 Z"
              fill="#2c7375"
              fillOpacity="0.88"
            />
            <path
              d="M748,366 C790,390 838,402 908,404"
              stroke="#bfe5e6"
              strokeOpacity="0.35"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
            />

            {/* Ambient underground roots */}
            <g stroke="#d5c7ab" strokeOpacity="0.22" strokeWidth="2" fill="none" strokeLinecap="round">
              <path d="M130,356 C122,400 100,438 72,482" />
              <path d="M130,356 C158,404 198,430 250,456" />
              <path d="M420,356 C410,398 400,424 388,460" />
              <path d="M420,356 C446,392 480,418 526,444" />
            </g>

            {/* Bold Curved Ecological Connections */}
            {dioramaLinks.map((lk, idx) => {
              const a = visibleOrganisms.find((s) => s.id === lk.from);
              const b = visibleOrganisms.find((s) => s.id === lk.to);
              if (!a || !b) return null;

              const isConnected = lk.from === selectedId || lk.to === selectedId;
              if (!showAllLinks && !isConnected) return null;

              const hasReverse = dioramaLinks.some(
                (o) => o.from === lk.to && o.to === lk.from
              );
              const sign = hasReverse
                ? lk.from < lk.to
                  ? 1.5
                  : -1.5
                : idx % 2 === 0
                  ? 0.9
                  : -0.9;
              const d = dioramaCurve(a, b, sign);
              const col = LINK_COLOR[lk.kind];

              return (
                <g
                  key={`${lk.from}-${lk.to}-${lk.kind}`}
                  style={{
                    opacity: isConnected ? 1 : 0.24,
                    transition: "opacity 240ms ease",
                  }}
                >
                  {isConnected && (
                    <path
                      d={d}
                      fill="none"
                      stroke={col}
                      strokeOpacity="0.32"
                      strokeWidth="10"
                      strokeLinecap="round"
                    />
                  )}
                  <path
                    d={d}
                    fill="none"
                    stroke={col}
                    strokeWidth={isConnected ? 4.2 : 2.1}
                    strokeLinecap="round"
                    markerEnd={isConnected ? `url(#dio-arr-${lk.kind})` : undefined}
                  />
                  {isConnected && (
                    <path
                      d={d}
                      fill="none"
                      stroke="#f3f2e7"
                      strokeOpacity="0.88"
                      strokeWidth="2"
                      strokeLinecap="round"
                      className="eco-flow-pulse"
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* Subtle Free-floating Zone Labels */}
          <span
            className="pointer-events-none absolute top-[62%] right-5 font-mono text-[0.65rem] tracking-[0.16em] text-[#cce9ea]/85 uppercase"
            style={{ textShadow: "0 1px 4px rgba(5,16,12,0.9)" }}
          >
            Stream Habitat
          </span>
          <span
            className="pointer-events-none absolute bottom-3 left-4 font-mono text-[0.64rem] tracking-[0.16em] text-[#d5c7ab]/80 uppercase"
            style={{ textShadow: "0 1px 4px rgba(5,16,12,0.9)" }}
          >
            Soil &amp; Decomposer Layer
          </span>

          {/* Freeflow Organic Species Glyphs — recognizable botanical & wildlife silhouettes */}
          {visibleOrganisms.map((sp) => {
            const active = sp.id === selectedId;
            return (
              <motion.button
                key={sp.id}
                type="button"
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                onClick={() => {
                  setSelectedId(sp.id);
                  onDiscover(sp);
                  onUpdatePlaced(placedIds, sp.mycoLine);
                }}
                style={{
                  left: `${sp.x}%`,
                  top: `${sp.y}%`,
                }}
                className="group absolute h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full focus:outline-none"
              >
                <span
                  className="mx-auto flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-120"
                  style={{
                    filter: active
                      ? `drop-shadow(0 0 10px ${sp.color}) drop-shadow(0 2px 6px rgba(0,0,0,0.65))`
                      : "drop-shadow(0 2px 6px rgba(0,0,0,0.65))",
                    transform: active ? "scale(1.22)" : undefined,
                  }}
                >
                  <EcosystemGlyph id={sp.id} color={sp.color} size={active ? 44 : 36} />
                </span>

                <span
                  className={`pointer-events-none absolute top-[100%] left-1/2 block -translate-x-1/2 whitespace-nowrap text-[0.76rem] leading-tight transition-colors ${
                    active
                      ? "font-semibold text-white underline decoration-[#ffd166] decoration-2 underline-offset-4"
                      : "font-medium text-botanical-cream/95 group-hover:text-white"
                  }`}
                  style={{
                    textShadow:
                      "0 1px 4px rgba(5,16,12,0.98), 0 0 10px rgba(5,16,12,0.94)",
                  }}
                >
                  {sp.name}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
      </MobileExpandableStage>

      {constraintNote && (
        <p className="border-l-2 border-[#e07a5f] pl-3.5 text-[0.9rem] text-[#f5cbbd]">
          {constraintNote}
        </p>
      )}

      {/* Freeflow Selected Organism Summary */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-t border-botanical-sage/25 pt-5">
        <div className="max-w-2xl">
          <p className="font-mono text-[0.68rem] tracking-[0.14em] text-botanical-sage uppercase">
            {GROUP_LABELS[selectedSpecies.group]} ·{" "}
            <span className="italic normal-case">{selectedSpecies.scientificName}</span>
          </p>
          <h3 className="mt-0.5 font-serif text-[1.7rem] leading-snug text-botanical-cream">
            {selectedSpecies.name}
          </h3>
          <p className="mt-1 text-[0.95rem] text-botanical-moss/92">
            {selectedSpecies.role}
          </p>
          <p className="mt-2 font-mono text-[0.7rem] text-botanical-sage">
            Depends on: {selectedSpecies.dependsOn.join(", ")} · Supports: {selectedSpecies.supports.join(", ")}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {placedIds.has(selectedSpecies.id) && (
            <button
              type="button"
              onClick={() => toggleSpecies(selectedSpecies)}
              className="inline-flex cursor-pointer items-center gap-1.5 border-b border-transparent pb-0.5 font-mono text-[0.7rem] text-[#f5b4a2] uppercase hover:border-[#f5b4a2]"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Remove</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onOpenTopic(selectedSpecies.topicId)}
            className="inline-flex cursor-pointer items-center gap-1 border-b border-botanical-cream/65 pb-0.5 font-mono text-[0.7rem] text-botanical-cream uppercase hover:text-botanical-moss"
          >
            <span>Atlas Entry</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Freeflow Species Toggle Strip (NO heavy boxes!) */}
      <div className="space-y-4 border-t border-botanical-sage/20 pt-5">
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          <button
            type="button"
            onClick={() => setGroupFilter("all")}
            className={`cursor-pointer border-b pb-0.5 font-mono text-[0.68rem] uppercase transition-colors ${
              groupFilter === "all"
                ? "border-botanical-cream text-botanical-cream"
                : "border-transparent text-botanical-sage hover:text-botanical-cream"
            }`}
          >
            All ({ECOSYSTEM_SPECIES.length})
          </button>
          {(Object.keys(GROUP_LABELS) as OrganismGroup[]).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGroupFilter(g)}
              className={`cursor-pointer border-b pb-0.5 font-mono text-[0.68rem] uppercase transition-colors ${
                groupFilter === g
                  ? "border-botanical-cream text-botanical-cream"
                  : "border-transparent text-botanical-sage hover:text-botanical-cream"
              }`}
            >
              {GROUP_LABELS[g]}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-2.5">
          {filteredLibrary.map((sp) => {
            const placed = placedIds.has(sp.id);
            return (
              <button
                key={sp.id}
                type="button"
                onClick={() => toggleSpecies(sp)}
                className={`inline-flex cursor-pointer items-center gap-2 border-b pb-0.5 text-[0.9rem] transition-all ${
                  placed
                    ? "border-botanical-moss/65 text-botanical-cream"
                    : "border-transparent text-botanical-sage/75 hover:border-botanical-sage hover:text-botanical-cream"
                }`}
              >
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full"
                  style={{
                    backgroundColor: placed ? sp.color : "transparent",
                    border: `1.5px solid ${sp.color}`,
                  }}
                />
                <span>{sp.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}