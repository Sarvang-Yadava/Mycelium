const POLLEN_SPECS = [
  { left: "8%", top: "18%", size: 2.5, duration: "19s", delay: "0s", opacity: 0.28 },
  { left: "19%", top: "62%", size: 2, duration: "24s", delay: "-4s", opacity: 0.2 },
  { left: "31%", top: "28%", size: 3, duration: "22s", delay: "-9s", opacity: 0.22 },
  { left: "44%", top: "74%", size: 2, duration: "26s", delay: "-3s", opacity: 0.18 },
  { left: "58%", top: "22%", size: 2.5, duration: "21s", delay: "-11s", opacity: 0.24 },
  { left: "67%", top: "54%", size: 2, duration: "25s", delay: "-6s", opacity: 0.2 },
  { left: "78%", top: "34%", size: 3, duration: "23s", delay: "-13s", opacity: 0.25 },
  { left: "88%", top: "68%", size: 2, duration: "20s", delay: "-8s", opacity: 0.18 },
  { left: "93%", top: "16%", size: 2.5, duration: "27s", delay: "-2s", opacity: 0.2 },
  { left: "52%", top: "88%", size: 2, duration: "22s", delay: "-14s", opacity: 0.16 },
];

interface AmbientPollenProps {
  tone?: "forest" | "soil";
  className?: string;
}

/**
 * Whisper-subtle deterministic drifting pollen / spore motes.
 * Zero runtime randomness, pure compositor transforms, suppressed under reduced motion.
 */
export function AmbientPollen({
  tone = "forest",
  className = "",
}: AmbientPollenProps) {
  const color = tone === "forest" ? "#d9cfb8" : "#cbb489";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {POLLEN_SPECS.map((mote, i) => (
        <span
          key={i}
          className="pollen-mote absolute rounded-full"
          style={{
            left: mote.left,
            top: mote.top,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
            backgroundColor: color,
            opacity: mote.opacity,
            animationDuration: mote.duration,
            animationDelay: mote.delay,
          }}
        />
      ))}
    </div>
  );
}
