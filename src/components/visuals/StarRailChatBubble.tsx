"use client";

import type { ReactNode } from "react";

/**
 * Stylized Honkai: Star Rail–inspired chat-bubble emblem matching the user's
 * uploaded silhouette (`Screenshot 2026-12-27 114044.png`), recolored in
 * luminous light green + obsidian black + pure white.
 */
export function StarRailBubbleIcon({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 88 76"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Top-left curved crest fin (echoing the screenshot's signature top fold) */}
      <path
        d="M17,22 C17,9 26,4 31,14 L32,20 L17,22 Z"
        fill="#ccf7c6"
        stroke="#0a0e0b"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Left wing curl */}
      <path
        d="M13,48 C5,46 5,55 12,56 C10,60 15,62 19,58"
        stroke="#a8f0a2"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#0b120d"
      />
      {/* Right curl accent */}
      <path
        d="M72,22 C80,20 80,29 73,31 C76,35 71,38 68,34"
        stroke="#a8f0a2"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#0b120d"
      />
      {/* Main dark sculptural bubble body */}
      <path
        d="M16,24 C16,18 22,15 30,15 L66,15 C72,15 74,19 72,26 L68,52 C66,61 59,64 50,64 L22,64 C14,64 11,59 13,52 L16,24 Z"
        fill="#0a0f0c"
        stroke="#b8f2b0"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Signature bright light-green top fold highlight */}
      <path
        d="M19,26 C21,20 27,18 35,18 L68,18 C70,18 70,22 65,24 L31,24 C25,24 21,28 20,38 C18,34 18,30 19,26 Z"
        fill="#b8f2b0"
      />
      {/* Subtle lower corner curves */}
      <path d="M22,63 C22,58 26,55 30,55" stroke="#8be086" strokeOpacity="0.6" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M56,63 C56,57 60,54 66,54" stroke="#8be086" strokeOpacity="0.6" strokeWidth="1.6" strokeLinecap="round" />
      {/* Clean pure white speech bars */}
      <rect x="29" y="34" width="30" height="4.2" rx="2.1" fill="#ffffff" />
      <rect x="29" y="44" width="19" height="4.2" rx="2.1" fill="#ffffff" />
    </svg>
  );
}

interface StarRailMessageBubbleProps {
  role: "user" | "myco";
  children: ReactNode;
  className?: string;
}

/**
 * Honkai: Star Rail–inspired borderless chat bubble in light green + black + white:
 * - Myco reply: luminous light-green fill with crisp black text & sculpted leafy top crest
 * - User prompt: deep obsidian-black fill with pure white text & light-green edge fold
 */
export function StarRailMessageBubble({
  role,
  children,
  className = "",
}: StarRailMessageBubbleProps) {
  if (role === "user") {
    return (
      <div className={`relative ml-auto max-w-[86%] ${className}`}>
        {/* Sculpted light-green corner crest */}
        <svg
          viewBox="0 0 28 16"
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 right-4 h-3.5 w-6"
          fill="none"
        >
          <path d="M4,15 C8,3 20,2 25,15 Z" fill="#b8f2b0" />
        </svg>
        <div
          className="relative rounded-tl-[20px] rounded-tr-[6px] rounded-br-[20px] rounded-bl-[16px] bg-[#0a0f0c] px-4 py-3 text-white shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
          style={{
            boxShadow: "inset 0 2.5px 0 #b8f2b0, 0 8px 24px rgba(0,0,0,0.42)",
          }}
        >
          <div className="font-sans text-[0.94rem] leading-relaxed text-white">
            {children}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative mr-auto max-w-[94%] ${className}`}>
      {/* Sculpted obsidian crest fold mirroring screenshot silhouette */}
      <svg
        viewBox="0 0 34 18"
        aria-hidden="true"
        className="pointer-events-none absolute -top-2.5 left-4 h-4 w-7"
        fill="none"
      >
        <path d="M3,17 C6,4 16,2 21,11 L29,17 Z" fill="#ccf7c6" />
        <path d="M7,14 C10,7 15,6 18,12" stroke="#0b120d" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <div
        className="relative rounded-tl-[6px] rounded-tr-[22px] rounded-br-[16px] rounded-bl-[22px] bg-[linear-gradient(160deg,#d8fbd3_0%,#b7f0b0_60%,#9fe898_100%)] px-4 py-3.5 text-[#090d0a]"
        style={{
          boxShadow: "inset 0 -2px 0 rgba(10,20,12,0.2), 0 12px 28px rgba(0,0,0,0.38)",
        }}
      >
        <div className="text-[#090d0a]">{children}</div>
      </div>
    </div>
  );
}
