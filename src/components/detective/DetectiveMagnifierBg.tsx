"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/gsap";

interface FieldDot {
  x: number; // 0..1 normalized
  y: number;
  baseR: number;
  phase: number;
  speed: number;
  color: string;
}

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Atmospheric pure-black background for Plant Detective (/detective):
 * - Field of delicate shimmering botanical spore dots across darkness
 * - A luminous magnifying glass constructed out of fine dotted particles + handle
 *   gliding smoothly across the canvas (and subtly following pointer when moved),
 *   physically magnifying & brightening every dot caught inside its lens!
 */
export function DetectiveMagnifierBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = prefersReducedMotion();
    const rand = mulberry32(77312026);
    const palette = ["#b8f2b0", "#ffffff", "#f7e9a6", "#7ec482"];

    const dots: FieldDot[] = Array.from({ length: 170 }, () => ({
      x: rand(),
      y: rand(),
      baseR: 0.9 + rand() * 1.9,
      phase: rand() * Math.PI * 2,
      speed: 0.5 + rand() * 0.9,
      color: palette[Math.floor(rand() * palette.length)],
    }));

    let width = 0;
    let height = 0;
    let rafId = 0;
    const pointer = { active: false, tx: 0.65, ty: 0.42, x: 0.65, y: 0.42 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.35 : 1.75);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: PointerEvent) => {
      pointer.active = true;
      pointer.tx = e.clientX / Math.max(1, window.innerWidth);
      pointer.ty = e.clientY / Math.max(1, window.innerHeight);
    };
    const onLeave = () => {
      pointer.active = false;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);

    const draw = (tSec: number) => {
      ctx.clearRect(0, 0, width, height);

      // Gentle figure-8 sweep when idle; smoothly glides toward pointer when moved
      const autoX = 0.52 + Math.sin(tSec * 0.24) * 0.24;
      const autoY = 0.44 + Math.sin(tSec * 0.48) * 0.14;
      const targetX = pointer.active ? pointer.tx : autoX;
      const targetY = pointer.active ? pointer.ty : autoY;
      pointer.x += (targetX - pointer.x) * (reduce ? 1 : 0.045);
      pointer.y += (targetY - pointer.y) * (reduce ? 1 : 0.045);

      const lx = pointer.x * width;
      const ly = pointer.y * height;
      const lensR = Math.min(width, height) * 0.19;

      // Soft ambient illumination right inside lens glass
      const lensGlow = ctx.createRadialGradient(lx, ly, lensR * 0.08, lx, ly, lensR * 1.15);
      lensGlow.addColorStop(0, "rgba(184, 242, 176, 0.14)");
      lensGlow.addColorStop(0.65, "rgba(140, 214, 134, 0.06)");
      lensGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = lensGlow;
      ctx.beginPath();
      ctx.arc(lx, ly, lensR * 1.15, 0, Math.PI * 2);
      ctx.fill();

      // Field spore dots — magnified & brightened inside the lens aperture!
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const px = d.x * width;
        const py = d.y * height;
        const dx = px - lx;
        const dy = py - ly;
        const dist = Math.hypot(dx, dy);
        const inside = dist < lensR;
        const twinkle = reduce ? 0.7 : 0.45 + 0.35 * Math.sin(tSec * d.speed + d.phase);

        if (inside) {
          // Subtle optical radial magnification away from lens center
          const pull = 1 + (1 - dist / lensR) * 0.24;
          const mx = lx + dx * pull;
          const my = ly + dy * pull;
          ctx.fillStyle = d.color;
          ctx.globalAlpha = Math.min(1, twinkle * 1.55);
          ctx.beginPath();
          ctx.arc(mx, my, d.baseR * 2.15, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = d.color;
          ctx.globalAlpha = twinkle * 0.32;
          ctx.beginPath();
          ctx.arc(px, py, d.baseR, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;

      // Dotted magnifying lens rim (constructed of sparkling dots!)
      const rimCount = 58;
      for (let k = 0; k < rimCount; k++) {
        const a = (k / rimCount) * Math.PI * 2 + (reduce ? 0 : tSec * 0.08);
        const rx = lx + Math.cos(a) * lensR;
        const ry = ly + Math.sin(a) * lensR;
        const glint = reduce ? 0.65 : 0.45 + 0.5 * Math.pow(Math.max(0, Math.cos(a * 2 - tSec * 0.9)), 2);
        ctx.fillStyle = k % 5 === 0 ? "#f7e9a6" : k % 2 === 0 ? "#ffffff" : "#b8f2b0";
        ctx.globalAlpha = glint * 0.72;
        ctx.beginPath();
        ctx.arc(rx, ry, k % 5 === 0 ? 2.4 : 1.55, 0, Math.PI * 2);
        ctx.fill();
      }

      // Inner dotted crosshair / glint arc inside the lens
      for (let g = 0; g < 12; g++) {
        const a = -Math.PI * 0.78 + (g / 11) * 0.7;
        ctx.fillStyle = "#ffffff";
        ctx.globalAlpha = 0.25 + (g / 12) * 0.35;
        ctx.beginPath();
        ctx.arc(
          lx + Math.cos(a) * lensR * 0.78,
          ly + Math.sin(a) * lensR * 0.78,
          1.3,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }

      // Dotted magnifying glass handle extending down-right at 45°
      const handleAngle = Math.PI * 0.26;
      const handleSteps = 18;
      const handleLen = lensR * 1.1;
      for (let h = 0; h < handleSteps; h++) {
        const f = h / (handleSteps - 1);
        const hx = lx + Math.cos(handleAngle) * (lensR + 8 + f * handleLen);
        const hy = ly + Math.sin(handleAngle) * (lensR + 8 + f * handleLen);
        const perpX = -Math.sin(handleAngle);
        const perpY = Math.cos(handleAngle);
        const halfW = 3 + f * 4.5;

        ctx.fillStyle = h % 3 === 0 ? "#f7e9a6" : "#b8f2b0";
        ctx.globalAlpha = 0.34 + f * 0.26;
        ctx.beginPath();
        ctx.arc(hx + perpX * halfW, hy + perpY * halfW, 1.7, 0, Math.PI * 2);
        ctx.arc(hx - perpX * halfW, hy - perpY * halfW, 1.7, 0, Math.PI * 2);
        if (h % 2 === 0) {
          ctx.arc(hx, hy, 1.5, 0, Math.PI * 2);
        }
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    };

    if (reduce) {
      draw(0);
    } else {
      const start = performance.now();
      const tick = (now: number) => {
        if (!document.hidden) {
          draw((now - start) / 1000);
        }
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
