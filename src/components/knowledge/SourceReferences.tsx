import { ExternalLink } from "lucide-react";
import type { TopicSource } from "@/content/schema";

interface SourceReferencesProps {
  sources: TopicSource[];
  tone?: "light" | "dark";
}

export function SourceReferences({
  sources,
  tone = "light",
}: SourceReferencesProps) {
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
        Verified Sources &amp; References
      </p>
      <ul className="mt-4 space-y-3">
        {sources.map((src) => (
          <li
            key={src.url}
            className={`border-l-2 pl-3.5 ${
              isLight ? "border-botanical-moss" : "border-botanical-fern"
            }`}
          >
            <a
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group inline-flex items-baseline gap-1.5 text-[0.95rem] font-medium transition-colors ${
                isLight
                  ? "text-botanical-forest hover:text-botanical-fern"
                  : "text-botanical-cream hover:text-botanical-moss"
              }`}
            >
              <span>{src.name}</span>
              <ExternalLink
                className="h-3.5 w-3.5 shrink-0 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.6}
              />
            </a>
            <p
              className={`mt-0.5 text-[0.8125rem] leading-snug ${
                isLight ? "text-ink-muted" : "text-botanical-moss/80"
              }`}
            >
              <span className="font-mono text-[0.68rem] tracking-[0.12em] uppercase">
                {src.type.replace("-", " ")}
              </span>
              {" · "}
              {src.reference}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
