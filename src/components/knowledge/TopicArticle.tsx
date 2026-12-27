"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import type { BotanicalTopic } from "@/content/schema";
import { getCategoryMeta } from "@/content";
import { ContentTag } from "@/components/ui/ContentTag";
import { SpeciesProfile } from "./SpeciesProfile";
import { KeyFact } from "./KeyFact";
import { ScientificTerm } from "./ScientificTerm";
import { RelatedTopics } from "./RelatedTopics";
import { SourceReferences } from "./SourceReferences";

interface TopicArticleProps {
  topic: BotanicalTopic;
  onSelectTopic: (id: string) => void;
  onClose?: () => void;
}

export function TopicArticle({
  topic,
  onSelectTopic,
  onClose,
}: TopicArticleProps) {
  const category = getCategoryMeta(topic.category);

  useEffect(() => {
    if (!onClose) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <article
      aria-labelledby="topic-article-heading"
      className="relative bg-botanical-cream/95 p-6 text-botanical-forest paper-grain sm:p-9"
    >
      <div className="flex items-start justify-between gap-4 border-b border-botanical-moss pb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <ContentTag
              type={
                topic.category === "species"
                  ? "SPECIES PROFILE"
                  : topic.category === "fungi-soil" || topic.category === "ecosystems"
                    ? "DISCOVERY"
                    : "SCIENCE"
              }
              tone="light"
            />
            <span className="font-mono text-[0.75rem] tracking-[0.14em] text-botanical-fern uppercase">
              {category?.label ?? topic.category} · {topic.subcategory}
            </span>
          </div>

          <h3
            id="topic-article-heading"
            className="text-section-title mt-3 font-serif font-light text-botanical-forest"
          >
            {topic.title}
          </h3>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${topic.title}`}
            className="flex min-h-10 min-w-10 shrink-0 cursor-pointer items-center justify-center border border-botanical-fern/30 text-botanical-forest transition-colors hover:border-botanical-forest hover:bg-botanical-forest hover:text-botanical-cream"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>
        )}
      </div>

      <div className="mt-6 space-y-7">
        {topic.speciesMeta && <SpeciesProfile meta={topic.speciesMeta} />}

        <p className="max-w-[64ch] font-serif text-[1.45rem] leading-[1.42] font-light text-botanical-forest">
          {topic.introduction}
        </p>

        {/* Body Sections with Interactive Scientific Terminology */}
        <div className="space-y-6">
          {topic.sections.map((section) => (
            <section key={section.heading}>
              <h4 className="font-serif text-[1.5rem] font-normal text-botanical-canopy">
                {section.heading}
              </h4>
              <p className="mt-2 max-w-[64ch] text-[1.0625rem] leading-[1.72] text-ink-secondary">
                {section.content}
              </p>

              {section.terminology && section.terminology.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.9rem] text-ink-muted">
                  <span className="font-mono text-[0.7rem] tracking-[0.14em] uppercase">
                    Terms:
                  </span>
                  {section.terminology.map((t) => (
                    <ScientificTerm
                      key={t.term}
                      term={t.term}
                      definition={t.definition}
                    />
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Scientific Evidence Caveat when relevant */}
        {topic.evidenceNote && (
          <div className="border-l-2 border-botanical-canopy bg-botanical-moss/35 px-4 py-3.5 text-[0.95rem] leading-relaxed text-botanical-forest">
            <span className="font-mono text-[0.72rem] tracking-[0.14em] text-botanical-fern uppercase">
              Evidence Note:{" "}
            </span>
            {topic.evidenceNote}
          </div>
        )}

        {/* Key Facts */}
        {topic.keyFacts.length > 0 && (
          <div className="grid gap-4 md:grid-cols-2">
            {topic.keyFacts.map((fact) => (
              <KeyFact key={fact} fact={fact} tone="light" />
            ))}
          </div>
        )}

        {/* Examples */}
        {topic.examples.length > 0 && (
          <div className="border-t border-botanical-moss pt-5">
            <p className="font-mono text-[0.75rem] tracking-[0.16em] text-botanical-fern uppercase">
              Representative Examples
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {topic.examples.map((ex) => (
                <li
                  key={ex}
                  className="border border-botanical-fern/22 bg-botanical-moss/25 px-3 py-1.5 text-[0.875rem] text-botanical-forest"
                >
                  {ex}
                </li>
              ))}
            </ul>
          </div>
        )}

        <RelatedTopics
          topicId={topic.id}
          onSelectTopic={onSelectTopic}
          tone="light"
        />

        <SourceReferences sources={topic.sources} tone="light" />
      </div>
    </article>
  );
}
