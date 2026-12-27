"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";
import { AmbientPollen } from "@/components/ui/AmbientPollen";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface HeroPlate {
  src: string;
  alt: string;
  plateCode: string;
  caption: string;
  objectPosition?: string;
}

const HERO_PLATES: HeroPlate[] = [
  {
    src: "/images/hero-canopy.jpg",
    alt: "Dew-tipped fern fronds and moss in a sunlit temperate old-growth forest understory",
    plateCode: "Plate 00",
    caption: "Dryopteris expansa — Temperate old-growth understory",
    objectPosition: "68% 45%",
  },
  {
    src: "/PLANTS/opt/plant-hero-01.webp",
    alt: "Atmospheric botanical foliage study from MYCELIUM's plant collection",
    plateCode: "Plate 01",
    caption: "Botanical Field Study I — Forest canopy & light",
    objectPosition: "55% 50%",
  },
  {
    src: "/PLANTS/opt/plant-hero-02.webp",
    alt: "Close-up living plant leaves in soft natural light",
    plateCode: "Plate 02",
    caption: "Botanical Field Study II — Leaf structure & pigment",
    objectPosition: "55% 48%",
  },
  {
    src: "/PLANTS/opt/plant-hero-03.webp",
    alt: "Lush green botanical texture in atmospheric depth",
    plateCode: "Plate 03",
    caption: "Botanical Field Study III — Vascular foliage geometry",
    objectPosition: "50% 45%",
  },
  {
    src: "/PLANTS/opt/plant-hero-04.webp",
    alt: "Natural woodland flora bathed in diffused daylight",
    plateCode: "Plate 04",
    caption: "Botanical Field Study IV — Living understory forms",
    objectPosition: "52% 48%",
  },
  {
    src: "/PLANTS/opt/plant-hero-05.webp",
    alt: "Macro view of botanical plant leaves and surface detail",
    plateCode: "Plate 05",
    caption: "Botanical Field Study V — Surface cuticle & veins",
    objectPosition: "50% 50%",
  },
  {
    src: "/PLANTS/opt/plant-hero-06.webp",
    alt: "Sun-dappled plant composition celebrating terrestrial flora",
    plateCode: "Plate 06",
    caption: "Botanical Field Study VI — Adaptation in natural light",
    objectPosition: "50% 50%",
  },
];

