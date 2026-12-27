"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { InteractiveDnaHelix } from "@/components/visuals/InteractiveDnaHelix";
import { ScrollWordReveal } from "@/components/ui/ScrollWordReveal";
import { TallyNumber } from "@/components/ui/TallyNumber";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

const TALLY_STATS = [
  { prefix: "~", target: 80, suffix: "%", label: "Earth's Living Biomass", note: "Carbon anchored by plants globally" },
  { prefix: ">", target: 80, suffix: "%", label: "Mycorrhizal Flora", note: "Partnering with subterranean fungi" },
  { prefix: "~", target: 450, suffix: "M", label: "Years on Land", note: "From Ordovician shores to modern canopies" },
  { prefix: "", target: 59, suffix: "", label: "Atlas Entries", note: "Source-linked biological structures & species" },
];

const MOSAIC_LEFT = [
  { src: "/images/hero-canopy.jpg", alt: "Sunlit forest fern understory" },
  { src: "/images/People of Brooklyn - Plant 3.png", alt: "Potted botanical illustration" },
];
const MOSAIC_CENTER = [
  { src: "/images/chapter-01-rhizosphere.jpg", alt: "Macro rhizosphere fungal roots" },
  { src: "/images/hero-specimen.jpg", alt: "Pressed woodland fern voucher" },
];
const MOSAIC_RIGHT = [
  { src: "/images/People of Brooklyn - Mountains 1.png", alt: "Illustrated mountain conifer" },
  { src: "/images/Palz - Plant 2.png", alt: "Cobalt flowering plant illustration" },
];

/**
 * Spacious atmospheric void positioned between the Prologue (beginning) and
 * 01 · Underground. Features the interactive cursor-reactive particle DNA
 * helix in the background, scrubbed word-by-word text illumination, tallying
 * numeric stats, opposite-direction parallax photo mosaic, and hollow 01 marker.
 */
