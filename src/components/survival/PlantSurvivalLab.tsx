"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Award } from "lucide-react";
import {
  SURVIVAL_ACHIEVEMENTS,
  SURVIVAL_STAGES,
  type BiomeDiscovery,
  type BiomeId,
  type SurvivalStageId,
} from "@/data/survivalLab";
import { BotanicalHeadingReveal } from "@/components/botanical/BotanicalHeadingReveal";
import { BotanicalFlowerReveal } from "@/components/botanical/BotanicalFlowerReveal";
import { BotanicalColumnFrame } from "@/components/botanical/BotanicalColumnFrame";
import { BotanicalSpecimenUnit } from "@/components/botanical/BotanicalSpecimenUnit";
import { SpinningWhiteFlower } from "@/components/botanical/SpinningWhiteFlower";
import { ContentTag } from "@/components/ui/ContentTag";
import type { SectionTone } from "@/components/ui/SkyToneSwitch";
import type { MycoExpression } from "@/components/visuals/MycoCompanion";
import {
  MycoHelpPrompt,
  MycoSideColumn,
  MycoToolbarButton,
  useMycoDrawer,
} from "@/components/visuals/MycoPresenceShell";
import { MycoLeafPanel } from "@/components/leaf/MycoLeafPanel";
import { FourWorldsIntro } from "./FourWorldsIntro";
import { BiomeExplorer } from "./BiomeExplorer";
import { AdaptationLab } from "./AdaptationLab";
import { DesignSurvivorGame } from "./DesignSurvivorGame";
import { DisasterMissions } from "./DisasterMissions";
import { FieldJournalPanel, UnknownIslandChallenge } from "./UnknownIslandAndJournal";

const JOURNAL_STORAGE_KEY = "mycelium-field-journal-v1";
const TOTAL_DISCOVERIES = 28;

