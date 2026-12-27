"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

export type CalloutTone = "dark" | "light";
export type CalloutKind = "structure" | "process" | "fact" | "cause-effect";

export interface ScientificCalloutProps {
  /** Term or anatomical structure name */
  label: string;
  /** Concise documentary caption integrated beside the visual */
  explanation: string;
  /** Optional botanical or scientific classification tag */
  tag?: string;
  kind?: CalloutKind;
  tone?: CalloutTone;
  /** Optional Atlas topic id for cross-linking */
  topicId?: string;
  onOpenTopic?: (topicId: string) => void;
  /** Draws a delicate leader hairline pointing toward the visual */
  leaderSide?: "left" | "right" | "top" | "none";
  active?: boolean;
  className?: string;
}

const KIND_ACCENT: Record<CalloutKind, { dark: string; light: string; label: string }> = {
  structure: { dark: "#d5e0c8", light: "#194735", label: "Structure" },
  process: { dark: "#8de06e", light: "#477653", label: "Process" },
  fact: { dark: "#ffd166", light: "#7a5b1e", label: "Field Note" },
  "cause-effect": { dark: "#e6a772", light: "#7c4723", label: "Cause & Effect" },
};

export function ScientificCallout({
  label,
  explanation,
  tag,
  kind = "structure",
  tone = "dark",
  topicId,
  onOpenTopic,
  leaderSide = "left",
  active = true,
  className = "",
}: ScientificCalloutProps) {
  const isDark = tone === "dark";
  const accent = KIND_ACCENT[kind];
  const color = isDark ? accent.dark : accent.light;

  const borderClass =
    leaderSide === "left"
      ? "border-l-2 pl-3.5"
      : leaderSide === "right"
        ? "border-r-2 pr-3.5 text-right"
        : leaderSide === "top"
          ? "border-t-2 pt-2.5"
          : "";

  const handleOpen = () => {
    if (!topicId) return;
    if (onOpenTopic) {
      onOpenTopic(topicId);
    } else {
      window.dispatchEvent(
        new CustomEvent("mycelium:open-topic", { detail: { topicId } })
      );
      window.setTimeout(() => {
        document
          .getElementById("atlas-article")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: active ? 1 : 0.4, y: 0 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      style={{ borderColor: leaderSide !== "none" ? color : undefined }}
      className={`max-w-[36ch] ${borderClass} ${className}`}
    >
      <p
        className="font-mono text-[0.66rem] tracking-[0.16em] uppercase"
        style={{ color }}
      >
        {tag ?? accent.label}
      </p>
      <h4
        className={`mt-0.5 font-serif text-[1.28rem] leading-snug ${
          isDark ? "text-botanical-cream" : "text-botanical-forest"
        }`}
      >
        {label}
      </h4>
      <p
        className={`mt-1 text-[0.9rem] leading-relaxed ${
          isDark ? "text-botanical-moss/92" : "text-ink-secondary"
        }`}
      >
        {explanation}
      </p>
      {topicId && (
        <button
          type="button"
          onClick={handleOpen}
          className={`mt-2 inline-flex cursor-pointer items-center gap-1 border-b border-current pb-0.5 font-mono text-[0.68rem] tracking-[0.1em] uppercase transition-opacity hover:opacity-80 ${
            isDark ? "text-botanical-cream" : "text-botanical-forest"
          }`}
        >
          <span>Atlas Entry</span>
          <ArrowUpRight className="h-3 w-3" />
        </button>
      )}
    </motion.div>
  );
}