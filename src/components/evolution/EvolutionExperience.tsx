"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ChevronDown, ChevronUp, MessageCircle, X } from "lucide-react";
import {
  EVOLUTION_CHAPTERS,
  type EvolutionViewId,
} from "@/data/evolutionTimeline";
import { MycoCompanion } from "@/components/visuals/MycoCompanion";
import { MycoAskDrawer } from "@/components/visuals/MycoAskDrawer";
import { BotanicalColumnFrame } from "@/components/botanical/BotanicalColumnFrame";
import { MYCO_MESSAGES } from "@/data/mycoDialogue";
import { prefersReducedMotion } from "@/lib/gsap";
import { PhylogeneticTree } from "./PhylogeneticTree";
import { EvolutionChapter1 } from "./EvolutionChapter1";
import { EvolutionChapter2 } from "./EvolutionChapter2";
import { EvolutionChapter3 } from "./EvolutionChapter3";
import { EvolutionChapter4 } from "./EvolutionChapter4";
import { EvolutionChapter5 } from "./EvolutionChapter5";
import { EvolutionChapter6 } from "./EvolutionChapter6";
import { EvolutionChapter7 } from "./EvolutionChapter7";

const JOURNAL_KEY = "mycelium-evolution-journal-v1";

interface MycoContext {
  title: string;
  period: string;
  note: string;
  deepDetail?: string;
}

