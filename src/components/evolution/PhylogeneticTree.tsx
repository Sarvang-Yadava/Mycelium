"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { MoveHorizontal, RotateCcw } from "lucide-react";
import { MobileExpandableStage } from "@/components/science";
import {
  GEOLOGICAL_BANDS,
  PHYLO_NODES,
  TRAIT_FILTERS,
  type PhyloNode,
  type TraitId,
} from "@/data/evolutionTimeline";
import { ScientificCallout } from "@/components/science";

interface PhylogeneticTreeProps {
  onSelectNode?: (node: PhyloNode) => void;
  onOpenTopic: (topicId: string) => void;
  onOpenChapter?: (chapterId: "ch1" | "ch2" | "ch3" | "ch4" | "ch5" | "ch6" | "ch7") => void;
}

function getAncestorPath(nodeId: string): Set<string> {
  const path = new Set<string>();
  let cur: PhyloNode | undefined = PHYLO_NODES.find((n) => n.id === nodeId);
  while (cur) {
    path.add(cur.id);
    const pid = cur.parentId;
    cur = pid ? PHYLO_NODES.find((n) => n.id === pid) : undefined;
  }
  return path;
}

function getDescendantSet(nodeId: string): Set<string> {
  const desc = new Set<string>();
  const stack = [nodeId];
  while (stack.length > 0) {
    const id = stack.pop()!;
    for (const child of PHYLO_NODES) {
      if (child.parentId === id && !desc.has(child.id)) {
        desc.add(child.id);
        stack.push(child.id);
      }
    }
  }
  return desc;
}

function TipGlyph({ kind }: { kind?: PhyloNode["tipKind"] }) {
  if (!kind) return null;
  if (kind === "algae") {
    return (
      <g stroke="#79d4ee" strokeWidth="1.9" strokeLinecap="round" fill="none">
        <path d="M0,0 L16,0 M5,-6 L11,0 L5,6 M11,-5 L16,0 L11,5" />
      </g>
    );
  }
  if (kind === "moss") {
    return <path d="M0,4 C4,-8 14,-8 18,4 Z" fill="#8de06e" stroke="#0c2119" strokeWidth="1" />;
  }
  if (kind === "cooksonia") {
    return (
      <g stroke="#e6a772" strokeWidth="1.9" strokeLinecap="round" fill="none">
        <path d="M0,7 L0,-3 L-6,-10 M0,-3 L6,-10" />
        <ellipse cx="-6" cy="-12" rx="3.2" ry="2.2" fill="#ffd166" stroke="none" />
        <ellipse cx="6" cy="-12" rx="3.2" ry="2.2" fill="#ffd166" stroke="none" />
      </g>
    );
  }
  if (kind === "lycophyte") {
    return (
      <g stroke="#a4d47c" strokeWidth="1.9" fill="none" strokeLinecap="round">
        <path d="M0,7 L0,-11 M0,2 L-5,-2 M0,2 L5,-2 M0,-4 L-5,-8 M0,-4 L5,-8" />
      </g>
    );
  }
  if (kind === "fern") {
    return (
      <path d="M0,7 C5,2 9,-4 15,-9 M4,2 L10,3 M6,-3 L12,-2" stroke="#7ec972" strokeWidth="2.1" strokeLinecap="round" fill="none" />
    );
  }
  if (kind === "horsetail") {
    return (
      <g stroke="#a8d182" strokeWidth="1.9" fill="none" strokeLinecap="round">
        <path d="M7,7 L7,-9 M2,3 L12,3 M3,-2 L11,-2 M4,-6 L10,-6" />
      </g>
    );
  }
  if (kind === "cycad") {
    return (
      <path d="M7,7 L7,-6 M7,0 L1,-5 M7,0 L13,-5 M7,-3 L2,-8 M7,-3 L12,-8" stroke="#c9b468" strokeWidth="1.9" fill="none" strokeLinecap="round" />
    );
  }
  if (kind === "conifer") {
    return (
      <path d="M0,7 L7.5,-8 L15,7 Z" fill="#4f9960" stroke="#e4eed8" strokeWidth="0.9" />
    );
  }
  if (kind === "basal-flower") {
    return (
      <g>
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse key={deg} cx="8" cy="-4.5" rx="2.6" ry="4.6" fill="#f3f2e7" transform={`rotate(${deg} 8 0)`} />
        ))}
        <circle cx="8" cy="0" r="2.6" fill="#ffd166" />
      </g>
    );
  }
  if (kind === "monocot") {
    return (
      <path d="M0,7 C2,-3 7,-8 15,-10 M5,7 C7,-1 11,-5 17,-2" stroke="#c5e69c" strokeWidth="2.2" strokeLinecap="round" fill="none" />
    );
  }
  return (
    <g>
      {[0, 72, 144, 216, 288].map((deg) => (
        <ellipse key={deg} cx="8" cy="-4.5" rx="3" ry="4.8" fill="#f2a799" transform={`rotate(${deg} 8 0)`} />
      ))}
      <circle cx="8" cy="0" r="2.6" fill="#ffd166" />
    </g>
  );
}

