export type EvolutionViewId =
  | "tree"
  | "ch1"
  | "ch2"
  | "ch3"
  | "ch4"
  | "ch5"
  | "ch6"
  | "ch7";

export type TraitId =
  | "cuticle"
  | "protected-embryo"
  | "vascular-tissue"
  | "lignin"
  | "seeds"
  | "pollen"
  | "flowers";

export interface GeologicalBand {
  id: string;
  label: string;
  approxMa: string;
  xStart: number;
  xEnd: number;
  fill: string;
}

/** Muted geological time bands running left → right across the 1160px phylogenetic mural */
export const GEOLOGICAL_BANDS: GeologicalBand[] = [
  { id: "ordovician", label: "Ordovician", approxMa: "~485–444 Ma", xStart: 0, xEnd: 175, fill: "rgba(31,74,64,0.42)" },
  { id: "silurian", label: "Silurian", approxMa: "~444–419 Ma", xStart: 175, xEnd: 300, fill: "rgba(37,82,66,0.30)" },
  { id: "devonian", label: "Devonian", approxMa: "~419–359 Ma", xStart: 300, xEnd: 465, fill: "rgba(52,88,61,0.38)" },
  { id: "carboniferous", label: "Carboniferous", approxMa: "~359–299 Ma", xStart: 465, xEnd: 615, fill: "rgba(44,68,52,0.44)" },
  { id: "permian", label: "Permian", approxMa: "~299–252 Ma", xStart: 615, xEnd: 715, fill: "rgba(84,72,48,0.30)" },
  { id: "mesozoic", label: "Mesozoic", approxMa: "~252–66 Ma", xStart: 715, xEnd: 945, fill: "rgba(74,90,56,0.32)" },
  { id: "cenozoic", label: "Cenozoic", approxMa: "~66–0 Ma", xStart: 945, xEnd: 1090, fill: "rgba(48,96,68,0.34)" },
  { id: "present", label: "Today", approxMa: "0 Ma", xStart: 1090, xEnd: 1140, fill: "rgba(139,167,122,0.2)" },
];

export interface TraitFilterDef {
  id: TraitId;
  label: string;
  color: string;
  originNodeId: string;
  note: string;
}

export const TRAIT_FILTERS: TraitFilterDef[] = [
  {
    id: "cuticle",
    label: "Cuticle",
    color: "#9be0a8",
    originNodeId: "embryophytes",
    note: "Inherited waxy surface coating reducing water loss across embryophytes.",
  },
  {
    id: "protected-embryo",
    label: "Protected Embryo",
    color: "#c5e69c",
    originNodeId: "embryophytes",
    note: "Shared derived trait defining Embryophytes — multicellular embryo retained inside maternal tissue.",
  },
  {
    id: "vascular-tissue",
    label: "Vascular Tissue",
    color: "#79d4ee",
    originNodeId: "tracheophytes",
    note: "Xylem & phloem conducting systems inherited across Tracheophytes (elaborated further over time).",
  },
  {
    id: "lignin",
    label: "Lignin",
    color: "#d9b47a",
    originNodeId: "tracheophytes",
    note: "Strengthening biopolymer reinforcing tracheids and enabling upright growth against gravity.",
  },
  {
    id: "seeds",
    label: "Seeds",
    color: "#f2cb68",
    originNodeId: "spermatophytes",
    note: "Inherited across Spermatophytes (embryo + food reserve + coat). Note: gymnosperms bear naked seeds; angiosperms enclose them in fruits.",
  },
  {
    id: "pollen",
    label: "Pollen",
    color: "#ffd980",
    originNodeId: "spermatophytes",
    note: "Male gametophyte developing from a microspore (not synonymous with microspore). Note: cycads and Ginkgo still retain motile sperm!",
  },
  {
    id: "flowers",
    label: "Flowers",
    color: "#f2a799",
    originNodeId: "angiosperms",
    note: "Derived reproductive innovation unique to Angiosperms, paired with double fertilization and ovary-derived fruits.",
  },
];

export interface PhyloNode {
  id: string;
  label: string;
  shortLabel: string;
  parentId: string | null;
  x: number;
  y: number;
  thickness: number;
  status: "ancestor" | "extant" | "extinct-fossil";
  approxPeriod: string;
  innovationBadge?: string;
  traits: TraitId[];
  summary: string;
  innovations: string[];
  fossilEvidence: string;
  uncertaintyNote: string;
  relatedIds: string[];
  atlasTopicId: string;
  chapterId?: EvolutionViewId;
  mycoLine: string;
  tipKind?: "algae" | "moss" | "cooksonia" | "lycophyte" | "fern" | "horsetail" | "conifer" | "cycad" | "basal-flower" | "monocot" | "eudicot";
}

