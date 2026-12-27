"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  Compass,
  Droplets,
  Flower2,
  GitFork,
  Layers,
  Leaf,
  Mountain,
  Sprout,
  Sun,
  Trees,
} from "lucide-react";
import { ALL_TOPICS, getTopicById } from "@/content";
import type { BotanicalTopic } from "@/content/schema";
import {
  ATLAS_CATEGORIES,
  findCategoryForTopic,
  type AtlasCategoryDef,
} from "@/data/atlasCategories";
import { BotanicalHeadingReveal } from "@/components/botanical/BotanicalHeadingReveal";
import { BotanicalFlowerReveal } from "@/components/botanical/BotanicalFlowerReveal";
import { BotanicalSpecimenUnit } from "@/components/botanical/BotanicalSpecimenUnit";
import { ContentTag } from "@/components/ui/ContentTag";
import type { SectionTone } from "@/components/ui/SkyToneSwitch";
import { AtlasParticleBurst } from "./AtlasParticleBurst";
import { AtlasLinkedList } from "./AtlasLinkedList";

type ShatterPhase =
  | "idle"
  | "detach"
  | "strike"
  | "shatter"
  | "expand"
  | "linked"
  | "returning";

function CategorySymbol({
  symbol,
  isDark,
}: {
  symbol: AtlasCategoryDef["symbol"];
  isDark: boolean;
}) {
  const cls = isDark
    ? "h-5 w-5 text-white/75 transition-colors group-hover:text-[#ffd166]"
    : "h-5 w-5 text-neutral-600 transition-colors group-hover:text-[#102d23]";
  switch (symbol) {
    case "algae": return <Droplets className={cls} strokeWidth={1.6} />;
    case "land": return <Sprout className={cls} strokeWidth={1.6} />;
    case "vascular": return <GitFork className={cls} strokeWidth={1.6} />;
    case "spore": return <Leaf className={cls} strokeWidth={1.6} />;
    case "seed": return <Sprout className={cls} strokeWidth={1.6} />;
    case "flower": return <Flower2 className={cls} strokeWidth={1.6} />;
    case "diversity": return <Compass className={cls} strokeWidth={1.6} />;
    case "adapt": return <Mountain className={cls} strokeWidth={1.6} />;
    case "soil": return <Layers className={cls} strokeWidth={1.6} />;
    case "light": return <Sun className={cls} strokeWidth={1.6} />;
    case "anatomy": return <Leaf className={cls} strokeWidth={1.6} />;
    case "eco": return <Trees className={cls} strokeWidth={1.6} />;
  }
}

/** Deterministic shatter vector radiating outward from the struck array slot */
function getShatterVector(index: number, struckIndex: number) {
  const delta = index - struckIndex;
  const side = delta >= 0 ? 1 : -1;
  const mag = Math.abs(delta);
  const seed = Math.sin((index + 1) * 91.7 + struckIndex * 13.3);
  return {
    x: side * (54 + mag * 38 + Math.abs(seed) * 28),
    y: 78 + (index % 3) * 38 + Math.abs(seed) * 48,
    rotate: side * (22 + mag * 12 + seed * 36),
    scale: 0.35 + (index % 2) * 0.12,
    delay: Math.min(0.16, mag * 0.022),
  };
}

