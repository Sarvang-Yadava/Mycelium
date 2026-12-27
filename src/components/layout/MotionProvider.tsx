"use client";

import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { smoothScrollToId } from "@/lib/smoothScroll";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  // Global silky eased handler for all internal hash links (<a href="#...">)
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const link = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const rawHash = link.getAttribute("href");
      if (!rawHash || rawHash.length < 2) return;
      const id = rawHash.slice(1);
      if (id !== "top" && !document.getElementById(id)) return;
      e.preventDefault();
      window.history.pushState(null, "", rawHash);
      smoothScrollToId(id, 72);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
