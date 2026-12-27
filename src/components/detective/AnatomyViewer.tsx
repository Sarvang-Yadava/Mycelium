"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Compass, Sparkles } from "lucide-react";
import { ANATOMY_VIEWS, type AnatomyViewId } from "@/data/plantDetective";
import { TypewriterText } from "./TypewriterText";

function AnatomyDiagramSvg({ viewId }: { viewId: AnatomyViewId }) {
  if (viewId === "whole-plant") {
    return (
      <>
        <line x1="20" y1="218" x2="400" y2="218" stroke="#a68d65" strokeWidth="1.5" strokeDasharray="5 7" />
        {/* Stem */}
        <path d="M210,218 C208,164 212,110 210,64" stroke="#b8f2b0" strokeWidth="6" strokeLinecap="round" />
        {/* Leaves */}
        <path d="M210,148 C162,140 120,126 112,96 C158,104 192,124 210,148 Z" fill="#3a7d50" stroke="#ccf7c6" strokeWidth="1.5" />
        <path d="M210,136 C258,128 302,118 318,90 C272,96 234,114 210,136 Z" fill="#4f9460" stroke="#ccf7c6" strokeWidth="1.5" />
        {/* Blossom */}
        {[0, 72, 144, 216, 288].map((d) => (
          <ellipse key={d} cx="210" cy="36" rx="10" ry="18" transform={`rotate(${d} 210 52)`} fill="#f2f7ec" fillOpacity="0.92" stroke="#8ba77a" strokeWidth="1.2" />
        ))}
        <circle cx="210" cy="52" r="9" fill="#f7e69c" />
        {/* Roots & root hairs */}
        <path d="M210,218 C196,244 166,262 134,274 M210,218 C218,252 246,272 288,284 M210,218 C204,262 198,284 196,302" stroke="#d8c39b" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M168,260 L154,278 M252,270 L272,288 M242,262 L256,282" stroke="#f7e9a6" strokeWidth="1.2" strokeLinecap="round" />
      </>
    );
  }

  if (viewId === "leaf-cross") {
    return (
      <>
        <rect x="44" y="38" width="332" height="18" rx="4" fill="#d9edd2" fillOpacity="0.48" />
        <rect x="44" y="56" width="332" height="22" fill="#9bd695" fillOpacity="0.34" stroke="#ccf7c6" strokeWidth="1" />
        {/* Palisade cells */}
        {Array.from({ length: 11 }, (_, i) => (
          <rect key={i} x={52 + i * 29} y="82" width="23" height="62" rx="8" fill="#2d7a47" stroke="#b8f2b0" strokeWidth="1.1" />
        ))}
        {/* Vascular bundle vein */}
        <circle cx="282" cy="132" r="30" fill="#183e28" stroke="#ffd166" strokeWidth="1.8" />
        <circle cx="274" cy="124" r="10" fill="#5da6d6" fillOpacity="0.72" />
        <circle cx="290" cy="140" r="10" fill="#f7e69c" fillOpacity="0.72" />
        {/* Spongy cells */}
        {[[84, 178], [134, 186], [178, 174], [228, 192], [336, 176]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="18" fill="#3c8754" fillOpacity="0.78" stroke="#b8f2b0" strokeWidth="1" />
        ))}
        {/* Lower epidermis & stoma opening */}
        <rect x="44" y="218" width="156" height="20" fill="#9bd695" fillOpacity="0.3" />
        <rect x="260" y="218" width="116" height="20" fill="#9bd695" fillOpacity="0.3" />
        <ellipse cx="212" cy="230" rx="12" ry="14" fill="#b8f2b0" />
        <ellipse cx="248" cy="230" rx="12" ry="14" fill="#b8f2b0" />
      </>
    );
  }

  if (viewId === "root-cross") {
    return (
      <>
        <circle cx="210" cy="150" r="120" fill="#2b2114" stroke="#d8c39b" strokeWidth="3" />
        <circle cx="210" cy="150" r="96" fill="#3e311d" stroke="#b8f2b0" strokeOpacity="0.35" strokeWidth="1.5" />
        <circle cx="210" cy="150" r="56" fill="#183624" stroke="#ffd166" strokeWidth="2.4" strokeDasharray="6 4" />
        <path d="M210,114 L220,140 L246,150 L220,160 L210,186 L200,160 L174,150 L200,140 Z" fill="#63aad6" stroke="#d7f0ff" strokeWidth="1.2" />
        {[[188, 128], [232, 128], [188, 172], [232, 172]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="9" fill="#f7e69c" fillOpacity="0.82" />
        ))}
        {/* Root hairs projecting left & right */}
        <path d="M90,150 L48,142 M94,132 L54,116 M330,150 L372,158" stroke="#f7e9a6" strokeWidth="2" strokeLinecap="round" />
      </>
    );
  }

  if (viewId === "stem-cross") {
    return (
      <>
        <circle cx="210" cy="150" r="112" fill="#183624" stroke="#b8f2b0" strokeWidth="3" />
        <circle cx="210" cy="150" r="64" fill="#2a5738" fillOpacity="0.65" stroke="#8ba77a" strokeWidth="1.4" />
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 210 150)`}>
            <ellipse cx="210" cy="74" rx="16" ry="20" fill="#63aad6" fillOpacity="0.72" />
            <ellipse cx="210" cy="54" rx="13" ry="8" fill="#f7e69c" fillOpacity="0.82" />
          </g>
        ))}
      </>
    );
  }

  if (viewId === "flower") {
    return (
      <>
        {/* Petals */}
        <path d="M210,180 C138,162 96,112 114,72 C154,84 188,120 210,180 Z" fill="#f2f7ec" fillOpacity="0.88" stroke="#8ba77a" strokeWidth="1.4" />
        <path d="M210,180 C282,162 324,112 306,72 C266,84 232,120 210,180 Z" fill="#f2f7ec" fillOpacity="0.88" stroke="#8ba77a" strokeWidth="1.4" />
        {/* Sepals */}
        <path d="M210,208 C176,222 146,226 128,242 C164,242 192,228 210,208 Z" fill="#477653" />
        <path d="M210,208 C244,222 274,226 292,242 C256,242 228,228 210,208 Z" fill="#477653" />
        {/* Carpel / Ovary */}
        <path d="M210,72 L210,152 C180,158 176,204 210,214 C244,204 240,158 210,152 Z" fill="#9bd695" stroke="#194735" strokeWidth="2" />
        <ellipse cx="210" cy="70" rx="18" ry="8" fill="#ffd166" />
        {/* Stamens */}
        <path d="M182,190 C160,154 152,128 144,104 M238,190 C260,154 268,128 276,104" stroke="#f7e9a6" strokeWidth="2.5" />
        <ellipse cx="144" cy="100" rx="10" ry="6" fill="#ffd166" />
        <ellipse cx="276" cy="100" rx="10" ry="6" fill="#ffd166" />
      </>
    );
  }

  // plant-cell
  return (
    <>
      <rect x="58" y="42" width="304" height="216" rx="34" fill="#183d27" stroke="#b8f2b0" strokeWidth="9" />
      <rect x="70" y="54" width="280" height="192" rx="26" fill="#235436" stroke="#ccf7c6" strokeWidth="1.5" />
      {/* Central Vacuole */}
      <path d="M184,96 C236,80 302,102 310,158 C316,208 260,224 206,214 C168,206 164,122 184,96 Z" fill="#5da6d6" fillOpacity="0.48" stroke="#c2e9ff" strokeWidth="1.8" />
      {/* Nucleus */}
      <circle cx="128" cy="186" r="28" fill="#7c5d87" fillOpacity="0.72" stroke="#e9d2f2" strokeWidth="2" />
      {/* Chloroplasts */}
      {[[136, 102], [292, 198], [166, 224]].map(([cx, cy], i) => (
        <ellipse key={i} cx={cx} cy={cy} rx="24" ry="14" fill="#4aa860" stroke="#d5f7d0" strokeWidth="1.6" />
      ))}
      {/* Mitochondria */}
      <ellipse cx="288" cy="96" rx="22" ry="11" transform="rotate(-18 288 96)" fill="#c97b5d" stroke="#f7d2c2" strokeWidth="1.5" />
    </>
  );
}

export function AnatomyViewer() {
  const router = useRouter();
  const [viewId, setViewId] = useState<AnatomyViewId>("whole-plant");
  const view = ANATOMY_VIEWS.find((v) => v.id === viewId) ?? ANATOMY_VIEWS[0];
  const [partId, setPartId] = useState(view.parts[0].id);

  const activePart = view.parts.find((p) => p.id === partId) ?? view.parts[0];

  const switchView = (nextId: AnatomyViewId) => {
    setViewId(nextId);
    const next = ANATOMY_VIEWS.find((v) => v.id === nextId);
    if (next) setPartId(next.parts[0].id);
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="font-mono text-[0.7rem] tracking-[0.2em] text-[#b8f2b0] uppercase">
          Phase 04 · Interactive Layered Anatomy
        </p>
        <h3 className="font-serif text-[clamp(1.65rem,1.3rem+1.1vw,2.25rem)] text-white">
          Explore 6 Botanical Views
        </h3>
      </div>

      {/* 6 View Underline Tabs */}
      <div className="flex flex-wrap gap-x-5 gap-y-2 border-b border-botanical-sage/20 pb-3">
        {ANATOMY_VIEWS.map((v) => (
          <button
            key={v.id}
            type="button"
            onClick={() => switchView(v.id)}
            className={`cursor-pointer border-b-2 pb-1 font-mono text-[0.7rem] tracking-[0.1em] uppercase transition-colors ${
              v.id === viewId
                ? "border-[#b8f2b0] text-[#b8f2b0]"
                : "border-transparent text-white/65 hover:text-white"
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        {/* Interactive SVG Cutaway */}
        <div className="relative rounded-[20px] bg-[#0b1c14]/75 p-4 lg:col-span-7">
          <svg viewBox="0 0 420 310" className="block h-auto w-full" fill="none">
            <AnatomyDiagramSvg viewId={view.id} />

            {view.parts.map((p, idx) => {
              const selected = p.id === activePart.id;
              return (
                <g
                  key={p.id}
                  onClick={() => setPartId(p.id)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${p.label}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setPartId(p.id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <motion.circle
                    cx={p.cx}
                    cy={p.cy}
                    r={selected ? 16 : 12}
                    fill={selected ? "#ffd166" : "#b8f2b0"}
                    fillOpacity={selected ? 0.3 : 0.18}
                    animate={{ scale: selected ? [1, 1.25, 1] : 1 }}
                    transition={{ duration: 1.8, repeat: selected ? Infinity : 0 }}
                    style={{ transformBox: "view-box", transformOrigin: `${p.cx}px ${p.cy}px` }}
                  />
                  <circle
                    cx={p.cx}
                    cy={p.cy}
                    r="8"
                    fill={selected ? "#ffd166" : "#09140e"}
                    stroke={selected ? "#09140e" : "#b8f2b0"}
                    strokeWidth="2"
                  />
                  <text
                    x={p.cx}
                    y={p.cy + 3.5}
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="600"
                    fill={selected ? "#09140e" : "#ffffff"}
                  >
                    {idx + 1}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selected Structure Detail */}
        <div className="space-y-5 lg:col-span-5">
          <div>
            <p className="font-mono text-[0.68rem] tracking-[0.16em] text-[#ffd166] uppercase">
              {view.label} · {activePart.role}
            </p>
            <h4 className="mt-1 font-serif text-[2rem] leading-tight text-white">
              {activePart.label}
            </h4>
            <p className="mt-2 font-sans text-[0.98rem] leading-relaxed text-botanical-moss/92">
              <TypewriterText key={`${view.id}-${activePart.id}`} text={activePart.explanation} speedMs={14} step={2} />
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {view.parts.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPartId(p.id)}
                className={`cursor-pointer rounded-full px-3 py-1 font-sans text-[0.78rem] transition-colors ${
                  p.id === activePart.id
                    ? "bg-[#b8f2b0] text-[#09140e]"
                    : "bg-white/[0.08] text-white/80 hover:bg-white/[0.15]"
                }`}
              >
                {idx + 1}. {p.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              type="button"
              onClick={() => {
                router.push("/#atlas");
                window.setTimeout(() => {
                  window.dispatchEvent(
                    new CustomEvent("mycelium:open-topic", {
                      detail: { topicId: activePart.atlasId },
                    })
                  );
                }, 360);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[0.72rem] text-[#b8f2b0] uppercase hover:underline"
            >
              <Compass className="h-3.5 w-3.5" />
              <span>Open in Atlas</span>
            </button>

            <button
              type="button"
              onClick={() => {
                window.dispatchEvent(
                  new CustomEvent("mycelium:ask-myco", {
                    detail: {
                      question: `Explain the structure and biological role of ${activePart.label} inside ${view.label}.`,
                      mode: "investigate",
                    },
                  })
                );
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[0.72rem] text-[#ffd166] uppercase hover:underline"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Investigate w/ Myco</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
