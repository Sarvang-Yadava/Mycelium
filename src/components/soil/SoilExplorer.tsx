"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  SoilProfileExperience,
  type SoilPhase,
} from "@/components/visuals/SoilProfileExperience";
import type { HorizonCode, SoilProfileHorizon } from "@/data/soilProfile";
import { SoilComposition } from "./SoilComposition";
import { SoilTextureExperiment } from "./SoilTextureExperiment";
import { WindErosionLab } from "./WindErosionLab";
import { WaterErosionLab } from "./WaterErosionLab";
import { SoilOrganismExplorer } from "./SoilOrganismExplorer";

type SoilTabId =
  | "profile"
  | "composition"
  | "texture"
  | "wind"
  | "water"
  | "life";

const TABS: { id: SoilTabId; label: string; mycoIntro: string }[] = [
  {
    id: "profile",
    label: "Soil Profile",
    mycoIntro:
      "Reveal the profile to watch particles settle, roots anchor, and wind test the topsoil — then click any horizon (O–R).",
  },
  {
    id: "composition",
    label: "Composition",
    mycoIntro:
      "Healthy soil mixes solid minerals, organic humus, water films, and open air pockets. Click each band!",
  },
  {
    id: "texture",
    label: "Texture Lab",
    mycoIntro:
      "Drag sand, silt, and clay sliders to plot real USDA soil texture classes and see how pore sizes shift.",
  },
  {
    id: "wind",
    label: "Wind Erosion",
    mycoIntro:
      "Watch exposed dry topsoil physically blow away on the left while grass roots hold Plot B steady!",
  },
  {
    id: "water",
    label: "Water Erosion",
    mycoIntro:
      "Compare rainfall on a bare slope versus a vegetated slope — watch runoff clarity change in real time.",
  },
  {
    id: "life",
    label: "Soil Life",
    mycoIntro:
      "Tap any organism inside the habitat cross-section to learn what it contributes below ground.",
  },
];

interface SoilExplorerProps {
  selectedHorizonCode: HorizonCode | null;
  onSelectHorizon: (horizon: SoilProfileHorizon) => void;
  onPhaseChange: (phase: SoilPhase) => void;
  onReactMyco: (line: string) => void;
  onOpenAtlasTopic: (topicId: string) => void;
}

/**
 * Unified Milestone 4 Interactive Soil Laboratory mounted inside the
 * Underground Explorer's left ~70% column beside persistent Myco.
 */
export function SoilExplorer({
  selectedHorizonCode,
  onSelectHorizon,
  onPhaseChange,
  onReactMyco,
  onOpenAtlasTopic,
}: SoilExplorerProps) {
  const [activeTab, setActiveTab] = useState<SoilTabId>("profile");

  const handleTab = (tab: (typeof TABS)[number]) => {
    setActiveTab(tab.id);
    onReactMyco(tab.mycoIntro);
  };

  return (
    <div
      id="stratigraphy"
      className="section-sand-yellow relative scroll-mt-24 space-y-6 px-4 py-10 text-[#f8f1dc] sm:px-7 sm:py-12"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3 pt-2">
        <div>
          <span className="font-mono text-[0.76rem] tracking-[0.2em] text-[#e6c478] uppercase">
            02 · Soil &amp; Sand
          </span>
          <h4 className="mt-1 font-serif text-[clamp(1.75rem,1.4rem+1.2vw,2.45rem)] leading-tight text-[#fff8e6]">
            Soil Horizons, Texture &amp; Erosion
          </h4>
        </div>
        <span className="font-mono text-[0.7rem] tracking-[0.12em] text-[#ebd59e]/85 uppercase">
          6 Interactive Modules
        </span>
      </div>
      {/* Freeflow Underline Tab Switcher (no rigid rectangular boxes) */}
      <div
        role="tablist"
        aria-label="Interactive soil laboratory experiments"
        className="flex flex-wrap gap-x-5 gap-y-2 border-b border-[#e6c478]/28 pb-3"
      >
        {TABS.map((tab) => {
          const isSelected = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleTab(tab)}
              className={`cursor-pointer border-b-2 pb-1.5 font-mono text-[0.68rem] tracking-[0.12em] uppercase transition-colors sm:text-[0.72rem] ${
                isSelected
                  ? "border-[#ffe191] text-[#fff9e8]"
                  : "border-transparent text-[#ebd59e]/78 hover:border-[#e6c478]/55 hover:text-[#fff8e6]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="space-y-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
          {activeTab === "profile" && (
            <SoilProfileExperience
              selectedHorizonCode={selectedHorizonCode}
              onSelectHorizon={onSelectHorizon}
              onPhaseChange={onPhaseChange}
            />
          )}
          {activeTab === "composition" && (
            <SoilComposition
              onReactMyco={onReactMyco}
              onOpenAtlasTopic={onOpenAtlasTopic}
            />
          )}
          {activeTab === "texture" && (
            <SoilTextureExperiment onReactMyco={onReactMyco} />
          )}
          {activeTab === "wind" && (
            <WindErosionLab onReactMyco={onReactMyco} />
          )}
          {activeTab === "water" && (
            <WaterErosionLab onReactMyco={onReactMyco} />
          )}
          {activeTab === "life" && (
            <SoilOrganismExplorer
              onReactMyco={onReactMyco}
              onOpenAtlasTopic={onOpenAtlasTopic}
            />
          )}
        </motion.div>
      </AnimatePresence>
      </div>
    </div>
  );
}
