"use client";

import { useEffect, useRef } from "react";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

interface BotanicalGrowthSvgProps {
  className?: string;
  tone?: "light" | "dark";
}

/**
 * Scroll-driven scientific line-art root & hyphal growth illustration.
 * Uses pure strokeDashoffset animation via GSAP ScrollTrigger.
 * Immediately renders complete under prefers-reduced-motion.
 */
export function BotanicalGrowthSvg({
  className = "",
  tone = "dark",
}: BotanicalGrowthSvgProps) {
  const isLight = tone === "light";
  const horizon = isLight ? "#477653" : "#8ba77a";
  const mainRoot = isLight ? "#102d23" : "#f3f2e7";
  const secRoot = isLight ? "#194735" : "#d5e0c8";
  const hyphae = isLight ? "#477653" : "#b7cea6";
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    const gsap = ensureGsap();
    const ctx = gsap.context(() => {
      const paths = el.querySelectorAll<SVGPathElement>("path[data-draw]");

      paths.forEach((path) => {
        const length = path.getTotalLength();
        const depth = Number(path.dataset.depth ?? 0);
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });

        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: `top+=${depth * 45} 88%`,
            end: `bottom+=${depth * 20} 45%`,
            scrub: 0.7,
          },
        });
      });

      const nodes = el.querySelectorAll<SVGCircleElement>("circle[data-node]");
      gsap.set(nodes, { opacity: 0, scale: 0.4, transformOrigin: "center" });
      gsap.to(nodes, {
        opacity: 1,
        scale: 1,
        stagger: 0.08,
        duration: 0.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 65%",
          toggleActions: "play none none reverse",
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className={className} aria-hidden="true">
      <svg
        viewBox="0 0 960 300"
        className="h-auto w-full overflow-visible"
        fill="none"
      >
        {/* Soil horizon hairline */}
        <path
          data-draw
          data-depth="0"
          d="M0 44 C180 34, 340 52, 480 44 C640 36, 790 50, 960 40"
          stroke={horizon}
          strokeOpacity="0.52"
          strokeWidth="1"
        />

        {/* Primary descending taproot */}
        <path
          data-draw
          data-depth="0"
          d="M480 44 C480 96, 470 132, 486 184 C498 226, 476 260, 484 294"
          stroke={mainRoot}
          strokeOpacity="0.9"
          strokeWidth="1.9"
          strokeLinecap="round"
        />

        {/* Major lateral roots */}
        <path
          data-draw
          data-depth="1"
          d="M477 82 C432 96, 376 106, 316 142 C264 174, 212 184, 154 206"
          stroke={secRoot}
          strokeOpacity="0.7"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          data-draw
          data-depth="1"
          d="M480 96 C532 108, 594 124, 650 154 C710 186, 764 196, 822 214"
          stroke={secRoot}
          strokeOpacity="0.7"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          data-draw
          data-depth="2"
          d="M481 146 C446 168, 412 198, 368 232 C338 256, 304 268, 272 280"
          stroke={horizon}
          strokeOpacity="0.64"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          data-draw
          data-depth="2"
          d="M484 162 C522 186, 560 210, 608 242 C642 264, 674 274, 704 284"
          stroke={horizon}
          strokeOpacity="0.64"
          strokeWidth="1.05"
          strokeLinecap="round"
        />

        {/* Delicate fungal hyphae filaments extending beyond root hairs */}
        <path
          data-draw
          data-depth="2"
          d="M316 142 C292 128, 260 120, 224 126 C188 132, 156 118, 120 132"
          stroke={hyphae}
          strokeOpacity="0.5"
          strokeWidth="0.8"
        />
        <path
          data-draw
          data-depth="2"
          d="M214 185 C190 212, 154 228, 118 244 M388 106 C362 84, 330 78, 292 84"
          stroke={hyphae}
          strokeOpacity="0.44"
          strokeWidth="0.7"
        />
        <path
          data-draw
          data-depth="2"
          d="M650 154 C682 134, 720 128, 760 136 C798 144, 830 130, 868 142"
          stroke={hyphae}
          strokeOpacity="0.5"
          strokeWidth="0.8"
        />
        <path
          data-draw
          data-depth="3"
          d="M578 122 C606 94, 646 86, 686 92 M734 190 C760 218, 796 238, 840 250"
          stroke={hyphae}
          strokeOpacity="0.42"
          strokeWidth="0.7"
        />
        <path
          data-draw
          data-depth="3"
          d="M412 198 C392 184, 368 178, 342 182 M560 210 C586 196, 616 190, 642 196"
          stroke={horizon}
          strokeOpacity="0.42"
          strokeWidth="0.7"
        />

        {/* Exchange contact nodes */}
        <circle data-node cx="480" cy="44" r="3.5" fill={horizon} />
        <circle data-node cx="316" cy="142" r="2.2" fill={secRoot} />
        <circle data-node cx="650" cy="154" r="2.2" fill={secRoot} />
        <circle data-node cx="368" cy="232" r="2" fill={horizon} />
        <circle data-node cx="608" cy="242" r="2" fill={horizon} />
        <circle data-node cx="484" cy="292" r="2" fill={secRoot} />
      </svg>
    </div>
  );
}
