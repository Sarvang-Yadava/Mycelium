"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Wind } from "lucide-react";
import { ContentTag } from "@/components/ui/ContentTag";
import { prefersReducedMotion } from "@/lib/gsap";

interface WindErosionLabProps {
  onReactMyco?: (line: string) => void;
}

interface Grain {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  kind: "creep" | "saltation" | "suspension";
  side: "exposed" | "protected";
  color: string;
  alpha: number;
}

const W = 820;
const H = 290;
const COLS = 44;
const BASE_SURFACE_Y = 128;

/**
 * Side-by-side comparative qualitative Wind Erosion Lab.
 * Maintains live per-column surface heightmaps so wind physically removes,
 * lowers, and transports exposed topsoil away while vegetation protects the soil.
 */
export function WindErosionLab({ onReactMyco }: WindErosionLabProps) {
  const [running, setRunning] = useState(true);
  const [windSpeed, setWindSpeed] = useState(65);
  const [vegCover, setVegCover] = useState(85);
  const [lossPct, setLossPct] = useState({ exposed: 0, protected: 0 });
  const [resetKey, setResetKey] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const runningRef = useRef(true);
  const windRef = useRef(65);
  const vegRef = useRef(85);

  useEffect(() => {
    runningRef.current = running;
  }, [running]);
  useEffect(() => {
    windRef.current = windSpeed;
  }, [windSpeed]);
  useEffect(() => {
    vegRef.current = vegCover;
  }, [vegCover]);

  const handleReset = useCallback(() => {
    setLossPct({ exposed: 0, protected: 0 });
    setRunning(true);
    setResetKey((k) => k + 1);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const exposedDepth = new Float32Array(COLS); // eroded depth in px (0 -> max 52)
    const protectedDepth = new Float32Array(COLS);
    const grains: Grain[] = [];
    let frame = 0;
    let rafId = 0;
    let lastMetricTs = 0;
    const reduced = prefersReducedMotion();

    const halfW = W / 2 - 14;
    const rightStart = W / 2 + 14;
    const colW = halfW / COLS;

    const spawnGrain = (side: "exposed" | "protected", xStart: number, surfY: number, windFactor: number) => {
      if (grains.length > 150) return;
      const roll = Math.random();
      const kind: Grain["kind"] =
        roll < 0.25 ? "creep" : roll < 0.72 ? "saltation" : "suspension";
      grains.push({
        x: xStart,
        y: surfY - 2,
        vx: (kind === "suspension" ? 3.1 : kind === "saltation" ? 2.1 : 1.0) * (0.55 + windFactor * 1.15),
        vy: kind === "suspension" ? -0.55 - Math.random() * 0.7 : kind === "saltation" ? -1.4 - Math.random() * 1.3 : 0,
        size: kind === "creep" ? 3.2 : kind === "saltation" ? 2.2 : 1.6,
        kind,
        side,
        color: side === "exposed" ? (kind === "suspension" ? "#cbb89d" : "#785d44") : "#8b745c",
        alpha: kind === "suspension" ? 0.6 : 0.92,
      });
    };

    const drawSide = (
      x0: number,
      heights: Float32Array,
      isProtected: boolean,
      t: number,
      windFactor: number
    ) => {
      // Subsoil deep stable strata beneath topsoil
      ctx.save();
      ctx.beginPath();
      ctx.rect(x0, BASE_SURFACE_Y + 54, halfW, H - (BASE_SURFACE_Y + 54));
      ctx.fillStyle = "#3f2e20";
      ctx.fill();

      // Subtle subsoil cobbles / stable horizon flecks
      ctx.fillStyle = "#5c432f";
      for (let i = 0; i < 12; i += 1) {
        ctx.fillRect(x0 + 18 + (i * 31) % (halfW - 36), BASE_SURFACE_Y + 66 + (i % 3) * 26, 18, 8);
      }

      // Dynamic erodible topsoil polygon driven by live heights array!
      ctx.beginPath();
      ctx.moveTo(x0, H);
      for (let i = 0; i < COLS; i += 1) {
        const px = x0 + i * colW + colW / 2;
        const py = BASE_SURFACE_Y + heights[i];
        ctx.lineTo(px, py);
      }
      ctx.lineTo(x0 + halfW, BASE_SURFACE_Y + heights[COLS - 1]);
      ctx.lineTo(x0 + halfW, H);
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, BASE_SURFACE_Y, 0, BASE_SURFACE_Y + 62);
      grad.addColorStop(0, isProtected ? "#3d3324" : "#6c523b");
      grad.addColorStop(0.75, "#4a3827");
      grad.addColorStop(1, "#3f2e20");
      ctx.fillStyle = grad;
      ctx.fill();

      // Reference original dashed ground line showing ACTUAL SOIL REMOVED
      ctx.strokeStyle = "rgba(213, 224, 200, 0.35)";
      ctx.setLineDash([4, 5]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x0, BASE_SURFACE_Y);
      ctx.lineTo(x0 + halfW, BASE_SURFACE_Y);
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw topsoil surface texture & removed crumb highlight
      ctx.strokeStyle = isProtected ? "#5c7a52" : "#9c7c5c";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let i = 0; i < COLS; i += 1) {
        const px = x0 + i * colW + colW / 2;
        const py = BASE_SURFACE_Y + heights[i];
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Vegetation & deep anchoring roots on Protected side
      if (isProtected) {
        const density = Math.round((vegRef.current / 100) * 28);
        const sway = reduced ? 0 : Math.sin(t * 0.055) * 4 + windFactor * 16;

        for (let b = 0; b < density; b += 1) {
          const colIdx = Math.min(COLS - 1, Math.floor((b / Math.max(1, density)) * COLS));
          const gx = x0 + 8 + (b / Math.max(1, density)) * (halfW - 16);
          const gy = BASE_SURFACE_Y + heights[colIdx];

          // Deep fibrous roots holding soil crumbs tightly together
          ctx.strokeStyle = "rgba(227, 214, 192, 0.6)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(gx, gy + 1);
          ctx.quadraticCurveTo(gx + (b % 2 === 0 ? -8 : 8), gy + 26, gx + (b % 2 === 0 ? -14 : 14), gy + 54);
          ctx.stroke();

          // Swaying surface grass blades sheltering topsoil from wind shear
          const h = 22 + (b % 4) * 7;
          ctx.strokeStyle = b % 2 === 0 ? "#8ba77a" : "#477653";
          ctx.lineWidth = 2;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(gx, gy);
          ctx.quadraticCurveTo(gx + sway * 0.5, gy - h * 0.6, gx + sway, gy - h);
          ctx.stroke();
        }
      } else {
        // Sparse loose pebbles left exposed as finer topsoil blows away
        ctx.fillStyle = "#8a7865";
        for (let s = 0; s < 10; s += 1) {
          const colIdx = Math.min(COLS - 1, (s * 4 + 2) % COLS);
          const sx = x0 + colIdx * colW;
          ctx.fillRect(sx, BASE_SURFACE_Y + heights[colIdx] - 1, 5, 3);
        }
      }

      // Labels
      ctx.fillStyle = "#f3f2e7";
      ctx.font = "600 11px monospace";
      ctx.fillText(
        isProtected
          ? `B. VEGETATED SOIL (${vegRef.current}% COVER)`
          : "A. EXPOSED BARE SOIL",
        x0 + 12,
        24
      );
      ctx.restore();
    };

    const tick = (ts: number) => {
      frame += 1;
      const windFactor = windRef.current / 100;
      const vegProtect = vegRef.current / 100;

      ctx.clearRect(0, 0, W, H);

      // Atmospheric background sky gradient
      const bg = ctx.createLinearGradient(0, 0, 0, BASE_SURFACE_Y);
      bg.addColorStop(0, "#102d23");
      bg.addColorStop(1, "#194735");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Subtle divider between comparable panels
      ctx.fillStyle = "#0b2019";
      ctx.fillRect(W / 2 - 14, 0, 28, H);

      // Wind erosion simulation step — physically lowers topsoil columns!
      if (runningRef.current && !reduced) {
        const detachChance = 0.08 + windFactor * 0.36;

        // Exposed soil loses topsoil visibly from left → right windward edge
        for (let i = 0; i < COLS; i += 1) {
          const windwardBias = 0.55 + (1 - i / COLS) * 0.65;
          if (exposedDepth[i] < 48 && Math.random() < detachChance * 0.08 * windwardBias) {
            exposedDepth[i] += 0.35 + windFactor * 0.72;
            if (Math.random() < 0.45) {
              spawnGrain("exposed", i * colW + colW / 2, BASE_SURFACE_Y + exposedDepth[i], windFactor);
            }
          }
        }

        // Protected soil resists erosion proportionally to vegetation cover
        const protectedFactor = Math.max(0.03, 1 - vegProtect * 0.94);
        for (let i = 0; i < COLS; i += 1) {
          if (
            protectedDepth[i] < 48 &&
            Math.random() < detachChance * 0.08 * protectedFactor
          ) {
            protectedDepth[i] += (0.28 + windFactor * 0.5) * protectedFactor;
            if (Math.random() < 0.3 * protectedFactor) {
              spawnGrain(
                "protected",
                rightStart + i * colW + colW / 2,
                BASE_SURFACE_Y + protectedDepth[i],
                windFactor
              );
            }
          }
        }

        // Moving horizontal wind streamlines
        ctx.save();
        ctx.strokeStyle = `rgba(213, 224, 200, ${0.14 + windFactor * 0.32})`;
        ctx.lineWidth = 1.25;
        ctx.lineCap = "round";
        for (let l = 0; l < 6; l += 1) {
          const ly = 42 + l * 15;
          const speed = 1.8 + windFactor * 5.2 + l * 0.25;
          const ox = ((frame * speed + l * 130) % (W + 180)) - 90;
          ctx.beginPath();
          ctx.moveTo(ox - 55, ly);
          ctx.quadraticCurveTo(ox, ly - 4, ox + 75, ly);
          ctx.stroke();
        }
        ctx.restore();
      }

      drawSide(0, exposedDepth, false, frame, windFactor);
      drawSide(rightStart, protectedDepth, true, frame, windFactor);

      // Update & draw detached airborne topsoil particles flowing across & out
      for (let i = grains.length - 1; i >= 0; i -= 1) {
        const g = grains[i];
        if (runningRef.current && !reduced) {
          g.x += g.vx;
          if (g.kind === "saltation") {
            g.y += g.vy;
            g.vy += 0.14;
            const ground = BASE_SURFACE_Y + 6;
            if (g.y > ground) {
              g.y = ground;
              g.vy = -Math.abs(g.vy) * 0.55;
            }
          } else if (g.kind === "suspension") {
            g.y += g.vy * 0.5;
          }
          g.alpha -= g.kind === "suspension" ? 0.004 : 0.008;
        }

        const outOfBounds =
          (g.side === "exposed" && g.x > halfW + 10) ||
          (g.side === "protected" && g.x > W + 10) ||
          g.alpha <= 0.02;

        if (outOfBounds) {
          grains.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = g.alpha;
        ctx.fillStyle = g.color;
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Report qualitative loss indicator ~5×/sec without flooding React state
      if (ts - lastMetricTs > 220) {
        lastMetricTs = ts;
        let eSum = 0;
        let pSum = 0;
        for (let i = 0; i < COLS; i += 1) {
          eSum += exposedDepth[i];
          pSum += protectedDepth[i];
        }
        setLossPct({
          exposed: Math.min(100, Math.round((eSum / (COLS * 48)) * 100)),
          protected: Math.min(100, Math.round((pSum / (COLS * 48)) * 100)),
        });
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [resetKey]);

  return (
    <div className="space-y-5 border border-botanical-sage/24 bg-botanical-forest/55 p-5 sm:p-7">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-botanical-sage/18 pb-4">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <ContentTag type="EXPERIMENT" tone="dark" />
            <span className="inline-flex items-center gap-1 font-mono text-[0.7rem] text-botanical-sage uppercase">
              <Wind className="h-3 w-3" /> Comparative Lab
            </span>
          </div>
          <h4 className="text-section-title font-serif font-light text-botanical-cream">
            Wind Erosion: Exposed vs. Vegetated Soil
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setRunning((r) => !r);
              onReactMyco?.(
                running
                  ? "Paused! Notice the dashed original surface line — real topsoil physically blew away on the bare side."
                  : "Notice how exposed soil is more vulnerable? Vegetation bends with the wind and protects the surface below."
              );
            }}
            className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 bg-botanical-cream px-3.5 py-1.5 font-mono text-[0.7rem] tracking-[0.12em] text-botanical-forest uppercase hover:bg-botanical-moss"
          >
            {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{running ? "Pause" : "Start"}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              handleReset();
              onReactMyco?.(
                "Resetting both plots — watch how fast dry bare topsoil begins drifting once wind picks up!"
              );
            }}
            className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 border border-botanical-sage/30 px-3 py-1.5 font-mono text-[0.7rem] tracking-[0.12em] text-botanical-cream uppercase hover:border-botanical-cream"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay / Reset</span>
          </button>
        </div>
      </div>

      {/* Live Canvas displaying physical topsoil removal */}
      <div className="overflow-hidden border border-botanical-sage/24 bg-forest-950">
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          className="block h-auto w-full"
          aria-label="Qualitative simulation comparing exposed bare soil eroding under wind against vegetation-protected soil holding steady"
        />
      </div>

      {/* Relative surface loss qualitative meters + Interactive sliders */}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-3">
          <div className="flex justify-between font-mono text-[0.72rem]">
            <span className="text-botanical-cream">A. Exposed surface lowered</span>
            <span className="text-[#e3c499]">{lossPct.exposed}% (relative)</span>
          </div>
          <div className="h-2 w-full bg-forest-950">
            <div
              className="h-full bg-[#b58c61] transition-all duration-200"
              style={{ width: `${lossPct.exposed}%` }}
            />
          </div>
          <div className="flex justify-between font-mono text-[0.72rem]">
            <span className="text-botanical-cream">B. Vegetated surface lowered</span>
            <span className="text-botanical-moss">{lossPct.protected}% (relative)</span>
          </div>
          <div className="h-2 w-full bg-forest-950">
            <div
              className="h-full bg-botanical-sage transition-all duration-200"
              style={{ width: `${lossPct.protected}%` }}
            />
          </div>
        </div>

        <div className="space-y-3">
          <label className="block space-y-1">
            <div className="flex justify-between font-mono text-[0.72rem]">
              <span className="text-botanical-cream uppercase">Wind Intensity</span>
              <span className="text-botanical-moss">{windSpeed}%</span>
            </div>
            <input
              type="range"
              min={15}
              max={100}
              value={windSpeed}
              onChange={(e) => {
                setWindSpeed(Number(e.target.value));
                onReactMyco?.(
                  "Higher wind lifts finer crumbs into saltation hops and long-distance suspension plumes."
                );
              }}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-forest-950 accent-[#8ba77a]"
            />
          </label>
          <label className="block space-y-1">
            <div className="flex justify-between font-mono text-[0.72rem]">
              <span className="text-botanical-cream uppercase">Vegetation Cover (Plot B)</span>
              <span className="text-botanical-moss">{vegCover}%</span>
            </div>
            <input
              type="range"
              min={10}
              max={100}
              value={vegCover}
              onChange={(e) => setVegCover(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-forest-950 accent-[#8ba77a]"
            />
          </label>
        </div>
      </div>

      <p className="text-[0.8125rem] leading-relaxed text-botanical-moss/82">
        <strong className="text-botanical-cream">Qualitative simulation note: </strong>
        Relative percentage reflects visual layer height removed inside this educational model, not calibrated real-world soil loss rates. Actual erosion depends on vegetation cover, soil moisture, texture, surface roughness, and wind speed (USDA NRCS).
      </p>
    </div>
  );
}
