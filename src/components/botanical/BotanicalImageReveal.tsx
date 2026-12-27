"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";

interface BotanicalImageRevealProps {
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "dark";
}

/**
 * Image entrance & hover frame: organic reveal clip mask on scroll arrival
 * plus delicate fine corner vines that grow cleanly on hover without obscuring photography.
 */
export function BotanicalImageReveal({
  children,
  className = "",
  tone = "light",
}: BotanicalImageRevealProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const stroke = tone === "dark" ? "#b7cea6" : "#477653";

  useEffect(() => {
    const wrap = wrapRef.current;
    const mask = maskRef.current;
    if (!wrap || !mask || prefersReducedMotion()) return;

    const gsap = ensureGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        mask,
        {
          clipPath: "inset(6% 4% 6% 4% round 24px 6px 24px 6px)",
        },
        {
          clipPath: "inset(0% 0% 0% 0% round 0px 0px 0px 0px)",
          duration: 1.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrap,
            start: "top 86%",
            once: true,
          },
        }
      );
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapRef}
      className={`relative ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div ref={maskRef}>{children}</div>

      {/* Top-left corner vine */}
      <svg
        aria-hidden="true"
        viewBox="0 0 54 54"
        className="pointer-events-none absolute -top-3 -left-3 z-20 h-12 w-12"
        fill="none"
      >
        <motion.path
          d="M6,48 C6,26 12,11 40,6 M14,16 C19,19 21,24 19,29 C14,27 12,22 14,16Z M28,9 C30,14 34,16 39,15 C36,10 32,8 28,9Z"
          stroke={stroke}
          strokeWidth="1.05"
          strokeLinecap="round"
          initial={{ pathLength: 0.25, opacity: 0.35 }}
          animate={{
            pathLength: hovered ? 1 : 0.45,
            opacity: hovered ? 0.95 : 0.42,
          }}
          transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>

      {/* Bottom-right corner vine */}
      <svg
        aria-hidden="true"
        viewBox="0 0 54 54"
        className="pointer-events-none absolute -right-3 -bottom-3 z-20 h-12 w-12 rotate-180"
        fill="none"
      >
        <motion.path
          d="M6,48 C6,26 12,11 40,6 M14,16 C19,19 21,24 19,29 C14,27 12,22 14,16Z M28,9 C30,14 34,16 39,15 C36,10 32,8 28,9Z"
          stroke={stroke}
          strokeWidth="1.05"
          strokeLinecap="round"
          initial={{ pathLength: 0.25, opacity: 0.35 }}
          animate={{
            pathLength: hovered ? 1 : 0.45,
            opacity: hovered ? 0.95 : 0.42,
          }}
          transition={{ duration: 0.58, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </div>
  );
}
