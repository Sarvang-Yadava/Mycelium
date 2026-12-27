"use client";

import { useEffect, useRef } from "react";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

interface BotanicalDividerProps {
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Delicate horizontal botanical vine divider that draws smoothly via ScrollTrigger.
 */
export function BotanicalDivider({
  tone = "light",
  className = "",
}: BotanicalDividerProps) {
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
            start: "top 88%",
            once: true,
          },
        });
      });

      const leaves = el.querySelectorAll<SVGGElement>("g[data-leaf]");
      gsap.set(leaves, { opacity: 0, scale: 0.4, transformOrigin: "center" });
      gsap.to(leaves, {
        opacity: 1,
        scale: 1,
        duration: 0.55,
        stagger: 0.14,
        delay: 0.45,
        ease: "back.out(1.6)",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const stroke = tone === "light" ? "#879984" : "#cbb489";
  const fill = tone === "light" ? "#5c755e" : "#cbb489";

  return (
    <div ref={ref} className={`w-full overflow-hidden ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1200 38" className="h-9 w-full" fill="none">
        <path
          data-vine
          d="M0,19 C160,18 320,22 480,19 C540,18 575,11 600,19 C625,27 660,20 720,19 C880,17 1040,21 1200,19"
          stroke={stroke}
          strokeOpacity="0.48"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <g data-leaf>
          <path
            d="M582,19 C576,10 568,7 560,9 C564,17 573,20 582,19 Z"
            fill={fill}
            fillOpacity="0.32"
            stroke={stroke}
            strokeOpacity="0.6"
            strokeWidth="0.8"
          />
        </g>
        <g data-leaf>
          <circle cx="600" cy="19" r="3" fill={fill} fillOpacity="0.65" />
        </g>
        <g data-leaf>
          <path
            d="M618,19 C624,28 632,31 640,29 C636,21 627,18 618,19 Z"
            fill={fill}
            fillOpacity="0.32"
            stroke={stroke}
            strokeOpacity="0.6"
            strokeWidth="0.8"
          />
        </g>
      </svg>
    </div>
  );
}
