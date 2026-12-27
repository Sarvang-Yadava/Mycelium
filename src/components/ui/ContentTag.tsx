export type ContentCategory =
  | "SCIENCE"
  | "DISCOVERY"
  | "FIELD NOTES"
  | "SPECIES PROFILE"
  | "EXPERIMENT";

interface ContentTagProps {
  type: ContentCategory;
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Consistent scientific encyclopedia content-type taxonomy marker.
 */
export function ContentTag({
  type,
  tone = "light",
  className = "",
}: ContentTagProps) {
  const styles: Record<ContentCategory, { light: string; dark: string }> = {
    SCIENCE: {
      light: "border-botanical-fern/45 bg-botanical-moss/45 text-botanical-canopy",
      dark: "border-botanical-sage/45 bg-botanical-canopy/65 text-botanical-moss",
    },
    DISCOVERY: {
      light: "border-botanical-canopy/40 bg-botanical-cream text-botanical-forest",
      dark: "border-botanical-moss/40 bg-botanical-forest/80 text-botanical-cream",
    },
    "FIELD NOTES": {
      light: "border-botanical-sage/60 bg-botanical-moss/60 text-botanical-forest",
      dark: "border-botanical-sage/50 bg-botanical-fern/25 text-botanical-moss",
    },
    "SPECIES PROFILE": {
      light: "border-botanical-forest/35 bg-botanical-cream text-botanical-canopy",
      dark: "border-botanical-sage/35 bg-botanical-canopy/45 text-botanical-cream",
    },
    EXPERIMENT: {
      light: "border-botanical-fern/60 bg-botanical-fern/12 text-botanical-forest",
      dark: "border-botanical-moss/55 bg-botanical-fern/35 text-botanical-cream",
    },
  };

  const iconPaths: Record<ContentCategory, string> = {
    SCIENCE: "M2 10H12M4 3H10L11 7L7 11L3 7Z",
    DISCOVERY: "M7 1.5L8.5 5.5L12.5 7L8.5 8.5L7 12.5L5.5 8.5L1.5 7L5.5 5.5Z",
    "FIELD NOTES": "M2.5 11.5C2.5 6.5 6.5 2.5 11.5 2.5C11.5 7.5 7.5 11.5 2.5 11.5Z",
    "SPECIES PROFILE": "M7 12V3M7 7.5C4.5 7.5 3 6 2.5 4M7 6.5C9.5 6.5 11 5 11.5 3",
    EXPERIMENT: "M5 2H9M6 2V6L2.8 11.2A1 1 0 0 0 3.6 12.5H10.4A1 1 0 0 0 11.2 11.2L8 6V2",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[0.72rem] tracking-[0.14em] uppercase ${styles[type][tone]} ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 14 14"
        className="h-3 w-3 shrink-0"
        fill="none"
      >
        <path
          d={iconPaths[type]}
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>{type}</span>
    </span>
  );
}