export const PHYLO_NODES: PhyloNode[] = [
  {
    id: "shared-ancestor",
    label: "Shared Green Algal Ancestor",
    shortLabel: "Shared Ancestor",
    parentId: null,
    x: 78,
    y: 410,
    thickness: 16,
    status: "ancestor",
    approxPeriod: ">470 Ma (Cambrian–Early Ordovician)",
    innovationBadge: "Chl a + b · Sporopollenin",
    traits: [],
    summary:
      "Freshwater streptophyte green algae gave rise to both modern charophyte sister groups and the terrestrial land plant lineage.",
    innovations: [
      "Chlorophyll a and b harvesting solar light",
      "Cellulose cell walls and starch energy storage",
      "Sporopollenin protecting reproductive cells from drying",
    ],
    fossilEvidence:
      "Indirect cellular traits shared among living relatives; delicate unmineralized freshwater algae rarely preserve intact.",
    uncertaintyNote:
      "Exact ancestral species and precise split date are inferred from molecular clocks alongside Ordovician microfossils.",
    relatedIds: ["charophytes", "embryophytes"],
    atlasTopicId: "chloroplasts-chlorophyll",
    mycoLine: "Think of this junction as a forked river — modern charophytes are cousins of land plants, not literally the ancestor itself!",
  },
  {
    id: "charophytes",
    label: "Modern Charophytes (Sister Clade)",
    shortLabel: "Charophytes",
    parentId: "shared-ancestor",
    x: 1118,
    y: 626,
    thickness: 6,
    status: "extant",
    approxPeriod: "Extant sister lineage",
    traits: [],
    summary:
      "Freshwater stoneworts (e.g., Chara) and relatives living today that share key cellular features with land plants without having turned into land plants.",
    innovations: [
      "Phragmoplast cell-plate division",
      "Whorled aquatic body adapted to shallow pools",
      "Sporopollenin-coated resting zygotes",
    ],
    fossilEvidence:
      "Calcified charophyte oogonia (gyrogonites) appear widely in Silurian and Devonian freshwater sediments.",
    uncertaintyNote:
      "Modern charophytes have continued evolving for >450 million years alongside terrestrial plants.",
    relatedIds: ["shared-ancestor", "embryophytes"],
    atlasTopicId: "wetlands",
    tipKind: "algae",
    mycoLine: "Stoneworts thrive underwater right now — studying them gives clues to traits present near the land transition!",
  },
  {
    id: "embryophytes",
    label: "Embryophytes (Land Plants)",
    shortLabel: "Embryophytes",
    parentId: "shared-ancestor",
    x: 215,
    y: 374,
    thickness: 14,
    status: "ancestor",
    approxPeriod: "~470–450 Ma (Ordovician)",
    innovationBadge: "Cuticle · Protected Embryo",
    traits: ["cuticle", "protected-embryo"],
    summary:
      "The shared terrestrial ancestor of all land plants — evolving waxy cuticles and multicellular embryos sheltered within maternal tissue.",
    innovations: [
      "Protected multicellular embryo retained on parent",
      "Waxy outer cuticle slowing evaporation in dry air",
      "Thick-walled spores resisting UV and desiccation",
    ],
    fossilEvidence:
      "Ordovician cryptospores and dispersed cuticular fragments provide minimum evidence for early terrestrial flora.",
    uncertaintyNote:
      "Minimum fossil dates capture spore presence; molecular analyses often place initial divergence somewhat earlier.",
    relatedIds: ["bryophytes", "tracheophytes"],
    atlasTopicId: "mosses-bryophytes",
    mycoLine: "Retaining the young embryo inside protective tissue was a defining breakthrough for surviving out of water!",
  },
  {
    id: "bryophytes",
    label: "Bryophyte Lineages",
    shortLabel: "Liverworts · Mosses · Hornworts",
    parentId: "embryophytes",
    x: 1118,
    y: 544,
    thickness: 6,
    status: "extant",
    approxPeriod: "Ordovician origin → Present",
    traits: ["cuticle", "protected-embryo"],
    summary:
      "Liverworts, mosses, and hornworts — surviving non-vascular land plants anchored by rhizoids and remaining compact in moist niches.",
    innovations: [
      "Dominant green gametophyte stage",
      "Rhizoid mats gripping damp soil, rock, or bark",
      "Stomata present on sporophytes of mosses & hornworts (absent in liverworts)",
    ],
    fossilEvidence:
      "Ordovician–Devonian spore tetrads and rare early hepatic fragments; delicate cushions fossilize less readily than woody trunks.",
    uncertaintyNote:
      "Modern mosses did NOT transform into ferns — bryophytes are thriving sister lineages sharing an ancient ancestor.",
    relatedIds: ["embryophytes", "tracheophytes"],
    atlasTopicId: "mosses-bryophytes",
    tipKind: "moss",
    mycoLine: "Peat mosses store astonishing global carbon — small plants can shape whole climates!",
  },
  {
    id: "tracheophytes",
    label: "Tracheophytes (Vascular Plants)",
    shortLabel: "Tracheophytes",
    parentId: "embryophytes",
    x: 348,
    y: 320,
    thickness: 12.5,
    status: "ancestor",
    approxPeriod: "~435–420 Ma (Silurian)",
    innovationBadge: "Xylem · Phloem · Lignin",
    traits: ["cuticle", "protected-embryo", "vascular-tissue", "lignin"],
    summary:
      "Evolution of internal conducting tissues (xylem and phloem) reinforced with lignin allowed branched sporophytes to grow taller into open sunlight.",
    innovations: [
      "Xylem conducting water & dissolved minerals upward",
      "Phloem transporting sugars & organic solutes",
      "Lignin strengthening cell walls against gravity",
    ],
    fossilEvidence:
      "Silurian–Early Devonian axes (e.g., Cooksonia, Baragwanathia) and exceptionally preserved Rhynie chert flora (~407 Ma).",
    uncertaintyNote:
      "Not every vascular trait emerged simultaneously; earliest branching stems lacked true leaves and deep roots.",
    relatedIds: ["early-fossils", "lycophytes", "euphyllophytes"],
    atlasTopicId: "xylem-water-transport",
    mycoLine: "Internal pipework plus woody lignin completely changed how tall a plant could dare to grow!",
  },
  {
    id: "early-fossils",
    label: "Early Fossil Vascular Plants",
    shortLabel: "Cooksonia · Rhynia †",
    parentId: "tracheophytes",
    x: 432,
    y: 478,
    thickness: 4.5,
    status: "extinct-fossil",
    approxPeriod: "~430–400 Ma (Silurian–Early Devonian)",
    traits: ["cuticle", "protected-embryo", "vascular-tissue"],
    summary:
      "Extinct pioneering genera such as Cooksonia and Rhynia with tiny dichotomous leafless stems ending in terminal sporangia.",
    innovations: [
      "Branching photosynthetic axes (no true leaves)",
      "Terminal spore-bearing sporangia",
      "Early symbiotic mycorrhizal-like fungi documented in Rhynie chert",
    ],
    fossilEvidence:
      "Welsh Borderlands Cooksonia compressions (BGS) and silicified Scottish Rhynie chert (~407 Ma).",
    uncertaintyNote:
      "Debate continues over whether the earliest small Cooksonia species carried fully lignified tracheids.",
    relatedIds: ["tracheophytes", "lycophytes"],
    atlasTopicId: "stems",
    tipKind: "cooksonia",
    mycoLine: "Cooksonia stood only a few centimeters tall — yet it launched Earth's green canopy story!",
  },
  {
    id: "lycophytes",
    label: "Lycophytes",
    shortLabel: "Clubmosses (Lepidodendron †)",
    parentId: "tracheophytes",
    x: 1118,
    y: 462,
    thickness: 6,
    status: "extant",
    approxPeriod: "Devonian → Present",
    traits: ["cuticle", "protected-embryo", "vascular-tissue", "lignin"],
    summary:
      "Oldest surviving vascular branch — tiny microphyll leaves with a single vein. Extinct Carboniferous giants like Lepidodendron dominated coal swamps.",
    innovations: [
      "Microphyll leaves (single vascular strand)",
      "Spore-producing strobili cones",
      "Tree-sized scale bark in extinct Carboniferous relatives †",
    ],
    fossilEvidence:
      "Abundant Devonian fossils and Carboniferous Lepidodendron / Stigmaria coal-forest trunks (BGS).",
    uncertaintyNote:
      "Extant clubmosses, spike mosses, and quillworts are small surviving descendants alongside extinct giant lineages.",
    relatedIds: ["tracheophytes", "euphyllophytes"],
    atlasTopicId: "ferns-pteridophytes",
    tipKind: "lycophyte",
    mycoLine: "Living clubmosses look humble, yet their extinct relatives towered over Carboniferous swamps!",
  },
  {
    id: "euphyllophytes",
    label: "Euphyllophytes",
    shortLabel: "Euphyllophytes",
    parentId: "tracheophytes",
    x: 506,
    y: 276,
    thickness: 11,
    status: "ancestor",
    approxPeriod: "~400–380 Ma (Devonian)",
    innovationBadge: "True Leaves (Megaphylls)",
    traits: ["cuticle", "protected-embryo", "vascular-tissue", "lignin"],
    summary:
      "Branch giving rise to ferns, horsetails, and all seed plants — characterized by multi-veined broad megaphyll leaves maximizing light capture.",
    innovations: [
      "Branched leaf venation (megaphylls)",
      "Expanded photosynthetic blade architecture",
      "More complex vascular stem cylinders",
    ],
    fossilEvidence:
      "Mid–Late Devonian branching axes and early fern/progymnosperm leaf compressions.",
    uncertaintyNote:
      "Broad planar leaves evolved multiple times independently across vascular lineages as atmospheric CO₂ fell.",
    relatedIds: ["monilophytes", "spermatophytes"],
    atlasTopicId: "leaves",
    mycoLine: "Broader multi-veined leaves opened a solar-energy boom across Devonian continents!",
  },
  {
    id: "monilophytes",
    label: "Monilophytes (Ferns & Horsetails)",
    shortLabel: "Ferns & Horsetails",
    parentId: "euphyllophytes",
    x: 1118,
    y: 378,
    thickness: 6.5,
    status: "extant",
    approxPeriod: "Devonian → Present",
    traits: ["cuticle", "protected-embryo", "vascular-tissue", "lignin"],
    summary:
      "Seedless vascular ferns and horsetails combining complex fronds and true pipework with wind-borne spores and damp gametophyte reproduction.",
    innovations: [
      "Uncoiling fiddleheads (circinate vernation)",
      "Underside spore clusters (sori)",
      "Silica-rich ribbed stems in Equisetum / extinct Calamites †",
    ],
    fossilEvidence:
      "Carboniferous tree ferns (Psaronius) and giant horsetails (Calamites) preserved in coal seams (BGS).",
    uncertaintyNote:
      "Modern ferns are diverse and actively evolving today — not frozen relics.",
    relatedIds: ["euphyllophytes", "spermatophytes"],
    atlasTopicId: "ferns-pteridophytes",
    chapterId: "ch4",
    tipKind: "fern",
    mycoLine: "Ferns & horsetails share common ancestry — both pair vascular fronds/stems with dust-fine wind spores!",
  },
  {
    id: "horsetails",
    label: "Horsetails (Equisetales)",
    shortLabel: "Horsetails (Calamites †)",
    parentId: "monilophytes",
    x: 1118,
    y: 340,
    thickness: 4.5,
    status: "extant",
    approxPeriod: "Devonian → Present",
    traits: ["cuticle", "protected-embryo", "vascular-tissue", "lignin"],
    summary:
      "Silica-rich segmented hollow stems with whorled micro-leaves and terminal spore cones (strobili); extinct Calamites grew into swamp trees.",
    innovations: [
      "Jointed hollow silica-reinforced stems",
      "Whorled reduced scale leaves",
      "Terminal spore strobili",
    ],
    fossilEvidence:
      "Carboniferous Calamites pith casts and Annularia foliage (BGS).",
    uncertaintyNote:
      "Molecular phylogenies place horsetails inside monilophytes alongside ferns.",
    relatedIds: ["monilophytes", "lycophytes"],
    atlasTopicId: "ferns-pteridophytes",
    chapterId: "ch4",
    tipKind: "horsetail",
    mycoLine: "Living Equisetum stems look just like miniature ribbed Calamites fossils!",
  },
  {
    id: "spermatophytes",
    label: "Spermatophytes (Seed Plants)",
    shortLabel: "Spermatophytes",
    parentId: "euphyllophytes",
    x: 650,
    y: 228,
    thickness: 10,
    status: "ancestor",
    approxPeriod: "~360 Ma+ (Late Devonian)",
    innovationBadge: "Heterospory · Pollen · Seed",
    traits: ["cuticle", "protected-embryo", "vascular-tissue", "lignin", "seeds", "pollen"],
    summary:
      "Seed plants coupled heterospory with protective ovules and pollen (male gametophytes developing from microspores), transforming dry-land colonization.",
    innovations: [
      "Heterospory (microspores → pollen; megaspores → female gametophyte)",
      "Protective ovule integuments maturing into a tough seed coat",
      "Dormant seed embryo + stored nutrient reserve",
    ],
    fossilEvidence:
      "Late Devonian cupulate ovules and early seed-fern compressions mark minimum evidence for seed plants.",
    uncertaintyNote:
      "Pollen is NOT synonymous with microspore — pollen is the developing male gametophyte inside the microspore wall.",
    relatedIds: ["gymnosperms", "angiosperms"],
    atlasTopicId: "seed-formation",
    mycoLine: "Seeds let plant babies pack a lunch and wait out drought before waking up!",
  },
  {
    id: "gymnosperms",
    label: "Gymnosperms ('Naked Seeds')",
    shortLabel: "Conifers · Cycads · Ginkgo",
    parentId: "spermatophytes",
    x: 1118,
    y: 294,
    thickness: 6.5,
    status: "extant",
    approxPeriod: "Carboniferous–Permian → Present",
    traits: ["cuticle", "protected-embryo", "vascular-tissue", "lignin", "seeds", "pollen"],
    summary:
      "Conifers, cycads, Ginkgo, and gnetophytes bearing exposed seeds on woody cone scales or stalks — without flowers or ovary-derived fruits.",
    innovations: [
      "Exposed seeds on cones / sporophylls",
      "Embolism-resistant tracheid wood thriving in cold/dry zones",
      "Note: Cycads and Ginkgo still retain motile flagellated sperm!",
    ],
    fossilEvidence:
      "Extensive Permian and Mesozoic conifer, cycad, and ginkgoalean leaf/cone fossils.",
    uncertaintyNote:
      "Do NOT claim all seed plants eliminated swimming sperm — cycads and Ginkgo deliver motile sperm via a pollen tube.",
    relatedIds: ["spermatophytes", "angiosperms"],
    atlasTopicId: "gymnosperms",
    chapterId: "ch5",
    tipKind: "conifer",
    mycoLine: "Surprise fact: living Ginkgo and cycad pollen tubes still release swimming sperm inside the ovule!",
  },
  {
    id: "cycads-ginkgo",
    label: "Cycads & Ginkgo",
    shortLabel: "Cycads & Ginkgo (motile sperm)",
    parentId: "gymnosperms",
    x: 1118,
    y: 254,
    thickness: 4.2,
    status: "extant",
    approxPeriod: "Permian–Mesozoic → Present",
    traits: ["cuticle", "protected-embryo", "vascular-tissue", "lignin", "seeds", "pollen"],
    summary:
      "Ancient seed-plant lineages that notably retain motile flagellated sperm released via pollen tubes inside the ovule chamber.",
    innovations: [
      "Seeds & pollen coupled with motile flagellated sperm",
      "Dichotomous fan veins in Ginkgo; palm-like fronds in cycads",
      "No flowers or ovary-derived fruits",
    ],
    fossilEvidence:
      "Abundant Jurassic–Cretaceous Ginkgo-like fans and cycad foliage.",
    uncertaintyNote:
      "Proves pollen tubes evolved before the complete loss of sperm motility.",
    relatedIds: ["gymnosperms", "spermatophytes"],
    atlasTopicId: "species-ginkgo-biloba",
    chapterId: "ch5",
    tipKind: "cycad",
    mycoLine: "Even today, Ginkgo and cycad sperm still swim to the egg inside the ovule!",
  },
  {
    id: "angiosperms",
    label: "Angiosperms (Flowering Plants)",
    shortLabel: "Angiosperms",
    parentId: "spermatophytes",
    x: 814,
    y: 162,
    thickness: 9,
    status: "ancestor",
    approxPeriod: "~140–125 Ma (Early Cretaceous)",
    innovationBadge: "Flowers · Fruits · Double Fertilization",
    traits: ["cuticle", "protected-embryo", "vascular-tissue", "lignin", "seeds", "pollen", "flowers"],
    summary:
      "Flowering plants enclosed ovules inside carpels, evolved double fertilization (embryo + triploid endosperm), and diversified alongside animal pollinators.",
    innovations: [
      "Flowers optimizing targeted pollination",
      "Double fertilization conserving maternal nutrients",
      "Ovary-derived fruits driving animal, wind & water dispersal",
    ],
    fossilEvidence:
      "Early Cretaceous macrofossils (Archaefructus, Montsechia) and monosulcate pollen (~140–125 Ma).",
    uncertaintyNote:
      "Earlier Triassic/Jurassic pollen claims remain scientifically debated; ~140–125 Ma marks undisputed radiation.",
    relatedIds: ["basal-angiosperms", "monocots", "eudicots"],
    atlasTopicId: "angiosperms",
    mycoLine: "Seeds arrived over 200 million years BEFORE flowers — never confuse the two milestones!",
  },
  {
    id: "basal-angiosperms",
    label: "Basal Angiosperms (ANA Grade)",
    shortLabel: "Amborella · Water Lilies",
    parentId: "angiosperms",
    x: 1118,
    y: 214,
    thickness: 5,
    status: "extant",
    approxPeriod: "Early Cretaceous → Present",
    traits: ["cuticle", "protected-embryo", "vascular-tissue", "lignin", "seeds", "pollen", "flowers"],
    summary:
      "Early-diverging flowering plant lineages (Amborella, water lilies / Nymphaeales, Austrobaileyales) illuminating early floral anatomy.",
    innovations: [
      "Spiral tepals (gradual sepal/petal differentiation)",
      "Often monosulcate (single-furrow) pollen grains",
      "Aquatic and understory woodland diversification",
    ],
    fossilEvidence:
      "Early Cretaceous fossil water-lily relatives and monosulcate pollen records.",
    uncertaintyNote:
      "Basal position on the tree means an early split, NOT an unchanged 'living fossil.'",
    relatedIds: ["angiosperms", "monocots", "eudicots"],
    atlasTopicId: "flowers-fruits-seeds",
    tipKind: "basal-flower",
    mycoLine: "Amborella of New Caledonia is the living sister to every other flowering plant on Earth!",
  },
  {
    id: "monocots",
    label: "Monocots",
    shortLabel: "Grasses · Palms · Orchids",
    parentId: "angiosperms",
    x: 1118,
    y: 142,
    thickness: 6,
    status: "extant",
    approxPeriod: "~125–115 Ma → Present",
    traits: ["cuticle", "protected-embryo", "vascular-tissue", "lignin", "seeds", "pollen", "flowers"],
    summary:
      "One cotyledon, parallel leaf veins, scattered vascular bundles, and floral parts typically in multiples of three — including grasses that feed humanity.",
    innovations: [
      "Single embryonic seed leaf (cotyledon)",
      "Parallel-veined blades & fibrous adventitious roots",
      "Wind-pollinated grasslands & specialized orchid mutualisms",
    ],
    fossilEvidence:
      "Confirmed Early Cretaceous monocot fossils (Aptian–Albian) and expanding Cenozoic grass phytoliths.",
    uncertaintyNote:
      "Monocots and eudicots branched rapidly near the base of angiosperm radiation.",
    relatedIds: ["angiosperms", "eudicots"],
    atlasTopicId: "grasslands",
    tipKind: "monocot",
    mycoLine: "Grasses, palms, bamboo, and orchids all belong to this remarkably adaptable lineage!",
  },
  {
    id: "eudicots",
    label: "Eudicots",
    shortLabel: "Oaks · Cacti · Roses · Legumes",
    parentId: "angiosperms",
    x: 1118,
    y: 74,
    thickness: 6.5,
    status: "extant",
    approxPeriod: "~125–120 Ma → Present",
    traits: ["cuticle", "protected-embryo", "vascular-tissue", "lignin", "seeds", "pollen", "flowers"],
    summary:
      "The largest flowering clade (~70% of angiosperm species), united by three-furrowed (tricolpate) pollen, netted leaf veins, and diverse floral forms.",
    innovations: [
      "Tricolpate (3-furrowed) pollen grains",
      "Two cotyledons & ringed stem vascular bundles",
      "Extraordinary radiation across trees, herbs, succulents & vines",
    ],
    fossilEvidence:
      "Distinctive tricolpate pollen enters the fossil record in the Late Barremian–Aptian (~125–120 Ma).",
    uncertaintyNote:
      "High species count reflects ecological breadth — not evolutionary 'superiority' over mosses or pines.",
    relatedIds: ["angiosperms", "monocots"],
    atlasTopicId: "pollination",
    tipKind: "eudicot",
    mycoLine: "From towering white oaks to desert saguaros, eudicots display astonishing adaptive variety!",
  },
];

