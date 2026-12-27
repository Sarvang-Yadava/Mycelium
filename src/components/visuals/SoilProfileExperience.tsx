"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Pause, Play, RotateCcw, Wind } from "lucide-react";
import {
  MASTER_HORIZONS,
  type HorizonCode,
  type SoilProfileHorizon,
} from "@/data/soilProfile";
import { ContentTag } from "@/components/ui/ContentTag";
import { prefersReducedMotion } from "@/lib/gsap";

export type SoilPhase = "idle" | "forming" | "roots" | "wind" | "ready";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vrot: number;
  color: string;
  targetY: number;
  settled: boolean;
}

interface DustMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  kind: "creep" | "saltation" | "suspension";
  alpha: number;
  phase: number;
}

interface SoilProfileExperienceProps {
  selectedHorizonCode: HorizonCode | null;
  onSelectHorizon: (horizon: SoilProfileHorizon) => void;
  onPhaseChange?: (phase: SoilPhase) => void;
}

const CANVAS_W = 860;
const CANVAS_H = 440;
/** Bare middle zone (where there are NO plants) — 36% to 66% of width */
const BARE_LEFT_PX = CANVAS_W * 0.36;
const BARE_RIGHT_PX = CANVAS_W * 0.66;

const HORIZON_FRAMES = MASTER_HORIZONS.reduce<
  Array<SoilProfileHorizon & { topPct: number }>
>((acc, h) => {
  const prevTop =
    acc.length > 0
      ? acc[acc.length - 1].topPct + acc[acc.length - 1].heightPct
      : 0;
  acc.push({ ...h, topPct: prevTop });
  return acc;
}, []);

