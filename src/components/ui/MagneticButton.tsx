"use client";

import { useRef, useState } from "react";
import { motion } from "motion/react";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: "ivory" | "forest" | "outline-dark";
  ariaLabel?: string;
}

/**
 * Tactile botanical CTA with subtle magnetic pointer response and emerging leaf accent.
 * Disabled gracefully for touch devices and reduced-motion preferences via CSS/pointer checks.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  className = "",
  variant = "ivory",
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * 0.14, y: dy * 0.18 });
  };

  const reset = () => {
    setOffset({ x: 0, y: 0 });
    setHovered(false);
  };

  const palette =
    variant === "ivory"
      ? "bg-ivory-100 text-forest-950 hover:bg-ivory-50"
      : variant === "forest"
        ? "bg-forest-900 text-ivory-50 hover:bg-forest-800"
        : "border border-ivory-50/28 text-ivory-50 hover:border-ivory-50 hover:bg-ivory-50 hover:text-forest-950";

  const inner = (
    <>
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          width: hovered ? 16 : 0,
          opacity: hovered ? 1 : 0,
          marginRight: hovered ? 4 : -4,
        }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="inline-flex overflow-hidden align-middle"
      >
        <svg viewBox="0 0 18 18" className="h-3.5 w-3.5 shrink-0" fill="none">
          <path
            d="M3 15C3 8 8 3 15 3C15 10 10 15 3 15Z"
            stroke="currentColor"
            strokeWidth="1.25"
            fill="currentColor"
            fillOpacity="0.16"
          />
          <path
            d="M3 15L11 7"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </svg>
      </motion.span>
      {children}
    </>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={reset}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 260, damping: 20, mass: 0.5 }}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          aria-label={ariaLabel}
          className={`group inline-flex min-h-12 items-center gap-2.5 px-6 py-3 font-mono text-[0.75rem] tracking-[0.16em] uppercase transition-colors ${palette} ${className}`}
        >
          {inner}
        </a>
      ) : (
        <button
          type="button"
          onClick={onClick}
          aria-label={ariaLabel}
          className={`group inline-flex min-h-12 cursor-pointer items-center gap-2.5 px-6 py-3 font-mono text-[0.75rem] tracking-[0.16em] uppercase transition-colors ${palette} ${className}`}
        >
          {inner}
        </button>
      )}
    </motion.div>
  );
}
