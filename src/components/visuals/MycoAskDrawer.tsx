"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Compass,
  Database,
  ExternalLink,
  EyeOff,
  RefreshCw,
  X,
} from "lucide-react";
import { MYCO_MESSAGES } from "@/data/mycoDialogue";
import type { MycoAnswerMode, MycoAskResponse } from "@/lib/knowledge/types";
import { GiantGranuleMushroom } from "./GiantGranuleMushroom";
import { ShinyDotPlant } from "./ShinyDotPlant";
import { StarRailBubbleIcon, StarRailMessageBubble } from "./StarRailChatBubble";
import { TypewriterText } from "@/components/detective/TypewriterText";
import { smoothScrollToId } from "@/lib/smoothScroll";

const SAMPLE_QUESTIONS = [
  "What is photosynthesis?",
  "How does xylem transport water?",
  "Where is Quercus robur native?",
  "Is Utricularia kaieteurensis accepted?",
  "Why do mangroves have specialized roots?",
  "What is mycorrhiza?",
  "How do ferns reproduce?",
  "Gymnosperms vs angiosperms?",
];

type IdleFace = "idle" | "curious" | "thinking" | "happy" | "wink";
const IDLE_FACES: IdleFace[] = ["idle", "curious", "happy", "thinking", "wink"];

type OpenPhase = "closed" | "yesss" | "mushroom" | "open" | "closing";

interface SourceSummary {
  id: string;
  name: string;
  shortName: string;
  baseUrl: string;
  enabled: boolean;
  accessMethod: string;
  primaryPurpose: string;
  lastSyncedAt: string | null;
  chunkCount: number;
}

interface SourcesApiPayload {
  atlasTopicCount: number;
  externalChunkCount: number;
  geminiConfigured: boolean;
  geminiModel?: string | null;
  wcvpStats?: {
    available: boolean;
    totalNames: number;
    acceptedNames: number;
    distributions: number;
    version: string;
    doi: string;
    license: string;
  };
  sources: SourceSummary[];
}

interface ChatEntry {
  id: number;
  question: string;
  mode: MycoAnswerMode;
  response?: MycoAskResponse;
  error?: string;
  hidden?: boolean;
  reforming?: boolean;
}

