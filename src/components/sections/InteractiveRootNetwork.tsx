"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { motion } from "motion/react";
import { ArrowRight, Compass } from "lucide-react";
import {
  ROOT_BRANCHES,
  ROOT_NODES,
  ROOT_NODULE_MARKERS,
  ROOT_VIEWBOX,
  type RootNodeId,
} from "@/data/rootNetwork";
import {
  UNDERGROUND_KNOWLEDGE_CHAINS,
  type HorizonCode,
  type SoilProfileHorizon,
} from "@/data/soilProfile";
import { MYCO_MESSAGES } from "@/data/mycoDialogue";
import { getTopicById } from "@/content";
import { MycoGuidePanel } from "@/components/underground/MycoGuidePanel";
import {
  MycoHelpPrompt,
  MycoSideColumn,
  MycoToolbarButton,
  useMycoDrawer,
} from "@/components/visuals/MycoPresenceShell";
import { SoilExplorer } from "@/components/soil/SoilExplorer";
import type { SoilPhase } from "@/components/visuals/SoilProfileExperience";
import { BotanicalHeadingReveal } from "@/components/botanical/BotanicalHeadingReveal";
import { BotanicalFlowerReveal } from "@/components/botanical/BotanicalFlowerReveal";
import { BotanicalColumnFrame } from "@/components/botanical/BotanicalColumnFrame";
import { ContentTag } from "@/components/ui/ContentTag";
import { AmbientPollen } from "@/components/ui/AmbientPollen";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

