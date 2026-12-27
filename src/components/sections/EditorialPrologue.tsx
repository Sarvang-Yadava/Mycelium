"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDownRight } from "lucide-react";
import {
  BIOMASS_FACTS,
  CHAPTERS,
  SPECIMEN_FOCUSES,
  type SpecimenFocus,
} from "@/data/chapters";
import { BotanicalHeadingReveal } from "@/components/botanical/BotanicalHeadingReveal";
import { BotanicalGrassReveal } from "@/components/botanical/BotanicalGrassReveal";
import { BotanicalFlowerReveal } from "@/components/botanical/BotanicalFlowerReveal";
import { BotanicalLeafReveal } from "@/components/botanical/BotanicalLeafReveal";
import { BotanicalImageReveal } from "@/components/botanical/BotanicalImageReveal";
import { BotanicalVineDivider } from "@/components/botanical/BotanicalVineDivider";
import { BotanicalSpecimenUnit } from "@/components/botanical/BotanicalSpecimenUnit";
import { SpinningWhiteFlower } from "@/components/botanical/SpinningWhiteFlower";
import { TallyNumber } from "@/components/ui/TallyNumber";
import { ContentTag } from "@/components/ui/ContentTag";
import type { SectionTone } from "@/components/ui/SkyToneSwitch";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

