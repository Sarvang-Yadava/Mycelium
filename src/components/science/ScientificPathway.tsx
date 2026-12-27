"use client";

import { useState } from "react";
import { AnimatedArrow } from "./AnimatedArrow";
import { AnimatedParticle } from "./AnimatedParticle";
import { ConnectedNode } from "./ConnectedNode";
import { FloatingAnnotation } from "./FloatingAnnotation";

export interface PathwayNodeDef {
  id: string;
  label: string;
  sublabel?: string;
  xPct: number;
  yPct: number;
  color: string;
}

export interface PathwayEdgeDef {
  id: string;
  from: string;
  to: string;
  d: string;
  color: string;
  label?: string;
  labelX?: number;
  labelY?: number;
  dashed?: boolean;
  particles?: boolean;
}

export interface ScientificPathwayProps {
  viewBox?: string;
  aspectRatio?: string;
  ariaLabel: string;
  nodes: PathwayNodeDef[];
  edges: PathwayEdgeDef[];
  selectedNodeId?: string | null;
  onSelectNode?: (id: string) => void;
  /** Optional illustrated SVG backdrop (roots, soil, leaf tissue, organelle) */
  backdrop?: React.ReactNode;
  /** Optional active floating beat inside the canvas */
  annotation?: {
    xPct: number;
    yPct: number;
    step?: string;
    label: string;
    detail?: string;
    accent?: string;
  } | null;
  paused?: boolean;
  reducedMotion?: boolean;
  tone?: "dark" | "light";
  className?: string;
}

/**
 * Reusable interactive pathway scene combining an illustrated scientific SVG
 * backdrop with bold directional arrows, particle transport, unclipped nodes,
 * and integrated floating documentary annotations.
 */
export function ScientificPathway({
  viewBox = "0 0 1000 520",
  aspectRatio = "1000 / 520",
  ariaLabel,
  nodes,
  edges,
  selectedNodeId = null,
  onSelectNode,
  backdrop,
  annotation = null,
  paused = false,
  reducedMotion = false,
  tone = "dark",
  className = "",
}: ScientificPathwayProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const focusId = hoveredId ?? selectedNodeId;

  const isEdgeRelated = (edge: PathwayEdgeDef) =>
    !focusId || edge.from === focusId || edge.to === focusId;

  const isNodeRelated = (nodeId: string) => {
    if (!focusId) return true;
    if (nodeId === focusId) return true;
    return edges.some(
      (e) =>
        (e.from === focusId && e.to === nodeId) ||
        (e.to === focusId && e.from === nodeId)
    );
  };

  return (
    <div className={`relative w-full overflow-x-auto ${className}`}>
      <div
        className="relative mx-auto min-w-[680px] max-w-[1080px]"
        style={{ aspectRatio }}
      >
        <svg
          viewBox={viewBox}
          className="pointer-events-none block h-full w-full"
          role="img"
          aria-label={ariaLabel}
        >
          {backdrop}

          {edges.map((edge) => {
            const related = isEdgeRelated(edge);
            const active = Boolean(focusId) && related;
            return (
              <g key={edge.id}>
                <AnimatedArrow
                  id={edge.id}
                  d={edge.d}
                  color={edge.color}
                  dashed={edge.dashed}
                  highlighted={active}
                  dimmed={Boolean(focusId) && !related}
                  label={edge.label}
                  labelX={edge.labelX}
                  labelY={edge.labelY}
                />
                {edge.particles && related && (
                  <AnimatedParticle
                    path={edge.d}
                    color={edge.color}
                    count={3}
                    radius={3.8}
                    durationSec={3.4}
                    paused={paused}
                    reducedMotion={reducedMotion}
                  />
                )}
              </g>
            );
          })}
        </svg>

        {nodes.map((node) => (
          <ConnectedNode
            key={node.id}
            id={node.id}
            label={node.label}
            sublabel={node.sublabel}
            xPct={node.xPct}
            yPct={node.yPct}
            color={node.color}
            active={selectedNodeId === node.id}
            dimmed={Boolean(focusId) && !isNodeRelated(node.id)}
            tone={tone}
            onSelect={(id) => onSelectNode?.(id)}
            onHoverChange={setHoveredId}
          />
        ))}

        {annotation && (
          <FloatingAnnotation
            visible
            xPct={annotation.xPct}
            yPct={annotation.yPct}
            step={annotation.step}
            label={annotation.label}
            detail={annotation.detail}
            accent={annotation.accent}
          />
        )}
      </div>
    </div>
  );
}