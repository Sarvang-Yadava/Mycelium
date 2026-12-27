import type { RootNodeId } from "@/data/rootNetwork";

interface RootNodeIllustrationProps {
  nodeId: RootNodeId;
  className?: string;
}

/**
 * Ten bespoke scientific botanical plate SVG illustrations rendered inside
 * the persistent Underground Explorer companion panel.
 */
export function RootNodeIllustration({
  nodeId,
  className = "",
}: RootNodeIllustrationProps) {
  return (
    <div
      className={`relative flex h-32 w-full items-center justify-center border border-botanical-sage/25 bg-forest-950/75 p-3 ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 220 110" className="h-full w-full max-w-[230px]" fill="none">
        <path
          d="M12,24 C64,20 148,28 208,22"
          stroke="#8ba77a"
          strokeOpacity="0.45"
          strokeWidth="0.9"
          strokeDasharray="3 4"
        />

        {nodeId === "taproots" && (
          <>
            <path d="M108,24 C108,4 102,0 96,0 M112,24 C112,8 122,4 130,6" stroke="#8ba77a" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M110,24 C110,48 106,74 110,104" stroke="#f0e8da" strokeWidth="3.8" strokeLinecap="round" />
            <path d="M108,40 C86,46 68,52 52,60 M111,50 C138,54 156,62 172,72 M108,68 C90,74 78,84 68,94 M110,78 C126,82 140,90 150,98" stroke="#d9cbb1" strokeWidth="1.3" strokeLinecap="round" />
            <circle cx="110" cy="40" r="2.2" fill="#d5e0c8" />
            <circle cx="110" cy="68" r="2" fill="#d5e0c8" />
          </>
        )}

        {nodeId === "fibrous" && (
          <>
            <path d="M110,24 C104,8 92,4 82,6 M110,24 C114,8 126,4 138,8" stroke="#8ba77a" strokeWidth="1.3" strokeLinecap="round" />
            {[
              "M110,24 C86,38 56,56 36,84",
              "M110,24 C92,46 76,68 62,98",
              "M110,24 C104,50 98,74 92,102",
              "M110,24 C116,48 122,72 128,100",
              "M110,24 C132,44 152,66 164,96",
              "M110,24 C144,36 168,54 186,80",
            ].map((d, i) => (
              <path key={i} d={d} stroke="#e9e0cf" strokeWidth={1.5 - (i % 2) * 0.35} strokeLinecap="round" />
            ))}
          </>
        )}

        {nodeId === "lateral" && (
          <>
            <path d="M110,12 L110,104" stroke="#e9e0cf" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M110,44 C78,46 52,42 24,52 M56,45 C46,36 38,32 28,30 M76,45 C68,58 60,66 48,74" stroke="#d5e0c8" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M110,66 C142,64 168,68 196,56 M152,65 C160,54 170,46 182,42 M138,65 C148,78 158,86 174,92" stroke="#d5e0c8" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="110" cy="44" r="3" fill="#f3f2e7" stroke="#8ba77a" strokeWidth="1.2" />
            <circle cx="110" cy="66" r="3" fill="#f3f2e7" stroke="#8ba77a" strokeWidth="1.2" />
          </>
        )}

        {nodeId === "hairs" && (
          <>
            <rect x="86" y="18" width="48" height="82" rx="22" stroke="#e9e0cf" strokeWidth="1.6" fill="#17382b" />
            <line x1="102" y1="20" x2="102" y2="98" stroke="#8ba77a" strokeOpacity="0.35" strokeWidth="0.9" />
            <line x1="118" y1="20" x2="118" y2="98" stroke="#8ba77a" strokeOpacity="0.35" strokeWidth="0.9" />
            {[
              "M86,38 C64,34 42,36 22,42",
              "M86,56 C62,56 44,62 24,64",
              "M86,74 C68,78 52,84 36,92",
              "M134,36 C158,32 178,34 198,40",
              "M134,54 C158,52 176,58 196,62",
              "M134,72 C154,76 170,84 186,90",
            ].map((d, i) => (
              <path key={i} d={d} stroke="#d5e0c8" strokeWidth="1.2" strokeLinecap="round" />
            ))}
          </>
        )}

        {nodeId === "adventitious" && (
          <>
            <path d="M18,22 C76,16 144,20 202,16" stroke="#8ba77a" strokeWidth="3.2" strokeLinecap="round" />
            {[62, 112, 162].map((x, idx) => (
              <g key={x}>
                <circle cx={x} cy="20" r="3.4" fill="#d5e0c8" />
                <path
                  d={`M${x},22 C${x - 10},46 ${x - 14},72 ${x - 8 + idx * 4},96 M${x},22 C${x + 12},44 ${x + 18},68 ${x + 22},90`}
                  stroke="#e9e0cf"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </g>
            ))}
          </>
        )}

        {nodeId === "root-nodules" && (
          <>
            <path d="M110,18 C108,48 112,76 108,104" stroke="#e9e0cf" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M110,48 C84,54 64,66 48,80 M111,64 C138,70 156,80 174,94" stroke="#d9cbb1" strokeWidth="1.4" strokeLinecap="round" />
            {/* Rosy-ochre legume Rhizobium nodules */}
            <circle cx="96" cy="52" r="7" fill="#b98a73" stroke="#f3f2e7" strokeWidth="1" />
            <circle cx="122" cy="40" r="6" fill="#c79982" stroke="#f3f2e7" strokeWidth="1" />
            <circle cx="132" cy="70" r="7.5" fill="#b98a73" stroke="#f3f2e7" strokeWidth="1" />
            <circle cx="84" cy="72" r="5.5" fill="#c79982" stroke="#f3f2e7" strokeWidth="1" />
          </>
        )}

        {nodeId === "water-absorption" && (
          <>
            <path d="M138,16 L138,102" stroke="#e9e0cf" strokeWidth="3.6" strokeLinecap="round" />
            <path d="M138,38 L108,40 M138,60 L98,64 M138,82 L112,86" stroke="#d5e0c8" strokeWidth="1.5" strokeLinecap="round" />
            {/* Soil water droplets migrating into root hairs */}
            {[
              [42, 38], [68, 44], [38, 66], [66, 62], [58, 86], [82, 82],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="3.4" fill="#9bc2b8" fillOpacity="0.82" />
            ))}
            <path d="M74,40 L102,40 M72,62 L92,63 M88,83 L106,85" stroke="#9bc2b8" strokeWidth="1" strokeDasharray="2 3" />
          </>
        )}

        {nodeId === "mineral-uptake" && (
          <>
            <rect x="64" y="28" width="92" height="62" rx="8" stroke="#d5e0c8" strokeWidth="1.4" fill="#17382b" />
            <line x1="110" y1="28" x2="110" y2="90" stroke="#8ba77a" strokeWidth="1.2" strokeDasharray="4 4" />
            <circle cx="38" cy="48" r="4" fill="#d5e0c8" />
            <circle cx="42" cy="70" r="3.5" fill="#c7a455" />
            <path d="M44,48 L92,48 M46,70 L92,70" stroke="#d5e0c8" strokeWidth="1.15" />
            <circle cx="132" cy="48" r="4.5" fill="#d5e0c8" />
            <circle cx="136" cy="70" r="4" fill="#c7a455" />
            <text x="112" y="103" fill="#b7cea6" fontSize="9" textAnchor="middle" fontFamily="monospace">
              H+ / ATP PUMP
            </text>
          </>
        )}

        {(nodeId === "mycorrhizae" || nodeId === "fungal-hyphae") && (
          <>
            <path d="M52,18 C58,48 50,74 44,102" stroke="#e9e0cf" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M56,42 C82,36 106,30 132,38 C158,46 178,40 198,32" stroke="#d5e0c8" strokeWidth="1.1" strokeLinecap="round" />
            <path d="M55,58 C88,60 116,52 142,62 C164,70 182,78 202,76" stroke="#8ba77a" strokeWidth="1.1" strokeLinecap="round" />
            <path d="M50,78 C78,84 108,82 136,92 C156,98 176,94 196,88" stroke="#d5e0c8" strokeWidth="0.95" strokeLinecap="round" />
            <path d="M104,35 C110,48 118,56 126,72 M146,42 C144,58 148,74 156,92 M88,58 C84,70 86,82 92,94" stroke="#b7cea6" strokeWidth="0.8" strokeOpacity="0.8" strokeLinecap="round" />
            <circle cx="56" cy="42" r="2.6" fill="#d5e0c8" />
            <circle cx="55" cy="58" r="2.6" fill="#8ba77a" />
            <circle cx="132" cy="38" r="2" fill="#f3f2e7" />
            <circle cx="142" cy="62" r="2" fill="#f3f2e7" />
          </>
        )}
      </svg>
    </div>
  );
}