export function EditorialPrologue({ tone = "dark" }: { tone?: SectionTone }) {
  const [selectedId, setSelectedId] = useState<SpecimenFocus["id"]>("full");
  const sectionRef = useRef<HTMLElement>(null);
  const isDark = tone === "dark";

  const activeFocus =
    SPECIMEN_FOCUSES.find((item) => item.id === selectedId) ??
    SPECIMEN_FOCUSES[0];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const gsap = ensureGsap();
    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll("[data-reveal]"), {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 75%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="prologue"
      ref={sectionRef}
      data-surface={isDark ? "soil" : "paper"}
      data-section-id="intro"
      className={`relative transition-colors duration-700 ${
        isDark
          ? "forest-night-surface text-botanical-cream"
          : "bg-ivory-100 text-ink-primary paper-grain"
      }`}
    >
      {/* Opening Thesis & Herbarium Plate */}
      <div className="mx-auto max-w-[90rem] px-5 pt-24 pb-20 sm:px-8 sm:pt-32 sm:pb-28 lg:px-12 lg:pt-36 lg:pb-32">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Herbarium Plate with Interactive Anatomical Focus */}
          <div data-reveal className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-ivory-300 pb-3">
              <ContentTag type="SPECIES PROFILE" tone="light" />
              <div className="flex items-center gap-3">
                <span className="font-mono text-[0.75rem] tracking-[0.14em] text-botanical-fern uppercase">
                  Plate 01 · Archival scan
                </span>
                <BotanicalSpecimenUnit
                  src="/images/units/bro-plant-1.svg"
                  alt="Illustrated potted foliage specimen"
                  width={42}
                  height={48}
                  tone={isDark ? "dark" : "light"}
                  motionKind="sway"
                  paperBadge={isDark}
                  shape="circle"
                />
              </div>
            </div>

            <BotanicalImageReveal tone="light">
              <div className="relative aspect-[3/4] max-h-[62svh] w-full overflow-hidden border border-ivory-300/80 bg-botanical-cream">
              <motion.div
                className="relative h-full w-full"
                animate={{
                  scale: activeFocus.imageFocus.scale,
                }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  transformOrigin: activeFocus.imageFocus.origin,
                }}
              >
                <Image
                  src="/images/hero-specimen.jpg"
                  alt="Pressed young woodland fern specimen showing dark green fronds above and pale branching roots below on warm ivory archival paper"
                  fill
                  loading="lazy"
                  quality={85}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover mix-blend-multiply"
                  style={{
                    objectPosition: activeFocus.imageFocus.objectPosition,
                  }}
                />
              </motion.div>

              {/* Subtle anatomical horizon indicator line */}
              <motion.div
                aria-hidden="true"
                initial={false}
                animate={{
                  opacity: selectedId === "full" ? 0.5 : 0,
                }}
                transition={{ duration: 0.4 }}
                className="pointer-events-none absolute inset-x-6 top-[64%] flex items-center gap-3"
              >
                <span className="h-px flex-1 border-t border-dashed border-forest-800/45" />
                <span className="bg-ivory-100 px-2.5 py-0.5 font-mono text-[0.75rem] tracking-[0.16em] text-forest-800 uppercase">
                  Soil line
                </span>
                <span className="h-px w-8 border-t border-dashed border-forest-800/45" />
              </motion.div>
              </div>
            </BotanicalImageReveal>

            {/* Interactive Specimen Switcher */}
            <div
              role="tablist"
              aria-label="Specimen focus region"
              className={`mt-5 flex flex-wrap gap-x-6 gap-y-2 border-b ${
                isDark ? "border-botanical-sage/25" : "border-ivory-300"
              }`}
            >
              {SPECIMEN_FOCUSES.map((focus) => {
                const isSelected = focus.id === selectedId;
                return (
                  <button
                    key={focus.id}
                    type="button"
                    role="tab"
                    id={`specimen-tab-${focus.id}`}
                    aria-selected={isSelected}
                    aria-controls={`specimen-panel-${focus.id}`}
                    onClick={() => setSelectedId(focus.id)}
                    className={`relative cursor-pointer pb-3 font-mono text-[0.7rem] tracking-[0.16em] uppercase transition-colors ${
                      isSelected
                        ? isDark
                          ? "text-botanical-cream"
                          : "text-forest-900"
                        : isDark
                          ? "text-botanical-sage hover:text-botanical-cream"
                          : "text-ink-muted hover:text-forest-800"
                    }`}
                  >
                    {focus.label}
                    {isSelected && (
                      <motion.span
                        layoutId="specimen-underline"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className={`absolute inset-x-0 -bottom-px h-[2px] ${
                          isDark ? "bg-botanical-cream" : "bg-forest-800"
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Editorial Thesis & Live Anatomical Notes */}
          <div className="lg:col-span-7 lg:pt-6 xl:pl-10">
            <div data-reveal className="flex flex-wrap items-center gap-3">
              <ContentTag type="DISCOVERY" tone={isDark ? "dark" : "light"} />
              <span className={`font-mono text-[0.8125rem] tracking-[0.18em] uppercase ${isDark ? "text-botanical-sage" : "text-botanical-fern"}`}>
                00 · Prologue
              </span>
            </div>

            <div data-reveal className="mt-5">
              <BotanicalHeadingReveal
                as="h2"
                tone={isDark ? "dark" : "light"}
                direction="ltr"
                className={`text-chapter-title font-serif font-bold ${isDark ? "text-botanical-cream" : "text-botanical-forest"}`}
              >
                Plants are not backdrop.{" "}
                <span className={`italic ${isDark ? "text-botanical-moss" : "text-botanical-fern"}`}>
                  They are architecture.
                </span>
              </BotanicalHeadingReveal>
            </div>

            <BotanicalGrassReveal tone={isDark ? "dark" : "light"} direction="ltr" className="mt-8">
              <p
                data-reveal
                className={`text-editorial-lead max-w-[38ch] font-serif font-medium ${isDark ? "text-botanical-cream" : "text-ink-primary"}`}
              >
                From atmospheric oxygen to soil structure, nearly every terrestrial
                food web rests on organisms rooted in place — solving engineering
                problems across air and earth without a single muscle or neuron.
              </p>
            </BotanicalGrassReveal>

            <BotanicalFlowerReveal tone={isDark ? "dark" : "light"} direction="rtl" className="mt-8">
              <p
                data-reveal
                className={`max-w-[60ch] text-[1.125rem] leading-[1.72] ${isDark ? "text-botanical-moss/92" : "text-ink-secondary"}`}
              >
                When we look at a forest, we tend to see trunks, branches, and
                foliage. Yet what stands above the litter line is only half the
                organism. Beneath it stretches an equally intricate system of
                branching roots, water-conducting xylem, exudate chemistry, and
                fungal filaments that quietly shape terrestrial life.
              </p>
            </BotanicalFlowerReveal>

            {/* Dynamic Specimen Annotation Panel */}
            <div
              data-reveal
              className={`mt-10 border-t pt-7 ${
                isDark ? "border-botanical-sage/25" : "border-ivory-300"
              }`}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFocus.id}
                  id={`specimen-panel-${activeFocus.id}`}
                  role="tabpanel"
                  aria-labelledby={`specimen-tab-${activeFocus.id}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p
                    className={`font-mono text-[0.8125rem] tracking-[0.14em] uppercase ${
                      isDark ? "text-botanical-sage" : "text-ink-muted"
                    }`}
                  >
                    {activeFocus.scaleNote}
                  </p>
                  <h3
                    className={`text-section-title mt-1.5 font-serif ${
                      isDark ? "text-botanical-cream" : "text-botanical-forest"
                    }`}
                  >
                    {activeFocus.anatomicalTitle}
                  </h3>
                  <p
                    className={`mt-3 max-w-[58ch] text-[1.0625rem] leading-[1.7] ${
                      isDark ? "text-botanical-moss/92" : "text-ink-secondary"
                    }`}
                  >
                    {activeFocus.summary}
                  </p>

                  <BotanicalLeafReveal tone={isDark ? "dark" : "light"} className="mt-6">
                    <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      {activeFocus.metrics.map((metric) => (
                        <div key={metric.label}>
                          <dt
                            className={`font-mono text-[0.75rem] tracking-[0.14em] uppercase ${
                              isDark ? "text-botanical-sage" : "text-botanical-fern"
                            }`}
                          >
                            {metric.label}
                          </dt>
                          <dd
                            className={`mt-1 font-serif text-xl ${
                              isDark ? "text-botanical-cream" : "text-botanical-forest"
                            }`}
                          >
                            {metric.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </BotanicalLeafReveal>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Peer-reviewed Scale Strip — open hairline layout, no card boxes */}
        <div
          data-reveal
          className={`mt-24 grid gap-10 border-t border-b py-12 md:grid-cols-3 md:gap-12 ${
            isDark ? "border-botanical-sage/25" : "border-ivory-300"
          }`}
        >
          {BIOMASS_FACTS.map((fact) => {
            const match = fact.value.match(/^([^\d]*)(\d+)(.*)$/);
            return (
              <div key={fact.label} className="flex flex-col">
                <span
                  className={`font-serif text-[clamp(2.5rem,2rem+2vw,3.75rem)] leading-none ${
                    isDark ? "text-botanical-cream" : "text-forest-900"
                  }`}
                >
                  {match ? (
                    <TallyNumber
                      prefix={match[1]}
                      target={Number(match[2])}
                      suffix={match[3]}
                    />
                  ) : (
                    fact.value
                  )}
                </span>
              <span
                className={`mt-3 font-mono text-[0.7rem] tracking-[0.16em] uppercase ${
                  isDark ? "text-botanical-sage" : "text-ochre-500"
                }`}
              >
                {fact.label}
              </span>
              <p
                className={`mt-2 max-w-[34ch] text-sm leading-relaxed ${
                  isDark ? "text-botanical-moss/92" : "text-ink-secondary"
                }`}
              >
                {fact.detail}
              </p>
              <span
                className={`mt-3 font-serif text-xs italic ${
                  isDark ? "text-botanical-sage/85" : "text-ink-muted"
                }`}
              >
                Source: {fact.source}
              </span>
            </div>
            );
          })}
        </div>

        {/* Delicate botanical vine divider paired with spinning pearlescent flowers & new Plant 3 illustration */}
        <div className="mt-20 flex flex-wrap items-center justify-between gap-6">
          <div className="flex min-w-0 flex-1 items-center gap-4">
            <SpinningWhiteFlower size={46} tone={isDark ? "dark" : "light"} direction={1} turns={210} />
            <div className="min-w-0 flex-1">
              <BotanicalVineDivider tone={isDark ? "dark" : "light"} direction="ltr" />
            </div>
            <SpinningWhiteFlower size={40} tone={isDark ? "dark" : "light"} direction={-1} turns={180} />
          </div>
          <BotanicalSpecimenUnit
            src="/images/People of Brooklyn - Plant 3.png"
            alt="Terracotta woven pot with twin olive botanical leaves"
            width={78}
            height={112}
            tone={isDark ? "dark" : "light"}
            motionKind="sway"
            shape="arch"
            className="p-3"
          />
        </div>

        {/* Subtle Monograph Syllabus Index */}
        <div data-reveal className="mt-10">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-end gap-5">
              <BotanicalSpecimenUnit
                src="/images/units/amico-plant-1.svg"
                alt="Tall potted botanical leaf specimen"
                width={58}
                height={90}
                tone={isDark ? "dark" : "light"}
                motionKind="sway"
                shape="arch"
                className="hidden sm:inline-flex"
              />
              <div>
                <p
                  className={`font-mono text-[0.8125rem] tracking-[0.18em] uppercase ${
                    isDark ? "text-botanical-sage" : "text-ochre-500"
                  }`}
                >
                  Monograph Sequence
                </p>
                <h3
                  className={`text-section-title mt-2 font-serif ${
                    isDark ? "text-botanical-cream" : "text-forest-900"
                  }`}
                >
                  Eight chapters from soil to biosphere
                </h3>
              </div>
            </div>
            <a
              href="#underground"
              className={`editorial-link font-mono text-[0.78rem] tracking-[0.14em] uppercase ${
                isDark ? "text-botanical-moss hover:text-botanical-cream" : "text-forest-800"
              }`}
            >
              <span>Descend to 01 · Underground</span>
              <ArrowDownRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </a>
          </div>

          <div
            className={`grid divide-y border-t border-b md:grid-cols-2 md:divide-y-0 ${
              isDark
                ? "divide-botanical-sage/20 border-botanical-sage/25"
                : "divide-ivory-300 border-ivory-300"
            }`}
          >
            {CHAPTERS.map((chapter, index) => {
              const isOpen = Boolean(chapter.href);
              const content = (
                <div
                  className={`relative flex h-full items-baseline justify-between gap-4 overflow-hidden py-5 md:px-5 ${
                    isDark ? "border-botanical-sage/20" : "border-ivory-300"
                  } ${index % 2 === 1 ? "md:border-l" : ""} ${
                    index >= 2 ? "md:border-t" : ""
                  }`}
                >
                  {/* Subtle emerging corner leaf on hover */}
                  {isOpen && (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className={`pointer-events-none absolute top-2 right-2 h-5 w-5 opacity-0 transition-all duration-300 group-hover:opacity-75 group-hover:translate-x-0 translate-x-1 ${
                        isDark ? "text-botanical-sage" : "text-forest-700"
                      }`}
                      fill="none"
                    >
                      <path
                        d="M4 20C4 11 11 4 20 4C20 13 13 20 4 20Z"
                        stroke="currentColor"
                        strokeWidth="1"
                        fill="currentColor"
                        fillOpacity="0.14"
                      />
                    </svg>
                  )}

                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-mono text-[0.8125rem] tracking-[0.12em] ${
                        isDark ? "text-botanical-sage" : "text-ochre-500"
                      }`}
                    >
                      {chapter.number}
                    </span>
                    <div>
                      <span
                        className={`font-serif text-[1.4rem] transition-colors ${
                          isOpen
                            ? isDark
                              ? "text-botanical-cream group-hover:text-botanical-moss"
                              : "text-forest-900 group-hover:text-forest-700"
                            : isDark
                              ? "text-botanical-sage/75"
                              : "text-ink-muted"
                        }`}
                      >
                        {chapter.title}
                      </span>
                      <span
                        className={`ml-2.5 hidden font-serif text-[0.95rem] italic sm:inline ${
                          isDark ? "text-botanical-moss/75" : "text-ink-muted"
                        }`}
                      >
                        {chapter.latinSubtitle}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 font-mono text-[0.75rem] tracking-[0.14em] uppercase ${
                      isDark ? "text-botanical-sage" : "text-ink-muted"
                    }`}
                  >
                    {chapter.status === "planned"
                      ? "Next"
                      : isOpen
                        ? "Open"
                        : "Intro"}
                  </span>
                </div>
              );

              return isOpen && chapter.href ? (
                <a
                  key={chapter.id}
                  href={chapter.href}
                  className={`group block transition-all duration-300 hover:-translate-y-0.5 ${
                    isDark ? "hover:bg-botanical-canopy/45" : "hover:bg-ivory-200/65"
                  }`}
                >
                  {content}
                </a>
              ) : (
                <div key={chapter.id} className="opacity-75">
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
