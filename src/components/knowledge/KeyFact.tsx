import { BotanicalLeafReveal } from "@/components/botanical/BotanicalLeafReveal";
import { ContentTag } from "@/components/ui/ContentTag";

interface KeyFactProps {
  fact: string;
  tone?: "light" | "dark";
}

export function KeyFact({ fact, tone = "light" }: KeyFactProps) {
  return (
    <BotanicalLeafReveal tone={tone}>
      <div className="mb-1.5">
        <ContentTag type="FIELD NOTES" tone={tone} />
      </div>
      <p
        className={`mt-1.5 text-[0.95rem] leading-relaxed ${
          tone === "dark" ? "text-botanical-cream/92" : "text-ink-primary"
        }`}
      >
        {fact}
      </p>
    </BotanicalLeafReveal>
  );
}
