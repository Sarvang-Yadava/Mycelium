"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/gsap";

interface TreeParticle {
  x: number; // normalized centered coordinates (-1..1 width, -1..1 height where 0,0 is center)
  y: number;
  size: number;
  phase: number;
  speed: number;
  driftAmp: number;
  baseAlpha: number;
  r: number;
  g: number;
  b: number;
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

/** Multi-stop vertical gradient: amber-gold roots -> bronze trunk -> emerald boughs -> pale mint/cream crown */
function sampleTreeGradient(normY: number, randJitter: number): [number, number, number] {
  // normY: 0 = bottom roots, 1 = top crown tip
  const t = Math.max(0, Math.min(1, normY + randJitter));
  const stops: Array<[number, [number, number, number]]> = [
    [0.0, [218, 160, 74]],   // glowing amber root tips
    [0.24, [188, 128, 66]],  // warm bronze lower soil collar
    [0.42, [132, 146, 84]],  // moss-olive trunk transition
    [0.62, [78, 166, 108]],  // vibrant emerald boughs
    [0.82, [146, 212, 148]], // sunlit sage-mint foliage
    [1.0, [238, 245, 214]],  // luminous cream-dew crown tips
  ];

  for (let i = 0; i < stops.length - 1; i++) {
    const [t0, c0] = stops[i];
    const [t1, c1] = stops[i + 1];
    if (t >= t0 && t <= t1) {
      const f = (t - t0) / (t1 - t0);
      return [
        Math.round(c0[0] + (c1[0] - c0[0]) * f),
        Math.round(c0[1] + (c1[1] - c0[1]) * f),
        Math.round(c0[2] + (c1[2] - c0[2]) * f),
      ];
    }
  }
  return stops[stops.length - 1][1];
}

function buildTreeParticles(): TreeParticle[] {
  const rand = mulberry32(9032026);
  const particles: TreeParticle[] = [];

  const addBranchPoints = (
    x0: number,
    y0: number,
    angle: number,
    length: number,
    depth: number,
    maxDepth: number,
    density: number,
    spread: number,
    isRoot: boolean
  ) => {
    const x1 = x0 + Math.cos(angle) * length;
    const y1 = y0 + Math.sin(angle) * length;
    const ctrlAngle = angle + (rand() - 0.5) * 0.28;
    const cx = x0 + Math.cos(ctrlAngle) * length * 0.52;
    const cy = y0 + Math.sin(ctrlAngle) * length * 0.52;

    const steps = Math.max(5, Math.round(density * length * (depth === 0 ? 1.5 : 1)));
    const thickness = spread * Math.pow(0.68, depth);

    for (let i = 0; i < steps; i++) {
      const u = i / steps;
      const omt = 1 - u;
      const bx = omt * omt * x0 + 2 * omt * u * cx + u * u * x1;
      const by = omt * omt * y0 + 2 * omt * u * cy + u * u * y1;
      const px = bx + (rand() - 0.5) * thickness;
      const py = by + (rand() - 0.5) * thickness;
      // Convert y (-0.85 top .. +0.85 bottom) into 0 (bottom) .. 1 (top)
      const normY = (0.78 - py) / 1.58;
      const [r, g, b] = sampleTreeGradient(normY, (rand() - 0.5) * 0.08);
      particles.push({
        x: px,
        y: py,
        size: isRoot ? 0.8 + rand() * 1.3 : 0.85 + rand() * (depth >= maxDepth - 1 ? 1.9 : 1.4),
        phase: rand() * Math.PI * 2,
        speed: 0.45 + rand() * 0.9,
        driftAmp: isRoot ? 0.002 + rand() * 0.003 : 0.003 + rand() * 0.006,
        baseAlpha: 0.35 + rand() * 0.58,
        r,
        g,
        b,
      });
    }

    if (depth >= maxDepth) {
      // Soft glowing leaf/spore cluster at branch tips
      const clusterCount = isRoot ? 5 : 18;
      const clusterRadius = isRoot ? 0.025 : 0.062;
      for (let k = 0; k < clusterCount; k++) {
        const a = rand() * Math.PI * 2;
        const rad = Math.sqrt(rand()) * clusterRadius;
        const px = x1 + Math.cos(a) * rad * 1.15;
        const py = y1 + Math.sin(a) * rad * 0.85;
        const normY = (0.78 - py) / 1.58;
        const [r, g, b] = sampleTreeGradient(normY, (rand() - 0.5) * 0.07);
        particles.push({
          x: px,
          y: py,
          size: isRoot ? 0.7 + rand() * 1.1 : 1.0 + rand() * 2.1,
          phase: rand() * Math.PI * 2,
          speed: 0.35 + rand() * 0.8,
          driftAmp: 0.004 + rand() * 0.007,
          baseAlpha: isRoot ? 0.25 + rand() * 0.4 : 0.38 + rand() * 0.52,
          r,
          g,
          b,
        });
      }
      return;
    }

    const children = depth <= 1 ? 3 : 2;
    for (let c = 0; c < children; c++) {
      const fan =
        children === 3
          ? (c - 1) * (isRoot ? 0.44 : 0.5) + (rand() - 0.5) * 0.16
          : (c === 0 ? -1 : 1) * (isRoot ? 0.36 : 0.42) + (rand() - 0.5) * 0.2;
      addBranchPoints(
        x1,
        y1,
        angle + fan,
        length * (0.68 + rand() * 0.16),
        depth + 1,
        maxDepth,
        density * 0.9,
        spread,
        isRoot
      );
    }
  };

  // Root collar sits slightly below center
  const collarX = 0.0;
  const collarY = 0.28;

  // Trunk base thickening
  for (let i = 0; i < 190; i++) {
    const u = rand();
    const spreadX = 0.036 * (1 - u * 0.35) + (u < 0.15 ? 0.045 * (1 - u / 0.15) : 0);
    const px = collarX + (rand() - 0.5) * spreadX * 2;
    const py = collarY - u * 0.38;
    const normY = (0.78 - py) / 1.58;
    const [r, g, b] = sampleTreeGradient(normY, (rand() - 0.5) * 0.05);
    particles.push({
      x: px,
      y: py,
      size: 0.9 + rand() * 1.4,
      phase: rand() * Math.PI * 2,
      speed: 0.4 + rand() * 0.7,
      driftAmp: 0.002,
      baseAlpha: 0.5 + rand() * 0.42,
      r,
      g,
      b,
    });
  }

  // Upper branching canopy (grows upward: -PI/2)
  addBranchPoints(collarX, collarY - 0.34, -Math.PI / 2 - 0.03, 0.24, 0, 3, 210, 0.042, false);
  // Subtle lower side boughs for full botanical crown silhouette
  addBranchPoints(collarX - 0.01, collarY - 0.25, -Math.PI / 2 - 0.72, 0.19, 1, 3, 180, 0.03, false);
  addBranchPoints(collarX + 0.01, collarY - 0.24, -Math.PI / 2 + 0.68, 0.18, 1, 3, 180, 0.03, false);

  // Underground root system (grows downward: +PI/2)
  addBranchPoints(collarX, collarY, Math.PI / 2 + 0.04, 0.18, 0, 3, 175, 0.036, true);
  addBranchPoints(collarX - 0.02, collarY + 0.01, Math.PI / 2 + 0.68, 0.16, 1, 3, 150, 0.026, true);
  addBranchPoints(collarX + 0.02, collarY + 0.01, Math.PI / 2 - 0.66, 0.17, 1, 3, 150, 0.026, true);

  // Serene ambient pollen/mist motes floating softly around the tree
  for (let m = 0; m < 95; m++) {
    const px = (rand() - 0.5) * 1.4;
    const py = (rand() - 0.5) * 1.5;
    const normY = (0.78 - py) / 1.58;
    const [r, g, b] = sampleTreeGradient(normY, 0.05);
    particles.push({
      x: px,
      y: py,
      size: 0.7 + rand() * 1.3,
      phase: rand() * Math.PI * 2,
      speed: 0.22 + rand() * 0.45,
      driftAmp: 0.01 + rand() * 0.018,
      baseAlpha: 0.16 + rand() * 0.26,
      r,
      g,
      b,
    });
  }

  return particles;
}

/**
 * Serene, NON-INTERACTIVE (zero cursor/touch breaking!) shimmering particle tree
 * with a rich vertical gradient transitioning from warm amber-gold roots to
 * emerald/mint crown tips.
 */
export function ParticulatedTree({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const particles = buildTreeParticles();
    const reduce = prefersReducedMotion();
    let rafId = 0;
    let width = 0;
    let height = 0;
    let isVisible = true;
    const isMobile = () => window.innerWidth < 768;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile() ? 1.35 : 1.75);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const drawFrame = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);

