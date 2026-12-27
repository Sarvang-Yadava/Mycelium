"use client";

import { ParticulatedTree } from "@/components/visuals/ParticulatedTree";
import { ScrollWordReveal } from "@/components/ui/ScrollWordReveal";
import { TallyNumber } from "@/components/ui/TallyNumber";

/**
 * Serene, non-interactive particulated tree interlude positioned directly after
 * 01 · Underground. Transitions smoothly from Black Underground through an
 * amber-to-emerald gradient particle tree into the sunlit green Leaf Lab.
 */
export function TreeTransitionInterlude() {
  return (
    <section
      aria-label="Ascending from Roots to Canopy"
      data-surface="soil"
      className="relative overflow-x-clip bg-[linear-gradient(180deg,#050504_0%,#0c0c09_22%,#131f16_62%,#1e422f_100%)] text-botanical-cream"
    >
      <div className="relative min-h-[125svh] w-full">
        {/* Sticky serene gradient particle tree (pointer-events-none: strictly NO touch breaking) */}
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
          <ParticulatedTree />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_24%_52%,rgba(5,5,4,0.72)_0%,rgba(5,5,4,0.22)_54%,rgba(5,5,4,0.55)_100%)]"
          />
        </div>

        {/* Floating freeflow editorial narrative rising from roots into the canopy */}
        <div className="relative z-10 mx-auto -mt-[100svh] max-w-[90rem] px-6 pt-28 pb-32 sm:px-10 lg:px-14">
          <div className="max-w-xl">
            <p className="font-mono text-[0.72rem] tracking-[0.22em] text-[#e6c478] uppercase">
              From Root to Crown
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.65rem,1.9rem+2.9vw,4.5rem)] leading-[1.08] font-light text-[#f7f4eb]">
              One unbroken current of water and light.
            </h2>
          </div>

          <div className="mt-28 max-w-[32rem] space-y-12">
            <ScrollWordReveal
              text="Every mineral drawn from darkness climbs upward through lignin-reinforced xylem vessels, emerging inside sunlit leaves where photons assemble glucose and release oxygen."
              className="font-serif text-[clamp(1.45rem,1.2rem+0.9vw,2rem)] leading-[1.38] font-light text-[#eef2e2]"
            />

            <div className="flex flex-wrap gap-x-10 gap-y-6 pt-4">
              <div>
                <TallyNumber
                  prefix="~"
                  target={100}
                  suffix=" m"
                  className="font-serif text-[clamp(2.1rem,1.6rem+1.6vw,3.1rem)] leading-none text-[#e6c478]"
                />
                <p className="mt-2 font-mono text-[0.66rem] tracking-[0.16em] text-botanical-moss/85 uppercase">
                  Tallest Ascent
                </p>
              </div>
              <div>
                <TallyNumber
                  prefix="~"
                  target={98}
                  suffix="%"
                  className="font-serif text-[clamp(2.1rem,1.6rem+1.6vw,3.1rem)] leading-none text-[#9ee0a3]"
                />
                <p className="mt-2 font-mono text-[0.66rem] tracking-[0.16em] text-botanical-moss/85 uppercase">
                  Water Transpired
                </p>
              </div>
            </div>
          </div>

          <div className="mt-32 flex flex-col items-start">
            <span
              aria-hidden="true"
              className="font-serif text-[clamp(3.6rem,2.6rem+3.4vw,6.2rem)] leading-none text-transparent select-none"
              style={{ WebkitTextStroke: "1.1px rgba(168,224,166,0.58)" }}
            >
              03
            </span>
            <p className="mt-2 font-mono text-[0.74rem] tracking-[0.22em] text-[#b4e4b2] uppercase">
              Entering the Sunlit Leaf
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