export interface ChapterMeta {
  id: EvolutionViewId;
  index: string;
  title: string;
  shortLabel: string;
  period: string;
  mycoIntro: string;
  topicId: string;
}

export const EVOLUTION_CHAPTERS: ChapterMeta[] = [
  {
    id: "tree",
    index: "00",
    title: "Phylogenetic Tree",
    shortLabel: "Tree",
    period: ">470 Ma → Present",
    mycoIntro:
      "Evolution branches like a living tree, never a straight ladder. Click any branch or test the trait filters to trace shared ancestry!",
    topicId: "plant-biodiversity",
  },
  {
    id: "ch1",
    index: "01",
    title: "Before the Forests",
    shortLabel: "Ch. 1 · Algae",
    period: ">~470 Ma",
    mycoIntro:
      "These green freshwater relatives help us understand the ancestry of land plants — notice chlorophyll and sporopollenin before a single tree existed!",
    topicId: "chloroplasts-chlorophyll",
  },
  {
    id: "ch2",
    index: "02",
    title: "The First Green on Land",
    shortLabel: "Ch. 2 · Land",
    period: "~470–450 Ma",
    mycoIntro:
      "Moving onto land introduced a new challenge: staying hydrated while absorbing sunlight and CO₂! Try toggling Wet Margin vs Dry Gust.",
    topicId: "mosses-bryophytes",
  },
  {
    id: "ch3",
    index: "03",
    title: "The Rise of Vascular Plants",
    shortLabel: "Ch. 3 · Vascular",
    period: "~435–400 Ma",
    mycoIntro:
      "Internal transport systems (xylem & phloem) plus lignin helped plants rise higher — compare without vs with vascular tissue!",
    topicId: "xylem-water-transport",
  },
  {
    id: "ch4",
    index: "04",
    title: "The Age of Spores",
    shortLabel: "Ch. 4 · Spores",
    period: "~380–299 Ma",
    mycoIntro:
      "Towering lycophytes, tree ferns, and giant horsetails built lush coal-swamp forests — all reproducing via dust-fine spores!",
    topicId: "ferns-pteridophytes",
  },
  {
    id: "ch5",
    index: "05",
    title: "The Seed Revolution",
    shortLabel: "Ch. 5 · Seeds",
    period: "~360–145 Ma",
    mycoIntro:
      "Heterospory, pollen (male gametophyte), ovules, and dormant seeds changed dry-land reproduction. Fun fact: cycads and Ginkgo still keep motile sperm!",
    topicId: "seed-formation",
  },
  {
    id: "ch6",
    index: "06",
    title: "When Flowers Changed the Story",
    shortLabel: "Ch. 6 · Flowers",
    period: "~140–66 Ma",
    mycoIntro:
      "Welcome to the conservatory! Explore flower anatomy, double fertilization (2 sperm, 2 fusions!), ovary-to-fruit growth, and seed dispersal.",
    topicId: "angiosperms",
  },
  {
    id: "ch7",
    index: "07",
    title: "The Living Green World",
    shortLabel: "Ch. 7 · Today",
    period: "Present Day",
    mycoIntro:
      "One shared branching history, thriving across every biome today — remember, 'tree' is a growth form, not a single evolutionary clade!",
    topicId: "plant-biodiversity",
  },
];

