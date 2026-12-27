import { SPECIES_TOPICS } from "@/content/species";

export type TraitGroupId =
  | "leaf-arrangement"
  | "leaf-shape"
  | "leaf-margin"
  | "leaf-venation"
  | "stem"
  | "flower"
  | "fruit"
  | "habitat"
  | "growth-form"
  | "special-traits";

export interface TraitOption {
  id: string;
  label: string;
  meaning: string;
  example: string;
  glyph:
    | "alternate" | "opposite" | "rosette" | "none"
    | "fan" | "dissected" | "needle" | "strap" | "lobed-trap" | "scale"
    | "entire" | "serrated" | "undulate" | "split-ribbon"
    | "parallel" | "dichotomous" | "netted" | "single-vein"
    | "woody-trunk" | "rhizome" | "reduced-endophyte" | "squat-crown"
    | "true-flower" | "cone" | "absent-spore" | "giant-parasitic" | "submerged-flower"
    | "true-fruit" | "naked-seed" | "spore-sori" | "fleshy-seed"
    | "forest" | "desert" | "wetland" | "marine" | "alpine" | "canyon"
    | "tree" | "fern" | "moss" | "rosette-herb" | "submerged-herb" | "parasite"
    | "carnivorous" | "fog-harvest" | "holoparasite" | "acidifier" | "ultra-longlived";
}

export interface TraitGroupDef {
  id: TraitGroupId;
  label: string;
  shortHint: string;
  options: TraitOption[];
}

export interface SpeciesTraitProfile {
  /** Exact ID in src/content/species/index.ts (ALL_TOPICS) — zero duplication! */
  topicId: string;
  traits: Record<TraitGroupId, string[]>;
  visualNote: string;
  atlasChain: string[];
  diagnosticClue: string;
  anatomySummary: {
    taxonomy: string;
    leaf: string;
    stem: string;
    root: string;
    reproduction: string;
    adaptations: string;
    ecology: string;
  };
}