/** Mini animated Myco character with cycling idle faces + sparkling shiny eyes on hover! */
function MiniHoverMyco({
  face,
  shinyHover,
  joyLeap,
}: {
  face: IdleFace;
  shinyHover: boolean;
  joyLeap: boolean;
}) {
  const showShiny = shinyHover || joyLeap;

  return (
    <motion.svg
      viewBox="0 0 88 86"
      className="h-14 w-14 drop-shadow-[0_10px_18px_rgba(0,0,0,0.48)] sm:h-16 sm:w-16"
      fill="none"
      animate={
        joyLeap
          ? { y: [0, -16, -6], scale: [1, 1.18, 1.08], rotate: [0, -5, 4, 0] }
          : shinyHover
            ? { y: -6, scale: 1.08, rotate: -2 }
            : { y: [0, -3, 0], rotate: [0, 1.5, 0, -1.5, 0] }
      }
      transition={
        joyLeap
          ? { duration: 0.36, ease: "easeOut" }
          : shinyHover
            ? { type: "spring", stiffness: 320, damping: 16 }
            : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
      }
    >
      <defs>
        <radialGradient id="miniCapGrad" cx="44%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#f5fff2" />
          <stop offset="56%" stopColor="#d9f5d4" />
          <stop offset="100%" stopColor="#8fd189" />
        </radialGradient>
      </defs>

      {/* Hanging tiny mycelial root strands below */}
      <path
        d="M36,75 C32,80 27,82 22,83 M44,76 C44,81 43,83 41,85 M52,75 C56,80 61,82 66,83"
        stroke="#b8f2b0"
        strokeOpacity="0.65"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Creamy stem */}
      <path
        d="M34,46 C32,56 32,68 36,75 C42,78 48,78 52,75 C56,68 56,56 54,46 Z"
        fill="#f6f4eb"
        stroke="#0a0f0c"
        strokeWidth="1.4"
      />

      {/* Gill shadow */}
      <ellipse cx="44" cy="45" rx="28" ry="8" fill="#183625" />

      {/* Luminous light-green cream cap */}
      <path
        d="M14,44 C15,21 29,9 44,9 C59,9 73,21 74,44 C64,49 24,49 14,44 Z"
        fill="url(#miniCapGrad)"
        stroke="#0a0f0c"
        strokeWidth="1.5"
      />
      <ellipse cx="32" cy="23" rx="4.5" ry="2.6" transform="rotate(-18 32 23)" fill="#ffffff" fillOpacity="0.72" />
      <ellipse cx="56" cy="22" rx="3.4" ry="2.1" transform="rotate(14 56 22)" fill="#ffffff" fillOpacity="0.65" />
      <circle cx="46" cy="31" r="2.2" fill="#f7e9a6" fillOpacity="0.78" />

      {/* Dynamic Faces! */}
      {showShiny ? (
        /* Hover / click: BIG joyful smile + SHINY SPARKLING STAR EYES */
        <>
          <circle cx="38" cy="59" r="3.4" fill="#0a0f0c" />
          <circle cx="50" cy="59" r="3.4" fill="#0a0f0c" />
          {/* Four-point shiny eye sparkles */}
          <path d="M38,55.8 L38.6,57.4 L40.2,58 L38.6,58.6 L38,60.2 L37.4,58.6 L35.8,58 L37.4,57.4 Z" fill="#ffffff" />
          <path d="M50,55.8 L50.6,57.4 L52.2,58 L50.6,58.6 L50,60.2 L49.4,58.6 L47.8,58 L49.4,57.4 Z" fill="#ffffff" />
          <circle cx="39.6" cy="60.4" r="0.9" fill="#b8f2b0" />
          <circle cx="51.6" cy="60.4" r="0.9" fill="#b8f2b0" />
          {/* Happy rosy cheeks */}
          <ellipse cx="33.5" cy="63.5" rx="2.6" ry="1.4" fill="#e79e8d" fillOpacity="0.65" />
          <ellipse cx="54.5" cy="63.5" rx="2.6" ry="1.4" fill="#e79e8d" fillOpacity="0.65" />
          {/* Wide beaming smile */}
          <path
            d="M39.5,64.2 C42,69 46,69 48.5,64.2 Z"
            fill="#0a0f0c"
          />
          {/* Floating sparkle outside cap */}
          <motion.path
            d="M72,14 L73.6,18 L77.6,19.6 L73.6,21.2 L72,25.2 L70.4,21.2 L66.4,19.6 L70.4,18 Z"
            fill="#f7e9a6"
            animate={{ scale: [0.8, 1.25, 0.8], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 0.9, repeat: Infinity }}
            style={{ transformOrigin: "72px 19.6px" }}
          />
        </>
      ) : face === "wink" ? (
        <>
          <path d="M35.5,59.5 C37,57 39.5,57 40.8,59.5" stroke="#0a0f0c" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="50" cy="59.2" r="2.2" fill="#0a0f0c" />
          <circle cx="50.7" cy="58.4" r="0.7" fill="#ffffff" />
          <path d="M40.5,65 C43,67.5 45.5,67.5 47.8,65" stroke="#0a0f0c" strokeWidth="1.5" strokeLinecap="round" />
          <ellipse cx="34" cy="63" rx="2" ry="1.1" fill="#e79e8d" fillOpacity="0.45" />
          <ellipse cx="54" cy="63" rx="2" ry="1.1" fill="#e79e8d" fillOpacity="0.45" />
        </>
      ) : face === "happy" ? (
        <>
          <path d="M35.5,59.5 C37,56.8 39.5,56.8 41,59.5" stroke="#0a0f0c" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M47,59.5 C48.5,56.8 51,56.8 52.5,59.5" stroke="#0a0f0c" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M40,64.8 C42.5,67.8 45.5,67.8 48,64.8" stroke="#0a0f0c" strokeWidth="1.6" strokeLinecap="round" />
        </>
      ) : face === "curious" ? (
        <>
          <circle cx="38.2" cy="59" r="2.4" fill="#0a0f0c" />
          <circle cx="49.8" cy="59" r="2.4" fill="#0a0f0c" />
          <circle cx="39" cy="58.2" r="0.8" fill="#ffffff" />
          <circle cx="50.6" cy="58.2" r="0.8" fill="#ffffff" />
          <ellipse cx="44" cy="65.8" rx="1.7" ry="1.9" fill="#0a0f0c" />
        </>
      ) : face === "thinking" ? (
        <>
          <path d="M35.5,55.2 L40.5,54.8" stroke="#0a0f0c" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M47.5,54 L52.5,55.2" stroke="#0a0f0c" strokeWidth="1.3" strokeLinecap="round" />
          <circle cx="38.8" cy="59.2" r="2" fill="#0a0f0c" />
          <circle cx="50.4" cy="59.2" r="2" fill="#0a0f0c" />
          <path d="M41.2,65.6 C43,65 45,65.4 46.8,65" stroke="#0a0f0c" strokeWidth="1.5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="38.2" cy="59.2" r="2.1" fill="#0a0f0c" />
          <circle cx="49.8" cy="59.2" r="2.1" fill="#0a0f0c" />
          <circle cx="38.9" cy="58.4" r="0.7" fill="#ffffff" />
          <circle cx="50.5" cy="58.4" r="0.7" fill="#ffffff" />
          <path d="M40.5,65 C42.8,67.2 45.2,67.2 47.5,65" stroke="#0a0f0c" strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}
    </motion.svg>
  );
}

