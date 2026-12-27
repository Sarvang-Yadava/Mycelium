"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play, RotateCcw } from "lucide-react";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

interface LeafIntroProps {
  onEnterLeaf: () => void;
  onMycoNote: (note: string, expression?: "idle" | "curious" | "thinking" | "happy") => void;
}

const SUN_RAYS = [
  { x1: 60, y1: 10, x2: 265, y2: 220 },
  { x1: 145, y1: 0, x2: 370, y2: 245 },
  { x1: 240, y1: 0, x2: 470, y2: 255 },
];

/**
 * CO₂ molecules start outside the blade, drift along natural arcs directly into
 * absorption points on the leaf surface / stoma, then smoothly shrink and dissolve
 * into the leaf accompanied by a subtle absorption ripple.
 */
const CO2_FLOWS = [
  { startX: 682, startY: 64, targetX: 544, targetY: 138, delay: 0.0, duration: 3.1 },
  { startX: 716, startY: 186, targetX: 554, targetY: 202, delay: 1.0, duration: 3.2 },
  { startX: 648, startY: 304, targetX: 470, targetY: 255, delay: 1.9, duration: 3.0 },
  { startX: 542, startY: 374, targetX: 444, targetY: 288, delay: 2.7, duration: 3.2 },
];

/**
 * O₂ molecules visibly form on/within the sunlit leaf surface (condensing from
 * zero scale with a gentle expanding pore halo), then float gracefully outward.
 */
const O2_FLOWS = [
  { originX: 306, originY: 164, endX: 252, endY: 56, delay: 0.4, duration: 3.6 },
  { originX: 404, originY: 142, endX: 428, endY: 38, delay: 1.4, duration: 3.5 },
  { originX: 454, originY: 196, endX: 576, endY: 96, delay: 2.3, duration: 3.8 },
  { originX: 334, originY: 266, endX: 282, endY: 364, delay: 3.0, duration: 3.6 },
];

/** Vein path IDs that xylem water beads ride precisely along. */
const WATER_FLOW_PATHS = [
  { veinSelector: "[data-vein-midrib]", delay: 0.0, duration: 3.2, startFrac: 0.02, endFrac: 0.92 },
  { veinSelector: "[data-vein-midrib]", delay: 1.5, duration: 3.4, startFrac: 0.02, endFrac: 0.72 },
  { veinSelector: "[data-vein-upper]", delay: 0.9, duration: 2.6, startFrac: 0.0, endFrac: 0.94 },
  { veinSelector: "[data-vein-lower]", delay: 2.1, duration: 2.7, startFrac: 0.0, endFrac: 0.94 },
];

