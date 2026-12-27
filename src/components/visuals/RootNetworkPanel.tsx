"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import {
  ROOT_NODES,
  type RootNodeData,
  type RootNodeId,
} from "@/data/rootNetwork";
import { RootNodeIllustration } from "./RootNodeIllustration";
import { ContentTag } from "@/components/ui/ContentTag";
import { BotanicalLeafReveal } from "@/components/botanical/BotanicalLeafReveal";

interface RootNetworkPanelProps {
  node: RootNodeData | null;
  onClose: () => void;
  onSelectNode: (id: RootNodeId) => void;
}

export function RootNetworkPanel({
  node,
  onClose,
  onSelectNode,
}: RootNetworkPanelProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!node) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [node, onClose]);

  const currentIndex = node
    ? ROOT_NODES.findIndex((item) => item.id === node.id)
    : -1;
  const prevNode =
    currentIndex >= 0
      ? ROOT_NODES[(currentIndex - 1 + ROOT_NODES.length) % ROOT_NODES.length]
      : null;
  const nextNode =
    currentIndex >= 0 ? ROOT_NODES[(currentIndex + 1) % ROOT_NODES.length] : null;

  return (
    <AnimatePresence mode="wait">
      {node && (
        <motion.aside
          key={node.id}
          initial={{ opacity: 0, x: 24, y: 12 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: 20, y: 8 }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          aria-labelledby="root-panel-heading"
          className="relative z-20 flex flex-col border border-botanical-sage/35 bg-botanical-forest/96 p-6 text-botanical-cream shadow-2xl backdrop-blur-md sm:p-7"
        >
          {/* Subtle corner botanical ticks */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-4 w-4 border-t border-l border-botanical-moss/70"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 h-4 w-4 border-r border-b border-botanical-moss/70"
          />

          <div className="flex items-start justify-between gap-4 border-b border-botanical-moss/18 pb-4">
            <div>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <ContentTag
                  type={
                    node.kind === "process" || node.kind === "symbiosis"
                      ? "SCIENCE"
                      : "DISCOVERY"
                  }
                  tone="dark"
                />
                <span className="font-mono text-[0.75rem] tracking-[0.14em] text-botanical-sage uppercase">
                  {node.depthLabel}
                </span>
              </div>
              <h3
                id="root-panel-heading"
                className="font-serif text-[2rem] leading-tight font-light text-botanical-cream"
              >
                {node.label}
              </h3>
              <p className="font-serif text-base italic text-botanical-moss/85">
                {node.latinName}
              </p>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={`Close ${node.label} details`}
              className="flex min-h-10 min-w-10 shrink-0 cursor-pointer items-center justify-center border border-ivory-50/18 text-ivory-100 transition-colors hover:border-ochre-300 hover:bg-ochre-300/15"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>

          <div className="mt-5">
            <RootNodeIllustration nodeId={node.id} />
          </div>

          <div className="mt-5 space-y-4">
            <p className="text-[1.0625rem] leading-relaxed text-[#e2e7e0]">
              {node.beginnerSummary}
            </p>
            <p className="text-sm leading-relaxed text-[#c3ccc1] sm:text-[0.95rem]">
              <span className="font-mono text-[0.72rem] tracking-[0.14em] text-ochre-300 uppercase">
                Science:{" "}
              </span>
              {node.scientificDetail}
            </p>

            <BotanicalLeafReveal tone="dark">
              <div className="mb-1.5">
                <ContentTag type="FIELD NOTES" tone="dark" />
              </div>
              <p className="mt-2 text-sm leading-relaxed text-botanical-cream/92 sm:text-[0.95rem]">
                {node.interestingFact}
              </p>
            </BotanicalLeafReveal>
          </div>

          {/* Related topics jump links */}
          <div className="mt-5 border-t border-ivory-50/12 pt-4">
            <p className="font-mono text-[0.72rem] tracking-[0.16em] text-[#9faaa0] uppercase">
              Related Structures
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {node.relatedTopics.map((topic) => (
                <button
                  key={topic.targetId}
                  type="button"
                  onClick={() => onSelectNode(topic.targetId)}
                  className="cursor-pointer border border-ivory-50/18 px-3 py-1.5 font-mono text-[0.72rem] tracking-[0.1em] text-ivory-100 transition-colors hover:border-ochre-300 hover:bg-ochre-300/14 hover:text-ivory-50"
                >
                  {topic.label}
                </button>
              ))}
            </div>
          </div>

          {/* Prev / Next node stepping */}
          <div className="mt-5 flex items-center justify-between border-t border-ivory-50/12 pt-4">
            {prevNode ? (
              <button
                type="button"
                onClick={() => onSelectNode(prevNode.id)}
                className="inline-flex cursor-pointer items-center gap-2 font-mono text-[0.72rem] tracking-[0.14em] text-[#c3ccc1] uppercase transition-colors hover:text-ivory-50"
              >
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>{prevNode.label}</span>
              </button>
            ) : (
              <span />
            )}
            {nextNode && (
              <button
                type="button"
                onClick={() => onSelectNode(nextNode.id)}
                className="inline-flex cursor-pointer items-center gap-2 font-mono text-[0.72rem] tracking-[0.14em] text-ochre-300 uppercase transition-colors hover:text-ivory-50"
              >
                <span>{nextNode.label}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            )}
          </div>

          <p className="mt-4 font-serif text-[0.8125rem] italic text-[#9faaa0]">
            Source: {node.sourceNote}
          </p>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