function organicBranchPath(parent: PhyloNode, child: PhyloNode): string {
  const dx = child.x - parent.x;
  const cx1 = parent.x + dx * 0.42;
  const cy1 = parent.y;
  const cx2 = parent.x + dx * 0.56;
  const cy2 = child.y;
  return `M ${parent.x} ${parent.y} C ${cx1.toFixed(1)} ${cy1.toFixed(1)}, ${cx2.toFixed(1)} ${cy2.toFixed(1)}, ${child.x} ${child.y}`;
}

export function PhylogeneticTree({
  onSelectNode,
  onOpenTopic,
  onOpenChapter,
}: PhylogeneticTreeProps) {
  const [selectedId, setSelectedId] = useState<string>("embryophytes");
  const [activeTrait, setActiveTrait] = useState<TraitId | null>(null);

  const selectedNode =
    PHYLO_NODES.find((n) => n.id === selectedId) ?? PHYLO_NODES[2];

  const ancestorSet = useMemo(() => getAncestorPath(selectedId), [selectedId]);
  const descendantSet = useMemo(() => getDescendantSet(selectedId), [selectedId]);

  const traitDef = activeTrait
    ? TRAIT_FILTERS.find((t) => t.id === activeTrait) ?? null
    : null;

  const getBranchState = (node: PhyloNode): "ancestor" | "descendant" | "trait" | "dim" => {
    if (traitDef) return node.traits.includes(traitDef.id) ? "trait" : "dim";
    if (ancestorSet.has(node.id)) return "ancestor";
    if (descendantSet.has(node.id)) return "descendant";
    return "dim";
  };

  const handleSelect = (node: PhyloNode) => {
    setSelectedId(node.id);
    onSelectNode?.(node);
  };

  return (
    <div className="space-y-6 bg-transparent py-2">
      {/* Header + Reset */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-botanical-sage/25 pb-4">
        <div>
          <p className="font-mono text-[0.72rem] tracking-[0.18em] text-botanical-sage uppercase">
            00 · Branching Phylogeny (&gt;470 Ma → Today)
          </p>
          <h2 className="mt-1 font-serif text-[2.1rem] leading-tight text-botanical-cream">
            Tree of Land Plants — Not a Ladder
          </h2>
        </div>

        <button
          type="button"
          onClick={() => {
            setSelectedId("embryophytes");
            setActiveTrait(null);
            const emb = PHYLO_NODES.find((n) => n.id === "embryophytes");
            if (emb) onSelectNode?.(emb);
          }}
          className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[0.72rem] text-botanical-moss uppercase hover:text-botanical-cream"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Selection</span>
        </button>
      </div>

      {/* 7 Interactive Trait Filters */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
        <span className="font-mono text-[0.68rem] tracking-[0.14em] text-botanical-sage uppercase">
          Filter Shared Trait:
        </span>
        {TRAIT_FILTERS.map((tr) => {
          const active = activeTrait === tr.id;
          return (
            <button
              key={tr.id}
              type="button"
              onClick={() => {
                setActiveTrait(active ? null : tr.id);
                if (!active) {
                  const origin = PHYLO_NODES.find((n) => n.id === tr.originNodeId);
                  if (origin) handleSelect(origin);
                }
              }}
              aria-pressed={active}
              className="cursor-pointer border-b-2 pb-0.5 font-mono text-[0.72rem] uppercase transition-colors hover:opacity-100"
              style={{
                borderColor: active ? tr.color : "transparent",
                color: active ? tr.color : "#d5e0c8",
                opacity: active ? 1 : 0.85,
              }}
            >
              {tr.label}
            </button>
          );
        })}
      </div>

      {traitDef && (
        <p
          className="border-l-2 pl-3.5 text-[0.94rem] text-botanical-cream/95"
          style={{ borderColor: traitDef.color }}
        >
          <strong style={{ color: traitDef.color }}>{traitDef.label}:</strong>{" "}
          {traitDef.note}
        </p>
      )}

      {/* Independently Scrollable Wide Canvas with generous 320px right label gutter */}
      <div className="space-y-2">
        <div className="flex items-center justify-between font-mono text-[0.66rem] tracking-[0.12em] text-botanical-sage uppercase">
          <span>Click any branch to trace its full ancestry &amp; descendants</span>
          <span className="inline-flex items-center gap-1.5 text-botanical-moss/85">
            <MoveHorizontal className="h-3.5 w-3.5" />
            <span>Scroll tree horizontally →</span>
          </span>
        </div>

        <MobileExpandableStage title="Phylogenetic Tree of Land Plants" tone="dark">
        <div className="relative w-full overflow-x-auto rounded-lg bg-[#091b14] p-2 ring-1 ring-botanical-sage/20">
          <div className="relative min-w-[1180px]">
            <svg
              viewBox="0 0 1440 680"
              className="block h-auto w-full"
              role="img"
              aria-label="Interactive branching phylogenetic tree showing shared green algal ancestry, embryophytes, bryophytes, vascular plants, early fossils like Cooksonia, lycophytes, ferns, gymnosperms, and angiosperms across geological time"
            >
              {/* Geological Time Bands */}
              {GEOLOGICAL_BANDS.map((b) => (
                <g key={b.id}>
                  <rect
                    x={b.xStart}
                    y="44"
                    width={b.xEnd - b.xStart}
                    height="620"
                    fill={b.fill}
                  />
                  <line
                    x1={b.xEnd}
                    y1="44"
                    x2={b.xEnd}
                    y2="664"
                    stroke="#d5e0c8"
                    strokeOpacity="0.14"
                    strokeDasharray="4 6"
                  />
                  <text
                    x={(b.xStart + b.xEnd) / 2}
                    y="22"
                    textAnchor="middle"
                    fill="#f3f2e7"
                    fontSize="11.5"
                    fontWeight="600"
                    fontFamily="IBM Plex Mono, monospace"
                    opacity="0.92"
                  >
                    {b.label.toUpperCase()}
                  </text>
                  <text
                    x={(b.xStart + b.xEnd) / 2}
                    y="37"
                    textAnchor="middle"
                    fill="#b8c9ad"
                    fontSize="9.5"
                    fontFamily="IBM Plex Mono, monospace"
                    opacity="0.88"
                  >
                    {b.approxMa}
                  </text>
                </g>
              ))}

              {/* Right endpoint label backdrop column for maximum readability */}
              <rect x="1140" y="44" width="300" height="620" fill="rgba(9,24,18,0.82)" />
              <text x="1160" y="26" fill="#ffd166" fontSize="11" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                LIVING LINEAGES TODAY
              </text>

              {/* Base Organic Tapering Branches */}
              {PHYLO_NODES.map((node) => {
                if (!node.parentId) return null;
                const parent = PHYLO_NODES.find((p) => p.id === node.parentId);
                if (!parent) return null;

                const d = organicBranchPath(parent, node);
                const state = getBranchState(node);
                const isActivePath = state !== "dim";
                const strokeCol =
                  state === "trait" && traitDef
                    ? traitDef.color
                    : state === "ancestor"
                      ? "#ffd166"
                      : state === "descendant"
                        ? "#8de06e"
                        : "#4d6e5a";

                return (
                  <g
                    key={`br-${node.id}`}
                    style={{
                      opacity: isActivePath ? 1 : 0.36,
                      transition: "opacity 260ms ease",
                    }}
                  >
                    {/* Soft ambient halo */}
                    {isActivePath && (
                      <path
                        d={d}
                        fill="none"
                        stroke={strokeCol}
                        strokeOpacity="0.28"
                        strokeWidth={node.thickness + 10}
                        strokeLinecap="round"
                      />
                    )}
                    {/* Base branch curve */}
                    <path
                      d={d}
                      fill="none"
                      stroke={strokeCol}
                      strokeWidth={node.thickness}
                      strokeDasharray={node.status === "extinct-fossil" ? "9 6" : undefined}
                      strokeLinecap="round"
                    />
                    {/* Animated Traversal Sweep re-triggered on node selection */}
                    {isActivePath && (
                      <motion.path
                        key={`trav-${selectedId}-${activeTrait ?? "none"}-${node.id}`}
                        d={d}
                        fill="none"
                        stroke="#ffffff"
                        strokeOpacity="0.82"
                        strokeWidth={Math.max(2.2, node.thickness * 0.34)}
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0.95 }}
                        animate={{ pathLength: 1, opacity: 0.35 }}
                        transition={{
                          duration: state === "ancestor" ? 0.65 : 0.95,
                          delay: state === "descendant" ? 0.35 : 0,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    )}
                  </g>
                );
              })}

              {/* High-Contrast Nodes, Fossil Diamonds, Botanical Tips & Generous Labels */}
              {PHYLO_NODES.map((node) => {
                const state = getBranchState(node);
                const active = node.id === selectedId;
                const isExtinct = node.status === "extinct-fossil";
                const isAncestor = node.status === "ancestor";

                return (
                  <g
                    key={node.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect ${node.label} (${node.approxPeriod})`}
                    onClick={() => handleSelect(node)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleSelect(node);
                      }
                    }}
                    style={{
                      opacity: state !== "dim" || active ? 1 : 0.48,
                      transition: "opacity 240ms ease",
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    {isExtinct ? (
                      <polygon
                        points={`${node.x},${node.y - 11} ${node.x + 11},${node.y} ${node.x},${node.y + 11} ${node.x - 11},${node.y}`}
                        fill="#e6a772"
                        stroke={active ? "#ffffff" : "#091b14"}
                        strokeWidth={active ? "3" : "1.8"}
                      />
                    ) : (
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={active ? 11.5 : isAncestor ? 8.5 : 6.5}
                        fill={
                          active
                            ? "#ffffff"
                            : state === "ancestor"
                              ? "#ffd166"
                              : state === "descendant"
                                ? "#8de06e"
                                : "#b9cfb0"
                        }
                        stroke={active ? "#ffd166" : "#091b14"}
                        strokeWidth={active ? "3" : "2.2"}
                      />
                    )}

                    {/* Botanical silhouette tip */}
                    {node.tipKind && (
                      <g transform={`translate(${node.x + 16}, ${node.y})`}>
                        <TipGlyph kind={node.tipKind} />
                      </g>
                    )}

                    {/* Innovation Badge riding clearly above ancestral forks */}
                    {node.innovationBadge && (
                      <text
                        x={node.x}
                        y={node.y - 20}
                        textAnchor="middle"
                        fill="#ffd978"
                        fontSize="11.2"
                        fontWeight="600"
                        fontFamily="IBM Plex Mono, monospace"
                        style={{
                          paintOrder: "stroke",
                          stroke: "#071611",
                          strokeWidth: "4.5px",
                        }}
                      >
                        {node.innovationBadge}
                      </text>
                    )}

                    {/* High-contrast unclipped label */}
                    <text
                      x={node.status === "extant" ? node.x + 42 : node.x}
                      y={node.status === "extant" ? node.y + 5 : node.y + 26}
                      textAnchor={node.status === "extant" ? "start" : "middle"}
                      fill={active ? "#ffd166" : "#f6f5eb"}
                      fontSize={node.status === "extant" ? "13.8" : "11.8"}
                      fontWeight={active || node.status === "extant" ? "700" : "600"}
                      fontFamily="IBM Plex Mono, monospace"
                      style={{
                        paintOrder: "stroke",
                        stroke: "#071611",
                        strokeWidth: "4.5px",
                      }}
                    >
                      {node.shortLabel}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
        </MobileExpandableStage>
      </div>

      {/* Clear Color-Coded Legend */}
      <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[0.7rem] text-botanical-moss uppercase">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-6 rounded-full bg-[#ffd166]" /> Ancestral Path → Selected
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-6 rounded-full bg-[#8de06e]" /> Descendant Lineages
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rotate-45 bg-[#e6a772]" /> Extinct Fossil (†)
        </span>
        <span className="text-botanical-sage">
          Branch thickness shows structure, not species count or superiority.
        </span>
      </div>

      {/* Detailed Selected Node Callout */}
      <div className="grid gap-6 border-t border-botanical-sage/25 pt-5 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <ScientificCallout
            kind={selectedNode.status === "extinct-fossil" ? "fact" : "structure"}
            tone="dark"
            tag={`${selectedNode.approxPeriod} · ${
              selectedNode.status === "extinct-fossil"
                ? "Extinct Fossil"
                : selectedNode.status === "ancestor"
                  ? "Shared Ancestor Node"
                  : "Living Lineage"
            }`}
            label={selectedNode.label}
            explanation={selectedNode.summary}
            topicId={selectedNode.atlasTopicId}
            onOpenTopic={onOpenTopic}
            className="max-w-none"
          />
          <p className="mt-3 text-[0.88rem] text-botanical-moss/92">
            <strong className="text-botanical-cream">Fossil Evidence:</strong>{" "}
            {selectedNode.fossilEvidence}
          </p>
        </div>

        <div className="space-y-3 lg:col-span-6">
          <p className="font-mono text-[0.68rem] tracking-[0.16em] text-[#8de06e] uppercase">
            Key Innovations &amp; Scientific Nuance
          </p>
          <ul className="space-y-1.5 text-[0.94rem] text-botanical-cream/92">
            {selectedNode.innovations.map((inn, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-[#ffd166]">•</span>
                <span>{inn}</span>
              </li>
            ))}
          </ul>
          <p className="border-l-2 border-[#e6a772]/65 pl-3 font-serif text-[0.95rem] italic text-botanical-moss/92">
            Uncertainty note: {selectedNode.uncertaintyNote}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            {selectedNode.chapterId && selectedNode.chapterId !== "tree" && onOpenChapter && (
              <button
                type="button"
                onClick={() => onOpenChapter(selectedNode.chapterId as "ch1" | "ch2" | "ch3" | "ch4" | "ch5" | "ch6" | "ch7")}
                className="cursor-pointer border-b-2 border-[#ffd166] pb-0.5 font-mono text-[0.72rem] font-semibold text-[#ffd166] uppercase hover:opacity-85"
              >
                Open Chapter {selectedNode.chapterId.replace("ch", "0")} →
              </button>
            )}
            {selectedNode.relatedIds.map((rid) => {
              const rn = PHYLO_NODES.find((n) => n.id === rid);
              if (!rn) return null;
              return (
                <button
                  key={rid}
                  type="button"
                  onClick={() => handleSelect(rn)}
                  className="cursor-pointer border-b border-botanical-sage/50 pb-0.5 font-mono text-[0.7rem] text-botanical-moss uppercase hover:border-botanical-cream hover:text-botanical-cream"
                >
                  → {rn.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}