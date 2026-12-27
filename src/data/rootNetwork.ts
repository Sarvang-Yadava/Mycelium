export type RootNodeId =
  | "taproots"
  | "fibrous"
  | "lateral"
  | "hairs"
  | "adventitious"
  | "mycorrhizae"
  | "fungal-hyphae"
  | "root-nodules"
  | "water-absorption"
  | "mineral-uptake";

export interface RootBranch {
  id: string;
  d: string;
  layer: "primary" | "secondary" | "fine" | "hyphae";
  strokeWidth: number;
  opacity: number;
  nodes: RootNodeId[];
}

export interface RootNodeData {
  id: RootNodeId;
  code: string;
  label: string;
  latinName: string;
  depthLabel: string;
  /** Linked topic inside src/content/ — single source of truth! */
  topicId: string;
  /** Coordinates within the 1400 × 840 viewBox */
  x: number;
  y: number;
  leftPct: number;
  topPct: number;
  kind: "root" | "fungus" | "process" | "symbiosis";
  beginnerSummary: string;
  scientificDetail: string;
  terminology: { term: string; definition: string }[];
  interestingFact: string;
  examples: string[];
  mycoLine: string;
  relatedTopics: { label: string; targetId: RootNodeId }[];
  connectedBranchIds: string[];
  sourceNote: string;
}

export const ROOT_VIEWBOX = { width: 1400, height: 840 };

/**
 * Deterministic, asymmetric organic root ecosystem spanning 1400 × 840.
 * Distinct layers differentiate thick woody roots, fine root hairs, legume nodules,
 * and gossamer mycorrhizal hyphae.
 */