export function KnowledgeExplorer({ tone = "dark" }: { tone?: SectionTone }) {
  const [activeCatId, setActiveCatId] = useState<string | null>(null);
  const [hoveredCatId, setHoveredCatId] = useState<string | null>(null);
  const [phase, setPhase] = useState<ShatterPhase>("idle");
  const [burstCount, setBurstCount] = useState(0);
  const [shockKey, setShockKey] = useState(0);
  const [targetTopicId, setTargetTopicId] = useState<string | undefined>(undefined);
  const timersRef = useRef<number[]>([]);
  const stageRef = useRef<HTMLDivElement>(null);

  const isDark = tone === "dark";

  const reducedMotion = useSyncExternalStore(
    (cb) => {
      const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
      mql.addEventListener("change", cb);
      return () => mql.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  }, []);

  /**
   * 4-beat physical array sequence:
   * 1. detach: clicked box lifts cleanly above the horizontal array row
   * 2. strike: box plunges downward ONCE to hit the array row
   * 3. shatter: shockwave ring + all other 11 boxes scatter/tumble/fade outward
   * 4. expand -> linked: clicked box expands into full info + particle burst + linked list
   */
  const openCategory = useCallback(
    (catId: string, jumpTopicId?: string) => {
      clearTimers();
      setActiveCatId(catId);
      setTargetTopicId(jumpTopicId);

      if (reducedMotion) {
        setPhase("linked");
        return;
      }

      setPhase("detach");
      schedule(() => {
        setPhase("strike");
        setShockKey((k) => k + 1);
      }, 280);
      schedule(() => {
        setPhase("shatter");
      }, 450);
      schedule(() => {
        setBurstCount((n) => n + 1);
        setPhase("expand");
      }, 860);
      schedule(() => {
        setPhase("linked");
      }, 1300);
    },
    [clearTimers, reducedMotion, schedule]
  );

  /** Hide expanded knowledge back out and reassemble the horizontal array line */
  const closeCategory = useCallback(() => {
    clearTimers();
    if (reducedMotion) {
      setActiveCatId(null);
      setTargetTopicId(undefined);
      setPhase("idle");
      return;
    }
    setPhase("returning");
    schedule(() => {
      setActiveCatId(null);
      setTargetTopicId(undefined);
      setPhase("idle");
    }, 420);
  }, [clearTimers, reducedMotion, schedule]);

  // Preserve ALL global cross-links across /, /ecosystem, and /evolution
  useEffect(() => {
    const onOpenTopic = (e: Event) => {
      const topicId = (e as CustomEvent<{ topicId?: string }>).detail?.topicId;
      if (!topicId || !getTopicById(topicId)) return;
      const cat = findCategoryForTopic(topicId) ?? ATLAS_CATEGORIES[0];
      openCategory(cat.id, topicId);
      window.setTimeout(() => {
        stageRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 120);
    };
    window.addEventListener("mycelium:open-topic", onOpenTopic);
    return () => window.removeEventListener("mycelium:open-topic", onOpenTopic);
  }, [openCategory]);

  const struckIndex = useMemo(
    () => Math.max(0, ATLAS_CATEGORIES.findIndex((c) => c.id === activeCatId)),
    [activeCatId]
  );

  const activeCategory = useMemo(
    () => ATLAS_CATEGORIES.find((c) => c.id === activeCatId) ?? null,
    [activeCatId]
  );

  const activeTopics = useMemo<BotanicalTopic[]>(() => {
    if (!activeCategory) return [];
    return activeCategory.entryIds
      .map((id) => getTopicById(id))
      .filter((t): t is BotanicalTopic => Boolean(t));
  }, [activeCategory]);

  const hoveredCat = useMemo(
    () => ATLAS_CATEGORIES.find((c) => c.id === hoveredCatId) ?? null,
    [hoveredCatId]
  );

  const handleJumpToTopic = useCallback(
    (topicId: string) => {
      const cat = findCategoryForTopic(topicId);
      if (!cat) return;
      if (cat.id === activeCatId) {
        setTargetTopicId(topicId);
      } else {
        openCategory(cat.id, topicId);
      }
    },
    [activeCatId, openCategory]
  );

  const showArrayRow =
    phase === "idle" || phase === "detach" || phase === "strike" || phase === "shatter";
  const showExpandedPanel = phase === "expand" || phase === "linked" || phase === "returning";

  return (
    <section
      id="atlas"
      data-surface={isDark ? "soil" : "paper"}
      data-section-id="atlas"
      className={`relative scroll-mt-20 overflow-x-clip transition-colors duration-700 ${
        isDark
          ? "section-atlas-black text-white"
          : "section-atlas-white text-neutral-950"
      }`}
    >
      <div className="mx-auto max-w-[94rem] px-5 pt-24 pb-28 sm:px-8 sm:pt-28 lg:px-12 lg:pb-32">
        {/* Freeflow Header — Zero enclosing box border */}
        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="pointer-events-none absolute -top-20 right-4 z-10 hidden lg:block">
            <BotanicalSpecimenUnit
              src="/images/units/amico-hanging-plants.svg"
              alt=""
              width={64}
              height={158}
              tone={isDark ? "dark" : "light"}
              motionKind="pendulum"
              paperBadge={isDark}
              shape="arch"
            />
          </div>

          <div className="lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <ContentTag type="SCIENCE" tone={isDark ? "dark" : "light"} />
              <span
                className={`font-mono text-[0.76rem] tracking-[0.18em] uppercase ${
                  isDark ? "text-neutral-400" : "text-neutral-600"
                }`}
              >
                07 · Central Index · {ALL_TOPICS.length} Linked Entries
              </span>
            </div>
            <BotanicalHeadingReveal
              as="h2"
              tone={isDark ? "dark" : "light"}
              direction="ltr"
              className={`text-chapter-title font-serif font-bold ${
                isDark ? "text-white" : "text-neutral-950"
              }`}
            >
              The Botanical{" "}
              <span
                className={`italic ${
                  isDark ? "text-botanical-moss" : "text-botanical-fern"
                }`}
              >
                Atlas
              </span>
            </BotanicalHeadingReveal>
          </div>

          <div className="lg:col-span-5">
            <BotanicalFlowerReveal tone={isDark ? "dark" : "light"} direction="rtl">
              <p
                className={`max-w-[46ch] text-[1.06rem] leading-[1.7] ${
                  isDark ? "text-neutral-300" : "text-neutral-700"
                }`}
              >
                A single indexed line of knowledge boxes. Hover any square to lift
                and inspect it — click to detach it, strike and shatter the array,
                and unfold its linked knowledge trail.
              </p>
            </BotanicalFlowerReveal>
          </div>
        </div>

        {/* Borderless Freeflow Array → Shatter → Expand Stage */}
        <div ref={stageRef} className="relative mt-14 min-h-[24rem]">
          {/* Impact Shockwave Ring emitted during strike */}
          <AnimatePresence>
            {phase === "strike" || phase === "shatter" ? (
              <motion.span
                key={`shock-${shockKey}`}
                aria-hidden="true"
                initial={{ scale: 0.25, opacity: 0.85 }}
                animate={{ scale: 6.5, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className={`pointer-events-none absolute top-[5.5rem] left-1/2 z-20 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 ${
                  isDark ? "border-[#ffd166]" : "border-neutral-900"
                }`}
              />
            ) : null}
          </AnimatePresence>

          {/* STAGE A: Plain Single Horizontal Line of Square Boxes */}
          <AnimatePresence mode="wait">
            {showArrayRow ? (
              <motion.div
                key="atlas-plain-line"
                initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
                animate={
                  phase === "strike"
                    ? { opacity: 1, y: [0, 8, -4, 0] }
                    : { opacity: 1, y: 0 }
                }
                exit={reducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: phase === "strike" ? 0.22 : 0.35 }}
                className="space-y-8"
              >
                <div
                  className={`flex flex-wrap items-center justify-between gap-2 font-mono text-[0.68rem] tracking-[0.18em] uppercase ${
                    isDark ? "text-neutral-500" : "text-neutral-500"
                  }`}
                >
                  <span>Array [01 … 12]</span>
                  <span>
                    {hoveredCat
                      ? `${hoveredCat.index} · ${hoveredCat.entryIds.length} Entries`
                      : "Hover to pop out · Click to strike & expand"}
                  </span>
                </div>

                {/* Single Plain Horizontal Line of Boxes */}
                <div className="relative overflow-x-auto pt-24 pb-10">
                  <div className="mx-auto flex w-max min-w-full flex-nowrap items-center justify-start gap-2.5 px-2 sm:gap-3 lg:justify-center">
                    {ATLAS_CATEGORIES.map((cat, idx) => {
                      const isStruck = activeCatId === cat.id;
                      const isOtherShattering =
                        (phase === "shatter" || phase === "strike") && !isStruck;
                      const vec = getShatterVector(idx, struckIndex);

                      return (
                        <motion.button
                          key={cat.id}
                          type="button"
                          disabled={phase !== "idle"}
                          onClick={() => openCategory(cat.id)}
                          onMouseEnter={() => phase === "idle" && setHoveredCatId(cat.id)}
                          onMouseLeave={() =>
                            phase === "idle" &&
                            setHoveredCatId((p) => (p === cat.id ? null : p))
                          }
                          onFocus={() => phase === "idle" && setHoveredCatId(cat.id)}
                          onBlur={() =>
                            phase === "idle" &&
                            setHoveredCatId((p) => (p === cat.id ? null : p))
                          }
                          animate={
                            isStruck && phase === "detach"
                              ? { y: -82, scale: 1.16, rotate: -3, opacity: 1, zIndex: 30 }
                              : isStruck && phase === "strike"
                                ? { y: 10, scale: 1.24, rotate: 0, opacity: 1, zIndex: 30 }
                                : isStruck && phase === "shatter"
                                  ? { y: -40, scale: 1.38, rotate: 0, opacity: 1, zIndex: 30 }
                                  : isOtherShattering && phase === "shatter"
                                    ? {
                                        x: vec.x,
                                        y: vec.y,
                                        rotate: vec.rotate,
                                        scale: vec.scale,
                                        opacity: 0,
                                      }
                                    : isOtherShattering && phase === "strike"
                                      ? { y: 5, scale: 0.96, opacity: 0.85 }
                                      : { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }
                          }
                          whileHover={
                            phase === "idle" && !reducedMotion
                              ? { y: -14, scale: 1.09 }
                              : undefined
                          }
                          whileTap={
                            phase === "idle" && !reducedMotion
                              ? { scale: 0.95 }
                              : undefined
                          }
                          transition={
                            isStruck && phase === "strike"
                              ? { duration: 0.16, ease: [0.6, 0, 1, 0.7] }
                              : isOtherShattering && phase === "shatter"
                                ? {
                                    duration: 0.56,
                                    delay: vec.delay,
                                    ease: [0.22, 1, 0.36, 1],
                                  }
                                : { type: "spring", stiffness: 260, damping: 20 }
                          }
                          aria-label={`Open ${cat.index} ${cat.title} (${cat.entryIds.length} entries)`}
                          className={`group relative flex h-[4.85rem] w-[4.85rem] shrink-0 cursor-pointer flex-col justify-between p-2.5 text-left transition-colors sm:h-[5.4rem] sm:w-[5.4rem] ${
                            isDark
                              ? isStruck
                                ? "bg-white text-black shadow-[0_18px_46px_rgba(255,209,102,0.32)]"
                                : "border border-white/22 bg-[#111111] text-white hover:border-[#ffd166] hover:bg-[#191919] hover:shadow-[0_14px_30px_rgba(255,209,102,0.16)]"
                              : isStruck
                                ? "bg-neutral-950 text-white shadow-[0_18px_42px_rgba(0,0,0,0.25)]"
                                : "border border-neutral-900/20 bg-neutral-50 text-neutral-950 hover:border-neutral-950 hover:bg-neutral-100 hover:shadow-[0_14px_28px_rgba(0,0,0,0.1)]"
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <span
                              className={`font-mono text-[0.62rem] tracking-[0.12em] ${
                                isStruck
                                  ? isDark
                                    ? "text-neutral-700"
                                    : "text-neutral-300"
                                  : isDark
                                    ? "text-neutral-400 group-hover:text-[#ffd166]"
                                    : "text-neutral-500 group-hover:text-neutral-950"
                              }`}
                            >
                              {cat.index}
                            </span>
                            <CategorySymbol symbol={cat.symbol} isDark={isStruck ? !isDark : isDark} />
                          </div>
                          <span className="line-clamp-2 font-serif text-[0.78rem] leading-[1.08] font-medium">
                            {cat.shortTitle}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Hover Pop-Out Info (freeflow, no enclosing border) */}
                <div className="min-h-[3.5rem] max-w-2xl">
                  <AnimatePresence mode="wait">
                    {hoveredCat ? (
                      <motion.div
                        key={hoveredCat.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18 }}
                      >
                        <p
                          className={`font-mono text-[0.68rem] tracking-[0.16em] uppercase ${
                            isDark ? "text-[#ffd166]" : "text-botanical-fern"
                          }`}
                        >
                          {hoveredCat.index} — {hoveredCat.title} · {hoveredCat.entryIds.length} Nodes
                        </p>
                        <p
                          className={`mt-1 text-[1rem] leading-relaxed ${
                            isDark ? "text-neutral-300" : "text-neutral-700"
                          }`}
                        >
                          {hoveredCat.description}
                        </p>
                      </motion.div>
                    ) : (
                      <motion.p
                        key="hover-prompt"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className={`font-serif text-[1.02rem] italic ${
                          isDark ? "text-neutral-500" : "text-neutral-500"
                        }`}
                      >
                        Move across any square in the array to preview its botanical domain, or click to shatter the row and expand its contents.
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>

          {/* STAGE B: Expanded Selected Box + Particle Burst + Linked List (and smooth hide-back-out!) */}
          <AnimatePresence>
            {showExpandedPanel && activeCategory && (
              <motion.div
                key={`expanded-${activeCategory.id}`}
                initial={
                  reducedMotion
                    ? undefined
                    : { opacity: 0, scale: 0.72, y: 24 }
                }
                animate={
                  phase === "returning"
                    ? { opacity: 0, scale: 0.68, y: 30 }
                    : { opacity: 1, scale: 1, y: 0 }
                }
                exit={
                  reducedMotion
                    ? undefined
                    : { opacity: 0, scale: 0.68, y: 24 }
                }
                transition={{ type: "spring", stiffness: 165, damping: 20 }}
                className="relative space-y-8 pt-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={closeCategory}
                    className={`inline-flex cursor-pointer items-center gap-2 border-b pb-1 font-mono text-[0.72rem] tracking-[0.14em] uppercase transition-colors ${
                      isDark
                        ? "border-white/35 text-neutral-300 hover:border-[#ffd166] hover:text-[#ffd166]"
                        : "border-neutral-900/35 text-neutral-700 hover:border-neutral-950 hover:text-neutral-950"
                    }`}
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Hide &amp; Reassemble Array</span>
                  </button>
                  <span
                    className={`font-mono text-[0.68rem] tracking-[0.16em] uppercase ${
                      isDark ? "text-neutral-400" : "text-neutral-500"
                    }`}
                  >
                    Index {activeCategory.index} / 12
                  </span>
                </div>

                {/* Expanded Focal Emblem + Title */}
                <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-10">
                  <div className="relative flex h-32 w-32 shrink-0 items-center justify-center">
                    <AtlasParticleBurst
                      burstKey={burstCount}
                      reducedMotion={reducedMotion}
                    />
                    <motion.div
                      initial={reducedMotion ? undefined : { scale: 0.78, rotate: -6 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 200, damping: 16 }}
                      className={`relative z-10 flex h-28 w-28 flex-col items-center justify-center ${
                        isDark
                          ? "bg-white text-black shadow-[0_20px_54px_rgba(255,209,102,0.22)]"
                          : "bg-neutral-950 text-white shadow-[0_20px_50px_rgba(0,0,0,0.2)]"
                      }`}
                    >
                      <span
                        className={`font-mono text-xs tracking-[0.2em] ${
                          isDark ? "text-neutral-600" : "text-neutral-300"
                        }`}
                      >
                        {activeCategory.index}
                      </span>
                      <div className="mt-2 scale-150">
                        <CategorySymbol symbol={activeCategory.symbol} isDark={!isDark} />
                      </div>
                    </motion.div>
                  </div>

                  <div>
                    <p
                      className={`font-mono text-[0.7rem] tracking-[0.2em] uppercase ${
                        isDark ? "text-[#ffd166]" : "text-botanical-fern"
                      }`}
                    >
                      Collection {activeCategory.index} · {activeTopics.length} Connected Entries
                    </p>
                    <h3
                      className={`mt-1 font-serif text-[clamp(2rem,1.5rem+1.8vw,3rem)] leading-tight ${
                        isDark ? "text-white" : "text-neutral-950"
                      }`}
                    >
                      {activeCategory.title}
                    </h3>
                    <p
                      className={`mt-1.5 max-w-[56ch] text-[1rem] leading-relaxed ${
                        isDark ? "text-neutral-300" : "text-neutral-700"
                      }`}
                    >
                      {activeCategory.description}
                    </p>
                  </div>
                </div>

                {/* Linked List Trail — Freeflow directly on pure black/white surface */}
                {phase === "linked" && (
                  <motion.div
                    initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.36 }}
                    className={`border-t pt-6 ${
                      isDark ? "border-white/14" : "border-neutral-900/12"
                    }`}
                  >
                    <AtlasLinkedList
                      key={`${activeCategory.id}-${targetTopicId ?? "start"}`}
                      category={activeCategory}
                      topics={activeTopics}
                      initialTopicId={targetTopicId}
                      reducedMotion={reducedMotion}
                      tone={isDark ? "dark" : "light"}
                      onJumpToTopic={handleJumpToTopic}
                    />
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
