"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/gsap";

interface TallyNumberProps {
  /** Final numeric target to count up to (e.g. 80 or 450) */
  target: number;
  /** Optional prefix such as "~" or ">" */
  prefix?: string;
  /** Optional suffix such as "%", "M", "+" */
  suffix?: string;
  /** Starting integer (defaults to 1 as requested) */
  start?: number;
  durationMs?: number;
  className?: string;
}

/**
 * Counts smoothly upward from 1 → target when scrolled into view using cubic
 * ease-out (immediately renders the final value under prefers-reduced-motion).
 */
export function TallyNumber({
  target,
  prefix = "",
  suffix = "",
  start = 1,
  durationMs = 1550,
  className = "",
}: TallyNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState<number>(target);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting) || startedRef.current) return;
        startedRef.current = true;
        io.disconnect();

        setDisplay(start);
        const begin = performance.now();

        const tick = (now: number) => {
          const t = Math.min(1, (now - begin) / durationMs);
          const eased = 1 - Math.pow(1 - t, 3);
          const val = Math.round(start + (target - start) * eased);
          setDisplay(val);
          if (t < 1) {
            window.requestAnimationFrame(tick);
          }
        };

        window.requestAnimationFrame(tick);
      },
      { threshold: 0.35 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [target, start, durationMs]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
