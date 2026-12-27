export interface ChapterItem {
  id: string;
  number: string;
  roman: string;
  title: string;
  latinSubtitle: string;
  description: string;
  status: "available" | "opening" | "planned";
  href?: string;
}

export const CHAPTERS: ChapterItem[] = [
  {
    id: "intro",
    number: "00",
    roman: "Prologue",
    title: "The Botanical Frame",
    latinSubtitle: "Regnum Plantae",
    description:
      "An orientation to terrestrial flora, biomass scale, and how vascular architecture connects canopy light with subterranean chemistry.",
    status: "available",
    href: "#prologue",
  },
  {
    id: "underground",
    number: "01",
    roman: "I",
    title: "Underground",
    latinSubtitle: "Rhizosphere & Root Networks",
    description:
      "Roots, exudates, and ancient fungal partnerships that expand nutrient foraging far beyond the reach of bare plant tissue.",
    status: "available",
    href: "#underground",
  },
  {
    id: "soil",
    number: "02",
    roman: "II",
    title: "Soil",
    latinSubtitle: "Horizons, Texture & Erosion",
    description:
      "Interactive soil profile, USDA texture triangle, wind and water erosion experiments, and underground soil life.",
    status: "available",
    href: "#stratigraphy",
  },
  {
    id: "leaves",
    number: "03",
    roman: "III",
    title: "Leaves",
    latinSubtitle: "Photosynthesis & Living Leaf Lab",
    description:
      "How chloroplasts harvest photons, stomata regulate gas exchange, and the Calvin cycle builds sugar precursors.",
    status: "available",
    href: "#leaf-lab",
  },
  {
    id: "survival",
    number: "04",
    roman: "IV",
    title: "Survival",
    latinSubtitle: "Adapt. Survive. Thrive.",
    description:
      "Evolutionary responses across desert heat, rainforest canopies, salty mangrove tides, and arctic permafrost.",
    status: "available",
    href: "#survival-lab",
  },
  {
    id: "ecosystems",
    number: "05",
    roman: "V",
    title: "Ecosystem",
    latinSubtitle: "The Living Ecosystem Simulator",
    description:
      "Interactive temperate world, food-web builder, pollination network, decomposition lab, seasons, and restoration.",
    status: "available",
    href: "/ecosystem",
  },
  {
    id: "relationships",
    number: "06",
    roman: "VI",
    title: "The Green Timeline",
    latinSubtitle: "Plant Evolution & Phylogeny",
    description:
      "Branching phylogenetic mural, freshwater charophyte ancestry, Ordovician land transition, and Silurian vascular Cooksonia.",
    status: "available",
    href: "/evolution",
  },
  {
    id: "atlas",
    number: "07",
    roman: "VII",
    title: "The Botanical Atlas",
    latinSubtitle: "59 Source-Linked Entries",
    description:
      "Browse verified encyclopedia entries spanning plant anatomy, physiology, fungi, ecosystems, and species profiles.",
    status: "available",
    href: "#atlas",
  },
];

export interface SpecimenFocus {
  id: "full" | "canopy" | "roots";
  label: string;
  anatomicalTitle: string;
  scaleNote: string;
  summary: string;
  metrics: { label: string; value: string }[];
  imageFocus: {
    objectPosition: string;
    scale: number;
    origin: string;
  };
}