export function BotanicalDnaInterlude() {
  const mosaicRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mosaicRef.current;
    if (!el || prefersReducedMotion()) return;

    const gsap = ensureGsap();
    const ctx = gsap.context(() => {
      const colA = el.querySelector("[data-mosaic-a]");
      const colB = el.querySelector("[data-mosaic-b]");
      const colC = el.querySelector("[data-mosaic-c]");

      if (colA) {
        gsap.fromTo(
          colA,
          { yPercent: 10 },
          {
            yPercent: -12,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      }
      if (colB) {
        gsap.fromTo(
          colB,
          { yPercent: -10 },
          {
            yPercent: 12,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      }
      if (colC) {
        gsap.fromTo(
          colC,
          { yPercent: 12 },
          {
            yPercent: -10,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      aria-label="The Living Architecture Transition"
      data-surface="soil"
      className="relative overflow-x-clip bg-[linear-gradient(180deg,#06110d_0%,#080a08_22%,#070806_78%,#090705_100%)] text-botanical-cream"
    >
      {/* Part 1: Generous Interactive Particle DNA Helix Stage */}
      <div className="relative min-h-[155svh] w-full">
        {/* Sticky background canvas so the rotating DNA remains alive while you scroll through text & stats */}
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
          <InteractiveDnaHelix />
          {/* Soft atmospheric vignette keeping left-hand editorial typography ultra sharp */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_28%_45%,rgba(7,9,7,0.72)_0%,rgba(7,9,7,0.34)_48%,rgba(7,9,7,0.76)_100%)]"
          />
          <p className="pointer-events-none absolute right-6 bottom-6 hidden font-mono text-[0.62rem] tracking-[0.18em] text-[#e6d29e]/65 uppercase sm:block">
            Move cursor or drag across the helix to disperse
          </p>
        </div>

        {/* Scrolling Editorial Copy Floating Cleanly Over the Sticky DNA Canvas */}
        <div className="relative z-10 mx-auto -mt-[100svh] max-w-[90rem] px-6 pt-28 pb-36 sm:px-10 lg:px-14">
          <div className="max-w-2xl">
            <p className="font-mono text-[0.72rem] tracking-[0.22em] text-[#e6d29e] uppercase">
              The Botanical Code
            </p>
            <h2 className="mt-5 font-serif text-[clamp(2.8rem,2rem+3.2vw,5rem)] leading-[1.06] font-light text-[#f7f4eb]">
              Not every plant grows the same way.
            </h2>
          </div>

          <div className="mt-36 max-w-[34rem] space-y-20">
            <ScrollWordReveal
              text="Encoded inside every root hair, waxy leaf, and dormant seed is more than 470 million years of adaptation — refined across retreating oceans, fungal soil networks, and changing atmospheres."
              className="font-serif text-[clamp(1.6rem,1.25rem+1.1vw,2.3rem)] leading-[1.34] font-light text-[#f3f0e4]"
            />

            <ScrollWordReveal
              text="By pairing sunlight with subterranean chemistry, plants turn quiet mineral ground into living canopies that feed, shelter, and oxygenate Earth's ecosystems."
              className="font-serif text-[clamp(1.45rem,1.2rem+0.9vw,2.05rem)] leading-[1.38] font-light text-[#d5e0c8]"
            />
          </div>

          {/* 2×2 Hairline Tally Grid (mirrors reference 00:08–00:10) */}
          <div className="mt-36 max-w-2xl">
            <p className="font-mono text-[0.7rem] tracking-[0.2em] text-[#e6d29e] uppercase">
              By Scale
            </p>
            <h3 className="mt-2 font-serif text-[clamp(2rem,1.6rem+1.6vw,3.1rem)] font-light text-[#f7f4eb]">
              One kingdom,{" "}
              <span className="italic text-[#e6d29e]">countless strategies.</span>
            </h3>

            <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-10 bg-transparent">
              {TALLY_STATS.map((st) => (
                <div
                  key={st.label}
                  className="border-b border-botanical-sage/20 pb-5"
                >
                  <TallyNumber
                    prefix={st.prefix}
                    target={st.target}
                    suffix={st.suffix}
                    className="font-serif text-[clamp(2.4rem,1.8rem+2.2vw,3.8rem)] leading-none text-[#f7f4eb]"
                  />
                  <p className="mt-3 font-mono text-[0.68rem] tracking-[0.16em] text-[#e6d29e] uppercase">
                    {st.label}
                  </p>
                  <p className="mt-1 text-[0.82rem] leading-snug text-botanical-moss/82">
                    {st.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Part 2: Opposite-Direction Parallax Photo Mosaic (mirrors reference 00:12) */}
      <div
        ref={mosaicRef}
        className="relative flex min-h-[82svh] items-center justify-center overflow-hidden border-t border-botanical-sage/15 py-20"
      >
        <div className="mx-auto grid w-full max-w-[92rem] grid-cols-3 gap-4 px-4 opacity-55 sm:gap-7 sm:px-10">
          <div data-mosaic-a className="flex flex-col gap-5 sm:gap-8">
            {MOSAIC_LEFT.map((img) => (
              <div key={img.src} className="relative aspect-[3/4] overflow-hidden rounded-sm bg-[#121a15]">
                <Image src={img.src} alt={img.alt} fill sizes="33vw" className="object-cover" />
              </div>
            ))}
          </div>
          <div data-mosaic-b className="flex flex-col gap-5 sm:gap-8">
            {MOSAIC_CENTER.map((img) => (
              <div key={img.src} className="relative aspect-[3/4] overflow-hidden rounded-sm bg-[#121a15]">
                <Image src={img.src} alt={img.alt} fill sizes="33vw" className="object-cover" />
              </div>
            ))}
          </div>
          <div data-mosaic-c className="flex flex-col gap-5 sm:gap-8">
            {MOSAIC_RIGHT.map((img) => (
              <div key={img.src} className="relative aspect-[3/4] overflow-hidden rounded-sm bg-[#121a15]">
                <Image src={img.src} alt={img.alt} fill sizes="33vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Centered Headline Floating Cleanly Over Moving Mosaic */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_center,rgba(7,9,7,0.68)_0%,rgba(7,9,7,0.22)_65%)] px-6 text-center">
          <h3 className="max-w-xl font-serif text-[clamp(2.5rem,1.9rem+2.6vw,4.4rem)] leading-[1.08] font-light text-[#f7f4eb]">
            Designed around a single seed.
          </h3>
          <p className="mt-4 font-mono text-[0.72rem] tracking-[0.2em] text-[#e6d29e] uppercase">
            Scroll downward to cross the soil line
          </p>
        </div>
      </div>

      {/* Generous Quiet Threshold + Hollow Outlined Index Numeral 01 (mirrors reference 00:16) */}
      <div className="mx-auto flex max-w-[90rem] flex-col items-start px-6 pt-20 pb-24 sm:px-10 lg:px-14">
        <span
          aria-hidden="true"
          className="font-serif text-[clamp(4rem,3rem+4vw,7rem)] leading-none text-transparent select-none"
          style={{ WebkitTextStroke: "1.2px rgba(230,210,158,0.6)" }}
        >
          01
        </span>
        <p className="mt-2 font-mono text-[0.76rem] tracking-[0.22em] text-[#e6d29e] uppercase">
          Descending into the Underground
        </p>
      </div>
    </section>
  );
}