const CYCLE_MS = 5600;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [plateIdx, setPlateIdx] = useState(0);
  const [inView, setInView] = useState(true);

  const activePlate = HERO_PLATES[plateIdx];
  const nextPlate = HERO_PLATES[(plateIdx + 1) % HERO_PLATES.length];

  // Pause hero crossfading automatically whenever scrolled past the hero
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => setInView(Boolean(entries[0]?.isIntersecting)),
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Gentle auto-rotation: first image vanishes smoothly as the next rises
  useEffect(() => {
    if (!inView || prefersReducedMotion()) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setPlateIdx((i) => (i + 1) % HERO_PLATES.length);
    }, CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [inView]);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const content = contentRef.current;
    if (!section || !bg || !content || prefersReducedMotion()) return;

    const gsap = ensureGsap();
    const ctx = gsap.context(() => {
      gsap.to(bg, {
        yPercent: 14,
        scale: 1.06,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(content, {
        yPercent: -10,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom 20%",
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      data-surface="hero"
      data-section-id="intro"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-forest-950 text-ivory-50"
    >
      {/* Full-bleed crossfading optimized plant photography with subtle scroll parallax */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 -top-6 -bottom-10 will-change-transform"
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={activePlate.src}
            initial={plateIdx === 0 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1.0 }}
            exit={{ opacity: 0, scale: 1.07 }}
            transition={{
              opacity: { duration: 1.7, ease: [0.4, 0, 0.2, 1] },
              scale: { duration: 5.8, ease: "easeOut" },
            }}
            className="absolute inset-0 will-change-[opacity,transform]"
          >
            <Image
              src={activePlate.src}
              alt={activePlate.alt}
              fill
              priority={plateIdx === 0}
              fetchPriority={plateIdx === 0 ? "high" : "auto"}
              quality={82}
              sizes="100vw"
              style={{ objectPosition: activePlate.objectPosition ?? "50% 50%" }}
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Quiet hidden preload for ONLY the next plate so crossfades never stall or flash */}
        <div className="sr-only" aria-hidden="true">
          <Image
            src={nextPlate.src}
            alt=""
            width={64}
            height={36}
            loading="eager"
            quality={75}
          />
        </div>
      </div>

      {/* Deep forest-green atmospheric scrims preserving emerald depth and golden light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(102deg,rgba(10,32,24,0.92)_0%,rgba(16,45,35,0.72)_38%,rgba(25,71,53,0.22)_70%,rgba(10,32,24,0.36)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(10,32,24,0.56)_0%,transparent_24%,transparent_64%,rgba(16,45,35,0.92)_100%)]"
      />

      <AmbientPollen tone="forest" />

      {/* Top breathing space matching fixed header height */}
      <div className="h-20 shrink-0" aria-hidden="true" />

      {/* Main editorial centerpiece */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex w-full max-w-[90rem] flex-1 flex-col justify-center px-5 py-12 sm:px-8 lg:px-12"
      >
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0.9, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono text-[0.8125rem] tracking-[0.22em] text-ochre-300 uppercase"
          >
            Field Monograph · Vol. I · Botanical Biology
          </motion.p>

          <motion.h1
            initial={{ opacity: 0.92, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.85,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-hero-title mt-5 font-serif font-light text-ivory-50"
          >
            Mycelium
          </motion.h1>

          <motion.p
            initial={{ opacity: 0.9, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-3 font-serif text-[clamp(1.65rem,1.25rem+1.7vw,3rem)] leading-[1.12] font-light italic text-[#dde4d9]"
          >
            The Hidden World of Plants
          </motion.p>

          <motion.p
            initial={{ opacity: 0.88, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-7 max-w-[48ch] text-[1.125rem] leading-[1.68] text-[#dce2d9] sm:text-[1.2rem]"
          >
            An interactive scientific exploration of plant biology, soil
            symbiosis, and the photosynthetic architecture that quietly sustains
            terrestrial life on Earth.
          </motion.p>

          <motion.div
            initial={{ opacity: 0.9, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: 0.32,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-10 flex flex-wrap items-center gap-6 sm:gap-8"
          >
            <MagneticButton href="#prologue" variant="ivory">
              <span>Begin Reading</span>
              <ArrowDown
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
                strokeWidth={1.6}
              />
            </MagneticButton>

            <a
              href="#root-network"
              className="editorial-link font-mono text-[0.75rem] tracking-[0.16em] text-ivory-100/92 uppercase hover:text-ivory-50"
            >
              Explore Root Network
            </a>
          </motion.div>
        </div>
      </div>

      {/* Subtle crossing botanical silhouette at bottom seam transitioning into Prologue */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 80"
        className="boundary-leaf pointer-events-none absolute right-[12%] -bottom-6 z-20 hidden h-20 w-28 text-botanical-sage/65 md:block"
        fill="none"
      >
        <path
          d="M12,72 C24,42 54,18 106,10 C96,42 66,64 12,72 Z"
          fill="currentColor"
          fillOpacity="0.28"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path d="M12,72 L86,20" stroke="currentColor" strokeWidth="0.9" />
      </svg>

      {/* Bottom editorial specimen bar with subtle clickable plate dots & scroll cue */}
      <div className="relative z-10 border-t border-ivory-50/12">
        <div className="mx-auto flex max-w-[90rem] flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePlate.plateCode}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.45 }}
                className="flex flex-wrap items-baseline gap-x-4 gap-y-1"
              >
                <span className="font-mono text-[0.8125rem] tracking-[0.14em] text-ochre-300 uppercase">
                  {activePlate.plateCode}
                </span>
                <p className="font-serif text-[1.0625rem] italic text-[#d5ddd2]">
                  {activePlate.caption}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Minimal plate selector dots */}
            <div className="flex items-center gap-2" role="tablist" aria-label="Hero plant plates">
              {HERO_PLATES.map((p, idx) => (
                <button
                  key={p.src}
                  type="button"
                  role="tab"
                  aria-selected={idx === plateIdx}
                  aria-label={`Show ${p.plateCode}`}
                  onClick={() => setPlateIdx(idx)}
                  className={`h-1.5 cursor-pointer rounded-full transition-all duration-500 ${
                    idx === plateIdx
                      ? "w-5 bg-[#b8f2b0]"
                      : "w-1.5 bg-ivory-50/35 hover:bg-ivory-50/70"
                  }`}
                />
              ))}
            </div>
          </div>

          <a
            href="#prologue"
            className="group inline-flex items-center gap-3 font-mono text-[0.8125rem] tracking-[0.18em] text-ivory-100/80 uppercase transition-colors hover:text-ivory-50"
            aria-label="Scroll down to the Prologue"
          >
            <span>Scroll</span>
            <span
              aria-hidden="true"
              className="relative flex h-6 w-px items-start justify-center bg-ivory-50/25"
            >
              <span className="scroll-cue-line block h-3 w-px bg-ivory-50" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