/** Organic hanging roots & shiny sprouting granules along the compact Myco panel perimeter (zero flat boxes!) */
function HangingRootsDecoration() {
  return (
    <>
      {/* Top roots suspending the compact panel softly from above */}
      <svg
        viewBox="0 0 420 68"
        aria-hidden="true"
        className="pointer-events-none absolute -top-14 left-1/2 z-0 h-16 w-[92%] -translate-x-1/2"
        fill="none"
      >
        <motion.path
          d="M68,0 C74,24 54,42 64,68 M72,18 C92,28 96,46 88,68 M352,0 C346,22 366,44 356,68 M346,16 C324,30 326,48 334,68 M210,0 C206,20 222,38 210,68"
          stroke="#a8f0a2"
          strokeOpacity="0.6"
          strokeWidth="1.6"
          strokeLinecap="round"
          initial={{ pathLength: 0.35 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
        {/* Twinkling shiny granules clinging to hanging roots */}
        {[
          [64, 34, 3], [90, 48, 2.2], [214, 30, 2.8], [356, 38, 3.1], [328, 52, 2.4],
        ].map(([cx, cy, r], i) => (
          <motion.circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            fill={i % 2 === 0 ? "#ffffff" : "#b8f2b0"}
            animate={{ opacity: [0.35, 1, 0.35], scale: [0.85, 1.35, 0.85] }}
            transition={{ duration: 2.2 + i * 0.35, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </svg>

      {/* Subtle sporadic edge root curls + shiny spore granules */}
      <svg
        viewBox="0 0 80 140"
        aria-hidden="true"
        className="pointer-events-none absolute top-14 -left-7 z-20 h-32 w-16"
        fill="none"
      >
        <path
          d="M52,6 C28,16 14,38 26,64 C32,78 18,96 28,128"
          stroke="#b8f2b0"
          strokeOpacity="0.52"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <motion.circle
          cx="22" cy="48" r="2.6" fill="#f7e9a6"
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 2.6, repeat: Infinity }}
        />
        <motion.circle
          cx="24" cy="94" r="2.1" fill="#ffffff"
          animate={{ opacity: [0.9, 0.25, 0.9] }}
          transition={{ duration: 2.1, repeat: Infinity }}
        />
      </svg>

      <svg
        viewBox="0 0 80 140"
        aria-hidden="true"
        className="pointer-events-none absolute right-[-1.75rem] bottom-16 z-20 h-32 w-16"
        fill="none"
      >
        <path
          d="M28,8 C52,22 64,46 50,74 C44,88 58,108 46,132"
          stroke="#b8f2b0"
          strokeOpacity="0.52"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <motion.circle
          cx="54" cy="52" r="2.5" fill="#b8f2b0"
          animate={{ opacity: [0.25, 1, 0.25] }}
          transition={{ duration: 2.4, repeat: Infinity }}
        />
        <motion.circle
          cx="50" cy="108" r="2.2" fill="#f7e9a6"
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 2.8, repeat: Infinity }}
        />
      </svg>
    </>
  );
}

/**
 * Bottom-center hovering animated Myco companion with:
 * - Cycling idle faces & shiny sparkling eyes on hover
 * - "Yesss!" pop → giant granule mushroom swell → compact hanging-on-roots panel
 * - Honkai: Star Rail–inspired light green / black / white borderless chat bubbles
 * - Custom fonts from public/fonts/ (Rallomy, Mobalys, The Munday)
 * - Full live Gemini 3.5 Flash Lite + 1.45M Kew WCVP + OpenStax + FAO + Atlas RAG
 */
export function MycoAskDrawer() {
  const router = useRouter();
  const [phase, setPhase] = useState<OpenPhase>("closed");
  const [hovered, setHovered] = useState(false);
  const [idleFaceIdx, setIdleFaceIdx] = useState(0);

  const [tab, setTab] = useState<"chat" | "sources">("chat");
  const [mode, setMode] = useState<MycoAnswerMode>("quick");
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<ChatEntry[]>([]);
  const [expandedCit, setExpandedCit] = useState<string | null>(null);
  const [sourcesInfo, setSourcesInfo] = useState<SourcesApiPayload | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [syncNote, setSyncNote] = useState<string | null>(null);
  const [patCount, setPatCount] = useState(0);
  const [patFlash, setPatFlash] = useState<string | null>(null);

  const timersRef = useRef<number[]>([]);
  const scrollEndRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(1);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  // Cycle cute idle faces automatically when closed
  useEffect(() => {
    if (phase !== "closed" || hovered) return;
    const t = window.setInterval(() => {
      setIdleFaceIdx((i) => (i + 1) % IDLE_FACES.length);
    }, 2800);
    return () => window.clearInterval(t);
  }, [phase, hovered]);

  // Lazy-fetch live source & Gemini/WCVP stats when opened
  useEffect(() => {
    if (phase !== "open" || sourcesInfo) return;
    let active = true;
    fetch("/api/myco/sources", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: SourcesApiPayload | null) => {
        if (active && data) setSourcesInfo(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [phase, sourcesInfo]);

  // Smooth scroll to latest bubble
  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [history, loading]);

  const triggerOpen = useCallback(
    (prefill?: string, nextMode?: MycoAnswerMode) => {
      clearTimers();
      if (nextMode) setMode(nextMode);
      if (prefill) setQuestion(prefill);
      setTab("chat");

      // Beat 1: "Yesss!" pop!
      setPhase("yesss");
      // Beat 2: Giant granule mushroom swells up
      timersRef.current.push(
        window.setTimeout(() => setPhase("mushroom"), 320)
      );
      // Beat 3: Smoothly forms into compact hanging-roots chat panel
      timersRef.current.push(
        window.setTimeout(() => setPhase("open"), 840)
      );
    },
    [clearTimers]
  );

  const triggerClose = useCallback(() => {
    clearTimers();
    setPhase("closing");
    timersRef.current.push(
      window.setTimeout(() => setPhase("closed"), 340)
    );
  }, [clearTimers]);

  // Support global trigger & Escape key
  useEffect(() => {
    const onAsk = (e: Event) => {
      const detail = (e as CustomEvent<{ question?: string; mode?: MycoAnswerMode }>).detail;
      triggerOpen(detail?.question, detail?.mode);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && phase === "open") triggerClose();
    };
    window.addEventListener("mycelium:ask-myco", onAsk);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mycelium:ask-myco", onAsk);
      window.removeEventListener("keydown", onKey);
    };
  }, [phase, triggerOpen, triggerClose]);

  const submitQuestion = useCallback(
    async (qText: string, activeMode: MycoAnswerMode = mode) => {
      const trimmed = qText.trim();
      if (!trimmed || loading) return;
      const entryId = idRef.current++;
      setQuestion("");
      setLoading(true);
      setPatFlash(null);
      setExpandedCit(null);
      setHistory((prev) => [...prev, { id: entryId, question: trimmed, mode: activeMode }]);

      try {
        const res = await fetch("/api/myco/ask", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: trimmed, mode: activeMode }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as MycoAskResponse;
        setHistory((prev) =>
          prev.map((e) => (e.id === entryId ? { ...e, response: data } : e))
        );
      } catch {
        setHistory((prev) =>
          prev.map((e) =>
            e.id === entryId
              ? { ...e, error: "Couldn't reach Myco's knowledge server. Please try again." }
              : e
          )
        );
      } finally {
        setLoading(false);
      }
    },
    [mode, loading]
  );

  const handleSync = async () => {
    setSyncing(true);
    setSyncNote(null);
    try {
      const res = await fetch("/api/myco/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ taxonQuery: "Rhizophora" }),
      });
      if (!res.ok) throw new Error("Sync failed");
      const data = (await res.json()) as { externalChunkCount: number };
      setSyncNote(`Synced cleanly (${data.externalChunkCount} curated chunks + WCVP local index).`);
      const s = await fetch("/api/myco/sources", { cache: "no-store" });
      if (s.ok) setSourcesInfo((await s.json()) as SourcesApiPayload);
    } catch {
      setSyncNote("Sync skipped — cached citations stay intact.");
    } finally {
      setSyncing(false);
    }
  };

  const handleHideEntry = useCallback((entryId: number) => {
    setHistory((prev) =>
      prev.map((e) => (e.id === entryId ? { ...e, hidden: true, reforming: false } : e))
    );
  }, []);

  const handleRestoreEntry = useCallback((entryId: number) => {
    setHistory((prev) =>
      prev.map((e) => (e.id === entryId ? { ...e, reforming: true } : e))
    );
    timersRef.current.push(
      window.setTimeout(() => {
        setHistory((prev) =>
          prev.map((e) =>
            e.id === entryId ? { ...e, hidden: false, reforming: false } : e
          )
        );
      }, 420)
    );
  }, []);

  const summarizeEntry = (entry: ChatEntry): string => {
    if (entry.error) return entry.error;
    if (!entry.response) return "Waiting for answer...";
    const raw = entry.response.quickAnswer.trim();
    const firstSentence = raw.split(/(?<=[.!?])\s+/)[0] ?? raw;
    return firstSentence.length > 105 ? `${firstSentence.slice(0, 102)}…` : firstSentence;
  };

  const handlePatMyco = () => {
    const next = patCount + 1;
    setPatCount(next);
    if (next % 5 === 0) {
      setPatFlash(MYCO_MESSAGES.shocked);
    } else {
      setPatFlash(MYCO_MESSAGES.patFacts[(next - 1) % MYCO_MESSAGES.patFacts.length]);
    }
    window.setTimeout(() => setPatFlash(null), 3200);
  };

  const handleOpenAtlas = (topicId: string) => {
    triggerClose();
    if (window.location.pathname !== "/") {
      router.push("/#atlas");
      window.setTimeout(() => {
        window.dispatchEvent(new CustomEvent("mycelium:open-topic", { detail: { topicId } }));
      }, 420);
    } else {
      window.dispatchEvent(new CustomEvent("mycelium:open-topic", { detail: { topicId } }));
      window.setTimeout(() => {
        smoothScrollToId("atlas", 64);
      }, 180);
    }
  };

  const handleJump = (href: string) => {
    triggerClose();
    if (href.startsWith("/")) {
      router.push(href);
      return;
    }
    if (window.location.pathname !== "/") {
      router.push(`/${href}`);
      return;
    }
    smoothScrollToId(href.slice(1), 72);
  };

  return (
    <>
      {/* 1. Bottom-Center Hovering Animated Myco Launcher */}
      <AnimatePresence>
        {(phase === "closed" || phase === "yesss") && (
          <motion.div
            key="myco-bottom-center"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 18 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 flex-col items-center"
          >
            {/* Joyful "Yesss!" pop bubble right on click */}
            <AnimatePresence>
              {phase === "yesss" && (
                <motion.div
                  key="yesss-pop"
                  initial={{ opacity: 0, scale: 0.4, y: 14, rotate: -6 }}
                  animate={{ opacity: 1, scale: 1.15, y: -6, rotate: 3 }}
                  exit={{ opacity: 0, scale: 1.4, y: -22 }}
                  transition={{ type: "spring", stiffness: 360, damping: 16 }}
                  className="mb-1 rounded-tl-[16px] rounded-tr-[16px] rounded-br-[16px] rounded-bl-[4px] bg-[#ccf7c6] px-4 py-1.5 font-leaf text-xl text-[#090d0a] shadow-[0_10px_28px_rgba(184,242,176,0.5)]"
                >
                  Yesss!
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="button"
              onClick={() => triggerOpen()}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              onFocus={() => setHovered(true)}
              onBlur={() => setHovered(false)}
              aria-label="Open Myco Botanical Knowledge Assistant"
              className="group flex cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b8f2b0]"
            >
              {/* Hovering mushroom face changing smoothly */}
              <div className="-mb-2.5">
                <MiniHoverMyco
                  face={IDLE_FACES[idleFaceIdx]}
                  shinyHover={hovered}
                  joyLeap={phase === "yesss"}
                />
              </div>

              {/* Honkai: Star Rail–inspired light-green/black bubble dock button */}
              <div className="flex items-center gap-2 rounded-full bg-[#090e0b]/92 py-1 pr-4 pl-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.5)] backdrop-blur-md transition-transform group-hover:scale-105">
                <StarRailBubbleIcon className="h-9 w-10" />
                <span className="font-serif text-[1.08rem] tracking-wide text-white">
                  Ask Myco
                </span>
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Giant Granule Mushroom Swell Transition */}
      <AnimatePresence>
        {phase === "mushroom" && <GiantGranuleMushroom key="giant-mushroom" />}
      </AnimatePresence>

      {/* 3. Tap-Away Scrim + Compact Hanging-on-Roots Panel (NO flat box borders!) */}
      <AnimatePresence>
        {(phase === "open" || phase === "closing") && (
          <>
            <motion.div
              key="myco-tapaway-scrim"
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === "closing" ? 0 : 1 }}
              exit={{ opacity: 0 }}
              onClick={triggerClose}
              aria-hidden="true"
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px]"
            />

            <motion.aside
              key="myco-compact-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Myco Botanical Assistant"
              initial={{ opacity: 0, scale: 0.42, y: 190 }}
              animate={
                phase === "closing"
                  ? { opacity: 0, scale: 0.36, y: 210 }
                  : { opacity: 1, scale: 1, y: 0 }
              }
              exit={{ opacity: 0, scale: 0.36, y: 210 }}
              transition={
                phase === "closing"
                  ? { duration: 0.3, ease: [0.4, 0, 1, 1] }
                  : { type: "spring", stiffness: 210, damping: 22 }
              }
              className="fixed bottom-3 left-1/2 z-50 flex h-[min(82svh,46rem)] w-[min(95vw,38rem)] -translate-x-1/2 flex-col sm:bottom-6 sm:w-[min(94vw,38rem)]"
            >
              {/* Hanging roots & sporadic glowing granules around perimeter */}
              <HangingRootsDecoration />

              {/* Soft borderless obsidian-green translucent surface */}
              <div className="relative z-10 flex h-full flex-col overflow-hidden rounded-[26px] bg-[linear-gradient(175deg,rgba(12,26,18,0.95)_0%,rgba(6,11,8,0.96)_100%)] text-white shadow-[0_26px_70px_rgba(0,0,0,0.68)] backdrop-blur-2xl">
                {/* Compact Header */}
                <div className="flex items-center justify-between gap-3 px-5 pt-4 pb-2.5">
                  <button
                    type="button"
                    onClick={handlePatMyco}
                    title="Pat Myco for a fungal fact!"
                    className="flex cursor-pointer items-center gap-2.5 text-left"
                  >
                    <StarRailBubbleIcon className="h-9 w-10 shrink-0" />
                    <div>
                      <p className="font-leaf text-[1.22rem] leading-none text-[#ccf7c6]">
                        Myco
                      </p>
                      <p className="mt-0.5 font-sans text-[0.72rem] text-white/65">
                        {sourcesInfo?.geminiConfigured
                          ? "Gemini 3.5 · 434K WCVP Taxa"
                          : "Botanical Knowledge Companion"}
                      </p>
                    </div>
                  </button>

                  <div className="flex items-center gap-3">
                    <Link
                      href="/detective"
                      onClick={triggerClose}
                      className="inline-flex cursor-pointer items-center gap-1 font-sans text-[0.78rem] text-[#ffd166] hover:text-white"
                    >
                      <Compass className="h-3.5 w-3.5" />
                      <span>Detective</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => setTab((t) => (t === "chat" ? "sources" : "chat"))}
                      className="inline-flex cursor-pointer items-center gap-1.5 font-sans text-[0.78rem] text-[#b8f2b0] hover:text-white"
                    >
                      <Database className="h-3.5 w-3.5" />
                      <span>{tab === "chat" ? "Sources" : "Chat"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={triggerClose}
                      aria-label="Close Myco"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#b8f2b0] hover:text-[#090d0a]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Soft glowing divider line (no full rectangular border) */}
                <div className="mx-5 h-px bg-gradient-to-r from-transparent via-[#b8f2b0]/38 to-transparent" />

                {/* Main Scrollable Area */}
                <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
                  {patFlash && (
                    <StarRailMessageBubble role="myco">
                      <p className="font-serif text-[0.98rem]">{patFlash}</p>
                    </StarRailMessageBubble>
                  )}

                  {tab === "chat" ? (
                    <>
                      {/* Welcome greeting in Honkai: Star Rail light-green bubble */}
                      <StarRailMessageBubble role="myco">
                        <p className="font-serif text-[1.06rem] leading-snug text-[#090d0a]">
                          Ask me about any plant species, root, soil horizon, photosynthesis, or evolution — I cite Kew WCVP, OpenStax &amp; FAO!
                        </p>
                      </StarRailMessageBubble>

                      {/* Starter question chips (borderless soft pills) */}
                      {history.length === 0 && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          {SAMPLE_QUESTIONS.map((sq) => (
                            <button
                              key={sq}
                              type="button"
                              onClick={() => void submitQuestion(sq, mode)}
                              className="cursor-pointer rounded-full bg-white/[0.08] px-3 py-1.5 font-sans text-[0.8rem] text-white/90 transition-colors hover:bg-[#b8f2b0] hover:text-[#090d0a]"
                            >
                              {sq}
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Per-Question Collapsible Conversation Stream */}
                      <div className="space-y-4">
                        {history.map((item) => (
                          <AnimatePresence key={item.id} mode="wait">
                            {item.hidden ? (
                              <motion.div
                                key={`hidden-${item.id}`}
                                initial={{ opacity: 0, x: -10, scale: 0.96 }}
                                animate={{ opacity: 1, x: 0, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.96 }}
                                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                              >
                                <ShinyDotPlant
                                  question={item.question}
                                  summary={summarizeEntry(item)}
                                  sourceBadge={
                                    item.response?.insufficientEvidence
                                      ? "Limited"
                                      : item.response
                                        ? `${item.response.citations.length} ref`
                                        : undefined
                                  }
                                  reforming={Boolean(item.reforming)}
                                  onRestore={() => handleRestoreEntry(item.id)}
                                />
                              </motion.div>
                            ) : (
                              <motion.div
                                key={`shown-${item.id}`}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.92 }}
                                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                                className="space-y-3"
                              >
                                <div className="flex items-start justify-end gap-2">
                                  {item.response && (
                                    <button
                                      type="button"
                                      onClick={() => handleHideEntry(item.id)}
                                      title="Collapse this question into a soft dotted plant"
                                      className="mt-2 inline-flex shrink-0 cursor-pointer items-center gap-1 font-sans text-[0.68rem] text-white/48 transition-colors hover:text-[#b8f2b0]"
                                    >
                                      <EyeOff className="h-3 w-3" />
                                      <span>Hide</span>
                                    </button>
                                  )}
                                  <StarRailMessageBubble role="user" className="ml-0">
                                    {item.question}
                                  </StarRailMessageBubble>
                                </div>

                          {item.error && (
                            <p className="font-sans text-[0.84rem] text-[#f5b7a5]">
                              {item.error}
                            </p>
                          )}

                          {item.response && (
                            <StarRailMessageBubble role="myco">
                              <div className="space-y-2.5">
                                {item.response.safetyNotice && (
                                  <p className="font-sans text-[0.8rem] font-medium text-[#2b200a] underline decoration-[#090d0a]/30">
                                    {item.response.safetyNotice}
                                  </p>
                                )}

                                <p className="font-serif text-[1.06rem] leading-[1.45] text-[#090d0a]">
                                  {item.mode === "investigate" ? (
                                    <TypewriterText
                                      key={`inv-${item.id}`}
                                      text={item.response.quickAnswer}
                                      speedMs={16}
                                      step={2}
                                    />
                                  ) : (
                                    item.response.quickAnswer
                                  )}
                                </p>

                                {(item.mode === "deep" || item.response.insufficientEvidence) && (
                                  <p className="font-sans text-[0.88rem] leading-relaxed text-[#142016]">
                                    {item.response.deepDive}
                                  </p>
                                )}

                                {item.response.investigationSteps &&
                                  item.response.investigationSteps.length > 0 && (
                                    <div className="space-y-2 rounded-[12px] bg-[#090d0a]/10 p-3">
                                      <p className="font-mono text-[0.64rem] font-semibold tracking-[0.14em] text-[#090d0a] uppercase">
                                        Guided Investigation
                                      </p>
                                      {item.response.investigationSteps.map((st) => (
                                        <div key={st.step} className="text-[0.82rem] leading-snug text-[#0c1a10]">
                                          <span className="mr-1.5 font-mono text-[0.68rem] font-bold">
                                            {st.step}.
                                          </span>
                                          <strong className="font-semibold">{st.title}:</strong>{" "}
                                          {st.prompt}
                                        </div>
                                      ))}
                                    </div>
                                  )}

                                {item.response.disagreementOrNuance && (
                                  <p className="font-sans text-[0.8rem] italic text-[#1e3322]">
                                    {item.response.disagreementOrNuance}
                                  </p>
                                )}

                                {/* Visual scene jump */}
                                {item.response.visualTarget && (
                                  <button
                                    type="button"
                                    onClick={() => handleJump(item.response!.visualTarget!.href)}
                                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#090d0a] px-3 py-1.5 font-sans text-[0.76rem] text-white transition-transform hover:scale-[1.03]"
                                  >
                                    <Compass className="h-3.5 w-3.5 text-[#b8f2b0]" />
                                    <span>{item.response.visualTarget.label}</span>
                                    <ArrowUpRight className="h-3 w-3" />
                                  </button>
                                )}

                                {/* Atlas entry jump links */}
                                {item.response.atlasLinks.length > 0 && (
                                  <div className="flex flex-wrap gap-x-3 gap-y-1 pt-0.5">
                                    {item.response.atlasLinks.map((al) => (
                                      <button
                                        key={al.id}
                                        type="button"
                                        onClick={() => handleOpenAtlas(al.id)}
                                        className="cursor-pointer font-sans text-[0.76rem] font-medium text-[#090d0a] underline decoration-[#090d0a]/45 underline-offset-2 hover:decoration-[#090d0a]"
                                      >
                                        {al.title} →
                                      </button>
                                    ))}
                                  </div>
                                )}

                                {/* Compact Provenance & Citations */}
                                {item.response.citations.length > 0 && (
                                  <div className="space-y-1 pt-1.5">
                                    <p className="font-sans text-[0.72rem] font-medium text-[#1b3020] uppercase">
                                      Sources ({item.response.citations.length}) ·{" "}
                                      {item.response.engineMode === "gemini-grounded"
                                        ? "Gemini Grounded"
                                        : "Indexed"}
                                    </p>
                                    <div className="flex flex-wrap gap-1.5">
                                      {item.response.citations.map((cit) => {
                                        const isOpen = expandedCit === cit.id;
                                        return (
                                          <div key={cit.id} className="w-full">
                                            <div className="flex items-center justify-between gap-2 text-[0.76rem]">
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  setExpandedCit((cur) => (cur === cit.id ? null : cit.id))
                                                }
                                                className="min-w-0 flex-1 cursor-pointer truncate text-left font-sans text-[#0b170e] hover:underline"
                                              >
                                                • {cit.articleTitle} ({cit.provenance === "external" ? "External" : "Atlas"})
                                              </button>
                                              {cit.originalUrl.startsWith("https://") && (
                                                <Link
                                                  href={cit.originalUrl}
                                                  target="_blank"
                                                  rel="noopener noreferrer"
                                                  aria-label={`Open ${cit.sourceName}`}
                                                  className="shrink-0 text-[#090d0a]"
                                                >
                                                  <ExternalLink className="h-3 w-3" />
                                                </Link>
                                              )}
                                            </div>
                                            {isOpen && (
                                              <p className="mt-1 rounded-lg bg-[#090d0a]/10 px-2.5 py-1.5 font-sans text-[0.74rem] leading-snug text-[#0e1c11]">
                                                &ldquo;{cit.excerpt}&rdquo;
                                              </p>
                                            )}
                                          </div>
                                        );
                                      })}
                                    </div>
                                  </div>
                                )}
                              </div>
                            </StarRailMessageBubble>
                          )}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        ))}

                        {loading && (
                          <StarRailMessageBubble role="myco">
                            <span className="font-serif text-[0.98rem] italic text-[#090d0a]">
                              Searching WCVP, OpenStax &amp; Atlas...
                            </span>
                          </StarRailMessageBubble>
                        )}
                      </div>
                      <div ref={scrollEndRef} />
                    </>
                  ) : (
                    /* Borderless Sources View */
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-sans text-[0.82rem] text-[#b8f2b0]">
                          {sourcesInfo?.wcvpStats?.available
                            ? `${sourcesInfo.wcvpStats.totalNames.toLocaleString()} WCVP names · ${sourcesInfo.atlasTopicCount} Atlas`
                            : "Loading botanical index..."}
                        </span>
                        <button
                          type="button"
                          onClick={() => void handleSync()}
                          disabled={syncing}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#b8f2b0] px-3 py-1 font-sans text-[0.76rem] font-medium text-[#090d0a] disabled:opacity-50"
                        >
                          <RefreshCw className={`h-3 w-3 ${syncing ? "animate-spin" : ""}`} />
                          <span>{syncing ? "Syncing..." : "Sync"}</span>
                        </button>
                      </div>
                      {syncNote && (
                        <p className="font-sans text-[0.8rem] text-[#ccf7c6]">{syncNote}</p>
                      )}
                      <div className="space-y-3">
                        {(sourcesInfo?.sources ?? []).map((src) => (
                          <div key={src.id} className="pb-2">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-serif text-[1.06rem] text-white">
                                <span
                                  className={`mr-2 font-sans text-[0.7rem] uppercase ${
                                    src.enabled ? "text-[#b8f2b0]" : "text-white/45"
                                  }`}
                                >
                                  {src.enabled ? "Active" : "Planned"}
                                </span>
                                {src.name}
                              </span>
                              <Link
                                href={src.baseUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#b8f2b0] hover:text-white"
                              >
                                <ExternalLink className="h-3.5 w-3.5" />
                              </Link>
                            </div>
                            <p className="font-sans text-[0.8rem] text-white/70">
                              {src.primaryPurpose}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Borderless Bottom Composer Bar */}
                {tab === "chat" && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      void submitQuestion(question, mode);
                    }}
                    className="space-y-2 px-5 pt-2 pb-4"
                  >
                    <div className="mx-0 h-px bg-gradient-to-r from-transparent via-[#b8f2b0]/32 to-transparent" />
                    <div className="flex flex-wrap items-center gap-2 pt-1 font-sans text-[0.76rem]">
                      {(
                        [
                          { id: "quick", label: "Quick" },
                          { id: "deep", label: "Deep Dive" },
                          { id: "visual", label: "Visual" },
                          { id: "investigate", label: "Investigate" },
                        ] as const
                      ).map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setMode(m.id)}
                          className={`cursor-pointer rounded-full px-2.5 py-0.5 transition-colors ${
                            mode === m.id
                              ? "bg-[#b8f2b0] text-[#090d0a]"
                              : "text-white/65 hover:text-white"
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>

                    {/* Leaf-shaped input composer + Standalone Spinning Flower send button */}
                    <div className="flex items-center gap-2.5">
                      <div className="relative flex min-w-0 flex-1 items-center overflow-hidden rounded-tl-[28px] rounded-tr-[4px] rounded-br-[28px] rounded-bl-[10px] bg-[linear-gradient(125deg,rgba(184,242,176,0.2)_0%,rgba(44,98,60,0.44)_52%,rgba(14,32,21,0.58)_100%)] py-2.5 pr-4 pl-5 shadow-[inset_0_1px_0_rgba(204,247,198,0.28)]">
                        {/* Subtle botanical leaf midrib & lateral veins */}
                        <svg
                          viewBox="0 0 320 44"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 h-full w-full opacity-22"
                          fill="none"
                        >
                          <path
                            d="M4,34 C96,24 216,18 316,8"
                            stroke="#ccf7c6"
                            strokeWidth="1.2"
                            strokeLinecap="round"
                          />
                          <path
                            d="M58,28 C68,20 76,16 86,12 M122,22 C136,14 148,10 162,8 M188,18 C202,24 216,28 232,32 M242,14 C256,20 270,24 282,26 M98,25 C110,31 124,35 138,38"
                            stroke="#b8f2b0"
                            strokeWidth="0.9"
                            strokeLinecap="round"
                          />
                        </svg>

                        {/* Tiny leaf stem nub at right tip */}
                        <input
                          type="text"
                          value={question}
                          onChange={(e) => setQuestion(e.target.value)}
                          placeholder="Ask Myco anything about plants..."
                          aria-label="Ask Myco a botanical question"
                          className="relative z-10 min-w-0 flex-1 bg-transparent font-sans text-[0.94rem] text-white placeholder:text-[#d9f7d5]/62 focus:outline-none"
                        />
                      </div>

                      {/* Just a flower — spins smoothly on hover */}
                      <motion.button
                        type="submit"
                        disabled={loading || !question.trim()}
                        aria-label="Send message"
                        title="Send"
                        whileHover={
                          loading || !question.trim()
                            ? undefined
                            : { rotate: 360, scale: 1.14 }
                        }
                        whileTap={
                          loading || !question.trim()
                            ? undefined
                            : { rotate: 480, scale: 0.92 }
                        }
                        transition={{
                          rotate: { duration: 1.6, repeat: Infinity, ease: "linear" },
                          scale: { type: "spring", stiffness: 320, damping: 16 },
                        }}
                        className="group flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8f2b0] disabled:cursor-not-allowed disabled:opacity-45"
                      >
                        <svg
                          viewBox="0 0 48 48"
                          className="h-10 w-10 drop-shadow-[0_0_8px_rgba(184,242,176,0.45)] transition-[filter] group-hover:drop-shadow-[0_0_14px_rgba(204,247,198,0.85)]"
                          fill="none"
                          aria-hidden="true"
                        >
                          {[0, 60, 120, 180, 240, 300].map((deg) => (
                            <path
                              key={deg}
                              d="M24,24 C19,16 19,7 24,5 C29,7 29,16 24,24 Z"
                              transform={`rotate(${deg} 24 24)`}
                              fill={deg % 120 === 0 ? "#d7fbd3" : "#b8f2b0"}
                            />
                          ))}
                          {[30, 90, 150, 210, 270, 330].map((deg) => (
                            <ellipse
                              key={`in-${deg}`}
                              cx="24"
                              cy="14"
                              rx="2.2"
                              ry="5.5"
                              transform={`rotate(${deg} 24 24)`}
                              fill="#ffffff"
                              fillOpacity="0.62"
                            />
                          ))}
                          <circle cx="24" cy="24" r="5.2" fill="#f7e69c" />
                          <circle cx="22.8" cy="22.6" r="1.4" fill="#ffffff" fillOpacity="0.85" />
                        </svg>
                      </motion.button>
                    </div>
                  </form>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
