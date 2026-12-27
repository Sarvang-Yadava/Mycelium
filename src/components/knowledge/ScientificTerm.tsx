"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

interface ScientificTermProps {
  term: string;
  definition: string;
}

export function ScientificTerm({ term, definition }: ScientificTermProps) {
  const [open, setOpen] = useState(false);

  return (
    <span className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onBlur={() => setOpen(false)}
        aria-expanded={open}
        className="cursor-pointer border-b border-dotted border-botanical-fern font-medium text-botanical-canopy transition-colors hover:border-botanical-forest hover:text-botanical-forest"
      >
        {term}
      </button>

      <AnimatePresence>
        {open && (
          <motion.span
            role="tooltip"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 2 }}
            transition={{ duration: 0.18 }}
            className="absolute bottom-full left-0 z-30 mb-2 w-64 border border-botanical-fern/30 bg-botanical-forest px-3.5 py-2.5 text-left text-[0.8125rem] leading-snug font-normal text-botanical-cream shadow-lg"
          >
            <strong className="block font-mono text-[0.68rem] tracking-[0.14em] text-botanical-moss uppercase">
              {term}
            </strong>
            <span className="mt-1 block text-botanical-cream/92">{definition}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
