"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

const SESSION_KEY = "mycelium-intro-seen-v1";

/**
 * Shared irregular fracture vertices across a 1440 × 900 canvas.
 * Every crack/root seam and every paper shard polygon uses these exact coordinates,
 * so the ivory canvas splits precisely along every crack line that was drawn —
 * never down a single center line.
 */
const V = {
  // Perimeter corners & edge anchor points
  TL: [0, 0],
  T1: [396, 0],
  T2: [868, 0],
  T3: [1206, 0],
  TR: [1440, 0],
  R1: [1440, 318],
  R2: [1440, 628],
  BR: [1440, 900],
  B3: [1082, 900],
  B2: [656, 900],
  B1: [272, 900],
  BL: [0, 900],
  L2: [0, 608],
  L1: [0, 272],

  // Interior root/fracture intersection nodes
  N1: [338, 256],
  N2: [692, 232],
  N3: [1048, 252],
  N4: [298, 562],
  N5: [604, 446],
  N6: [838, 412],
  N7: [1132, 514],
  N8: [634, 668],
  N9: [942, 652],
} as const;

type VKey = keyof typeof V;

interface CrackShard {
  id: string;
  verts: VKey[];
  /** Outward separation vector (px) applied as this shard breaks apart */
  tx: number;
  ty: number;
  rot: number;
  delay: number;
  tint: string;
}

/**
 * 11 watertight interlocking paper shards tiling 100% of the 1440 × 900 canvas.
 * Because adjacent shards share the exact same vertex pairs, there are zero gaps
 * before the fracture — and every single seam opens into an authentic fissure.
 */
const SHARDS: CrackShard[] = [
  { id: "s-tl", verts: ["TL", "T1", "N1", "L1"], tx: -180, ty: -140, rot: -6.5, delay: 0.08, tint: "#f3f2e7" },
  { id: "s-tc1", verts: ["T1", "T2", "N2", "N5", "N1"], tx: -60, ty: -190, rot: -4.2, delay: 0.04, tint: "#f5f4ea" },
  { id: "s-tc2", verts: ["T2", "T3", "N3", "N6", "N2"], tx: 75, ty: -195, rot: 4.8, delay: 0.05, tint: "#f1f0e3" },
  { id: "s-tr", verts: ["T3", "TR", "R1", "N3"], tx: 190, ty: -135, rot: 7.2, delay: 0.09, tint: "#f3f2e7" },
  { id: "s-lm", verts: ["L1", "N1", "N5", "N4", "L2"], tx: -215, ty: -22, rot: -5.4, delay: 0.03, tint: "#f4f3e8" },
  { id: "s-center", verts: ["N2", "N6", "N9", "N8", "N5"], tx: -14, ty: -12, rot: -3.2, delay: 0.0, tint: "#f6f5ec" },
  { id: "s-rm", verts: ["N3", "R1", "R2", "N7", "N6"], tx: 220, ty: 24, rot: 5.8, delay: 0.03, tint: "#f2f1e5" },
  { id: "s-bl", verts: ["L2", "N4", "B1", "BL"], tx: -185, ty: 155, rot: -6.2, delay: 0.09, tint: "#f3f2e7" },
  { id: "s-bc1", verts: ["N4", "N5", "N8", "B2", "B1"], tx: -92, ty: 205, rot: 3.8, delay: 0.05, tint: "#f1f0e4" },
  { id: "s-bc2", verts: ["N8", "N9", "B3", "B2"], tx: 64, ty: 215, rot: -4.4, delay: 0.06, tint: "#f4f3e8" },
  { id: "s-br", verts: ["N6", "N7", "R2", "BR", "B3", "N9"], tx: 195, ty: 160, rot: 6.4, delay: 0.07, tint: "#f3f2e7" },
];

function shardClipPath(verts: VKey[]): string {
  // Expand slightly (0.04%) via crisp rounded percentage values so zero hairline gaps show before cracking
  const pts = verts
    .map((k) => {
      const [x, y] = V[k];
      return `${((x / 1440) * 100).toFixed(3)}% ${((y / 900) * 100).toFixed(3)}%`;
    })
    .join(", ");
  return `polygon(${pts})`;
}

