"use client";

import { useEffect, useRef } from "react";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

interface BotanicalColumnFrameProps {
  children: React.ReactNode;
  tone?: "dark" | "light";
  variant?: "roots" | "vines" | "mixed";
  /** Controls organic density & irregularity as the reader descends the page (1 = calm, 2 = lush, 3 = wild). */
  depth?: 1 | 2 | 3;
  className?: string;
}

function TinyFlower({
  x,
  y,
  scale = 1,
  petalColor,
  centerColor,
}: {
  x: number;
  y: number;
  scale?: number;
  petalColor: string;
  centerColor: string;
}) {
  return (
    <g
      data-frame-flower
      transform={`translate(${x}, ${y}) scale(${scale})`}
    >
      {[0, 72, 144, 216, 288].map((deg) => (
        <ellipse
          key={deg}
          cx="0"
          cy="-4.2"
          rx="2"
          ry="3.4"
          transform={`rotate(${deg})`}
          fill={petalColor}
          fillOpacity="0.88"
        />
      ))}
      <circle cx="0" cy="0" r="1.8" fill={centerColor} />
    </g>
  );
}

/**
 * Organic root-and-leaf perimeter frame that grows progressively richer,
 * more irregular, and more floral as readers descend through MYCELIUM.
 * Secondary root lines fork outward and reconnect smoothly into the main rail,
 * mimicking real anastomosing roots while staying strictly inside the outer gutter.
 */
