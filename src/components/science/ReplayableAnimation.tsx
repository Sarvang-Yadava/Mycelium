"use client";

import { ChevronLeft, ChevronRight, Gauge, Pause, Play, RotateCcw } from "lucide-react";
import { MobileExpandableStage } from "./MobileExpandableStage";

export interface ReplayableAnimationProps {
  title: string;
  eyebrow?: string;
  stageIndex: number;
  totalStages: number;
  playing: boolean;
  onTogglePlay: () => void;
  onReplay: () => void;
  onPrevStage?: () => void;
  onNextStage?: () => void;
  slowMode?: boolean;
  onToggleSlow?: () => void;
  tone?: "dark" | "light";
  children: React.ReactNode;
  /** Optional footer narrative or source line */
  caption?: React.ReactNode;
}

/**
 * Accessible documentary playback frame wrapping major educational animations
 * with play/pause, step navigation, speed toggle, replay, and progress bar.
 */
export function ReplayableAnimation({
  title,
  eyebrow,
  stageIndex,
  totalStages,
  playing,
  onTogglePlay,
  onReplay,
  onPrevStage,
  onNextStage,
  slowMode,
  onToggleSlow,
  tone = "dark",
  children,
  caption,
}: ReplayableAnimationProps) {
  const isDark = tone === "dark";
  const pct =
    totalStages > 1 ? Math.round((stageIndex / (totalStages - 1)) * 100) : 100;

  return (
    <div className="space-y-4">
      <div
        className={`flex flex-wrap items-end justify-between gap-3 border-b pb-3 ${
          isDark ? "border-botanical-sage/25" : "border-botanical-fern/20"
        }`}
      >
        <div>
          {eyebrow && (
            <p
              className={`font-mono text-[0.68rem] tracking-[0.18em] uppercase ${
                isDark ? "text-botanical-sage" : "text-botanical-fern"
              }`}
            >
              {eyebrow}
            </p>
          )}
          <h3
            className={`mt-0.5 font-serif text-[1.75rem] leading-tight ${
              isDark ? "text-botanical-cream" : "text-botanical-forest"
            }`}
          >
            {title}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`mr-1 font-mono text-[0.68rem] tracking-[0.1em] uppercase ${
              isDark ? "text-botanical-moss" : "text-botanical-canopy"
            }`}
          >
            {stageIndex + 1} / {totalStages}
          </span>

          {onPrevStage && (
            <button
              type="button"
              onClick={onPrevStage}
              disabled={stageIndex <= 0}
              aria-label="Previous stage"
              className={`cursor-pointer p-1.5 transition-opacity disabled:opacity-35 ${
                isDark
                  ? "text-botanical-moss hover:text-botanical-cream"
                  : "text-botanical-canopy hover:text-botanical-forest"
              }`}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onTogglePlay}
            className={`inline-flex min-h-9 cursor-pointer items-center gap-1.5 border-b-2 px-1 pb-0.5 font-mono text-[0.7rem] tracking-[0.1em] uppercase ${
              isDark
                ? "border-botanical-cream text-botanical-cream hover:text-[#ffd166] hover:border-[#ffd166]"
                : "border-botanical-forest text-botanical-forest hover:text-botanical-fern"
            }`}
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{playing ? "Pause" : "Play"}</span>
          </button>

          {onNextStage && (
            <button
              type="button"
              onClick={onNextStage}
              disabled={stageIndex >= totalStages - 1}
              aria-label="Next stage"
              className={`cursor-pointer p-1.5 transition-opacity disabled:opacity-35 ${
                isDark
                  ? "text-botanical-moss hover:text-botanical-cream"
                  : "text-botanical-canopy hover:text-botanical-forest"
              }`}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          )}

          {onToggleSlow && (
            <button
              type="button"
              onClick={onToggleSlow}
              aria-pressed={Boolean(slowMode)}
              className={`inline-flex cursor-pointer items-center gap-1 px-2 py-1 font-mono text-[0.68rem] uppercase transition-colors ${
                slowMode
                  ? isDark
                    ? "text-[#ffd166]"
                    : "text-botanical-forest underline"
                  : isDark
                    ? "text-botanical-sage hover:text-botanical-cream"
                    : "text-botanical-fern hover:text-botanical-forest"
              }`}
            >
              <Gauge className="h-3.5 w-3.5" />
              <span>{slowMode ? "0.5×" : "1×"}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onReplay}
            aria-label="Replay sequence"
            className={`inline-flex cursor-pointer items-center gap-1 px-1.5 py-1 font-mono text-[0.68rem] uppercase ${
              isDark
                ? "text-botanical-moss hover:text-botanical-cream"
                : "text-botanical-canopy hover:text-botanical-forest"
            }`}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay</span>
          </button>
        </div>
      </div>

      {/* Slim sequence progress hairline */}
      <div
        aria-hidden="true"
        className={`h-[2px] w-full overflow-hidden ${
          isDark ? "bg-botanical-sage/20" : "bg-botanical-fern/15"
        }`}
      >
        <div
          className={`h-full transition-all duration-500 ease-out ${
            isDark ? "bg-[#8de06e]" : "bg-botanical-fern"
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>

      <MobileExpandableStage title={title} tone={tone}>
        <div>{children}</div>
      </MobileExpandableStage>

      {caption && (
        <div
          className={`border-t pt-3 text-[0.86rem] leading-relaxed ${
            isDark
              ? "border-botanical-sage/18 text-botanical-moss/88"
              : "border-botanical-fern/18 text-ink-secondary"
          }`}
        >
          {caption}
        </div>
      )}
    </div>
  );
}