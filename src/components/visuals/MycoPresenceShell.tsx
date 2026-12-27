"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MessageCircle, X } from "lucide-react";

interface UseMycoDrawerOptions {
  /** Element ID of the section owning this Myco drawer. */
  sectionId: string;
}

/**
 * Click-to-open Myco column state:
 * - Never opens automatically on scroll.
 * - Starts offering a subtle "Need help?" prompt once the user interacts inside the section.
 * - Opens a dedicated flex side column only when the user clicks the prompt.
 * - Closes cleanly when the user clicks × OR scrolls away from the section.
 * - Never re-opens automatically when scrolling back into the same section.
 */
export function useMycoDrawer({ sectionId }: UseMycoDrawerOptions) {
  const [inView, setInView] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [open, setOpen] = useState(false);
  const [promptDismissed, setPromptDismissed] = useState(false);

  useEffect(() => {
    const el = document.getElementById(sectionId);
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        setInView(visible);
        if (!visible) {
          // Scrolling away always closes Myco & hides the floating prompt until user clicks again.
          setOpen(false);
          setPromptDismissed(true);
        }
      },
      {
        threshold: 0.04,
        rootMargin: "-60px 0px -60px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [sectionId]);

  const markInteracted = useCallback(() => {
    setHasInteracted(true);
  }, []);

  const openMyco = useCallback(() => {
    setHasInteracted(true);
    setPromptDismissed(false);
    setOpen(true);
  }, []);

  const closeMyco = useCallback(() => {
    setOpen(false);
    setPromptDismissed(true);
  }, []);

  const dismissPrompt = useCallback(() => {
    setOpen(false);
    setPromptDismissed(true);
  }, []);

  const showFloatingPrompt = inView && hasInteracted && !open && !promptDismissed;

  return {
    inView,
    open,
    hasInteracted,
    showFloatingPrompt,
    markInteracted,
    openMyco,
    closeMyco,
    dismissPrompt,
  };
}

interface MycoHelpPromptProps {
  visible: boolean;
  label?: string;
  onOpen: () => void;
  onDismiss: () => void;
}

/**
 * Quiet non-overlapping corner chip inviting the reader to open Myco's column
 * only after they begin interacting with a section.
 */
export function MycoHelpPrompt({
  visible,
  label = "Need help? Ask Myco",
  onOpen,
  onDismiss,
}: MycoHelpPromptProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.94 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed right-5 bottom-5 z-40 flex items-center border border-botanical-sage/45 bg-botanical-forest/96 text-botanical-cream shadow-[0_12px_32px_rgba(4,14,10,0.52)] backdrop-blur-md"
        >
          <button
            type="button"
            onClick={onOpen}
            className="flex cursor-pointer items-center gap-2.5 px-4 py-2.5 text-left transition-colors hover:bg-botanical-canopy/75"
          >
            <span
              aria-hidden="true"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-botanical-cream/60 bg-[#eadcc2] text-botanical-forest"
            >
              <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.8} />
            </span>
            <span className="flex flex-col">
              <span className="font-mono text-[0.65rem] tracking-[0.15em] text-botanical-sage uppercase">
                Myco
              </span>
              <span className="font-serif text-[1.05rem] leading-tight text-botanical-cream">
                {label}
              </span>
            </span>
          </button>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Hide Myco prompt"
            className="flex h-full cursor-pointer items-center justify-center self-stretch border-l border-botanical-sage/25 px-2.5 text-botanical-moss/70 transition-colors hover:bg-botanical-canopy/60 hover:text-botanical-cream"
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.8} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface MycoToolbarButtonProps {
  open: boolean;
  onToggle: () => void;
  label?: string;
}

/** Minimal inline button placed in a section header so users can open/close Myco anytime. */
export function MycoToolbarButton({
  open,
  onToggle,
  label = "Ask Myco",
}: MycoToolbarButtonProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      className={`inline-flex cursor-pointer items-center gap-2 border px-3.5 py-2 font-mono text-[0.72rem] tracking-[0.14em] uppercase transition-colors ${
        open
          ? "border-botanical-cream bg-botanical-cream text-botanical-forest"
          : "border-botanical-sage/35 bg-botanical-forest/80 text-botanical-moss hover:border-botanical-cream hover:text-botanical-cream"
      }`}
    >
      <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.6} />
      <span>{open ? "Hide Myco" : label}</span>
    </button>
  );
}

/** Smooth flexing side column wrapper — never overlaps main text on desktop. */
export function MycoSideColumn({
  open,
  children,
}: {
  open: boolean;
  children: React.ReactNode;
}) {
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          key="myco-side-column"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24 }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="w-full shrink-0 lg:sticky lg:top-24 lg:w-[22rem] lg:self-start xl:w-[24rem]"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