export function BotanicalColumnFrame({
  children,
  tone = "dark",
  variant = "mixed",
  depth = 1,
  className = "",
}: BotanicalColumnFrameProps) {
  const frameRef = useRef<HTMLDivElement>(null);

  const primary = tone === "dark" ? "#8ba77a" : "#477653";
  const highlight = tone === "dark" ? "#d5e0c8" : "#194735";
  const leafFill =
    tone === "dark" ? "rgba(139,167,122,0.3)" : "rgba(71,118,83,0.22)";
  const flowerPetal = tone === "dark" ? "#f3f2e7" : "#477653";
  const flowerCenter = tone === "dark" ? "#c9b27a" : "#f3f2e7";

  // More organic wobble on deeper sections
  const railPath =
    depth === 3
      ? "M16,16 C120,4 280,22 470,6 C650,20 820,4 982,16 C996,170 976,340 992,530 C978,700 995,860 982,982 C810,996 630,976 440,992 C250,978 96,994 16,982 C4,830 22,640 8,450 C20,270 6,120 16,16 Z"
      : depth === 2
        ? "M16,14 C160,6 350,18 560,8 C760,20 890,6 984,14 C992,200 980,440 990,680 C982,850 992,940 984,986 C780,994 540,980 320,992 C140,982 54,994 16,986 C8,790 18,540 10,300 C18,140 8,56 16,14 Z"
        : "M16,12 C190,7 440,15 650,8 C820,4 936,13 984,12 C990,230 983,490 990,770 C992,890 984,962 984,986 C780,994 510,985 260,992 C110,996 42,987 16,988 C8,760 15,520 10,240 C8,110 14,42 16,12 Z";

  useEffect(() => {
    const el = frameRef.current;
    if (!el || prefersReducedMotion()) return;

    const gsap = ensureGsap();
    const ctx = gsap.context(() => {
      const paths = el.querySelectorAll<SVGPathElement>("[data-frame-vine]");
      const leaves = el.querySelectorAll<SVGGElement>("[data-frame-leaf]");
      const flowers = el.querySelectorAll<SVGGElement>("[data-frame-flower]");
      const knots = el.querySelectorAll<SVGCircleElement>("[data-frame-knot]");

      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });
      gsap.set(leaves, { scale: 0, opacity: 0, transformOrigin: "50% 100%" });
      gsap.set(flowers, { scale: 0, opacity: 0, transformOrigin: "center" });
      gsap.set(knots, { scale: 0, opacity: 0, transformOrigin: "center" });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 86%",
          once: true,
        },
      });

      tl.to(paths, {
        strokeDashoffset: 0,
        duration: 1.15,
        stagger: 0.05,
        ease: "power2.out",
      })
        .to(
          knots,
          { scale: 1, opacity: 0.85, duration: 0.35, stagger: 0.04, ease: "back.out(1.6)" },
          "-=0.7"
        )
        .to(
          leaves,
          { scale: 1, opacity: 1, duration: 0.5, stagger: 0.045, ease: "back.out(1.5)" },
          "-=0.55"
        )
        .to(
          flowers,
          { scale: 1, opacity: 1, duration: 0.55, stagger: 0.06, ease: "back.out(1.8)" },
          "-=0.35"
        );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={frameRef} className={`relative p-5 sm:p-7 ${className}`}>
      {/* Full continuous irregular root rail + anastomosing braided secondary line */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        fill="none"
      >
        <path
          data-frame-vine
          d={railPath}
          stroke={primary}
          strokeOpacity={depth === 3 ? "0.78" : "0.64"}
          strokeWidth={depth === 3 ? "1.7" : "1.45"}
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Intertwining root line that forks away and reconnects into the main border */}
        {depth >= 2 && (
          <path
            data-frame-vine
            d="M120,9 C210,22 300,6 400,15 M620,10 C710,24 790,6 880,14 M988,240 C974,340 994,430 986,540 M12,380 C24,470 4,560 14,660 M210,988 C320,972 420,994 520,984 M690,990 C780,974 860,994 940,984"
            stroke={highlight}
            strokeOpacity="0.48"
            strokeWidth="1.05"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
          />
        )}

        {/* Wild extra braided root cross-loops for depth 3 */}
        {depth === 3 && (
          <path
            data-frame-vine
            d="M180,14 C230,2 270,22 320,10 M520,12 C560,26 600,4 660,16 M10,180 C24,230 6,290 16,340 M988,680 C972,740 994,800 984,860 M130,986 C180,972 240,996 290,984"
            stroke={primary}
            strokeOpacity="0.55"
            strokeWidth="0.95"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
          />
        )}
      </svg>

      {/* Top-left root junction + leaves + blossom */}
      <svg
        aria-hidden="true"
        viewBox="0 0 140 70"
        className="pointer-events-none absolute top-0 left-0 z-0 h-12 w-24 sm:h-14 sm:w-28"
        fill="none"
      >
        {/* Two root lines converging into a single knot */}
        <path data-frame-vine d="M4,66 C4,34 8,14 20,8 C42,2 82,8 134,5" stroke={highlight} strokeOpacity="0.72" strokeWidth="1.45" strokeLinecap="round" />
        <path data-frame-vine d="M2,38 C16,26 24,14 40,9" stroke={primary} strokeOpacity="0.7" strokeWidth="1.05" strokeLinecap="round" />
        <circle data-frame-knot cx="20" cy="8" r="2.3" fill={highlight} />
        <circle data-frame-knot cx="40" cy="9" r="1.8" fill={primary} />

        {variant !== "roots" && (
          <>
            <g data-frame-leaf transform="translate(26, 8)">
              <path d="M0,0 C2,-9 13,-10 16,-2 C9,3 3,2 0,0 Z" fill={leafFill} stroke={highlight} strokeWidth="0.9" />
            </g>
            {depth >= 2 && (
              <g data-frame-leaf transform="translate(66, 7)">
                <path d="M0,0 C4,-8 14,-8 16,-1 C9,3 3,2 0,0 Z" fill={leafFill} stroke={primary} strokeWidth="0.9" />
              </g>
            )}
          </>
        )}
        {depth >= 2 && (
          <TinyFlower x={98} y={8} scale={0.78} petalColor={flowerPetal} centerColor={flowerCenter} />
        )}
      </svg>

      {/* Top-right root junction + leaves + blossom */}
      <svg
        aria-hidden="true"
        viewBox="0 0 140 70"
        className="pointer-events-none absolute top-0 right-0 z-0 h-12 w-24 sm:h-14 sm:w-28"
        fill="none"
      >
        <path data-frame-vine d="M6,5 C58,8 98,2 120,8 C132,14 136,34 136,66" stroke={highlight} strokeOpacity="0.72" strokeWidth="1.45" strokeLinecap="round" />
        <path data-frame-vine d="M100,8 C116,16 126,28 134,42" stroke={primary} strokeOpacity="0.7" strokeWidth="1.05" strokeLinecap="round" />
        <circle data-frame-knot cx="120" cy="8" r="2.3" fill={highlight} />
        {variant !== "roots" && (
          <>
            <g data-frame-leaf transform="translate(102, 8)">
              <path d="M0,0 C-2,-9 9,-10 14,-3 C8,2 2,2 0,0 Z" fill={leafFill} stroke={primary} strokeWidth="0.9" />
            </g>
            {depth >= 3 && (
              <g data-frame-leaf transform="translate(131, 30)">
                <path d="M0,0 C8,-2 9,8 2,12 C-2,6 -1,2 0,0 Z" fill={leafFill} stroke={highlight} strokeWidth="0.85" />
              </g>
            )}
          </>
        )}
        {depth >= 3 && (
          <TinyFlower x={58} y={9} scale={0.85} petalColor={flowerPetal} centerColor={flowerCenter} />
        )}
      </svg>

      {/* Mid-side wild flower cluster for depth >= 2 */}
      {depth >= 2 && (
        <svg
          aria-hidden="true"
          viewBox="0 0 36 80"
          className="pointer-events-none absolute top-1/2 -left-1 z-0 hidden h-20 w-9 -translate-y-1/2 sm:block"
          fill="none"
        >
          <path data-frame-vine d="M6,4 C14,24 2,52 8,76" stroke={primary} strokeWidth="1.1" strokeLinecap="round" />
          <g data-frame-leaf transform="translate(9, 24)">
            <path d="M0,0 C9,-3 12,5 5,10 C0,6 -1,2 0,0 Z" fill={leafFill} stroke={highlight} strokeWidth="0.85" />
          </g>
          <TinyFlower x={10} y={48} scale={depth === 3 ? 0.95 : 0.72} petalColor={flowerPetal} centerColor={flowerCenter} />
        </svg>
      )}

      {depth === 3 && (
        <svg
          aria-hidden="true"
          viewBox="0 0 36 80"
          className="pointer-events-none absolute top-1/3 -right-1 z-0 hidden h-20 w-9 sm:block"
          fill="none"
        >
          <path data-frame-vine d="M30,4 C22,26 34,54 26,76" stroke={primary} strokeWidth="1.1" strokeLinecap="round" />
          <g data-frame-leaf transform="translate(26, 26)">
            <path d="M0,0 C-10,-2 -12,6 -5,11 C0,7 1,2 0,0 Z" fill={leafFill} stroke={highlight} strokeWidth="0.85" />
          </g>
          <TinyFlower x={25} y={52} scale={0.88} petalColor={flowerPetal} centerColor={flowerCenter} />
        </svg>
      )}

      {/* Bottom-left anastomosing root cluster + flowers */}
      <svg
        aria-hidden="true"
        viewBox="0 0 150 70"
        className="pointer-events-none absolute bottom-0 left-0 z-0 h-12 w-28 sm:h-14 sm:w-32"
        fill="none"
      >
        <path data-frame-vine d="M4,4 C4,36 8,54 22,62 C44,68 92,60 144,64" stroke={highlight} strokeOpacity="0.72" strokeWidth="1.45" strokeLinecap="round" />
        <path data-frame-vine d="M2,32 C18,46 34,56 58,64" stroke={primary} strokeOpacity="0.74" strokeWidth="1.05" strokeLinecap="round" />
        <circle data-frame-knot cx="22" cy="62" r="2.3" fill={highlight} />
        <circle data-frame-knot cx="58" cy="64" r="1.9" fill={primary} />
        {variant !== "roots" && (
          <g data-frame-leaf transform="translate(78, 62)">
            <path d="M0,0 C4,-9 14,-8 17,-1 C10,3 3,2 0,0 Z" fill={leafFill} stroke={highlight} strokeWidth="0.9" />
          </g>
        )}
        {depth >= 2 && (
          <TinyFlower x={114} y={60} scale={depth === 3 ? 0.92 : 0.72} petalColor={flowerPetal} centerColor={flowerCenter} />
        )}
      </svg>

      {/* Bottom-right anastomosing root cluster + leaves + flowers */}
      <svg
        aria-hidden="true"
        viewBox="0 0 150 70"
        className="pointer-events-none absolute right-0 bottom-0 z-0 h-12 w-28 sm:h-14 sm:w-32"
        fill="none"
      >
        <path data-frame-vine d="M6,64 C58,60 106,68 128,62 C142,54 146,36 146,4" stroke={highlight} strokeOpacity="0.72" strokeWidth="1.45" strokeLinecap="round" />
        <path data-frame-vine d="M90,63 C112,56 128,44 144,30" stroke={primary} strokeOpacity="0.74" strokeWidth="1.05" strokeLinecap="round" />
        <circle data-frame-knot cx="128" cy="62" r="2.3" fill={highlight} />
        {variant !== "roots" && (
          <>
            <g data-frame-leaf transform="translate(96, 61)">
              <path d="M0,0 C-4,-9 8,-10 14,-3 C8,2 2,2 0,0 Z" fill={leafFill} stroke={primary} strokeWidth="0.9" />
            </g>
            {depth >= 2 && (
              <g data-frame-leaf transform="translate(136, 36)">
                <path d="M0,0 C-9,-2 -10,-11 -3,-14 C1,-8 2,-3 0,0 Z" fill={leafFill} stroke={highlight} strokeWidth="0.9" />
              </g>
            )}
          </>
        )}
        <TinyFlower x={44} y={60} scale={depth === 3 ? 0.96 : 0.7} petalColor={flowerPetal} centerColor={flowerCenter} />
      </svg>

      <div className="relative z-10">{children}</div>
    </div>
  );
}