export function PlantSurvivalLab({ tone = "dark" }: { tone?: SectionTone }) {
  const [stageId, setStageId] = useState<SurvivalStageId>("worlds");
  const [activeBiome, setActiveBiome] = useState<BiomeId>("desert");
  const [mycoNote, setMycoNote] = useState(SURVIVAL_STAGES[0].defaultNote);
  const [mycoExpression, setMycoExpression] = useState<MycoExpression>("idle");
  const [activeTopicId, setActiveTopicId] = useState<string>(SURVIVAL_STAGES[0].topicId);
  const [discoveries, setDiscoveries] = useState<Set<string>>(() => new Set(["desert-cactus"]));
  const [speciesIds, setSpeciesIds] = useState<Set<string>>(() => new Set(["carnegiea-gigantea"]));
  const [achievements, setAchievements] = useState<Set<string>>(() => new Set());
  const [solvedDisasters, setSolvedDisasters] = useState<Set<string>>(() => new Set());
  const [toast, setToast] = useState<string | null>(null);
  const isLight = tone === "light";

  const mycoDrawer = useMycoDrawer({ sectionId: "survival-lab" });
  const stage = SURVIVAL_STAGES.find((s) => s.id === stageId) ?? SURVIVAL_STAGES[0];

  // Hydrate saved session journal safely
  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(JOURNAL_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as {
        d?: string[];
        s?: string[];
        a?: string[];
        m?: string[];
      };
      const t = window.setTimeout(() => {
        if (parsed.d) setDiscoveries(new Set(parsed.d));
        if (parsed.s) setSpeciesIds(new Set(parsed.s));
        if (parsed.a) setAchievements(new Set(parsed.a));
        if (parsed.m) setSolvedDisasters(new Set(parsed.m));
      }, 0);
      return () => window.clearTimeout(t);
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(
        JOURNAL_STORAGE_KEY,
        JSON.stringify({
          d: Array.from(discoveries),
          s: Array.from(speciesIds),
          a: Array.from(achievements),
          m: Array.from(solvedDisasters),
        })
      );
    } catch {
      // Ignore storage errors
    }
  }, [discoveries, speciesIds, achievements, solvedDisasters]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 3200);
  }, []);

  const handleMycoNote = useCallback(
    (note: string, expression: MycoExpression = "curious") => {
      mycoDrawer.markInteracted();
      setMycoNote(note);
      setMycoExpression(expression);
    },
    [mycoDrawer]
  );

  const unlockAchievement = useCallback(
    (id: string, note: string) => {
      mycoDrawer.markInteracted();
      setAchievements((prev) => {
        if (prev.has(id)) return prev;
        const next = new Set(prev);
        next.add(id);
        const found = SURVIVAL_ACHIEVEMENTS.find((a) => a.id === id);
        if (found) showToast(`Unlocked: ${found.title}`);
        return next;
      });
      setMycoNote(note);
      setMycoExpression("happy");
    },
    [mycoDrawer, showToast]
  );

  const goToStage = useCallback(
    (id: SurvivalStageId) => {
      setStageId(id);
      const next = SURVIVAL_STAGES.find((s) => s.id === id);
      if (next) {
        setMycoNote(next.defaultNote);
        setMycoExpression("idle");
        setActiveTopicId(next.topicId);
      }
      mycoDrawer.markInteracted();
    },
    [mycoDrawer]
  );

  const handleDiscover = useCallback(
    (item: BiomeDiscovery) => {
      mycoDrawer.markInteracted();
      setDiscoveries((prev) => new Set(prev).add(item.id));
      setActiveTopicId(item.topicId);
      if (item.speciesId) {
        setSpeciesIds((prev) => {
          if (prev.has(item.speciesId!)) return prev;
          showToast(`Journal updated: ${item.label}`);
          return new Set(prev).add(item.speciesId!);
        });
      }
    },
    [mycoDrawer, showToast]
  );

  const openAtlasTopic = useCallback((topicId: string) => {
    window.dispatchEvent(new CustomEvent("mycelium:open-topic", { detail: { topicId } }));
    window.setTimeout(() => {
      document.getElementById("atlas-article")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  }, []);

  return (
    <section
      id="survival-lab"
      data-surface={isLight ? "paper" : "soil"}
      data-section-id="adaptations"
      className={`relative scroll-mt-20 overflow-x-clip transition-colors duration-700 ${
        isLight
          ? "journal-chapter-surface text-botanical-forest"
          : "section-survival-green text-botanical-cream"
      }`}
    >
      <div className="mx-auto max-w-[92rem] px-6 pt-24 pb-24 sm:px-10 sm:pt-28 lg:px-14 lg:pb-28">
        {/* 04 · Survival Header */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <SpinningWhiteFlower size={38} tone={isLight ? "light" : "dark"} direction={-1} turns={240} />
              <ContentTag type="EXPERIMENT" tone={isLight ? "light" : "dark"} />
              <span className={`font-mono text-[0.78rem] tracking-[0.2em] uppercase ${isLight ? "text-botanical-fern" : "text-botanical-sage"}`}>
                04 · Survival
              </span>
            </div>
            <BotanicalHeadingReveal
              as="h2"
              tone={isLight ? "light" : "dark"}
              direction="ltr"
              className={`text-chapter-title font-serif font-bold ${isLight ? "text-botanical-forest" : "text-botanical-cream"}`}
            >
              The Plant <span className={`italic ${isLight ? "text-botanical-fern" : "text-botanical-moss"}`}>Survival Lab</span>
            </BotanicalHeadingReveal>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
            <div className="flex items-end gap-4">
              <BotanicalSpecimenUnit
                src="/images/People of Brooklyn - Mountains 1.png"
                alt="Hand-illustrated sunlit mountains and evergreen conifer"
                width={108}
                height={88}
                tone={isLight ? "light" : "dark"}
                motionKind="float"
                shape="arch"
                className="hidden sm:inline-flex"
              />
              <BotanicalSpecimenUnit
                src="/images/units/bro-plant-4.svg"
                alt="Illustrated hardy potted plant specimen"
                width={48}
                height={62}
                tone={isLight ? "light" : "dark"}
                motionKind="sway"
                shape="circle"
                className="hidden sm:inline-flex"
              />
            </div>
            <BotanicalFlowerReveal tone={isLight ? "light" : "dark"} direction="rtl">
              <p className={`max-w-[48ch] text-[1.1rem] leading-[1.7] ${isLight ? "text-ink-secondary" : "text-botanical-moss/92"}`}>
                Step across desert heat, rainforest canopies, salty mangrove
                coasts, and arctic permafrost—designing hypothetical plants and
                logging verified species in your Field Journal.
              </p>
            </BotanicalFlowerReveal>
            <div className="flex flex-wrap items-center gap-2.5">
              {toast && (
                <span className="inline-flex items-center gap-1.5 border border-botanical-moss/55 bg-botanical-canopy px-3 py-1.5 font-mono text-[0.7rem] text-botanical-cream">
                  <Award className="h-3.5 w-3.5" />
                  {toast}
                </span>
              )}
              <MycoToolbarButton
                open={mycoDrawer.open}
                onToggle={() =>
                  mycoDrawer.open ? mycoDrawer.closeMyco() : mycoDrawer.openMyco()
                }
              />
            </div>
          </div>
        </div>

        {/* Stage Navigation Tabs (freeflow underline tabs) */}
        <nav
          aria-label="Plant Survival Lab stages"
          className="mt-10 flex gap-5 overflow-x-auto border-b border-botanical-sage/22 py-3"
        >
          {SURVIVAL_STAGES.map((st) => {
            const active = st.id === stageId;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => goToStage(st.id)}
                className={`shrink-0 cursor-pointer border-b-2 pb-1.5 font-mono text-[0.72rem] tracking-[0.12em] uppercase transition-colors ${
                  active
                    ? isLight
                      ? "border-botanical-forest text-botanical-forest"
                      : "border-botanical-cream text-botanical-cream"
                    : isLight
                      ? "border-transparent text-botanical-canopy/75 hover:border-botanical-fern/60 hover:text-botanical-forest"
                      : "border-transparent text-botanical-moss/80 hover:border-botanical-moss/60 hover:text-botanical-cream"
                }`}
              >
                {st.index} · {st.shortLabel}
              </button>
            );
          })}
        </nav>

        {/* Smooth Flex Two-Column Layout — Organic root & leaf growing frame */}
        <div className="mt-8 flex flex-col gap-7 lg:flex-row lg:items-start">
          <BotanicalColumnFrame
            tone={isLight ? "light" : "dark"}
            variant="mixed"
            depth={3}
            className="min-w-0 flex-1 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={stageId}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                {stageId === "worlds" && (
                  <FourWorldsIntro
                    discoveredIds={discoveries}
                    onSelectBiome={(biome) => {
                      setActiveBiome(biome);
                      goToStage("explorer");
                    }}
                  />
                )}

                {stageId === "explorer" && (
                  <BiomeExplorer
                    activeBiome={activeBiome}
                    onChangeBiome={setActiveBiome}
                    discoveredIds={discoveries}
                    onDiscover={handleDiscover}
                    onCompleteGame={unlockAchievement}
                    onMycoNote={handleMycoNote}
                    onOpenTopic={openAtlasTopic}
                  />
                )}

                {stageId === "adaptation-lab" && (
                  <AdaptationLab
                    onMycoNote={handleMycoNote}
                    onOpenTopic={openAtlasTopic}
                  />
                )}

                {stageId === "builder" && (
                  <DesignSurvivorGame
                    onMycoNote={handleMycoNote}
                    onComplete={(note) => unlockAchievement("adaptation-architect", note)}
                  />
                )}

                {stageId === "disasters" && (
                  <DisasterMissions
                    onMycoNote={handleMycoNote}
                    solvedIds={solvedDisasters}
                    onSolveMission={(id) => setSolvedDisasters((prev) => new Set(prev).add(id))}
                  />
                )}

                {stageId === "island" && (
                  <UnknownIslandChallenge
                    completed={achievements.has("field-researcher")}
                    onMycoNote={handleMycoNote}
                    onComplete={() =>
                      unlockAchievement(
                        "field-researcher",
                        "Amazing fieldwork! You integrated salt handling, wind shelter, and water conservation for the composite island."
                      )
                    }
                  />
                )}

                {stageId === "journal" && (
                  <FieldJournalPanel
                    discoveredSpeciesIds={speciesIds}
                    achievements={achievements}
                    onOpenTopic={openAtlasTopic}
                  />
                )}
              </motion.div>
            </AnimatePresence>

            <p className={`mt-5 font-mono text-[0.68rem] leading-relaxed ${isLight ? "text-ink-muted" : "text-botanical-sage/85"}`}>
              Species names, families, and native distributions verified against Kew Plants of the World Online (POWO), GBIF, Smithsonian Natural History, National Geographic Education, and FAO coastal mangrove synthesis. Simulations are qualitative educational trade-off previews, not calibrated evolutionary fitness predictions.
            </p>
          </BotanicalColumnFrame>

          <MycoSideColumn open={mycoDrawer.open}>
            <MycoLeafPanel
              stageLabel={stage.shortLabel}
              stageIndex={stage.index}
              mission={stage.mission}
              note={mycoNote}
              hint={stage.hint}
              expression={mycoExpression}
              discoveredCount={Math.min(TOTAL_DISCOVERIES, discoveries.size)}
              totalCount={TOTAL_DISCOVERIES}
              topicId={activeTopicId}
              badgeEarned={achievements.has("field-researcher")}
              onOpenTopic={openAtlasTopic}
              onClosePanel={mycoDrawer.closeMyco}
            />
          </MycoSideColumn>
        </div>

        <MycoHelpPrompt
          visible={mycoDrawer.showFloatingPrompt}
          label="Need help? Ask Myco"
          onOpen={mycoDrawer.openMyco}
          onDismiss={mycoDrawer.dismissPrompt}
        />
      </div>
    </section>
  );
}