export const TRAIT_GROUPS: TraitGroupDef[] = [
  {
    id: "leaf-arrangement",
    label: "Leaf Arrangement",
    shortHint: "How leaves attach along a stem node",
    options: [
      { id: "alternate", label: "Alternate", meaning: "One leaf attaches per node, spiraling up the stem to reduce self-shading.", example: "Sequoia, Wollemia, Dryopteris fronds", glyph: "alternate" },
      { id: "opposite", label: "Opposite / Ranked", meaning: "Leaves emerge in pairs or opposite ranks across the stem.", example: "Welwitschia (two permanent opposing leaves)", glyph: "opposite" },
      { id: "rosette", label: "Basal Rosette", meaning: "Leaves radiate close to the ground from a compressed stem crown.", example: "Venus flytrap (Dionaea muscipula)", glyph: "rosette" },
      { id: "absent-leaf", label: "No True Leaves", meaning: "Foliage is wholly absent or reduced to non-vascular phyllids.", example: "Rafflesia (endophytic) or Sphagnum moss", glyph: "none" },
    ],
  },
  {
    id: "leaf-shape",
    label: "Leaf Shape",
    shortHint: "Overall outline of the photosynthetic blade",
    options: [
      { id: "fan", label: "Fan-shaped", meaning: "Broad wedge-shaped lamina often notched centrally.", example: "Ginkgo biloba", glyph: "fan" },
      { id: "dissected", label: "Dissected / Fern-like", meaning: "Finely divided leaflets maximizing shade light capture & rain shedding.", example: "Dryopteris expansa", glyph: "dissected" },
      { id: "needle", label: "Needle / Scale", meaning: "Narrow, thick blades minimizing water loss in wind or cold.", example: "Pinus longaeva, Sequoia, Wollemia", glyph: "needle" },
      { id: "strap", label: "Ribbon / Strap", meaning: "Long flattened blades flexing smoothly in wind or tidal currents.", example: "Welwitschia mirabilis, Zostera marina", glyph: "strap" },
      { id: "trap-lobe", label: "Hinged Trap Lobes", meaning: "Modified lamina forming paired snapping lobes with trigger hairs.", example: "Dionaea muscipula", glyph: "lobed-trap" },
      { id: "micro-phyllid", label: "Tiny Hyaline Scales", meaning: "Single-cell-thick leaves with hollow water-holding cells.", example: "Sphagnum magellanicum", glyph: "scale" },
    ],
  },
  {
    id: "leaf-margin",
    label: "Leaf Margin",
    shortHint: "Contour of the outer blade edge",
    options: [
      { id: "entire", label: "Smooth / Entire", meaning: "Unbroken smooth perimeter typical of evergreens and aquatic ribbons.", example: "Zostera marina, Pinus longaeva, Wollemia", glyph: "entire" },
      { id: "serrated", label: "Toothed / Ciliated", meaning: "Teeth or stiff marginal cilia lining the blade edge.", example: "Dionaea trap cilia, fern pinna teeth", glyph: "serrated" },
      { id: "notched-fan", label: "Notched / Bilobed", meaning: "Shallow wavy cleft along the broad outer margin.", example: "Ginkgo biloba", glyph: "undulate" },
      { id: "split-tips", label: "Weathered / Split", meaning: "Ends fray or split with age under desert wind abrasion.", example: "Welwitschia mirabilis", glyph: "split-ribbon" },
    ],
  },
  {
    id: "leaf-venation",
    label: "Leaf Venation",
    shortHint: "Pattern of xylem & phloem transport veins",
    options: [
      { id: "dichotomous", label: "Dichotomous Forked", meaning: "Each vein forks repeatedly into two equal Y-shaped branches.", example: "Ginkgo biloba, some ferns", glyph: "dichotomous" },
      { id: "parallel", label: "Parallel", meaning: "Longitudinal veins run side by side from base to tip.", example: "Zostera marina, Welwitschia", glyph: "parallel" },
      { id: "netted", label: "Netted (Reticulate)", meaning: "Branching web of interconnected veins typical of eudicots and fern pinnae.", example: "Dionaea, Dryopteris", glyph: "netted" },
      { id: "single-vein", label: "Single / Absent", meaning: "One central vein per needle, or no vascular veins in bryophytes.", example: "Pinus, Sequoia, Sphagnum", glyph: "single-vein" },
    ],
  },
  {
    id: "stem",
    label: "Stem Characteristics",
    shortHint: "Structural support & vascular habit",
    options: [
      { id: "woody-trunk", label: "Tall Woody Trunk", meaning: "Lignified secondary xylem enabling tall canopy support & long lifespan.", example: "Sequoia, Ginkgo, Pinus, Wollemia", glyph: "woody-trunk" },
      { id: "rhizome", label: "Creeping Rhizome", meaning: "Horizontal underground stem storing reserves and anchoring mats.", example: "Dryopteris, Zostera", glyph: "rhizome" },
      { id: "squat-crown", label: "Squat Woody Crown", meaning: "Short basal trunk harboring permanent meristems sheltered near soil.", example: "Welwitschia mirabilis", glyph: "squat-crown" },
      { id: "reduced-stem", label: "Reduced / Endophytic", meaning: "No freestanding rigid stem; soft cushion or filaments inside a host vine.", example: "Sphagnum, Rafflesia, Dionaea rosette", glyph: "reduced-endophyte" },
    ],
  },
  {
    id: "flower",
    label: "Flower & Pollination",
    shortHint: "Reproductive organ type",
    options: [
      { id: "true-flower", label: "True Flower", meaning: "Angiosperm petals/sepals enclosing ovules within an ovary.", example: "Dionaea muscipula", glyph: "true-flower" },
      { id: "cone", label: "Cones / Short Shoots", meaning: "Gymnosperm naked ovules & pollen cones (no flowers or fruits).", example: "Sequoia, Pinus, Wollemia, Welwitschia, Ginkgo", glyph: "cone" },
      { id: "giant-parasitic", label: "Giant Carrion Bloom", meaning: "Massive five-lobed fly-pollinated angiosperm blossom.", example: "Rafflesia arnoldii", glyph: "giant-parasitic" },
      { id: "submerged-flower", label: "Submerged Flower", meaning: "Thread-like pollen dispersed underwater by ocean currents.", example: "Zostera marina", glyph: "submerged-flower" },
      { id: "absent-spore", label: "No Flowers / Spores", meaning: "Seedless plants reproducing via haploid spores instead of pollen.", example: "Dryopteris, Sphagnum", glyph: "absent-spore" },
    ],
  },
  {
    id: "fruit",
    label: "Seed / Fruit Type",
    shortHint: "How the next generation is enclosed & dispersed",
    options: [
      { id: "true-fruit", label: "Enclosed Seed / Fruit", meaning: "Mature ovary forms a protective capsule, berry, or dry fruit.", example: "Dionaea, Rafflesia, Zostera", glyph: "true-fruit" },
      { id: "naked-seed", label: "Woody Cone Seed", meaning: "Naked gymnosperm seed resting on open cone scales.", example: "Sequoia, Pinus, Wollemia, Welwitschia", glyph: "naked-seed" },
      { id: "fleshy-seed", label: "Fleshy-Coated Seed", meaning: "Naked ovule with fleshy outer seed coat (not a true fruit).", example: "Ginkgo biloba", glyph: "fleshy-seed" },
      { id: "spore-sori", label: "Microscopic Spores", meaning: "No seeds; dispersed from sporangia or sori by wind.", example: "Dryopteris expansa, Sphagnum", glyph: "spore-sori" },
    ],
  },
  {
    id: "habitat",
    label: "Habitat",
    shortHint: "Primary ecological setting",
    options: [
      { id: "forest", label: "Forest / Woodland", meaning: "Shaded understory or towering temperate/tropical canopy.", example: "Dryopteris, Sequoia, Rafflesia, Wollemia", glyph: "forest" },
      { id: "desert", label: "Arid Desert", meaning: "Intense sun, minimal rainfall, often coastal fog moisture.", example: "Welwitschia mirabilis", glyph: "desert" },
      { id: "wetland", label: "Acidic Bog / Wetland", meaning: "Waterlogged, oxygen-poor, nutrient-scarce peat soils.", example: "Dionaea muscipula, Sphagnum", glyph: "wetland" },
      { id: "marine", label: "Coastal Marine", meaning: "Saline submerged estuarine sandbars.", example: "Zostera marina", glyph: "marine" },
      { id: "alpine", label: "High Alpine Ridge", meaning: "Cold windswept dolomite slopes with thin dry soils.", example: "Pinus longaeva", glyph: "alpine" },
    ],
  },
  {
    id: "growth-form",
    label: "Growth Form (Not a Clade!)",
    shortHint: "Physical habit — note trees & herbs evolve across unrelated lineages",
    options: [
      { id: "tree", label: "Woody Tree", meaning: "Tall perennial single- or multi-trunked woody plant.", example: "Sequoia, Ginkgo, Pinus, Wollemia", glyph: "tree" },
      { id: "fern", label: "Herbaceous Fern", meaning: "Non-woody vascular frond-forming plant.", example: "Dryopteris expansa", glyph: "fern" },
      { id: "moss", label: "Moss Cushion", meaning: "Low non-vascular mat absorbing rainwater directly.", example: "Sphagnum magellanicum", glyph: "moss" },
      { id: "rosette-herb", label: "Perennial Rosette / Shrub", meaning: "Low-growing persistent herb or squat desert crown.", example: "Dionaea, Welwitschia", glyph: "rosette-herb" },
      { id: "submerged-herb", label: "Submerged Meadow Herb", meaning: "Rooted underwater flowering grass-like herb.", example: "Zostera marina", glyph: "submerged-herb" },
      { id: "parasite", label: "Endophytic Parasite", meaning: "Lives inside host tissue, emerging only to bloom.", example: "Rafflesia arnoldii", glyph: "parasite" },
    ],
  },
  {
    id: "special-traits",
    label: "Special Adaptations",
    shortHint: "Distinctive observable survival features",
    options: [
      { id: "carnivorous", label: "Insect-Trapping", meaning: "Supplements nitrogen/phosphorus in acidic bogs by digesting insects.", example: "Dionaea muscipula", glyph: "carnivorous" },
      { id: "fog-harvest", label: "Fog Harvesting", meaning: "Captures coastal fog moisture through foliage or stomatal mats.", example: "Sequoia, Welwitschia", glyph: "fog-harvest" },
      { id: "holoparasite", label: "Lacks Chlorophyll", meaning: "Obtains all sugars from a host vine rather than photosynthesis.", example: "Rafflesia arnoldii", glyph: "holoparasite" },
      { id: "acidifier", label: "Water-Holding / Acidifying", meaning: "Stores 15–20× dry weight in water and acidifies peat bogs.", example: "Sphagnum magellanicum", glyph: "acidifier" },
      { id: "ultra-longlived", label: "Millennial Longevity", meaning: "Individuals persist for 1,000–4,800+ years via slow resilient growth.", example: "Pinus longaeva, Sequoia, Welwitschia", glyph: "ultra-longlived" },
    ],
  },
];

