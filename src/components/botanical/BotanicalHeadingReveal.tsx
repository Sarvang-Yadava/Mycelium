"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

interface BotanicalHeadingRevealProps {
  as?: "h1" | "h2" | "h3";
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "dark";
  direction?: "ltr" | "rtl";
}

/**
 * Main heading entrance: fine organic SVG roots grow horizontally across
 * the heading baseline (left→right or right→left), then gently fade back
 * while keeping crisp typography untouched. Also sprouts subtle root filaments on hover.
 */
export function BotanicalHeadingReveal({
  as = "h2",
  children,
  className = "",
  tone = "light",
  direction = "ltr",
}: BotanicalHeadingRevealProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [hovered, setHovered] = useState(false);

  const Tag = as;
  const stroke = tone === "dark" ? "#8ba77a" : "#477653";
  const accent = tone === "dark" ? "#d5e0c8" : "#194735";

  useEffect(() => {
    const wrap = wrapRef.current;
    const svg = svgRef.current;
    if (!wrap || !svg || prefersReducedMotion()) return;

    const gsap = ensureGsap();
    const ctx = gsap.context(() => {
      const paths = svg.querySelectorAll<SVGPathElement>("path[data-root-enter]");
      paths.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      });
      gsap.set(svg, { opacity: 0.95 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          start: "top 86%",
          once: true,
        },
      });

      tl.to(paths, {
        strokeDashoffset: 0,
        duration: 1.0,
        stagger: 0.08,
        ease: "power2.out",
      }).to(
        svg,
        {
          opacity: 0.44,
          duration: 0.85,
          ease: "power2.inOut",
        },
        "+=0.3"
      );
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapRef}
      className="relative inline-block max-w-full pb-2"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Tag className={`font-bold ${className}`}>{children}</Tag>

      {/* Consistent root-branch animation beneath every major heading */}
      <svg
        ref={svgRef}
        aria-hidden="true"
        viewBox="0 0 560 40"
        className={`pointer-events-none absolute -bottom-3 left-0 h-8 w-full max-w-[560px] overflow-visible opacity-0 ${
          direction === "rtl" ? "-scale-x-100" : ""
        }`}
        fill="none"
      >
        <path
          data-root-enter
          d="M0,10 C90,14 176,6 270,12 C368,18 462,8 556,14"
          stroke={stroke}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          data-root-enter
          d="M112,11 C138,20 156,28 188,34 M276,12 C298,22 324,28 352,36 M418,12 C438,20 456,25 480,31"
          stroke={accent}
          strokeOpacity="0.82"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          data-root-enter
          d="M52,12 C66,22 76,28 92,35 M204,10 C194,20 184,26 170,31"
          stroke={stroke}
          strokeOpacity="0.72"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </svg>

      {/* Subtle hover living-typography tendrils */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 26"
        className="pointer-events-none absolute -bottom-4 left-2 h-6 w-72 overflow-visible"
        fill="none"
      >
        <motion.path
          d="M14,0 C16,10 8,16 12,24 M12,11 C24,14 32,19 40,23 M152,0 C156,8 148,15 154,23 M152,10 C166,14 174,18 182,22"
          stroke={accent}
          strokeWidth="0.95"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: hovered ? 1 : 0, opacity: hovered ? 0.65 : 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </div>
  );
}
