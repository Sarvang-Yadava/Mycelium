"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Compass, Layers, Microscope, Search } from "lucide-react";
import { PlantDetectiveLab } from "@/components/detective/PlantDetectiveLab";
import { BotanicalComparisonLab } from "@/components/detective/BotanicalComparisonLab";
import { AnatomyViewer } from "@/components/detective/AnatomyViewer";
import { HabitatInvestigationLab } from "@/components/detective/HabitatInvestigationLab";
import { DetectiveMagnifierBg } from "@/components/detective/DetectiveMagnifierBg";
import { MycoAskDrawer } from "@/components/visuals/MycoAskDrawer";

type DetectiveTab = "detective" | "compare" | "anatomy" | "habitats";

const TABS: Array<{ id: DetectiveTab; label: string; icon: typeof Search }> = [
  { id: "detective", label: "Plant Detective", icon: Search },
  { id: "compare", label: "Comparison Lab", icon: Layers },
  { id: "anatomy", label: "Interactive Anatomy", icon: Microscope },
  { id: "habitats", label: "Habitats & Adaptations", icon: Compass },
];

export default function DetectivePage() {
  const [tab, setTab] = useState<DetectiveTab>("detective");

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#050505] text-botanical-cream">
      {/* Animated dotted magnifying glass sweeping over spore field on pure black */}
      <DetectiveMagnifierBg />

      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#050505]/86 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-[92rem] flex-wrap items-center justify-between gap-3 px-5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 border-b border-botanical-sage/40 pb-1 font-mono text-[0.7rem] tracking-[0.12em] text-botanical-moss uppercase hover:border-white hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Monograph</span>
            </Link>
            <div>
              <p className="font-mono text-[0.65rem] tracking-[0.18em] text-[#b8f2b0] uppercase">
                Myco 3.0 · Botanical Intelligence
              </p>
              <h1 className="font-serif text-xl leading-none text-white sm:text-2xl">
                Plant Detective &amp; Investigation Lab
              </h1>
            </div>
          </div>

          <span className="hidden font-mono text-[0.68rem] tracking-[0.12em] text-botanical-sage uppercase sm:inline">
            1.45M WCVP Taxa · Gemini Vision + Atlas
          </span>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-[92rem] px-5 pt-10 pb-36 sm:px-8 lg:px-12">
        {/* Clean Freeflow Lab Switcher */}
        <nav
          aria-label="Plant Detective sections"
          className="mb-10 flex gap-6 overflow-x-auto border-b border-botanical-sage/20 pb-3"
        >
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-2 border-b-2 pb-1.5 font-mono text-[0.74rem] tracking-[0.12em] uppercase transition-colors ${
                  active
                    ? "border-[#b8f2b0] text-[#b8f2b0]"
                    : "border-transparent text-white/65 hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </nav>

        {tab === "detective" && <PlantDetectiveLab />}
        {tab === "compare" && <BotanicalComparisonLab />}
        {tab === "anatomy" && <AnatomyViewer />}
        {tab === "habitats" && <HabitatInvestigationLab />}
      </main>

      <MycoAskDrawer />
    </div>
  );
}