export interface EvolutionInfoNode {
  id: string;
  label: string;
  sublabel?: string;
  xPct: number;
  yPct: number;
  color: string;
  explanation: string;
  evidenceNote: string;
  atlasTopicId: string;
  mycoLine: string;
}

export const CH1_NODES: EvolutionInfoNode[] = [
  {
    id: "charophyte-whorl",
    label: "Chara-like Whorl",
    sublabel: "Sister Relative",
    xPct: 30,
    yPct: 54,
    color: "#8de06e",
    explanation:
      "Branched freshwater stoneworts display nodal whorls anchored in quiet mineral pool beds. They are living sister relatives sharing ancient traits with land plants.",
    evidenceNote: "Shared cellular traits — not identical Paleozoic ancestral species.",
    atlasTopicId: "wetlands",
    mycoLine: "Whorled freshwater algae sway gently without needing woody trunks — water buoyancy carries their weight!",
  },
  {
    id: "chloroplast-pigment",
    label: "Chlorophyll a & b",
    sublabel: "Light Capture",
    xPct: 60,
    yPct: 36,
    color: "#ffd166",
    explanation:
      "Green algal chloroplasts house chlorophyll a and b plus starch reserves — the exact photosynthetic pigment suite inherited by all land plants.",
    evidenceNote: "Strongly conserved biochemical homology across streptophytes.",
    atlasTopicId: "chloroplasts-chlorophyll",
    mycoLine: "Same green pigment chemistry powered ancient pools and modern forest canopies!",
  },
  {
    id: "sporopollenin-coat",
    label: "Sporopollenin Coat",
    sublabel: "Protective Wall",
    xPct: 81,
    yPct: 45,
    color: "#e6a772",
    explanation:
      "An exceptionally tough biopolymer encasing resting zygote cells, shielding genetic cargo from drying, decay, and harsh UV radiation during seasonal droughts.",
    evidenceNote: "Sporopollenin later enabled land-plant spores to survive open air.",
    atlasTopicId: "seed-formation",
    mycoLine: "Sporopollenin is practically nature's armor — some spore walls survive intact for hundreds of millions of years!",
  },
  {
    id: "shared-ancestor-fork",
    label: "Shared Ancestor Fork",
    sublabel: ">470 Ma",
    xPct: 52,
    yPct: 78,
    color: "#79d4ee",
    explanation:
      "One branch leads toward modern charophyte algae thriving underwater; the other leads toward Embryophytes moving onto damp shorelines.",
    evidenceNote: "Divergence pre-dates minimum Ordovician cryptospore fossils.",
    atlasTopicId: "mosses-bryophytes",
    mycoLine: "Shared ancestry does not mean identical ancestors — both branches kept adapting down separate paths!",
  },
];