export const SPECIMEN_FOCUSES: SpecimenFocus[] = [
  {
    id: "full",
    label: "Full Specimen",
    anatomicalTitle: "Dryopteris expansa — Sporophyte Body",
    scaleNote: "Pressed archival voucher · Entire vascular axis",
    summary:
      "Every vascular plant operates across two opposing environments simultaneously: thin aerial leaves optimized to intercept solar radiation, and branched subterranean roots built to anchor the organism and mine water and dissolved ions.",
    metrics: [
      { label: "Kingdom", value: "Plantae" },
      { label: "Vascular Lineage", value: "Polypodiopsida" },
      { label: "Primary Axis", value: "Frond → Rhizome → Root" },
    ],
    imageFocus: {
      objectPosition: "50% 50%",
      scale: 1,
      origin: "50% 50%",
    },
  },
  {
    id: "canopy",
    label: "Above Ground",
    anatomicalTitle: "Photosynthetic Frond & Pinnae",
    scaleNote: "Aerial zone · Light & atmospheric CO₂ interface",
    summary:
      "Divided pinnae maximize light capture in dappled forest understories while minimizing leaf-boundary resistance. Microscopic stomatal pores open and close continuously to balance carbon dioxide intake against evaporative water loss.",
    metrics: [
      { label: "Primary Process", value: "Carbon fixation" },
      { label: "Gas Exchange", value: "Abaxial stomata" },
      { label: "Pigment Complex", value: "Chlorophyll a & b" },
    ],
    imageFocus: {
      objectPosition: "50% 30%",
      scale: 1.5,
      origin: "50% 30%",
    },
  },
  {
    id: "roots",
    label: "Below Ground",
    anatomicalTitle: "Rhizome & Adventitious Root System",
    scaleNote: "Subterranean zone · Hydraulic & mineral interface",
    summary:
      "Fine lateral roots and single-cell root hairs dramatically multiply absorptive surface area. Where roots meet soil particles, simple sugars and organic acids are exuded — shaping microbial communities within millimeters of the root tip.",
    metrics: [
      { label: "Active Zone", value: "1–3 mm rhizosphere" },
      { label: "Key Uptake", value: "H₂O, NO₃⁻, PO₄³⁻" },
      { label: "Common Partner", value: "Arbuscular fungi" },
    ],
    imageFocus: {
      objectPosition: "50% 80%",
      scale: 1.65,
      origin: "50% 80%",
    },
  },
];

export interface SoilHorizon {
  id: string;
  code: string;
  depth: string;
  name: string;
  scientificLabel: string;
  summary: string;
  composition: string;
  process: string;
}

export const SOIL_HORIZONS: SoilHorizon[] = [
  {
    id: "o-horizon",
    code: "O",
    depth: "0 – 5 cm",
    name: "Litter & Humus Layer",
    scientificLabel: "Organic Horizon",
    summary:
      "Fallen needles, leaves, and bryophyte mats insulate the soil surface, dampen moisture swings, and feed saprotrophic fungi and invertebrates that break complex lignin and cellulose back into plant-available forms.",
    composition: "Uncompressed litter, partially decayed organic matter, moss rhizoids",
    process: "Saprotrophic decomposition and moisture retention",
  },
  {
    id: "a-horizon",
    code: "A",
    depth: "5 – 30 cm",
    name: "Active Rhizosphere",
    scientificLabel: "Topsoil & Hyphal Interface",
    summary:
      "The densest zone of fine feeder roots and mycorrhizal hyphae. Microscopic fungal filaments measure just 2–10 micrometers wide — far narrower than root hairs — allowing them to enter tiny soil pores and exchange phosphorus and nitrogen for plant-fixed carbon.",
    composition: "Dark humus-rich loam, fine feeder roots, bacteria, fungal hyphae",
    process: "Nutrient exchange, root exudation, soil aggregation",
  },
  {
    id: "b-horizon",
    code: "B",
    depth: "30+ cm",
    name: "Deep Structural Horizon",
    scientificLabel: "Mineral Subsoil",
    summary:
      "Fewer organic residues reach this zone, yet deeper structural roots anchor tall canopies against windthrow and access stored groundwater during seasonal droughts. Dissolved minerals leached from upper layers accumulate on clay and oxide surfaces.",
    composition: "Weathering mineral grains, clay complexes, coarse anchor roots",
    process: "Mechanical anchorage and deep hydraulic reserve uptake",
  },
];

export const BIOMASS_FACTS = [
  {
    value: "~80%",
    label: "Of Earth's living biomass",
    detail: "Plants account for roughly 450 gigatons of carbon globally.",
    source: "Bar-On et al., PNAS (2018)",
  },
  {
    value: ">80%",
    label: "Of vascular plant species",
    detail: "Form evolutionary mycorrhizal associations with soil fungi.",
    source: "Brundrett & Tedersoo (2018)",
  },
  {
    value: "~450M",
    label: "Years of terrestrial history",
    detail: "Early rootless land plants partnered with fungi to colonize rock.",
    source: "Rhynie chert fossil record",
  },
];
