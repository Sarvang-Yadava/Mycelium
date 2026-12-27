"use client";

import { ArrowUpRight } from "lucide-react";
import type { BotanicalTopic } from "@/content/schema";
import { getCategoryMeta } from "@/content";

interface TopicCardProps {
  topic: BotanicalTopic;
  onSelect: (id: string) => void;
  active?: boolean;
}

export function TopicCard({ topic, onSelect, active = false }: TopicCardProps) {
  const cat = getCategoryMeta(topic.category);

  return (
    <button
      type="button"
      onClick={() => onSelect(topic.id)}
      className={`group relative flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden border p-5 text-left transition-all duration-300 hover:-translate-y-0.5 ${
        active
          ? "border-botanical-cream bg-botanical-moss text-botanical-forest shadow-md"
          : "border-botanical-fern/22 bg-botanical-cream text-botanical-forest hover:border-botanical-fern/65 hover:bg-ivory-50"
      }`}
    >
      {/* Subtle botanical corner leaf appearing on hover */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="pointer-events-none absolute top-2 right-2 h-5 w-5 text-botanical-fern opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-65 translate-x-1"
        fill="none"
      >
        <path
          d="M4 20C4 11 11 4 20 4C20 13 13 20 4 20Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="currentColor"
          fillOpacity="0.16"
        />
      </svg>

      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 pr-6">
          <span className="font-mono text-[0.72rem] tracking-[0.14em] text-botanical-fern uppercase">
            {cat?.shortLabel ?? topic.category}
          </span>
          <span className="font-mono text-[0.68rem] tracking-[0.1em] text-ink-muted uppercase">
            {topic.difficulty}
          </span>
        </div>

        <h4 className="mt-2.5 font-serif text-[1.5rem] leading-tight font-normal text-botanical-forest group-hover:text-botanical-canopy">
          {topic.title}
        </h4>

        {topic.speciesMeta && (
          <p className="mt-0.5 font-serif text-[0.95rem] italic text-botanical-fern">
            {topic.speciesMeta.scientificName}
          </p>
        )}

        <p className="mt-2.5 text-[0.925rem] leading-relaxed text-ink-secondary">
          {topic.shortDescription}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-botanical-moss/80 pt-3">
        <span className="font-mono text-[0.68rem] tracking-[0.12em] text-ink-muted uppercase">
          {topic.relatedTopics.length} links · {topic.sources.length} sources
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[0.7rem] tracking-[0.12em] text-botanical-canopy uppercase">
          Read
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </button>
  );
}
