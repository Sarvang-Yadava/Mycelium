"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

interface TypewriterTextProps {
  text: string;
  /** Milliseconds between each typed step (default snappy 16ms) */
  speedMs?: number;
  /** Characters revealed per step (default 2 for smooth lively feel) */
  step?: number;
  className?: string;
  showCursor?: boolean;
}

/**
 * Smooth animated writing / typing reveal used across Plant Detective & Myco
 * Investigation Mode answers. Respects prefers-reduced-motion cleanly.
 */
export function TypewriterText({
  text,
  speedMs = 16,
  step = 2,
  className = "",
  showCursor = true,
}: TypewriterTextProps) {
  const reduced = useSyncExternalStore(
    (cb) => {
      const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
      mql.addEventListener("change", cb);
      return () => mql.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduced || !text) return;
    let i = 0;
    const resetId = window.setTimeout(() => setCount(0), 0);
    const id = window.setInterval(() => {
      i += step;
      if (i >= text.length) {
        setCount(text.length);
        window.clearInterval(id);
      } else {
        setCount(i);
      }
    }, speedMs);
    return () => {
      window.clearTimeout(resetId);
      window.clearInterval(id);
    };
  }, [text, speedMs, step, reduced]);

  const visible = reduced ? text : text.slice(0, count);
  const done = reduced || count >= text.length;

  return (
    <span className={className}>
      {visible}
      {showCursor && !done && (
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block h-[1em] w-[2px] animate-pulse bg-[#b8f2b0] align-middle"
        />
      )}
    </span>
  );
}
