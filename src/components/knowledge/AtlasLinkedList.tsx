"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import type { BotanicalTopic } from "@/content/schema";
import { getRelatedTopics } from "@/content";
import type { AtlasCategoryDef } from "@/data/atlasCategories";
import { TopicArticle } from "./TopicArticle";

interface AtlasLinkedListProps {
  category: AtlasCategoryDef;
  topics: BotanicalTopic[];
  initialTopicId?: string;
  reducedMotion?: boolean;
  tone?: "dark" | "light";
  onJumpToTopic: (topicId: string) => void;
}

/**
 * Interactive Linked-List Explorer:
 * - Constructs sequentially (connecting SVG line grows -> node appears)
 * - Previous nodes collapse into clickable memory dots: ● ── ● ── ● ── [Active Node]
 * - Clicking any earlier dot animates later nodes retracting along their paths
 *   before restoring the chosen node!
 */
export function AtlasLinkedList({
  category,
  topics,
  initialTopicId,
  reducedMotion = false,
  tone = "dark",
  onJumpToTopic,
}: AtlasLinkedListProps) {
  const isLight = tone === "light";
  const initialIdx = initialTopicId
    ? Math.max(0, topics.findIndex((t) => t.id === initialTopicId))
    : 0;

  const [currentIdx, setCurrentIdx] = useState(initialIdx);
  const [isPlaying, setIsPlaying] = useState(!initialTopicId && !reducedMotion);
  const [hoveredDotIdx, setHoveredDotIdx] = useState<number | null>(null);
  const [retractingFrom, setRetractingFrom] = useState<number | null>(null);
  const [showFullArticle, setShowFullArticle] = useState(Boolean(initialTopicId));
  const rewindTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rewindTimerRef.current) window.clearTimeout(rewindTimerRef.current);
    };
  }, []);

  // Auto-construct forward along the linked list when playing
  useEffect(() => {
    if (!isPlaying || reducedMotion || retractingFrom !== null) return;
    if (currentIdx >= topics.length - 1) return;
    const t = window.setTimeout(() => {
      setCurrentIdx((i) => Math.min(topics.length - 1, i + 1));
    }, 2400);
    return () => window.clearTimeout(t);
  }, [isPlaying, reducedMotion, currentIdx, topics.length, retractingFrom]);

  const activeTopic = topics[currentIdx] ?? topics[0];
  const related = activeTopic ? getRelatedTopics(activeTopic.id) : [];

  const handleRewindToDot = (targetIdx: number) => {
    if (targetIdx === currentIdx || targetIdx < 0 || targetIdx >= topics.length) return;
    setIsPlaying(false);

    if (reducedMotion || targetIdx > currentIdx) {
      setCurrentIdx(targetIdx);
      return;
    }

    // Animated retract phase: later nodes slide backward along their connecting lines first
    setRetractingFrom(targetIdx);
    if (rewindTimerRef.current) window.clearTimeout(rewindTimerRef.current);
    rewindTimerRef.current = window.setTimeout(() => {
      setCurrentIdx(targetIdx);
      setRetractingFrom(null);
    }, 320);
  };

  if (!activeTopic) return null;

  const trailIndices = Array.from({ length: currentIdx + 1 }, (_, i) => i);

  return (
    <div className={`space-y-6 ${isLight ? "text-neutral-900" : "text-white"}`}>
      {/* Playback Controls */}
      <div
        className={`flex flex-wrap items-center justify-between gap-3 border-b pb-3 ${
          isLight ? "border-neutral-900/15" : "border-white/15"
        }`}
      >
        <div
          className={`flex flex-wrap items-center gap-3 font-mono text-[0.7rem] uppercase ${
            isLight ? "text-neutral-600" : "text-neutral-400"
          }`}
        >
          <span>Linked List Trail</span>
          <span className={isLight ? "text-neutral-950" : "text-white"}>
            Node {currentIdx + 1} / {topics.length}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={currentIdx <= 0}
            onClick={() => handleRewindToDot(currentIdx - 1)}
            aria-label="Previous node"
            className={`cursor-pointer p-1.5 disabled:opacity-30 ${
              isLight ? "text-neutral-700 hover:text-black" : "text-neutral-300 hover:text-white"
            }`}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              if (currentIdx >= topics.length - 1 && !isPlaying) {
                setCurrentIdx(0);
              }
              setIsPlaying((p) => !p);
            }}
            className={`inline-flex cursor-pointer items-center gap-1.5 border-b-2 pb-0.5 font-mono text-[0.68rem] uppercase ${
              isLight
                ? "border-neutral-950 text-neutral-950 hover:border-botanical-fern hover:text-botanical-fern"
                : "border-white text-white hover:border-[#ffd166] hover:text-[#ffd166]"
            }`}
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{isPlaying ? "Pause" : "Auto-Step"}</span>
          </button>

          <button
            type="button"
            disabled={currentIdx >= topics.length - 1}
            onClick={() => {
              setIsPlaying(false);
              setCurrentIdx((i) => Math.min(topics.length - 1, i + 1));
            }}
            aria-label="Next node"
            className={`cursor-pointer p-1.5 disabled:opacity-30 ${
              isLight ? "text-neutral-700 hover:text-black" : "text-neutral-300 hover:text-white"
            }`}
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              handleRewindToDot(0);
            }}
            aria-label="Replay linked list from first node"
            className={`inline-flex cursor-pointer items-center gap-1 pl-2 font-mono text-[0.68rem] uppercase ${
              isLight ? "text-neutral-600 hover:text-black" : "text-neutral-400 hover:text-white"
            }`}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay</span>
          </button>
        </div>
      </div>

      {/* Visual Linked List: ● ── ● ── ● ── [Active Node] */}
      <div className="flex flex-wrap items-center gap-y-5 py-2">
        {trailIndices.map((idx) => {
          const item = topics[idx];
          const isCurrent = idx === currentIdx;
          const isRetracting = retractingFrom !== null && idx > retractingFrom;

          return (
            <div key={item.id} className="flex items-center">
              {/* Animated SVG connecting line growing out from the previous node */}
              {idx > 0 && (
                <svg
                  width="46"
                  height="16"
                  viewBox="0 0 46 16"
                  className="shrink-0 overflow-visible"
                  aria-hidden="true"
                >
                  <motion.line
                    x1="0"
                    y1="8"
                    x2="38"
                    y2="8"
                    stroke={isCurrent ? "#d5e0c8" : "#8ba77a"}
                    strokeOpacity={isCurrent ? 0.9 : 0.45}
                    strokeWidth={isCurrent ? 2.2 : 1.5}
                    initial={reducedMotion ? undefined : { pathLength: 0 }}
                    animate={{
                      pathLength: isRetracting ? 0 : 1,
                      opacity: isRetracting ? 0 : 1,
                    }}
                    transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <motion.path
                    d="M 34 4 L 42 8 L 34 12"
                    fill="none"
                    stroke={isCurrent ? "#d5e0c8" : "#8ba77a"}
                    strokeOpacity={isCurrent ? 0.9 : 0.45}
                    strokeWidth="1.5"
                    initial={reducedMotion ? undefined : { opacity: 0 }}
                    animate={{ opacity: isRetracting ? 0 : 1 }}
                    transition={{ duration: 0.25, delay: 0.14 }}
                  />
                </svg>
              )}

              {/* Collapsed Previous Dot (Memory Trail) vs Expanded Active Node */}
              {!isCurrent ? (
                <motion.div
                  className="relative"
                  animate={
                    isRetracting
                      ? { x: -20, scale: 0.4, opacity: 0 }
                      : { x: 0, scale: 1, opacity: 1 }
                  }
                  transition={{ duration: 0.28, ease: [0.4, 0, 1, 1] }}
                >
                  <button
                    type="button"
                    onClick={() => handleRewindToDot(idx)}
                    onMouseEnter={() => setHoveredDotIdx(idx)}
                    onMouseLeave={() => setHoveredDotIdx(null)}
                    onFocus={() => setHoveredDotIdx(idx)}
                    onBlur={() => setHoveredDotIdx(null)}
                    aria-label={`Rewind linked list to ${item.title}`}
                    className="group flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-botanical-sage/45 bg-botanical-canopy/75 transition-transform hover:scale-125 hover:border-[#ffd166] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd166]"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-botanical-moss transition-colors group-hover:bg-[#ffd166]" />
                  </button>

                  {/* Hover Tooltip */}
                  <AnimatePresence>
                    {hoveredDotIdx === idx && (
                      <motion.div
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 2 }}
                        className="pointer-events-none absolute bottom-[120%] left-1/2 z-30 w-max max-w-[180px] -translate-x-1/2 rounded-md border border-botanical-sage/45 bg-[#081912]/92 px-2.5 py-1.5 text-center backdrop-blur-md shadow-lg"
                      >
                        <p className="font-mono text-[0.58rem] text-[#ffd166] uppercase">
                          Rewind →
                        </p>
                        <p className="text-[0.76rem] font-medium text-botanical-cream">
                          {item.title}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ) : (
                <motion.div
                  layout={!reducedMotion}
                  initial={reducedMotion ? undefined : { opacity: 0, x: -12, scale: 0.94 }}
                  animate={
                    isRetracting
                      ? { x: -24, scale: 0.85, opacity: 0 }
                      : { x: 0, scale: 1, opacity: 1 }
                  }
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className={`inline-flex items-center gap-2.5 border-l-2 px-4 py-2 ${
                    isLight
                      ? "border-neutral-950 bg-neutral-100/85"
                      : "border-[#ffd166] bg-white/[0.06]"
                  }`}
                >
                  <span
                    className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                      isLight
                        ? "bg-botanical-fern"
                        : "bg-[#ffd166] shadow-[0_0_8px_#ffd166]"
                    }`}
                  />
                  <div>
                    <p
                      className={`font-mono text-[0.58rem] tracking-[0.14em] uppercase ${
                        isLight ? "text-botanical-fern" : "text-[#ffd166]"
                      }`}
                    >
                      Active Node {idx + 1} · {item.subcategory}
                    </p>
                    <p
                      className={`font-serif text-[1.22rem] leading-tight ${
                        isLight ? "text-neutral-950" : "text-white"
                      }`}
                    >
                      {item.title}
                    </p>
                  </div>
                </motion.div>
              )}
            </div>
          );
        })}

        {/* Quiet hint of next undiscovered node */}
        {currentIdx < topics.length - 1 && (
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setCurrentIdx((i) => Math.min(topics.length - 1, i + 1));
            }}
            className="ml-2 inline-flex cursor-pointer items-center gap-1.5 font-mono text-[0.68rem] text-botanical-sage uppercase transition-colors hover:text-[#ffd166]"
          >
            <span>+ Next: {topics[currentIdx + 1].title}</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Compact Scientific Detail Area for Active Node */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTopic.id}
          initial={reducedMotion ? undefined : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
          transition={{ duration: 0.25 }}
          className="space-y-4 border-t border-botanical-sage/22 pt-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-[64ch] space-y-2">
              <p
                className={`text-[1.02rem] leading-relaxed ${
                  isLight ? "text-neutral-800" : "text-neutral-200"
                }`}
              >
                {activeTopic.introduction}
              </p>
              {activeTopic.keyFacts[0] && (
                <p
                  className={`border-l-2 pl-3 font-serif text-[0.98rem] italic ${
                    isLight
                      ? "border-botanical-fern/70 text-neutral-700"
                      : "border-[#ffd166]/70 text-neutral-300"
                  }`}
                >
                  {activeTopic.keyFacts[0]}
                </p>
              )}
            </div>

            <div className="flex flex-col items-start gap-2.5 sm:items-end">
              {category.chapterHref && (
                <Link
                  href={category.chapterHref}
                  className={`inline-flex items-center gap-1.5 font-mono text-[0.68rem] uppercase hover:underline ${
                    isLight ? "text-botanical-fern" : "text-[#8de06e]"
                  }`}
                >
                  <span>{category.chapterLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              )}

              <button
                type="button"
                onClick={() => setShowFullArticle((v) => !v)}
                className={`cursor-pointer border-b pb-0.5 font-mono text-[0.7rem] uppercase ${
                  isLight
                    ? "border-neutral-900/50 text-neutral-900 hover:border-botanical-fern hover:text-botanical-fern"
                    : "border-white/55 text-white hover:border-[#ffd166] hover:text-[#ffd166]"
                }`}
              >
                {showFullArticle ? "Hide Full Plate" : "Open Full Entry & Sources"}
              </button>
            </div>
          </div>

          {/* Verified Related Concepts */}
          {related.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1">
              <span
                className={`font-mono text-[0.64rem] tracking-[0.14em] uppercase ${
                  isLight ? "text-neutral-500" : "text-neutral-400"
                }`}
              >
                Connected Concepts:
              </span>
              {related.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onJumpToTopic(rel.id)}
                  className={`cursor-pointer border-b pb-0.5 text-[0.86rem] transition-colors ${
                    isLight
                      ? "border-neutral-400 text-neutral-700 hover:border-botanical-fern hover:text-neutral-950"
                      : "border-neutral-600 text-neutral-300 hover:border-[#ffd166] hover:text-white"
                  }`}
                >
                  {rel.title}
                </button>
              ))}
            </div>
          )}

          {/* Optional Progressive Disclosure: Full Existing Archival TopicArticle */}
          <AnimatePresence>
            {showFullArticle && (
              <motion.div
                initial={reducedMotion ? undefined : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={reducedMotion ? undefined : { opacity: 0, height: 0 }}
                className="overflow-hidden pt-3"
              >
                <TopicArticle
                  topic={activeTopic}
                  onSelectTopic={onJumpToTopic}
                  onClose={() => setShowFullArticle(false)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
