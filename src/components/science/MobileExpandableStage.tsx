"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { Maximize2, X } from "lucide-react";

export interface MobileExpandableStageProps {
  title?: string;
  tone?: "dark" | "light";
  children: React.ReactNode;
  className?: string;
}

const MOBILE_QUERY = "(max-width: 767px)";

function subscribeMobile(cb: () => void) {
  const mql = window.matchMedia(MOBILE_QUERY);
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

function getMobileSnapshot() {
  return window.matchMedia(MOBILE_QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

function subscribeReduced(cb: () => void) {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

function getReducedSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Mobile-only expandable interactive wrapper.
 * - On desktop (>= 768px): renders children directly with zero extra UI or behavior.
 * - On mobile (< 768px): shows an "Expand" trigger so wide interactive diagrams and
 *   plays can open full-screen for comfortable exploration. Tapping outside the
 *   expanded view smoothly shrinks and fades it back down.
 */
export function MobileExpandableStage({
  title = "Interactive View",
  tone = "dark",
  children,
  className = "",
}: MobileExpandableStageProps) {
  const isMobile = useSyncExternalStore(
    subscribeMobile,
    getMobileSnapshot,
    getServerSnapshot
  );
  const reducedMotion = useSyncExternalStore(
    subscribeReduced,
    getReducedSnapshot,
    getServerSnapshot
  );
  const [expanded, setExpanded] = useState(false);

  // Lock background scroll & close on Escape while expanded on mobile
  useEffect(() => {
    if (!expanded || !isMobile) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpanded(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [expanded, isMobile]);

  // Desktop: completely untouched passthrough
  if (!isMobile) {
    return <>{children}</>;
  }

  const isDark = tone === "dark";

  return (
    <>
      <div className={`relative w-full ${className}`}>
        {/* Compact mobile preview kept strictly inside viewport width */}
        <div
          className={`relative overflow-hidden rounded-xl border ${
            isDark
              ? "border-botanical-sage/28 bg-[#0b1f17]/40"
              : "border-botanical-fern/24 bg-botanical-cream/60"
          }`}
        >
          <div className="w-full overflow-x-auto">{children}</div>

          {/* Subtle mobile-only expand trigger button */}
          <button
            type="button"
            onClick={() => setExpanded(true)}
            aria-label={`Expand ${title}`}
            className={`absolute top-2.5 right-2.5 z-30 inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[0.65rem] font-medium tracking-[0.12em] uppercase shadow-lg backdrop-blur-md transition-transform active:scale-95 ${
              isDark
                ? "border-botanical-sage/55 bg-[#081a13]/88 text-botanical-cream hover:bg-[#14372a]"
                : "border-botanical-fern/45 bg-ivory-50/92 text-botanical-forest hover:bg-ivory-200"
            }`}
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Expand</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setExpanded(true)}
          className={`mt-2 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg py-2 font-mono text-[0.66rem] tracking-[0.14em] uppercase transition-colors ${
            isDark
              ? "bg-botanical-sage/12 text-botanical-moss hover:bg-botanical-sage/20"
              : "bg-botanical-fern/10 text-botanical-canopy hover:bg-botanical-fern/18"
          }`}
        >
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Tap to expand full interactive view</span>
        </button>
      </div>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {expanded && (
              <motion.div
                key="mobile-stage-backdrop"
                role="dialog"
                aria-modal="true"
                aria-label={title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={
                  reducedMotion
                    ? { duration: 0.12 }
                    : { duration: 0.34, ease: [0.4, 0, 0.2, 1] }
                }
                onClick={() => setExpanded(false)}
                className="fixed inset-0 z-[95] flex flex-col items-center justify-center bg-black/78 p-3 backdrop-blur-sm"
              >
                <motion.div
                  key="mobile-stage-card"
                  initial={
                    reducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.78, y: 34 }
                  }
                  animate={
                    reducedMotion
                      ? { opacity: 1 }
                      : { opacity: 1, scale: 1, y: 0 }
                  }
                  exit={
                    reducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.68, y: 38 }
                  }
                  transition={
                    reducedMotion
                      ? { duration: 0.12 }
                      : { duration: 0.36, ease: [0.22, 1, 0.36, 1] }
                  }
                  onClick={(e) => e.stopPropagation()}
                  className={`flex max-h-[88svh] w-full flex-col overflow-hidden rounded-2xl border shadow-[0_28px_80px_rgba(0,0,0,0.72)] ${
                    isDark
                      ? "border-botanical-sage/40 bg-[#0b1f17] text-botanical-cream"
                      : "border-botanical-fern/35 bg-ivory-50 text-botanical-forest"
                  }`}
                >
                  {/* Modal Header */}
                  <div
                    className={`flex shrink-0 items-center justify-between gap-3 border-b px-4 py-3 ${
                      isDark
                        ? "border-botanical-sage/22 bg-[#081711]"
                        : "border-botanical-fern/18 bg-ivory-100"
                    }`}
                  >
                    <div className="min-w-0">
                      <p
                        className={`truncate font-serif text-[1.05rem] leading-tight ${
                          isDark ? "text-botanical-cream" : "text-botanical-forest"
                        }`}
                      >
                        {title}
                      </p>
                      <p
                        className={`font-mono text-[0.6rem] tracking-[0.12em] uppercase ${
                          isDark ? "text-botanical-sage" : "text-botanical-fern"
                        }`}
                      >
                        Scroll to explore · Tap outside to shrink
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setExpanded(false)}
                      aria-label={`Close ${title}`}
                      className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-transform active:scale-90 ${
                        isDark
                          ? "border-botanical-sage/40 bg-botanical-canopy/60 text-botanical-cream"
                          : "border-botanical-fern/35 bg-ivory-200 text-botanical-forest"
                      }`}
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Full Scrollable & Pannable Interactive Body */}
                  <div className="min-h-0 flex-1 overflow-auto overscroll-contain p-3">
                    {children}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
