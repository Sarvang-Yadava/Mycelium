"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { BotanicalGrowthSvg } from "@/components/visuals/BotanicalGrowthSvg";
import { BotanicalHeadingReveal } from "@/components/botanical/BotanicalHeadingReveal";
import { BotanicalFlowerReveal } from "@/components/botanical/BotanicalFlowerReveal";
import { BotanicalLeafReveal } from "@/components/botanical/BotanicalLeafReveal";
import { BotanicalImageReveal } from "@/components/botanical/BotanicalImageReveal";
import { BotanicalVineDivider } from "@/components/botanical/BotanicalVineDivider";
import { BotanicalSpecimenUnit } from "@/components/botanical/BotanicalSpecimenUnit";
import { SpinningWhiteFlower } from "@/components/botanical/SpinningWhiteFlower";
import { HyphalReachExperiment } from "@/components/visuals/HyphalReachExperiment";
import { RootWaterAbsorption } from "@/components/underground/RootWaterAbsorption";
import { ContentTag } from "@/components/ui/ContentTag";
import { InteractiveRootNetwork } from "@/components/sections/InteractiveRootNetwork";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

interface UndergroundTransitionProps {
  tone?: "forest" | "journal";
}

export function UndergroundTransition({
  tone = "forest",
}: UndergroundTransitionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const photoWrapRef = useRef<HTMLDivElement>(null);

  const isLight = tone === "journal";

  useEffect(() => {
    const el = sectionRef.current;
    const photo = photoWrapRef.current;
    if (!el || !photo || prefersReducedMotion()) return;

    const gsap = ensureGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        photo,
        { yPercent: -6, scale: 1.08 },
        {
          yPercent: 6,
          scale: 1.02,
          ease: "none",
          scrollTrigger: {
            trigger: photo.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      gsap.from(el.querySelectorAll("[data-soil-reveal]"), {
        y: 22,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el.querySelector("[data-chapter-header]"),
          start: "top 80%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="underground"
      ref={sectionRef}
      data-surface={isLight ? "paper" : "soil"}
      data-section-id="underground"
      className={`relative overflow-x-clip transition-colors duration-700 ${
        isLight
          ? "journal-chapter-surface text-botanical-forest paper-grain"
          : "section-underground-black text-botanical-cream"
      }`}
    >
      {/* Flowing curve crossing cleanly from Prologue into black Underground or pale moss */}
      <div
        className={`relative -mt-px w-full leading-none transition-colors duration-700 ${
          isLight ? "bg-botanical-cream" : "bg-[#090705]"
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 112"
          className="block h-14 w-full sm:h-20 lg:h-24"
          preserveAspectRatio="none"
        >
          <path
            d="M0,34 C240,98 480,12 740,62 C980,104 1220,26 1440,66 L1440,112 L0,112 Z"
            fill={isLight ? "#dce6d1" : "#040403"}
          />
        </svg>

        {/* Occasional drifting leaf crossing the boundary between chapters */}
        <svg
          viewBox="0 0 64 44"
          className="boundary-leaf pointer-events-none absolute -bottom-5 left-[10%] z-10 hidden h-11 w-16 text-botanical-sage/75 md:block"
          fill="none"
        >
          <path
            d="M6,34 C16,12 36,6 58,8 C48,26 30,36 6,34 Z"
            fill="currentColor"
            fillOpacity="0.32"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path d="M6,34 L46,14" stroke="currentColor" strokeWidth="0.9" />
        </svg>
      </div>

      {/* Scroll-driven botanical root & hyphal growth threshold */}
      <div className="mx-auto max-w-[90rem] px-5 pt-16 sm:px-8 sm:pt-20 lg:px-12 lg:pt-24">
        <div className="flex flex-col items-center text-center">
          <p
            className={`font-mono text-[0.78rem] tracking-[0.22em] uppercase ${
              isLight ? "text-botanical-fern" : "text-botanical-sage"
            }`}
          >
            Crossing the Litter Line
          </p>
          <p
            className={`mt-2 font-serif text-lg italic ${
              isLight ? "text-botanical-canopy" : "text-botanical-moss"
            }`}
          >
            0 cm → 30+ cm below the forest floor
          </p>
        </div>

        <div className="mx-auto mt-6 max-w-5xl">
          <BotanicalGrowthSvg tone={isLight ? "light" : "dark"} />
        </div>
      </div>

      {/* Chapter I Editorial Header */}
      <div
        data-chapter-header
        className="mx-auto max-w-[90rem] px-5 pt-10 pb-14 sm:px-8 sm:pt-14 lg:px-12 lg:pb-20"
      >
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div data-soil-reveal className="flex flex-wrap items-center gap-3">
              <BotanicalSpecimenUnit
                src="/images/units/bro-plant-2.svg"
                alt="Illustrated botanical vessel specimen"
                width={44}
                height={58}
                tone={isLight ? "light" : "dark"}
                motionKind="sway"
                shape="circle"
              />
              <ContentTag type="SCIENCE" tone={isLight ? "light" : "dark"} />
              <span
                className={`font-mono text-[0.78rem] tracking-[0.2em] uppercase ${
                  isLight ? "text-botanical-fern" : "text-botanical-sage"
                }`}
              >
                01 · Underground
              </span>
            </div>

            <div data-soil-reveal className="mt-5">
              <BotanicalHeadingReveal
                as="h2"
                tone={isLight ? "light" : "dark"}
                direction="ltr"
                className="text-chapter-title font-serif font-bold"
              >
                The Hidden{" "}
                <span
                  className={`italic ${
                    isLight ? "text-botanical-fern" : "text-botanical-moss"
                  }`}
                >
                  Underground
                </span>
              </BotanicalHeadingReveal>
            </div>
          </div>

          <div className="lg:col-span-5 lg:pb-2">
            <BotanicalFlowerReveal tone={isLight ? "light" : "dark"} direction="rtl">
              <p
                data-soil-reveal
                className={`max-w-[48ch] text-[1.125rem] leading-[1.7] ${
                  isLight ? "text-ink-secondary" : "text-botanical-moss/92"
                }`}
              >
                Within a few millimeters of every living root lies the{" "}
                <strong
                  className={`font-semibold ${
                    isLight ? "text-botanical-forest" : "text-botanical-cream"
                  }`}
                >
                  rhizosphere
                </strong>{" "}
                — a chemically distinct skin of soil where root exudates, mineral
                weathering, bacteria, and symbiotic fungi converge.
              </p>
            </BotanicalFlowerReveal>
          </div>
        </div>
      </div>

      {/* Full-bleed atmospheric macro cutaway plate */}
      <div className="relative mx-auto max-w-[90rem] px-0 pb-20 sm:px-8 lg:px-12 lg:pb-24">
        <figure className="relative">
          <BotanicalImageReveal tone={isLight ? "light" : "dark"}>
            <div className="relative aspect-[16/9] min-h-[22rem] w-full overflow-hidden bg-[#070706]">
              <div ref={photoWrapRef} className="absolute inset-0 will-change-transform">
                <Image
                  src="/images/chapter-01-rhizosphere.jpg"
                  alt="Macro cutaway of dark forest soil revealing branching pale ivory tree roots intertwined with delicate translucent white mycorrhizal fungal hyphae"
                  fill
                  loading="lazy"
                  quality={85}
                  sizes="(max-width: 1440px) 100vw, 1344px"
                  className="object-cover object-center"
                />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(16,45,35,0.78)_0%,rgba(16,45,35,0.28)_48%,rgba(16,45,35,0.12)_100%)]"
              />

              <div className="pointer-events-none relative z-10 flex h-full flex-col justify-between p-5 sm:p-8 lg:p-10">
                <div className="max-w-xs">
                  <span className="font-mono text-[0.8125rem] tracking-[0.16em] text-botanical-moss uppercase">
                    Plate 02 · Soil Cutaway
                  </span>
                  <p className="mt-1.5 font-serif text-2xl leading-snug text-botanical-cream sm:text-[1.75rem]">
                    Root hairs &amp; fungal hyphae weaving through damp humus
                  </p>
                </div>
                <div className="self-end font-mono text-[0.8125rem] tracking-[0.12em] text-botanical-cream/90">
                  <span className="uppercase">Hyphal width:</span> ~2–10 μm
                </div>
              </div>
            </div>
          </BotanicalImageReveal>

          <figcaption
            className={`mt-4 flex flex-wrap items-baseline justify-between gap-2 px-5 font-mono text-[0.8125rem] tracking-[0.05em] sm:px-0 ${
              isLight ? "text-ink-muted" : "text-botanical-moss/80"
            }`}
          >
            <span>
              Fine fungal filaments access soil pores too narrow for plant root
              hairs alone.
            </span>
            <span className="font-serif text-[0.9375rem] italic tracking-normal">
              Illustration: Rhizosphere cutaway
            </span>
          </figcaption>
        </figure>
      </div>

      {/* Signature Interactive Underground Root Network + Myco Companion */}
      <InteractiveRootNetwork />

      {/* Milestone A: Documentary Root-Hair-to-Xylem Water Absorption Cutaway */}
      <div className="mx-auto max-w-[90rem] px-5 pt-16 sm:px-8 lg:px-12">
        <RootWaterAbsorption tone={isLight ? "light" : "dark"} />
      </div>

      <div className="mx-auto flex max-w-[90rem] items-center gap-4 px-5 pt-16 sm:px-8 lg:px-12">
        <SpinningWhiteFlower size={44} tone={isLight ? "light" : "dark"} direction={-1} turns={200} />
        <div className="min-w-0 flex-1">
          <BotanicalVineDivider tone={isLight ? "light" : "dark"} direction="rtl" />
        </div>
        <SpinningWhiteFlower size={52} tone={isLight ? "light" : "dark"} direction={1} turns={240} />
      </div>

      {/* Interactive Experiment + Evidence-based Field Notes */}
      <div className="mx-auto max-w-[90rem] px-5 pt-14 pb-24 sm:px-8 sm:pt-16 sm:pb-28 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive Experiment comparing Bare Root vs Mycorrhizal Hyphal Reach */}
          <div className="lg:col-span-7">
            <HyphalReachExperiment tone={isLight ? "light" : "dark"} />
          </div>

          {/* Right: Evidence-based Field Notes */}
          <aside
            className={`flex flex-col justify-between border-t pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10 ${
              isLight ? "border-botanical-fern/25" : "border-botanical-sage/22"
            }`}
          >
            <div>
              <ContentTag type="FIELD NOTES" tone={isLight ? "light" : "dark"} />
              <h3 className="text-section-title mt-4 font-serif font-normal leading-snug">
                Separating soil symbiosis from myth
              </h3>

              <BotanicalLeafReveal tone={isLight ? "light" : "dark"} className="mt-6">
                <p className="text-[1.0625rem] leading-[1.7]">
                  Mycorrhizal symbiosis itself is solidly established: fungi
                  extend a host plant&apos;s reach for phosphorus, nitrogen, and
                  water, receiving photosynthetically fixed carbon in return.
                </p>
              </BotanicalLeafReveal>

              <p
                className={`mt-5 text-[1.0625rem] leading-[1.72] ${
                  isLight ? "text-ink-secondary" : "text-botanical-moss/90"
                }`}
              >
                However, popular metaphors portraying fungal networks as an
                intentional &ldquo;forest internet&rdquo; or altruistic parent
                trees remain scientifically contested. Recent syntheses of field
                studies note that net carbon transfer between mature trees via
                common mycorrhizal networks is often small, bidirectional, or
                unverified in natural soils.
              </p>
              <p
                className={`mt-4 font-serif text-[0.9375rem] italic ${
                  isLight ? "text-ink-muted" : "text-botanical-sage"
                }`}
              >
                Ref: Karst, Jones &amp; Hoeksema (2023), Nature Ecology &amp;
                Evolution; Brundrett &amp; Tedersoo (2018), New Phytologist.
              </p>
            </div>

            <div
              className={`mt-10 border-t pt-5 ${
                isLight ? "border-botanical-fern/20" : "border-botanical-sage/18"
              }`}
            >
              <p
                className={`font-mono text-[0.75rem] tracking-[0.18em] uppercase ${
                  isLight ? "text-botanical-fern" : "text-botanical-sage"
                }`}
              >
                Continue Exploring
              </p>
              <p className="mt-2 font-serif text-[1.25rem] italic">
                Continue through 02 · Soil, 03 · Leaves, and 04 · Survival — or
                browse all 59 source-linked entries inside The Botanical Atlas
                below.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
