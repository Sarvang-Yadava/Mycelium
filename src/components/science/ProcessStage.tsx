"use client";

export interface ProcessStageProps {
  /** Numbered step string such as "01" or "02" */
  step: string;
  title: string;
  summary: string;
  active?: boolean;
  completed?: boolean;
  tone?: "dark" | "light";
  onClick?: () => void;
}

/**
 * Numbered documentary process step connecting narration directly to an
 * interactive scientific animation beat.
 */
export function ProcessStage({
  step,
  title,
  summary,
  active = false,
  completed = false,
  tone = "dark",
  onClick,
}: ProcessStageProps) {
  const isDark = tone === "dark";
  const interactive = Boolean(onClick);

  const inner = (
    <div
      className={`border-l-2 py-1.5 pl-3.5 text-left transition-colors ${
        active
          ? isDark
            ? "border-[#ffd166]"
            : "border-botanical-forest"
          : completed
            ? "border-botanical-sage/75"
            : isDark
              ? "border-botanical-sage/25"
              : "border-botanical-fern/20"
      }`}
    >
      <p
        className={`font-mono text-[0.68rem] tracking-[0.16em] uppercase ${
          active
            ? isDark
              ? "text-[#ffd166]"
              : "text-botanical-forest"
            : isDark
              ? "text-botanical-sage"
              : "text-botanical-fern"
        }`}
      >
        Stage {step} {completed && !active ? "· Seen" : ""}
      </p>
      <p
        className={`mt-0.5 font-serif text-[1.15rem] leading-snug ${
          active
            ? isDark
              ? "text-botanical-cream"
              : "text-botanical-forest"
            : isDark
              ? "text-botanical-moss/82"
              : "text-ink-secondary"
        }`}
      >
        {title}
      </p>
      <p
        className={`mt-0.5 text-[0.84rem] leading-relaxed ${
          active
            ? isDark
              ? "text-botanical-moss/95"
              : "text-ink-secondary"
            : isDark
              ? "text-botanical-sage/75"
              : "text-ink-muted"
        }`}
      >
        {summary}
      </p>
    </div>
  );

  if (!interactive) return inner;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "step" : undefined}
      className="w-full cursor-pointer rounded-sm text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-botanical-sage"
    >
      {inner}
    </button>
  );
}