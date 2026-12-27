"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/gsap";

interface HelixParticle {
  /** Helix normalized longitudinal position (-1..1) */
  t: number;
  /** Phase offset (0 = strand A, PI = strand B, or interpolated rung) */
  strandAngle: number;
  /** Radial multiplier (1 = backbone, <1 = base-pair rung) */
  radialFactor: number;
  /** Local organic scatter jitter so strand feels dusted in shimmering spores */
  jitterX: number;
  jitterY: number;
  jitterZ: number;
  size: number;
  color: string;
  baseAlpha: number;
  /** Dynamic dispersion offset driven by cursor/touch repulsion */
  ox: number;
  oy: number;
  vx: number;
  vy: number;
}

const PALETTE = [
  "#f3ebd4", // warm cream highlight
  "#e6d29e", // soft golden champagne (matches reference DNA glint)
  "#d5e0c8", // pale botanical moss
  "#b8cc9e", // muted sage glint
  "#f7f4e8", // bright specular mote
];

/** Deterministic pseudo-random helper so SSR/CSR & re-mounts stay crisp */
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

function buildHelixParticles(): HelixParticle[] {
  const rand = mulberry32(4702026);
  const particles: HelixParticle[] = [];

  // Two shimmering backbone strands (dense stippled ribbon like reference video)
  const strandCount = 620;
  for (let s = 0; s < 2; s++) {
    const phase = s * Math.PI;
    for (let i = 0; i < strandCount; i++) {
      const t = (i / strandCount) * 2 - 1;
      particles.push({
        t,
        strandAngle: phase,
        radialFactor: 1,
        jitterX: (rand() - 0.5) * 16,
        jitterY: (rand() - 0.5) * 12,
        jitterZ: (rand() - 0.5) * 14,
        size: 0.8 + rand() * 1.9,
        color: PALETTE[Math.floor(rand() * PALETTE.length)],
        baseAlpha: 0.45 + rand() * 0.52,
        ox: 0,
        oy: 0,
        vx: 0,
        vy: 0,
      });
    }
  }

  // Discrete glowing base-pair rungs connecting Strand A ↔ Strand B
  const rungCount = 24;
  const dotsPerRung = 22;
  for (let r = 0; r < rungCount; r++) {
    const t = ((r + 0.5) / rungCount) * 2 - 1;
    for (let d = 0; d < dotsPerRung; d++) {
      const u = (d / (dotsPerRung - 1)) * 2 - 1; // -1..1 across diameter
      particles.push({
        t,
        strandAngle: u >= 0 ? 0 : Math.PI,
        radialFactor: Math.abs(u) * 0.96,
        jitterX: (rand() - 0.5) * 4.5,
        jitterY: (rand() - 0.5) * 4.5,
        jitterZ: (rand() - 0.5) * 4.5,
        size: 0.75 + rand() * 1.25,
        color: rand() > 0.35 ? "#e6d29e" : "#d5e0c8",
        baseAlpha: 0.28 + rand() * 0.45,
        ox: 0,
        oy: 0,
        vx: 0,
        vy: 0,
      });
    }
  }

  // Sparse ambient pollen dust drifting gently around the helix
  for (let m = 0; m < 120; m++) {
    const t = rand() * 2 - 1;
    particles.push({
      t,
      strandAngle: rand() * Math.PI * 2,
      radialFactor: 1.25 + rand() * 1.15,
      jitterX: (rand() - 0.5) * 40,
      jitterY: (rand() - 0.5) * 35,
      jitterZ: (rand() - 0.5) * 40,
      size: 0.6 + rand() * 1.1,
      color: rand() > 0.5 ? "#8ba77a" : "#e6d29e",
      baseAlpha: 0.14 + rand() * 0.24,
      ox: 0,
      oy: 0,
      vx: 0,
      vy: 0,
    });
  }

  return particles;
}

interface InteractiveDnaHelixProps {
  className?: string;
}

/**
 * Full-bleed Canvas 2D rotating 3D particle DNA double helix inspired by the
 * reference video. Moving a mouse or dragging a touch pointer across the helix
 * breaks particles apart cleanly with spring-damped recovery.
 */