      const scale = Math.min(width, height) * 0.62;
      const cx = width * 0.56;
      const cy = height * 0.54;

      // Soft ambient gradient aura behind the trunk and crown (pure CSS-free glow)
      const crownGlow = ctx.createRadialGradient(cx, cy - scale * 0.34, 8, cx, cy - scale * 0.34, scale * 0.72);
      crownGlow.addColorStop(0, "rgba(128, 206, 138, 0.16)");
      crownGlow.addColorStop(0.55, "rgba(74, 146, 98, 0.06)");
      crownGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = crownGlow;
      ctx.fillRect(0, 0, width, height);

      const rootGlow = ctx.createRadialGradient(cx, cy + scale * 0.42, 6, cx, cy + scale * 0.42, scale * 0.48);
      rootGlow.addColorStop(0, "rgba(218, 160, 74, 0.14)");
      rootGlow.addColorStop(0.6, "rgba(166, 114, 52, 0.04)");
      rootGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = rootGlow;
      ctx.fillRect(0, 0, width, height);

      // Gentle breathing line marking the soil horizon
      const soilY = cy + 0.28 * scale;
      const soilGrad = ctx.createLinearGradient(cx - scale * 0.65, soilY, cx + scale * 0.65, soilY);
      soilGrad.addColorStop(0, "rgba(218,160,74,0)");
      soilGrad.addColorStop(0.5, "rgba(218,180,108,0.22)");
      soilGrad.addColorStop(1, "rgba(218,160,74,0)");
      ctx.fillStyle = soilGrad;
      ctx.fillRect(cx - scale * 0.65, soilY - 0.5, scale * 1.3, 1);

      const step = isMobile() ? 2 : 1;
      for (let i = 0; i < particles.length; i += step) {
        const p = particles[i];
        const t = reduce ? 0 : timeSec * p.speed + p.phase;
        const dx = reduce ? 0 : Math.sin(t) * p.driftAmp * scale;
        const dy = reduce ? 0 : Math.cos(t * 0.85) * p.driftAmp * scale;
        const twinkle = reduce ? 1 : 0.72 + 0.28 * Math.sin(t * 1.6);

        const px = cx + p.x * scale + dx;
        const py = cy + p.y * scale + dy;

        ctx.fillStyle = `rgba(${p.r},${p.g},${p.b},${(p.baseAlpha * twinkle).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (reduce) {
      drawFrame(0);
    } else {
      const start = performance.now();
      const tick = (now: number) => {
        if (isVisible && !document.hidden) {
          drawFrame((now - start) / 1000);
        }
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    // Pause heavy rendering automatically when scrolled offscreen
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
      },
      { rootMargin: "120px 0px" }
    );
    io.observe(canvas);

    return () => {
      io.disconnect();
      window.removeEventListener("resize", resize);
      if (rafId) window.cancelAnimationFrame(rafId);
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
