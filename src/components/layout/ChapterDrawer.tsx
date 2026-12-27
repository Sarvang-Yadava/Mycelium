"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { CHAPTERS } from "@/data/chapters";

interface ChapterDrawerProps {
  open: boolean;
  onClose: () => void;
  activeSection: string;
}

export function ChapterDrawer({
  open,
  onClose,
  activeSection,
}: ChapterDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 60);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="chapter-drawer-title"
        >
          {/* Scrim */}
          <motion.button
            type="button"
            aria-label="Close chapter index"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={onClose}
            className="absolute inset-0 cursor-pointer bg-forest-950/65 backdrop-blur-[2px]"
          />

          {/* Editorial Monograph Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto bg-ivory-100 text-ink-primary shadow-2xl paper-grain"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-ivory-300 bg-ivory-100/95 px-6 py-5 backdrop-blur-sm sm:px-10">
              <div>
                <p className="font-mono text-[0.7rem] tracking-[0.2em] text-ink-muted uppercase">
                  Contents &amp; Index
                </p>
                <h2
                  id="chapter-drawer-title"
                  className="font-serif text-2xl font-normal tracking-tight text-forest-900"
                >
                  Monograph Chapters
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center border border-ivory-300 text-forest-900 transition-colors hover:border-forest-800 hover:bg-forest-900 hover:text-ivory-50"
                aria-label="Close contents drawer"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 px-6 py-6 sm:px-10 sm:py-8">
              <p className="mb-8 max-w-[54ch] text-sm leading-relaxed text-ink-secondary">
                Mycelium is organized as an unfolding botanical monograph.
                Milestone I establishes the Prologue and the opening threshold
                into Chapter I; subsequent chapters will be released in sequence.
              </p>

              <ol className="divide-y divide-ivory-300 border-t border-b border-ivory-300">
                {CHAPTERS.map((chapter) => {
                  const isInteractive = Boolean(chapter.href);
                  const isCurrent = activeSection === chapter.id;

                  const innerContent = (
                    <div className="flex items-start justify-between gap-4 py-5 sm:gap-6">
                      <div className="flex min-w-0 gap-4 sm:gap-6">
                        <span className="mt-1 shrink-0 font-mono text-xs tracking-[0.14em] text-ochre-500">
                          {chapter.number}
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                            <span
                              className={`font-serif text-2xl leading-tight font-normal transition-colors sm:text-[1.75rem] ${
                                isInteractive
                                  ? "text-forest-900 group-hover:text-forest-700"
                                  : "text-ink-muted"
                              }`}
                            >
                              {chapter.title}
                            </span>
                            {isCurrent && (
                              <span className="font-mono text-[0.65rem] tracking-[0.16em] text-forest-700 uppercase">
                                Reading
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 font-serif text-sm italic text-ink-muted">
                            {chapter.latinSubtitle}
                          </p>
                          <p
                            className={`mt-2 max-w-[48ch] text-sm leading-relaxed ${
                              isInteractive
                                ? "text-ink-secondary"
                                : "text-ink-muted/85"
                            }`}
                          >
                            {chapter.description}
                          </p>
                        </div>
                      </div>

                      <div className="mt-1 shrink-0 text-right">
                        {chapter.status === "available" && (
                          <span className="inline-flex items-center gap-1 font-mono text-[0.65rem] tracking-[0.16em] text-forest-800 uppercase">
                            Read
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        )}
                        {chapter.status === "opening" && (
                          <span className="inline-flex items-center gap-1 font-mono text-[0.65rem] tracking-[0.16em] text-ochre-500 uppercase">
                            Opening
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        )}
                        {chapter.status === "planned" && (
                          <span className="font-mono text-[0.65rem] tracking-[0.16em] text-ink-muted/70 uppercase">
                            Forthcoming
                          </span>
                        )}
                      </div>
                    </div>
                  );

                  return (
                    <li key={chapter.id}>
                      {isInteractive && chapter.href ? (
                        <a
                          href={chapter.href}
                          onClick={onClose}
                          className="group block transition-colors hover:bg-ivory-200/50"
                        >
                          {innerContent}
                        </a>
                      ) : (
                        <div className="opacity-75" aria-disabled="true">
                          {innerContent}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="border-t border-ivory-300 bg-ivory-200/60 px-6 py-5 sm:px-10">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[0.68rem] tracking-[0.14em] text-ink-muted uppercase">
                <span>Edition I · Milestone 01</span>
                <span>Peer-Reviewed Botanical Framing</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