/** Deduplicated list of all interior crack edges connecting the shard vertices. */
const CRACK_EDGES: { d: string; width: number; delay: number; fromEdge: boolean }[] = [
  // Primary fractures emerging from the 4 outer edges
  { d: "M396,0 L338,256", width: 2.8, delay: 0.02, fromEdge: true },
  { d: "M868,0 L692,232", width: 3.0, delay: 0.0, fromEdge: true },
  { d: "M1206,0 L1048,252", width: 2.6, delay: 0.06, fromEdge: true },
  { d: "M0,272 L338,256", width: 2.7, delay: 0.04, fromEdge: true },
  { d: "M0,608 L298,562", width: 2.5, delay: 0.08, fromEdge: true },
  { d: "M1440,318 L1048,252", width: 2.6, delay: 0.05, fromEdge: true },
  { d: "M1440,628 L1132,514", width: 2.7, delay: 0.07, fromEdge: true },
  { d: "M272,900 L298,562", width: 2.5, delay: 0.06, fromEdge: true },
  { d: "M656,900 L634,668", width: 2.9, delay: 0.02, fromEdge: true },
  { d: "M1082,900 L942,652", width: 2.6, delay: 0.04, fromEdge: true },

  // Interior connecting fracture network (matching shard boundaries 1:1)
  { d: "M338,256 L604,446", width: 2.1, delay: 0.36, fromEdge: false },
  { d: "M692,232 L604,446", width: 2.3, delay: 0.32, fromEdge: false },
  { d: "M692,232 L838,412", width: 2.2, delay: 0.34, fromEdge: false },
  { d: "M1048,252 L838,412", width: 2.1, delay: 0.38, fromEdge: false },
  { d: "M604,446 L298,562", width: 2.0, delay: 0.42, fromEdge: false },
  { d: "M604,446 L634,668", width: 2.1, delay: 0.44, fromEdge: false },
  { d: "M838,412 L1132,514", width: 2.0, delay: 0.4, fromEdge: false },
  { d: "M838,412 L942,652", width: 2.2, delay: 0.46, fromEdge: false },
  { d: "M634,668 L942,652", width: 2.0, delay: 0.5, fromEdge: false },
];

/** Fine organic botanical tendrils branching beside the cracks (visual flourish). */
const ORGANIC_TENDRILS: { d: string; width: number; delay: number }[] = [
  { d: "M338,256 C296,304 268,364 236,418", width: 1.0, delay: 0.52 },
  { d: "M692,232 C742,202 796,174 844,132", width: 0.95, delay: 0.54 },
  { d: "M1048,252 C1086,322 1146,374 1218,396", width: 1.0, delay: 0.58 },
  { d: "M298,562 C368,618 424,682 478,738", width: 1.0, delay: 0.6 },
  { d: "M942,652 C1018,626 1094,616 1164,658", width: 0.95, delay: 0.62 },
  { d: "M604,446 C546,414 486,406 432,424", width: 0.85, delay: 0.66 },
  { d: "M838,412 C886,454 942,482 998,486", width: 0.85, delay: 0.68 },
];

const INTERSECTION_NODES: { key: VKey; r: number }[] = [
  { key: "N1", r: 4.5 },
  { key: "N2", r: 4.8 },
  { key: "N3", r: 4.4 },
  { key: "N4", r: 4.2 },
  { key: "N5", r: 5.8 },
  { key: "N6", r: 5.5 },
  { key: "N7", r: 4.2 },
  { key: "N8", r: 4.6 },
  { key: "N9", r: 4.5 },
];

function clearIntroPendingShield() {
  delete document.documentElement.dataset.introPending;
}

