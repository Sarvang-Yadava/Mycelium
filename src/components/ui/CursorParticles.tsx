"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  rotation: number;
  kind: "pollen" | "leaf";
}

/**
 * Restrained desktop-only botanical cursor trail emitting soft pollen motes
 * and occasional tiny sage leaf flecks. Disabled on touch and reduced-motion.
 */
export function CursorParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === "undefined") return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let lastEmit = 0;
    let stepIndex = 0;
    const particles: Particle[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const now = performance.now();
      if (now - lastEmit < 85 || particles.length >= 18) return;
      lastEmit = now;

      stepIndex += 1;
      const angle = ((stepIndex % 8) / 8) * Math.PI * 2;
      const isLeaf = stepIndex % 7 === 0;

      particles.push({
        x: e.clientX,
        y: e.clientY,
        vx: Math.cos(angle) * 0.25,
        vy: isLeaf ? 0.35 : -0.28 - (stepIndex % 3) * 0.1,
        size: isLeaf ? 5 : 1.5 + (stepIndex % 2) * 0.6,
        life: 0,
        maxLife: isLeaf ? 72 : 52 + (stepIndex % 3) * 10,
        rotation: (stepIndex % 6) * 0.5,
        kind: isLeaf ? "leaf" : "pollen",
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.992;
        if (p.kind === "leaf") {
          p.rotation += 0.02;
        }
        p.life += 1;

        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        const progress = p.life / p.maxLife;
        const alpha = Math.sin(progress * Math.PI) * (p.kind === "leaf" ? 0.45 : 0.4);

        if (p.kind === "leaf") {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.quadraticCurveTo(p.size * 0.9, 0, 0, p.size);
          ctx.quadraticCurveTo(-p.size * 0.9, 0, 0, -p.size);
          ctx.fillStyle = `rgba(139, 167, 122, ${alpha})`;
          ctx.fill();
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle =
            i % 2 === 0
              ? `rgba(139, 167, 122, ${alpha})`
              : `rgba(213, 224, 200, ${alpha})`;
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 hidden md:block"
    />
  );
}