export const CH2_NODES: EvolutionInfoNode[] = [
  {
    id: "cuticle-seal",
    label: "Waxy Cuticle",
    sublabel: "Water Retention",
    xPct: 26,
    yPct: 36,
    color: "#9be0a8",
    explanation:
      "A thin lipid-rich hydrophobic film covering aerial plant cells that slows evaporative water loss when shorelines dry under open air and sunlight.",
    evidenceNote: "Fragmentary cuticles appear in Ordovician–Silurian sediments.",
    atlasTopicId: "leaves",
    mycoLine: "Think of the cuticle as a breathable botanical raincoat keeping moisture inside!",
  },
  {
    id: "early-stoma",
    label: "Early Stoma",
    sublabel: "CO₂ / H₂O Gate",
    xPct: 48,
    yPct: 40,
    color: "#79d4ee",
    explanation:
      "Paired guard cells opening a microscopic pore for CO₂ uptake while risking water vapor loss. Found in mosses, hornworts, and vascular plants — absent in liverworts.",
    evidenceNote: "Not universal to every living bryophyte lineage.",
    atlasTopicId: "stomata-guard-cells",
    mycoLine: "Every time a stoma opens for carbon dioxide, precious water tries to escape — a lifelong balancing act!",
  },
  {
    id: "protected-embryo",
    label: "Protected Embryo",
    sublabel: "Embryophytes",
    xPct: 74,
    yPct: 38,
    color: "#c5e69c",
    explanation:
      "Retaining and nourishing the developing multicellular embryo inside maternal tissue shields fragile young cells from UV and desiccation.",
    evidenceNote: "Defining hallmark of all Embryophytes (land plants).",
    atlasTopicId: "mosses-bryophytes",
    mycoLine: "That cozy sheltered embryo gave land plants their scientific name: Embryophytes!",
  },
  {
    id: "rhizoid-mat",
    label: "Rhizoid Anchors",
    sublabel: "Not True Roots",
    xPct: 34,
    yPct: 74,
    color: "#d9b47a",
    explanation:
      "Hair-like cellular anchoring threads gripping wet rock and mineral film. Unlike vascular roots, rhizoids lack internal xylem and phloem.",
    evidenceNote: "Supports compact low-growing liverwort and moss cushions.",
    atlasTopicId: "roots",
    mycoLine: "Rhizoids hold on tight, though they don't pump water up like true vascular roots do!",
  },
  {
    id: "early-fungal-partner",
    label: "Fungal Filaments",
    sublabel: "Early Symbiosis",
    xPct: 68,
    yPct: 76,
    color: "#efe4cd",
    explanation:
      "Early rootless land plants partnered with filamentous fungi that penetrated narrow mineral crevices, trading soil phosphorus for plant carbon.",
    evidenceNote: "Documented exquisitely inside Early Devonian Rhynie chert (~407 Ma).",
    atlasTopicId: "mycorrhizae",
    mycoLine: "Hey, that's my ancient family! Fungi helped early land plants mine bare rock long before deep soils existed!",
  },
];