export function OpeningCinematic() {
  const [visible, setVisible] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const hasPlayedRef = useRef(false);

  const finishIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage access restrictions
    }
    timelineRef.current?.kill();
    timelineRef.current = null;
    clearIntroPendingShield();
    document.body.style.overflow = "";
    setVisible(false);
  }, []);

  useEffect(() => {
    const startIfAllowed = (force = false) => {
      if (!force && hasPlayedRef.current) return;
      if (prefersReducedMotion()) {
        clearIntroPendingShield();
        return;
      }
      try {
        if (!force && window.sessionStorage.getItem(SESSION_KEY) === "1") {
          clearIntroPendingShield();
          return;
        }
        // Mark immediately on start so Strict Mode / double mounts never play it twice
        window.sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Proceed gracefully if sessionStorage is unavailable
      }
      hasPlayedRef.current = true;
      setVisible(true);
    };

    startIfAllowed(false);

    const handleReplay = () => {
      hasPlayedRef.current = false;
      document.documentElement.dataset.introPending = "1";
      startIfAllowed(true);
    };
    window.addEventListener("mycelium:replay-intro", handleReplay);
    return () => {
      window.removeEventListener("mycelium:replay-intro", handleReplay);
    };
  }, []);

  useEffect(() => {
    if (!visible) return;
    const container = rootRef.current;
    if (!container) return;

    document.body.style.overflow = "hidden";
    timelineRef.current?.kill();

    // Now that the opaque interlocking paper shards cover 100% of the viewport at z-70,
    // remove the pre-hydration curtain so the real landing page sits ready behind the cracks.
    const rafId = window.requestAnimationFrame(() => {
      clearIntroPendingShield();
    });

    const gsap = ensureGsap();
    const ctx = gsap.context(() => {
      const cracks = container.querySelectorAll<SVGPathElement>("path[data-crack-path]");
      cracks.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      });

      const tendrils = container.querySelectorAll<SVGPathElement>("path[data-tendril-path]");
      tendrils.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      });

      const nodes = container.querySelectorAll<SVGCircleElement>("circle[data-intro-node]");
      gsap.set(nodes, { scale: 0, opacity: 0, transformOrigin: "center" });

      const title = container.querySelector("[data-intro-title]");
      const shardEls = container.querySelectorAll<HTMLElement>("[data-shard]");

      const tl = gsap.timeline({
        onComplete: finishIntro,
      });
      timelineRef.current = tl;

      // 1. Primary fractures & secondary connecting fissures grow inward from all 4 edges
      cracks.forEach((path) => {
        const delay = Number(path.dataset.delay ?? 0);
        const isEdge = path.dataset.edge === "1";
        tl.to(
          path,
          {
            strokeDashoffset: 0,
            duration: isEdge ? 0.92 : 0.72,
            ease: "power2.inOut",
          },
          delay
        );
      });

      // 2. Fine organic botanical tendrils curl softly beside the cracks
      tendrils.forEach((path) => {
        const delay = Number(path.dataset.delay ?? 0.5);
        tl.to(
          path,
          {
            strokeDashoffset: 0,
            duration: 0.85,
            ease: "power2.out",
          },
          delay
        );
      });

      // 3. Intersection nodes bloom where the cracks lock together
      tl.to(
        nodes,
        {
          scale: 1,
          opacity: 1,
          duration: 0.36,
          stagger: 0.04,
          ease: "back.out(1.8)",
        },
        0.78
      );

      // 4. Quiet monograph title surfaces briefly inside the central polygon shard
      if (title) {
        tl.fromTo(
          title,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.52, ease: "power2.out" },
          1.0
        );
      }

      // 5. Tactile micro-tremor along the fractured plates right before breaking apart
      tl.set(
        shardEls,
        {
          filter: "drop-shadow(0 8px 20px rgba(16,45,35,0.28))",
        },
        1.85
      ).to(
        shardEls,
        {
          scale: 0.992,
          duration: 0.24,
          ease: "power2.inOut",
        },
        1.85
      );

      if (title) {
        tl.to(
          title,
          {
            opacity: 0,
            scale: 1.06,
            duration: 0.32,
            ease: "power2.in",
          },
          1.98
        );
      }

      // 6. True cracked-paper shatter: every shard breaks outward strictly along the drawn crack lines!
      SHARDS.forEach((shard) => {
        const el = container.querySelector<HTMLElement>(`[data-shard-id="${shard.id}"]`);
        if (!el) return;
        tl.to(
          el,
          {
            x: shard.tx,
            y: shard.ty,
            rotation: shard.rot,
            opacity: 0,
            scale: shard.id === "s-center" ? 0.88 : 1.03,
            duration: 0.98,
            ease: "power3.in",
          },
          2.18 + shard.delay
        );
      });

      // Fade the drawn fracture line overlay slightly behind the parting shards
      tl.to(
        container.querySelector("[data-root-overlay]"),
        {
          opacity: 0,
          scale: 1.05,
          duration: 0.65,
          ease: "power2.in",
        },
        2.16
      );
    }, container);

    return () => {
      window.cancelAnimationFrame(rafId);
      ctx.revert();
      document.body.style.overflow = "";
    };
  }, [visible, finishIntro]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      role="region"
      aria-label="Opening botanical introduction"
      className="fixed inset-0 z-[70] overflow-hidden"
    >
      {/* Interlocking warm-ivory paper shards whose edges match the exact fracture lines */}
      {SHARDS.map((shard) => (
        <div
          key={shard.id}
          data-shard
          data-shard-id={shard.id}
          className="pointer-events-none absolute inset-0 paper-grain will-change-transform"
          style={{
            backgroundColor: shard.tint,
            clipPath: shardClipPath(shard.verts),
            transformOrigin: "center",
          }}
        />
      ))}

      {/* Root / Crack SVG overlay tracing every single shard seam accurately */}
      <svg
        data-root-overlay
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full will-change-transform"
        fill="none"
        aria-hidden="true"
      >
        {CRACK_EDGES.map((edge, idx) => (
          <path
            key={`crack-${idx}`}
            data-crack-path
            data-delay={edge.delay}
            data-edge={edge.fromEdge ? "1" : "0"}
            d={edge.d}
            stroke={idx % 3 === 0 ? "#102d23" : idx % 3 === 1 ? "#194735" : "#2f5740"}
            strokeWidth={edge.width}
            strokeOpacity="0.92"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}

        {ORGANIC_TENDRILS.map((t, idx) => (
          <path
            key={`tendril-${idx}`}
            data-tendril-path
            data-delay={t.delay}
            d={t.d}
            stroke="#477653"
            strokeWidth={t.width}
            strokeOpacity="0.62"
            strokeLinecap="round"
          />
        ))}

        {INTERSECTION_NODES.map((node) => {
          const [cx, cy] = V[node.key];
          return (
            <circle
              key={node.key}
              data-intro-node
              cx={cx}
              cy={cy}
              r={node.r}
              fill="#f3f2e7"
              stroke="#102d23"
              strokeWidth="1.5"
            />
          );
        })}
      </svg>

      {/* Quiet centered emblem nestled inside the central shard */}
      <div
        data-intro-title
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center opacity-0"
      >
        <div className="border border-forest-900/12 bg-ivory-100/90 px-8 py-5 backdrop-blur-[2px]">
          <p className="font-mono text-[0.75rem] tracking-[0.26em] text-ochre-500 uppercase">
            Botanical Monograph
          </p>
          <p className="font-leaf mt-2 text-5xl tracking-[0.06em] text-forest-950 sm:text-6xl">
            Mycelium
          </p>
        </div>
      </div>

      {/* Accessible Skip Intro control */}
      <button
        type="button"
        onClick={finishIntro}
        className="fixed right-6 bottom-6 z-20 cursor-pointer border border-forest-900/28 bg-ivory-100/94 px-4 py-2.5 font-mono text-[0.75rem] tracking-[0.18em] text-forest-900 uppercase transition-colors hover:border-forest-900 hover:bg-forest-900 hover:text-ivory-50 sm:right-10 sm:bottom-8"
      >
        Skip Intro
      </button>
    </div>
  );
}
