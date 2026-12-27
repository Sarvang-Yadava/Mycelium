"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MessageCircle, X } from "lucide-react";

export type MycoExpression = "idle" | "curious" | "thinking" | "happy" | "sad" | "shocked";

interface MycoCompanionProps {
  message: string;
  bubbleOpen: boolean;
  onToggleBubble: () => void;
  onPat?: () => void;
  patCount?: number;
  shocked?: boolean;
  expression?: MycoExpression;
  discoveredCount: number;
  totalCount: number;
  highlighted?: boolean;
  compact?: boolean;
}

/**
 * Myco — a natural botanical-illustration fungal companion residing near the
 * underground root network and beside the Living Leaf Lab. Supports gentle patting
 * on click to share fungal facts; repeated rapid pats trigger a startled
 * "Don't eat me!" shock expression.
 */
export function MycoCompanion({
  message,
  bubbleOpen,
  onToggleBubble,
  onPat,
  patCount = 0,
  shocked = false,
  expression = "idle",
  discoveredCount,
  totalCount,
  highlighted = false,
  compact = false,
}: MycoCompanionProps) {
  const [patPulse, setPatPulse] = useState(0);
  const [blinking, setBlinking] = useState(false);

  const activeExpression: MycoExpression = shocked ? "shocked" : expression;

  // Subtle occasional natural blink while idle
  useEffect(() => {
    if (activeExpression === "shocked") return;
    let blinkTimeout: number | null = null;
    const interval = window.setInterval(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      setBlinking(true);
      blinkTimeout = window.setTimeout(() => setBlinking(false), 160);
    }, 4400);
    return () => {
      window.clearInterval(interval);
      if (blinkTimeout) window.clearTimeout(blinkTimeout);
    };
  }, [activeExpression]);

  const handleClick = () => {
    setPatPulse((n) => n + 1);
    if (onPat) {
      onPat();
    } else {
      onToggleBubble();
    }
  };

  return (
    <div className="relative flex flex-col items-start gap-3">
      {/* Illustrated Fungal Companion Button — Click to pat! */}
      <button
        type="button"
        onClick={handleClick}
        aria-label={
          shocked
            ? "Myco looks startled — tap again gently"
            : "Pat Myco to learn a fungal fact"
        }
        title="Click to pat Myco"
        className="group relative flex shrink-0 cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-botanical-sage"
      >
        {/* Subtle patting hand/ripple ring indicator */}
        <AnimatePresence>
          {patPulse > 0 && (
            <motion.span
              key={`pat-ring-${patPulse}`}
              aria-hidden="true"
              initial={{ opacity: 0.9, scale: 0.65, y: -2 }}
              animate={{ opacity: 0, scale: 1.45, y: -12 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className={`pointer-events-none absolute -top-2 left-1/2 z-20 h-6 w-12 -translate-x-1/2 rounded-full border ${
                shocked ? "border-[#e6b38a]" : "border-botanical-moss"
              }`}
            />
          )}
        </AnimatePresence>

        {/* Startled droplet when shocked */}
        <AnimatePresence>
          {shocked && (
            <motion.svg
              key="shock-mark"
              aria-hidden="true"
              viewBox="0 0 24 24"
              initial={{ opacity: 0, scale: 0.4, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ type: "spring", stiffness: 360, damping: 18 }}
              className="pointer-events-none absolute -top-1 right-0 z-20 h-6 w-6"
              fill="none"
            >
              <path
                d="M12 3C12 3 6.5 10.2 6.5 14C6.5 17 9 19.5 12 19.5C15 19.5 17.5 17 17.5 14C17.5 10.2 12 3 12 3Z"
                fill="#d5e0c8"
                fillOpacity="0.9"
                stroke="#194735"
                strokeWidth="1"
              />
            </motion.svg>
          )}
        </AnimatePresence>

        <motion.div
          key={`myco-body-${patPulse}-${shocked ? "s" : "n"}`}
          initial={
            shocked
              ? { x: -4, y: 0, scaleY: 0.9, scaleX: 1.08 }
              : patPulse > 0
                ? { scaleY: 0.84, scaleX: 1.12, y: 4 }
                : false
          }
          animate={
            shocked
              ? {
                  x: [0, -5, 5, -3, 3, 0],
                  y: [0, -10, 0, -4, 0],
                  scaleY: 1,
                  scaleX: 1,
                  rotate: [0, -3, 3, 0],
                }
              : {
                  y: highlighted ? -3 : 0,
                  rotate: highlighted ? -2 : 0,
                  scaleY: 1,
                  scaleX: 1,
                }
          }
          transition={
            activeExpression === "shocked"
              ? { duration: 0.55, ease: "easeInOut" }
              : activeExpression === "happy"
                ? { type: "spring", stiffness: 280, damping: 12 }
                : { type: "spring", stiffness: 320, damping: 16 }
          }
          className={`myco-breathe relative ${
            compact ? "h-14 w-14 sm:h-16 sm:w-16" : "h-24 w-24 sm:h-28 sm:w-28"
          }`}
        >
          <svg
            viewBox="0 0 120 124"
            className="h-full w-full drop-shadow-[0_10px_22px_rgba(0,0,0,0.42)]"
            fill="none"
            role="img"
            aria-label={
              shocked
                ? "Myco looking startled with wide eyes and a small surprised mouth"
                : "Myco, a small cream-capped woodland mushroom"
            }
          >
            <defs>
              <radialGradient id="mycoCapGrad" cx="42%" cy="32%" r="68%">
                <stop offset="0%" stopColor="#faf4e6" />
                <stop offset="62%" stopColor="#eadcc2" />
                <stop offset="100%" stopColor="#cdb996" />
              </radialGradient>
              <linearGradient id="mycoStemGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#d8cab0" />
                <stop offset="48%" stopColor="#f5eee0" />
                <stop offset="100%" stopColor="#c4b393" />
              </linearGradient>
            </defs>

            {/* Fine mycelial threads anchoring base into green moss & humus */}
            <path
              d="M54,108 C46,114 36,116 26,118 M60,110 C58,116 56,120 52,122 M66,108 C76,114 86,116 96,119"
              stroke="#b7cea6"
              strokeOpacity="0.68"
              strokeWidth="1"
              strokeLinecap="round"
            />

            {/* Layered fern & moss basal tuft */}
            <path
              d="M38,107 C45,99 54,102 60,104 C68,101 76,99 84,107 C74,111 47,111 38,107Z"
              fill="#477653"
              fillOpacity="0.82"
            />
            <path
              d="M44,105 C39,98 34,96 29,97 M76,105 C81,98 86,96 91,97"
              stroke="#8ba77a"
              strokeWidth="1.2"
              strokeLinecap="round"
            />

            {/* Organic slender stipe (stem) */}
            <path
              d="M48,60 C46,74 44,92 49,106 C56,109 66,109 72,106 C76,92 73,74 71,60 Z"
              fill="url(#mycoStemGrad)"
              stroke="#8f7d60"
              strokeWidth="1"
            />

            {/* Delicate collar ring shading */}
            <path
              d="M47,68 C55,72 65,72 72,68"
              stroke="#9e8a69"
              strokeOpacity="0.45"
              strokeWidth="0.9"
            />

            {/* Expressive face — gentle smile normally, subtle reactions for curious/thinking/happy, shocked on rapid pats */}
            {activeExpression === "shocked" ? (
              <>
                <path
                  d="M50,73.5 C52.5,71.8 55,71.8 56.5,73"
                  stroke="#3b2f23"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                />
                <path
                  d="M64.5,73 C66,71.8 68.5,71.8 71,73.5"
                  stroke="#3b2f23"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                />
                <circle cx="53.8" cy="79" r="3.4" fill="#faf6ec" stroke="#2c241b" strokeWidth="1" />
                <circle cx="67.2" cy="79" r="3.4" fill="#faf6ec" stroke="#2c241b" strokeWidth="1" />
                <circle cx="53.8" cy="79" r="1.5" fill="#2c241b" />
                <circle cx="67.2" cy="79" r="1.5" fill="#2c241b" />
                <ellipse cx="60.5" cy="87.2" rx="2.6" ry="3.2" fill="#3e2f24" />
              </>
            ) : activeExpression === "happy" ? (
              <>
                <path d="M51.5,79.5 C53,76.8 56,76.8 57.5,79.5" stroke="#2c241b" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                <path d="M63.5,79.5 C65,76.8 68,76.8 69.5,79.5" stroke="#2c241b" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                <path d="M55.8,84.2 C58.5,88 62.5,88 65.2,84.2" stroke="#4a3c2d" strokeWidth="1.35" strokeLinecap="round" fill="none" />
                <ellipse cx="50" cy="83.2" rx="3" ry="1.6" fill="#c79578" fillOpacity="0.45" />
                <ellipse cx="71" cy="83.2" rx="3" ry="1.6" fill="#c79578" fillOpacity="0.45" />
              </>
            ) : activeExpression === "thinking" ? (
              <>
                <path d="M51,74.8 C53,74 55.5,74.2 57,74.8" stroke="#4a3c2d" strokeWidth="1" strokeLinecap="round" />
                <path d="M64,74.1 C66,72.8 68.5,72.9 70.2,74.2" stroke="#4a3c2d" strokeWidth="1" strokeLinecap="round" />
                <circle cx="55.2" cy="78.8" r="1.9" fill="#2c241b" />
                <circle cx="67.2" cy="78.8" r="1.9" fill="#2c241b" />
                <circle cx="55.8" cy="78.1" r="0.6" fill="#f7f1e3" />
                <circle cx="67.8" cy="78.1" r="0.6" fill="#f7f1e3" />
                <path d="M57.5,85.4 C59.5,84.7 61.5,85.2 63.2,84.9" stroke="#4a3c2d" strokeWidth="1.2" strokeLinecap="round" />
                <ellipse cx="50.5" cy="83.2" rx="2.4" ry="1.3" fill="#c79578" fillOpacity="0.28" />
                <ellipse cx="70.5" cy="83.2" rx="2.4" ry="1.3" fill="#c79578" fillOpacity="0.28" />
              </>
            ) : activeExpression === "sad" ? (
              <>
                {/* Gentle upturned puppy brows */}
                <path d="M50.5,75.4 C52.5,74.8 54.8,73.8 56.5,72.8" stroke="#4a3c2d" strokeWidth="1.05" strokeLinecap="round" fill="none" />
                <path d="M64.5,72.8 C66.2,73.8 68.5,74.8 70.5,75.4" stroke="#4a3c2d" strokeWidth="1.05" strokeLinecap="round" fill="none" />
                <circle cx="54.8" cy="79.4" r="2.0" fill="#2c241b" />
                <circle cx="66.2" cy="79.4" r="2.0" fill="#2c241b" />
                <circle cx="55.3" cy="78.7" r="0.65" fill="#f7f1e3" />
                <circle cx="66.7" cy="78.7" r="0.65" fill="#f7f1e3" />
                {/* Soft sad little frown */}
                <path
                  d="M57,86.8 C59,84.4 62,84.4 64,86.8"
                  stroke="#4a3c2d"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  fill="none"
                />
                <ellipse cx="50.5" cy="83.4" rx="2.3" ry="1.2" fill="#b8886e" fillOpacity="0.24" />
                <ellipse cx="70.5" cy="83.4" rx="2.3" ry="1.2" fill="#b8886e" fillOpacity="0.24" />
              </>
            ) : activeExpression === "curious" ? (
              <>
                <path d="M51.5,74.2 C53.5,72.8 55.8,72.8 57.2,73.8" stroke="#4a3c2d" strokeWidth="1" strokeLinecap="round" />
                <path d="M63.8,73.8 C65.2,72.8 67.5,72.8 69.5,74.2" stroke="#4a3c2d" strokeWidth="1" strokeLinecap="round" />
                <circle cx="54.5" cy="78.8" r="2.3" fill="#2c241b" />
                <circle cx="66.5" cy="78.8" r="2.3" fill="#2c241b" />
                <circle cx="55.3" cy="78" r="0.75" fill="#f7f1e3" />
                <circle cx="67.3" cy="78" r="0.75" fill="#f7f1e3" />
                <ellipse cx="60.5" cy="85.4" rx="1.6" ry="1.5" fill="#4a3c2d" />
                <ellipse cx="50.5" cy="83.2" rx="2.6" ry="1.4" fill="#c79578" fillOpacity="0.34" />
                <ellipse cx="70.5" cy="83.2" rx="2.6" ry="1.4" fill="#c79578" fillOpacity="0.34" />
              </>
            ) : (
              <>
                {blinking ? (
                  <>
                    <path d="M51.5,79 L57.5,79" stroke="#2c241b" strokeWidth="1.4" strokeLinecap="round" />
                    <path d="M63.5,79 L69.5,79" stroke="#2c241b" strokeWidth="1.4" strokeLinecap="round" />
                  </>
                ) : (
                  <>
                    <circle cx="54.5" cy="79" r="1.9" fill="#2c241b" />
                    <circle cx="66.5" cy="79" r="1.9" fill="#2c241b" />
                    <circle cx="55.1" cy="78.3" r="0.6" fill="#f7f1e3" />
                    <circle cx="67.1" cy="78.3" r="0.6" fill="#f7f1e3" />
                  </>
                )}
                <path
                  d="M57,84.5 C59,86.8 62,86.8 64,84.5"
                  stroke="#4a3c2d"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
                <ellipse cx="50.5" cy="83.2" rx="2.6" ry="1.4" fill="#c79578" fillOpacity="0.34" />
                <ellipse cx="70.5" cy="83.2" rx="2.6" ry="1.4" fill="#c79578" fillOpacity="0.34" />
              </>
            )}

            {/* Underside gill shadow */}
            <ellipse
              cx="60"
              cy="59"
              rx="38"
              ry="10.5"
              fill="#7c684f"
              stroke="#5c4b37"
              strokeWidth="0.9"
            />
            <path
              d="M27,59 L52,60 M34,63 L53,61 M44,67 L55,62 M58,69 L59,62 M72,67 L64,62 M84,64 L66,61 M92,59 L68,60"
              stroke="#d5c4a7"
              strokeOpacity="0.52"
              strokeWidth="0.85"
              strokeLinecap="round"
            />

            {/* Warm cream mushroom cap */}
            <path
              d="M19,58 C20,30 39,14 60,14 C81,14 100,30 101,58 C88,63 73,65 60,65 C47,65 32,63 19,58 Z"
              fill="url(#mycoCapGrad)"
              stroke="#8f7d60"
              strokeWidth="1.15"
              strokeLinejoin="round"
            />

            {/* Subtle muted green cap flecks */}
            <ellipse cx="44" cy="31" rx="5" ry="2.8" transform="rotate(-18 44 31)" fill="#b7cea6" fillOpacity="0.34" />
            <ellipse cx="72" cy="28" rx="3.8" ry="2.2" transform="rotate(14 72 28)" fill="#d5e0c8" fillOpacity="0.45" />
            <ellipse cx="82" cy="44" rx="4.2" ry="2" transform="rotate(28 82 44)" fill="#8ba77a" fillOpacity="0.28" />
            <path
              d="M36,24 C45,19 54,18 62,19"
              stroke="#fffdf7"
              strokeOpacity="0.65"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>

        {!compact && (
          <span className="mt-1 inline-flex items-center gap-1.5 font-mono text-[0.72rem] tracking-[0.14em] text-botanical-sage uppercase transition-colors group-hover:text-botanical-cream">
            {!bubbleOpen && <MessageCircle className="h-3 w-3" strokeWidth={1.6} />}
            <span>
              Myco · {discoveredCount}/{totalCount}
              {patCount > 0 ? " · Pat" : ""}
            </span>
          </span>
        )}
      </button>

      {/* Compact editorial speech bubble */}
      <AnimatePresence mode="wait">
        {bubbleOpen && (
          <motion.div
            key="myco-bubble"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={`relative w-full border px-4 py-3.5 text-botanical-cream shadow-xl backdrop-blur-sm transition-colors ${
              shocked
                ? "border-[#e6b38a]/75 bg-[#2a2318]/96"
                : "border-botanical-sage/40 bg-botanical-forest/95"
            }`}
          >
            <span
              aria-hidden="true"
              className={`block absolute -top-[6px] left-10 h-3 w-3 rotate-45 border-t border-l ${
                shocked
                  ? "border-[#e6b38a]/75 bg-[#2a2318]"
                  : "border-botanical-sage/40 bg-botanical-forest"
              }`}
            />
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-mono text-[0.68rem] tracking-[0.18em] text-botanical-sage uppercase">
                  {shocked
                    ? "Myco · Startled!"
                    : "Myco · Field Companion (tap to pat)"}
                </p>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={message}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="mt-1.5 font-serif text-[1.15rem] leading-snug text-botanical-cream"
                  >
                    &ldquo;{message}&rdquo;
                  </motion.p>
                </AnimatePresence>
              </div>
              <button
                type="button"
                onClick={onToggleBubble}
                aria-label="Minimize Myco's speech bubble"
                className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center text-botanical-moss/70 transition-colors hover:text-botanical-cream"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.6} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
