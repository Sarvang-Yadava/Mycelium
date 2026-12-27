"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, ChevronUp, Compass, Lightbulb, Sparkles, X } from "lucide-react";
import { MycoCompanion, type MycoExpression } from "@/components/visuals/MycoCompanion";
import { MYCO_MESSAGES } from "@/data/mycoDialogue";

interface MycoLeafPanelProps {
  stageLabel: string;
  stageIndex: string;
  mission: string;
  note: string;
  hint: string;
  expression: MycoExpression;
  discoveredCount: number;
  totalCount: number;
  topicId?: string;
  badgeEarned?: boolean;
  onOpenTopic: (topicId: string) => void;
  onClosePanel?: () => void;
}

/**
 * Clean flex side column housing Myco beside The Living Leaf Lab.
 * Rendered strictly when the user clicks to open it; closes on × or scroll-away.
 */
export function MycoLeafPanel({
  stageLabel,
  stageIndex,
  mission,
  note,
  hint,
  expression,
  discoveredCount,
  totalCount,
  topicId,
  badgeEarned = false,
  onOpenTopic,
  onClosePanel,
}: MycoLeafPanelProps) {
  const [hintOpen, setHintOpen] = useState(false);
  const [bubbleOpen, setBubbleOpen] = useState(true);
  const [patCount, setPatCount] = useState(0);
  const [patOverride, setPatOverride] = useState<string | null>(null);
  const [shocked, setShocked] = useState(false);

  const handlePat = () => {
    const next = patCount + 1;
    setPatCount(next);
    setBubbleOpen(true);
    if (next % 5 === 0) {
      setShocked(true);
      setPatOverride(MYCO_MESSAGES.shocked);
      window.setTimeout(() => {
        setShocked(false);
        setPatOverride(null);
      }, 3600);
    } else {
      setShocked(false);
      setPatOverride(MYCO_MESSAGES.patFacts[(next - 1) % MYCO_MESSAGES.patFacts.length]);
    }
  };

  const activeMessage = patOverride ?? note;
  const effectiveExpression: MycoExpression = shocked ? "shocked" : expression;
  const pct = Math.min(100, Math.round((discoveredCount / Math.max(1, totalCount)) * 100));

  return (
    <aside
      aria-label="Myco Living Leaf Guide"
      className="flex flex-col border border-botanical-sage/30 bg-botanical-forest/95 p-5 shadow-[0_18px_48px_rgba(4,14,10,0.42)] lg:max-h-[calc(100svh-7rem)] lg:overflow-y-auto"
    >
      {/* Header with close (×) button */}
      <div className="flex items-center justify-between gap-2 border-b border-botanical-sage/20 pb-3">
        <div className="flex min-w-0 items-center gap-2 font-mono text-[0.68rem] tracking-[0.16em] text-botanical-sage uppercase">
          <Compass className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
          <span className="truncate">Stage {stageIndex} · {stageLabel}</span>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {badgeEarned && (
            <span className="inline-flex items-center gap-1 border border-botanical-moss/45 bg-botanical-canopy px-1.5 py-0.5 font-mono text-[0.62rem] tracking-[0.1em] text-botanical-moss uppercase">
              <Sparkles className="h-3 w-3" strokeWidth={1.6} />
              Steward
            </span>
          )}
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
      </div>

      {/* Discovery progress bar */}
      <div className="mt-3">
        <div className="flex items-center justify-between font-mono text-[0.68rem] tracking-[0.12em] text-botanical-moss/85 uppercase">
          <span>Discoveries</span>
          <span>{discoveredCount} / {totalCount}</span>
        </div>
        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-botanical-canopy">
          <div
            className="h-full rounded-full bg-botanical-sage transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Myco illustration + live contextual explanation */}
      <div className="mt-5">
        <MycoCompanion
          message={activeMessage}
          bubbleOpen={bubbleOpen}
          onToggleBubble={() => {
            setPatOverride(null);
            setBubbleOpen((v) => !v);
          }}
          onPat={handlePat}
          patCount={patCount}
          shocked={shocked}
          expression={effectiveExpression}
          discoveredCount={discoveredCount}
          totalCount={totalCount}
          highlighted={expression === "happy" || expression === "curious"}
        />
      </div>

      {/* Current Mission */}
      <div className="mt-5 border-t border-botanical-sage/20 pt-4">
        <p className="font-mono text-[0.66rem] tracking-[0.16em] text-botanical-sage uppercase">
          Current Mission
        </p>
        <p className="mt-1.5 text-[0.9rem] leading-relaxed text-botanical-cream/92">
          {mission}
        </p>
      </div>

      {/* Hint Toggle */}
      <div className="mt-4">
        <button
          type="button"
          onClick={() => setHintOpen((v) => !v)}
          aria-expanded={hintOpen}
          className="flex w-full cursor-pointer items-center justify-between border border-botanical-sage/30 bg-botanical-canopy/45 px-3 py-2 font-mono text-[0.7rem] tracking-[0.12em] text-botanical-moss uppercase transition-colors hover:border-botanical-moss hover:bg-botanical-canopy/80"
        >
          <span className="inline-flex items-center gap-1.5">
            <Lightbulb className="h-3.5 w-3.5 text-botanical-sage" strokeWidth={1.6} />
            {hintOpen ? "Hide Hint" : "Need a Hint?"}
          </span>
          {hintOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </button>

        <AnimatePresence>
          {hintOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <p className="border-x border-b border-botanical-sage/25 bg-[#0c231b] px-3 py-2.5 text-[0.85rem] leading-relaxed text-botanical-moss/92">
                {hint}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Encyclopedia Link */}
      {topicId && (
        <button
          type="button"
          onClick={() => onOpenTopic(topicId)}
          className="mt-4 inline-flex cursor-pointer items-center justify-between border-t border-botanical-sage/20 pt-3.5 text-left font-mono text-[0.7rem] tracking-[0.12em] text-botanical-sage uppercase transition-colors hover:text-botanical-cream"
        >
          <span>Open Atlas Entry</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
        </button>
      )}
    </aside>
  );
}
