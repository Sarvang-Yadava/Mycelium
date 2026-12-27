"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LEAF_LAB_STAGES, type LeafLabStageId } from "@/data/livingLeafLab";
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
import { MycoLeafPanel } from "./MycoLeafPanel";
import { LeafIntro } from "./LeafIntro";
import { LeafAnatomyExplorer } from "./LeafAnatomyExplorer";
import { StomataGame } from "./StomataGame";
import { ChloroplastExplorer } from "./ChloroplastExplorer";
import { LightReactionsGame } from "./LightReactionsGame";
import { CalvinCycleGame } from "./CalvinCycleGame";
import { PhotosynthesisLab } from "./PhotosynthesisLab";
import { GreenhouseRescue } from "./GreenhouseRescue";

const TOTAL_DISCOVERIES = 28;

export function LivingLeafLab({ tone = "dark" }: { tone?: SectionTone }) {
  const [stageId, setStageId] = useState<LeafLabStageId>("intro");
  const [mycoNote, setMycoNote] = useState(LEAF_LAB_STAGES[0].defaultNote);
  const [mycoExpression, setMycoExpression] = useState<MycoExpression>("idle");
  const [activeTopicId, setActiveTopicId] = useState<string>(LEAF_LAB_STAGES[0].topicId);
  const [discoveries, setDiscoveries] = useState<Set<string>>(() => new Set(["stage-intro"]));
  const [completedScenarios, setCompletedScenarios] = useState<Set<string>>(() => new Set());
  const [completedExps, setCompletedExps] = useState<Set<string>>(() => new Set());
  const [solvedLevels, setSolvedLevels] = useState<Set<string>>(() => new Set());
  const [badgeEarned, setBadgeEarned] = useState(false);
  const isLight = tone === "light";

  const mycoDrawer = useMycoDrawer({ sectionId: "leaf-lab" });
  const stage = LEAF_LAB_STAGES.find((s) => s.id === stageId) ?? LEAF_LAB_STAGES[0];

  const markDiscovery = useCallback((id: string) => {
    mycoDrawer.markInteracted();
    setDiscoveries((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  }, [mycoDrawer]);

  const handleMycoNote = useCallback(
    (note: string, expression: MycoExpression = "curious") => {
      mycoDrawer.markInteracted();
      setMycoNote(note);
      setMycoExpression(expression);
    },
    [mycoDrawer]
  );

  const goToStage = useCallback(
    (id: LeafLabStageId) => {
      setStageId(id);
      const next = LEAF_LAB_STAGES.find((s) => s.id === id);
      if (next) {
        setMycoNote(next.defaultNote);
        setMycoExpression("idle");
        setActiveTopicId(next.topicId);
      }
      markDiscovery(`stage-${id}`);
    },
    [markDiscovery]
  );

  const openAtlasTopic = useCallback((topicId: string) => {
    window.dispatchEvent(new CustomEvent("mycelium:open-topic", { detail: { topicId } }));
    window.setTimeout(() => {
      document.getElementById("atlas-article")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  }, []);

  return (
    <section
      id="leaf-lab"
      data-surface={isLight ? "paper" : "soil"}
      data-section-id="survival"
      className={`relative scroll-mt-20 overflow-x-clip transition-colors duration-700 ${
        isLight
          ? "section-leaf-green-light text-botanical-forest"
          : "section-leaf-green text-botanical-cream"
      }`}
    >
      <div className="mx-auto max-w-[92rem] px-6 pt-24 pb-24 sm:px-10 sm:pt-28 lg:px-14 lg:pb-28">
        {/* 03 · Leaves Header */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <BotanicalSpecimenUnit
                src="/images/units/bro-plant-3.svg"
                alt="Illustrated botanical leaf plant specimen"
                width={46}
                height={58}
                tone={isLight ? "light" : "dark"}
                motionKind="sway"
                shape="circle"
              />
              <SpinningWhiteFlower size={34} tone={isLight ? "light" : "dark"} direction={1} turns={220} />
              <ContentTag type="EXPERIMENT" tone={isLight ? "light" : "dark"} />
              <span className={`font-mono text-[0.78rem] tracking-[0.2em] uppercase ${isLight ? "text-botanical-fern" : "text-botanical-sage"}`}>
                03 · Leaves
              </span>
            </div>
            <BotanicalHeadingReveal
              as="h2"
              tone={isLight ? "light" : "dark"}
              direction="rtl"
              className={`text-chapter-title font-serif font-bold ${isLight ? "text-botanical-forest" : "text-botanical-cream"}`}
            >
              The Living <span className={`italic ${isLight ? "text-botanical-fern" : "text-botanical-moss"}`}>Leaf Lab</span>
            </BotanicalHeadingReveal>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
            <BotanicalFlowerReveal tone={isLight ? "light" : "dark"} direction="ltr">
              <p className={`max-w-[48ch] text-[1.1rem] leading-[1.7] ${isLight ? "text-ink-secondary" : "text-botanical-moss/92"}`}>
                Travel from sunlit leaf veins into stacked thylakoids and the
                Calvin cycle—testing limiting factors and rescuing a struggling
                conservatory. Open{" "}
                <strong className={`font-semibold ${isLight ? "text-botanical-forest" : "text-botanical-cream"}`}>
                  Ask Myco
                </strong>{" "}
                anytime you want a guide beside you.
              </p>
            </BotanicalFlowerReveal>
            <MycoToolbarButton
              open={mycoDrawer.open}
              onToggle={() =>
                mycoDrawer.open ? mycoDrawer.closeMyco() : mycoDrawer.openMyco()
              }
            />
          </div>
        </div>

        {/* Stage Navigation Strip (freeflow underline tabs) */}
        <nav
          aria-label="Living Leaf Lab stages"
          className="mt-10 flex gap-5 overflow-x-auto border-b border-botanical-moss/25 py-3"
        >
          {LEAF_LAB_STAGES.map((st) => {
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
                      : "border-[#e9f8e4] text-[#f5fff1]"
                    : isLight
                      ? "border-transparent text-botanical-canopy/75 hover:border-botanical-fern/60 hover:text-botanical-forest"
                      : "border-transparent text-botanical-moss/80 hover:border-botanical-moss/60 hover:text-white"
                }`}
              >
                {st.index} · {st.shortLabel}
              </button>
            );
          })}
        </nav>

        {/* Smooth Flex Layout — Organic root & leaf growing frame (no rigid box) */}
        <div className="mt-8 flex flex-col gap-7 lg:flex-row lg:items-start">
          <BotanicalColumnFrame
            tone={isLight ? "light" : "dark"}
            variant="mixed"
            depth={2}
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
                {stageId === "intro" && (
                  <LeafIntro
                    onEnterLeaf={() => goToStage("anatomy")}
                    onMycoNote={handleMycoNote}
                  />
                )}

                {stageId === "anatomy" && (
                  <LeafAnatomyExplorer
                    discoveredIds={discoveries}
                    onDiscoverPart={(part) => {
                      markDiscovery(`leaf-${part.id}`);
                      setActiveTopicId(part.topicId);
                      handleMycoNote(part.mycoNote, "curious");
                    }}
                    onJumpToStage={(s) => goToStage(s)}
                    onOpenTopic={openAtlasTopic}
                  />
                )}

                {stageId === "stomata" && (
                  <StomataGame
                    onMycoNote={handleMycoNote}
                    completedScenarios={completedScenarios}
                    onCompleteScenario={(id) => {
                      setCompletedScenarios((prev) => new Set(prev).add(id));
                      markDiscovery(`stoma-${id}`);
                    }}
                  />
                )}

                {stageId === "chloroplast" && (
                  <ChloroplastExplorer
                    discoveredIds={discoveries}
                    onDiscoverPart={(part) => {
                      markDiscovery(`cp-${part.id}`);
                      handleMycoNote(part.mycoNote, "curious");
                    }}
                    onJumpToStage={(s) => goToStage(s)}
                  />
                )}

                {stageId === "light" && (
                  <LightReactionsGame
                    onMycoNote={handleMycoNote}
                    onComplete={() => markDiscovery("complete-light-rxns")}
                    onJumpCalvin={() => goToStage("calvin")}
                  />
                )}

                {stageId === "calvin" && (
                  <CalvinCycleGame
                    onMycoNote={handleMycoNote}
                    onComplete={() => markDiscovery("complete-calvin")}
                    onJumpLab={() => goToStage("lab")}
                  />
                )}

                {stageId === "lab" && (
                  <PhotosynthesisLab
                    onMycoNote={handleMycoNote}
                    completedExps={completedExps}
                    onCompleteExp={(id) => {
                      setCompletedExps((prev) => new Set(prev).add(id));
                      markDiscovery(`lab-${id}`);
                    }}
                  />
                )}

                {stageId === "greenhouse" && (
                  <GreenhouseRescue
                    onMycoNote={handleMycoNote}
                    solvedLevels={solvedLevels}
                    onSolveLevel={(id) => {
                      setSolvedLevels((prev) => new Set(prev).add(id));
                      markDiscovery(`gh-${id}`);
                    }}
                    onBadgeEarned={() => setBadgeEarned(true)}
                  />
                )}
              </motion.div>
            </AnimatePresence>

            {/* Reference Provenance Strip */}
            <p className={`mt-5 font-mono text-[0.68rem] leading-relaxed ${isLight ? "text-ink-muted" : "text-botanical-sage/85"}`}>
              Educational framing informed by OpenStax Biology 2e (Ch. 8 &amp; 30), HHMI BioInteractive Photosynthesis, LabXchange (NGSS &amp; NCERT Ch. 13), Northwestern NetLogo Chloroplasts &amp; Food, ISPR SUN e-Book, and OSPSGX 3-Factors Lab — linked inside The Botanical Atlas below.
            </p>
          </BotanicalColumnFrame>

          {/* Dedicated Right Flex Column (only rendered when user clicks to open Myco) */}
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
              badgeEarned={badgeEarned}
              onOpenTopic={openAtlasTopic}
              onClosePanel={mycoDrawer.closeMyco}
            />
          </MycoSideColumn>
        </div>

        {/* Quiet corner help prompt shown after user starts interacting inside #leaf-lab */}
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