export function InteractiveRootNetwork() {
  const [selectedNodeId, setSelectedNodeId] = useState<RootNodeId | null>("taproots");
  const [hoveredNodeId, setHoveredNodeId] = useState<RootNodeId | null>(null);
  const [selectedHorizon, setSelectedHorizon] = useState<SoilProfileHorizon | null>(null);
  const [soilPhase, setSoilPhase] = useState<SoilPhase>("idle");
  const [discovered, setDiscovered] = useState<Set<RootNodeId>>(
    () => new Set(["taproots"])
  );

  const [bubbleOpen, setBubbleOpen] = useState(true);
  const [patCount, setPatCount] = useState(0);
  const [patMessage, setPatMessage] = useState<string | null>(null);
  const [soilLabNote, setSoilLabNote] = useState<string | null>(null);
  const [shocked, setShocked] = useState(false);
  const [pointerShift, setPointerShift] = useState({ x: 0, y: 0 });

  const shockTimerRef = useRef<number | null>(null);
  const patResetRef = useRef<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const layerPrimaryRef = useRef<SVGGElement>(null);
  const layerFineRef = useRef<SVGGElement>(null);

  const mycoDrawer = useMycoDrawer({ sectionId: "underground" });

  const reducedMotion = useSyncExternalStore(
    (onStoreChange) => {
      const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
      mql.addEventListener("change", onStoreChange);
      return () => mql.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const gsap = ensureGsap();
    const ctx = gsap.context(() => {
      const paths = el.querySelectorAll<SVGPathElement>("path[data-net-path]");
      paths.forEach((path, idx) => {
        const len = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.35,
          delay: (idx % 7) * 0.06,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 72%",
            once: true,
          },
        });
      });

      if (layerPrimaryRef.current) {
        gsap.to(layerPrimaryRef.current, {
          y: -14,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
      if (layerFineRef.current) {
        gsap.to(layerFineRef.current, {
          y: 16,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, el);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    return () => {
      if (shockTimerRef.current) window.clearTimeout(shockTimerRef.current);
      if (patResetRef.current) window.clearTimeout(patResetRef.current);
    };
  }, []);

  const focusNodeId = hoveredNodeId ?? (selectedHorizon ? null : selectedNodeId);

  const selectedNode = useMemo(
    () => ROOT_NODES.find((n) => n.id === selectedNodeId) ?? null,
    [selectedNodeId]
  );

  const activeBranchSet = useMemo(() => {
    if (!focusNodeId) return null;
    const node = ROOT_NODES.find((n) => n.id === focusNodeId);
    return node ? new Set(node.connectedBranchIds) : null;
  }, [focusNodeId]);

  const nearbyNodeSet = useMemo(() => {
    if (!focusNodeId) return new Set<RootNodeId>();
    const node = ROOT_NODES.find((n) => n.id === focusNodeId);
    if (!node) return new Set<RootNodeId>();
    return new Set(node.relatedTopics.map((t) => t.targetId));
  }, [focusNodeId]);

  const discoveryThreads = useMemo(() => {
    if (!focusNodeId) return [];
    const source = ROOT_NODES.find((n) => n.id === focusNodeId);
    if (!source) return [];
    return source.relatedTopics
      .map((topic) => {
        const target = ROOT_NODES.find((n) => n.id === topic.targetId);
        if (!target) return null;
        const mx = (source.x + target.x) / 2;
        const my = (source.y + target.y) / 2 - 42;
        return {
          id: `${source.id}-${target.id}`,
          d: `M${source.x},${source.y} Q${mx},${my} ${target.x},${target.y}`,
        };
      })
      .filter((t): t is { id: string; d: string } => Boolean(t));
  }, [focusNodeId]);

  const activePulseBranches = useMemo(() => {
    if (!focusNodeId) {
      return ROOT_BRANCHES.filter((b) =>
        ["p-tap-main", "s-lat-right-1", "h-myc-web-1"].includes(b.id)
      );
    }
    return ROOT_BRANCHES.filter((b) => activeBranchSet?.has(b.id)).slice(0, 6);
  }, [focusNodeId, activeBranchSet]);

  const handlePatMyco = useCallback(() => {
    setBubbleOpen(true);
    setPatCount((prev) => {
      const next = prev + 1;
      if (patResetRef.current) window.clearTimeout(patResetRef.current);
      patResetRef.current = window.setTimeout(() => {
        setPatCount(0);
      }, 6500);

      if (next >= 5) {
        setShocked(true);
        setPatMessage(MYCO_MESSAGES.shocked);
        if (shockTimerRef.current) window.clearTimeout(shockTimerRef.current);
        shockTimerRef.current = window.setTimeout(() => {
          setShocked(false);
          setPatMessage(null);
          setPatCount(0);
        }, 4200);
      } else {
        setShocked(false);
        const factIdx = (next - 1) % MYCO_MESSAGES.patFacts.length;
        setPatMessage(MYCO_MESSAGES.patFacts[factIdx]);
      }
      return next;
    });
  }, []);

  const handleSoilReactMyco = useCallback(
    (line: string) => {
      setPatMessage(null);
      setShocked(false);
      setSoilLabNote(line);
      setBubbleOpen(true);
      mycoDrawer.markInteracted();
    },
    [mycoDrawer]
  );

  const handleSelectNode = useCallback(
    (id: RootNodeId) => {
      setSelectedHorizon(null);
      setSoilLabNote(null);
      setSelectedNodeId(id);
      setPatMessage(null);
      setShocked(false);
      setBubbleOpen(true);
      mycoDrawer.markInteracted();
      setDiscovered((prev) => {
        if (prev.has(id)) return prev;
        const next = new Set(prev);
        next.add(id);
        return next;
      });
    },
    [mycoDrawer]
  );

  const handleSelectHorizon = useCallback(
    (horizon: SoilProfileHorizon) => {
      setSelectedHorizon(horizon);
      setSoilLabNote(horizon.mycoNote);
      setPatMessage(null);
      setShocked(false);
      setBubbleOpen(true);
      mycoDrawer.markInteracted();
    },
    [mycoDrawer]
  );

  const handleSoilPhaseChange = useCallback(
    (phase: SoilPhase) => {
      setSoilPhase(phase);
      if (phase === "forming" || phase === "wind" || phase === "ready") {
        setPatMessage(null);
        setShocked(false);
        setBubbleOpen(true);
        mycoDrawer.markInteracted();
      }
    },
    [mycoDrawer]
  );

  const handleOpenAtlasTopic = useCallback((topicId: string) => {
    window.dispatchEvent(
      new CustomEvent("mycelium:open-topic", { detail: { topicId } })
    );
    window.setTimeout(() => {
      const target =
        document.getElementById("atlas-article") ??
        document.getElementById("atlas");
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  }, []);

  const mycoMessage = useMemo(() => {
    if (patMessage) return patMessage;
    if (soilLabNote) return soilLabNote;
    if (soilPhase === "forming" || soilPhase === "roots") return MYCO_MESSAGES.soilForming;
    if (soilPhase === "wind") return MYCO_MESSAGES.soilWind;
    if (hoveredNodeId) {
      const n = ROOT_NODES.find((item) => item.id === hoveredNodeId);
      if (n) return n.mycoLine;
    }
    if (selectedHorizon) return selectedHorizon.mycoNote;
    if (selectedNode) return selectedNode.mycoLine;
    if (soilPhase === "ready") return MYCO_MESSAGES.soilReady;
    if (discovered.size === ROOT_NODES.length) return MYCO_MESSAGES.completed;
    if (discovered.size > 0) {
      return MYCO_MESSAGES.hintMore(ROOT_NODES.length - discovered.size);
    }
    return MYCO_MESSAGES.arrival;
  }, [patMessage, soilLabNote, soilPhase, hoveredNodeId, selectedHorizon, selectedNode, discovered.size]);

  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointerShift({ x: nx, y: ny });
  };

  const selectedHorizonCode: HorizonCode | null = selectedHorizon?.code ?? null;

  return (
    <div
      id="root-network"
      ref={sectionRef}
      className="relative scroll-mt-20 bg-[linear-gradient(180deg,#050504_0%,#090907_52%,#060605_100%)] py-14 sm:py-16 lg:py-20"
    >
      <AmbientPollen tone="forest" />

      <div className="relative z-10 mx-auto max-w-[92rem] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <ContentTag type="DISCOVERY" tone="dark" />
              <span className="font-mono text-[0.78rem] tracking-[0.18em] text-botanical-sage uppercase">
                Underground Explorer · 10 Discovery Nodes
              </span>
            </div>
            <BotanicalHeadingReveal
              as="h3"
              tone="dark"
              direction="rtl"
              className="text-chapter-title font-serif font-bold text-botanical-cream"
            >
              Living Root Ecosystem
            </BotanicalHeadingReveal>
            <BotanicalFlowerReveal tone="dark" direction="ltr" className="mt-5">
              <p className="max-w-[58ch] text-[1.1rem] leading-[1.68] text-botanical-moss/92">
                Explore primary roots, legume nodules, water uptake, and fungal
                hyphae across the full canvas — click any node and open{" "}
                <strong className="font-medium text-botanical-cream">
                  Ask Myco
                </strong>{" "}
                whenever you want the guide column beside you.
              </p>
            </BotanicalFlowerReveal>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-3 px-2 py-2 font-mono text-[0.75rem] tracking-[0.12em] text-botanical-cream">
              <Compass className="h-4 w-4 text-botanical-sage" strokeWidth={1.5} />
              <span>
                Explored:{" "}
                <strong className="font-medium text-botanical-moss">
                  {discovered.size} / {ROOT_NODES.length}
                </strong>
              </span>
            </div>
            <MycoToolbarButton
              open={mycoDrawer.open}
              onToggle={() =>
                mycoDrawer.open ? mycoDrawer.closeMyco() : mycoDrawer.openMyco()
              }
            />
          </div>
        </div>

        {/* Smooth Flex Layout — Full width until user clicks to open Myco's side column */}
        <div className="flex flex-col gap-7 lg:flex-row lg:items-start">
          {/* MAIN FLEX COLUMN: Root Ecosystem + Animated Soil Profile + Knowledge Graph */}
          <div className="min-w-0 flex-1 space-y-12 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
            {/* 1. Interactive 10-Node SVG Root Network framed by growing organic roots */}
            <BotanicalColumnFrame tone="dark" variant="roots" depth={1}>
            <div
              onPointerMove={handleCanvasPointerMove}
              onPointerLeave={() => setPointerShift({ x: 0, y: 0 })}
              className="relative overflow-hidden bg-[radial-gradient(ellipse_at_54%_42%,rgba(44,58,42,0.58)_0%,rgba(14,34,25,0.98)_74%)]"
            >
              {/* Top legend strip distinguishing plant roots, hyphae & nodules */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-botanical-sage/30 px-4 py-2.5 font-mono text-[0.7rem] tracking-[0.12em] text-botanical-moss/90 uppercase">
                <span>0 cm · Forest Floor</span>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-[3px] w-4 bg-[#e3d6c0]" />
                    Roots
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-[1.5px] w-4 bg-[#c2d1c1]" />
                    Hyphae
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#b98a73]" />
                    Nodules
                  </span>
                </div>
              </div>

              <div
                className="relative w-full"
                style={{
                  aspectRatio: `${ROOT_VIEWBOX.width} / ${ROOT_VIEWBOX.height}`,
                }}
              >
                <svg
                  viewBox={`0 0 ${ROOT_VIEWBOX.width} ${ROOT_VIEWBOX.height}`}
                  className="absolute inset-0 h-full w-full"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <filter id="rootGlow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="3.2" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Subtle soil depth strata lines */}
                  <g opacity="0.24">
                    <path
                      d="M0,196 C320,184 690,210 1060,190 C1220,182 1320,198 1400,192"
                      stroke="#8ba77a"
                      strokeWidth="0.9"
                      strokeDasharray="4 8"
                    />
                    <path
                      d="M0,486 C340,470 710,508 1040,480 C1210,468 1310,488 1400,484"
                      stroke="#8ba77a"
                      strokeWidth="0.9"
                      strokeDasharray="4 8"
                    />
                  </g>

                  {/* Layer 1: Primary & Secondary Roots */}
                  <g
                    ref={layerPrimaryRef}
                    style={{
                      transform: `translate3d(${pointerShift.x * -10}px, ${pointerShift.y * -8}px, 0)`,
                      transition: "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    {ROOT_BRANCHES.filter(
                      (b) => b.layer === "primary" || b.layer === "secondary"
                    ).map((branch) => {
                      const isConnected = activeBranchSet?.has(branch.id) ?? false;
                      const isDimmed = Boolean(activeBranchSet) && !isConnected;
                      return (
                        <path
                          key={branch.id}
                          data-net-path
                          d={branch.d}
                          stroke={isConnected ? "#f7edd7" : "#e3d6c0"}
                          strokeWidth={
                            isConnected
                              ? branch.strokeWidth + 1.2
                              : branch.strokeWidth
                          }
                          strokeOpacity={
                            isConnected
                              ? 0.98
                              : isDimmed
                                ? branch.opacity * 0.24
                                : branch.opacity
                          }
                          strokeLinecap="round"
                          filter={isConnected ? "url(#rootGlow)" : undefined}
                          className="transition-[stroke-opacity,stroke,stroke-width] duration-300"
                        />
                      );
                    })}

                    {/* Rosy-ochre legume root nodules */}
                    {ROOT_NODULE_MARKERS.map((m, idx) => (
                      <circle
                        key={idx}
                        cx={m.cx}
                        cy={m.cy}
                        r={m.r}
                        fill="#b98a73"
                        fillOpacity={
                          focusNodeId === "root-nodules" ? 0.98 : 0.72
                        }
                        stroke="#f3f2e7"
                        strokeWidth={focusNodeId === "root-nodules" ? 1.4 : 0.8}
                      />
                    ))}
                  </g>

                  {/* Layer 2: Fine Feeder Roots & Pale-Sage Fungal Hyphae */}
                  <g
                    ref={layerFineRef}
                    style={{
                      transform: `translate3d(${pointerShift.x * 14}px, ${pointerShift.y * 10}px, 0)`,
                      transition: "transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    {ROOT_BRANCHES.filter(
                      (b) => b.layer === "fine" || b.layer === "hyphae"
                    ).map((branch) => {
                      const isConnected = activeBranchSet?.has(branch.id) ?? false;
                      const isDimmed = Boolean(activeBranchSet) && !isConnected;
                      const baseColor =
                        branch.layer === "hyphae" ? "#c2d1c1" : "#d8c4a0";
                      return (
                        <path
                          key={branch.id}
                          data-net-path
                          d={branch.d}
                          stroke={isConnected ? "#f5ead6" : baseColor}
                          strokeWidth={
                            isConnected
                              ? branch.strokeWidth + 0.9
                              : branch.strokeWidth
                          }
                          strokeOpacity={
                            isConnected
                              ? 0.95
                              : isDimmed
                                ? branch.opacity * 0.2
                                : branch.opacity
                          }
                          strokeLinecap="round"
                          filter={isConnected ? "url(#rootGlow)" : undefined}
                          className="transition-[stroke-opacity,stroke,stroke-width] duration-300"
                        />
                      );
                    })}
                  </g>

                  {/* Curved discovery connection threads */}
                  {discoveryThreads.length > 0 && (
                    <g opacity="0.82">
                      {discoveryThreads.map((thread) => (
                        <path
                          key={thread.id}
                          d={thread.d}
                          stroke="#d5e0c8"
                          strokeWidth="1.25"
                          strokeDasharray="5 6"
                          strokeLinecap="round"
                          filter="url(#rootGlow)"
                        />
                      ))}
                    </g>
                  )}

                  {/* Traveling water/nutrient pulse particles */}
                  {!reducedMotion &&
                    activePulseBranches.map((branch, idx) => (
                      <circle
                        key={`pulse-${branch.id}-${focusNodeId ?? "idle"}`}
                        r={focusNodeId ? 3.8 : 2.6}
                        fill={branch.layer === "hyphae" ? "#d5e0c8" : "#f3dfad"}
                        opacity={focusNodeId ? 0.95 : 0.72}
                        filter="url(#rootGlow)"
                      >
                        <animateMotion
                          dur={`${4.2 + (idx % 3) * 1.1}s`}
                          repeatCount="indefinite"
                          path={branch.d}
                          begin={`${idx * -0.9}s`}
                        />
                      </circle>
                    ))}
                </svg>

                {/* 10 Accessible HTML Discovery Nodes */}
                {ROOT_NODES.map((node) => {
                  const isSelected = !selectedHorizon && selectedNodeId === node.id;
                  const isHovered = hoveredNodeId === node.id;
                  const isNearby = nearbyNodeSet.has(node.id);
                  const isFound = discovered.has(node.id);

                  return (
                    <div
                      key={node.id}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                      style={{
                        left: `${node.leftPct}%`,
                        top: `${node.topPct}%`,
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => handleSelectNode(node.id)}
                        onMouseEnter={() => setHoveredNodeId(node.id)}
                        onMouseLeave={() => setHoveredNodeId(null)}
                        onFocus={() => setHoveredNodeId(node.id)}
                        onBlur={() => setHoveredNodeId(null)}
                        aria-pressed={isSelected}
                        aria-label={`${node.label} (${node.latinName}) — ${isFound ? "discovered" : "discover"}`}
                        className="group relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-botanical-cream sm:h-11 sm:w-11"
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute inset-1 rounded-full border transition-all duration-300 ${
                            isSelected || isHovered
                              ? "scale-125 border-botanical-cream bg-botanical-moss/25"
                              : isNearby
                                ? "scale-110 border-botanical-sage/80 bg-botanical-sage/12"
                                : "node-pulse border-botanical-moss/45 bg-forest-950/35"
                          }`}
                        />

                        <motion.span
                          aria-hidden="true"
                          animate={{
                            scale: isSelected ? 1.32 : isHovered ? 1.18 : 1,
                          }}
                          transition={{ type: "spring", stiffness: 350, damping: 22 }}
                          className={`relative block h-3 w-3 rounded-full border-2 transition-colors ${
                            isSelected
                              ? "border-botanical-cream bg-botanical-moss shadow-[0_0_14px_rgba(213,224,200,0.95)]"
                              : node.kind === "symbiosis"
                                ? "border-botanical-cream bg-[#b98a73]"
                                : isFound
                                  ? "border-botanical-moss bg-botanical-cream"
                                  : "border-botanical-cream bg-botanical-forest group-hover:bg-botanical-sage"
                          }`}
                        />

                        <span
                          className={`pointer-events-none absolute top-full left-1/2 mt-1 -translate-x-1/2 whitespace-nowrap border px-1.5 py-0.5 font-mono text-[0.65rem] tracking-[0.1em] uppercase transition-all duration-200 ${
                            isSelected || isHovered
                              ? "border-botanical-moss/80 bg-botanical-forest/96 text-botanical-cream opacity-100"
                              : "hidden border-botanical-sage/26 bg-forest-950/90 text-botanical-moss opacity-90 xl:block"
                          }`}
                        >
                          {node.label}
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Quick-select pill bar for tablet/mobile effortless tapping */}
              <div className="flex flex-wrap gap-2 border-t border-botanical-sage/18 bg-forest-950/80 px-4 py-3 xl:hidden">
                {ROOT_NODES.map((node) => {
                  const active = !selectedHorizon && selectedNodeId === node.id;
                  const done = discovered.has(node.id);
                  return (
                    <button
                      key={`mob-${node.id}`}
                      type="button"
                      onClick={() => handleSelectNode(node.id)}
                      className={`cursor-pointer border px-2.5 py-1.5 font-mono text-[0.7rem] tracking-[0.08em] uppercase transition-colors ${
                        active
                          ? "border-botanical-cream bg-botanical-canopy text-botanical-cream"
                          : done
                            ? "border-botanical-sage/45 text-botanical-moss"
                            : "border-botanical-sage/20 text-botanical-sage"
                      }`}
                    >
                      {node.label}
                    </button>
                  );
                })}
              </div>
            </div>
            </BotanicalColumnFrame>

            {/* 2. Interactive Soil Laboratory (02 · Soil) framed by growing roots & leaves */}
            <BotanicalColumnFrame tone="dark" variant="mixed" depth={2}>
            <SoilExplorer
              selectedHorizonCode={selectedHorizonCode}
              onSelectHorizon={handleSelectHorizon}
              onPhaseChange={handleSoilPhaseChange}
              onReactMyco={handleSoilReactMyco}
              onOpenAtlasTopic={handleOpenAtlasTopic}
            />
            </BotanicalColumnFrame>

            {/* 3. Underground Knowledge Graph Connections */}
            <BotanicalColumnFrame tone="dark" variant="vines" depth={2}>
            <div className="bg-forest-950/55 p-6 sm:p-7">
              <p className="font-mono text-[0.72rem] tracking-[0.18em] text-botanical-sage uppercase">
                Underground Knowledge Network
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {UNDERGROUND_KNOWLEDGE_CHAINS.map((chain) => (
                  <div
                    key={chain.id}
                    className="border border-botanical-sage/18 bg-botanical-forest/55 p-4"
                  >
                    <h4 className="font-serif text-[1.25rem] text-botanical-cream">
                      {chain.title}
                    </h4>
                    <div className="mt-3 flex flex-wrap items-center gap-y-2">
                      {chain.topicIds.map((tid, idx) => {
                        const topic = getTopicById(tid);
                        if (!topic) return null;
                        return (
                          <div key={tid} className="inline-flex items-center">
                            <button
                              type="button"
                              onClick={() => handleOpenAtlasTopic(tid)}
                              className="cursor-pointer border border-botanical-sage/25 px-2 py-1 font-mono text-[0.68rem] tracking-[0.06em] text-botanical-moss transition-colors hover:border-botanical-cream hover:bg-botanical-canopy/75 hover:text-botanical-cream"
                            >
                              {topic.title}
                            </button>
                            {idx < chain.topicIds.length - 1 && (
                              <ArrowRight
                                className="mx-1 h-3 w-3 text-botanical-sage/70"
                                strokeWidth={1.6}
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            </BotanicalColumnFrame>
          </div>

          {/* RIGHT FLEX COLUMN: Dedicated Myco Drawer (only rendered when clicked open) */}
          <MycoSideColumn open={mycoDrawer.open}>
            <div id="myco-companion-panel" className="scroll-mt-24">
              <MycoGuidePanel
                mycoMessage={mycoMessage}
                bubbleOpen={bubbleOpen}
                onToggleBubble={() => setBubbleOpen((open) => !open)}
                onPat={handlePatMyco}
                patCount={patCount}
                shocked={shocked}
                discoveredCount={discovered.size}
                totalNodes={ROOT_NODES.length}
                selectedNode={selectedHorizon ? null : selectedNode}
                selectedHorizon={selectedHorizon}
                onSelectRootNode={handleSelectNode}
                onOpenAtlasTopic={handleOpenAtlasTopic}
                onClearSelection={() => {
                  setSelectedNodeId(null);
                  setSelectedHorizon(null);
                }}
                onClosePanel={mycoDrawer.closeMyco}
              />
            </div>
          </MycoSideColumn>
        </div>

        {/* Floating corner prompt shown only after user starts interacting inside #underground */}
        <MycoHelpPrompt
          visible={mycoDrawer.showFloatingPrompt}
          label="Need help? Ask Myco"
          onOpen={mycoDrawer.openMyco}
          onDismiss={mycoDrawer.dismissPrompt}
        />
      </div>
    </div>
  );
}