export function InteractiveDnaHelix({ className = "" }: InteractiveDnaHelixProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const particles = buildHelixParticles();
    const reduced = prefersReducedMotion();

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let angle = 0;
    let lastTime = performance.now();

    // Pointer in canvas CSS coordinates
    const pointer = { x: -9999, y: -9999, active: false };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= -40 &&
        pointer.x <= rect.width + 40 &&
        pointer.y >= -40 &&
        pointer.y <= rect.height + 40;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!reduced) {
        angle += dt * 0.42;
      }

      ctx.clearRect(0, 0, width, height);

      // Diagonal tilted helix geometry matching the reference composition
      const isNarrow = width < 768;
      const cx = isNarrow ? width * 0.62 : width * 0.68;
      const cy = height * 0.5;
      const helixLen = Math.min(height * 1.18, width * 1.45);
      const helixRadius = Math.min(width * (isNarrow ? 0.28 : 0.165), 185);
      const tilt = -0.44; // elegant diagonal lean across viewport
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);
      const twists = 2.65 * Math.PI * 2;
      const repelRadius = isNarrow ? 95 : 132;
      const repelRadiusSq = repelRadius * repelRadius;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const theta = p.t * (twists * 0.5) + angle + p.strandAngle;

        // 3D local coordinates before diagonal tilt
        const lx = Math.cos(theta) * helixRadius * p.radialFactor + p.jitterX;
        const ly = p.t * (helixLen * 0.5) + p.jitterY;
        const lz = Math.sin(theta) * helixRadius * p.radialFactor + p.jitterZ;

        // Perspective projection
        const depthNorm = (lz + helixRadius) / (helixRadius * 2); // 0 (back) .. 1 (front)
        const scale = 0.66 + depthNorm * 0.56;

        // Rotate diagonally onto canvas
        const pxBase = cx + (lx * cosT - ly * sinT) * (0.94 + depthNorm * 0.08);
        const pyBase = cy + (lx * sinT + ly * cosT);

        // Cursor / touch repulsion physics ("breaks the DNA apart")
        if (pointer.active && !reduced) {
          const curX = pxBase + p.ox;
          const curY = pyBase + p.oy;
          const dx = curX - pointer.x;
          const dy = curY - pointer.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < repelRadiusSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = Math.pow(1 - dist / repelRadius, 1.55) * 42;
            p.vx += (dx / dist) * force * dt * 18;
            p.vy += (dy / dist) * force * dt * 18;
            // Subtle swirl break sensation
            p.vx += (-dy / dist) * force * dt * 4.5;
            p.vy += (dx / dist) * force * dt * 4.5;
          }
        }

        // Elastic spring back to intact rotating helix + smooth damping
        p.vx += -p.ox * 5.2 * dt;
        p.vy += -p.oy * 5.2 * dt;
        const damp = Math.pow(0.08, dt);
        p.vx *= damp;
        p.vy *= damp;
        p.ox += p.vx * dt * 14;
        p.oy += p.vy * dt * 14;

        const drawX = pxBase + p.ox;
        const drawY = pyBase + p.oy;
        const disp = Math.hypot(p.ox, p.oy);

        const alpha = Math.min(
          1,
          p.baseAlpha * (0.28 + depthNorm * 0.85) + (disp > 8 ? 0.18 : 0)
        );
        const dotR = Math.max(0.55, p.size * scale * (disp > 18 ? 1.18 : 1));

        ctx.globalAlpha = alpha;
        ctx.fillStyle = disp > 26 ? "#f7f3e2" : p.color;
        ctx.beginPath();
        ctx.arc(drawX, drawY, dotR, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      if (!reduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        const next = Boolean(entries[0]?.isIntersecting);
        if (next && !inView && !reduced) {
          inView = true;
          rafId = window.requestAnimationFrame(renderFrame);
        } else {
          inView = next;
          if (!inView && rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          }
        }
      },
      { rootMargin: "160px 0px" }
    );
    io.observe(canvas);

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      io.disconnect();
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
}
