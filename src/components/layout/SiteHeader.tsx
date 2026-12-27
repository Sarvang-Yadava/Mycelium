"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { BookOpen } from "lucide-react";
import { ChapterDrawer } from "./ChapterDrawer";

type HeaderSurface = "hero" | "paper" | "soil";

export function SiteHeader() {
  const [surface, setSurface] = useState<HeaderSurface>("hero");
  const [scrolled, setScrolled] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("intro");

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    let lastY = window.scrollY;

    const updateSurface = () => {
      const y = window.scrollY;
      setScrolled(y > 32);

      // Hide header when scrolling UP; reveal it only when scrolling DOWN (or at very top)
      if (y <= 40) {
        setHeaderHidden(false);
      } else if (Math.abs(y - lastY) > 6) {
        setHeaderHidden(y < lastY);
      }
      lastY = y;

      const probeY = 72;
      const sections = document.querySelectorAll<HTMLElement>("[data-surface]");
      let nextSurface: HeaderSurface = "hero";
      let nextSection = "intro";

      sections.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          const val = el.dataset.surface as HeaderSurface | undefined;
          if (val) nextSurface = val;
          if (el.dataset.sectionId) nextSection = el.dataset.sectionId;
        }
      });

      setSurface(nextSurface);
      setActiveSection(nextSection);
    };

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateSurface();
      });
    };

    updateSurface();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const isLightHeader = surface === "paper";

  const shellClasses = (() => {
    if (!scrolled && surface === "hero") {
      return "bg-transparent border-transparent text-botanical-cream";
    }
    if (surface === "paper") {
      return "bg-botanical-cream/92 border-botanical-moss text-botanical-forest backdrop-blur-md";
    }
    if (surface === "soil") {
      return "bg-botanical-forest/90 border-botanical-sage/20 text-botanical-cream backdrop-blur-md";
    }
    return "bg-forest-950/85 border-botanical-sage/18 text-botanical-cream backdrop-blur-md";
  })();

  const navLinkClass = isLightHeader
    ? "text-ink-secondary hover:text-forest-900"
    : "text-ivory-100/80 hover:text-ivory-50";

  const progressColor = isLightHeader ? "bg-forest-800" : "bg-ochre-300";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b transition-[transform,colors] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          headerHidden && !drawerOpen ? "-translate-y-full" : "translate-y-0"
        } ${shellClasses}`}
      >
        <div className="mx-auto flex h-20 max-w-[92rem] items-center justify-between gap-6 px-6 sm:px-10 lg:px-14">
          {/* Botanical Wordmark */}
          <a
            href="#top"
            className="group flex items-center gap-3 transition-opacity hover:opacity-85"
            aria-label="Mycelium — Return to top"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 28 28"
              className="h-6 w-6 shrink-0"
              fill="none"
            >
              <circle
                cx="14"
                cy="14"
                r="11.5"
                stroke="currentColor"
                strokeWidth="0.9"
                strokeOpacity="0.45"
              />
              <path
                d="M14 23V6M14 14C10.5 13 8.2 10.5 7.5 7.5M14 11.5C17.2 10.5 19.2 8.8 20 6.5M14 17.5C11 17 9 18.2 7.8 20M14 18.5C16.8 18 18.6 19 20 20.8"
                stroke="currentColor"
                strokeWidth="1.15"
                strokeLinecap="round"
              />
            </svg>
            <span className="font-serif text-xl tracking-[0.14em] uppercase">
              Mycelium
            </span>
          </a>

          {/* Primary Navigation — spacious, unified 01–04 numbering */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 md:flex lg:gap-9"
          >
            {[
              { href: "#underground", label: "01 · Underground" },
              { href: "#stratigraphy", label: "02 · Soil" },
              { href: "#leaf-lab", label: "03 · Leaves" },
              { href: "#survival-lab", label: "04 · Survival" },
              { href: "#ecosystem", label: "05 · Ecosystem" },
              { href: "#evolution", label: "06 · Evolution" },
              { href: "#atlas", label: "Atlas" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`editorial-link group font-mono text-[0.75rem] tracking-[0.15em] uppercase transition-colors ${navLinkClass}`}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 14 14"
                  className="-mr-0.5 h-3 w-3 shrink-0 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                  fill="none"
                >
                  <path
                    d="M2 12C2 6.5 6.5 2 12 2C12 7.5 7.5 12 2 12Z"
                    stroke="currentColor"
                    strokeWidth="1.15"
                    fill="currentColor"
                    fillOpacity="0.18"
                  />
                </svg>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Chapter Index Trigger */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-expanded={drawerOpen}
            className={`group inline-flex min-h-10 cursor-pointer items-center gap-2.5 border px-3.5 py-2 font-mono text-[0.7rem] tracking-[0.16em] uppercase transition-colors sm:px-4 ${
              isLightHeader
                ? "border-forest-900/25 text-forest-900 hover:border-forest-900 hover:bg-forest-900 hover:text-ivory-50"
                : "border-ivory-50/28 text-ivory-50 hover:border-ivory-50 hover:bg-ivory-50 hover:text-forest-950"
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Chapters</span>
            <span className="hidden opacity-60 sm:inline">06 / 06</span>
          </button>
        </div>

        {/* Continuous Scroll Progress Hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
          className={`h-[1.5px] w-full ${progressColor}`}
        />
      </header>

      <ChapterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        activeSection={activeSection}
      />
    </>
  );
}