export function LeafIntro({ onEnterLeaf, onMycoNote }: LeafIntroProps) {
  const stageRef = useRef<SVGSVGElement>(null);
  const ambientTlsRef = useRef<gsap.core.Timeline[]>([]);
  const [zooming, setZooming] = useState(false);
  const [paused, setPaused] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  // Sync Pause/Play cleanly without resetting the leaf blade entrance
  useEffect(() => {
    ambientTlsRef.current.forEach((tl) => {
      if (paused) {
        tl.pause();
      } else {
        tl.resume();
      }
    });
  }, [paused]);

  useEffect(() => {
    const svg = stageRef.current;
    if (!svg) return;

    if (prefersReducedMotion()) {
      return;
    }

    const gsap = ensureGsap();
    const createdTimelines: gsap.core.Timeline[] = [];

    const ctx = gsap.context(() => {
      const veins = svg.querySelectorAll<SVGPathElement>("[data-leaf-vein]");
      veins.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      // 1. Entrance sequence (runs once per replay)
      const introTl = gsap.timeline();
      createdTimelines.push(introTl);

      introTl
        .fromTo(
          svg.querySelector("[data-leaf-blade]"),
          { opacity: 0, scale: 0.92, transformOrigin: "50% 55%" },
          { opacity: 1, scale: 1, duration: 0.85, ease: "power3.out" }
        )
        .to(
          veins,
          {
            strokeDashoffset: 0,
            duration: 1.05,
            stagger: 0.07,
            ease: "power2.out",
          },
          "-=0.45"
        )
        .fromTo(
          svg.querySelectorAll("[data-sun-ray]"),
          { opacity: 0 },
          { opacity: 0.34, duration: 0.8, stagger: 0.12, ease: "power2.out" },
          "-=0.65"
        )
        .fromTo(
          svg.querySelectorAll("[data-gas-chip]"),
          { opacity: 0, scale: 0.82 },
          { opacity: 1, scale: 1, duration: 0.55, stagger: 0.08, ease: "back.out(1.4)" },
          "-=0.4"
        );

      // 2. Smooth CO₂ approach from open air -> soak directly into leaf surface/stoma
      // Separate translation wrapper (<g data-co2-pos>) from local scale wrapper (<g data-co2-scale>)
      // so scaling NEVER uses svgOrigin (0,0) or pulls molecules sideways through the blade.
      CO2_FLOWS.forEach((flow, idx) => {
        const pos = svg.querySelector<SVGGElement>(`[data-co2-pos="${idx}"]`);
        const scaleWrap = svg.querySelector<SVGGElement>(`[data-co2-scale="${idx}"]`);
        const ring = svg.querySelector<SVGCircleElement>(`[data-co2-ring="${idx}"]`);
        if (!pos || !scaleWrap || !ring) return;

        const dx = flow.targetX - flow.startX;
        const dy = flow.targetY - flow.startY;
        gsap.set(pos, { x: 0, y: 0 });
        gsap.set(scaleWrap, { scale: 0.72, opacity: 0, transformOrigin: "50% 50%" });
        gsap.set(ring, { scale: 0.25, opacity: 0, transformOrigin: "50% 50%" });

        const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.4, delay: flow.delay + 0.35 });
        // Fade in cleanly in the surrounding air
        tl.to(scaleWrap, { opacity: 1, scale: 1, duration: 0.42, ease: "power2.out" })
          // Drift straight inward from the air to the leaf surface / stoma portal
          .to(
            pos,
            {
              x: dx,
              y: dy,
              duration: flow.duration * 0.62,
              ease: "power1.inOut",
            },
            "<"
          )
          // Smoothly shrink and get soaked right into that exact spot on the leaf
          .to(
            scaleWrap,
            {
              scale: 0.08,
              opacity: 0,
              duration: 0.62,
              ease: "power2.in",
            },
            ">-0.1"
          )
          .fromTo(
            ring,
            { scale: 0.25, opacity: 0.9 },
            { scale: 2.35, opacity: 0, duration: 0.85, ease: "power2.out" },
            "<0.05"
          );

        createdTimelines.push(tl);
      });

      // 3. Smooth O₂ formation on the sunlit leaf surface -> glowing release -> outward drift
      O2_FLOWS.forEach((flow, idx) => {
        const pos = svg.querySelector<SVGGElement>(`[data-o2-pos="${idx}"]`);
        const scaleWrap = svg.querySelector<SVGGElement>(`[data-o2-scale="${idx}"]`);
        const halo = svg.querySelector<SVGCircleElement>(`[data-o2-ring="${idx}"]`);
        if (!pos || !scaleWrap || !halo) return;

        const dx = flow.endX - flow.originX;
        const dy = flow.endY - flow.originY;
        gsap.set(pos, { x: 0, y: 0 });
        gsap.set(scaleWrap, { scale: 0, opacity: 0, transformOrigin: "50% 50%" });
        gsap.set(halo, { scale: 0.2, opacity: 0, transformOrigin: "50% 50%" });

        const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.55, delay: flow.delay + 0.7 });
        // Step A: Oxygen molecule condenses / forms right on the sunlit leaf blade
        tl.fromTo(
          halo,
          { scale: 0.25, opacity: 0.92 },
          { scale: 2.25, opacity: 0, duration: 0.9, ease: "power2.out" }
        )
          .to(
            scaleWrap,
            {
              scale: 1.08,
              opacity: 1,
              duration: 0.62,
              ease: "back.out(1.9)",
            },
            "<"
          )
          .to(scaleWrap, { scale: 1, duration: 0.2, ease: "sine.inOut" })
          // Step B: Gently drift outward into the surrounding air
          .to(pos, {
            x: dx,
            y: dy,
            duration: flow.duration * 0.66,
            ease: "sine.inOut",
          })
          .to(
            scaleWrap,
            {
              opacity: 0,
              scale: 0.76,
              duration: 0.72,
              ease: "power1.in",
            },
            ">-0.65"
          );

        createdTimelines.push(tl);
      });

      // 4. Water droplets travel precisely along curved xylem vein paths
      WATER_FLOW_PATHS.forEach((wf, idx) => {
        const bead = svg.querySelector<SVGCircleElement>(`[data-water-bead="${idx}"]`);
        const pathEl = svg.querySelector<SVGPathElement>(wf.veinSelector);
        if (!bead || !pathEl) return;

        const totalLen = pathEl.getTotalLength();
        const proxy = { t: wf.startFrac };
        const placeBead = () => {
          const pt = pathEl.getPointAtLength(totalLen * proxy.t);
          bead.setAttribute("cx", pt.x.toFixed(1));
          bead.setAttribute("cy", pt.y.toFixed(1));
        };
        placeBead();
        gsap.set(bead, { opacity: 0 });

        const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.35, delay: wf.delay + 0.7 });
        tl.to(bead, { opacity: 0.95, duration: 0.25 })
          .to(
            proxy,
            {
              t: wf.endFrac,
              duration: wf.duration,
              ease: "power1.inOut",
              onUpdate: placeBead,
            },
            "<"
          )
          .to(bead, { opacity: 0, duration: 0.35 }, ">-0.35");

        createdTimelines.push(tl);
      });
    }, svg);

    ambientTlsRef.current = createdTimelines;

    if (paused) {
      createdTimelines.forEach((tl) => tl.pause());
    }

    return () => {
      ambientTlsRef.current = [];
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [replayKey]);

  const handleEnter = () => {
    setZooming(true);
    onMycoNote(
      "Zooming right through an open stoma! Hold onto your spores—we're entering the mesophyll.",
      "curious"
    );
    const delay = prefersReducedMotion() ? 120 : 620;
    window.setTimeout(() => {
      setZooming(false);
      onEnterLeaf();
    }, delay);
  };

  return (
    <div className="relative bg-[#0e261e] p-5 sm:p-7">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-botanical-sage/20 pb-5">
        <div>
          <p className="font-mono text-[0.72rem] tracking-[0.2em] text-botanical-sage uppercase">
            Stage 01 · Cinematic Threshold
          </p>
          <h3 className="mt-1.5 font-serif text-[clamp(2rem,1.5rem+1.8vw,3.1rem)] font-light leading-none text-botanical-cream">
            The Engine <span className="italic text-botanical-moss">of Life</span>
          </h3>
          <p className="mt-2 max-w-[52ch] text-[1rem] leading-relaxed text-botanical-moss/88">
            Follow sunlight into the smallest machinery that sustains the living world.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume leaf animation" : "Pause leaf animation"}
            className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 border border-botanical-sage/35 px-3 py-1.5 font-mono text-[0.7rem] tracking-[0.12em] text-botanical-moss uppercase transition-colors hover:border-botanical-cream hover:text-botanical-cream"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            <span>{paused ? "Play" : "Pause"}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setPaused(false);
              setReplayKey((k) => k + 1);
            }}
            aria-label="Replay leaf entrance animation"
            className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 border border-botanical-sage/35 px-3 py-1.5 font-mono text-[0.7rem] tracking-[0.12em] text-botanical-moss uppercase transition-colors hover:border-botanical-cream hover:text-botanical-cream"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay</span>
          </button>
        </div>
      </div>

      {/* Illustrated Living Leaf Stage */}
      <div className="relative mt-5 overflow-hidden border border-botanical-sage/20 bg-[radial-gradient(ellipse_at_28%_18%,rgba(139,167,122,0.22),transparent_60%),linear-gradient(165deg,#123327_0%,#0b2019_100%)]">
        <svg
          ref={stageRef}
          viewBox="0 0 760 400"
          className={`block h-auto w-full transition-transform duration-700 ease-in-out ${
            zooming ? "scale-[2.35] origin-[62%_64%]" : "scale-100"
          }`}
          role="img"
          aria-label="Animated botanical illustration of a green leaf soaking in CO2, transporting water along curved xylem veins, and forming and releasing O2 bubbles"
        >
          <defs>
            <linearGradient id="leafBladeGrad" x1="15%" y1="80%" x2="88%" y2="15%">
              <stop offset="0%" stopColor="#1f533d" />
              <stop offset="48%" stopColor="#3c734f" />
              <stop offset="100%" stopColor="#699465" />
            </linearGradient>
            <linearGradient id="sunRayGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f3f2e7" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#d5e0c8" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="stomaPortalGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f3f2e7" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#8ba77a" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle botanical grid rings */}
          <circle cx="390" cy="215" r="158" stroke="#8ba77a" strokeOpacity="0.1" strokeWidth="1" fill="none" />
          <circle cx="390" cy="215" r="222" stroke="#8ba77a" strokeOpacity="0.06" strokeWidth="1" fill="none" />

          {/* Sweeping Sunlight Rays */}
          {SUN_RAYS.map((r, idx) => (
            <polygon
              key={idx}
              data-sun-ray
              points={`${r.x1},${r.y1} ${r.x1 + 52},${r.y1} ${r.x2 + 65},${r.y2} ${r.x2 - 20},${r.y2}`}
              fill="url(#sunRayGrad)"
              opacity="0.28"
            />
          ))}

          {/* Petiole & Floating Leaf Blade */}
          <g data-leaf-blade>
            {/* Petiole stem */}
            <path
              d="M90,322 Q132,306 168,288"
              stroke="#477653"
              strokeWidth="9"
              strokeLinecap="round"
              fill="none"
            />
            {/* Main leaf lamina */}
            <path
              d="M162,288 C178,162 292,82 475,78 C538,77 586,98 616,112 C602,190 546,294 402,324 C298,346 218,326 162,288 Z"
              fill="url(#leafBladeGrad)"
              stroke="#d5e0c8"
              strokeOpacity="0.48"
              strokeWidth="1.6"
            />

            {/* Midrib & Lateral Illuminating Veins */}
            <path
              data-leaf-vein
              data-vein-midrib
              d="M162,288 Q325,232 598,122"
              stroke="#f3f2e7"
              strokeOpacity="0.9"
              strokeWidth="3.2"
              strokeLinecap="round"
              fill="none"
            />
            <path
              data-leaf-vein
              data-vein-upper
              d="M236,262 Q272,202 332,148"
              stroke="#d5e0c8"
              strokeOpacity="0.78"
              strokeWidth="1.8"
              strokeLinecap="round"
              fill="none"
            />
            <path
              data-leaf-vein
              data-vein-lower
              d="M254,256 Q315,274 378,286"
              stroke="#d5e0c8"
              strokeOpacity="0.72"
              strokeWidth="1.7"
              strokeLinecap="round"
              fill="none"
            />
            <path
              data-leaf-vein
              d="M328,232 Q368,172 440,122"
              stroke="#d5e0c8"
              strokeOpacity="0.78"
              strokeWidth="1.75"
              strokeLinecap="round"
              fill="none"
            />
            <path
              data-leaf-vein
              d="M352,223 Q418,242 478,246"
              stroke="#d5e0c8"
              strokeOpacity="0.7"
              strokeWidth="1.6"
              strokeLinecap="round"
              fill="none"
            />
            <path
              data-leaf-vein
              d="M428,195 Q468,148 532,118"
              stroke="#d5e0c8"
              strokeOpacity="0.72"
              strokeWidth="1.45"
              strokeLinecap="round"
              fill="none"
            />
            <path
              data-leaf-vein
              d="M452,184 Q502,196 544,196"
              stroke="#d5e0c8"
              strokeOpacity="0.65"
              strokeWidth="1.35"
              strokeLinecap="round"
              fill="none"
            />

            {/* Highlighted Stoma Entry Target */}
            <g transform="translate(470, 255)">
              <circle r="24" fill="url(#stomaPortalGlow)" />
              <ellipse cx="0" cy="0" rx="13" ry="8" fill="#102d23" stroke="#f3f2e7" strokeWidth="1.4" />
              <ellipse cx="0" cy="0" rx="5.5" ry="2.8" fill="#d5e0c8" fillOpacity="0.88" />
              <text
                x="0"
                y="34"
                textAnchor="middle"
                fill="#f3f2e7"
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
                letterSpacing="1.2"
              >
                STOMA PORTAL
              </text>
            </g>
          </g>

          {/* Traveling Water Droplets hugging exact vein curves */}
          {WATER_FLOW_PATHS.map((_, i) => (
            <circle
              key={`w-${i}`}
              data-water-bead={i}
              cx="162"
              cy="288"
              r="4.2"
              fill="#a8d4e8"
              stroke="#f3f2e7"
              strokeWidth="0.9"
              opacity="0.85"
            />
          ))}

          {/* Subtle inward intake guide trails from air into leaf for CO₂ */}
          {CO2_FLOWS.map((flow, i) => (
            <line
              key={`ct-${i}`}
              x1={flow.startX}
              y1={flow.startY}
              x2={flow.targetX}
              y2={flow.targetY}
              stroke="#d5e0c8"
              strokeOpacity="0.2"
              strokeWidth="1.2"
              strokeDasharray="3 5"
            />
          ))}

          {/* Absorption ripples on leaf where CO₂ molecules soak in */}
          {CO2_FLOWS.map((flow, i) => (
            <circle
              key={`cr-${i}`}
              data-co2-ring={i}
              cx={flow.targetX}
              cy={flow.targetY}
              r="11"
              fill="none"
              stroke="#d5e0c8"
              strokeWidth="1.5"
              opacity="0"
            />
          ))}

          {/* Formation halos on leaf where O₂ bubbles condense */}
          {O2_FLOWS.map((flow, i) => (
            <circle
              key={`or-${i}`}
              data-o2-ring={i}
              cx={flow.originX}
              cy={flow.originY}
              r="10"
              fill="#d5e0c8"
              fillOpacity="0.18"
              stroke="#f3f2e7"
              strokeWidth="1.4"
              opacity="0"
            />
          ))}

          {/* CO₂ molecules drifting from surrounding air & soaking smoothly into the leaf */}
          {CO2_FLOWS.map((flow, i) => (
            <g key={`co2-${i}`} transform={`translate(${flow.startX}, ${flow.startY})`}>
              <g data-co2-pos={i}>
                <g data-co2-scale={i}>
                  <circle r="13.5" fill="#194735" stroke="#d5e0c8" strokeWidth="1.2" />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="#f3f2e7"
                    fontSize="8.8"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    CO₂
                  </text>
                </g>
              </g>
            </g>
          ))}

          {/* O₂ molecules forming on the leaf surface then drifting outward */}
          {O2_FLOWS.map((flow, i) => (
            <g key={`o2-${i}`} transform={`translate(${flow.originX}, ${flow.originY})`}>
              <g data-o2-pos={i}>
                <g data-o2-scale={i}>
                  <circle r="12" fill="#d5e0c8" fillOpacity="0.94" stroke="#102d23" strokeWidth="1.1" />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="#102d23"
                    fontSize="9"
                    fontWeight="600"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    O₂
                  </text>
                </g>
              </g>
            </g>
          ))}

          {/* Editorial Input/Output Labels */}
          <g data-gas-chip transform="translate(46, 56)">
            <rect width="142" height="32" fill="#102d23" fillOpacity="0.88" stroke="#8ba77a" strokeOpacity="0.45" />
            <text x="12" y="20" fill="#f3f2e7" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" letterSpacing="1">
              ☀ PHOTONS (LIGHT)
            </text>
          </g>

          <g data-gas-chip transform="translate(46, 338)">
            <rect width="182" height="32" fill="#102d23" fillOpacity="0.88" stroke="#a8d4e8" strokeOpacity="0.55" />
            <text x="12" y="20" fill="#d5eaf5" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" letterSpacing="1">
              H₂O FROM XYLEM VEINS
            </text>
          </g>

          <g data-gas-chip transform="translate(562, 326)">
            <rect width="158" height="44" fill="#102d23" fillOpacity="0.88" stroke="#8ba77a" strokeOpacity="0.45" />
            <text x="12" y="18" fill="#d5e0c8" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" letterSpacing="1">
              CO₂ SOAKS IN · O₂ OUT
            </text>
            <text x="12" y="34" fill="#8ba77a" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
              + H₂O VAPOR
            </text>
          </g>
        </svg>

        {/* Bottom CTA overlay bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-botanical-sage/20 bg-botanical-forest/95 px-5 py-4">
          <p className="max-w-[52ch] font-mono text-[0.74rem] tracking-[0.06em] text-botanical-moss/90">
            6 CO₂ + 6 H₂O + light energy → C₆H₁₂O₆ (summary) + 6 O₂
            <span className="ml-2 text-botanical-sage/85">· Multi-step pathway</span>
          </p>

          <button
            type="button"
            onClick={handleEnter}
            className="group inline-flex min-h-11 cursor-pointer items-center gap-2.5 border border-botanical-cream bg-botanical-cream px-5 py-2.5 font-mono text-[0.75rem] font-medium tracking-[0.16em] text-botanical-forest uppercase transition-colors hover:bg-botanical-moss"
          >
            <span>Enter the Leaf</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </div>
  );
}
