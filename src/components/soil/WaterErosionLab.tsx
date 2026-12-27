"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CloudRain, Pause, Play, RotateCcw } from "lucide-react";
import { ContentTag } from "@/components/ui/ContentTag";
import { prefersReducedMotion } from "@/lib/gsap";

interface WaterErosionLabProps {
  onReactMyco?: (line: string) => void;
}

interface Drop {
  x: number;
  y: number;
  vy: number;
  side: "bare" | "vegetated";
}

interface RunoffDot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  sediment: boolean;
  side: "bare" | "vegetated";
}

const W = 820;
const H = 290;

/**
 * Side-by-side sloped rainfall & surface runoff lab comparing bare soil vs vegetated slope.
 * Bare slopes lose sediment into a turbid runoff basin while vegetation intercepts rain & infiltrates cleaner water.
 */
export function WaterErosionLab({ onReactMyco }: WaterErosionLabProps) {
  const [running, setRunning] = useState(true);
  const [rainfall, setRainfall] = useState(65);
  const [turbidity, setTurbidity] = useState({ bare: 0, vegetated: 0 });
  const [resetKey, setResetKey] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const runningRef = useRef(true);
  const rainRef = useRef(65);

  useEffect(() => {
    runningRef.current = running;
  }, [running]);
  useEffect(() => {
    rainRef.current = rainfall;
  }, [rainfall]);

  const handleReset = useCallback(() => {
    setTurbidity({ bare: 0, vegetated: 0 });
    setRunning(true);
    setResetKey((k) => k + 1);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const drops: Drop[] = [];
    const runoff: RunoffDot[] = [];
    let bareCarve = 0;
    let bareSedimentLevel = 0;
    let vegSedimentLevel = 0;
    let lastReport = 0;
    let rafId = 0;
    const reduced = prefersReducedMotion();

    const halfW = W / 2 - 14;
    const rStart = W / 2 + 14;

    const slopeY = (localX: number, carve: number) => {
      const t = Math.min(1, Math.max(0, localX / (halfW - 60)));
      return 108 + t * 114 + Math.sin(t * Math.PI) * carve;
    };

    const drawSlope = (x0: number, vegetated: boolean) => {
      const carve = vegetated ? bareCarve * 0.08 : bareCarve;

      // Soil body polygon
      ctx.beginPath();
      ctx.moveTo(x0, H);
      for (let lx = 0; lx <= halfW - 60; lx += 8) {
        ctx.lineTo(x0 + lx, slopeY(lx, carve));
      }
      ctx.lineTo(x0 + halfW - 60, H - 56);
      ctx.lineTo(x0 + halfW, H - 56);
      ctx.lineTo(x0 + halfW, H);
      ctx.closePath();
      ctx.fillStyle = vegetated ? "#3a3123" : "#5e4631";
      ctx.fill();

      // Surface vegetation & root mats on vegetated slope
      if (vegetated) {
        for (let lx = 12; lx < halfW - 72; lx += 16) {
          const sy = slopeY(lx, carve);
          // Anchoring root
          ctx.strokeStyle = "rgba(227,214,192,0.55)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x0 + lx, sy + 1);
          ctx.lineTo(x0 + lx - 6, sy + 28);
          ctx.stroke();

          // Grass blades intercepting droplets
          ctx.strokeStyle = lx % 32 === 0 ? "#8ba77a" : "#477653";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(x0 + lx, sy);
          ctx.lineTo(x0 + lx + 4, sy - 20);
          ctx.stroke();
        }
      }

      // Runoff collection basin at bottom of slope
      const basinX = x0 + halfW - 62;
      ctx.fillStyle = "#162d26";
      ctx.fillRect(basinX, H - 56, 62, 56);
      const fillH = Math.min(48, 12 + (vegetated ? vegSedimentLevel * 0.25 : bareSedimentLevel));
      ctx.fillStyle = vegetated ? "rgba(130, 178, 172, 0.72)" : "rgba(138, 102, 68, 0.85)";
      ctx.fillRect(basinX, H - fillH, 62, fillH);

      // Label
      ctx.fillStyle = "#f3f2e7";
      ctx.font = "600 11px monospace";
      ctx.fillText(
        vegetated ? "B. VEGETATED SLOPE" : "A. BARE SLOPED SOIL",
        x0 + 12,
        24
      );
      ctx.fillStyle = vegetated ? "#b7cea6" : "#e3c499";
      ctx.font = "10px monospace";
      ctx.fillText(vegetated ? "CLEARER" : "MUDDY", basinX + 8, H - 10);
    };

    const tick = (ts: number) => {
      const intensity = rainRef.current / 100;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#102d23";
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#0b2019";
      ctx.fillRect(W / 2 - 14, 0, 28, H);

      if (runningRef.current && !reduced) {
        if (Math.random() < 0.25 + intensity * 0.6) {
          drops.push({ x: Math.random() * (halfW - 65), y: 28, vy: 3.4 + intensity * 2.5, side: "bare" });
          drops.push({ x: Math.random() * (halfW - 65), y: 28, vy: 3.4 + intensity * 2.5, side: "vegetated" });
        }
        bareCarve = Math.min(18, bareCarve + 0.008 * intensity);
      }

      drawSlope(0, false);
      drawSlope(rStart, true);

      // Raindrops
      ctx.strokeStyle = "rgba(182, 214, 210, 0.62)";
      ctx.lineWidth = 1.2;
      for (let i = drops.length - 1; i >= 0; i -= 1) {
        const d = drops[i];
        const xOff = d.side === "bare" ? 0 : rStart;
        if (runningRef.current && !reduced) d.y += d.vy;

        const targetY = slopeY(d.x, d.side === "bare" ? bareCarve : bareCarve * 0.08);
        if (d.y >= targetY) {
          if (runoff.length < 130) {
            runoff.push({
              x: xOff + d.x,
              y: targetY - 2,
              vx: d.side === "bare" ? 1.8 + intensity * 1.4 : 0.8 + intensity * 0.5,
              vy: 0.6,
              sediment: d.side === "bare" ? Math.random() < 0.82 : Math.random() < 0.14,
              side: d.side,
            });
          }
          drops.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.moveTo(xOff + d.x, d.y);
        ctx.lineTo(xOff + d.x, d.y + 8);
        ctx.stroke();
      }

      // Downhill surface runoff & sediment particles
      for (let i = runoff.length - 1; i >= 0; i -= 1) {
        const r = runoff[i];
        const xOff = r.side === "bare" ? 0 : rStart;
        const localX = r.x - xOff;
        if (runningRef.current && !reduced) {
          r.x += r.vx;
          r.y = slopeY(localX + r.vx, r.side === "bare" ? bareCarve : bareCarve * 0.08) - 2;
        }
        if (localX > halfW - 60) {
          if (r.sediment) {
            if (r.side === "bare") bareSedimentLevel = Math.min(36, bareSedimentLevel + 0.18);
            else vegSedimentLevel = Math.min(36, vegSedimentLevel + 0.14);
          }
          runoff.splice(i, 1);
          continue;
        }
        ctx.fillStyle = r.sediment ? "#a8835b" : "#9ec4bf";
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.sediment ? 2.6 : 2, 0, Math.PI * 2);
        ctx.fill();
      }

      if (ts - lastReport > 240) {
        lastReport = ts;
        setTurbidity({
          bare: Math.min(100, Math.round((bareSedimentLevel / 36) * 100)),
          vegetated: Math.min(100, Math.round((vegSedimentLevel / 36) * 100)),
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
              <CloudRain className="h-3 w-3" /> Runoff Lab
            </span>
          </div>
          <h4 className="text-section-title font-serif font-light text-botanical-cream">
            Rainfall &amp; Water Erosion
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setRunning((r) => !r);
              onReactMyco?.(
                "Raindrops hit bare soil directly like tiny hammers — leaves cushion the blow and roots slow downhill flow!"
              );
            }}
            className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 bg-botanical-cream px-3.5 py-1.5 font-mono text-[0.7rem] tracking-[0.12em] text-botanical-forest uppercase hover:bg-botanical-moss"
          >
            {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{running ? "Pause" : "Start"}</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 border border-botanical-sage/30 px-3 py-1.5 font-mono text-[0.7rem] tracking-[0.12em] text-botanical-cream uppercase hover:border-botanical-cream"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="overflow-hidden border border-botanical-sage/24 bg-forest-950">
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          className="block h-auto w-full"
          aria-label="Rainfall and sloped surface runoff simulation comparing bare soil against vegetated soil"
        />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="block space-y-1.5">
          <div className="flex justify-between font-mono text-[0.72rem]">
            <span className="text-botanical-cream uppercase">Rainfall Intensity</span>
            <span className="text-botanical-moss">{rainfall}%</span>
          </div>
          <input
            type="range"
            min={20}
            max={100}
            value={rainfall}
            onChange={(e) => setRainfall(Number(e.target.value))}
            className="h-2 w-full cursor-pointer appearance-none rounded-full bg-forest-950 accent-[#8ba77a]"
          />
        </label>

        <div className="grid grid-cols-2 gap-3 text-[0.75rem]">
          <div className="border border-botanical-sage/20 bg-forest-950/60 p-2.5">
            <span className="font-mono text-[0.65rem] text-botanical-sage uppercase">Bare Runoff</span>
            <p className="mt-0.5 font-serif text-lg text-[#e3c499]">{turbidity.bare}% sediment</p>
          </div>
          <div className="border border-botanical-sage/20 bg-forest-950/60 p-2.5">
            <span className="font-mono text-[0.65rem] text-botanical-sage uppercase">Vegetated Runoff</span>
            <p className="mt-0.5 font-serif text-lg text-botanical-moss">{turbidity.vegetated}% sediment</p>
          </div>
        </div>
      </div>

      <p className="text-[0.8125rem] leading-relaxed text-botanical-moss/82">
        Qualitative illustration only. Real-world water erosion depends on rainfall intensity, slope steepness, soil texture, infiltration rate, vegetation cover, and land management.
      </p>
    </div>
  );
}
