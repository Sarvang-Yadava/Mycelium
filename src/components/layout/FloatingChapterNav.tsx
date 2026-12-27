"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { SkyToneButton, type SectionTone } from "@/components/ui/SkyToneSwitch";

interface ChapterWaypoint {
  id: string;
  label: string;
  href: string;
}

const WAYPOINTS: ChapterWaypoint[] = [
  { id: "top", label: "Canopy", href: "#top" },
  { id: "prologue", label: "00 · Prologue", href: "#prologue" },
  { id: "underground", label: "01 · Underground", href: "#underground" },
  { id: "stratigraphy", label: "02 · Soil", href: "#stratigraphy" },
  { id: "leaf-lab", label: "03 · Leaves", href: "#leaf-lab" },
  { id: "survival-lab", label: "04 · Survival", href: "#survival-lab" },
  { id: "ecosystem", label: "05 · Ecosystem", href: "#ecosystem" },
  { id: "evolution", label: "06 · Evolution", href: "#evolution" },
  { id: "atlas", label: "Atlas", href: "#atlas" },
];

interface FloatingChapterNavProps {
  theme: SectionTone;
  onChangeTheme: (next: SectionTone) => void;
}

/**
 * Floating vertical chapter navigator with a growing botanical stem progress line,
 * blooming completion flowers for visited sections, and the SINGLE universal
 * Sun/Smiling Moon light/dark mode switch for the entire site.
 */
export function FloatingChapterNav({
  theme,
  onChangeTheme,
}: FloatingChapterNavProps) {
  const [activeId, setActiveId] = useState("top");
  const [completed, setCompleted] = useState<Set<string>>(() => new Set(["top"]));
  const [surface, setSurface] = useState<"dark" | "light">("dark");

  const { scrollYProgress } = useScroll();
  const stemScale = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const update = () => {
      const midY = window.innerHeight * 0.42;
      let nextActive = "top";
      const newlyCompleted = new Set<string>();

      WAYPOINTS.forEach((wp) => {
        const el = document.getElementById(wp.id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= midY) {
          nextActive = wp.id;
        }
        if (rect.bottom <= window.innerHeight * 0.85 || rect.top <= midY) {
          newlyCompleted.add(wp.id);
        }
      });

      setActiveId(nextActive);
      setCompleted((prev) => {
        let changed = false;
        const merged = new Set(prev);
        newlyCompleted.forEach((id) => {
          if (!merged.has(id)) {
            merged.add(id);
            changed = true;
          }
        });
        return changed ? merged : prev;
      });

      const activeEl = document.getElementById(nextActive);
      const surfaceAttr = activeEl?.closest("[data-surface]")?.getAttribute("data-surface");
      setSurface(surfaceAttr === "paper" ? "light" : "dark");
    };

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        update();
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const isLight = surface === "light";

  return (
    <aside
      aria-label="Chapter progress navigation"
      className="fixed top-1/2 right-3 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
    >
      {/* Sleek floating botanical stem capsule guaranteeing crisp contrast on every surface */}
      <nav
        aria-label="Section waypoints"
        className={`relative flex flex-col items-center gap-5 rounded-full border px-2.5 py-4 backdrop-blur-md transition-colors duration-300 ${
          isLight
            ? "border-botanical-fern/28 bg-botanical-cream/90 text-botanical-forest shadow-sm"
            : "border-botanical-sage/25 bg-botanical-forest/88 text-botanical-cream shadow-lg"
        }`}
      >
        {/* Background stem rail */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-4 bottom-4 left-1/2 w-px -translate-x-1/2 ${
            isLight ? "bg-botanical-fern/25" : "bg-botanical-moss/22"
          }`}
        />
        {/* Growing botanical stem fill */}
        <motion.span
          aria-hidden="true"
          style={{ scaleY: stemScale, transformOrigin: "50% 0%" }}
          className={`pointer-events-none absolute top-4 bottom-4 left-1/2 w-[2px] -translate-x-1/2 ${
            isLight ? "bg-botanical-fern" : "bg-botanical-sage"
          }`}
        />

        {WAYPOINTS.map((wp) => {
          const isActive = activeId === wp.id;
          const isDone = completed.has(wp.id) && !isActive;

          return (
            <a
              key={wp.id}
              href={wp.href}
              aria-label={wp.label}
              aria-current={isActive ? "location" : undefined}
              className="group relative flex h-5 w-5 items-center justify-center rounded-full"
            >
              {/* Hover/focus label pill with opaque matching backdrop */}
              <span
                className={`pointer-events-none absolute top-1/2 right-8 -translate-y-1/2 whitespace-nowrap border px-2.5 py-1 font-mono text-[0.72rem] tracking-[0.12em] uppercase opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 ${
                  isLight
                    ? "translate-x-1 border-botanical-fern/30 bg-botanical-cream/96 text-botanical-forest shadow-sm"
                    : "translate-x-1 border-botanical-sage/35 bg-botanical-forest/96 text-botanical-cream shadow-md"
                }`}
              >
                {wp.label}
              </span>

              {/* Marker — blooms into a crisp botanical flower once completed */}
              {isDone ? (
                <motion.svg
                  aria-hidden="true"
                  viewBox="0 0 18 18"
                  initial={{ scale: 0.3, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 280, damping: 20 }}
                  className="relative z-10 h-4 w-4"
                  fill="none"
                >
                  {[0, 72, 144, 216, 288].map((deg) => (
                    <ellipse
                      key={deg}
                      cx="9"
                      cy="4.6"
                      rx="1.9"
                      ry="3.1"
                      transform={`rotate(${deg} 9 9)`}
                      fill={isLight ? "#194735" : "#d5e0c8"}
                    />
                  ))}
                  <circle
                    cx="9"
                    cy="9"
                    r="1.7"
                    fill={isLight ? "#f3f2e7" : "#102d23"}
                  />
                </motion.svg>
              ) : (
                <span
                  aria-hidden="true"
                  className={`relative z-10 block rounded-full border transition-all duration-300 ${
                    isActive
                      ? isLight
                        ? "h-3 w-3 border-botanical-forest bg-botanical-fern"
                        : "h-3 w-3 border-botanical-cream bg-botanical-sage shadow-[0_0_10px_rgba(139,167,122,0.8)]"
                      : isLight
                        ? "h-2 w-2 border-botanical-fern/60 bg-botanical-cream"
                        : "h-2 w-2 border-botanical-sage/55 bg-botanical-forest"
                  }`}
                />
              )}
            </a>
          );
        })}
      </nav>

      {/* Single Universal Light/Dark Mode Switch with Sun Rays & Smiling Moon animation */}
      <SkyToneButton
        variant="icon"
        tone={theme}
        onToggle={onChangeTheme}
        darkKind="forest-green"
        sectionLabel="all chapters"
        isLightSurface={isLight}
      />
    </aside>
  );
}