export const ROOT_BRANCHES: RootBranch[] = [
  // Primary structural roots (warm earthy pale-ivory ochre)
  {
    id: "p-tap-main",
    d: "M618,22 C614,114 642,196 616,294 C592,390 632,482 604,580 C584,654 606,738 594,818",
    layer: "primary",
    strokeWidth: 5.2,
    opacity: 0.94,
    nodes: ["taproots", "lateral", "water-absorption", "mineral-uptake"],
  },
  {
    id: "p-fib-crown",
    d: "M228,24 C236,102 208,162 232,248 C248,308 198,376 172,448",
    layer: "primary",
    strokeWidth: 3.1,
    opacity: 0.88,
    nodes: ["fibrous", "water-absorption"],
  },
  {
    id: "p-adv-stem",
    d: "M1108,20 C1102,94 1064,158 1038,228 C1012,296 1054,374 1022,456",
    layer: "primary",
    strokeWidth: 3.6,
    opacity: 0.88,
    nodes: ["adventitious", "lateral"],
  },
  {
    id: "p-legume-axis",
    d: "M826,22 C832,88 806,154 824,228 C838,286 818,342 832,402",
    layer: "primary",
    strokeWidth: 3.0,
    opacity: 0.84,
    nodes: ["root-nodules", "mineral-uptake"],
  },

  // Secondary lateral & arching branches
  {
    id: "s-lat-left-1",
    d: "M620,210 C542,226 468,256 402,288 C338,320 272,356 192,388",
    layer: "secondary",
    strokeWidth: 2.6,
    opacity: 0.84,
    nodes: ["taproots", "lateral", "fibrous"],
  },
  {
    id: "s-lat-right-1",
    d: "M616,272 C706,264 786,282 868,322 C942,358 1018,402 1118,428",
    layer: "secondary",
    strokeWidth: 2.7,
    opacity: 0.85,
    nodes: ["taproots", "lateral", "root-nodules", "adventitious"],
  },
  {
    id: "s-lat-left-2",
    d: "M612,408 C532,438 456,476 392,538 C342,586 286,626 218,658",
    layer: "secondary",
    strokeWidth: 2.4,
    opacity: 0.82,
    nodes: ["taproots", "hairs", "water-absorption"],
  },
  {
    id: "s-lat-right-2",
    d: "M608,494 C692,516 774,536 854,580 C930,622 1010,656 1098,678",
    layer: "secondary",
    strokeWidth: 2.5,
    opacity: 0.84,
    nodes: ["taproots", "mycorrhizae", "mineral-uptake"],
  },
  {
    id: "s-fib-fan-1",
    d: "M228,54 C172,110 122,182 84,274 C66,320 56,374 48,432",
    layer: "secondary",
    strokeWidth: 2.1,
    opacity: 0.8,
    nodes: ["fibrous", "hairs"],
  },
  {
    id: "s-fib-fan-2",
    d: "M232,84 C294,132 342,196 372,276 C392,332 420,388 458,434",
    layer: "secondary",
    strokeWidth: 2.0,
    opacity: 0.78,
    nodes: ["fibrous", "lateral"],
  },
  {
    id: "s-adv-arch-1",
    d: "M1108,82 C1176,122 1238,176 1278,258 C1308,320 1324,398 1344,486",
    layer: "secondary",
    strokeWidth: 2.3,
    opacity: 0.8,
    nodes: ["adventitious"],
  },
  {
    id: "s-adv-arch-2",
    d: "M1070,158 C992,174 918,200 854,238 C790,276 720,282 618,274",
    layer: "secondary",
    strokeWidth: 1.9,
    opacity: 0.76,
    nodes: ["adventitious", "root-nodules", "lateral"],
  },
  {
    id: "s-tap-deep-l",
    d: "M604,600 C556,640 502,690 442,744 C406,776 364,802 322,820",
    layer: "secondary",
    strokeWidth: 2.1,
    opacity: 0.78,
    nodes: ["taproots", "water-absorption"],
  },
  {
    id: "s-tap-deep-r",
    d: "M602,638 C658,670 712,712 764,760 C798,792 838,814 878,828",
    layer: "secondary",
    strokeWidth: 2.0,
    opacity: 0.76,
    nodes: ["taproots", "mineral-uptake"],
  },

  // Fine feeder branches & root hair tufts
  {
    id: "f-fib-1",
    d: "M228,118 C184,162 158,224 146,304 C136,370 114,428 88,488",
    layer: "fine",
    strokeWidth: 1.3,
    opacity: 0.72,
    nodes: ["fibrous", "hairs"],
  },
  {
    id: "f-fib-2",
    d: "M236,154 C276,204 294,268 290,342 C286,400 268,452 240,504",
    layer: "fine",
    strokeWidth: 1.25,
    opacity: 0.7,
    nodes: ["fibrous"],
  },
  {
    id: "f-hair-1",
    d: "M392,538 C354,520 318,518 282,534 C246,550 218,572 192,588",
    layer: "fine",
    strokeWidth: 1.25,
    opacity: 0.76,
    nodes: ["hairs", "water-absorption"],
  },
  {
    id: "f-hair-2",
    d: "M392,538 C382,582 392,624 416,664 C434,696 458,722 486,740",
    layer: "fine",
    strokeWidth: 1.15,
    opacity: 0.7,
    nodes: ["hairs", "water-absorption", "taproots"],
  },
  {
    id: "f-hair-tuft-a",
    d: "M336,576 C312,598 290,612 264,620 M318,598 C312,626 316,652 328,676 M366,552 C356,526 340,506 316,492",
    layer: "fine",
    strokeWidth: 0.95,
    opacity: 0.68,
    nodes: ["hairs", "water-absorption"],
  },
  {
    id: "f-hair-tuft-b",
    d: "M428,502 C448,482 474,474 502,478 M408,526 C434,540 452,562 464,588",
    layer: "fine",
    strokeWidth: 0.9,
    opacity: 0.65,
    nodes: ["hairs", "mineral-uptake"],
  },
  {
    id: "f-nodule-branch",
    d: "M824,228 C786,184 762,140 742,96 M832,296 C886,330 936,348 978,358",
    layer: "fine",
    strokeWidth: 1.2,
    opacity: 0.7,
    nodes: ["root-nodules"],
  },
  {
    id: "f-adv-drop",
    d: "M1176,124 C1196,182 1204,252 1192,336 C1182,400 1158,452 1126,502",
    layer: "fine",
    strokeWidth: 1.25,
    opacity: 0.68,
    nodes: ["adventitious"],
  },
  {
    id: "f-adv-tendril",
    d: "M1038,228 C1074,284 1106,346 1126,412 C1146,478 1184,530 1236,576",
    layer: "fine",
    strokeWidth: 1.15,
    opacity: 0.64,
    nodes: ["adventitious", "fungal-hyphae"],
  },
  {
    id: "f-water-stream",
    d: "M528,634 C498,652 472,664 446,668 M478,610 C454,602 434,586 418,568",
    layer: "fine",
    strokeWidth: 1.05,
    opacity: 0.68,
    nodes: ["water-absorption", "hairs"],
  },

  // Gossamer pale-sage mycorrhizal fungal hyphae (visually distinct from plant roots!)
  {
    id: "h-myc-web-1",
    d: "M854,580 C814,538 766,508 720,478 C678,452 652,414 630,362",
    layer: "hyphae",
    strokeWidth: 1.0,
    opacity: 0.66,
    nodes: ["mycorrhizae", "fungal-hyphae", "mineral-uptake", "taproots"],
  },
  {
    id: "h-myc-web-2",
    d: "M854,580 C904,528 954,480 1002,430 C1044,386 1094,370 1154,360",
    layer: "hyphae",
    strokeWidth: 0.95,
    opacity: 0.65,
    nodes: ["mycorrhizae", "fungal-hyphae", "adventitious"],
  },
  {
    id: "h-myc-web-3",
    d: "M854,580 C802,624 738,650 676,640 C638,634 614,610 594,580",
    layer: "hyphae",
    strokeWidth: 0.95,
    opacity: 0.64,
    nodes: ["mycorrhizae", "mineral-uptake", "taproots"],
  },
  {
    id: "h-myc-web-4",
    d: "M854,580 C898,628 942,678 968,742 C986,784 1022,808 1064,826",
    layer: "hyphae",
    strokeWidth: 0.9,
    opacity: 0.58,
    nodes: ["mycorrhizae", "fungal-hyphae"],
  },
  {
    id: "h-myc-bridge",
    d: "M458,434 C524,478 576,502 608,494 M608,494 C676,466 748,442 818,474 C856,492 874,536 854,580",
    layer: "hyphae",
    strokeWidth: 0.85,
    opacity: 0.58,
    nodes: ["mycorrhizae", "fungal-hyphae", "hairs", "lateral"],
  },
  {
    id: "h-hyphae-fan",
    d: "M1082,534 C1132,492 1192,464 1254,462 M1082,534 C1148,548 1214,578 1272,624 M1082,534 C1038,576 992,610 942,630",
    layer: "hyphae",
    strokeWidth: 0.82,
    opacity: 0.62,
    nodes: ["fungal-hyphae", "mycorrhizae"],
  },
  {
    id: "h-myc-delicate",
    d: "M780,536 C788,484 816,442 854,404 M914,610 C954,586 1002,568 1054,570 M838,626 C828,668 840,708 866,746",
    layer: "hyphae",
    strokeWidth: 0.78,
    opacity: 0.52,
    nodes: ["fungal-hyphae", "mycorrhizae"],
  },
];