export const CH3_NODES: EvolutionInfoNode[] = [
  {
    id: "cooksonia-sporangia",
    label: "Terminal Sporangia",
    sublabel: "Cooksonia (~430 Ma)",
    xPct: 24,
    yPct: 26,
    color: "#ffd166",
    explanation:
      "Small leafless dichotomously branching green axes capped by oval spore cases (sporangia). Cooksonia stood only a few centimeters tall — never a modern tree.",
    evidenceNote: "Classic Silurian–Early Devonian fossils from the Welsh Borderlands (BGS).",
    atlasTopicId: "stems",
    mycoLine: "Tiny, leafless, and Y-shaped — Cooksonia proves big evolutionary shifts can start only 3 cm tall!",
  },
  {
    id: "xylem-tracheids",
    label: "Xylem Tissue",
    sublabel: "Water & Minerals ↑",
    xPct: 60.6,
    yPct: 42,
    color: "#79d4ee",
    explanation:
      "Central conducting strand transporting water and dissolved mineral ions upward from damp substrate to sunlit aerial axes.",
    evidenceNote: "Earliest tiny Cooksonia fossils vary; true tracheids are clear by Early Devonian.",
    atlasTopicId: "xylem-water-transport",
    mycoLine: "Blue arrows climbing upward: xylem carries water and minerals straight to photosynthetic stems!",
  },
  {
    id: "phloem-sieve",
    label: "Phloem Tissue",
    sublabel: "Sugars ↕",
    xPct: 69,
    yPct: 54,
    color: "#ffd166",
    explanation:
      "Living sieve-element conduits surrounding xylem that translocate sugars and organic solutes from photosynthetic sources toward growing sinks in either direction.",
    evidenceNote: "Phloem is rarely preserved as clearly as lignified xylem in rock fossils.",
    atlasTopicId: "phloem-translocation",
    mycoLine: "Unlike one-way water lift, phloem moves sugars wherever the plant needs energy most!",
  },
  {
    id: "lignin-ring",
    label: "Lignified Walls",
    sublabel: "Structural Support",
    xPct: 60.6,
    yPct: 67,
    color: "#d9b47a",
    explanation:
      "Tough hydrophobic lignin polymer impregnating secondary cell walls, resisting collapse under gravity and hydraulic suction so axes could stand upright.",
    evidenceNote: "Key chemical prerequisite for taller Silurian–Devonian plant canopies.",
    atlasTopicId: "plant-tissues",
    mycoLine: "Lignin works like internal rebar — stiffening tiny stems against wind and gravity!",
  },
  {
    id: "rhynie-fossil",
    label: "Rhynie Chert",
    sublabel: "~407 Ma Fossil Site",
    xPct: 87,
    yPct: 47,
    color: "#e6a772",
    explanation:
      "Silica-rich Early Devonian hot springs in Scotland rapidly encased intact stems, stomata, spores, and symbiotic fungal structures in three dimensions.",
    evidenceNote: "British Geological Survey — world-class Early Devonian terrestrial Lagerstätte.",
    atlasTopicId: "mycorrhizae",
    mycoLine: "Hot springs turned an entire miniature ancient wetland into translucent stone glass!",
  },
];