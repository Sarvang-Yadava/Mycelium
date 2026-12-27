"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Layers, Sparkles, X } from "lucide-react";
import type { RootNodeData, RootNodeId } from "@/data/rootNetwork";
import type { SoilProfileHorizon } from "@/data/soilProfile";
import { MycoCompanion } from "@/components/visuals/MycoCompanion";
import { RootNodeIllustration } from "@/components/visuals/RootNodeIllustration";
import { ContentTag } from "@/components/ui/ContentTag";

interface MycoGuidePanelProps {
  mycoMessage: string;
  bubbleOpen: boolean;
  onToggleBubble: () => void;
  onPat: () => void;
  patCount: number;
  shocked: boolean;
  discoveredCount: number;
  totalNodes: number;
  selectedNode: RootNodeData | null;
  selectedHorizon: SoilProfileHorizon | null;
  onSelectRootNode: (id: RootNodeId) => void;
  onOpenAtlasTopic: (topicId: string) => void;
  onClearSelection: () => void;
  onClosePanel?: () => void;
}

/**
 * Dedicated flex side column housing Myco beside (never over) the root network
 * and soil explorer, rendered strictly when the user clicks to open it.
 */
export function MycoGuidePanel({
  mycoMessage,
  bubbleOpen,
  onToggleBubble,
  onPat,
  patCount,
  shocked,
  discoveredCount,
  totalNodes,
  selectedNode,
  selectedHorizon,
  onSelectRootNode,
  onOpenAtlasTopic,
  onClearSelection,
  onClosePanel,
}: MycoGuidePanelProps) {
  const panelRef = useRef<HTMLElement>(null);

  // Keep Myco at the top whenever a fresh root or soil fact loads
  useEffect(() => {
    if (panelRef.current && panelRef.current.scrollTop > 20) {
      panelRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [mycoMessage, selectedHorizon]);

  return (
    <aside
      ref={panelRef}
      aria-label="Myco companion and concept guide"
      className="flex flex-col gap-5 border border-botanical-sage/30 bg-botanical-forest/95 p-5 text-botanical-cream shadow-xl sm:p-6 lg:max-h-[calc(100svh-7rem)] lg:overflow-y-auto"
    >
      {/* Clean top bar with explicit close (×) control */}
      <div className="flex items-center justify-between gap-2 border-b border-botanical-sage/20 pb-3">
        <span className="font-mono text-[0.7rem] tracking-[0.16em] text-botanical-sage uppercase">
          Myco · Underground Guide
        </span>
        {onClosePanel && (
          <button
            type="button"
            onClick={onClosePanel}
            aria-label="Close Myco panel"
            className="flex h-7 w-7 cursor-pointer items-center justify-center border border-botanical-sage/28 text-botanical-moss transition-colors hover:border-botanical-cream hover:bg-botanical-canopy hover:text-botanical-cream"
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.7} />
          </button>
        )}
      </div>

      {/* Myco botanical illustration + live contextual note */}
      <div className="border-b border-botanical-sage/18 pb-5">
        <MycoCompanion
          message={mycoMessage}
          bubbleOpen={bubbleOpen}
          onToggleBubble={onToggleBubble}
          onPat={onPat}
          patCount={patCount}
          shocked={shocked}
          expression={shocked ? "shocked" : selectedNode || selectedHorizon ? "happy" : "idle"}
          discoveredCount={discoveredCount}
          totalCount={totalNodes}
          highlighted={Boolean(selectedNode || selectedHorizon)}
        />
      </div>

      {/* Live Contextual Concept Detail Area */}
      <AnimatePresence mode="wait">
        {selectedHorizon ? (
          <motion.div
            key={`horizon-${selectedHorizon.code}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24 }}
            className="space-y-4"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="mb-1.5 flex flex-wrap items-center gap-2">
                  <ContentTag type="SCIENCE" tone="dark" />
                  <span className="font-mono text-[0.72rem] tracking-[0.12em] text-botanical-sage uppercase">
                    {selectedHorizon.typicalDepth}
                  </span>
                </div>
                <h4 className="font-serif text-[1.65rem] leading-tight font-light text-botanical-cream">
                  {selectedHorizon.name}
                </h4>
                <p className="font-serif text-sm italic text-botanical-moss/85">
                  {selectedHorizon.subtitle}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center border border-botanical-moss/40 bg-black/25 font-mono text-sm"
              >
                {selectedHorizon.code}
              </span>
            </div>

            {selectedHorizon.conditionalNote && (
              <p className="border-l-2 border-botanical-sage/60 bg-botanical-canopy/35 px-3 py-2 text-[0.8125rem] text-botanical-moss">
                {selectedHorizon.conditionalNote}
              </p>
            )}

            <div className="space-y-2.5 text-[0.95rem] leading-relaxed text-botanical-cream/92">
              <p>
                <span className="font-mono text-[0.7rem] tracking-[0.12em] text-botanical-sage uppercase">
                  Composition:{" "}
                </span>
                {selectedHorizon.composition}
              </p>
              <p>
                <span className="font-mono text-[0.7rem] tracking-[0.12em] text-botanical-sage uppercase">
                  Roots &amp; Life:{" "}
                </span>
                {selectedHorizon.rootAndOrganismRole}
              </p>
            </div>

            <div className="border-l-2 border-botanical-moss/55 bg-forest-950/55 px-3.5 py-2.5">
              <p className="flex items-center gap-1.5 font-mono text-[0.7rem] tracking-[0.14em] text-botanical-sage uppercase">
                <Sparkles className="h-3 w-3" strokeWidth={1.6} />
                Soil Fact
              </p>
              <p className="mt-1 text-[0.875rem] leading-relaxed text-botanical-moss/95">
                {selectedHorizon.scientificFact}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {selectedHorizon.relatedTopicIds.map((tid) => (
                <button
                  key={tid}
                  type="button"
                  onClick={() => onOpenAtlasTopic(tid)}
                  className="cursor-pointer border border-botanical-sage/28 px-2.5 py-1 font-mono text-[0.68rem] tracking-[0.08em] text-botanical-moss uppercase transition-colors hover:border-botanical-cream hover:text-botanical-cream"
                >
                  {tid.replace(/-/g, " ")}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onOpenAtlasTopic(selectedHorizon.topicId)}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-botanical-cream px-4 py-2.5 font-mono text-[0.72rem] tracking-[0.14em] text-botanical-forest uppercase transition-colors hover:bg-botanical-moss"
            >
              <span>Open Full Article in Atlas</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} />
            </button>
          </motion.div>
        ) : selectedNode ? (
          <motion.div
            key={`node-${selectedNode.id}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24 }}
            className="space-y-4"
          >
            <div>
              <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                <ContentTag
                  type={
                    selectedNode.kind === "process" || selectedNode.kind === "symbiosis"
                      ? "SCIENCE"
                      : "DISCOVERY"
                  }
                  tone="dark"
                />
                <span className="font-mono text-[0.7rem] tracking-[0.12em] text-botanical-sage uppercase">
                  {selectedNode.depthLabel}
                </span>
              </div>
              <h4 className="font-serif text-[1.75rem] leading-tight font-light text-botanical-cream">
                {selectedNode.label}
              </h4>
              <p className="font-serif text-sm italic text-botanical-moss/85">
                {selectedNode.latinName}
              </p>
            </div>

            <RootNodeIllustration nodeId={selectedNode.id} />

            <p className="text-[0.96rem] leading-relaxed text-botanical-cream/95">
              {selectedNode.beginnerSummary}
            </p>
            <p className="text-[0.875rem] leading-relaxed text-botanical-moss/88">
              <span className="font-mono text-[0.68rem] tracking-[0.12em] text-botanical-sage uppercase">
                Science:{" "}
              </span>
              {selectedNode.scientificDetail}
            </p>

            {selectedNode.terminology.map((t) => (
              <p
                key={t.term}
                className="border-l border-botanical-sage/45 pl-3 text-[0.85rem] text-botanical-moss/92"
              >
                <strong className="font-medium text-botanical-cream">
                  {t.term}:
                </strong>{" "}
                {t.definition}
              </p>
            ))}

            <div className="border-l-2 border-botanical-moss/55 bg-forest-950/55 px-3.5 py-2.5">
              <p className="font-mono text-[0.68rem] tracking-[0.14em] text-botanical-sage uppercase">
                Interesting Fact
              </p>
              <p className="mt-1 text-[0.875rem] leading-relaxed text-botanical-moss/95">
                {selectedNode.interestingFact}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {selectedNode.examples.map((ex) => (
                <span
                  key={ex}
                  className="border border-botanical-sage/20 bg-forest-950/55 px-2.5 py-1 text-[0.78rem] text-botanical-moss"
                >
                  {ex}
                </span>
              ))}
            </div>

            {/* Related root nodes jump */}
            <div className="border-t border-botanical-sage/18 pt-3">
              <p className="font-mono text-[0.68rem] tracking-[0.14em] text-botanical-sage uppercase">
                Connected Nodes
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {selectedNode.relatedTopics.map((topic) => (
                  <button
                    key={topic.targetId}
                    type="button"
                    onClick={() => onSelectRootNode(topic.targetId)}
                    className="inline-flex cursor-pointer items-center gap-1 border border-botanical-sage/30 px-2.5 py-1 font-mono text-[0.68rem] tracking-[0.08em] text-botanical-cream transition-colors hover:border-botanical-cream hover:bg-botanical-canopy/70"
                  >
                    <span>{topic.label}</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenAtlasTopic(selectedNode.topicId)}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-botanical-cream px-4 py-2.5 font-mono text-[0.72rem] tracking-[0.14em] text-botanical-forest uppercase transition-colors hover:bg-botanical-moss"
            >
              <span>Open Full Article in Atlas</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} />
            </button>

            <div className="flex items-center justify-between text-[0.75rem] text-botanical-sage">
              <span className="font-serif italic">{selectedNode.sourceNote}</span>
              <button
                type="button"
                onClick={onClearSelection}
                className="cursor-pointer font-mono text-[0.68rem] uppercase underline-offset-2 hover:underline"
              >
                Clear
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="guide-empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4 text-[0.95rem] leading-relaxed text-botanical-moss/90"
          >
            <div className="flex items-center gap-2 text-botanical-sage">
              <Layers className="h-4 w-4" strokeWidth={1.5} />
              <span className="font-mono text-[0.72rem] tracking-[0.16em] uppercase">
                How to Explore
              </span>
            </div>
            <ul className="space-y-2.5 text-[0.92rem]">
              <li>• Tap any of the <strong className="text-botanical-cream">10 root &amp; fungal nodes</strong> to illuminate its pathways and read Myco&apos;s notes.</li>
              <li>• Click <strong className="text-botanical-cream">Myco</strong> to pat him for fungal biology facts (just don&apos;t overdo it!).</li>
              <li>• Scroll slightly down to <strong className="text-botanical-cream">Reveal the Soil Profile</strong> and inspect all six horizons (O, A, E, B, C, R).</li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  );
}