/**
 * Trait profiles referencing EXACT verified IDs from src/content/species/index.ts
 * (Zero duplicated species records or fabricated matches!)
 */
export const SPECIES_TRAIT_PROFILES: SpeciesTraitProfile[] = [
  {
    topicId: "species-dryopteris-expansa",
    traits: {
      "leaf-arrangement": ["alternate"],
      "leaf-shape": ["dissected"],
      "leaf-margin": ["serrated"],
      "leaf-venation": ["netted", "dichotomous"],
      stem: ["rhizome"],
      flower: ["absent-spore"],
      fruit: ["spore-sori"],
      habitat: ["forest"],
      "growth-form": ["fern"],
      "special-traits": [],
    },
    visualNote: "Finely divided triangular bipinnate fronds with underside spore sori.",
    atlasChain: ["species-dryopteris-expansa", "ferns-pteridophytes", "roots", "forests"],
    diagnosticClue: "Look beneath mature fronds for tiny brown clusters of sporangia (sori) instead of seeds or flowers.",
    anatomySummary: {
      taxonomy: "Polypodiaceae (Dryopteridaceae sensu lato) · Seedless vascular fern",
      leaf: "Broad dissected fronds (megaphylls) capturing low dappled shade light.",
      stem: "Scaly horizontal rhizome creeping across mossy forest humus.",
      root: "Fine fibrous adventitious roots partnered with arbuscular mycorrhizae.",
      reproduction: "Wind-dispersed haploid spores → free-living prothallus → swimming sperm.",
      adaptations: "Rain-shedding divided pinnae prevent tearing in humid temperate canopies.",
      ecology: "Anchors understory litter and feeds shade-forest soil food webs.",
    },
  },
  {
    topicId: "species-sequoia-sempervirens",
    traits: {
      "leaf-arrangement": ["alternate"],
      "leaf-shape": ["needle"],
      "leaf-margin": ["entire"],
      "leaf-venation": ["single-vein"],
      stem: ["woody-trunk"],
      flower: ["cone"],
      fruit: ["naked-seed"],
      habitat: ["forest"],
      "growth-form": ["tree"],
      "special-traits": ["fog-harvest", "ultra-longlived"],
    },
    visualNote: "Thick cinnamon-red fire-resistant bark with flat ranks of evergreen needles.",
    atlasChain: ["species-sequoia-sempervirens", "xylem-water-transport", "gymnosperms", "forests"],
    diagnosticClue: "Towering height (>100 m) coupled with small woody cones and coastal summer fog absorption.",
    anatomySummary: {
      taxonomy: "Cupressaceae · Evergreen gymnosperm conifer",
      leaf: "Two-ranked narrow needles and scale leaves absorbing coastal fog.",
      stem: "Massive lignified trunk rich in rot- and fire-resistant tannins.",
      root: "Shallow wide-spreading root mat interlocking with neighboring trees.",
      reproduction: "Separate pollen and seed cones; naked winged seeds.",
      adaptations: "Burl resprouting after fire and extreme cohesion-tension xylem lift.",
      ecology: "Creates suspended canopy soil mats hosting ferns and amphibians.",
    },
  },
  {
    topicId: "species-ginkgo-biloba",
    traits: {
      "leaf-arrangement": ["alternate"],
      "leaf-shape": ["fan"],
      "leaf-margin": ["notched-fan"],
      "leaf-venation": ["dichotomous"],
      stem: ["woody-trunk"],
      flower: ["cone"],
      fruit: ["fleshy-seed"],
      habitat: ["forest"],
      "growth-form": ["tree"],
      "special-traits": ["ultra-longlived"],
    },
    visualNote: "Unmistakable bilobed fan leaves with parallel-forking dichotomous veins.",
    atlasChain: ["species-ginkgo-biloba", "gymnosperms", "plant-biodiversity", "leaves"],
    diagnosticClue: "Each leaf vein splits into two equal forks with zero cross-connections — unique among living trees.",
    anatomySummary: {
      taxonomy: "Ginkgoaceae · Sole living species of its gymnosperm division",
      leaf: "Deciduous fan-shaped lamina turning uniform bright gold in autumn.",
      stem: "Long shoots and stubby short shoots bearing clusters of fan leaves.",
      root: "Deep anchoring tap-and-lateral woody roots tolerant of urban soil.",
      reproduction: "Dioecious; fleshy-coated naked ovules and motile sperm inside pollen tube.",
      adaptations: "Strong tolerance to compacted air-stressed urban habitats and pests.",
      ecology: "Relict evolutionary lineage persisting alongside conifers and angiosperms.",
    },
  },
  {
    topicId: "species-welwitschia-mirabilis",
    traits: {
      "leaf-arrangement": ["opposite"],
      "leaf-shape": ["strap"],
      "leaf-margin": ["split-tips"],
      "leaf-venation": ["parallel"],
      stem: ["squat-crown"],
      flower: ["cone"],
      fruit: ["naked-seed"],
      habitat: ["desert"],
      "growth-form": ["rosette-herb"],
      "special-traits": ["fog-harvest", "ultra-longlived"],
    },
    visualNote: "Only two endlessly elongating split ribbon leaves emerging from a woody basal crown.",
    atlasChain: ["species-welwitschia-mirabilis", "deserts", "extreme-adaptations", "gymnosperms"],
    diagnosticClue: "Unlike almost every other plant, it keeps the exact same pair of leaves for 1,000+ years.",
    anatomySummary: {
      taxonomy: "Welwitschiaceae · Arid desert gymnosperm (gnetophyte)",
      leaf: "Two permanent strap leaves growing continuously from basal meristems.",
      stem: "Low fibrous woody disc sheltered directly against desert gravel.",
      root: "Deep taproot descending toward rare subsurface moisture.",
      reproduction: "Dioecious desert cones producing wind-dispersed winged seeds.",
      adaptations: "Dense stomata on both blade faces harvest coastal Namib fog.",
      ecology: "Long-lived desert oasis microhabitat sheltering arthropods.",
    },
  },
  {
    topicId: "species-dionaea-muscipula",
    traits: {
      "leaf-arrangement": ["rosette"],
      "leaf-shape": ["trap-lobe"],
      "leaf-margin": ["serrated"],
      "leaf-venation": ["netted"],
      stem: ["reduced-stem"],
      flower: ["true-flower"],
      fruit: ["true-fruit"],
      habitat: ["wetland"],
      "growth-form": ["rosette-herb"],
      "special-traits": ["carnivorous"],
    },
    visualNote: "Low rosette of hinged reddish leaf traps edged with interlocking cilia.",
    atlasChain: ["species-dionaea-muscipula", "carnivorous-plants", "wetlands", "extreme-adaptations"],
    diagnosticClue: "Look for 3 sensitive trigger hairs inside each lobe — two touches within ~20s snap it shut.",
    anatomySummary: {
      taxonomy: "Droseraceae · Flowering carnivorous angiosperm (eudicot)",
      leaf: "Photosynthetic petiole tipped by hinged snapping trap lamina.",
      stem: "Short subterranean bulb-like rosette crown.",
      root: "Sparse wiry roots suited to waterlogged nutrient-poor acidic sand-peat.",
      reproduction: "Tall white insect-pollinated flowers held well above traps.",
      adaptations: "Action-potential counting prevents wasted trap closure on raindrops.",
      ecology: "Supplements scarce nitrogen in fire-maintained acidic pine savannas.",
    },
  },
  {
    topicId: "species-sphagnum-magellanicum",
    traits: {
      "leaf-arrangement": ["absent-leaf"],
      "leaf-shape": ["micro-phyllid"],
      "leaf-margin": ["entire"],
      "leaf-venation": ["single-vein"],
      stem: ["reduced-stem"],
      flower: ["absent-spore"],
      fruit: ["spore-sori"],
      habitat: ["wetland"],
      "growth-form": ["moss"],
      "special-traits": ["acidifier"],
    },
    visualNote: "Soft burgundy-to-green spongy hummocks saturated with rainwater.",
    atlasChain: ["species-sphagnum-magellanicum", "mosses-bryophytes", "wetlands", "decomposers"],
    diagnosticClue: "Squeeze a tuft — hollow hyaline cells release remarkably large amounts of clear rainwater.",
    anatomySummary: {
      taxonomy: "Sphagnaceae · Non-vascular peat-forming bryophyte",
      leaf: "Single-cell-thick phyllids alternating narrow chlorophyll cells with hollow hyaline cells.",
      stem: "Slender non-lignified upright shoots dying gradually at the base into peat.",
      root: "No true roots; absorbs rainwater and ions directly across surfaces.",
      reproduction: "Explosive spore capsules dispersed from upright gametophytes.",
      adaptations: "Releases H+ ions to acidify bog water, suppressing bacterial decay.",
      ecology: "Engineers deep carbon-storing raised peatlands across millennia.",
    },
  },
  {
    topicId: "species-wollemia-nobilis",
    traits: {
      "leaf-arrangement": ["opposite", "alternate"],
      "leaf-shape": ["needle"],
      "leaf-margin": ["entire"],
      "leaf-venation": ["single-vein"],
      stem: ["woody-trunk"],
      flower: ["cone"],
      fruit: ["naked-seed"],
      habitat: ["forest"],
      "growth-form": ["tree"],
      "special-traits": ["ultra-longlived"],
    },
    visualNote: "Distinctive bubbly dark bark with fern-like double ranks of bright green needles.",
    atlasChain: ["species-wollemia-nobilis", "gymnosperms", "plant-biodiversity", "habitat-restoration"],
    diagnosticClue: "Multi-stemmed base coppicing freely — survives rockfalls & megafires inside sandstone canyons.",
    anatomySummary: {
      taxonomy: "Araucariaceae · Critically endangered ancient conifer",
      leaf: "Flat linear needles arranged in distinctive two-to-four ranks.",
      stem: "Multi-trunked coppicing stems covered in spongy nodular bark.",
      root: "Deep canyon-crevice anchoring roots supporting multi-stem survival.",
      reproduction: "Terminal male and female cones producing naked seeds.",
      adaptations: "Rediscovery in 1994 sparked global ex-situ botanic garden metacollections.",
      ecology: "Restricted to sheltered humid sandstone gorge microclimates.",
    },
  },
  {
    topicId: "species-rafflesia-arnoldii",
    traits: {
      "leaf-arrangement": ["absent-leaf"],
      "leaf-shape": ["micro-phyllid"],
      "leaf-margin": ["entire"],
      "leaf-venation": ["single-vein"],
      stem: ["reduced-stem"],
      flower: ["giant-parasitic"],
      fruit: ["true-fruit"],
      habitat: ["forest"],
      "growth-form": ["parasite"],
      "special-traits": ["holoparasite"],
    },
    visualNote: "Enormous mottled brick-red five-lobed flower emerging directly from forest host vines.",
    atlasChain: ["species-rafflesia-arnoldii", "pollination", "angiosperms", "forests"],
    diagnosticClue: "No roots, stems, leaves, or green chlorophyll — 100% endophytic inside Tetrastigma woody vines.",
    anatomySummary: {
      taxonomy: "Rafflesiaceae · Holoparasitic rainforest angiosperm",
      leaf: "Completely absent (lost photosynthesis during evolutionary specialization).",
      stem: "Reduced to microscopic cellular filaments hidden inside host vine xylem/phloem.",
      root: "None; extracts all water and nutrients directly from Tetrastigma.",
      reproduction: "World's largest single bloom (~1 m across), releasing carrion volatiles for flies.",
      adaptations: "Extreme evolutionary dependence on intact primary rainforest host vines.",
      ecology: "Indicator species of undisturbed lowland Sumatran & Bornean rainforests.",
    },
  },
  {
    topicId: "species-zostera-marina",
    traits: {
      "leaf-arrangement": ["alternate"],
      "leaf-shape": ["strap"],
      "leaf-margin": ["entire"],
      "leaf-venation": ["parallel"],
      stem: ["rhizome"],
      flower: ["submerged-flower"],
      fruit: ["true-fruit"],
      habitat: ["marine"],
      "growth-form": ["submerged-herb"],
      "special-traits": [],
    },
    visualNote: "Bright green ribbon blades swaying underwater in coastal tidal meadows.",
    atlasChain: ["species-zostera-marina", "angiosperms", "habitat-restoration", "wetlands"],
    diagnosticClue: "True flowering plant (not seaweed!) with internal air spaces (lacunae) supplying oxygen to roots.",
    anatomySummary: {
      taxonomy: "Zosteraceae · Marine monocot angiosperm",
      leaf: "Flexible ribbon-like blades with parallel veins & thin cuticle for underwater uptake.",
      stem: "Horizontal sediment-binding rhizomes forming clonal meadows.",
      root: "Anchoring adventitious roots stabilized in anoxic coastal sands.",
      reproduction: "Submerged blossoms release thread-like pollen carried by tidal currents.",
      adaptations: "Air lacunae channel photosynthetic O2 downward to roots in oxygen-poor mud.",
      ecology: "Nursery habitat for juvenile fish and powerful coastal blue-carbon sink.",
    },
  },
  {
    topicId: "species-pinus-longaeva",
    traits: {
      "leaf-arrangement": ["alternate"],
      "leaf-shape": ["needle"],
      "leaf-margin": ["entire"],
      "leaf-venation": ["single-vein"],
      stem: ["woody-trunk"],
      flower: ["cone"],
      fruit: ["naked-seed"],
      habitat: ["alpine"],
      "growth-form": ["tree"],
      "special-traits": ["ultra-longlived"],
    },
    visualNote: "Sculpted wind-blasted trunk with bottlebrush clusters of persistent five-needle fascicles.",
    atlasChain: ["species-pinus-longaeva", "gymnosperms", "extreme-adaptations", "xylem-water-transport"],
    diagnosticClue: "Ultra-dense resinous growth rings record continuous climate histories exceeding 8,000 years.",
    anatomySummary: {
      taxonomy: "Pinaceae · High-alpine evergreen conifer",
      leaf: "Five-needle clusters persisting actively for multiple decades.",
      stem: "Sectoral living bark strips feed surviving crown limbs over millennia.",
      root: "Shallow wind-gripping roots embedded in dry pale dolomite scree.",
      reproduction: "Purplish-brown cones bearing bristle-tipped scales and winged naked seeds.",
      adaptations: "Slow metabolism & rot-resistant resin prevent fungal decay in cold arid air.",
      ecology: "Cornerstone dendrochronology archive of Holocene climate shifts.",
    },
  },
];

