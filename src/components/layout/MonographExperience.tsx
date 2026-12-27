"use client";

import { useState } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingChapterNav } from "@/components/layout/FloatingChapterNav";
import { HeroSection } from "@/components/sections/HeroSection";
import { EditorialPrologue } from "@/components/sections/EditorialPrologue";
import { BotanicalDnaInterlude } from "@/components/sections/BotanicalDnaInterlude";
import { UndergroundTransition } from "@/components/sections/UndergroundTransition";
import { TreeTransitionInterlude } from "@/components/sections/TreeTransitionInterlude";
import { LivingLeafLab } from "@/components/leaf/LivingLeafLab";
import { PlantSurvivalLab } from "@/components/survival/PlantSurvivalLab";
import { EcosystemWorldPortal } from "@/components/ecosystem/EcosystemWorldPortal";
import { EvolutionPortal } from "@/components/evolution/EvolutionPortal";
import { KnowledgeExplorer } from "@/components/knowledge/KnowledgeExplorer";
import { MycoAskDrawer } from "@/components/visuals/MycoAskDrawer";

import type { SectionTone } from "@/components/ui/SkyToneSwitch";

export function MonographExperience() {
  const [theme, setTheme] = useState<SectionTone>("dark");

  return (
    <>
      <SiteHeader />
      <FloatingChapterNav theme={theme} onChangeTheme={setTheme} />
      <main id="main-content">
        <HeroSection />
        <EditorialPrologue tone={theme} />
        <BotanicalDnaInterlude />
        <UndergroundTransition tone={theme === "light" ? "journal" : "forest"} />
        <TreeTransitionInterlude />
        <LivingLeafLab tone={theme} />
        <PlantSurvivalLab tone={theme} />
        <EcosystemWorldPortal tone={theme} />
        <EvolutionPortal tone={theme} />
        <KnowledgeExplorer tone={theme} />
      </main>
      <SiteFooter />
      <MycoAskDrawer />
    </>
  );
}
