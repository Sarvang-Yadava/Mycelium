"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, MessageCircle, X } from "lucide-react";
import {
  MODE_META,
  type EcosystemModeId,
} from "@/data/ecosystemSimulator";
import { MycoCompanion } from "@/components/visuals/MycoCompanion";
import { MycoAskDrawer } from "@/components/visuals/MycoAskDrawer";
import { BotanicalColumnFrame } from "@/components/botanical/BotanicalColumnFrame";
import { WebOfLifeIntro } from "./WebOfLifeIntro";
import { EcosystemSandbox } from "./EcosystemSandbox";
import { FoodWebBuilder } from "./FoodWebBuilder";
import { DecompositionLab, PollinationGame } from "./PollinationAndDecomposition";
import { EcosystemSimulationView, RestorationAndArchitect } from "./SimulationAndRestore";
import { MYCO_MESSAGES } from "@/data/mycoDialogue";

export function EcosystemSimulator() {
  const router = useRouter();
  const [mode, setMode] = useState<EcosystemModeId>("intro");
  const [placedIds, setPlacedIds] = useState<Set<string>>(
    () => new Set(["oak", "shrub", "grass", "wildflower", "pondweed", "grasshopper", "rabbit", "bee", "fungi", "earthworm"])
  );
  const [discovered, setDiscovered] = useState<Set<string>>(() => new Set(["oak", "grass", "wildflower", "fungi"]));
  const [achievements, setAchievements] = useState<Set<string>>(() => new Set());
  const [mycoOpen, setMycoOpen] = useState(true);
  const [mycoNote, setMycoNote] = useState(
    "Welcome to the Living Ecosystem Simulator! Everything is connected — click any tab or organism to explore. Tap × anytime to hide me."
  );
  const [patCount, setPatCount] = useState(0);
  const [shocked, setShocked] = useState(false);

  const currentMode = MODE_META.find((m) => m.id === mode) ?? MODE_META[0];

  const unlock = useCallback((id: string, note: string) => {
    setAchievements((prev) => new Set(prev).add(id));
    setMycoNote(note);
  }, []);

  const handlePat = () => {
    const next = patCount + 1;
    setPatCount(next);
    if (next % 5 === 0) {
      setShocked(true);
      setMycoNote(MYCO_MESSAGES.shocked);
      window.setTimeout(() => setShocked(false), 3600);
    } else {
      setShocked(false);
      setMycoNote(MYCO_MESSAGES.patFacts[(next - 1) % MYCO_MESSAGES.patFacts.length]);
    }
  };

  return (
    <div className="section-ecosystem-blue min-h-screen text-[#eef5fc]">
      {/* Dedicated Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#8fc0e6]/20 bg-[#07192b]/92 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-[92rem] flex-wrap items-center justify-between gap-3 px-5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 border-b border-[#8fc0e6]/40 pb-1 font-mono text-[0.7rem] tracking-[0.12em] text-[#b9d9f2] uppercase transition-colors hover:border-white hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Monograph</span>
            </Link>
            <div>
              <p className="font-mono text-[0.65rem] tracking-[0.18em] text-[#8fc0e6] uppercase">
                05 · Living Ecosystem Simulator
              </p>
              <h1 className="font-serif text-xl leading-none text-[#f4f8fc] sm:text-2xl">
                Everything Is Connected
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMycoOpen((v) => !v)}
            className="inline-flex cursor-pointer items-center gap-2 border-b border-[#8fc0e6]/45 pb-1 font-mono text-[0.7rem] tracking-[0.14em] text-[#eef5fc] uppercase hover:border-white"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>{mycoOpen ? "Hide Myco" : "Ask Myco"}</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-[92rem] px-5 pt-8 pb-20 sm:px-8 lg:px-12">
        {/* Mode Tab Bar */}
        <nav
          aria-label="Ecosystem simulator modes"
          className="mb-8 flex gap-5 overflow-x-auto border-b border-[#8fc0e6]/22 py-3"
        >
          {MODE_META.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setMode(m.id);
                setMycoNote(m.mission);
              }}
              className={`shrink-0 cursor-pointer border-b-2 pb-1.5 font-mono text-[0.7rem] tracking-[0.12em] uppercase transition-colors ${
                mode === m.id
                  ? "border-[#e6f3ff] text-white"
                  : "border-transparent text-[#9bc4e6]/80 hover:border-[#8fc0e6]/55 hover:text-[#eef5fc]"
              }`}
            >
              {m.index} · {m.shortLabel}
            </button>
          ))}
        </nav>

        {/* Smooth Flex Layout with Hideable Myco Companion Column */}
        <div className="flex flex-col gap-7 lg:flex-row lg:items-start">
          <BotanicalColumnFrame tone="dark" variant="mixed" depth={3} className="min-w-0 flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
              >
                {mode === "intro" && (
                  <WebOfLifeIntro onStartBuilding={() => setMode("sandbox")} />
                )}
                {mode === "sandbox" && (
                  <EcosystemSandbox
                    placedIds={placedIds}
                    onUpdatePlaced={(next, note) => {
                      setPlacedIds(next);
                      setMycoNote(note);
                      if (next.size >= 8) {
                        unlock("ecosystem-architect", note);
                      }
                    }}
                    onDiscover={(sp) => {
                      setDiscovered((prev) => {
                        const next = new Set(prev).add(sp.id);
                        if (next.size >= 6) {
                          unlock("biodiversity-detective", `Discovered ${next.size} species inside the valley!`);
                        }
                        return next;
                      });
                    }}
                    onOpenTopic={() => {
                      router.push("/#atlas");
                    }}
                  />
                )}
                {mode === "foodweb" && (
                  <FoodWebBuilder
                    onConnectCount={(count, note) => {
                      setMycoNote(note);
                      if (count >= 4) unlock("food-web-builder", note);
                    }}
                  />
                )}
                {mode === "pollination" && (
                  <PollinationGame
                    onMycoNote={setMycoNote}
                    onComplete={(note) => unlock("pollinator-protector", note)}
                  />
                )}
                {mode === "decomposition" && (
                  <DecompositionLab
                    onMycoNote={setMycoNote}
                    onComplete={(note) => unlock("soil-cycle-explorer", note)}
                  />
                )}
                {mode === "simulate" && (
                  <EcosystemSimulationView
                    placedIds={placedIds}
                    onMycoNote={setMycoNote}
                    onEventSolved={() => unlock("ecosystem-architect", "Balanced ecosystem decision logged!")}
                  />
                )}
                {mode === "restore" && (
                  <RestorationAndArchitect
                    achievements={achievements}
                    placedCount={placedIds.size}
                    onRestoreComplete={(note) => unlock("ecosystem-restorer", note)}
                  />
                )}
              </motion.div>
            </AnimatePresence>

            <p className="mt-5 font-mono text-[0.68rem] leading-relaxed text-botanical-sage/85">
              Sources: OpenStax Biology 2e, National Geographic Education, GBIF, FAO UN Decade on Ecosystem Restoration (fao.org/ecosystem-restoration/en/), and Pollinator Partnership (pollinator.org). Educational simulation rules illustrate ecological concepts qualitatively.
            </p>
          </BotanicalColumnFrame>

          {/* Hideable Myco Guide Overlay Column */}
          <AnimatePresence>
            {mycoOpen && (
              <motion.aside
                key="eco-myco-panel"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 24 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="w-full shrink-0 bg-[#0b233b]/88 p-5 shadow-2xl backdrop-blur-md lg:sticky lg:top-24 lg:w-[22rem] xl:w-[23.5rem]"
              >
                <div className="mb-4 flex items-center justify-between border-b border-[#8fc0e6]/22 pb-3">
                  <span className="font-mono text-[0.68rem] tracking-[0.16em] text-[#8ec4ed] uppercase">
                    Myco · {currentMode.shortLabel} Guide
                  </span>
                  <button
                    type="button"
                    onClick={() => setMycoOpen(false)}
                    aria-label="Hide Myco overlay"
                    className="flex h-7 w-7 cursor-pointer items-center justify-center text-[#b9d9f2] hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                <MycoCompanion
                  message={mycoNote}
                  bubbleOpen
                  onToggleBubble={() => setMycoOpen(false)}
                  onPat={handlePat}
                  patCount={patCount}
                  shocked={shocked}
                  expression={shocked ? "shocked" : "happy"}
                  discoveredCount={discovered.size}
                  totalCount={16}
                  highlighted
                />

                <div className="mt-5 border-t border-botanical-sage/20 pt-4 text-[0.88rem] text-botanical-moss/92">
                  <p className="font-mono text-[0.65rem] tracking-[0.14em] text-botanical-sage uppercase">
                    Hint
                  </p>
                  <p className="mt-1">{currentMode.hint}</p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-botanical-sage/20 pt-3 font-mono text-[0.68rem] text-botanical-sage uppercase">
                  <span>Badges: {achievements.size} / 6</span>
                  <span>Species: {placedIds.size}</span>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>
        </div>
      </main>
      <MycoAskDrawer />
    </div>
  );
}