export function getSpeciesProfile(topicId: string) {
  return SPECIES_TRAIT_PROFILES.find((p) => p.topicId === topicId);
}

export function getSpeciesDisplayMeta(topicId: string) {
  return SPECIES_TOPICS.find((s) => s.id === topicId);
}

export interface ComparisonPreset {
  id: string;
  label: string;
  subtitle: string;
  leftId: string;
  rightId: string;
  whyItMatters: string;
}

export const COMPARISON_PRESETS: ComparisonPreset[] = [
  {
    id: "fern-vs-flowering",
    label: "Fern vs Flowering Plant",
    subtitle: "Spore reproduction vs enclosed seeds & flowers",
    leftId: "species-dryopteris-expansa",
    rightId: "species-dionaea-muscipula",
    whyItMatters:
      "Ferns disperse microscopic spores and need liquid water films for swimming sperm; flowering plants protect embryos inside seeds nourished by double fertilization and attract animal pollinators.",
  },
  {
    id: "gymnosperm-vs-angiosperm",
    label: "Gymnosperm vs Angiosperm",
    subtitle: "Naked cone seeds vs ovary-enclosed fruits",
    leftId: "species-pinus-longaeva",
    rightId: "species-rafflesia-arnoldii",
    whyItMatters:
      "Both lineages evolved vascular transport and pollen tubes, liberating fertilization from standing water — but angiosperms added enclosed ovaries (fruits) and flowers enabling rapid diversification with pollinators.",
  },
  {
    id: "monocot-vs-eudicot",
    label: "Monocot vs Eudicot",
    subtitle: "Parallel ribbon veins vs netted branching veins",
    leftId: "species-zostera-marina",
    rightId: "species-dionaea-muscipula",
    whyItMatters:
      "Monocots (like eelgrass and grasses) typically have parallel venation and fibrous rhizome/adventitious roots; eudicots (like Venus flytrap) display netted veins supporting specialized leaf morphologies.",
  },
  {
    id: "desert-vs-aquatic",
    label: "Desert vs Aquatic Plant",
    subtitle: "Conserving fog water vs gas exchange underwater",
    leftId: "species-welwitschia-mirabilis",
    rightId: "species-zostera-marina",
    whyItMatters:
      "Desert plants thicken cuticles and minimize evaporative loss while harvesting fog; submerged aquatic plants thin their cuticles and build air channels (lacunae) so oxygen reaches roots buried in anoxic sediment.",
  },
  {
    id: "relic-vs-tallest",
    label: "Ginkgo vs Coast Redwood",
    subtitle: "Two contrasting gymnosperm body plans",
    leftId: "species-ginkgo-biloba",
    rightId: "species-sequoia-sempervirens",
    whyItMatters:
      "Both are woody trees (a shared physical habit, NOT a single evolutionary group!). Ginkgo preserves fan leaves with dichotomous veins and motile sperm, while Sequoia uses narrow fog-catching needles and winged cone seeds.",
  },
];

