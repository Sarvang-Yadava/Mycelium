"use client";

import { prefersReducedMotion } from "./gsap";

let activeRaf = 0;

export function cancelSmoothScroll() {
  if (activeRaf) {
    window.cancelAnimationFrame(activeRaf);
    activeRaf = 0;
  }
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Silky, free-flowing programmatic scroll replacing abrupt browser jumps.
 * Scales duration smoothly by distance (680ms–1380ms) and cancels cleanly
 * the instant the user scrolls or touches the screen.
 */
export function smoothScrollToY(targetY: number, offsetHeader = 0) {
  cancelSmoothScroll();
  const dest = Math.max(0, Math.min(targetY - offsetHeader, document.documentElement.scrollHeight - window.innerHeight));

  if (prefersReducedMotion()) {
    window.scrollTo(0, dest);
    return;
  }

  const startY = window.scrollY;
  const delta = dest - startY;
  if (Math.abs(delta) < 6) return;

  const duration = Math.min(1380, Math.max(680, Math.abs(delta) * 0.42));
  const startTime = performance.now();

  const stopOnInput = () => {
    cancelSmoothScroll();
    cleanup();
  };
  const cleanup = () => {
    window.removeEventListener("wheel", stopOnInput);
    window.removeEventListener("touchstart", stopOnInput);
    window.removeEventListener("keydown", stopOnInput);
  };

  window.addEventListener("wheel", stopOnInput, { passive: true, once: true });
  window.addEventListener("touchstart", stopOnInput, { passive: true, once: true });
  window.addEventListener("keydown", stopOnInput, { passive: true, once: true });

  const tick = (now: number) => {
    const t = Math.min(1, (now - startTime) / duration);
    const eased = easeInOutCubic(t);
    window.scrollTo(0, startY + delta * eased);
    if (t < 1) {
      activeRaf = window.requestAnimationFrame(tick);
    } else {
      activeRaf = 0;
      cleanup();
    }
  };

  activeRaf = window.requestAnimationFrame(tick);
}

export function smoothScrollToElement(el: HTMLElement, offsetHeader = 72) {
  const y = el.getBoundingClientRect().top + window.scrollY;
  smoothScrollToY(y, offsetHeader);
}

export function smoothScrollToId(id: string, offsetHeader = 72) {
  if (id === "top") {
    smoothScrollToY(0, 0);
    return;
  }
  const el = document.getElementById(id);
  if (el) smoothScrollToElement(el, offsetHeader);
}
