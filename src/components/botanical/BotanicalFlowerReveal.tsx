"use client";

import { useEffect, useId, useRef } from "react";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

interface BotanicalFlowerRevealProps {
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "dark";
  direction?: "ltr" | "rtl";
}

const POLLEN_POINTS = [
  { cx: 19, cy: 14, dx: -5, dy: -11, r: 0.95 },
  { cx: 22, cy: 13, dx: 6, dy: -13, r: 0.8 },
  { cx: 20, cy: 15, dx: 1.5, dy: -16, r: 0.7 },
  { cx: 23, cy: 16, dx: 8, dy: -9, r: 0.75 },
];

/**
 * Refined paragraph entrance: delicate SVG flower stem grows organically,
 * petals unfold one by one with a subtle pearlescent sheen, a few tiny
 * golden pollen motes lift into a soft warm sunlit halo, and the decorative
 * blossom gently fades while keeping prose completely crisp and legible.
 */
export function BotanicalFlowerReveal({
  children,
  className = "",
  tone = "light",
  direction = "ltr",
}: BotanicalFlowerRevealProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const uid = useId().replace(/:/g, "");

  const stemStroke = tone === "dark" ? "#8ba77a" : "#477653";
  const pearlId = `pearl-${uid}`;
  const glowId = `sun-${uid}`;
  const sheenId = `sheen-${uid}`;

  useEffect(() => {
    const wrap = wrapRef.current;
    const svg = svgRef.current;
    if (!wrap || !svg || prefersReducedMotion()) return;

    const gsap = ensureGsap();
    const ctx = gsap.context(() => {
      const stem = svg.querySelector<SVGPathElement>("path[data-stem]");
      const sideLeaf = svg.querySelectorAll<SVGPathElement>("path[data-side-leaf]");
      const petals = svg.querySelectorAll<SVGEllipseElement>("ellipse[data-petal]");
      const core = svg.querySelector<SVGCircleElement>("circle[data-core]");
      const sheen = svg.querySelector<SVGRectElement>("rect[data-sheen]");
      const glow = svg.querySelector<SVGCircleElement>("circle[data-glow]");
      const pollen = svg.querySelectorAll<SVGCircleElement>("circle[data-pollen]");

      if (stem) {
        const len = stem.getTotalLength();
        gsap.set(stem, { strokeDasharray: len, strokeDashoffset: len });
      }
      sideLeaf.forEach((leaf) => {
        const len = leaf.getTotalLength();
        gsap.set(leaf, { strokeDasharray: len, strokeDashoffset: len, opacity: 0 });
      });

      gsap.set(petals, {
        scale: 0.1,
        opacity: 0,
        transformOrigin: "20px 18px",
      });
      if (core) gsap.set(core, { scale: 0, opacity: 0, transformOrigin: "20px 18px" });
      if (glow) gsap.set(glow, { scale: 0.4, opacity: 0, transformOrigin: "20px 18px" });
      if (sheen) gsap.set(sheen, { x: -24, opacity: 0 });
      gsap.set(pollen, { opacity: 0, x: 0, y: 0, scale: 0.4 });
      gsap.set(svg, { opacity: 0.96 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          start: "top 88%",
          once: true,
        },
      });

      // 1. Stem grows naturally upward
      if (stem) {
        tl.to(stem, {
          strokeDashoffset: 0,
          duration: 0.62,
          ease: "power2.out",
        });
      }

      if (sideLeaf.length) {
        tl.to(
          sideLeaf,
          {
            strokeDashoffset: 0,
            opacity: 0.72,
            duration: 0.42,
            stagger: 0.08,
            ease: "power2.out",
          },
          "-=0.38"
        );
      }

      // 2. Soft warm sunlight-like halo opens gently behind the blossom
      if (glow) {
        tl.to(
          glow,
          {
            scale: 1,
            opacity: tone === "dark" ? 0.3 : 0.24,
            duration: 0.85,
            ease: "power2.out",
          },
          "-=0.22"
        );
      }

      // 3. Individual petals unfold sequentially
      tl.to(
        petals,
        {
          scale: 1,
          opacity: 0.92,
          duration: 0.48,
          stagger: 0.065,
          ease: "power2.out",
        },
        "-=0.68"
      );

      if (core) {
        tl.to(
          core,
          { scale: 1, opacity: 0.95, duration: 0.34, ease: "back.out(1.6)" },
          "-=0.26"
        );
      }

      // 4. Subtle pearlescent sheen sweeps gracefully across petals
      if (sheen) {
        tl.to(
          sheen,
          {
            x: 34,
            opacity: 0.55,
            duration: 0.8,
            ease: "power1.inOut",
          },
          "-=0.18"
        ).to(sheen, { opacity: 0, duration: 0.28 }, "-=0.2");
      }

      // 5. A few tiny golden pollen particles drift softly upward
      pollen.forEach((dot, idx) => {
        const pt = POLLEN_POINTS[idx];
        tl.to(
          dot,
          {
            opacity: 0.85,
            scale: 1,
            x: pt.dx,
            y: pt.dy,
            duration: 0.95,
            ease: "power1.out",
          },
          `-=0.72`
        ).to(
          dot,
          {
            opacity: 0,
            y: pt.dy - 4,
            duration: 0.45,
            ease: "power1.in",
          },
          "-=0.25"
        );
      });

      // 6. Decorative flower gently fades away while prose stays fully legible
      tl.to(
        svg,
        {
          opacity: 0.14,
          duration: 0.95,
          ease: "power2.inOut",
        },
        "+=0.28"
      );
    }, wrap);

    return () => ctx.revert();
  }, [tone]);

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <svg
        ref={svgRef}
        aria-hidden="true"
        viewBox="0 0 42 64"
        className={`pointer-events-none absolute top-0 hidden h-14 w-9 opacity-0 sm:block ${
          direction === "rtl" ? "-right-11 -scale-x-100" : "-left-11"
        }`}
        fill="none"
      >
        <defs>
          {/* Soft warm sunlight-like glow */}
          <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f3dfa6" stopOpacity="0.82" />
            <stop offset="55%" stopColor="#d5e0c8" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#d5e0c8" stopOpacity="0" />
          </radialGradient>

          {/* Subtle pearlescent botanical petal gradient */}
          <linearGradient id={pearlId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop
              offset="0%"
              stopColor={tone === "dark" ? "#f9f8f0" : "#eef2e6"}
            />
            <stop
              offset="52%"
              stopColor={tone === "dark" ? "#dce5d1" : "#b5c8a7"}
            />
            <stop
              offset="100%"
              stopColor={tone === "dark" ? "#a9bf99" : "#7d9b6f"}
            />
          </linearGradient>

          {/* Delicate moving pearlescent sheen stripe */}
          <linearGradient id={sheenId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="50%" stopColor="#fffdf4" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          <clipPath id={`blossom-clip-${uid}`}>
            {[0, 72, 144, 216, 288].map((deg) => (
              <ellipse
                key={deg}
                cx="20"
                cy="11.2"
                rx="3.2"
                ry="6.1"
                transform={`rotate(${deg} 20 18)`}
              />
            ))}
          </clipPath>
        </defs>

        {/* Soft warm sunlit aura behind flower */}
        <circle data-glow cx="20" cy="18" r="14" fill={`url(#${glowId})`} />

        {/* Organic curved stem */}
        <path
          data-stem
          d="M20,62 C20,47 17.5,33 20,18"
          stroke={stemStroke}
          strokeWidth="1.1"
          strokeLinecap="round"
        />

        {/* Delicate opposite stem leaflets */}
        <path
          data-side-leaf
          d="M19,44 C13,42 9,37 7,31"
          stroke={stemStroke}
          strokeWidth="0.95"
          strokeLinecap="round"
        />
        <path
          data-side-leaf
          d="M20,38 C26,36 30,31 32,26"
          stroke={stemStroke}
          strokeWidth="0.95"
          strokeLinecap="round"
        />

        {/* Individual pearlescent petals */}
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            data-petal
            cx="20"
            cy="11.2"
            rx="3.2"
            ry="6.1"
            transform={`rotate(${deg} 20 18)`}
            fill={`url(#${pearlId})`}
            stroke={stemStroke}
            strokeOpacity="0.58"
            strokeWidth="0.6"
          />
        ))}

        {/* Pearlescent sheen sweep clipped neatly to petal silhouette */}
        <g clipPath={`url(#blossom-clip-${uid})`}>
          <rect
            data-sheen
            x="6"
            y="3"
            width="10"
            height="30"
            transform="skewX(-18)"
            fill={`url(#${sheenId})`}
          />
        </g>

        {/* Warm golden-ochre botanical stamen core */}
        <circle
          data-core
          cx="20"
          cy="18"
          r="2.4"
          fill={tone === "dark" ? "#f1dfac" : "#c7a455"}
          stroke={tone === "dark" ? "#194735" : "#477653"}
          strokeWidth="0.55"
        />

        {/* Tiny golden pollen particles */}
        {POLLEN_POINTS.map((pt, i) => (
          <circle
            key={i}
            data-pollen
            cx={pt.cx}
            cy={pt.cy}
            r={pt.r}
            fill="#e5c87b"
          />
        ))}
      </svg>

      {children}
    </div>
  );
}