export type AnatomyViewId =
  | "whole-plant"
  | "leaf-cross"
  | "root-cross"
  | "stem-cross"
  | "flower"
  | "plant-cell";

export interface AnatomyPart {
  id: string;
  label: string;
  role: string;
  explanation: string;
  atlasId: string;
  cx: number;
  cy: number;
}

export interface AnatomyViewDef {
  id: AnatomyViewId;
  label: string;
  subtitle: string;
  parts: AnatomyPart[];
}

export const ANATOMY_VIEWS: AnatomyViewDef[] = [
  {
    id: "whole-plant",
    label: "Whole Plant",
    subtitle: "How underground uptake connects to sunlit foliage and reproduction",
    parts: [
      { id: "flower-top", label: "Flower / Cone", role: "Reproduction", explanation: "Produces gametes, enables pollination, and develops seeds/fruits for dispersal.", atlasId: "flowers-fruits-seeds", cx: 210, cy: 52 },
      { id: "leaves", label: "Leaves & Veins", role: "Photosynthesis", explanation: "Capture sunlight and exchange CO2/O2 through stomata while veins supply water and export sugars.", atlasId: "leaves", cx: 292, cy: 120 },
      { id: "stem", label: "Vascular Stem", role: "Transport & Support", explanation: "Houses lignin-reinforced xylem pulling water upward and phloem redistributing sugars.", atlasId: "stems", cx: 210, cy: 175 },
      { id: "roots", label: "Primary & Lateral Roots", role: "Anchorage & Uptake", explanation: "Anchor the plant mechanically and absorb water and dissolved minerals from soil pores.", atlasId: "roots", cx: 165, cy: 256 },
      { id: "root-hairs", label: "Root Hairs", role: "Absorption Zone", explanation: "Single-cell tubular extensions multiplying root surface area to draw soil water & phosphate.", atlasId: "root-systems", cx: 264, cy: 280 },
    ],
  },
  {
    id: "leaf-cross",
    label: "Leaf Cross-Section",
    subtitle: "Layered tissue architecture driving light capture and gas exchange",
    parts: [
      { id: "cuticle", label: "Waxy Cuticle", role: "Water Retention", explanation: "Hydrophobic wax film limiting uncontrolled evaporation from leaf surfaces.", atlasId: "leaves", cx: 210, cy: 48 },
      { id: "palisade", label: "Palisade Mesophyll", role: "Primary Light Capture", explanation: "Columnar tightly packed cells stuffed with chloroplasts facing incoming sunlight.", atlasId: "mesophyll-tissues", cx: 145, cy: 108 },
      { id: "vein", label: "Vascular Bundle", role: "Xylem & Phloem", explanation: "Delivers water upward via xylem and exports synthesized sucrose through phloem.", atlasId: "xylem-water-transport", cx: 282, cy: 132 },
      { id: "spongy", label: "Spongy Mesophyll", role: "Gas Diffusion", explanation: "Airy tissue spaces allowing CO2 to reach photosynthetic cells before escaping as O2.", atlasId: "mesophyll-tissues", cx: 165, cy: 178 },
      { id: "stomata", label: "Stomata & Guard Cells", role: "Gas Gatekeeper", explanation: "Turgor-controlled pores balancing CO2 uptake against transpirational water loss.", atlasId: "stomata-guard-cells", cx: 230, cy: 236 },
    ],
  },
  {
    id: "root-cross",
    label: "Root Cross-Section",
    subtitle: "Filtering soil water inward toward central vascular conduits",
    parts: [
      { id: "epidermis", label: "Epidermis & Root Hairs", role: "Intake Surface", explanation: "Outer absorbing layer projecting fine root hairs between damp mineral grains.", atlasId: "roots", cx: 74, cy: 150 },
      { id: "cortex", label: "Cortex", role: "Storage & Symbiosis", explanation: "Stores starch and hosts arbuscular mycorrhizal fungal arbuscules in most plants.", atlasId: "mycorrhizae", cx: 140, cy: 150 },
      { id: "endodermis", label: "Endodermis (Casparian Strip)", role: "Ion Checkpoint", explanation: "Waxy barrier forcing water and ions through living membranes before entering xylem.", atlasId: "xylem-water-transport", cx: 185, cy: 112 },
      { id: "xylem-core", label: "Central Xylem", role: "Water Ascent", explanation: "Star-shaped dead hollow tracheids and vessels carrying soil water straight to stems.", atlasId: "xylem-water-transport", cx: 210, cy: 150 },
      { id: "phloem-core", label: "Phloem Strands", role: "Sugar Delivery", explanation: "Living sieve tubes feeding root growth and mycorrhizal fungal carbon demand.", atlasId: "phloem-translocation", cx: 234, cy: 176 },
    ],
  },
  {
    id: "stem-cross",
    label: "Stem Cross-Section",
    subtitle: "Coordinated xylem lift and phloem translocation bundles",
    parts: [
      { id: "stem-epi", label: "Dermal Epidermis", role: "Protective Skin", explanation: "Shields inner stem tissues from dehydration, UV exposure, and pathogens.", atlasId: "plant-tissues", cx: 210, cy: 48 },
      { id: "vascular-ring", label: "Xylem Conduits", role: "Upward Flow", explanation: "Thick-walled lignified tubes supporting tall stems under negative tension.", atlasId: "xylem-water-transport", cx: 148, cy: 116 },
      { id: "phloem-ring", label: "Phloem Tissue", role: "Downward/Bidirectional Flow", explanation: "Translocates dissolved sugars from photosynthetic sources to growing sinks.", atlasId: "phloem-translocation", cx: 274, cy: 116 },
      { id: "pith", label: "Central Pith", role: "Storage Core", explanation: "Parenchyma ground tissue providing turgor support and carbohydrate storage.", atlasId: "stems", cx: 210, cy: 154 },
    ],
  },
  {
    id: "flower",
    label: "Flower Anatomy",
    subtitle: "Reproductive blueprint enabling pollination and double fertilization",
    parts: [
      { id: "stigma", label: "Stigma & Style", role: "Pollen Reception", explanation: "Receptive tip where compatible pollen germinates and grows a pollen tube downward.", atlasId: "pollination", cx: 210, cy: 76 },
      { id: "anther", label: "Stamen (Anther)", role: "Pollen Production", explanation: "Produces microspores developing into pollen grains (male gametophytes).", atlasId: "pollination", cx: 282, cy: 108 },
      { id: "petal", label: "Petals", role: "Pollinator Signal", explanation: "Display colors, patterns, and scents attracting bees, butterflies, moths, or birds.", atlasId: "flowers-fruits-seeds", cx: 118, cy: 118 },
      { id: "ovary", label: "Ovary & Ovules", role: "Double Fertilization", explanation: "Houses ovules where sperm cells form both embryo (2n) and endosperm (3n); matures into fruit.", atlasId: "fertilization", cx: 210, cy: 184 },
      { id: "sepal", label: "Sepals", role: "Bud Protection", explanation: "Leaf-like protective base enclosing the delicate flower bud before opening.", atlasId: "flowers-fruits-seeds", cx: 148, cy: 222 },
    ],
  },
  {
    id: "plant-cell",
    label: "Plant Cell",
    subtitle: "Rigid cellulose wall, central vacuole, and solar-powered chloroplasts",
    parts: [
      { id: "cell-wall", label: "Cellulose Cell Wall", role: "Turgor Rigidity", explanation: "Strong extracellular matrix enabling tall upright plant posture via turgor pressure.", atlasId: "plant-tissues", cx: 74, cy: 92 },
      { id: "chloroplast", label: "Chloroplast", role: "Photosynthesis", explanation: "Stacked thylakoids absorb photons for ATP/NADPH; stroma runs the Calvin cycle.", atlasId: "chloroplasts-chlorophyll", cx: 138, cy: 106 },
      { id: "vacuole", label: "Central Vacuole", role: "Water Pressure", explanation: "Large fluid sac occupying up to 90% of cell volume, driving cell expansion & storage.", atlasId: "photosynthesis", cx: 238, cy: 162 },
      { id: "nucleus", label: "Nucleus", role: "Genetic Control", explanation: "Protects nuclear DNA regulating growth, hormones, and seasonal flowering.", atlasId: "plant-tissues", cx: 128, cy: 186 },
      { id: "mitochondria", label: "Mitochondrion", role: "Cellular Respiration", explanation: "Breaks down photosynthetic sugars into usable ATP day and night.", atlasId: "cellular-respiration", cx: 288, cy: 96 },
    ],
  },
];

