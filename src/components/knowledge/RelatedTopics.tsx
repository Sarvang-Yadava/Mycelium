"use client";

import { ArrowRight } from "lucide-react";
import { getCategoryMeta, getRelatedTopics } from "@/content";

interface RelatedTopicsProps {
  topicId: string;
  onSelectTopic: (id: string) => void;
  tone?: "light" | "dark";
}

export function RelatedTopics({
  topicId,
  onSelectTopic,
  tone = "light",
}: RelatedTopicsProps) {
  const related = getRelatedTopics(topicId);
  if (related.length === 0) return null;

  const isLight = tone === "light";

  return (
    <div
      className={`border-t pt-6 ${
        isLight ? "border-botanical-fern/22" : "border-botanical-sage/22"
      }`}
    >
      <p
        className={`font-mono text-[0.75rem] tracking-[0.18em] uppercase ${
          isLight ? "text-botanical-fern" : "text-botanical-sage"
        }`}
      >
        Connected Knowledge
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {related.map((item) => {
          const cat = getCategoryMeta(item.category);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTopic(item.id)}
              className={`group flex cursor-pointer items-center justify-between gap-3 border px-4 py-3 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                isLight
                  ? "border-botanical-fern/25 bg-botanical-cream hover:border-botanical-forest hover:bg-botanical-moss/35"
                  : "border-botanical-sage/25 bg-botanical-forest/70 hover:border-botanical-moss hover:bg-botanical-canopy/65"
              }`}
            >
              <div className="min-w-0">
                <span
                  className={`block font-mono text-[0.68rem] tracking-[0.14em] uppercase ${
                    isLight ? "text-botanical-fern" : "text-botanical-sage"
                  }`}
                >
                  {cat?.shortLabel ?? item.category}
                </span>
                <span
                  className={`mt-0.5 block truncate font-serif text-[1.2rem] leading-tight ${
                    isLight ? "text-botanical-forest" : "text-botanical-cream"
                  }`}
                >
                  {item.title}
                </span>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100"
                strokeWidth={1.5}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
