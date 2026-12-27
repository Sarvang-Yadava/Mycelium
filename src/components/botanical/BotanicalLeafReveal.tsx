"use client";

import { useEffect, useRef } from "react";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

interface BotanicalLeafRevealProps {
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "dark";
}

/**
 * Important fact / Field Note entrance: unfolding sage-green leaf SVG with
 * subtle pale-moss botanical highlight wash.
 */
export function BotanicalLeafReveal({
  children,
  className = "",
  tone = "light",
}: BotanicalLeafRevealProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const leafRef = useRef<SVGGElement>(null);

  const highlight =
    tone === "dark"
      ? "border-l-2 border-botanical-sage/70 bg-botanical-canopy/38"
      : "border-l-2 border-botanical-fern/70 bg-botanical-moss/42";
  const stroke = tone === "dark" ? "#d5e0c8" : "#194735";
  const fill = tone === "dark" ? "#8ba77a" : "#477653";

  useEffect(() => {
    const wrap = wrapRef.current;
    const leaf = leafRef.current;
    if (!wrap || !leaf || prefersReducedMotion()) return;

    const gsap = ensureGsap();
    const ctx = gsap.context(() => {
      gsap.set(leaf, {
        scale: 0.35,
        rotation: -18,
        opacity: 0,
        transformOrigin: "4px 20px",
      });
      gsap.to(leaf, {
        scale: 1,
        rotation: 0,
        opacity: 1,
        duration: 0.95,
        ease: "power3.out",
        scrollTrigger: {
          trigger: wrap,
          start: "top 88%",
          once: true,
        },
      });
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef} className={`relative py-4 pl-5 pr-4 ${highlight} ${className}`}>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="pointer-events-none absolute -top-2.5 -right-2.5 h-6 w-6"
        fill="none"
      >
        <g ref={leafRef}>
          <path
            d="M4,20 C4,10 10,4 20,4 C20,14 14,20 4,20 Z"
            fill={fill}
            fillOpacity="0.32"
            stroke={stroke}
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <path
            d="M4,20 L15,9"
            stroke={stroke}
            strokeWidth="0.95"
            strokeLinecap="round"
          />
        </g>
      </svg>
      {children}
    </div>
  );
}