function seeded(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

function buildFallingParticles(): Particle[] {
  const colors = ["#355234", "#4f3d2b", "#8a8272", "#916947", "#6f5b43", "#b4ac9a"];
  const list: Particle[] = [];
  for (let i = 0; i < 88; i += 1) {
    const r = seeded(i + 1);
    const r2 = seeded(i + 41);
    const r3 = seeded(i + 89);
    list.push({
      x: 16 + r3 * (CANVAS_W - 32),
      y: -14 - seeded(i + 131) * 140,
      vx: (seeded(i + 17) - 0.5) * 0.4,
      vy: 2.2 + r * 2.4,
      size: 2.4 + r * 3.8,
      rot: r2 * Math.PI,
      vrot: (r3 - 0.5) * 0.06,
      color: colors[i % colors.length],
      targetY: 22 + r2 * (CANVAS_H - 36),
      settled: false,
    });
  }
  return list;
}

function buildWindDust(): DustMote[] {
  const list: DustMote[] = [];
  for (let i = 0; i < 52; i += 1) {
    const r = seeded(i + 211);
    const r2 = seeded(i + 307);
    const kind: DustMote["kind"] =
      i % 5 === 0 ? "suspension" : i % 3 === 0 ? "creep" : "saltation";
    list.push({
      // Originate specifically from the exposed BARE patch (no plants)!
      x: BARE_LEFT_PX + r * (BARE_RIGHT_PX - BARE_LEFT_PX),
      y: kind === "suspension" ? 4 - r2 * 26 : 12 + r2 * 10,
      vx:
        kind === "suspension"
          ? 2.9 + r * 2.1
          : kind === "saltation"
            ? 2.0 + r * 1.5
            : 1.15 + r * 0.7,
      vy: 0,
      size: kind === "creep" ? 3.0 + r * 1.4 : kind === "saltation" ? 2.1 + r : 1.5 + r,
      kind,
      alpha: kind === "suspension" ? 0.65 : 0.88,
      phase: r2 * Math.PI * 2,
    });
  }
  return list;
}

/** Vegetated blade X positions leaving a clear exposed BARE zone between 36% and 66% */
const LEFT_GRASS_X = [28, 52, 76, 102, 130, 158, 186, 214, 244, 272, 298];
const RIGHT_GRASS_X = [574, 602, 630, 658, 686, 714, 742, 770, 798, 826];

export function SoilProfileExperience({
  selectedHorizonCode,
  onSelectHorizon,
  onPhaseChange,
}: SoilProfileExperienceProps) {
  const [phase, setPhase] = useState<SoilPhase>("idle");
  const [paused, setPaused] = useState(false);
  /** 0 = untouched dark O layer everywhere, 1 = bare middle patch visibly eroded/exposed */
  const [bareErosion, setBareErosion] = useState(0);
  const [runKey, setRunKey] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(false);
  const phaseRef = useRef<SoilPhase>("idle");
  const rootDrawRef = useRef<SVGGElement>(null);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    phaseRef.current = phase;
    onPhaseChange?.(phase);
  }, [phase, onPhaseChange]);

  const startSequence = useCallback(() => {
    if (prefersReducedMotion()) {
      setBareErosion(1);
      setPhase("ready");
      return;
    }
    setPaused(false);
    setBareErosion(0);
    setPhase("forming");
    setRunKey((k) => k + 1);
  }, []);

  const resetExperience = useCallback(() => {
    setPaused(false);
    setBareErosion(0);
    setRunKey(0);
    setPhase("idle");
    const canvas = canvasRef.current;
    canvas?.getContext("2d")?.clearRect(0, 0, CANVAS_W, CANVAS_H);
  }, []);

  // Ultra-smooth single-loop free-flowing animation (~5.4s total, zero lag at finish).
  // Runs purely off [runKey] so advancing stages never resets elapsed time.
  useEffect(() => {
    if (runKey === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const falling = buildFallingParticles();
    const dust = buildWindDust();
    let elapsed = 0;
    let lastTs = performance.now();
    let lastErosionEmit = 0;
    let rafId = 0;

    const tick = (now: number) => {
      const dt = Math.min(now - lastTs, 40);
      lastTs = now;

      if (!pausedRef.current) {
        elapsed += dt;
      }

      ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

      // Free-flowing overlapping timeline (zero abrupt stalls):
      // 0 – 2000ms: smooth gravity deposition
      // 1400 – 3300ms: roots grow fluidly downward (overlaps smoothly!)
      // 2700 – 5400ms: gentle wind sweeps bare middle zone, physically changing its top layer
      // 5400ms+: settles cleanly into ready state with eroded bare surface preserved!
      if (elapsed >= 5400) {
        setBareErosion(1);
        setPhase("ready");
        ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
        return;
      } else if (elapsed >= 2700 && phaseRef.current !== "wind") {
        setPhase("wind");
      } else if (elapsed >= 1400 && elapsed < 2700 && phaseRef.current !== "roots") {
        setPhase("roots");
      }

      // 1. Falling particles (gentle fade out as they settle into strata)
      if (elapsed < 2750) {
        const fade = elapsed > 1950 ? Math.max(0, 1 - (elapsed - 1950) / 800) : 1;
        ctx.save();
        ctx.globalAlpha = fade;
        for (const p of falling) {
          if (!pausedRef.current && !p.settled) {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.06;
            p.rot += p.vrot;
            if (p.y >= p.targetY) {
              p.y = p.targetY;
              p.settled = true;
            }
          }
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.85);
          ctx.restore();
        }
        ctx.restore();
      }

      // 2. Wind streamlines + loose topsoil detaching strictly from the BARE middle patch
      if (elapsed >= 2600) {
        const windT = Math.min(1, (elapsed - 2600) / 2800);
        const envelope = Math.sin(windT * Math.PI);

        // Update bare-patch surface loss smoothly (~15 updates/sec max so React stays silky!)
        if (elapsed - lastErosionEmit > 70) {
          lastErosionEmit = elapsed;
          setBareErosion(Math.min(1, windT * 1.15));
        }

        // Flowing wind ribbons sweeping left → right across the surface
        ctx.save();
        ctx.strokeStyle = `rgba(220, 232, 208, ${0.42 * envelope})`;
        ctx.lineWidth = 1.4;
        ctx.lineCap = "round";
        for (let line = 0; line < 5; line += 1) {
          const ly = 8 + line * 11;
          const ox = ((elapsed * (0.28 + line * 0.05)) % (CANVAS_W + 220)) - 110;
          ctx.beginPath();
          ctx.moveTo(ox - 80, ly);
          ctx.quadraticCurveTo(ox, ly - 5 + (line % 2) * 8, ox + 100, ly);
          ctx.stroke();
        }
        ctx.restore();

        // Topsoil crumbs lifting strictly from the plant-free middle zone and drifting right
        for (const m of dust) {
          if (!pausedRef.current) {
            m.x += m.vx * (dt / 16);
            if (m.kind === "saltation") {
              m.y = 14 - Math.abs(Math.sin(m.x * 0.036 + m.phase)) * 18;
            } else if (m.kind === "suspension") {
              m.y -= 0.14;
            }
            if (m.x > CANVAS_W + 20) {
              m.x = BARE_LEFT_PX + (m.phase / (Math.PI * 2)) * (BARE_RIGHT_PX - BARE_LEFT_PX) * 0.6;
              m.y = m.kind === "suspension" ? 10 : 16;
            }
          }
          ctx.save();
          ctx.globalAlpha = m.alpha * Math.min(1, envelope * 1.5);
          ctx.fillStyle =
            m.kind === "suspension"
              ? "#d5c7af"
              : m.kind === "saltation"
                ? "#9c7c5c"
                : "#634c36";
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [runKey]);

  const showHorizons = phase !== "idle";
  // Horizons become clickable IMMEDIATELY once revealed — zero frustrating lock!
  const canClickHorizons = phase !== "idle";
  const showRoots = phase !== "idle";

  return (
    <div className="border border-botanical-sage/24 bg-botanical-forest/55 p-5 sm:p-7">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-botanical-sage/18 pb-5">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2.5">
            <ContentTag type="EXPERIMENT" tone="dark" />
            <span className="font-mono text-[0.75rem] tracking-[0.16em] text-botanical-sage uppercase">
              Interactive Pedology
            </span>
          </div>
          <h3 className="text-section-title font-serif font-light text-botanical-cream">
            Explore the Soil Profile
          </h3>
          <p className="mt-1.5 max-w-[56ch] text-[0.98rem] leading-relaxed text-botanical-moss/88">
            {phase === "idle"
              ? "Explore the soil beneath your feet. Reveal the profile to watch particles settle, roots thread through every layer, and wind carve the plant-free bare patch."
              : phase === "forming"
                ? "Settling — mineral grains and organic litter accumulate under gravity. You can click any horizon right away!"
                : phase === "roots"
                  ? "Rooting — primary and lateral roots grow continuously through every layer without vanishing."
                  : phase === "wind"
                    ? "Wind testing — watch the bare center patch (no plants) lose its dark surface litter while vegetated sides stay intact!"
                    : "Complete — notice the eroded bare center topsoil compared with the protected vegetated sides. Click any layer (O–R) to ask Myco!"}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(phase === "forming" || phase === "roots" || phase === "wind") && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 border border-botanical-sage/35 px-3.5 py-1.5 font-mono text-[0.7rem] tracking-[0.12em] text-botanical-cream uppercase transition-colors hover:border-botanical-cream"
            >
              {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              <span>{paused ? "Resume" : "Pause"}</span>
            </button>
          )}

          {phase !== "idle" && (
            <>
              <button
                type="button"
                onClick={startSequence}
                className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 border border-botanical-sage/35 px-3.5 py-1.5 font-mono text-[0.7rem] tracking-[0.12em] text-botanical-cream uppercase transition-colors hover:border-botanical-moss hover:bg-botanical-canopy/60"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Replay</span>
              </button>
              <button
                type="button"
                onClick={resetExperience}
                className="inline-flex min-h-9 cursor-pointer items-center border border-botanical-sage/20 px-3 py-1.5 font-mono text-[0.7rem] tracking-[0.12em] text-botanical-moss/85 uppercase transition-colors hover:border-botanical-sage hover:text-botanical-cream"
              >
                Reset
              </button>
            </>
          )}
        </div>
      </div>

      {/* Main Interactive Cross-Section Frame */}
      <div className="relative mt-6 overflow-hidden border border-botanical-sage/25 bg-[linear-gradient(180deg,#16382b_0%,#112a20_18%,#1b1915_100%)]">
        {/* Sky & Ground Surface Strip with Vegetated Sides + Bare Exposed Center */}
        <div className="relative h-16 w-full bg-[linear-gradient(180deg,#1b4635_0%,#133326_100%)]">
          <svg
            aria-hidden="true"
            viewBox="0 0 860 64"
            preserveAspectRatio="none"
            className="absolute inset-x-0 bottom-0 h-14 w-full"
            fill="none"
          >
            {/* Left vegetated bank (protected!) */}
            {LEFT_GRASS_X.map((x, idx) => (
              <path
                key={`lg-${x}`}
                d={`M${x},64 C${x - 4},42 ${x + (phase === "wind" ? 12 : idx % 2 === 0 ? -8 : 8)},28 ${x + (phase === "wind" ? 18 : idx % 2 === 0 ? -10 : 10)},${18 + (idx % 3) * 7}`}
                stroke={idx % 2 === 0 ? "#8ba77a" : "#4f7e58"}
                strokeWidth="1.9"
                strokeLinecap="round"
                className="transition-all duration-500"
              />
            ))}

            {/* Right vegetated bank (protected!) */}
            {RIGHT_GRASS_X.map((x, idx) => (
              <path
                key={`rg-${x}`}
                d={`M${x},64 C${x - 4},42 ${x + (phase === "wind" ? 12 : idx % 2 === 0 ? -8 : 8)},28 ${x + (phase === "wind" ? 18 : idx % 2 === 0 ? -10 : 10)},${18 + (idx % 3) * 7}`}
                stroke={idx % 2 === 0 ? "#8ba77a" : "#4f7e58"}
                strokeWidth="1.9"
                strokeLinecap="round"
                className="transition-all duration-500"
              />
            ))}

            {/* Exposed bare middle zone callout ticks */}
            <line
              x1={BARE_LEFT_PX}
              y1="62"
              x2={BARE_RIGHT_PX}
              y2="62"
              stroke={bareErosion > 0.2 ? "#d6a97b" : "#9db09a"}
              strokeWidth="2"
              strokeDasharray="4 4"
            />
          </svg>

          <div className="pointer-events-none absolute top-2 inset-x-3 flex items-center justify-between gap-2 font-mono text-[0.65rem] tracking-[0.1em] text-botanical-moss uppercase sm:top-2.5 sm:inset-x-4 sm:text-[0.7rem]">
            <span className="whitespace-nowrap">Ground · 0 cm</span>
            <span className="hidden text-[#e6cca4] sm:inline">
              {bareErosion > 0.25
                ? "Bare center eroded"
                : "Bare center (no plants)"}
            </span>
            {phase === "wind" && (
              <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[#e8d5ab]">
                <Wind className="h-3 w-3" />
                Wind active
              </span>
            )}
          </div>
        </div>

        {/* Stacked Soil Horizons Area */}
        <div className="relative h-[390px] w-full sm:h-[420px]">
          {/* LAYER 1 (z-0): Colored organic horizon bands & mineral textures */}
          {HORIZON_FRAMES.map((h, idx) => {
            const isSelected = selectedHorizonCode === h.code;
            const isTopO = h.code === "O";
            const isTopA = h.code === "A";

            return (
              <div
                key={`bg-${h.code}`}
                style={{
                  top: `${h.topPct}%`,
                  height: `${h.heightPct}%`,
                  background: `linear-gradient(180deg, ${h.baseColor} 0%, ${h.accentColor}44 100%), ${h.baseColor}`,
                  opacity: phase === "idle" ? (idx <= 1 ? 0.65 : 0.3) : showHorizons ? 1 : 0.4,
                  transition: `opacity 0.55s ease ${phase === "forming" ? idx * 0.14 : 0}s, filter 0.25s ease`,
                }}
                className={`absolute inset-x-0 border-t border-black/25 ${
                  isSelected ? "brightness-120 ring-2 ring-inset ring-botanical-cream/90" : ""
                }`}
              >
                {/* Organic mineral grain textures */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 860 90"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
                  fill="none"
                >
                  {isTopO &&
                    [40, 120, 210, 280, 600, 670, 740, 810].map((x, i) => (
                      <ellipse
                        key={x}
                        cx={x}
                        cy={24 + (i % 3) * 18}
                        rx={16 + (i % 3) * 6}
                        ry={3.5}
                        transform={`rotate(${i % 2 === 0 ? -8 : 10} ${x} 36)`}
                        fill="#6b8459"
                      />
                    ))}
                  {isTopA &&
                    [30, 88, 152, 224, 290, 376, 444, 512, 594, 672, 742, 810].map((x, i) => (
                      <circle
                        key={x}
                        cx={x}
                        cy={18 + (i % 4) * 17}
                        r={2.2 + (i % 3) * 1.4}
                        fill={i % 2 === 0 ? "#8a7257" : "#241b13"}
                      />
                    ))}
                  {h.code === "E" &&
                    [28, 76, 128, 184, 240, 304, 368, 430, 496, 560, 624, 688, 756, 822].map((x, i) => (
                      <circle
                        key={x}
                        cx={x}
                        cy={22 + (i % 3) * 22}
                        r={1.6 + (i % 2) * 1.1}
                        fill="#dcd6c8"
                      />
                    ))}
                  {h.code === "B" &&
                    [60, 190, 340, 490, 640, 770].map((x, i) => (
                      <rect
                        key={x}
                        x={x}
                        y={16 + (i % 2) * 22}
                        width="56"
                        height="24"
                        rx="4"
                        fill={i % 2 === 0 ? "#9b724b" : "#4a3423"}
                        fillOpacity="0.45"
                      />
                    ))}
                  {h.code === "C" &&
                    [52, 164, 292, 412, 548, 676, 782].map((x, i) => (
                      <polygon
                        key={x}
                        points={`${x},${18 + (i % 2) * 14} ${x + 34},${10 + (i % 3) * 10} ${x + 48},${48 + (i % 2) * 14} ${x + 12},${58 + (i % 3) * 8}`}
                        fill={i % 2 === 0 ? "#8a8275" : "#4b453b"}
                        fillOpacity="0.58"
                      />
                    ))}
                  {h.code === "R" && (
                    <path
                      d="M0,26 L180,32 L340,20 L520,38 L710,24 L860,34 M190,32 L172,90 M540,38 L564,90"
                      stroke="#222423"
                      strokeWidth="2.4"
                    />
                  )}
                </svg>

                {/* Visible physical top-layer erosion change right where there are NO plants (36%–66%)! */}
                {isTopO && bareErosion > 0.02 && (
                  <div
                    aria-hidden="true"
                    style={{
                      left: "36%",
                      width: "30%",
                      height: `${Math.min(100, bareErosion * 100)}%`,
                      background:
                        "linear-gradient(180deg, #16382b 0%, #6d533a 42%, #8e6d4e 100%)",
                      clipPath:
                        "polygon(0% 0%, 100% 0%, 98% 92%, 72% 100%, 44% 88%, 18% 98%, 2% 84%)",
                    }}
                    className="pointer-events-none absolute top-0 transition-all duration-150"
                  />
                )}

                {isTopA && bareErosion > 0.55 && (
                  <div
                    aria-hidden="true"
                    style={{
                      left: "37%",
                      width: "28%",
                      height: `${Math.min(34, (bareErosion - 0.55) * 76)}%`,
                      background: "linear-gradient(180deg, #9a7c5a 0%, #5c4631 100%)",
                      opacity: 0.78,
                    }}
                    className="pointer-events-none absolute top-0 transition-all duration-150"
                  />
                )}
              </div>
            );
          })}

          {/* LAYER 2 (z-10): Continuous Organic Roots — ALWAYS visible above ALL horizons (never disappears on click!) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 860 420"
            preserveAspectRatio="none"
            style={{
              opacity: showRoots ? 0.9 : 0.25,
              transition: "opacity 0.6s ease",
            }}
            className="pointer-events-none absolute inset-0 z-10 h-full w-full"
            fill="none"
          >
            <g ref={rootDrawRef}>
              {/* Left vegetated bank deep root system */}
              <path
                d="M158,0 C152,48 176,94 148,156 C126,204 150,256 132,306"
                stroke="#f0e6d2"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M158,42 C112,68 74,98 44,132 M156,88 C204,114 244,136 278,168 M146,160 C106,184 78,204 54,230 M144,218 C186,238 220,254 248,274"
                stroke="#dccfb4"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M92,0 C88,36 102,68 82,110 M242,0 C248,42 232,82 254,126"
                stroke="#e5dac2"
                strokeWidth="1.9"
                strokeLinecap="round"
              />

              {/* Right vegetated bank deep root system */}
              <path
                d="M686,0 C680,54 708,108 678,176 C654,232 676,274 662,318"
                stroke="#f0e6d2"
                strokeWidth="2.9"
                strokeLinecap="round"
              />
              <path
                d="M686,52 C636,78 594,106 558,136 M688,104 C738,128 776,154 812,188 M676,182 C628,208 592,226 566,252"
                stroke="#dccfb4"
                strokeWidth="1.45"
                strokeLinecap="round"
              />
              <path
                d="M618,0 C614,34 628,68 608,112 M768,0 C774,40 758,76 778,122"
                stroke="#e5dac2"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </g>
          </svg>

          {/* LAYER 3 (z-20): Clickable Transparent Horizon Hit Buttons + Crisp Labels */}
          {HORIZON_FRAMES.map((h) => {
            const isSelected = selectedHorizonCode === h.code;
            return (
              <motion.button
                key={`btn-${h.code}`}
                type="button"
                disabled={!canClickHorizons}
                onClick={() => onSelectHorizon(h)}
                aria-pressed={isSelected}
                aria-label={`${h.name} (${h.typicalDepth})`}
                whileHover={canClickHorizons ? { x: 2 } : undefined}
                transition={{ duration: 0.16 }}
                style={{
                  top: `${h.topPct}%`,
                  height: `${h.heightPct}%`,
                }}
                className={`group absolute inset-x-0 z-20 flex w-full items-center justify-between bg-transparent px-4 text-left sm:px-6 ${
                  canClickHorizons
                    ? "cursor-pointer hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-botanical-cream"
                    : "cursor-default"
                } ${isSelected ? "bg-white/[0.09]" : ""}`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center border font-mono text-[0.72rem] font-medium transition-colors ${
                      isSelected
                        ? "border-botanical-cream bg-botanical-cream text-botanical-forest"
                        : "border-botanical-cream/55 bg-black/35 text-botanical-cream"
                    }`}
                  >
                    {h.code}
                  </span>
                  <div className="rounded bg-black/22 px-2 py-0.5 backdrop-blur-[1px]">
                    <span className="font-serif text-[1.1rem] leading-none text-botanical-cream sm:text-[1.22rem]">
                      {h.name.replace(/^[A-Z] Horizon — /, "")}
                    </span>
                    <span className="ml-2 hidden font-mono text-[0.68rem] tracking-[0.12em] text-botanical-cream/85 uppercase sm:inline">
                      {h.typicalDepth}
                    </span>
                  </div>
                </div>

                {canClickHorizons && (
                  <span className="hidden rounded bg-black/25 px-2 py-0.5 font-mono text-[0.68rem] tracking-[0.14em] text-botanical-cream/90 uppercase sm:inline">
                    {isSelected ? "Inspecting" : "Inspect"}
                  </span>
                )}
              </motion.button>
            );
          })}

          {/* Idle Overlay CTA */}
          {phase === "idle" && (
            <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-botanical-forest/42 px-5 text-center backdrop-blur-[1px]">
              <p className="font-serif text-2xl font-light text-botanical-cream sm:text-3xl">
                Explore the soil beneath your feet.
              </p>
              <button
                type="button"
                onClick={startSequence}
                className="mt-5 inline-flex min-h-11 cursor-pointer items-center gap-2.5 bg-botanical-cream px-6 py-2.5 font-mono text-[0.75rem] tracking-[0.16em] text-botanical-forest uppercase shadow-lg transition-colors hover:bg-botanical-moss"
              >
                <Play className="h-3.5 w-3.5" strokeWidth={1.8} />
                <span>Reveal the soil profile</span>
              </button>
            </div>
          )}
        </div>

        {/* Dedicated Particle & Wind Canvas (strictly pointer-events-none!) */}
        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 h-full w-full"
        />
      </div>

      {/* Scientific accuracy disclaimer & wind erosion note */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <p className="text-[0.875rem] leading-relaxed text-botanical-moss/88">
          <strong className="font-semibold text-botanical-cream">
            Horizon variation:{" "}
          </strong>
          Not every soil profile contains all six master horizons (O, A, E, B, C,
          R). Desert soils, young floodplains, or tilled fields frequently lack
          distinct O or E layers.
        </p>
        <p className="text-[0.875rem] leading-relaxed text-botanical-moss/88">
          <strong className="font-semibold text-botanical-cream">
            {bareErosion > 0.25 ? "Observed bare-patch loss: " : "Erosion note: "}
          </strong>
          Where there are no plants anchoring the center patch, gentle wind
          detaches loose dry topsoil particles (creep, saltation, suspension)
          and exposes lighter soil beneath. Vegetated banks stay intact.
        </p>
      </div>
    </div>
  );
}
