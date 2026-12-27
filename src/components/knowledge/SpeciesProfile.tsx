import type { SpeciesMeta } from "@/content/schema";
import { ContentTag } from "@/components/ui/ContentTag";

interface SpeciesProfileProps {
  meta: SpeciesMeta;
}

export function SpeciesProfile({ meta }: SpeciesProfileProps) {
  const rows = [
    { label: "Scientific Name", value: meta.scientificName, italic: true },
    { label: "Family", value: meta.family },
    { label: "Native Range", value: meta.nativeRange },
    { label: "Growth Form", value: meta.growthForm },
    { label: "Conservation Note", value: meta.conservationNote },
  ];

  return (
    <div className="bg-botanical-moss/25 p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <ContentTag type="SPECIES PROFILE" tone="light" />
        <span className="font-serif text-[0.95rem] italic text-botanical-canopy">
          {meta.commonName}
        </span>
      </div>
      <dl className="grid gap-3.5 sm:grid-cols-2">
        {rows.map((row) => (
          <div key={row.label}>
            <dt className="font-mono text-[0.7rem] tracking-[0.14em] text-botanical-fern uppercase">
              {row.label}
            </dt>
            <dd
              className={`mt-0.5 text-[0.95rem] leading-snug text-botanical-forest ${
                row.italic ? "font-serif text-lg italic" : ""
              }`}
            >
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