/** Visual cluster positions for subtle legume root nodules rendered on the SVG */
export const ROOT_NODULE_MARKERS = [
  { cx: 816, cy: 194, r: 6.5 },
  { cx: 834, cy: 214, r: 5.5 },
  { cx: 812, cy: 244, r: 7 },
  { cx: 838, cy: 266, r: 5.2 },
  { cx: 792, cy: 176, r: 4.8 },
];

export const ROOT_NODES: RootNodeData[] = [
  {
    id: "taproots",
    code: "01",
    label: "Taproot",
    latinName: "Radix primaria",
    depthLabel: "30–120+ cm",
    topicId: "root-systems",
    x: 616,
    y: 416,
    leftPct: (616 / 1400) * 100,
    topPct: (416 / 840) * 100,
    kind: "root",
    beginnerSummary:
      "A thick central primary root growing straight down to anchor tall stems and reach deep groundwater reserves.",
    scientificDetail:
      "Developing directly from the embryonic radicle via positive gravitropism, taproots bear successive ranks of lateral roots while reinforcing mechanical windthrow resistance.",
    terminology: [
      { term: "Radicle", definition: "Embryonic root axis emerging first during germination." },
    ],
    interestingFact:
      "Desert shepherd's trees and acacias have sent taproots past 50 meters searching for deep aquifers.",
    examples: ["Oak deep anchorage", "Carrot storage taproot", "Dandelion"],
    mycoLine:
      "See this thick central root? It helps anchor the plant and can reach deeper soil layers.",
    relatedTopics: [
      { label: "Lateral roots", targetId: "lateral" },
      { label: "Water absorption", targetId: "water-absorption" },
      { label: "Mineral uptake", targetId: "mineral-uptake" },
    ],
    connectedBranchIds: [
      "p-tap-main",
      "s-lat-left-1",
      "s-lat-right-1",
      "s-lat-left-2",
      "s-lat-right-2",
      "s-tap-deep-l",
      "s-tap-deep-r",
    ],
    sourceNote: "OpenStax Biology 2e — 30.3 Roots",
  },
  {
    id: "fibrous",
    code: "02",
    label: "Fibrous Roots",
    latinName: "Radix fasciculata",
    depthLabel: "5–30 cm",
    topicId: "root-systems",
    x: 228,
    y: 238,
    leftPct: (228 / 1400) * 100,
    topPct: (238 / 840) * 100,
    kind: "root",
    beginnerSummary:
      "A dense shallow lattice of thin equal-sized roots that bind loose topsoil tightly against wind and water erosion.",
    scientificDetail:
      "Characteristic of monocots like grasses and sedges, the embryonic primary root fades early and is replaced by clustered shoot-borne roots maximizing rainfall-zone contact.",
    terminology: [
      { term: "Soil aggregate", definition: "Mineral and humus grains bound into crumbs by roots and microbial exudates." },
    ],
    interestingFact:
      "Prairie grasses often hold more than half of their total living biomass beneath the soil surface.",
    examples: ["Tallgrass prairie sod", "Wheat & rye", "Woodland ferns"],
    mycoLine:
      "No single boss root here — grasses weave a dense mat that locks topsoil in place during heavy wind and rain.",
    relatedTopics: [
      { label: "Root hairs", targetId: "hairs" },
      { label: "Adventitious roots", targetId: "adventitious" },
    ],
    connectedBranchIds: [
      "p-fib-crown",
      "s-fib-fan-1",
      "s-fib-fan-2",
      "f-fib-1",
      "f-fib-2",
    ],
    sourceNote: "OpenStax Biology 2e — 30.3 Roots; USDA NRCS",
  },
  {
    id: "lateral",
    code: "03",
    label: "Lateral Roots",
    latinName: "Radix lateralis",
    depthLabel: "10–45 cm",
    topicId: "roots",
    x: 472,
    y: 256,
    leftPct: (472 / 1400) * 100,
    topPct: (256 / 840) * 100,
    kind: "root",
    beginnerSummary:
      "Horizontal branches fanning outward from parent roots to widen a plant's foraging radius across soil pockets.",
    scientificDetail:
      "Initiated endogenously from pericycle cells inside the vascular cylinder, lateral branching responds dynamically to auxin signaling and local nitrate or phosphate availability.",
    terminology: [
      { term: "Pericycle", definition: "Meristematic cell layer inside the root endodermis producing lateral branches." },
    ],
    interestingFact:
      "When a lateral root discovers a pocket of nitrate-rich soil, branching accelerates selectively inside that zone.",
    examples: ["Maple shallow spreading roots", "Maize foraging laterals"],
    mycoLine:
      "Lateral branches fan sideways, sensing damp humus pockets and rich patches of dissolved nutrients.",
    relatedTopics: [
      { label: "Taproot", targetId: "taproots" },
      { label: "Root hairs", targetId: "hairs" },
      { label: "Mycorrhizae", targetId: "mycorrhizae" },
    ],
    connectedBranchIds: [
      "s-lat-left-1",
      "s-lat-right-1",
      "s-fib-fan-2",
      "s-adv-arch-2",
    ],
    sourceNote: "OpenStax Biology 2e — 30.3 Roots",
  },
  {
    id: "hairs",
    code: "04",
    label: "Root Hairs",
    latinName: "Pili radicales",
    depthLabel: "1–3 mm rhizosphere",
    topicId: "roots",
    x: 392,
    y: 538,
    leftPct: (392 / 1400) * 100,
    topPct: (538 / 840) * 100,
    kind: "root",
    beginnerSummary:
      "Microscopic single-cell extensions projecting off young roots to multiply surface area for water and mineral uptake.",
    scientificDetail:
      "Growing strictly at their tip just behind the root elongation zone, root hairs press directly against thin soil water films and renew continuously as the root advances.",
    terminology: [
      { term: "Epidermis", definition: "Outer single-cell layer of the root where root hairs differentiate." },
    ],
    interestingFact:
      "A single rye plant can produce billions of root hairs, multiplying total absorptive area many times over.",
    examples: ["Young radish seedlings", "Cereal grass feeder tips"],
    mycoLine:
      "These tiny extensions increase the surface area available for absorbing water and dissolved minerals.",
    relatedTopics: [
      { label: "Water absorption", targetId: "water-absorption" },
      { label: "Mycorrhizae", targetId: "mycorrhizae" },
    ],
    connectedBranchIds: [
      "s-lat-left-2",
      "f-hair-1",
      "f-hair-2",
      "f-hair-tuft-a",
      "f-hair-tuft-b",
    ],
    sourceNote: "OpenStax Biology 2e — 30.3 Roots",
  },
  {
    id: "adventitious",
    code: "05",
    label: "Adventitious Roots",
    latinName: "Radix adventicia",
    depthLabel: "Surface – 35 cm",
    topicId: "roots",
    x: 1084,
    y: 222,
    leftPct: (1084 / 1400) * 100,
    topPct: (222 / 840) * 100,
    kind: "root",
    beginnerSummary:
      "Roots arising unexpectedly from stems, runners, or leaves rather than existing root branches — bracing tall stalks.",
    scientificDetail:
      "Triggered by moisture contact, mechanical load, or ethylene/auxin signaling, parenchymal cells inside stem nodes reprogram into new root primordia.",
    terminology: [
      { term: "Prop root", definition: "Above-ground adventitious root arching downward into soil for added structural bracing." },
    ],
    interestingFact:
      "Maize brace roots, mangrove stilt roots, and English ivy climbing holdfasts are all adventitious roots.",
    examples: ["Maize prop roots", "Mangrove intertidal roots", "Strawberry runners"],
    mycoLine:
      "Adventitious roots bend the usual rules — sprouting straight from stems when extra bracing or oxygen helps!",
    relatedTopics: [
      { label: "Fibrous roots", targetId: "fibrous" },
      { label: "Lateral roots", targetId: "lateral" },
    ],
    connectedBranchIds: [
      "p-adv-stem",
      "s-adv-arch-1",
      "s-adv-arch-2",
      "f-adv-drop",
      "f-adv-tendril",
    ],
    sourceNote: "OpenStax Biology 2e — 30.3 Roots",
  },
  {
    id: "root-nodules",
    code: "06",
    label: "Root Nodules",
    latinName: "Rhizobium symbiosis",
    depthLabel: "8–30 cm topsoil",
    topicId: "root-nodules",
    x: 824,
    y: 222,
    leftPct: (824 / 1400) * 100,
    topPct: (222 / 840) * 100,
    kind: "symbiosis",
    beginnerSummary:
      "Tiny protective swellings on legume roots where bacteria convert atmospheric nitrogen gas into usable plant fertilizer.",
    scientificDetail:
      "Inside legume nodules, Rhizobium bacteroids operate nitrogenase inside an oxygen-buffered environment maintained by iron-rich pink leghemoglobin in exchange for host sugars.",
    terminology: [
      { term: "Nitrogen fixation", definition: "Biochemical conversion of inert N₂ gas into plant-available ammonia (NH₃)." },
    ],
    interestingFact:
      "Slice open an active clover or bean nodule and you'll spot a delicate rosy-pink tint from leghemoglobin.",
    examples: ["Clover & vetch cover crops", "Pea & bean roots", "Alder actinorhizal nodules"],
    mycoLine:
      "My bacterial cousins live inside these little knots, turning air nitrogen into plant-usable ammonia!",
    relatedTopics: [
      { label: "Mineral uptake", targetId: "mineral-uptake" },
      { label: "Lateral roots", targetId: "lateral" },
    ],
    connectedBranchIds: ["p-legume-axis", "f-nodule-branch", "s-lat-right-1", "s-adv-arch-2"],
    sourceNote: "OpenStax Biology 2e — 31.1 Nutrition; USDA NRCS",
  },
  {
    id: "water-absorption",
    code: "07",
    label: "Water Absorption",
    latinName: "Osmosis & Casparian strip",
    depthLabel: "5–90 cm soil pores",
    topicId: "xylem-water-transport",
    x: 492,
    y: 636,
    leftPct: (492 / 1400) * 100,
    topPct: (636 / 840) * 100,
    kind: "process",
    beginnerSummary:
      "Soil water moves passively into roots by osmosis, then passes a selective waxy filter before rising up xylem conduits.",
    scientificDetail:
      "Water flows down water-potential gradients from damp soil pores into hypertonic root cells; the endodermal Casparian strip forces selective symplastic entry into the stele.",
    terminology: [
      { term: "Casparian strip", definition: "Suberin-lined band around endodermal cells preventing uncontrolled leak into xylem." },
    ],
    interestingFact:
      "Evaporation at leaves (transpiration) generates the pulling tension that keeps continuous water columns rising.",
    examples: ["Morning turgor recovery", "Deep summer drought uptake"],
    mycoLine:
      "Water rides down osmotic gradients through root hairs, checks past the Casparian strip, and lifts toward sunlit leaves.",
    relatedTopics: [
      { label: "Root hairs", targetId: "hairs" },
      { label: "Taproot", targetId: "taproots" },
      { label: "Mineral uptake", targetId: "mineral-uptake" },
    ],
    connectedBranchIds: ["f-hair-2", "f-water-stream", "s-tap-deep-l", "p-tap-main"],
    sourceNote: "OpenStax Biology 2e — 30.5 Water & Solute Transport",
  },
  {
    id: "mineral-uptake",
    code: "08",
    label: "Mineral Uptake",
    latinName: "Ion exchange & ATP",
    depthLabel: "10–65 cm matrix",
    topicId: "nutrient-cycling",
    x: 702,
    y: 608,
    leftPct: (702 / 1400) * 100,
    topPct: (608 / 840) * 100,
    kind: "process",
    beginnerSummary:
      "Roots actively spend cellular energy (ATP) to pump essential ions like nitrate, potassium, and phosphate from soil water.",
    scientificDetail:
      "Proton pumps establish electrochemical gradients across root membranes, powering cotransporters that concentrate scarce macronutrients far above surrounding soil concentrations.",
    terminology: [
      { term: "Active transport", definition: "Energy-dependent movement of ions across membranes against concentration gradients." },
    ],
    interestingFact:
      "Phosphorus binds so tightly to soil minerals that plants rely heavily on root hairs and mycorrhizal partners to acquire it.",
    examples: ["Nitrate uptake for chlorophyll", "Phosphate capture for ATP & DNA"],
    mycoLine:
      "Unlike water, scarce minerals often cost roots real energy (ATP) to haul inside — that's why teamwork with fungi helps!",
    relatedTopics: [
      { label: "Mycorrhizae", targetId: "mycorrhizae" },
      { label: "Root nodules", targetId: "root-nodules" },
      { label: "Water absorption", targetId: "water-absorption" },
    ],
    connectedBranchIds: ["s-lat-right-2", "s-tap-deep-r", "h-myc-web-1", "h-myc-web-3", "p-tap-main"],
    sourceNote: "OpenStax Biology 2e — 31.1 Nutritional Requirements",
  },
  {
    id: "mycorrhizae",
    code: "09",
    label: "Mycorrhizae",
    latinName: "Mycorrhiza",
    depthLabel: "5–35 cm symbiosis",
    topicId: "mycorrhizae",
    x: 854,
    y: 580,
    leftPct: (854 / 1400) * 100,
    topPct: (580 / 840) * 100,
    kind: "symbiosis",
    beginnerSummary:
      "A 450-million-year-old nutritional trade between soil fungi and over 80% of terrestrial vascular plant species.",
    scientificDetail:
      "Arbuscular mycorrhizal fungi build intracellular arbuscules inside root cortex cells; ectomycorrhizal fungi sheath fine woody roots. Both deliver immobile minerals and water for host-fixed carbon.",
    terminology: [
      { term: "Arbuscule", definition: "Tree-like fungal exchange organ inside host root cortical cells." },
    ],
    interestingFact:
      "Mineral-for-carbon trade is strongly verified; popular claims of intentional 'forest messaging' remain scientifically contested (Karst et al., 2023).",
    examples: ["Grassland arbuscular networks", "Beech & pine ectomycorrhizal sheaths"],
    mycoLine:
      "These fungal partners can extend the effective reach of a plant's root system. Let's explore how the exchange works!",
    relatedTopics: [
      { label: "Fungal hyphae", targetId: "fungal-hyphae" },
      { label: "Mineral uptake", targetId: "mineral-uptake" },
      { label: "Lateral roots", targetId: "lateral" },
    ],
    connectedBranchIds: [
      "s-lat-right-2",
      "h-myc-web-1",
      "h-myc-web-2",
      "h-myc-web-3",
      "h-myc-web-4",
      "h-myc-bridge",
    ],
    sourceNote: "USDA NRCS; OpenStax Biology 2e — 31.1; Karst et al. (2023)",
  },
  {
    id: "fungal-hyphae",
    code: "10",
    label: "Fungal Hyphae",
    latinName: "Hypha / Mycelium",
    depthLabel: "Micro-pores (2–10 μm)",
    topicId: "fungal-hyphae",
    x: 1082,
    y: 534,
    leftPct: (1082 / 1400) * 100,
    topPct: (534 / 840) * 100,
    kind: "fungus",
    beginnerSummary:
      "Hair-thin chitin-walled threads weaving far beyond root reach to probe microscopic soil pores for water and minerals.",
    scientificDetail:
      "Measuring just 2–10 μm in diameter, hyphae elongate strictly at their tips, secrete extracellular enzymes, and bind soil minerals via sticky glomalin glycoproteins.",
    terminology: [
      { term: "Glomalin", definition: "Sticky glycoprotein produced by arbuscular mycorrhizal fungi stabilizing soil aggregates." },
    ],
    interestingFact:
      "What people see above ground as a mushroom is only a brief fruiting cap; the living mycelium stays hidden below.",
    examples: ["Fine white threads under damp cedar litter", "Soil-binding arbuscular networks"],
    mycoLine:
      "These pale threads are my own body! At 2–10 μm thin, hyphae slip straight into pores no bare root hair can enter.",
    relatedTopics: [
      { label: "Mycorrhizae", targetId: "mycorrhizae" },
      { label: "Adventitious roots", targetId: "adventitious" },
    ],
    connectedBranchIds: ["h-hyphae-fan", "h-myc-web-2", "h-myc-web-4", "f-adv-tendril", "h-myc-delicate"],
    sourceNote: "USDA NRCS Soil Health; OpenStax Biology 2e — 31.1",
  },
];
