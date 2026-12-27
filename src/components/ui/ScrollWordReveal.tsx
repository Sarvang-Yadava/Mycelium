"use client";

import { useEffect, useRef } from "react";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

interface ScrollWordRevealProps {
  text: string;
  className?: string;
}

/**
 * Progressive scrubbed word-by-word opacity reveal matching the reference
 * video: text transitions smoothly from muted ghostly tone to luminous full
 * opacity as the reader scrolls through the block.
 */
export function ScrollWordReveal({ text, className = "" }: ScrollWordRevealProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    const gsap = ensureGsap();
    const ctx = gsap.context(() => {
      const spans = el.querySelectorAll<HTMLSpanElement>("[data-word]");
      gsap.fromTo(
        spans,
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 84%",
            end: "bottom 52%",
            scrub: 0.55,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, idx) => (
        <span
          key={`${idx}-${word}`}
          data-word
          className="inline-block will-change-[opacity]"
        >
          {word}
          {idx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </p>
  );
}
