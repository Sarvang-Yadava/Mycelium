"use client";

import { ArrowUp, RotateCcw } from "lucide-react";
import { BotanicalSpecimenUnit } from "@/components/botanical/BotanicalSpecimenUnit";

export function SiteFooter() {
  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    window.dispatchEvent(new Event("mycelium:replay-intro"));
  };

  return (
    <footer
      data-surface="soil"
      className="border-t border-botanical-sage/20 bg-forest-950 text-botanical-cream"
    >
      <div className="mx-auto max-w-[90rem] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="font-serif text-3xl tracking-[0.1em] text-ivory-50 uppercase">
              Mycelium
            </p>
            <p className="mt-1 font-serif text-lg italic text-sage-300">
              The Hidden World of Plants
            </p>
            <p className="mt-5 max-w-[46ch] text-[0.95rem] leading-relaxed text-[#c2cbc0]">
              An interactive botanical monograph crafted to explore plant
              physiology, soil ecology, and the evolutionary partnerships that
              sustain terrestrial ecosystems.
            </p>
          </div>

          <div className="lg:col-span-4">
            <p className="font-mono text-[0.75rem] tracking-[0.18em] text-ochre-300 uppercase">
              Current Sections
            </p>
            <ul className="mt-4 space-y-3 text-[0.95rem] text-[#d4dbd1]">
              <li>
                <a
                  href="#top"
                  className="editorial-link transition-colors hover:text-ivory-50"
                >
                  Cover — Forest Understory
                </a>
              </li>
              <li>
                <a
                  href="#prologue"
                  className="editorial-link transition-colors hover:text-ivory-50"
                >
                  00 — Prologue &amp; Herbarium Specimen
                </a>
              </li>
              <li>
                <a
                  href="#underground"
                  className="editorial-link transition-colors hover:text-ivory-50"
                >
                  01 — Underground (Roots)
                </a>
              </li>
              <li>
                <a
                  href="#stratigraphy"
                  className="editorial-link transition-colors hover:text-ivory-50"
                >
                  02 — Soil (Horizons &amp; Erosion)
                </a>
              </li>
              <li>
                <a
                  href="#leaf-lab"
                  className="editorial-link transition-colors hover:text-ivory-50"
                >
                  03 — Leaves (Living Leaf Lab)
                </a>
              </li>
              <li>
                <a
                  href="#survival-lab"
                  className="editorial-link transition-colors hover:text-ivory-50"
                >
                  04 — Survival (Adaptations)
                </a>
              </li>
              <li>
                <a
                  href="/ecosystem"
                  className="editorial-link transition-colors hover:text-ivory-50"
                >
                  05 — Living Ecosystem Simulator
                </a>
              </li>
              <li>
                <a
                  href="/evolution"
                  className="editorial-link transition-colors hover:text-ivory-50"
                >
                  06 — The Green Timeline (Evolution)
                </a>
              </li>
              <li>
                <a
                  href="/detective"
                  className="editorial-link transition-colors hover:text-ivory-50"
                >
                  07 — Plant Detective &amp; Lab
                </a>
              </li>
              <li>
                <a
                  href="#atlas"
                  className="editorial-link transition-colors hover:text-ivory-50"
                >
                  The Botanical Atlas (59 Topics)
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col justify-between lg:col-span-3 lg:items-end">
            <div className="lg:text-right">
              <p className="font-mono text-[0.75rem] tracking-[0.18em] text-ochre-300 uppercase">
                Scientific Standard
              </p>
              <p className="mt-3 max-w-[32ch] text-[0.875rem] leading-relaxed text-[#b7c3b5]">
                Content reflects peer-reviewed plant biology and mycorrhizal
                ecology, distinguishing established mechanisms from active
                hypotheses.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 lg:flex-nowrap lg:justify-end">
              <button
                type="button"
                onClick={handleReplayIntro}
                className="inline-flex min-h-10 cursor-pointer items-center gap-2 border border-ivory-50/18 px-3.5 py-2 font-mono text-[0.72rem] tracking-[0.14em] text-[#d4dbd1] uppercase transition-colors hover:border-ochre-300 hover:text-ivory-50"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Replay Intro</span>
              </button>

              <a
                href="#top"
                className="inline-flex min-h-10 items-center gap-2 border border-ivory-50/24 px-4 py-2 font-mono text-[0.72rem] tracking-[0.14em] text-ivory-50 uppercase transition-colors hover:border-ivory-50/60 hover:bg-ivory-50/8"
              >
                <span>Canopy</span>
                <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        {/* Centered Gratitude, Design Inspiration Thanks & Creator Contact */}
        <div className="mt-16 border-t border-ivory-50/12 pt-12 text-center">
          <p className="font-mono text-[0.7rem] tracking-[0.22em] text-ochre-300 uppercase">
            With Deep Gratitude
          </p>
          <p className="mx-auto mt-3 max-w-[58ch] font-serif text-[clamp(1.15rem,1rem+0.4vw,1.4rem)] leading-relaxed text-[#e6ede3]">
            A big thank-you to everyone — the scientists, open-education teams,
            photographers, illustrators, font designers, and even the websites
            and games whose CSS &amp; motion craft inspired me to think about
            styling this way.
          </p>
          <p className="mx-auto mt-2 max-w-[56ch] text-[0.84rem] text-[#b7c3b5]">
            Full source, dataset, photo, font &amp; inspiration credits live in{" "}
            <span className="font-mono text-[#d5e0c8]">SOURCES_AND_CREDITS.md</span>.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3">
            <p className="font-leaf text-[clamp(1.5rem,1.25rem+0.8vw,2rem)] tracking-wide text-ivory-50">
              Made by Sarvang
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[0.78rem] tracking-[0.12em] text-[#d5e0c8]">
              <a
                href="https://github.com/Sarvang-Yadava"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-ivory-50 hover:text-[#b8f2b0]"
              >
                GitHub · Sarvang-Yadava
              </a>
              <span aria-hidden="true" className="hidden opacity-40 sm:inline">
                •
              </span>
              <span className="text-[#c8d6be]">
                Discord · <strong className="font-medium text-ivory-50">paradox084850</strong>
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-end justify-between gap-4 border-t border-ivory-50/10 pt-6 font-mono text-[0.75rem] tracking-[0.14em] text-[#a6b2a4] uppercase">
          <span>Botanical Editorial Edition · Vol. I</span>
          <div className="flex items-center gap-4">
            <BotanicalSpecimenUnit
              src="/images/units/amico-cat.svg"
              alt="Resting conservatory cat illustration"
              title="Conservatory Cat — keeper of quiet roots"
              width={56}
              height={64}
              tone="dark"
              motionKind="float"
              shape="circle"
            />
            <span>The Green Timeline Complete · Tree + Ch. 01–07</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