export interface HabitatInvestigationDef {
  id: string;
  label: string;
  conditions: string;
  waterStrategy: string;
  rootLeafAdaptation: string;
  reproduction: string;
  ecology: string;
  exampleTopicId: string;
  exampleCommon: string;
  atlasId: string;
  toneHex: string;
}

export const HABITAT_INVESTIGATIONS: HabitatInvestigationDef[] = [
  {
    id: "rainforest",
    label: "Tropical Rainforest",
    conditions: "Warm, humid year-round with intense competition for canopy light.",
    waterStrategy: "Abundant rainfall; waxy drip-tip leaves shed excess water rapidly to discourage epiphyll fungi.",
    rootLeafAdaptation: "Broad thin shade leaves below; buttress roots anchor tall trees in thin weathered soils.",
    reproduction: "High reliance on animal pollinators (flies, bats, bees, birds) and vertebrate fruit dispersal.",
    ecology: "Complex vertical strata host rich mycorrhizal networks and endophytic parasites like Rafflesia.",
    exampleTopicId: "species-rafflesia-arnoldii",
    exampleCommon: "Rafflesia arnoldii",
    atlasId: "forests",
    toneHex: "#2d6a45",
  },
  {
    id: "desert",
    label: "Desert",
    conditions: "Extreme daytime heat, scant unpredictable rainfall, high evaporation.",
    waterStrategy: "Thick waxy cuticles, sunken stomata, CAM night-time CO2 uptake, or coastal fog harvesting.",
    rootLeafAdaptation: "Deep taproots reach water tables; leaves shrink to spines or split fog-catching straps.",
    reproduction: "Rapid post-rain annual blooms or resilient wind-dispersed winged gymnosperm seeds.",
    ecology: "Long-lived desert shrubs and Welwitschia create shaded micro-oases for invertebrates.",
    exampleTopicId: "species-welwitschia-mirabilis",
    exampleCommon: "Welwitschia mirabilis",
    atlasId: "deserts",
    toneHex: "#8c6b32",
  },
  {
    id: "mangrove",
    label: "Mangrove Coast",
    conditions: "Saline tidal water, unstable mud, severely oxygen-poor (anoxic) soil.",
    waterStrategy: "Salt-excluding root membranes or leaf salt glands filter brackish ocean water.",
    rootLeafAdaptation: "Arching stilt roots (Rhizophora) and upward pneumatophores import air directly through lenticels.",
    reproduction: "Viviparous floating propagules sprout on the tree before dropping into tidal currents.",
    ecology: "Traps organic sediment, protects coasts from storm surge, and locks away blue carbon.",
    exampleTopicId: "species-zostera-marina",
    exampleCommon: "Coastal Blue Carbon (with Rhizophora)",
    atlasId: "mangrove-ecosystems",
    toneHex: "#1c5468",
  },
  {
    id: "grassland",
    label: "Grassland",
    conditions: "Seasonal rainfall, frequent grazing, strong wind, periodic wildfires.",
    waterStrategy: "Fine fibrous root webs intercept scarce rain before it evaporates from topsoil.",
    rootLeafAdaptation: "Basal growing points (intercalary meristems) allow rapid regrowth after fire or grazing.",
    reproduction: "Predominantly wind-pollinated flowers producing dense hardy seed banks.",
    ecology: "Deep root turnover builds some of Earth's richest carbon-dense A-horizon prairie soils.",
    exampleTopicId: "species-dryopteris-expansa",
    exampleCommon: "Temperate Understory & Grass Analogues",
    atlasId: "grasslands",
    toneHex: "#6a7c3a",
  },
  {
    id: "tundra",
    label: "Arctic Tundra / Alpine",
    conditions: "Short cold growing seasons, permafrost or dry dolomite scree, fierce winds.",
    waterStrategy: "Frozen soil limits liquid water; dense waxy needles & slow growth conserve internal hydration.",
    rootLeafAdaptation: "Low cushion silhouettes stay sheltered inside warmer boundary-layer air near rock.",
    reproduction: "Heavy reliance on clonal propagation and rapid cold-tolerant bloom bursts.",
    ecology: "Ultra-slow resinous wood decay preserves millennia-old climate rings in alpine pines.",
    exampleTopicId: "species-pinus-longaeva",
    exampleCommon: "Pinus longaeva",
    atlasId: "arctic-tundra",
    toneHex: "#496473",
  },
  {
    id: "wetland",
    label: "Acidic Bog / Wetland",
    conditions: "Saturated, low-oxygen, acidic, intensely nitrogen- and phosphorus-poor soils.",
    waterStrategy: "Water is plentiful; challenge shifts to oxygen diffusion and mineral scarcity.",
    rootLeafAdaptation: "Hollow hyaline cells in Sphagnum hold 20× dry weight; Dionaea traps insects for nitrogen.",
    reproduction: "Wind-dispersed bog spores or elevated insect-pollinated blooms avoiding traps.",
    ecology: "Acidic slow-decay peat bogs act as monumental long-term global carbon vaults.",
    exampleTopicId: "species-dionaea-muscipula",
    exampleCommon: "Dionaea muscipula & Sphagnum",
    atlasId: "wetlands",
    toneHex: "#3a5a4e",
  },
  {
    id: "freshwater",
    label: "Freshwater & Marine",
    conditions: "Submerged low-light environment with fluctuating currents and dissolved gases.",
    waterStrategy: "Thin or absent cuticle lets blades absorb water, CO2, and minerals directly.",
    rootLeafAdaptation: "Flexible parallel-veined ribbons resist tearing; internal lacunae ferry O2 to roots.",
    reproduction: "Water-current pollination (hydrophily) or floating seeds drifting between beds.",
    ecology: "Stabilizes bottom sediments, clears turbidity, and shelters young aquatic wildlife.",
    exampleTopicId: "species-zostera-marina",
    exampleCommon: "Zostera marina",
    atlasId: "wetlands",
    toneHex: "#205570",
  },
];
