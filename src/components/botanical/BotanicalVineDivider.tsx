"use client";

import { useEffect, useRef } from "react";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

interface BotanicalVineDividerProps {
  tone?: "light" | "dark";
  direction?: "ltr" | "rtl";
  className?: string;
}

/**
 * Flowing botanical branch / vine divider drawn once across section boundaries,
 * accented with delicate unfurling sage/fern leaves.
 */
export function BotanicalVineDivider({
  tone = "light",
  direction = "ltr",
  className = "",
}: BotanicalVineDividerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const gsap = ensureGsap();
    const ctx = gsap.context(() => {
      const paths = el.querySelectorAll<SVGPathElement>("path[data-vine]");
      paths.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.35,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
        });
      });

      const leaves = el.querySelectorAll<SVGGElement>("g[data-leaf]");
      gsap.set(leaves, { opacity: 0, scale: 0.35, transformOrigin: "center" });
      gsap.to(leaves, {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        stagger: 0.14,
        delay: 0.45,
        ease: "back.out(1.6)",
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const stroke = tone === "light" ? "#477653" : "#8ba77a";
  const fill = tone === "light" ? "#8ba77a" : "#d5e0c8";

  return (
    <div ref={ref} className={`w-full overflow-hidden ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 42"
        className={`h-10 w-full ${direction === "rtl" ? "-scale-x-100" : ""}`}
        fill="none"
      >
        <path
          data-vine
          d="M0,21 C180,19 340,24 510,21 C560,20 582,12 604,21 C628,30 662,22 720,21 C890,18 1050,23 1200,21"
          stroke={stroke}
          strokeOpacity="0.52"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <g data-leaf>
          <path
            d="M320,21 C314,13 306,10 298,12 C302,20 311,22 320,21 Z"
            fill={fill}
            fillOpacity="0.34"
            stroke={stroke}
            strokeOpacity="0.6"
            strokeWidth="0.8"
          />
        </g>
        <g data-leaf>
          <path
            d="M584,21 C578,11 568,8 559,10 C564,20 574,23 584,21 Z"
            fill={fill}
            fillOpacity="0.42"
            stroke={stroke}
            strokeOpacity="0.7"
            strokeWidth="0.85"
          />
        </g>
        <g data-leaf>
          <circle cx="604" cy="21" r="3.2" fill={fill} fillOpacity="0.72" />
        </g>
        <g data-leaf>
          <path
            d="M624,22 C630,32 640,35 649,33 C644,23 634,20 624,22 Z"
            fill={fill}
            fillOpacity="0.42"
            stroke={stroke}
            strokeOpacity="0.7"
            strokeWidth="0.85"
          />
        </g>
        <g data-leaf>
          <path
            d="M896,20 C902,12 910,9 918,11 C914,19 905,21 896,20 Z"
            fill={fill}
            fillOpacity="0.32"
            stroke={stroke}
            strokeOpacity="0.58"
            strokeWidth="0.8"
          />
        </g>
      </svg>
    </div>
  );
}