export function EvolutionExperience() {
  const router = useRouter();
  const [view, setView] = useState<EvolutionViewId>("tree");
  const [visited, setVisited] = useState<Set<EvolutionViewId>>(() => new Set(["tree"]));
  const [discoveredGroups, setDiscoveredGroups] = useState<Set<string>>(() => new Set());
  const [discoveredNodes, setDiscoveredNodes] = useState<Set<string>>(() => new Set());

  const [transitionBanner, setTransitionBanner] = useState<{
    from: string;
    to: string;
    title: string;
  } | null>(null);

  const [mycoOpen, setMycoOpen] = useState(true);
  const [deepOpen, setDeepOpen] = useState(false);
  const [mycoCtx, setMycoCtx] = useState<MycoContext>({
    title: EVOLUTION_CHAPTERS[0].title,
    period: EVOLUTION_CHAPTERS[0].period,
    note: EVOLUTION_CHAPTERS[0].mycoIntro,
    deepDetail:
      "Minimum fossil dates record the oldest preserved evidence — evolutionary divergence often began earlier than the first fossilized spores or stems.",
  });
  const [patCount, setPatCount] = useState(0);
  const [shocked, setShocked] = useState(false);

  // Hydrate saved Field Journal safely from sessionStorage
  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(JOURNAL_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as { v?: EvolutionViewId[]; g?: string[]; n?: string[] };
      const t = window.setTimeout(() => {
        if (parsed.v) setVisited(new Set(parsed.v));
        if (parsed.g) setDiscoveredGroups(new Set(parsed.g));
        if (parsed.n) setDiscoveredNodes(new Set(parsed.n));
      }, 0);
      return () => window.clearTimeout(t);
    } catch {
      // ignore storage issues
    }
  }, []);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(
        JOURNAL_KEY,
        JSON.stringify({
          v: Array.from(visited),
          g: Array.from(discoveredGroups),
          n: Array.from(discoveredNodes),
        })
      );
    } catch {
      // ignore storage issues
    }
  }, [visited, discoveredGroups, discoveredNodes]);

  const current =
    EVOLUTION_CHAPTERS.find((c) => c.id === view) ?? EVOLUTION_CHAPTERS[0];

  const openAtlas = useCallback(
    (topicId: string) => {
      router.push("/#atlas");
      window.setTimeout(() => {
        window.dispatchEvent(
          new CustomEvent("mycelium:open-topic", { detail: { topicId } })
        );
      }, 350);
    },
    [router]
  );

  const trackDiscovery = useCallback((kind: "group" | "node", id: string) => {
    if (kind === "group") setDiscoveredGroups((prev) => new Set(prev).add(id));
    else setDiscoveredNodes((prev) => new Set(prev).add(id));
  }, []);

  const updateMyco = useCallback(
    (title: string, period: string, note: string, deepDetail?: string) => {
      setDeepOpen(false);
      setMycoCtx({ title, period, note, deepDetail });
    },
    []
  );

  const switchView = useCallback(
    (next: EvolutionViewId) => {
      if (next === view) return;
      const fromMeta = EVOLUTION_CHAPTERS.find((c) => c.id === view);
      const toMeta = EVOLUTION_CHAPTERS.find((c) => c.id === next);
      if (!toMeta) return;

      const update = () => {
        setView(next);
        setVisited((prev) => new Set(prev).add(next));
        setDeepOpen(false);
        setMycoCtx({
          title: toMeta.title,
          period: toMeta.period,
          note: toMeta.mycoIntro,
        });
      };

      if (prefersReducedMotion()) {
        update();
        return;
      }

      setTransitionBanner({
        from: fromMeta?.period ?? ">470 Ma",
        to: toMeta.period,
        title: toMeta.title,
      });

      window.setTimeout(() => {
        update();
      }, 300);
      window.setTimeout(() => {
        setTransitionBanner(null);
      }, 880);
    },
    [view]
  );

  const handlePat = () => {
    const next = patCount + 1;
    setPatCount(next);
    if (next % 5 === 0) {
      setShocked(true);
      setMycoCtx((prev) => ({ ...prev, note: MYCO_MESSAGES.shocked }));
      window.setTimeout(() => setShocked(false), 3600);
    } else {
      setShocked(false);
      setMycoCtx((prev) => ({
        ...prev,
        note: MYCO_MESSAGES.patFacts[(next - 1) % MYCO_MESSAGES.patFacts.length],
      }));
    }
  };

  return (
    <div className="section-evolution-brown min-h-screen text-[#f5ece1]">
      {/* Geological Time-Travel Transition Stratum Curtain */}
      <AnimatePresence>
        {transitionBanner && (
          <motion.div
            key="geo-curtain"
            initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 0 100%)" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center bg-[linear-gradient(180deg,#1a110b_0%,#2b1c12_52%,#160e08_100%)] px-6 text-center"
          >
            <p className="font-mono text-xs tracking-[0.26em] text-[#ffd166] uppercase">
              {transitionBanner.from} → {transitionBanner.to}
            </p>
            <p className="mt-3 font-serif text-[clamp(2.2rem,1.6rem+2.5vw,3.8rem)] leading-tight text-[#f8efe3]">
              {transitionBanner.title}
            </p>
            <span className="mt-5 h-px w-48 bg-gradient-to-r from-transparent via-[#c79e72] to-transparent" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#c79e72]/20 bg-[#1c120b]/92 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-[98rem] flex-wrap items-center justify-between gap-3 px-5 sm:px-8 lg:px-10">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 border-b border-[#c79e72]/40 pb-1 font-mono text-[0.7rem] tracking-[0.12em] text-[#e6ceb2] uppercase transition-colors hover:border-white hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Monograph</span>
            </Link>
            <div>
              <p className="font-mono text-[0.65rem] tracking-[0.18em] text-[#c79e72] uppercase">
                06 · The Green Timeline
              </p>
              <h1 className="font-serif text-xl leading-none text-[#f8efe3] sm:text-2xl">
                A Journey Through Plant Evolution
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMycoOpen((v) => !v)}
            className="inline-flex cursor-pointer items-center gap-2 border-b border-[#c79e72]/45 pb-1 font-mono text-[0.7rem] tracking-[0.14em] text-[#f5ece1] uppercase hover:border-white"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>{mycoOpen ? "Hide Myco (More Space)" : "Ask Myco"}</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[98rem] px-5 pt-7 pb-20 sm:px-8 lg:px-10">
        {/* Chapter Switcher (Tree + ALL 7 Chapters) */}
        <nav
          aria-label="Evolution chapters"
          className="mb-7 flex gap-5 overflow-x-auto border-b border-[#c79e72]/22 py-3"
        >
          {EVOLUTION_CHAPTERS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => switchView(ch.id)}
              className={`shrink-0 cursor-pointer border-b-2 pb-1 font-mono text-[0.7rem] tracking-[0.08em] uppercase transition-colors ${
                view === ch.id
                  ? "border-[#ffd166] text-botanical-cream"
                  : visited.has(ch.id)
                    ? "border-botanical-sage/45 text-botanical-moss hover:text-botanical-cream"
                    : "border-transparent text-botanical-sage/80 hover:text-botanical-cream"
              }`}
            >
              {ch.index} · {ch.shortLabel}
            </button>
          ))}
        </nav>

        {/* Main Flex Layout + Sleek Contextual Myco Column */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          <BotanicalColumnFrame
            tone="dark"
            variant="mixed"
            depth={3}
            className="min-w-0 flex-1"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={view}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
              >
                {view === "tree" && (
                  <PhylogeneticTree
                    onSelectNode={(n) => {
                      trackDiscovery("node", n.id);
                      updateMyco(
                        n.shortLabel,
                        n.approxPeriod,
                        n.mycoLine,
                        `${n.fossilEvidence} — ${n.uncertaintyNote}`
                      );
                    }}
                    onOpenTopic={openAtlas}
                    onOpenChapter={(cid) => switchView(cid)}
                  />
                )}
                {view === "ch1" && (
                  <EvolutionChapter1
                    onSelectNode={(n) => {
                      trackDiscovery("node", n.id);
                      updateMyco(n.label, n.sublabel ?? ">~470 Ma", n.mycoLine, n.evidenceNote);
                    }}
                    onOpenTopic={openAtlas}
                    onNextChapter={() => switchView("ch2")}
                  />
                )}
                {view === "ch2" && (
                  <EvolutionChapter2
                    onSelectNode={(n) => {
                      trackDiscovery("node", n.id);
                      updateMyco(n.label, n.sublabel ?? "~470–450 Ma", n.mycoLine, n.evidenceNote);
                    }}
                    onOpenTopic={openAtlas}
                    onNextChapter={() => switchView("ch3")}
                  />
                )}
                {view === "ch3" && (
                  <EvolutionChapter3
                    onSelectNode={(n) => {
                      trackDiscovery("node", n.id);
                      updateMyco(n.label, n.sublabel ?? "~435–400 Ma", n.mycoLine, n.evidenceNote);
                    }}
                    onOpenTopic={openAtlas}
                    onBackToTree={() => switchView("tree")}
                  />
                )}
                {view === "ch4" && (
                  <EvolutionChapter4
                    onMycoUpdate={updateMyco}
                    onOpenTopic={openAtlas}
                    onTrackDiscovery={trackDiscovery}
                    onNextChapter={() => switchView("ch5")}
                  />
                )}
                {view === "ch5" && (
                  <EvolutionChapter5
                    onMycoUpdate={updateMyco}
                    onOpenTopic={openAtlas}
                    onTrackDiscovery={trackDiscovery}
                    onNextChapter={() => switchView("ch6")}
                  />
                )}
                {view === "ch6" && (
                  <EvolutionChapter6
                    onMycoUpdate={updateMyco}
                    onOpenTopic={openAtlas}
                    onTrackDiscovery={trackDiscovery}
                    onNextChapter={() => switchView("ch7")}
                  />
                )}
                {view === "ch7" && (
                  <EvolutionChapter7
                    visitedChapters={visited}
                    discoveredGroups={discoveredGroups}
                    discoveredNodes={discoveredNodes}
                    onMycoUpdate={updateMyco}
                    onOpenTopic={openAtlas}
                    onJumpChapter={(cid) => switchView(cid)}
                    onTrackDiscovery={trackDiscovery}
                  />
                )}
              </motion.div>
            </AnimatePresence>

            <p className="mt-6 font-mono text-[0.68rem] leading-relaxed text-botanical-sage/85">
              Sources:{" "}
              <a href="https://www.botanic.cam.ac.uk/learning/trails/plant-evolution/" target="_blank" rel="noreferrer" className="underline hover:text-botanical-cream">Cambridge Botanic Garden</a>,{" "}
              <a href="https://openstax.org/books/biology-2e/pages/25-1-early-plant-life" target="_blank" rel="noreferrer" className="underline hover:text-botanical-cream">OpenStax (§25.1)</a>,{" "}
              <a href="https://openstax.org/books/biology-2e/pages/26-1-evolution-of-seed-plants" target="_blank" rel="noreferrer" className="underline hover:text-botanical-cream">OpenStax (§26.1)</a>,{" "}
              <a href="https://www.bgs.ac.uk/discovering-geology/fossils-and-geological-time/plants-2/" target="_blank" rel="noreferrer" className="underline hover:text-botanical-cream">British Geological Survey</a>,{" "}
              <a href="https://www.kew.org/science" target="_blank" rel="noreferrer" className="underline hover:text-botanical-cream">Kew Science</a>, and{" "}
              <a href="https://carollee.labs.wisc.edu/Evolution410_Reading/MajorEventsEvolutionLandPlants.pdf" target="_blank" rel="noreferrer" className="underline hover:text-botanical-cream">University of Wisconsin Evolution Reading</a>. Dates represent approximate minimum fossil markers, not exact lineage origins.
            </p>
          </BotanicalColumnFrame>

          {/* Sleek Contextual Myco Column */}
          <AnimatePresence>
            {mycoOpen && (
              <motion.aside
                key="evo-myco-panel"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 24 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="w-full shrink-0 bg-[#261810]/90 p-4 shadow-2xl backdrop-blur-md lg:sticky lg:top-24 lg:w-[19rem]"
              >
                <div className="mb-3 flex items-center justify-between border-b border-[#c79e72]/22 pb-2.5">
                  <span className="font-mono text-[0.66rem] tracking-[0.14em] text-[#ffd166] uppercase">
                    Inspecting: {mycoCtx.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMycoOpen(false)}
                    aria-label="Hide Myco guide"
                    className="flex h-6 w-6 cursor-pointer items-center justify-center text-[#e6ceb2] hover:text-white"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>

                <p className="mb-3 font-mono text-[0.62rem] tracking-[0.12em] text-botanical-sage uppercase">
                  {mycoCtx.period}
                </p>

                <MycoCompanion
                  message={mycoCtx.note}
                  bubbleOpen
                  onToggleBubble={() => setMycoOpen(false)}
                  onPat={handlePat}
                  patCount={patCount}
                  shocked={shocked}
                  expression={shocked ? "shocked" : "happy"}
                  discoveredCount={visited.size}
                  totalCount={EVOLUTION_CHAPTERS.length}
                  highlighted
                />

                {mycoCtx.deepDetail && (
                  <div className="mt-4 border-t border-botanical-sage/20 pt-3">
                    <button
                      type="button"
                      onClick={() => setDeepOpen((d) => !d)}
                      className="flex w-full cursor-pointer items-center justify-between font-mono text-[0.66rem] tracking-[0.12em] text-botanical-moss uppercase hover:text-botanical-cream"
                    >
                      <span>{deepOpen ? "Hide Evidence Note" : "Explain Deeper"}</span>
                      {deepOpen ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <AnimatePresence>
                      {deepOpen && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden pt-2 text-[0.82rem] leading-relaxed text-botanical-moss/92"
                        >
                          {mycoCtx.deepDetail}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                )}

                <p className="mt-3 font-mono text-[0.6rem] text-botanical-sage/70 uppercase">
                  Active Stage: {current.shortLabel} · Visited: {visited.size}/8
                </p>
              </motion.aside>
            )}
          </AnimatePresence>
        </div>
      </main>
      <MycoAskDrawer />
    </div>
  );
}