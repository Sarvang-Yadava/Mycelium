"use client";

import { useEffect, useRef } from "react";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

interface BotanicalGrassRevealProps {
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "dark";
  direction?: "ltr" | "rtl";
}

const GRASS_BLADES = [
  "M12,26 C10,18 8,12 4,7",
  "M18,26 C18,16 20,9 24,3",
  "M26,26 C28,19 32,14 36,10",
  "M42,26 C40,17 37,11 33,6",
  "M48,26 C50,15 54,8 59,2",
  "M62,26 C64,19 68,14 73,9",
  "M80,26 C78,18 75,13 71,8",
  "M86,26 C88,16 92,10 96,4",
  "M102,26 C105,19 110,14 115,10",
];

/**
 * Subheading entrance: staggered grass blades of varied heights and curves
 * sprout upward from the baseline, then gently fade after the entrance.
 */
export function BotanicalGrassReveal({
  children,
  className = "",
  tone = "light",
  direction = "ltr",
}: BotanicalGrassRevealProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const stroke = tone === "dark" ? "#8ba77a" : "#477653";

  useEffect(() => {
    const wrap = wrapRef.current;
    const svg = svgRef.current;
    if (!wrap || !svg || prefersReducedMotion()) return;

    const gsap = ensureGsap();
    const ctx = gsap.context(() => {
      const blades = svg.querySelectorAll<SVGPathElement>("path[data-blade]");
      blades.forEach((blade) => {
        const len = blade.getTotalLength();
        gsap.set(blade, { strokeDasharray: len, strokeDashoffset: len });
      });
      gsap.set(svg, { opacity: 0.9 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          start: "top 88%",
          once: true,
        },
      });

      tl.to(blades, {
        strokeDashoffset: 0,
        duration: 0.65,
        stagger: direction === "rtl" ? { each: 0.055, from: "end" } : 0.055,
        ease: "power2.out",
      }).to(
        svg,
        {
          opacity: 0.14,
          duration: 0.85,
          ease: "power2.inOut",
        },
        "+=0.3"
      );
    }, wrap);

    return () => ctx.revert();
  }, [direction]);

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      {children}
      <svg
        ref={svgRef}
        aria-hidden="true"
        viewBox="0 0 130 28"
        className={`pointer-events-none absolute -bottom-3 h-7 w-32 overflow-visible opacity-0 ${
          direction === "rtl" ? "right-0 -scale-x-100" : "left-0"
        }`}
        fill="none"
      >
        {GRASS_BLADES.map((d, i) => (
          <path
            key={i}
            data-blade
            d={d}
            stroke={stroke}
            strokeWidth={i % 3 === 1 ? 1.25 : 0.9}
            strokeLinecap="round"
          />
        ))}
      </svg>
    </div>
  );
}
